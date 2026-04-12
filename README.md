# GameVault - Inventario de Videojuegos

## Descripción

GameVault es una aplicación web interactiva que permite buscar videojuegos mediante una API externa y gestionarlos en un inventario personal.

La aplicación incluye funcionalidades avanzadas como paginación de resultados, sistema de favoritos y filtrado dinámico, permitiendo al usuario organizar su colección de forma eficiente sin recargar la página.

---

## Funcionalidades

- Búsqueda de videojuegos mediante API externa
- Paginación de resultados de búsqueda
- Añadir juegos al inventario personal
- Eliminar juegos del inventario
- Marcar juegos como favoritos
- Filtrar juegos (todos / favoritos)
- Búsqueda en tiempo real dentro del inventario
- Modo oscuro / claro con persistencia

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage
- API externa de videojuegos (RAWG)

---

## API utilizada

Se ha utilizado la API de videojuegos RAWG para obtener información en tiempo real:

https://rawg.io/apidocs

---

##  Instalación y uso

1. Clonar o descargar el proyecto
2. Abrir la carpeta en Visual Studio Code
3. Ejecutar con Live Server
4. Introducir un nombre de videojuego en el buscador
5. Navegar entre páginas de resultados
6. Añadir juegos al inventario y gestionarlos

---

##  Estructura del proyecto
/js
├── app.js
├── api.js
├── ui.js
├── storage.js
└── clases/
└── Juego.js
/css
└── estilos.css
index.html
README.md


---

## Uso básico

- Buscar un juego → se muestran resultados desde la API
- Navegar páginas → visualizar más resultados
- Añadir juego → se guarda en el inventario
- Marcar ⭐ → se añade a favoritos
- Filtrar → ver todos o solo favoritos
- Buscar dentro → filtrar inventario en tiempo real

---

## Arquitectura

La aplicación sigue una estructura modular basada en:

- **POO**: Clase `Game` para representar los datos
- **API**: Módulo separado para consumo de datos externos
- **UI**: Manipulación del DOM desacoplada
- **Storage**: Gestión de datos persistentes con localStorage

---

## Problemas encontrados

- Inconsistencia en nombres de propiedades (`favorite` vs `favorito`)
- Sincronización entre filtros y búsqueda
- Gestión del estado global (modo favoritos)
- Implementación de la paginación y control de páginas
- Ocultacion de la api_key 

---

## Conclusiones

Este proyecto ha permitido aplicar conceptos clave como:

- Programación orientada a objetos
- Manipulación dinámica del DOM
- Consumo de APIs con fetch
- Gestión de estados (filtros y paginación)
- Persistencia de datos en el navegador

La inclusión de paginación y filtrado avanzado mejora significativamente la experiencia del usuario.

---
## Autor

 https://github.com/0-frank