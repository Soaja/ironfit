# Foto stock provvisorie

Usate solo finché IRONFIT non manda foto reali di Boxe, Pilates e Nutrizione.
Licenza: [Unsplash License](https://unsplash.com/license) (uso commerciale gratuito, attribuzione non obbligatoria).
Le copie web (`public/images/services/{boxe,pilates,nutrizione}.jpg`) si rigenerano con `node scripts/prepare-images.mjs`.

| File | Foto | Autore |
|---|---|---|
| `boxe-unsplash-nHDTLmC2kXQ.jpg` | https://unsplash.com/photos/man-in-boxing-gloves-punches-a-white-heavy-bag-nHDTLmC2kXQ | Pete Alexopoulos |
| `pilates-unsplash-VtCaDJ-WfOA.jpg` | https://unsplash.com/photos/exercising-woman-on-mat-VtCaDJ-WfOA | Jonathan Borba |
| `nutrizione-unsplash-PRPJcBFP9rk.jpg` | https://unsplash.com/photos/a-couple-trays-of-food-PRPJcBFP9rk | (vedi pagina Unsplash) |

Per sostituirle: mettere la foto reale in `public/images/…`, cambiare il percorso in `SERVICES` dentro `scripts/prepare-images.mjs`, rilanciare lo script, aggiornare l'`alt` in `data/gym.ts` e cancellare questa cartella.
