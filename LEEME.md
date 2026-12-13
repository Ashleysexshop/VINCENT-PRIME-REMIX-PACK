# Vincent Prime DJ — Guía de puesta en marcha

## 1. Subir a GitHub (repositorio `Ashleysexshop/VINCENT-PRIME-REMIX-PACK`)
Opción fácil: abre el repo ▸ **Add file ▸ Upload files** ▸ arrastra TODO el contenido de esta carpeta (incluida `.github`) ▸ **Commit changes**.
Opción terminal:
```
git clone https://github.com/Ashleysexshop/VINCENT-PRIME-REMIX-PACK.git
# copia aquí los archivos de esta carpeta
git add -A && git commit -m "Sitio Vincent Prime v2" && git push
```

## 2. Publicar en Netlify (notificaciones + seguridad)
1. netlify.com ▸ **Add new site ▸ Import from GitHub** ▸ elige el repo. Build command: vacío. Publish directory: `.`
2. Las cabeceras de seguridad (`_headers`) y la función `notify` se activan solas.
3. **Site settings ▸ Environment variables** (elige uno o varios):
   - `NTFY_TOPIC` = un nombre largo y secreto (instala la app *ntfy* en tu celular y suscríbete a ese tema) → llega push por cada pedido.
   - `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` → aviso por Telegram.
   - `RESEND_API_KEY` + `NOTIFY_TO` → aviso por correo.
4. Además, el formulario `pedido` aparece en **Netlify ▸ Forms**: ahí activa *Form notifications ▸ Email* (sin código).
5. En Cloudflare Pages sirve igual el sitio y `_headers`; las notificaciones necesitarían una Pages Function (usa Netlify para esa parte).

## 3. Firebase (pedidos, clientes y catálogo en la nube)
1. console.firebase.google.com ▸ crea proyecto ▸ **Authentication ▸ Sign-in method ▸ Correo/contraseña** (activar).
2. **Authentication ▸ Users ▸ Add user**: crea TU usuario administrador. Copia su **UID**.
3. **Firestore Database ▸ Create database** ▸ pestaña **Rules** ▸ pega `firestore.rules` y cambia `PEGA_AQUI_EL_UID_DEL_ADMIN` por tu UID ▸ Publish.
4. **Authentication ▸ Settings ▸ Authorized domains**: agrega tu dominio de Netlify.
5. **Project settings ▸ Tus apps ▸ Web (</>)** ▸ copia el `firebaseConfig`.
6. En la página: acceso privado ▸ **Conexiones**: pega el config + tu correo admin ▸ *Guardar y conectar* ▸ *Iniciar sesión admin en la nube* ▸ *Publicar catálogo ahora*.

> **Importante:** lo que pegas en Conexiones se guarda solo en TU navegador. El `firebaseConfig` es público por diseño (la seguridad está en las reglas), así que para que TODOS los visitantes se conecten a Firebase, edita en `index.html` la línea `conn:LS.get('conn',{firebase:null,...})` y reemplaza `firebase:null` por tu objeto `{apiKey:"…",authDomain:"…",projectId:"…",appId:"…"}` y `adminEmail:"tu@correo"`.

## 4. Conexión a GitHub desde el panel
GitHub ▸ Settings ▸ Developer settings ▸ **Fine-grained tokens** ▸ solo este repo ▸ permiso **Contents: Read and write**. Pégalo en Admin ▸ Conexiones ▸ GitHub (se guarda solo en tu navegador). Desde ahí publicas `data/catalog.json` y subes MP3 (≤25 MB) a `audio/`.

## 5. Instalador Windows y APK Android
- Rápido (ya): edita la URL en `Instalar-VincentPrime-Windows.ps1` y ejecuta el `.bat` → crea acceso directo tipo app.
- Instalador real `.exe` + `.apk`: en GitHub ▸ **Actions ▸ Construir app Windows y APK ▸ Run workflow** (tag `v1.0.0`). En ~10 min aparecen en **Releases** como `VincentPrime-Setup.exe` y `VincentPrime.apk`; los botones de la sección “App” de la página ya apuntan a esos archivos.
- El APK sale firmado en modo *debug* (instalable en celulares; no apto para Google Play).

## 6. Música
- Pega links de SoundCloud/YouTube en Admin ▸ Música y video: no ocupan espacio.
- Los archivos MP3/video subidos desde el panel se guardan en ese dispositivo; para que todos los escuchen súbelos a GitHub (botón con el icono de GitHub).
- El audio con sonido lo bloquean los navegadores hasta el primer toque: la música arranca sola en silencio y se activa en cuanto el visitante toca la pantalla.

## 7. Seguridad (importante)
- Admin inicial: usuario `admin` / contraseña `admin123` → **cámbiala en Admin ▸ Seguridad** (se guarda como hash, no aparece en el código).
- Una página estática no puede proteger datos sola: lo que protege pedidos, clientes y enlaces de descarga son las **reglas de Firestore** de este paquete.
- Los enlaces privados de descarga solo se publican a los clientes en cada pedido liberado.

## Novedades v3
- Intro elegante (logo + ecualizador) por defecto; la de discoteca sigue disponible en Admin ▸ Temas ▸ "Intro al abrir".
- Barra superior (ticker) y **temporadas automáticas por fecha** (Navidad, Año Nuevo 2027, San Valentín, Primavera, Verano, Patrias, Halloween, Día de Muertos) con tema y efectos. Se controla en Admin ▸ Temas.
- Tu logo en cabecera, hero e intro (Admin ▸ Temas ▸ "Mi logo" para cambiarlo).
- Nuevas secciones: Pool de tracks (buscador y filtros), Servicios, Cómo funciona / confianza, textos legales (editar).
- Contratación: 5 horas = $2,500 MXN. Si ya habías guardado cambios en el admin, actualiza el precio en Admin ▸ Contenido.
- Audio: si el MP3 no carga suena un beat de respaldo y hay un botón permanente "activar sonido". Sube la carpeta audio/ junto al index.html.
