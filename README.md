# KRISTEL FLORES · Digital Content & Strategy Portfolio

Sitio en vivo: https://alessakristelfloresramos-sys.github.io/portafolio/

Sitio del portafolio de **KRISTEL FLORES**: contenido digital, edición de video y estrategia. Los textos, métricas, fechas y archivos salen de `src/data/manifest.json`.

## Desarrollo

```bash
npm install
npm run dev
```

El sitio queda en `http://localhost:5173`.

```bash
npm run verify:assets
npm run lint
npm run build
```

## Cómo actualizar el contenido

1. Edita solo `src/data/manifest.json`.
2. Si agregas o cambias un video, póster, captura o lámina, coloca el archivo en `public/` con la ruta que indica el manifest (`videos/ugc/…`, `videos/edited/…`, `posters/…`, `metrics/…`, `brandbooks/…`, `cover/…`).
3. La foto personal es una sola: `cover/kristel-home.jpg`, y el Home es el único lugar donde se muestra.
4. Corre `npm run verify:assets`. El script falla si falta un archivo citado, si hay un MP4 en `public/videos` que el manifest no lista, o si WhatsApp queda marcado para publicarse.
5. Los contadores del Home y de Resultados leen los valores del manifest. El número de videos reproducibles es la cantidad de MP4 listados.

WhatsApp permanece fuera de los botones de contacto mientras `contact.whatsapp.publish` sea `false`. No hay número en el sitio.

## Secciones

1. Home / Presentación
2. My UGC Content
3. Video Editing y Viralized Content
4. Strategic Numbers & Results
5. Contact
