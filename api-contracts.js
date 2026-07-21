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
  Auth:       AuthAPI,
  Productos:  ProductosAPI,
  Inventario: InventarioAPI,
  Tiendas:    TiendasAPI,
  Usuarios:   UsuariosAPI,
  Ventas:     VentasAPI,
  Egresos:    EgresosAPI,
  Categorias: CategoriasAPI,
};

window.API_BASE_URL = API_BASE_URL;

console.log('[AraucoPro] API Contracts cargados. Base URL:', API_BASE_URL);
console.log('[AraucoPro] Módulos listos para conectar:', ['Productos', 'Inventario', 'Tiendas', 'Usuarios', 'Ventas']);
console.log('[AraucoPro] Módulos pendientes de back:', ['Auth/Multitenant', 'RRHH', 'Diario', 'Estado de Resultados']);
