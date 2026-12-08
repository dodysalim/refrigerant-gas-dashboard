# KrioMetrics · HTML dashboard

[Español](#español) · [English](#english) · [Demo ES](https://dodysalim.github.io/refrigerant-gas-dashboard/web/?ui=es) · [Demo EN](https://dodysalim.github.io/refrigerant-gas-dashboard/web/?ui=en)

## Español

- `index.html`: estructura de cinco vistas y selector ES/EN.
- `styles.css`: diseño visual adaptable y tema oscuro.
- `app.js`: navegación, filtros, métricas, gráficos, calculadora, comparación y ciclo.
- `i18n.js`: traducciones de presentación y resúmenes en inglés de las 55 fichas. No altera identificadores, categorías de filtrado ni puntos P-T.
- `data/`: catálogo fuente y recursos precargados.

Ejecuta `python -m http.server 8000 --directory web` desde la raíz y abre `http://localhost:8000/?ui=es`. El selector recarga la vista en el idioma elegido, reiniciando filtros y selecciones. Las curvas son estimaciones educativas; las alternativas del catálogo no establecen compatibilidad técnica.

## English

- `index.html`: five-view structure and ES/EN selector.
- `styles.css`: responsive styling and dark theme.
- `app.js`: navigation, filters, metrics, charts, calculator, comparison and cycle.
- `i18n.js`: presentation translations and English summaries of all 55 entries. IDs, filtering categories and P-T points are unchanged.
- `data/`: source catalog and preloaded assets.

Run `python -m http.server 8000 --directory web` from the repository root and open `http://localhost:8000/?ui=en`. Switching languages reloads the view and resets selections and filters. Curves are educational estimates; catalog alternatives do not establish technical compatibility.
