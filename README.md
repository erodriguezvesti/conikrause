# Para Coni

Juego de 10 preguntas + carta de cumpleaños. Mobile-first, local-only.

## Editar contenido

Todo el contenido vive en `app/quiz/data.ts`:
- `letter` — reemplaza `[ACA VA CARTA]` con el texto real (párrafos separados por línea en blanco)
- `gate.answers` — variantes válidas de la palabra secreta
- `person` — nombres y firma
- `welcome` — saludo y CTA
- `questions` — las 10 preguntas

## Desarrollo

```bash
yarn install
yarn dev
```

Abre http://localhost:3000 en viewport móvil.

## Deploy

Cualquier hosting estático (Vercel, Netlify). `yarn build` → `out/` si se configura export estático, o deploy Next nativo.
