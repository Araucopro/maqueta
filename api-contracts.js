/**
 * ============================================================
 * AraucoPro — API Contracts  (front ↔ back)
 * Backend: NestJS + Fastify + TypeORM + PostgreSQL
 * Repo:    https://github.com/betty-spa/desi-backend-nest  (branch: dev)
 * Base URL: configurable por env (ver API_BASE_URL abajo)
 * ============================================================
 *
 * CAMPO MAPPING FRONT ↔ BACK  (estado actual post-refactor)
 * ──────────────────────────────────────────────────────────
 *  FRONT (mock)          │  BACK (entidad real)      │ ESTADO
 * ───────────────────────┼───────────────────────────┼────────
 *  producto.name         │  Product.name             │ ✅ ALINEADO
 *  producto.size         │  ProductVariation.size    │ ✅ ALINEADO
 *  producto.brand        │  Product.brand            │ ✅ ALINEADO
 *  producto.sku          │  ProductVariation.sku     │ ✅ ALINEADO
 *  producto.stock        │  StoreProduct.stock       │ ✅ ALINEADO (cache)
 *  usuario.name          │  User.name                │ ✅ ALINEADO
 *  usuario.email         │  User.email               │ ✅ ALINEADO
 *  usuario.role (*)      │  User.role                │ ✅ ALINEADO (valores difieren, ver abajo)
 *  tienda.name           │  Store.name               │ ✅ ALINEADO
 *  tienda.rut            │  Store.rut                │ ✅ ALINEADO
 *  alerta.name           │  Alert.name               │ ✅ ALINEADO
 * ───────────────────────┼───────────────────────────┼────────
 *  producto.precio       │  StoreProduct.priceList   │ ⚠️  PENDIENTE (frente usa 'precio')
 *  producto.costo        │  StoreProduct.priceCost   │ ⚠️  PENDIENTE (frente usa 'costo')
 *  producto.categoria    │  Product.category?.name   │ ⚠️  PENDIENTE (frente usa 'categoria')
 *  tienda.direccion      │  Store.address            │ ⚠️  PENDIENTE
 *  tienda.ciudad         │  Store.city               │ ⚠️  PENDIENTE
 *  tienda.telefono       │  Store.phone              │ ⚠️  PENDIENTE
 *  tienda.tipo           │  Store.type               │ ⚠️  PENDIENTE (valores difieren)
 *  egreso.monto          │  Expense.amount           │ ⚠️  PENDIENTE
 *  egreso.fecha          │  Expense.deductibleDate   │ ⚠️  PENDIENTE
 *  egreso.categoria      │  Expense.type             │ ⚠️  PENDIENTE
 * ───────────────────────┼───────────────────────────┼────────
 * (*) Valores de role FRONT vs BACK:
 *   FRONT: gerente | admin | cajero | vendedor | contador | bodeguero | auditor | trabajador
 *   BACK:  admin   | store_manager  | consignado | tercero
 *   → Los adaptadores de cada módulo manejan esta traducción.
 * ──────────────────────────────────────────────────────────
 *
 * MÓDULOS SIN ENDPOINT AÚN (siguen mockeados):
 *  - Remuneraciones / RRHH (nómina, contratos, Previred)
 *  - Comisiones de venta del vendedor (ver ComisionesAPI más abajo)
 *  - Diario Contable / Estado de Resultados / Pre-Balance
 *  - Descuentos complejos (SpecialOffer existe pero no está expuesto aún)
 *  - Devoluciones
 *  - Alertas tributarias
 *  - Auth / Login / Multitenant (Fase 1 del plan de migración)
 */

// ── Configuración ────────────────────────────────────────────────
const API_BASE_URL = window.API_BASE_URL || 'http://localhost:3001';

async function apiFetch(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const token = window._sessionActual?.token || null;
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `HTTP ${res.status}`);
  }
  return res.json();
}

// ============================================================
// MÓDULO: AUTH
// Estado: ⏳ pendiente — requiere Fase 1 del plan multitenant
// ============================================================
const AuthAPI = {
  /**
   * Verificar si un email existe en el sistema.
   * Back pendiente: GET /auth/check-email?email=xxx
   * Respuesta esperada: { exists: bool, tenants: [{ tenantID, negocio, rubro, rol }] }
   */
  checkEmail: (email) => apiFetch(`/auth/check-email?email=${encodeURIComponent(email)}`),

  /**
   * Login de usuario tenant.
   * Back pendiente: POST /auth/login
   * Body: { email, password, tenantID? }
   * Respuesta: { access_token, user: { userID, name, email, role }, tenant: { tenantID, name, schema } }
   */
  login: (email, password, tenantID = null) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, tenantID }),
    }),

  /**
   * Login Master Admin.
   * Back pendiente: POST /master/auth/login
   * Body: { email, password }
   * Respuesta: { access_token, type: 'master' }
   */
  loginMaster: (email, password) =>
    apiFetch('/master/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
};

// ============================================================
// MÓDULO: PRODUCTOS
// Estado: ✅ endpoints disponibles en el back
// Controller: /products
// ============================================================
const ProductosAPI = {
  /**
   * GET /products?limit=50&offset=0
   * Respuesta: Product[] con variations[]
   * Cada variation tiene: variationID, sku, color, size
   * El stock y precio están en StoreProduct (ver InventarioAPI)
   */
  listar: (limit = 50, offset = 0) =>
    apiFetch(`/products?limit=${limit}&offset=${offset}`),

  /**
   * GET /products/:id
   */
  obtener: (productID) => apiFetch(`/products/${productID}`),

  /**
   * POST /products
   * Body: {
   *   name: string,
   *   description?: string,
   *   brand?: string,
   *   genre?: 'Hombre'|'Mujer'|'Unisex',
   *   categoryID?: string,
   *   image?: string,
   *   variations: [{
   *     sku: string,
   *     color?: string,
   *     size?: string
   *   }]
   * }
   */
  crear: (producto) =>
    apiFetch('/products', { method: 'POST', body: JSON.stringify(producto) }),

  /**
   * PATCH /products/:id
   */
  actualizar: (productID, cambios) =>
    apiFetch(`/products/${productID}`, {
      method: 'PATCH',
      body: JSON.stringify(cambios),
    }),

  /**
   * DELETE /products/:id
   */
  eliminar: (productID) =>
    apiFetch(`/products/${productID}`, { method: 'DELETE' }),

  // ── Adaptador: back → front  (campos ya alineados: name, size, brand, role)
  adaptarParaFront: (product, storeProduct = null) => ({
    productID:   product.productID,
    name:        product.name,           // ✅ ya alineado
    descripcion: product.description,
    brand:       product.brand,          // ✅ ya alineado
    genero:      product.genre,
    categoria:   product.category?.name, // ⚠️ front aún usa 'categoria' (string)
    categoryID:  product.categoryID,
    imagen:      product.image,
    variaciones: (product.variations || []).map(v => ({
      variationID: v.variationID,
      sku:         v.sku,
      size:        v.size,               // ✅ ya alineado
      color:       v.color,
      // precio/costo: ⚠️ front aún usa 'precio'/'costo' — pendiente de alinear
      stock:       storeProduct?.stock ?? 0,
      precio:      storeProduct?.priceList ?? 0,
      costo:       storeProduct?.priceCost ?? 0,
    })),
  }),

  // ── Adaptador: front → back  (sin traducción para campos ya alineados)
  adaptarParaBack: (mockProducto) => ({
    name:        mockProducto.name,       // ✅ ya alineado
    description: mockProducto.descripcion,
    brand:       mockProducto.brand,      // ✅ ya alineado
    genre:       mockProducto.genero,
    categoryID:  mockProducto.categoryID,
    image:       mockProducto.imagen,
    variations:  [{
      sku:   mockProducto.sku,
      size:  mockProducto.size,           // ✅ ya alineado
      color: mockProducto.color,
    }],
  }),
};

// ============================================================
// MÓDULO: INVENTARIO (StoreProduct)
// Estado: ✅ endpoints disponibles en el back
// Controller: /store-stock
// ============================================================
const InventarioAPI = {
  /**
   * GET /store-stock/inventory?storeID=uuid
   * Respuesta: StoreProduct[] con variation y stock/precio
   */
  obtenerPorTienda: (storeID) =>
    apiFetch(`/store-stock/inventory?storeID=${storeID}`),

  /**
   * POST /store-stock/transfer
   * Body: {
   *   targetStoreID: string,
   *   items: [{ variationID: string, quantity: number, purchaseCost: number }]
   * }
   */
  transferirStock: (targetStoreID, items) =>
    apiFetch('/store-stock/transfer', {
      method: 'POST',
      body: JSON.stringify({ targetStoreID, items }),
    }),

  /**
   * PATCH /store-stock/:storeProductID/price
   * Body: { salePrice: number }
   */
  actualizarPrecio: (storeProductID, salePrice) =>
    apiFetch(`/store-stock/${storeProductID}/price`, {
      method: 'PATCH',
      body: JSON.stringify({ salePrice }),
    }),

  // ── Adaptador: StoreProduct → formato inventario del front ──
  adaptarParaFront: (storeProduct) => ({
    storeProductID: storeProduct.storeProductID,
    sku:            storeProduct.variation?.sku,
    nombre:         storeProduct.variation?.product?.name,
    talla:          storeProduct.variation?.size,
    color:          storeProduct.variation?.color,
    stock:          storeProduct.stock,
    precio:         storeProduct.priceList,
    costo:          storeProduct.priceCost,
    marca:          storeProduct.variation?.product?.brand,
    categoria:      storeProduct.variation?.product?.category?.name,
  }),
};

// ============================================================
// MÓDULO: TIENDAS
// Estado: ✅ endpoints disponibles en el back
// Controller: /stores
// ============================================================
const TiendasAPI = {
  /**
   * GET /stores
   * Respuesta: Store[]
   */
  listar: () => apiFetch('/stores'),

  /**
   * GET /stores/:id
   */
  obtener: (storeID) => apiFetch(`/stores/${storeID}`),

  /**
   * GET /stores/:id/users
   */
  obtenerUsuarios: (storeID) => apiFetch(`/stores/${storeID}/users`),

  /**
   * POST /stores
   * Body: {
   *   name: string,
   *   rut: string,
   *   address: string,
   *   phone: string,
   *   city: string,
   *   location: string,
   *   email: string,
   *   type: 'central'|'franchise'|'consignment'|'third_party',
   *   isCentralStore?: boolean,
   *   storeImg?: string
   * }
   */
  crear: (tienda) =>
    apiFetch('/stores', { method: 'POST', body: JSON.stringify(tienda) }),

  /**
   * PATCH /stores/:id
   */
  actualizar: (storeID, cambios) =>
    apiFetch(`/stores/${storeID}`, {
      method: 'PATCH',
      body: JSON.stringify(cambios),
    }),

  /**
   * DELETE /stores/:id
   */
  eliminar: (storeID) =>
    apiFetch(`/stores/${storeID}`, { method: 'DELETE' }),

  // ── Adaptadores ──
  // ⚠️ 'name' ya alineado; 'direccion','ciudad','telefono','tipo' pendientes de alinear en front
  adaptarParaFront: (store) => ({
    storeID:     store.storeID,
    name:        store.name,       // ✅ ya alineado
    rut:         store.rut,
    direccion:   store.address,    // ⚠️ front aún usa 'direccion'
    ciudad:      store.city,       // ⚠️ front aún usa 'ciudad'
    telefono:    store.phone,      // ⚠️ front aún usa 'telefono'/'tel'
    email:       store.email,
    tipo:        store.type,       // ⚠️ valores difieren (frente usa 'tienda'/'bodega')
    esCentral:   store.isCentralStore,
    imagen:      store.storeImg,
  }),

  adaptarParaBack: (mockTienda) => ({
    name:           mockTienda.name,          // ✅ ya alineado
    rut:            mockTienda.rut,
    address:        mockTienda.direccion,     // ⚠️ pendiente
    city:           mockTienda.ciudad,        // ⚠️ pendiente
    phone:          mockTienda.tel || mockTienda.telefono, // ⚠️ pendiente
    email:          mockTienda.email,
    location:       mockTienda.ubicacion || mockTienda.name,
    type:           mockTienda.tipo || 'central',
    isCentralStore: mockTienda.esCentral || false,
  }),
};

// ============================================================
// MÓDULO: USUARIOS
// Estado: ✅ endpoints disponibles en el back
// Controller: /users
// Roles back: admin | store_manager | consignado | tercero
// Roles front: gerente | admin | cajero | bodeguero
// ============================================================
const UsuariosAPI = {
  /**
   * GET /users
   */
  listar: () => apiFetch('/users'),

  /**
   * GET /users/:email  (busca por email, no por ID)
   */
  buscarPorEmail: (email) => apiFetch(`/users/${email}`),

  /**
   * GET /users/:id/stores
   */
  obtenerTiendas: (userID) => apiFetch(`/users/${userID}/stores`),

  /**
   * POST /users
   * Body: { name, email, role, password, userImg? }
   */
  crear: (usuario) =>
    apiFetch('/users', { method: 'POST', body: JSON.stringify(usuario) }),

  /**
   * PATCH /users/:id
   */
  actualizar: (userID, cambios) =>
    apiFetch(`/users/${userID}`, {
      method: 'PATCH',
      body: JSON.stringify(cambios),
    }),

  /**
   * DELETE /users/:id
   */
  eliminar: (userID) =>
    apiFetch(`/users/${userID}`, { method: 'DELETE' }),

  // ── Mapa de roles front → back ──
  ROL_MAP_TO_BACK: {
    'gerente':    'admin',
    'admin':      'store_manager',
    'cajero':     'store_manager',
    'bodeguero':  'store_manager',
  },

  // ── Mapa de roles back → front ──
  ROL_MAP_TO_FRONT: {
    'admin':         'gerente',
    'store_manager': 'admin',
    'consignado':    'cajero',
    'tercero':       'bodeguero',
  },

  // ── Adaptadores ──
  // name y role ya alineados; role VALUES difieren entre front y back
  adaptarParaFront: (user) => ({
    userID:  user.userID,
    name:    user.name,    // ✅ ya alineado
    email:   user.email,   // ✅ ya alineado
    // ⚠️ role: traduce valor back→front (los valores no son 1:1)
    role:    UsuariosAPI.ROL_MAP_TO_FRONT[user.role] || user.role,
    imagen:  user.userImg,
  }),

  adaptarParaBack: (mockUsuario) => ({
    name:     mockUsuario.name,   // ✅ ya alineado
    email:    mockUsuario.email,  // ✅ ya alineado
    // ⚠️ role: traduce valor front→back
    role:     UsuariosAPI.ROL_MAP_TO_BACK[mockUsuario.role] || 'store_manager',
    password: mockUsuario.password || 'AraucoPro2024!',
    userImg:  mockUsuario.imagen || null,
  }),
};

// ============================================================
// MÓDULO: VENTAS (POS / Caja)
// Estado: ✅ endpoints disponibles en el back
// Controller: /sales
// ============================================================
const VentasAPI = {
  /**
   * GET /sales
   */
  listar: () => apiFetch('/sales'),

  /**
   * GET /sales/:id
   */
  obtener: (saleID) => apiFetch(`/sales/${saleID}`),

  /**
   * POST /sales
   * Body: {
   *   storeID: string,
   *   paymentType: 'Efectivo'|'Débito'|'Crédito',
   *   items: [{
   *     variationID: string,
   *     quantity: number,
   *     unitPrice: number
   *   }]
   * }
   */
  crear: (storeID, paymentType, items) =>
    apiFetch('/sales', {
      method: 'POST',
      body: JSON.stringify({ storeID, paymentType, items }),
    }),

  /**
   * PATCH /sales/:id/status
   * Body: { status: 'Pendiente'|'Pagado'|'Anulado' }
   */
  actualizarEstado: (saleID, status) =>
    apiFetch(`/sales/${saleID}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  // ── Adaptador: convierte carrito del POS al formato del back ──
  adaptarCarritoParaBack: (carrito, storeID, metodoPago) => ({
    storeID:     storeID,
    paymentType: metodoPago, // 'Efectivo' | 'Débito' | 'Crédito'
    items: carrito.map(item => ({
      variationID: item.variationID, // ⚠️ el front mock usa sku, back necesita variationID
      quantity:    item.cantidad,
      unitPrice:   item.precio,
    })),
  }),
};

// ============================================================
// MÓDULO: EGRESOS (Expenses)
// Estado: ✅ entidad existe en el back (Store.expenses)
//         ⏳ falta controller/endpoint CRUD expuesto
// Nota para Felipe: crear ExpensesController con CRUD básico
// ============================================================
const EgresosAPI = {
  /**
   * PENDIENTE: GET /expenses?storeID=uuid
   * Respuesta esperada: Expense[]
   * Entidad: { id, name, amount, deductibleDate, type, storeID }
   * Tipos: financial | operational | administrative
   */
  listar: (storeID) => apiFetch(`/expenses?storeID=${storeID}`),

  /**
   * PENDIENTE: POST /expenses
   * Body: { name, amount, deductibleDate, type, storeID }
   */
  crear: (egreso) =>
    apiFetch('/expenses', { method: 'POST', body: JSON.stringify(egreso) }),

  // ── Mapa categorías front → back ──
  CATEGORIA_MAP: {
    'Gasto de Administración': 'administrative',
    'Gasto Operacional':       'operational',
    'Gasto Financiero':        'financial',
  },

  adaptarParaBack: (mockEgreso, storeID) => ({
    name:            mockEgreso.nombre,
    amount:          mockEgreso.monto,
    deductibleDate:  mockEgreso.fecha,
    type:            EgresosAPI.CATEGORIA_MAP[mockEgreso.categoria] || 'operational',
    storeID:         storeID,
  }),
};

// ============================================================
// MÓDULO: CATEGORÍAS
// Estado: ✅ módulo existe en el back
//         ⏳ controller aún no revisado
// ============================================================
const CategoriasAPI = {
  listar: () => apiFetch('/categories'),
  crear:  (cat) => apiFetch('/categories', { method: 'POST', body: JSON.stringify(cat) }),
};

// ============================================================
// MÓDULO: COMPRAS (Facturas de proveedor recibidas vía SII/OpenFactura)
// Estado: ⏳ pendiente — integración OpenFactura pendiente
// Lógica front: COMPRAS_MOCK en app.js — 3 estados: recibida | en_inventario | rechazada
// Flujo: Compras → Ver factura → "Ingresar Mercadería ↗" → pre-llena modal IM
// Notas de diseño (sesión 2026-07-23):
//   - Libro de Compras: AUTOMÁTICO al recibir (no requiere acción del usuario)
//   - Aceptación tácita SII: 8 días hábiles sin rechazo = aceptada automáticamente
//   - "Nueva Compra" manual: formulario para compras al extranjero, Declaración de Ingreso, etc.
//   - Tabs UI: Recibidas / En Inventario / Rechazadas (simplificado vs Nubox)
// ============================================================
const ComprasAPI = {
  /**
   * PENDIENTE (OpenFactura): GET /compras?storeID=uuid&desde=YYYY-MM-DD&hasta=YYYY-MM-DD
   * Respuesta esperada: DTE[] con líneas de detalle
   * Campos clave por DTE:
   *   folio, tipo, fecha, rut, proveedor, exento, neto, iva, total, estado
   *   lineas: [{ desc, sku?, qty, precio, neto }]
   * Fuente real: API OpenFactura → SII inbox del tenant
   */
  listar: (storeID, desde, hasta) =>
    apiFetch(`/compras?storeID=${storeID}&desde=${desde}&hasta=${hasta}`),

  /**
   * PENDIENTE: GET /compras/:folio/xml
   * Retorna el XML DTE parseado como JSON para pre-llenar Ingresar Mercadería
   */
  obtenerXML: (folio) => apiFetch(`/compras/${folio}/xml`),

  /**
   * PENDIENTE: PATCH /compras/:folio/estado
   * Body: { estado: 'rechazada' | 'en_inventario' }
   * La transición recibida → en_inventario ocurre al confirmar Ingresar Mercadería
   */
  actualizarEstado: (folio, estado) =>
    apiFetch(`/compras/${folio}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ estado }),
    }),
};

// ============================================================
// MÓDULO: INGRESAR MERCADERÍA (Recepción física de stock)
// Estado: ⏳ pendiente — lógica front completa, back por definir
// Lógica front: IM_FILAS + IM_PENDIENTES en app.js (closure IIFE)
// Notas de diseño (sesión 2026-07-23):
//   - IM_PENDIENTES persiste entre sesiones (NO se borra al cerrar modal)
//   - PPP para primer ingreso: si el SKU no existe en INV_PRODUCTOS, PPP = costo neto
//   - Pre-llenado desde Compras: imDesdeFactura(idx) inyecta COMPRAS_MOCK[idx].lineas en IM_FILAS
//   - Al confirmar: si vino de factura, COMPRAS_MOCK[idx].estado → 'en_inventario'
//   - Precio plaza = PPP × Factor (bidireccional: editar uno actualiza el otro)
// ============================================================
const IngresarMercaderiaAPI = {
  /**
   * PENDIENTE: POST /inventario/ingreso
   * Body: {
   *   storeID:    string,
   *   proveedor:  string,
   *   factura:    string,
   *   fecha:      string (YYYY-MM-DD),
   *   lineas: [{
   *     sku:         string,
   *     nombre:      string,
   *     qty:         number,       // unidades ingresadas (recibido - dañadas)
   *     costoNeto:   number,       // precio unitario neto
   *     nuevoPPP:    number,       // costo promedio ponderado calculado en front
   *     precioPlaza: number,       // precio venta con IVA sugerido
   *     factor:      number,       // markup aplicado
   *     esNuevo:     boolean,      // true = producto nuevo a crear en inventario
   *   }],
   *   discrepancias: [{            // actas generadas automáticamente
   *     sku:       string,
   *     nombre:    string,
   *     tipo:      'falta' | 'exceso' | 'daniado',
   *     qty:       number,
   *     ulabel:    string,
   *     estado:    'pendiente',
   *   }]
   * }
   * Efecto back: actualiza StoreProduct.stock y priceCost (PPP), crea productos nuevos si esNuevo
   */
  confirmar: (payload) =>
    apiFetch('/inventario/ingreso', { method: 'POST', body: JSON.stringify(payload) }),
};

// ============================================================
// MÓDULO: ACTAS DE DISCREPANCIAS
// Estado: ⏳ pendiente — lógica front completa en IM_PENDIENTES[]
// Notas de diseño (sesión 2026-07-23):
//   - Estados por tipo:
//     falta:   pendiente | reliquidacion | nota_credito | reposicion | resuelto
//     daniado: pendiente | nota_credito | reposicion | resuelto
//     exceso:  pendiente | devolucion | aceptar
//   - "aceptar" (exceso): acepta unidades extras ya en stock, rebaja costo neto por unidad
//   - "devolucion" (exceso): ÚNICO estado que modifica stock automáticamente (resta qty)
//   - Todas las demás resoluciones son documentales (no tocan stock)
//   - reposicion (falta/daniado): las unidades entran vía nuevo Ingresar Mercadería futuro
// ============================================================
const ActasAPI = {
  /**
   * PENDIENTE: GET /actas?storeID=uuid
   * Respuesta esperada: Acta[]
   */
  listar: (storeID) => apiFetch(`/actas?storeID=${storeID}`),

  /**
   * PENDIENTE: PATCH /actas/:id/estado
   * Body: { estado: string, nota?: string }
   * Efecto automático back: si tipo=exceso y estado=devolucion → restar qty del stock
   */
  actualizarEstado: (actaID, estado, nota = '') =>
    apiFetch(`/actas/${actaID}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ estado, nota }),
    }),
};

// ============================================================
// MÓDULO: COMISIONES DE VENTA (Remuneración variable del vendedor)
// Estado: ⏳ pendiente — lógica front completa en index.html (drawer Ficha → tab Comisiones)
// Aplica a: rol front 'vendedor' (constante ROLES_CON_COMISION en el front)
//
// REGLA DE NEGOCIO (estándar para todo tenant y todo rubro: supermercado / ferretería / retail)
//   comisión_mes = Σ (neto de los DTE aceptados por el SII emitidos con el userID del vendedor
//                     dentro del mes calendario)
//                  − Σ (neto de anulaciones y notas de crédito del MISMO período)
//                  × pct        (0,1% ≤ pct ≤ 20%, paso 0,1)
//                  acotado por topeMensual si topeMensual > 0
//
//   • Base: NETO SIN IVA. Para DTE exentos (41, 34) el neto es el total del documento.
//   • Devengo: al EMITIR el documento, no al cobrarlo (Art. 54 bis C.T.).
//   • El corte del período es el mes calendario del tenant (America/Santiago).
//
// TRATAMIENTO EN REMUNERACIONES (Chile)
//   • La comisión es remuneración (Art. 41 y 42 letra c C.T.) → IMPONIBLE y TRIBUTABLE:
//     entra a la base de AFP, salud, AFC e Impuesto Único de 2ª Categoría.
//   • Genera SEMANA CORRIDA (Art. 45): comisión / días que debió laborar × domingos y festivos.
//     El front usa una aproximación mensual; el BACK debe calcularla SEMANA a SEMANA
//     y considerar los festivos legales del período.
//   • Entra en la base de la gratificación Art. 50, de las horas extra y de las indemnizaciones.
//   • ⚠️ Art. 54 bis: la comisión ya devengada NO puede descontarse por hechos ajenos al
//     trabajador. Regla a implementar: una NC del mismo período rebaja la base; una NC de un
//     período ya liquidado NO reversa la comisión pagada (dejar traza, no descontar).
//   • La liquidación debe emitirse con ANEXO detallando cada operación y su cálculo
//     (Art. 54 bis, inciso final) → endpoint obtenerPeriodo() devuelve ese detalle.
// ============================================================
const ComisionesAPI = {
  /**
   * PENDIENTE: GET /comisiones/config/:userID
   * Respuesta esperada: {
   *   userID: string,
   *   activa: boolean,
   *   pct: number,                 // 0.1 – 20 (porcentaje, 1 decimal)
   *   base: 'neto_sin_iva',
   *   docs: number[],              // tipos DTE que comisionan: [39, 33, 41, 34]
   *   descontarNC: boolean,        // true = las NC del mismo período rebajan la base
   *   topeMensual: number,         // 0 = sin tope
   *   vigenteDesde: string         // YYYY-MM-DD (fecha del anexo de contrato)
   * }
   */
  obtenerConfig: (userID) => apiFetch(`/comisiones/config/${userID}`),

  /**
   * PENDIENTE: PUT /comisiones/config/:userID
   * Body: mismo shape que obtenerConfig (sin userID)
   * Validaciones back: pct entre 0.1 y 20 · docs ⊆ [39,33,41,34] · topeMensual ≥ 0
   * Efecto: versiona el cambio (auditoría) — modificar el % es modificar la remuneración pactada.
   */
  guardarConfig: (userID, config) =>
    apiFetch(`/comisiones/config/${userID}`, {
      method: 'PUT',
      body: JSON.stringify(config),
    }),

  /**
   * PENDIENTE: GET /comisiones/periodo?userID=uuid&periodo=YYYY-MM
   * Respuesta esperada: {
   *   userID, periodo,
   *   nDocs: number,
   *   ventaNeta: number,           // Σ neto DTE aceptados
   *   notasCredito: number,        // Σ neto NC / anulaciones del período
   *   baseComisionable: number,    // ventaNeta − notasCredito (mínimo 0)
   *   pct: number,
   *   comisionBruta: number,
   *   topeAplicado: boolean,
   *   comision: number,            // monto final del período (haber imponible)
   *   semanaCorrida: number,       // Art. 45 — calculada semana a semana en el back
   *   detalle: [{                  // anexo obligatorio Art. 54 bis
   *     folio: string, tipoDTE: 39|33|41|34|61, fecha: 'YYYY-MM-DD',
   *     neto: number, comision: number, anulado: boolean
   *   }]
   * }
   * Query real sugerida: sales/DTE WHERE userID = ? AND fecha BETWEEN inicio_mes AND fin_mes
   *                      AND estadoSII = 'aceptado'
   */
  obtenerPeriodo: (userID, periodo) =>
    apiFetch(`/comisiones/periodo?userID=${userID}&periodo=${periodo}`),

  /**
   * PENDIENTE: GET /comisiones/resumen?periodo=YYYY-MM
   * Ranking del período para todos los vendedores del tenant (usado en KPI's y RRHH).
   */
  resumenPeriodo: (periodo) => apiFetch(`/comisiones/resumen?periodo=${periodo}`),

  // ── Adaptador: back → front (shape usuario.comision del mock) ──
  adaptarParaFront: (cfg) => ({
    activa:      !!cfg.activa,
    pct:         Number(cfg.pct) || 0,
    base:        cfg.base || 'neto_sin_iva',
    docs:        cfg.docs || [39, 33, 41, 34],
    descontarNC: cfg.descontarNC !== false,
    topeMensual: Number(cfg.topeMensual) || 0,
  }),

  // ── Adaptador: front → back ──
  adaptarParaBack: (comisionMock) => ({
    activa:      !!comisionMock.activa,
    pct:         Math.min(20, Math.max(0.1, Number(comisionMock.pct) || 0)),
    base:        'neto_sin_iva',
    docs:        comisionMock.docs || [39, 33, 41, 34],
    descontarNC: comisionMock.descontarNC !== false,
    topeMensual: Number(comisionMock.topeMensual) || 0,
  }),
};

// ============================================================
// MÓDULOS PENDIENTES (solo en mock, sin back aún)
// ============================================================
/*
  RRHH / Remuneraciones:
    - Necesita: Employee entity, Payroll entity, Contrato entity
    - Endpoints: /employees, /payroll, /previred
    - Estimado Felipe: 5-7 días

  Diario Contable:
    - Puede derivarse de Sales + Expenses agregados
    - Endpoint sugerido: GET /reports/diario?storeID=xxx&mes=2026-07
    - Estimado Felipe: 3-4 días (query agregada sobre tablas existentes)

  Estado de Resultados / Pre-Balance:
    - Endpoint sugerido: GET /reports/estado-resultados?storeID=xxx&periodo=2026-07
    - GET /reports/pre-balance?storeID=xxx
    - Estimado Felipe: 2-3 días (depende de Diario Contable)

  Auth / Multitenant (Fase 1 del plan de Felipe):
    - Ver MIGRATION-MULTITENTANT.md en el repo
    - Estimado: 15-22 días para migración completa
    - Prioridad máxima antes de conectar cualquier módulo en producción
*/

// Exportar para uso global en app.js
window.API = {
  Auth:               AuthAPI,
  Productos:          ProductosAPI,
  Inventario:         InventarioAPI,
  Tiendas:            TiendasAPI,
  Usuarios:           UsuariosAPI,
  Ventas:             VentasAPI,
  Egresos:            EgresosAPI,
  Categorias:         CategoriasAPI,
  Compras:            ComprasAPI,           // ⏳ pendiente OpenFactura
  IngresarMercaderia: IngresarMercaderiaAPI, // ⏳ pendiente back
  Actas:              ActasAPI,              // ⏳ pendiente back
  Comisiones:         ComisionesAPI,         // ⏳ pendiente back (remuneración variable vendedor)
};

window.API_BASE_URL = API_BASE_URL;

console.log('[AraucoPro] API Contracts cargados. Base URL:', API_BASE_URL);
console.log('[AraucoPro] Módulos listos para conectar:', ['Productos', 'Inventario', 'Tiendas', 'Usuarios', 'Ventas']);
console.log('[AraucoPro] Módulos pendientes de back:', ['Auth/Multitenant', 'RRHH', 'Comisiones', 'Diario', 'Estado de Resultados', 'Compras/OpenFactura', 'IngresarMercaderia', 'Actas']);
