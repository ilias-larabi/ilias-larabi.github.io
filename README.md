# Ilias Larabi – Portfolio

Portfolio d'Ilias Larabi, élève-ingénieur en cybersécurité à l'EMSI Casablanca : douze projets détaillés (red teaming, agent IA de pentest, sécurité des LLM, SOC Wazuh, forensics, sécurité applicative), en français et en anglais, avec thème clair et sombre.

**En ligne : https://ilias-larabi.github.io/**

## Ce qu'il y a dans le dépôt

- HTML, CSS et JavaScript sans framework ni dépendance. Les polices sont dans le dépôt : le site ne fait aucune requête vers un service tiers.
- Le contenu vient de trois fichiers de données : `js/data-projects.js`, `js/data-profile.js` et `js/ui-text.js`.
- `index.html` contient un instantané pré-rendu en français pour les moteurs de recherche. Le script le remplace au chargement, dans la langue du visiteur.
- Une politique de sécurité du contenu (CSP) stricte est déclarée dans une balise `meta`.
- Accessibilité contrôlée avec axe-core (WCAG 2.2 AA), en thème clair et en thème sombre.

## Lancer en local

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000.
