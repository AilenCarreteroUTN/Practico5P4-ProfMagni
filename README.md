## **Sistema de Registro de Eventos Tecnológicos (Evolución TP2 a TP5)**

Este repositorio documenta el desarrollo progresivo de una aplicación web para la gestión de participantes en eventos tecnológicos. A lo largo de cuatro trabajos prácticos, el proyecto evoluciona desde una interfaz estática con estado local hasta una arquitectura Full Stack robusta, implementando patrones avanzados de gestión de estado y persistencia de datos.

---

### 🛠️ **Tecnologías y conceptos cubiertos**

* **Frontend Moderno:** Construcción de la interfaz de usuario utilizando **React**, **TypeScript** y **Vite** para un tipado estricto y un empaquetado rápido.
* **Diseño Responsivo:** Implementación de grillas (Grid) y Flexbox con **Tailwind CSS** para adaptar la vista perfectamente a dispositivos móviles, tablets y escritorio.
* **Gestión de Estado Local:** Uso de los hooks fundamentales `useState` y `useEffect` para controlar formularios dinámicos y aplicar persistencia inicial mediante LocalStorage.
* **Gestión de Estado Global Avanzada:** Refactorización del flujo de datos mediante **Context API** (`useContext`) y **useReducer** para centralizar la lógica de negocio, emitir acciones precisas y evitar el *prop drilling*.
* **Integración Backend (API REST):** Consumo de endpoints (GET, POST, PUT, DELETE) mediante peticiones HTTP para conectar la interfaz con una base de datos real, abandonando el almacenamiento local del navegador.

---

### 🚀 **Evolución del Proyecto por Etapas**

* **Práctico n° 2 (Fundamentos UI):** Creación de la interfaz base con Tailwind CSS, captura de datos mediante formularios complejos (inputs, selects, radios, checkboxes) y renderizado dinámico de tarjetas de participantes.
* **Práctico n° 3 (Componentización y Ciclo de Vida):** Refactorización arquitectónica separando el código monolítico en componentes reutilizables (Formulario, Filtros, ParticipanteCard). Implementación de persistencia temporal con LocalStorage y ejecución de efectos con `useEffect`.
* **Práctico n° 4 (Persistencia Real y Contexto):** Migración del estado de la aplicación a Context API. Desarrollo e integración de un backend para guardar, leer y eliminar participantes directamente desde una base de datos.
* **Práctico n° 5 (Arquitectura Escalable):** Sustitución de múltiples estados dispersos por un único flujo centralizado y controlado por `useReducer`. Adición de la funcionalidad de edición completa, sincronizando la vista automáticamente con el servidor.

---

### ⚙️ **¿Cómo ejecutar el proyecto en tu entorno local?**

1. **Clonar el repositorio:** Descarga el proyecto en tu equipo mediante git.
2. **Acceder al directorio:** Navega hasta la carpeta raíz del frontend.
3. **Instalar dependencias:** Ejecuta el comando `npm install` para descargar los módulos necesarios (incluyendo Tailwind CSS).
4. **Iniciar el frontend:** Ejecuta `npm run dev` y abre en tu navegador el enlace local proporcionado por Vite.
5. **Configurar el backend:** Asegúrate de inicializar y correr tu servidor de base de datos y la API REST correspondientes a los Prácticos 4 y 5 para habilitar las funcionalidades de guardado, edición y eliminación.

---

### 📋 **Estructura de Carpetas Principal**

* `src/components/`: Contiene los elementos visuales aislados e independientes.
* `src/context/`: Alberga el proveedor de estado global de la aplicación.
* `src/reducers/`: Define la lógica centralizada de transición de estados y acciones.
* `src/models/`: Contiene las interfaces y definiciones estrictas de TypeScript.