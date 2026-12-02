# Mettre Velekya en ligne — guide pas à pas

Tout tourne sur **un seul serveur Linux** avec Docker : base PostgreSQL, Redis,
API, site, et Caddy qui gère le HTTPS tout seul. Le même kit sert pour :

- **Phase 1 — sans client** : Oracle Cloud « Always Free » (gratuit), région
  Paris ou Marseille. Seul coût : le nom de domaine.
- **Phase 2 — dès le 1er client** : un VPS payant en France (OVHcloud,
  Scaleway…). Déménagement = sauvegarde → nouveau serveur → restauration
  (§ 9).

Durée : environ 2 h la première fois, dont une bonne partie à attendre (DNS,
construction de l'image).

| Fichier | Rôle |
|---|---|
| `Dockerfile` | image unique API + site, construite sur le serveur |
| `docker-compose.prod.yml` | la pile (postgres, redis, migrate, api, web, caddy, n8n facultatif) |
| `caddy/Caddyfile` | domaines + HTTPS automatique |
| `env.example` | modèle de `deploy/.env` (configuration + secrets, jamais commité) |
| `install.sh` | 1re installation (relançable) |
| `update.sh` | mise à jour (`--rollback` pour revenir en arrière) |
| `backup.sh` / `restore.sh` | sauvegarde quotidienne / restauration |

---

## 1. Ce qu'il faut avant de commencer

1. **Un nom de domaine** (ex. `velekya.fr`, ~10 €/an chez OVHcloud, Gandi…).
2. **Un compte Brevo** (gratuit, 300 emails/jour) — indispensable : la
   connexion au site se fait par lien envoyé par email.
3. **Un compte Stripe** en **mode test** (gratuit, sans SIREN) — aucun
   encaissement réel tant que vous restez en mode test.
4. Une adresse email où recevoir le lien de connexion au back-office.

## 2. Créer le serveur (Oracle Cloud Always Free)

1. Inscription sur <https://signup.cloud.oracle.com>. **Région d'origine :
   « France Central (Paris) » ou « France South (Marseille) »** — elle ne se
   change plus ensuite, et c'est elle qui rend vraie la phrase « vos données
   sont hébergées en France ». Une carte bancaire est demandée pour vérifier
   l'identité ; rien n'est prélevé tant qu'on reste dans « Always Free ».
2. *Compute → Instances → Create instance* :
   - **Image** : Canonical Ubuntu 24.04 ;
   - **Shape** : *Ampere* `VM.Standard.A1.Flex`, **4 OCPU, 24 Go** (marqué
     « Always Free-eligible ») ;
   - **Boot volume** : 100 Go (jusqu'à 200 Go gratuits) ;
   - **SSH** : « Generate a key pair », télécharger la clé privée.
   - Si Oracle répond **« Out of capacity »** : réessayer plus tard ou
     changer de « availability domain ». C'est fréquent ; ça finit par passer.
3. Ouvrir les ports web : *Instance → Subnet → Default Security List → Add
   Ingress Rules* : source `0.0.0.0/0`, TCP, ports **80** puis **443** (et
   UDP 443, facultatif). Le pare-feu interne de la machine est ouvert par
   `install.sh`.
4. Noter l'**IP publique** de l'instance.

Les disques Oracle sont chiffrés au repos par défaut (exigence de
`DEPLOYMENT.md` §1).

> Autre hébergeur (VPS OVHcloud, Scaleway, Hetzner…) : même chose, avec
> Ubuntu 22.04 ou 24.04, **au moins 4 Go de mémoire** conseillés (sinon
> `install.sh` ajoute du swap et le build est lent), ports 22/80/443 ouverts.

## 3. Le DNS

Chez le registrar du domaine, créer trois enregistrements **A** vers l'IP
publique du serveur :

| Nom | Type | Valeur |
|---|---|---|
| `velekya.fr` (ou `@`) | A | IP du serveur |
| `www` | A | IP du serveur |
| `api` | A | IP du serveur |

La propagation prend de quelques minutes à quelques heures. Le HTTPS ne
s'obtient qu'une fois le DNS en place (`install.sh` vérifie et prévient).

## 4. Brevo (emails)

1. *Senders, Domains & Dedicated IPs → Domains → Add a domain* : `velekya.fr`.
   Brevo donne des enregistrements DNS (code Brevo, **DKIM**, **DMARC**) : les
   ajouter chez le registrar, puis « Authenticate ». Sans ça, les emails
   finissent en indésirables.
2. *SMTP & API → SMTP* : noter le **login** (`…@smtp-brevo.com`) et générer
   une **clé SMTP**. → `SMTP_USER` / `SMTP_PASS`.

## 5. Stripe (mode test)

1. Tableau de bord Stripe, **mode test** activé.
2. *Développeurs → Clés API* : la clé secrète `sk_test_…` → `STRIPE_SECRET_KEY`.
3. *Développeurs → Webhooks → Ajouter un endpoint* :
   `https://api.velekya.fr/api/v1/webhooks/payments`, évènements
   `checkout.session.completed`, `checkout.session.async_payment_failed`,
   `payment_intent.succeeded`, `payment_intent.payment_failed`.
   Le secret de signature `whsec_…` → `STRIPE_WEBHOOK_SECRET`.

Passage en réel (plus tard) : mêmes étapes en mode live, remplacer les deux
valeurs dans `deploy/.env`, puis `sudo ./deploy/update.sh`.

## 6. Installer

Se connecter au serveur :

```bash
ssh -i chemin/vers/cle-privee.key ubuntu@IP_DU_SERVEUR
```

Puis :

```bash
sudo git clone https://github.com/Prasath-Thamboo/automation.git /opt/velekya
cd /opt/velekya
sudo bash deploy/install.sh        # 1er passage : Docker, pare-feu, crée deploy/.env
sudo nano deploy/.env              # compléter (voir ci-dessous)
sudo bash deploy/install.sh        # 2e passage : construit et démarre (~15 min)
```

À compléter dans `deploy/.env` : `ACME_EMAIL`, `SEED_STAFF_EMAIL`,
`SMTP_USER`, `SMTP_PASS`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`. Le
reste (secrets, adresses) est déjà rempli.

> **Copiez `deploy/.env` en lieu sûr** (gestionnaire de mots de passe) dès
> qu'il est complet. Sans `POSTGRES_PASSWORD` et surtout `CHANNEL_SECRET_KEY`
> (qui chiffre des données en base), une sauvegarde ne sert à rien.

À la fin, `install.sh` a :
- démarré la pile et vérifié que l'API et le site répondent ;
- créé le **compte admin** (`SEED_STAFF_EMAIL`), les **6 métiers** du
  catalogue, le barème de prix et les réponses d'aide — sans compte de
  démonstration, et sans jamais réécrire ce qui existe déjà (`SEED_MODE=production`) ;
- programmé une **sauvegarde de la base chaque nuit à 02:30**.

Vérifier : ouvrir `https://velekya.fr`, puis `https://velekya.fr/connexion`
avec l'adresse admin → lien reçu par email → `https://velekya.fr/admin`.

## 7. Mettre à jour

Après un `git push` sur `main` :

```bash
cd /opt/velekya && sudo bash deploy/update.sh
```

Récupère le code, **sauvegarde la base**, construit la nouvelle image (le site
reste en ligne pendant ce temps), applique les migrations, redémarre (coupure
de quelques secondes), vérifie.

**Revenir en arrière** : `sudo bash deploy/update.sh --rollback` remet l'image
précédente. Si la version fautive avait appliqué une migration, restaurer en
plus la sauvegarde prise juste avant la mise à jour (§ 8).

## 8. Sauvegardes

- Automatiques chaque nuit, et avant chaque mise à jour, dans
  `deploy/backups/` (14 jours, `BACKUP_KEEP_DAYS`). Journal :
  `/var/log/velekya-backup.log`.
- À la main : `sudo bash deploy/backup.sh`.
- **Copie hors du serveur** (sans elle, perdre le serveur = tout perdre) :
  - simple : rapatrier régulièrement sur votre PC
    `scp -i cle.key ubuntu@IP:/opt/velekya/deploy/backups/*.dump .`
    (le dossier est réservé à root : `sudo chmod -R a+r` ponctuellement, ou
    copier d'abord dans `/home/ubuntu`) ;
  - automatique : `sudo apt install rclone`, `sudo rclone config` (ex. Oracle
    Object Storage, 20 Go gratuits, type « S3 compatible »), puis dans
    `deploy/.env` : `BACKUP_RCLONE_REMOTE=nom-du-remote:velekya-backups`.
- **Restaurer** : `sudo bash deploy/restore.sh deploy/backups/velekya-….dump`
  (demande de taper `RESTAURER`, remplace toutes les données).

Le seul autre état à conserver est `deploy/.env`. Redis ne contient que des
files de travail ; les certificats HTTPS se régénèrent seuls.

## 9. Phase 2 : déménager vers un serveur payant

1. Nouveau serveur (VPS en France), DNS **pas encore** basculé.
2. Ancien serveur : `sudo bash deploy/backup.sh`, récupérer le `.dump`.
3. Nouveau serveur : cloner, **recopier le même `deploy/.env`**, puis
   `sudo bash deploy/install.sh`. Le HTTPS échouera tant que le DNS pointe
   vers l'ancien serveur : normal.
4. Couper l'ancien : `sudo docker compose -f deploy/docker-compose.prod.yml --env-file deploy/.env stop api web`,
   refaire une sauvegarde finale et la copier sur le nouveau.
5. Nouveau : `sudo bash deploy/restore.sh velekya-….dump`.
6. Basculer les enregistrements DNS vers la nouvelle IP. Caddy obtient le
   certificat dans la minute qui suit la propagation.
7. Mettre à jour l'hébergeur dans les mentions légales
   (`packages/copy/src/legal.ts`, `legalIdentity.host`).

## 10. Brancher n8n (facultatif)

Pour que les employés passent par les flux métier (`packages/n8n-flows`)
plutôt que par le moteur à règles :

1. DNS : `n8n.velekya.fr` → A vers le serveur.
2. `deploy/.env` : décommenter `N8N_DOMAIN`, `N8N_BASE_URL`,
   `COMPOSE_PROFILES=n8n`, et passer `ASSISTANT_RUNTIME=n8n`.
3. `sudo cp deploy/caddy/n8n.caddy.example deploy/caddy/extra/n8n.caddy`
4. `sudo bash deploy/update.sh`
5. Ouvrir `https://n8n.velekya.fr`, créer le compte propriétaire, créer la
   clé « Header Auth » (`X-Velekya-Token` = valeur de `N8N_TOKEN`), importer
   et activer les flux de `packages/n8n-flows/flows/` (voir
   `docs/n8n/README.md`).
6. Back-office → Métiers → chaque métier → « Flux n8n générique » :
   `https://n8n.velekya.fr/webhook/velekya-<métier>`.

## 11. Commandes utiles

```bash
cd /opt/velekya/deploy
C="docker compose -f docker-compose.prod.yml --env-file .env"
sudo $C ps                       # état des services
sudo $C logs -f --tail 100 api   # journaux de l'API (web, caddy, postgres…)
sudo $C restart api web          # redémarrer
sudo $C exec postgres psql -U velekya velekya   # console SQL
```

## 12. Si ça ne marche pas

| Symptôme | Piste |
|---|---|
| `install.sh` s'arrête sur « À renseigner » | compléter `deploy/.env` et relancer |
| Le site ne s'ouvre pas du tout | ports 80/443 de la Security List Oracle (§ 2.3), DNS (`dig +short velekya.fr`) |
| Erreur de certificat | DNS pas encore propagé ; `logs caddy` ; Caddy réessaie seul |
| « L'API ne répond pas » | `logs api` : une variable de `deploy/.env` invalide est nommée en clair au démarrage |
| Aucun email de connexion | `logs api` (erreur SMTP), identifiants Brevo, domaine authentifié chez Brevo |
| Build tué (« Killed ») | mémoire insuffisante : vérifier le swap (`swapon --show`) |
