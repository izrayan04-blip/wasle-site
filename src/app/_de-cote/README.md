# Pages mises de côté

Les dossiers commençant par `_` ne sont pas publiés par Next.js : ces pages
restent dans le dépôt mais n'apparaissent pas sur le site.

| Page | Mise de côté le | Pour la remettre en ligne |
|---|---|---|
| Wasle Store (`store/`) | 2026-12-12 | Déplacer `store/` dans `src/app/`, remettre « Store » dans `nav` (`src/content/site.ts`), `/store` dans `src/app/sitemap.ts`, `<HomeStore />` dans `src/app/page.tsx`, et retirer `store` de la règle « Pages mises de côté » de `public/.htaccess`. |
| Le studio (`le-studio/`) | 2026-12-12 | Déplacer `le-studio/` dans `src/app/`, remettre « Le studio » dans `nav` et `/le-studio` dans le sitemap, et retirer `le-studio` de la même règle du `.htaccess`. |

Les anciennes adresses (`/store`, `/le-studio`) redirigent temporairement (302)
vers l'accueil, car l'envoi FTP ne supprime pas les anciens fichiers du serveur.
