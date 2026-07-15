# AraucoPro — AI_CONTEXT.md

> Leer este archivo al inicio de cada sesión para retomar exactamente donde quedamos.

---

## Arquitectura actual

Aplicación web de una sola página (SPA) en un único archivo HTML autocontenido:
**`araucopro_app_shell_v2.html`**

- Sin framework JS (vanilla). Sin dependencias externas.
- Todo el CSS está inline en dos bloques `<style>` en el `<head>`.
- Todo el JS está inline en un bloque `<script>` al final del `<body>`.
- Los datos son arrays/objetos JS hardcodeados (mockup/demo — no hay backend aún).

### Módulos / vistas

| ID vista            | Acceso desde menú              | Descripción                                     |
|---------------------|--------------------------------|-------------------------------------------------|
| `view-caja`         | Caja (sidebar)                 | Dashboard diario: ventas, efectivo, tarjeta     |
| `view-kpis`         | KPI's (sidebar)                | KBO, OKR, gráfico canales, ranking, KPI, KRI    |
| `view-resultados`   | Estado de Resultados (sidebar) | P&L cascada, gráfico mensual, tabla detalle     |
| `view-egresos`      | Egresos (sidebar)              | Clasificación de gastos, diario contable        |
| `view-facturacion`  | Comercial (sidebar)            | Cotizaciones, Notas de Venta, esqueleto Nubox   |

### Submenú Comercial (acordeón en sidebar)

```
Comercial
├── 📋 Cotizaciones
│   ├── Nueva Cotización   → abre modal #modalCotizacion
│   └── Ver Cotizaciones   → lista en #facturacionContent
├── 📓 Notas de Venta
│   ├── Nueva Nota de Venta → abre modal #modalNotaVenta
│   └── Ver Notas de Venta  → lista en #facturacionContent
├── 💲 Ventas              → sub-items (esqueleto pendiente)
├── 🛒 Compras             → sub-items (esqueleto pendiente)
├── 📖 Libros Electrónicos → sub-items (esqueleto pendiente)
├── 📝 Administración      → sub-items (esqueleto pendiente)
└── ⚙️  Configuración      → sub-items (esqueleto pendiente)
```

El acordeón es exclusivo: al abrir un grupo se cierran los demás (`toggleFacturacionSection`).

### Modales

- `#modalCotizacion` — popup de nueva cotización con: encabezado empresa, banco, vencimiento, cliente, productos, descuentos, observaciones, resumen financiero IVA.
- `#modalNotaVenta` — popup de nueva nota de venta (mismo patrón, más simple).

Ambos se abren con `openModal(id)` y se cierran con `closeModal(id)` o tecla Escape.

---

## Decisiones de diseño

1. **Un solo archivo HTML** — facilita la distribución del prototipo sin build tools.
2. **Datos hardcodeados** — mockup de demostración; la migración a API real es la siguiente fase.
3. **CSS variables** — colores centralizados en `:root`. Primario: `--violet: #6D28D9`. Acento teal para Notas de Venta.
4. **Acordeón exclusivo** — solo un subgrupo abierto a la vez para reducir ruido visual.
5. **Popups en lugar de páginas** — la creación de documentos (cotización, nota de venta) abre un overlay de pantalla completa, igual al patrón de Betty Software Retail.
6. **Variables de estado globales en JS**: `cotProductos[]`, `cotDescuentos[]`, `nvProductos[]`, `cotNextNum`, `nvNextNum`.

---

## Módulos pendientes

- [ ] Backend real y persistencia (reemplazar arrays hardcodeados)
- [ ] Módulo Inventario (submenú ya en sidebar, sin vista propia aún)
- [ ] UTI / Control de Mando (placeholder en sidebar)
- [ ] Configuración (placeholder en sidebar)
- [ ] Módulo completo de Ventas Electrónicas (esqueleto Nubox en sidebar)
- [ ] Módulo Compras (esqueleto)
- [ ] Libros Electrónicos / SII (esqueleto)
- [ ] Integración real con datos de ventas (hoy: datos manuales en `MESES_DATA`)
- [ ] Exportar cotización a PDF
- [ ] Enviar cotización por email desde el modal
- [ ] Vista detalle al hacer clic en "Ver" en la tabla de cotizaciones/notas de venta
- [ ] Módulo Configuración: datos empresa (RUT, nombre, banco, etc.) editables en lugar de hardcodeados

---

## Último archivo modificado

`araucopro_app_shell_v2.html` — sesión julio 2026

---

## Siguiente tarea exacta

**Revisar y testear v2**: abrir el archivo en el navegador y verificar:
1. Acordeón del sidebar funciona (solo un grupo abierto a la vez)
2. Sub-items muestran "Nueva Cotización" / "Ver Cotizaciones" (no "Ver pantalla")
3. "Nueva Cotización" abre el modal con todos los campos
4. Agregar producto en modal → se suma a tabla y actualiza resumen financiero
5. "Generar Cotización" cierra el modal y agrega la fila en la lista
6. Mismo flujo para Nota de Venta

Luego: implementar exportación a PDF del modal de cotización.
