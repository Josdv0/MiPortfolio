# Portafolio Web — Joseph David Vergara Herrera

Portafolio personal desarrollado con **React** y **Vite**, diseñado para presentar mi perfil como estudiante de **Ingeniería de Sistemas**, mi enfoque técnico, proyectos académicos/personales y un formulario de contacto funcional.

## Características

- **Diseño responsive** adaptado a escritorio, tablet y dispositivos móviles.
- **Navegación fluida** con menú desplegable en pantallas pequeñas.
- **Interactividad ligera**:
  - Efecto de inclinación (tilt) en el retrato del hero según la posición del cursor (respeta `prefers-reduced-motion`).
  - Animaciones de aparición al hacer scroll mediante `IntersectionObserver` con respaldo automático.
- **Formulario de contacto funcional** integrado con [Web3Forms](https://web3forms.com/) sin necesidad de backend propio, con validación, campo anti-spam (honeypot) y mensajes de estado.

## Tecnologías utilizadas

- **React 19**
- **Vite**
- **CSS3** (estilos propios con soporte para animaciones y diseño responsive)
- **Lucide React** (íconos vectoriales)
- **Web3Forms API** (recepción de mensajes del formulario de contacto)

## Estructura del proyecto

```text
├── public/               # Recursos estáticos (ej. CV en PDF, favicon)
├── src/
│   ├── components/
│   │   └── ContactForm.jsx  # Formulario de contacto con estilos propios
│   ├── App.jsx              # Estructura principal y secciones del portafolio
│   ├── App.css              # Estilos principales del sitio
│   ├── index.css            # Estilos globales base
│   └── main.jsx             # Punto de entrada de React
├── .env                     # Variables de entorno locales (no subir a Git)
├── index.html
├── package.json
└── vite.config.js
```

## Instalación y uso local

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/tu-repositorio.git
   cd tu-repositorio
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura la variable de entorno para el formulario de contacto:**
   Crea un archivo `.env` en la raíz del proyecto y agrega tu clave gratuita de [Web3Forms](https://web3forms.com/):
   ```env
   VITE_WEB3FORMS_KEY=tu_access_key_aqui
   ```
   > **Nota:** Asegúrate de que `.env` esté incluido en tu archivo `.gitignore` para no exponer tu clave en el repositorio público.

4. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre en tu navegador la URL que indique la terminal (por defecto `http://localhost:5173`).

   Para probarlo desde tu celular en la misma red Wi-Fi:
   ```bash
   npm run dev -- --host
   ```

## Compilar para producción

Para generar los archivos optimizados en la carpeta `dist/`:

```bash
npm run build
```

Puedes previsualizar el resultado compilado localmente con:

```bash
npm run preview
```

## Despliegue en Vercel

1. Sube el proyecto a un repositorio en **GitHub**.
2. Importa el repositorio desde [Vercel](https://vercel.com/).
3. Vercel detectará automáticamente la configuración de **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. En **Settings → Environment Variables**, agrega `VITE_WEB3FORMS_KEY` con tu clave de Web3Forms.
5. Haz clic en **Deploy**.

## Próximas mejoras

- [ ] Agregar proyectos completos con enlaces a repositorios de GitHub y demos en vivo.
- [ ] Incluir botón de descarga de hoja de vida (CV) en PDF.
- [ ] Incorporar enlaces directos a perfiles de GitHub y LinkedIn.

## Autor

**Joseph David Vergara Herrera**  
Estudiante de Ingeniería de Sistemas  
© 2026