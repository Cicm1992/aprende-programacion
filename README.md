# 🎓 DevStart - Guía de Inicio Rápido en Programación

¡Felicidades por dar tus primeros pasos en el desarrollo de software moderno! Este repositorio contiene una aplicación web interactiva diseñada para enseñarte paso a paso cómo programar desde cero utilizando el ecosistema moderno: Git, GitHub, Netlify, Firebase/Supabase y diseño web responsivo.

---

## 🛠️ Requisitos e Instalaciones Previas

Antes de comenzar a escribir código, instala los siguientes programas clave en tu computadora:

### 1. Editor de Código (VS Code)
Descarga e instala **[Visual Studio Code](https://code.visualstudio.com/)**. Es el editor más popular del mundo, gratuito y altamente personalizable.
* **Extensión recomendada:** Busca e instala la extensión **"Live Server"** de Ritwick Dey en VS Code. Te permitirá abrir tu código web con un servidor local que se actualiza en vivo al guardar cambios.

### 2. Git (Control de Versiones)
Git te permite tomar "capturas" de tu proyecto y volver en el tiempo si algo falla.
* **Windows:** Descarga e instala **[Git for Windows](https://git-scm.com/download/win)**. Durante la instalación, puedes dejar los valores por defecto. Al finalizar tendrás una consola llamada **Git Bash**.
* **Verificación:** Abre tu terminal (PowerShell o Git Bash) y ejecuta:
  ```bash
  git --version
  ```

### 3. Entorno de Ejecución (Node.js & npm)
Node.js es necesario si en el futuro deseas crear proyectos avanzados con React, Next.js, Vue, etc. También incluye `npm` (el gestor de paquetes de librerías).
* Descarga la versión **LTS (Recomendada)** de **[Node.js](https://nodejs.org/)** e instálala.

---

## 🚀 Cómo ejecutar este Proyecto Localmente

1. Abre **Visual Studio Code**.
2. Presiona `Ctrl + K` y luego `Ctrl + O` (o ve a *Archivo -> Abrir carpeta*) y selecciona la carpeta de este proyecto:
   `C:\Users\ccm18\.gemini\antigravity\scratch\aprende-programacion`
3. En la esquina inferior derecha de VS Code, si tienes instalada la extensión **Live Server**, haz clic en el botón **"Go Live"**.
4. ¡Se abrirá tu navegador automáticamente mostrando el panel interactivo de aprendizaje!

---

## 📝 Ruta de Aprendizaje Práctica: Paso a Paso

### Paso 1: Inicializar Git y subir a GitHub
1. Abre una cuenta gratuita en **[GitHub](https://github.com/)**.
2. En tu perfil de GitHub, haz clic en **New** (Nuevo repositorio). Ponle de nombre `mi-primer-proyecto` y créalo sin inicializar ningún archivo.
3. Abre la terminal en VS Code (`Ctrl + ~`) y ejecuta los siguientes comandos en orden:
   ```bash
   # Inicializar git
   git init

   # Agregar todos los archivos
   git add .

   # Guardar el estado inicial
   git commit -m "primer commit"

   # Vincular con tu repositorio en GitHub (Reemplaza con tu url)
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git

   # Cambiar a la rama principal
   git branch -M main

   # Subir tus archivos
   git push -u origin main
   ```

### Paso 2: Desplegar en Netlify (¡Gratis!)
Una vez que tu código está en GitHub, Netlify puede subirlo a internet gratis en segundos.
1. Crea una cuenta en **[Netlify](https://www.netlify.com/)** usando tu cuenta de GitHub.
2. Haz clic en **Add new site** -> **Import an existing project**.
3. Selecciona **GitHub** y autoriza el acceso.
4. Elige tu repositorio `mi-primer-proyecto`.
5. Deja los campos de *Build settings* en blanco (ya que es un sitio estático básico de HTML/CSS).
6. Haz clic en **Deploy site** (Desplegar sitio).
7. ¡Netlify te dará una URL pública (ejemplo: `https://magnificent-stone-12345.netlify.app`) que podrás compartir con cualquiera!

### Paso 3: Conectar Firebase o Supabase para Base de Datos
El frontend (HTML/CSS/JS) no puede guardar datos permanentemente por sí solo. Necesitamos una base de datos.

#### Opción A: Supabase (Recomendado para estructurados/SQL)
1. Crea una cuenta en **[Supabase](https://supabase.com/)** y crea un nuevo proyecto gratuito.
2. Ve al panel de control de Supabase -> **Table Editor** -> **New Table** para crear una tabla (ej. `tareas` o `mensajes`).
3. Ve a **Settings** -> **API** y copia la **Project URL** y la **anon key**.
4. Agrega el cliente de Supabase en tu archivo HTML agregando esta etiqueta en el `<head>`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   ```
5. En tu archivo Javascript, inicializa Supabase y comienza a guardar datos:
   ```javascript
   const supabase = supabase.createClient('TU_URL', 'TU_KEY');

   // Ejemplo de inserción de datos:
   async function guardarTarea(nombre) {
       const { data, error } = await supabase
           .from('tareas')
           .insert([{ nombre: nombre }]);
   }
   ```

#### Opción B: Firebase
1. Crea un proyecto en **[Firebase Console](https://console.firebase.google.com/)**.
2. Añade una aplicación web para obtener tus credenciales de configuración.
3. Habilita **Firestore Database** en modo de prueba.
4. Copia las credenciales de Firebase en tu código JS para inicializar y guardar datos en tiempo real.

---

## 📱 ¿Cómo hacer que funcione en Móvil?
1. **Diseño Responsivo (CSS):** Abre `styles.css` y observa cómo se utilizan las `@media (max-width: 768px)` para ocultar y mostrar la barra lateral, cambiar tamaños de fuente y apilar elementos para que quepan en pantallas de celular.
2. **Progressive Web App (PWA):** Al agregar un archivo `manifest.json` y un Service Worker, Netlify permitirá a tus usuarios instalar el sitio web en su pantalla de inicio en Android e iOS, funcionando de forma idéntica a una aplicación móvil.
