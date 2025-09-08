
# Ewigo Saumur — Générateur d'Affiches (Complete)

Contenu :
- Next.js app (page unique)
- Formulaire pour saisir infos véhicule + upload de photos (jusqu'à 4)
- Aperçu d'affiche aux couleurs Ewigo (orange/noir)
- Bouton "Télécharger en PDF" (html2canvas + jsPDF)

## Important : logo
Un logo placeholder `public/ewigo-logo.png` est inclus. **Remplace-le** par le logo officiel d'Ewigo en nommant le fichier `ewigo-logo.png` et en le plaçant dans le dossier `public/`.

## Déploiement
1. Pousser ce dossier à la racine de votre dépôt GitHub `ewigo-affiches`.
2. Dans Vercel, créer un nouveau projet en important le dépôt GitHub.
3. Déployer — Vercel détectera Next.js automatiquement.

## Test local
```bash
npm install
npm run dev
# puis ouvrir http://localhost:3000
```
