# AraucoPro — Instrucciones CLAUDE.md

> Leer este archivo al inicio de cada sesión para retomar exactamente donde quedamos.

---

## Archivo activo

**`araucopro_app_shell_v3.html`** — versión actual de trabajo.
Convención de versiones: cada sesión con cambios significativos genera un nuevo número (v3 → v4, etc.) para poder subir a GitHub con historial claro.

---

## Arquitectura

SPA en un único archivo HTML autocontenido. Sin framework JS, sin dependencias externas. CSS y JS inline.

### Módulos / vistas

| ID vista | Acceso desde sidebar | Descripción |
|---|---|---|
| `view-caja` | Caja | Dashboard diario: ventas, efectivo, tarjeta |
| `view-kpis` | KPI's | KBO, OKR, gráfico canales, ranking, KPI, KRI |
| `view-resultados` | Estado de Resultados | P&L cascada, gráfico mensual, tabla detalle |
| `view-egresos` | Egresos | Clasificación de gastos, diario contable |
| `view-facturacion` | Comercial | Cotizaciones, Notas de Venta, esqueleto módulos |
| `view-configuracion` | Configuración | Empresa, Usuarios, Datos Bancarios, PPM |
| `view-prebalance` | Pre-Balance | Activos, Pasivos (créditos), Informes |

---

## Sidebar — estructura de navegación

```
🏠 Caja
📦 Inventario               ▾  (esqueleto)
🧾 Comercial                ▾  NUEVO
    📋 Cotizaciones             → ver-cotizaciones / modal #modalCotizacion
    📓 Notas de Venta           → ver-notas-venta / modal #modalNotaVenta
    💲 Ventas                  ▾ (esqueleto)
    🛒 Compras                 ▾ (esqueleto)
    📖 Libros Electrónicos     ▾ (esqueleto)
    📝 Administración          ▾ (esqueleto)
    ⚙️  Configuración (Comercial) ▾ (esqueleto)
💸 Egresos                  NUEVO
⚖️  Pre-Balance              ▾  NUEVO
    🏗️ Activos
    💳 Pasivos
    📑 Informes
📈 KPI's                    NUEVO
📊 Estado de Resultados     NUEVO
⚙️  Configuración            ▾  NUEVO
    🏢 Empresa
    👤 Usuarios
    🏦 Datos Bancarios
    📋 PPM e Impuestos
```

Acordeón exclusivo: Comercial, Pre-Balance y Configuración se cierran mutuamente al abrirse.

---

## Fuente única de datos: CONFIG_EMPRESA

Objeto JS global que centraliza todos los datos de la empresa. Los modales de Cotización y NV leen de aquí al abrirse.

```js
const CONFIG_EMPRESA = {
  nombre, razonSocial, rut, giro, direccion, ciudad, telefono, email,
  logo,          // base64 tras subir imagen
  m2,            // sala de ventas (alimenta KPI ventas/m2)
  diasHabiles,   // default mensual
  bancos: [{nombre, tipo, numero, titular, rut, email}],
  ppm,                  // % sobre ventas brutas
  provisionPrimeraCat,  // % sobre utilidad estimada
  usuarioActual: {nombre, rol}
}
```

---

## Módulo Pre-Balance

### Estructura de datos

```js
INVENTARIO_MOCK = {
  totalValorCosto: Number,
  categorias: [{nombre, valor}]
}

PREBALANCE_DATA = {
  activos: [{nombre, valor, vida_util}],   // activos fijos manuales
  pasivos: [{banco, cuenta, capital, cuota, nCuotas, tasa, tasaTipo, fechaInicio}]
}
```

### Amortización francesa (sistema francés)

- `tasaMensual = (1 + CAE_anual/100)^(1/12) − 1`  (si tipo = 'anual')
- `tasaMensual = tasa/100`                          (si tipo = 'mensual')
- Por cada cuota i: `interes = saldo × tm; capital = cuota − interes; saldo -= capital`
- `cuotaActualNum(fechaInicio)` = meses transcurridos desde 1ª cuota

### Doble punto de entrada para créditos

1. Egresos → Pregunta 1 → botón "Registrar cuota de crédito bancario → Pre-Balance" → `openModal('modalCredito')`
2. Pre-Balance → Pasivos → botón "Agregar Crédito" → `openModal('modalCredito')`

Ambos escriben en `PREBALANCE_DATA.pasivos`.

### Tratamiento en Estado de Resultados

- **Flujo / Diario Mensual de Egresos**: cuota completa (capital + interés)
- **Estado de Resultados detallado**: separado en "Gastos Financieros" (interés) y "Amortización" (capital)

### Secciones

| Sección | Contenido |
|---|---|
| Activos | KPI total activos, activos fijos (manual), inventario (desde INVENTARIO_MOCK) |
| Pasivos | KPI saldo/cuota total, cards por crédito con progreso y desglose interés/capital |
| Informes | Skeleton: Balance General, Tabla Amortización, Flujo Proyectado, Informe Pasivos |

---

## Módulo Configuración

### Secciones y permisos

| Sección | Todos los roles | Solo Admin |
|---|---|---|
| Empresa | Ver | Editar + subir logo |
| Usuarios | Ver | Editar / crear |
| Datos Bancarios | Ver | Editar |
| PPM e Impuestos | Ver | Editar |

### PPM vs Primera Categoría (distinción clave)
- **PPM**: anticipo mensual del impuesto anual, base = ventas brutas, se paga el día 20 junto con IVA
- **Provisión Primera Categoría**: estimación contable interna, base = utilidad neta, permite mostrar resultado real en Estado de Resultados
- No son impuestos distintos: el PPM pagado durante el año se descuenta del impuesto final en la declaración anual (F22)

---

## Modales Comercial

- `#modalCotizacion` — cotización con: encabezado empresa (lee CONFIG_EMPRESA), banco, vencimiento, cliente, productos, descuentos, observaciones, resumen IVA
- `#modalNotaVenta` — nota de venta (mismo patrón, más simple)
- `#modalCredito` — crédito bancario con amortización francesa en tiempo real

Variables de estado: `cotProductos[]`, `cotDescuentos[]`, `nvProductos[]`, `cotNextNum`, `nvNextNum`

---

## Convención de colores sidebar

| Nivel | Clase | Color activo |
|---|---|---|
| Nivel 1 (Caja, Comercial…) | `.nav-item.active` | Fondo violeta suave `#EDE9FB`, texto `#5B21B6` |
| Nivel 2 directo (Cotizaciones, Empresa…) | `.fact-sb-header` inline style | Fondo gris `#EFEFF2`, borde `#9CA3AF` |
| Nivel 3 sub-ítem | `.fact-sb-item.active` | Fondo `#EFEFF2`, borde `#9CA3AF` |

---

## Módulos pendientes

- [ ] Exportar cotización a PDF
- [ ] Enviar cotización por email desde modal
- [ ] Vista detalle al hacer clic en "Ver" en tabla cotizaciones/NV
- [ ] Módulo Clientes (cliente final + cliente mayorista/tercero)
- [ ] Estado de Resultados: separar "Gastos Financieros" vs "Amortización" cuando hay créditos en PREBALANCE_DATA
- [ ] Ventas, Compras, Libros Electrónicos (esqueletos pendientes)
- [ ] Inventario (placeholder en sidebar)
- [ ] Integración SII / DTE electrónico (campo reservado en Configuración)
- [ ] Backend real y persistencia (reemplazar arrays hardcodeados)

---

## Última versión

`araucopro_app_shell_v3.html` — sesión julio 2026 (Pre-Balance completo: Activos, Pasivos con amortización francesa, modal crédito)
