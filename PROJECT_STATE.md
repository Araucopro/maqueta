# AraucoPro — Estado del proyecto (mockup)

## Arquitectura actual
Un solo archivo estático, sin build ni dependencias: `araucopro_app_shell.html`.
Contiene HTML + CSS + JS en un único `<script>` al final del `<body>`.

Vistas (cada una es un `<div id="view-X">` alternado por JS del sidebar):
- `view-caja` — dashboard tipo POS (resumen diario, ventas del mes vs meta).
- `view-egresos` — módulo de clasificación de gastos (guía de 3 preguntas → formulario → Diario Contable).
- `view-kpis` — gráfico de evolución de ventas por canal (Presencial/Mayorista/Web), ventana móvil de 16 meses.
- `view-resultados` — Estado de Resultados: tarjetas resumen, barra de composición, gráfico de evolución mensual apilado, cascada P&L completa (con IVA/PPM), tabla "Detalle mensual".

## Modelo de datos central
- `MESES_DATA[0..11]` — array de 12 meses (año 2026 fijo), cada uno un objeto con:
  `ventas, costoMerc, comisionVentasPct, comisionBoletas, boletasEmitidas, fletes, viaticos, marketing, arriendo, personalLuzInternet, diesel, ingresosFin, gastosFin, otrosIng, otrosGast, creditoFiscalNuevo`.
- `MES_VACIO` — plantilla con todos los campos en 0.
- `IVA_SERIES` (`computeIvaSeries()`) — cálculo **secuencial** de Débito/Crédito/Remanente IVA para los 12 meses, en orden cronológico (el remanente de un mes se arrastra al siguiente). Esto **no** se recalcula por período seleccionado — se computa una vez para todo el año y luego se suma según el período.
- `HOY_MOCKUP = new Date(2026,6,13)` (13-jul-2026), `HOY_ANIO`, `HOY_MES` — fecha de referencia fija para esta maqueta. En producción, reemplazar por `new Date()` real.
- `buildVentana()` — ventana móvil de 16 meses (12 atrás + mes actual + 3 futuros) usada por los gráficos de evolución (Estado de Resultados y KPI's). Los 3 meses futuros se muestran en blanco/punteado a propósito.
- `PERIODO_MESES` — mapa de selector de período (mes_actual, q1..q4, ult3/6/12, año actual/anterior) a arrays de índices de mes.

## Decisiones de diseño registradas
- IVA crédito fiscal de una compra = `Monto Neto × 1,19 − Monto Neto` = `Monto Neto × 19%` (regla fija, ya en memoria de usuario).
- "Gastos" en las tarjetas resumen = todo lo que reduce Utilidad Bruta → Utilidad Neta (operativos + financieros + PPM + IVA).
- Documentos emitidos (boletas + facturas) van juntos en una sola comisión "$80 neto × N documentos".
- Julio se dejó en $0 de ventas para visualizar el año "limpio" (sesión anterior).

## Tarea en curso
**COMPLETADA** — dataset enero-julio 2026 aplicado, campo `aduanero` integrado en los 3 puntos de cálculo (tabla, cascada, gráfico), regla de "gastos fijos futuros: se visualizan pero no se contabilizan" implementada vía `esFuturoRespectoHoy(mesIdx)` en `updateResultados()`. Verificado con pruebas jsdom: Julio muestra utilidad negativa (-$3.500.000, ventas $0 + fijos del mes), Q1 da $3.017.467 de utilidad, "Año actual" excluye agosto-diciembre de los totales aunque la fila de agosto sigue visible en la tabla con su gasto real ($5.000.000). Diario Contable y KPI's actualizados para reflejar el mismo dataset.

## Último archivo modificado
`/home/claude/mockup/araucopro_app_shell.html` — 6 pasos aplicados y verificados. Publicado en `/mnt/user-data/outputs/araucopro_app_shell.html`.

## Siguiente tarea exacta
Ninguna pendiente. A la espera de la próxima instrucción del usuario.
