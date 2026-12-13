# Play64 Library

Web para consultar un catálogo de videojuegos (centrado en Nintendo 64), filtrar títulos, pedir recomendaciones usando la API de Gemini y añadir sugerencias. Tiene diseño adaptativo: menú desplegable en móvil y barra lateral fija en ordenador.

## Archivos del proyecto

```text
Play64 Library/
├── assets/
│   └── logo.svg
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── index.html
└── README.md


Temática: Biblioteca y catálogo interactivo de videojuegos (enfocado en Nintendo 64) con filtros en tiempo real, recomendador con IA y buzón de sugerencias.
Objetivo: Permitir buscar y filtrar títulos al instante, pedir recomendaciones personalizadas con IA, ajustar preferencias visuales y enviar sugerencias de juegos.
Target: Aficionados a los videojuegos clásicos y retro, especialmente de Nintendo 64, que quieren explorar títulos y organizar su lista.
Alcance: Global (web pública accesible en línea).
Nombre del sitio: Play64 Library
Logo del sitio: assets/logo.svg
Paleta de colores: Estilo gris/azulado oscuro tipo Steam.
Nombre y URL API externa: Gemini API (https://generativelanguage.googleapis.com/v1beta)
Tipografía principal: system-ui, sans-serif (escala adaptable y jerarquía clara).
Tipografía secundaria: system-ui, sans-serif.
Repositorio GitHub: https://github.com/ricardsaura354/play64-library
Despliegue Vercel: https://play64-library.vercel.app/

Funcionamiento y capturas:
- Catálogo y tabla: Busca en tiempo real por palabra clave, filtra por género y muestra tanto las tarjetas como una tabla resumen.
- Diseño adaptativo y accesibilidad: Menú lateral en móvil y escritorio, botón para colapsar el menú lateral y selector de tamaño de texto.
- Recomendador IA y sugerencias: Llamada asíncrona a Gemini con fetch(), async/await y try...catch (con estado de carga y mensajes de error), más formulario validado con lista de sugerencias recientes.

Declaración Transparente de IA: He utilizado Inteligencia Artificial para arreglar ciertas partes de código, comprobar que el despliegue Vercel funcionara, + ayuda al utilizar Vercel + GitHub por primera vez y guiarme.   
