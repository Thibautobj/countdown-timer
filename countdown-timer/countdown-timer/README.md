# 🕐 Compte à rebours pour emails (Klaviyo, Mailchimp...)

Service Node.js qui génère un GIF animé de compte à rebours, à intégrer dans tes emails. Sans watermark, 100% personnalisable.

## 📦 Déploiement sur Vercel (gratuit, 5 minutes)

### 1. Créer un compte Vercel
Va sur [vercel.com](https://vercel.com) et inscris-toi (gratuit).

### 2. Installer Vercel CLI
```bash
npm install -g vercel
```

### 3. Déployer
Dans le dossier du projet :
```bash
vercel
```
Réponds aux questions (accepte tout par défaut). À la fin tu obtiens une URL du type :
```
https://countdown-timer-xxx.vercel.app
```

### 4. Tester
Ouvre dans ton navigateur :
```
https://countdown-timer-xxx.vercel.app/api/timer?end=2026-12-31T23:59:59
```
Tu dois voir le GIF animé ✅

## 🎨 Utilisation dans Klaviyo

Dans ton bloc HTML Klaviyo, colle :

```html
<img src="https://TON-URL.vercel.app/api/timer?end=2026-05-15T18:00:00"
     alt="Compte à rebours"
     width="600"
     style="display:block; max-width:100%; height:auto;" />
```

## ⚙️ Paramètres disponibles

| Paramètre | Description | Défaut | Exemple |
|-----------|-------------|--------|---------|
| `end` | **Obligatoire**. Date de fin ISO | — | `2026-05-15T18:00:00` |
| `bg` | Couleur de fond (hex sans #) | `ffffff` | `000000` |
| `color` | Couleur des chiffres | `000000` | `ffffff` |
| `labelColor` | Couleur des labels J/H/M/S | `888888` | `cccccc` |
| `width` | Largeur en px | `600` | `500` |
| `height` | Hauteur en px | `150` | `120` |
| `font` | Police | `Arial` | `Helvetica` |

### Exemple personnalisé (fond noir, texte blanc)
```
https://TON-URL.vercel.app/api/timer?end=2026-05-15T18:00:00&bg=000000&color=ffffff&labelColor=999999
```

## 🔥 Astuce Klaviyo : date dynamique par destinataire

Si tu veux une fin de promo personnalisée par client (ex: 48h après réception), tu peux utiliser une variable Klaviyo dans l'URL :

```html
<img src="https://TON-URL.vercel.app/api/timer?end={{ event.expiry_date }}" />
```

## ⚠️ Limites connues

- **Outlook desktop** : N'anime pas les GIF, affiche uniquement la première frame. C'est une limitation d'Outlook, pas du timer. La première frame étant l'heure actuelle, ça reste précis.
- **Gmail / Apple Mail / mobile** : Animation fluide ✅
- **Cache** : Le timer se régénère à chaque ouverture grâce aux headers no-cache.

## 📝 Format de date ISO

Format : `AAAA-MM-JJTHH:MM:SS`
- `2026-05-15T18:00:00` = 15 mai 2026 à 18h00 (heure UTC)
- Pour heure française (UTC+2 en été) : mettre `2026-05-15T16:00:00` pour afficher 18h locale

Pour gérer les fuseaux horaires, ajoute le suffixe : `2026-05-15T18:00:00+02:00`
