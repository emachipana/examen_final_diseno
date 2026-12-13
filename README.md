# Facultad de Ciencias Sociales — Programa de Innovación Social y Políticas Públicas

Sitio web informativo de la Facultad de Ciencias Sociales bajo enfoque **Mobile First**, **Bootstrap 5.3**, **accesibilidad** y **usabilidad**.

## Estructura del proyecto

```text
examen_final/
├── index.html                  # Página principal (Hero, indicadores, carrusel, pilares y decanato)
├── views/                      # Páginas internas
│   ├── plan-estudios.html      # Malla por etapas, buscador de asignaturas, campo laboral y docentes
│   └── admision.html           # Modalidades, cronograma 2027-I, formulario con validación y FAQ
├── styles/                     # Hojas de estilo CSS (Mobile First)
│   ├── main.css                # Variables, tipografía, accesibilidad, header, footer y reglas globales
│   ├── home.css                # Estilos específicos de index.html
│   ├── plan-estudios.css       # Estilos específicos de views/plan-estudios.html
│   └── admision.css            # Estilos específicos de views/admision.html
├── js/                         # Scripts de interactividad y validación
│   ├── main.js                 # Carrusel accesible (pausa/reanudar y reduced-motion) y botón volver arriba
│   ├── plan-estudios.js        # Buscador y filtro en vivo de asignaturas por etapa
│   └── admision.js             # Validación accesible del formulario, contador y mensajes de estado
├── img/                        # Recursos gráficos del sitio (fotografías e ícono)
└── README.md                   # Documentación breve de la estructura del proyecto
```

## Tecnologías utilizadas

- **HTML5 semántico** (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- **CSS3** con variables personalizadas y media queries `min-width` (Mobile First)
- **Bootstrap 5.3.3** y **Bootstrap Icons 1.11.3** (vía CDN)
- **Google Fonts** (`Merriweather` y `Plus Jakarta Sans`)
- **JavaScript (ES6+)** nativo

