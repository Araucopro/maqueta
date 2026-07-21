  // ===================== MOCK: PRODUCTOS =====================
  const PRODUCTOS_MOCK = [
    {sku:'7602640213838', name:'Pantalon Kannu Primera Capa Mujer', size:'XS', brand:'Kannu', categoria:'Vestuario', precio:18990, stock:3},
    {sku:'7602640213845', name:'Pantalon Kannu Primera Capa Mujer', size:'M',  brand:'Kannu', categoria:'Vestuario', precio:18990, stock:5},
    {sku:'7602640213852', name:'Pantalon Kannu Primera Capa Hombre', size:'L', brand:'Kannu', categoria:'Vestuario', precio:19990, stock:2},
    {sku:'7602640210523', name:'Polar Kannu Cuadritos Verde', size:'XL',       brand:'Kannu', categoria:'Vestuario', precio:28989, stock:4},
    {sku:'1959490524840', name:'D3SI® La Fusta Outdoor Senderismo Trekking', size:'36', brand:'D3SI', categoria:'Calzado', precio:86990, stock:2},
    {sku:'1959490524857', name:'D3SI® La Fusta Outdoor Senderismo Trekking', size:'38', brand:'D3SI', categoria:'Calzado', precio:86990, stock:1},
    {sku:'1959490524864', name:'D3SI® Laniakea', size:'36', brand:'D3SI', categoria:'Calzado', precio:89900, stock:3},
    {sku:'7884887286732', name:'Pantalon Ellus Cotele Hombre', size:'50', brand:'Ellus', categoria:'Vestuario', precio:38990, stock:2},
    {sku:'1126276498700', name:'Chaleco Trekking Acolchado Hombre', size:'L', brand:'Kannu', categoria:'Vestuario', precio:24990, stock:6},
    {sku:'1126276498701', name:'Chaleco Trekking Acolchado Mujer', size:'S',  brand:'Kannu', categoria:'Vestuario', precio:24990, stock:3},
    {sku:'4521800001234', name:'Smartwatch D3SI Sport Pro', size:'Único', brand:'D3SI', categoria:'Tecnología', precio:49990, stock:5},
    {sku:'4521800001235', name:'Audífonos Bluetooth K200', size:'Único', brand:'Kannu', categoria:'Tecnología', precio:19990, stock:8},
    {sku:'8800000001111', name:'Cinturón Cuero Trekking', size:'M', brand:'Ellus', categoria:'Accesorios', precio:9990, stock:10},
    {sku:'8800000001112', name:'Mochila Hiking 30L', size:'Único', brand:'D3SI', categoria:'Accesorios', precio:39990, stock:4},
  ];

  // ===================== MOCK: VENTAS DIARIO =====================
  let VENTAS_DIARIO = [
    {id:'V2026-0060',fecha:new Date('2026-12-26T16:39:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'40',qty:1,precio:86990},{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'39',qty:1,precio:99900}],tipoPago:'credito',total:186890,estado:'pagado'},
    {id:'V2026-0059',fecha:new Date('2026-12-20T12:43:00'),items:[{sku:'CAL-D3S-005',name:'D3SI Outdoor Provincia Marine',size:'38',qty:1,precio:84990}],tipoPago:'debito',total:84990,estado:'pagado'},
    {id:'V2026-0058',fecha:new Date('2026-12-14T11:42:00'),items:[{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'XL',qty:2,precio:45499},{sku:'CAL-D3S-008',name:'D3SI Fitz Roy Fucsia Waterproof',size:'39',qty:2,precio:79990},{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'L',qty:2,precio:69989}],tipoPago:'efectivo',total:390956,estado:'pagado'},
    {id:'V2026-0057',fecha:new Date('2026-12-09T15:50:00'),items:[{sku:'CAL-D3S-005',name:'D3SI Outdoor Provincia Marine',size:'38',qty:1,precio:84990}],tipoPago:'credito',total:84990,estado:'pagado'},
    {id:'V2026-0056',fecha:new Date('2026-12-05T15:35:00'),items:[{sku:'CAL-D3S-005',name:'D3SI Outdoor Provincia Marine',size:'37',qty:1,precio:84990},{sku:'CAL-D3S-007',name:'D3SI Outdoor Escultor Vibram',size:'43',qty:1,precio:87900},{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'XL',qty:2,precio:45499}],tipoPago:'debito',total:263888,estado:'pagado'},
    {id:'V2026-0055',fecha:new Date('2026-11-26T14:25:00'),items:[{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'L-XL',qty:2,precio:24990},{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'M',qty:2,precio:69989},{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'38',qty:2,precio:86990}],tipoPago:'credito',total:363938,estado:'pagado'},
    {id:'V2026-0054',fecha:new Date('2026-11-20T15:04:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'41',qty:1,precio:86990},{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'M',qty:1,precio:42989},{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'37',qty:2,precio:86990}],tipoPago:'debito',total:303959,estado:'pagado'},
    {id:'V2026-0053',fecha:new Date('2026-11-14T15:57:00'),items:[{sku:'CAL-D3S-006',name:'D3SI Laniakea Mujer',size:'38',qty:2,precio:89900},{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'XL',qty:1,precio:45499}],tipoPago:'efectivo',total:225299,estado:'pagado'},
    {id:'V2026-0052',fecha:new Date('2026-11-09T10:38:00'),items:[{sku:'CAL-D3S-006',name:'D3SI Laniakea Mujer',size:'36',qty:1,precio:89900},{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'L-XL',qty:1,precio:24990},{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'L',qty:1,precio:45499}],tipoPago:'credito',total:160389,estado:'pagado'},
    {id:'V2026-0051',fecha:new Date('2026-11-05T19:53:00'),items:[{sku:'ACC-OTR-001',name:'Jockey Oneill Blanco',size:'U',qty:2,precio:14990},{sku:'CAL-D3S-006',name:'D3SI Laniakea Mujer',size:'40',qty:2,precio:89900}],tipoPago:'debito',total:209780,estado:'pagado'},
    {id:'V2026-0050',fecha:new Date('2026-10-26T15:21:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'36',qty:1,precio:86990}],tipoPago:'credito',total:86990,estado:'anulado'},
    {id:'V2026-0049',fecha:new Date('2026-10-20T13:52:00'),items:[{sku:'CAL-D3S-002',name:'Avocco Trail Vento Jaguar Carbon',size:'43',qty:1,precio:99900},{sku:'ACC-OTR-001',name:'Jockey Oneill Blanco',size:'U',qty:1,precio:14990},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'42',qty:2,precio:86990}],tipoPago:'debito',total:288870,estado:'pagado'},
    {id:'V2026-0048',fecha:new Date('2026-10-14T13:10:00'),items:[{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'40',qty:2,precio:99900},{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'XL',qty:1,precio:19990}],tipoPago:'efectivo',total:219790,estado:'pagado'},
    {id:'V2026-0047',fecha:new Date('2026-10-09T11:56:00'),items:[{sku:'CAL-D3S-002',name:'Avocco Trail Vento Jaguar Carbon',size:'42',qty:2,precio:99900},{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'XL',qty:1,precio:45499},{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'S-M',qty:1,precio:24990}],tipoPago:'credito',total:270289,estado:'pagado'},
    {id:'V2026-0046',fecha:new Date('2026-10-05T19:15:00'),items:[{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'L-XL',qty:1,precio:24990}],tipoPago:'debito',total:24990,estado:'pagado'},
    {id:'V2026-0045',fecha:new Date('2026-09-26T13:23:00'),items:[{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'XL',qty:1,precio:45499},{sku:'CAL-D3S-007',name:'D3SI Outdoor Escultor Vibram',size:'41',qty:1,precio:87900}],tipoPago:'credito',total:133399,estado:'pagado'},
    {id:'V2026-0044',fecha:new Date('2026-09-20T17:02:00'),items:[{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'39',qty:1,precio:86990},{sku:'CAL-D3S-002',name:'Avocco Trail Vento Jaguar Carbon',size:'40',qty:1,precio:99900}],tipoPago:'debito',total:186890,estado:'pagado'},
    {id:'V2026-0043',fecha:new Date('2026-09-14T11:47:00'),items:[{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'39',qty:2,precio:99900},{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'S',qty:2,precio:19990}],tipoPago:'efectivo',total:239780,estado:'pagado'},
    {id:'V2026-0042',fecha:new Date('2026-09-09T19:27:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'41',qty:1,precio:86990},{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'XL',qty:2,precio:69989},{sku:'CAL-D3S-005',name:'D3SI Outdoor Provincia Marine',size:'36',qty:1,precio:84990}],tipoPago:'credito',total:311958,estado:'pagado'},
    {id:'V2026-0041',fecha:new Date('2026-09-05T13:18:00'),items:[{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'S-M',qty:1,precio:24990}],tipoPago:'debito',total:24990,estado:'pagado'},
    {id:'V2026-0040',fecha:new Date('2026-08-26T11:16:00'),items:[{sku:'ACC-OTR-001',name:'Jockey Oneill Blanco',size:'U',qty:1,precio:14990},{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'XL',qty:1,precio:69989}],tipoPago:'credito',total:84979,estado:'pagado'},
    {id:'V2026-0039',fecha:new Date('2026-08-20T13:10:00'),items:[{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'S-M',qty:2,precio:24990}],tipoPago:'debito',total:49980,estado:'pagado'},
    {id:'V2026-0038',fecha:new Date('2026-08-14T14:56:00'),items:[{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'38',qty:1,precio:86990}],tipoPago:'efectivo',total:86990,estado:'pagado'},
    {id:'V2026-0037',fecha:new Date('2026-08-09T10:34:00'),items:[{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'42',qty:1,precio:99900}],tipoPago:'credito',total:99900,estado:'pagado'},
    {id:'V2026-0036',fecha:new Date('2026-08-05T14:59:00'),items:[{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'XL',qty:2,precio:69989}],tipoPago:'debito',total:139978,estado:'pagado'},
    {id:'V2026-0035',fecha:new Date('2026-07-26T13:25:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'36',qty:1,precio:86990},{sku:'CAL-D3S-007',name:'D3SI Outdoor Escultor Vibram',size:'42',qty:2,precio:87900},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'41',qty:1,precio:86990}],tipoPago:'credito',total:349780,estado:'anulado'},
    {id:'V2026-0034',fecha:new Date('2026-07-20T15:07:00'),items:[{sku:'CAL-D3S-003',name:'Avocco Trail Vento Patriot Carbon',size:'39',qty:1,precio:99900},{sku:'ACC-OTR-001',name:'Jockey Oneill Blanco',size:'U',qty:1,precio:14990},{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'M',qty:1,precio:45499}],tipoPago:'debito',total:160389,estado:'pagado'},
    {id:'V2026-0033',fecha:new Date('2026-07-14T17:58:00'),items:[{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'L',qty:1,precio:42989},{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'M',qty:1,precio:42989},{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'43',qty:2,precio:99900}],tipoPago:'efectivo',total:285778,estado:'pagado'},
    {id:'V2026-0032',fecha:new Date('2026-07-09T12:03:00'),items:[{sku:'CAL-D3S-005',name:'D3SI Outdoor Provincia Marine',size:'39',qty:2,precio:84990},{sku:'CAL-D3S-003',name:'Avocco Trail Vento Patriot Carbon',size:'40',qty:2,precio:99900}],tipoPago:'credito',total:369780,estado:'pagado'},
    {id:'V2026-0031',fecha:new Date('2026-07-05T15:16:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'42',qty:1,precio:86990},{sku:'CAL-D3S-003',name:'Avocco Trail Vento Patriot Carbon',size:'42',qty:1,precio:99900}],tipoPago:'debito',total:186890,estado:'pagado'},
    {id:'V2026-0030',fecha:new Date('2026-06-26T15:31:00'),items:[{sku:'CAL-D3S-002',name:'Avocco Trail Vento Jaguar Carbon',size:'41',qty:1,precio:99900}],tipoPago:'credito',total:99900,estado:'pagado'},
    {id:'V2026-0029',fecha:new Date('2026-06-20T19:34:00'),items:[{sku:'CAL-D3S-008',name:'D3SI Fitz Roy Fucsia Waterproof',size:'37',qty:1,precio:79990},{sku:'CAL-D3S-008',name:'D3SI Fitz Roy Fucsia Waterproof',size:'36',qty:1,precio:79990}],tipoPago:'debito',total:159980,estado:'pagado'},
    {id:'V2026-0028',fecha:new Date('2026-06-14T15:11:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'42',qty:1,precio:86990}],tipoPago:'efectivo',total:86990,estado:'pagado'},
    {id:'V2026-0027',fecha:new Date('2026-06-09T10:15:00'),items:[{sku:'ACC-OTR-001',name:'Jockey Oneill Blanco',size:'U',qty:1,precio:14990},{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'42',qty:2,precio:99900}],tipoPago:'credito',total:214790,estado:'pagado'},
    {id:'V2026-0026',fecha:new Date('2026-06-05T15:26:00'),items:[{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'2XL',qty:2,precio:69989}],tipoPago:'debito',total:139978,estado:'pagado'},
    {id:'V2026-0025',fecha:new Date('2026-05-26T12:06:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'41',qty:2,precio:86990},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'40',qty:2,precio:86990},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'42',qty:2,precio:86990}],tipoPago:'credito',total:521940,estado:'pagado'},
    {id:'V2026-0024',fecha:new Date('2026-05-20T14:04:00'),items:[{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'37',qty:1,precio:86990},{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'39',qty:1,precio:99900},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'36',qty:1,precio:86990}],tipoPago:'debito',total:273880,estado:'pagado'},
    {id:'V2026-0023',fecha:new Date('2026-05-14T14:01:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'40',qty:1,precio:86990}],tipoPago:'efectivo',total:86990,estado:'pagado'},
    {id:'V2026-0022',fecha:new Date('2026-05-09T17:28:00'),items:[{sku:'CAL-D3S-007',name:'D3SI Outdoor Escultor Vibram',size:'41',qty:1,precio:87900},{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'M',qty:2,precio:42989},{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'XL',qty:2,precio:69989}],tipoPago:'credito',total:313856,estado:'pagado'},
    {id:'V2026-0021',fecha:new Date('2026-05-05T13:33:00'),items:[{sku:'ACC-OTR-001',name:'Jockey Oneill Blanco',size:'U',qty:1,precio:14990},{sku:'CAL-D3S-003',name:'Avocco Trail Vento Patriot Carbon',size:'42',qty:1,precio:99900}],tipoPago:'debito',total:114890,estado:'pagado'},
    {id:'V2026-0020',fecha:new Date('2026-04-26T10:46:00'),items:[{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'L-XL',qty:1,precio:24990},{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'40',qty:1,precio:99900}],tipoPago:'credito',total:124890,estado:'anulado'},
    {id:'V2026-0019',fecha:new Date('2026-04-20T09:07:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'40',qty:2,precio:86990},{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'S',qty:1,precio:19990},{sku:'VAL-KAN-001',name:'Polar Kannu Deportivo',size:'L',qty:2,precio:45499}],tipoPago:'debito',total:284968,estado:'pagado'},
    {id:'V2026-0018',fecha:new Date('2026-04-14T19:32:00'),items:[{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'36',qty:2,precio:86990}],tipoPago:'efectivo',total:173980,estado:'pagado'},
    {id:'V2026-0017',fecha:new Date('2026-04-09T17:48:00'),items:[{sku:'CAL-D3S-008',name:'D3SI Fitz Roy Fucsia Waterproof',size:'36',qty:2,precio:79990}],tipoPago:'credito',total:159980,estado:'pagado'},
    {id:'V2026-0016',fecha:new Date('2026-04-05T13:27:00'),items:[{sku:'CAL-D3S-008',name:'D3SI Fitz Roy Fucsia Waterproof',size:'38',qty:1,precio:79990},{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'M',qty:2,precio:69989},{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'M',qty:1,precio:19990}],tipoPago:'debito',total:239958,estado:'pagado'},
    {id:'V2026-0015',fecha:new Date('2026-03-26T15:24:00'),items:[{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'XL',qty:1,precio:19990}],tipoPago:'credito',total:19990,estado:'pagado'},
    {id:'V2026-0014',fecha:new Date('2026-03-20T11:40:00'),items:[{sku:'CAL-D3S-007',name:'D3SI Outdoor Escultor Vibram',size:'42',qty:1,precio:87900},{sku:'CAL-D3S-003',name:'Avocco Trail Vento Patriot Carbon',size:'42',qty:1,precio:99900},{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'XS',qty:1,precio:19990}],tipoPago:'debito',total:207790,estado:'pagado'},
    {id:'V2026-0013',fecha:new Date('2026-03-14T18:27:00'),items:[{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'L',qty:2,precio:42989}],tipoPago:'efectivo',total:85978,estado:'pagado'},
    {id:'V2026-0012',fecha:new Date('2026-03-09T13:08:00'),items:[{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'L-XL',qty:1,precio:24990},{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'2XL',qty:2,precio:69989},{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'L-XL',qty:1,precio:24990}],tipoPago:'credito',total:189958,estado:'pagado'},
    {id:'V2026-0011',fecha:new Date('2026-03-05T12:58:00'),items:[{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'41',qty:1,precio:86990},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'36',qty:2,precio:86990},{sku:'CAL-D3S-007',name:'D3SI Outdoor Escultor Vibram',size:'42',qty:1,precio:87900}],tipoPago:'debito',total:348870,estado:'pagado'},
    {id:'V2026-0010',fecha:new Date('2026-02-26T19:44:00'),items:[{sku:'ACC-LIP-001',name:'Gorros Lippi Wool Beanie',size:'S-M',qty:1,precio:24990},{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'37',qty:1,precio:86990},{sku:'CAL-D3S-008',name:'D3SI Fitz Roy Fucsia Waterproof',size:'39',qty:2,precio:79990}],tipoPago:'credito',total:271960,estado:'pagado'},
    {id:'V2026-0009',fecha:new Date('2026-02-20T19:17:00'),items:[{sku:'VAL-KAN-002',name:'Parka Kannu Outdoor Azul',size:'XL',qty:1,precio:69989},{sku:'CAL-D3S-006',name:'D3SI Laniakea Mujer',size:'38',qty:1,precio:89900}],tipoPago:'debito',total:159889,estado:'pagado'},
    {id:'V2026-0008',fecha:new Date('2026-02-14T15:17:00'),items:[{sku:'CAL-D3S-002',name:'Avocco Trail Vento Jaguar Carbon',size:'40',qty:1,precio:99900},{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'M',qty:1,precio:19990},{sku:'ACC-OTR-001',name:'Jockey Oneill Blanco',size:'U',qty:1,precio:14990}],tipoPago:'efectivo',total:134880,estado:'pagado'},
    {id:'V2026-0007',fecha:new Date('2026-02-09T18:12:00'),items:[{sku:'CAL-D3S-009',name:'D3SI Provincia Brown Hiking',size:'36',qty:2,precio:86990},{sku:'CAL-D3S-002',name:'Avocco Trail Vento Jaguar Carbon',size:'42',qty:2,precio:99900}],tipoPago:'credito',total:373780,estado:'pagado'},
    {id:'V2026-0006',fecha:new Date('2026-02-05T09:46:00'),items:[{sku:'CAL-D3S-006',name:'D3SI Laniakea Mujer',size:'38',qty:2,precio:89900}],tipoPago:'debito',total:179800,estado:'pagado'},
    {id:'V2026-0005',fecha:new Date('2026-01-26T10:24:00'),items:[{sku:'VBJ-KAN-001',name:'Pantalon Kannu 1a Capa Mujer',size:'M',qty:1,precio:19990}],tipoPago:'credito',total:19990,estado:'anulado'},
    {id:'V2026-0004',fecha:new Date('2026-01-20T13:09:00'),items:[{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'M',qty:2,precio:42989}],tipoPago:'debito',total:85978,estado:'pagado'},
    {id:'V2026-0003',fecha:new Date('2026-01-14T09:48:00'),items:[{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'43',qty:1,precio:99900},{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'L',qty:2,precio:42989},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'42',qty:2,precio:86990}],tipoPago:'efectivo',total:359858,estado:'pagado'},
    {id:'V2026-0002',fecha:new Date('2026-01-09T12:32:00'),items:[{sku:'CAL-D3S-001',name:'Avocco Trail Vento Andes',size:'39',qty:1,precio:99900}],tipoPago:'credito',total:99900,estado:'pagado'},
    {id:'V2026-0001',fecha:new Date('2026-01-05T18:27:00'),items:[{sku:'CAL-D3S-002',name:'Avocco Trail Vento Jaguar Carbon',size:'40',qty:2,precio:99900},{sku:'CAL-D3S-004',name:'D3SI La Fusta Outdoor Senderismo',size:'40',qty:1,precio:86990},{sku:'VAL-KAN-003',name:'C.Viento Kannu Active Hombre',size:'S',qty:1,precio:42989}],tipoPago:'debito',total:329779,estado:'pagado'}
  ];

  // ===================== HELPERS GLOBALES =====================
  // Alias al usuario logueado (CONFIG_EMPRESA se define después — acceso lazy vía getter)
  const USUARIO_ACTUAL = { get id(){ return CONFIG_EMPRESA?.usuarioActual?.id || 'U001'; },
                            get name(){ return CONFIG_EMPRESA?.usuarioActual?.name || 'Usuario'; },
                            // alias para compatibilidad con código que aún use .nombre
                            get nombre(){ return this.name; },
                            get role(){ return CONFIG_EMPRESA?.usuarioActual?.role || 'gerente'; },
                            // alias legacy
                            get rol(){ return this.role; } };

  /* ── Selector de sucursal (filterbar) ── */
  let SUCURSAL_FILTRO = 'todas'; // 'todas' | 'T1' | 'T2' | ...

  // Opciones del canal dropdown
  let _canalOpciones = [];

  function iniciarSucursalSelector(){
    const wrap = document.getElementById('sucursalSelectorWrap');
    if(!wrap) return;

    const rol = CONFIG_EMPRESA?.usuarioActual?.role || 'gerente';
    const puedeVer = ['gerente','admin'].includes(rol);
    wrap.style.display = puedeVer ? 'flex' : 'none';
    if(!puedeVer) return;

    const tiendas = (typeof TIENDAS_BODEGAS !== 'undefined')
      ? TIENDAS_BODEGAS.filter(t => t.tipo === 'tienda') : [];

    _canalOpciones = [
      { val:'todas', label:'🏢 Todos los canales de venta' },
      ...tiendas.map((t,i)=>({ val:t.id, label:`📍 Sucursal ${i+1} — ${SUCURSAL_SHORT[t.id]||t.id}` })),
      { val:'WEB', label:'🌐 Venta Web' },
      { val:'MAY', label:'📦 Canal Mayorista' },
    ];

    _canalRenderMenu();
  }

  function _canalRenderMenu(){
    const menu = document.getElementById('canalDropdownMenu');
    if(!menu) return;
    menu.innerHTML = _canalOpciones.map(o=>
      `<div class="canal-opt${o.val===SUCURSAL_FILTRO?' active':''}" onclick="canalDropdownSelect('${o.val}')">${o.label}</div>`
    ).join('');
  }

  let _canalOpen = false;
  window.canalDropdownToggle = function(){
    const menu  = document.getElementById('canalDropdownMenu');
    const arrow = document.getElementById('canalDropdownArrow');
    if(!menu) return;
    _canalOpen = !_canalOpen;
    menu.style.display  = _canalOpen ? 'block' : 'none';
    if(arrow) arrow.textContent = _canalOpen ? '▴' : '▾';
    if(_canalOpen){
      setTimeout(()=> document.addEventListener('click', _canalOutside, true), 50);
    }
  };

  function _canalOutside(e){
    const wrap = document.getElementById('sucursalSelectorWrap');
    if(wrap && !wrap.contains(e.target)){
      const menu  = document.getElementById('canalDropdownMenu');
      const arrow = document.getElementById('canalDropdownArrow');
      if(menu)  menu.style.display = 'none';
      if(arrow) arrow.textContent = '▾';
      _canalOpen = false;
      document.removeEventListener('click', _canalOutside, true);
    }
  }

  window.canalDropdownSelect = function(val){
    // cerrar menu
    const menu  = document.getElementById('canalDropdownMenu');
    const arrow = document.getElementById('canalDropdownArrow');
    const label = document.getElementById('canalDropdownLabel');
    if(menu)  menu.style.display = 'none';
    if(arrow) arrow.textContent = '▾';
    _canalOpen = false;
    document.removeEventListener('click', _canalOutside, true);
    // actualizar label visible
    const opt = _canalOpciones.find(o=>o.val===val);
    if(label && opt) label.textContent = opt.label;
    // re-render menu para marcar activo
    SUCURSAL_FILTRO = val;
    _canalRenderMenu();
    cambiarSucursalFiltro(val);
  };

  window.cambiarSucursalFiltro = function(val){
    // SUCURSAL_FILTRO ya fue seteado por canalDropdownSelect antes de llamar aquí
    renderDiario();
    const sub = document.getElementById('topbarSub');
    if(!sub) return;
    if(val === 'todas')      sub.textContent = 'DESI AVOCCO — todos los canales';
    else if(val === 'WEB')   sub.textContent = 'DESI AVOCCO — Venta Web';
    else if(val === 'MAY')   sub.textContent = 'DESI AVOCCO — Canal Mayorista';
    else {
      const t = (typeof TIENDAS_BODEGAS !== 'undefined') ? TIENDAS_BODEGAS.find(x=>x.id===val) : null;
      const short = SUCURSAL_SHORT[val] || val;
      sub.textContent = `DESI AVOCCO — Sucursal ${short}${t ? ' · '+t.name : ''}`;
    }
  };

  /* ── Pantalla completa ── */
  window.toggleFullscreen = function(){
    const btn = document.getElementById('btnFullscreen');
    if(!document.fullscreenElement){
      document.documentElement.requestFullscreen().catch(()=>{});
      if(btn) btn.textContent = '⛶';
      if(btn) btn.title = 'Salir de pantalla completa';
    } else {
      document.exitFullscreen();
    }
  };
  document.addEventListener('fullscreenchange', ()=>{
    const btn = document.getElementById('btnFullscreen');
    if(btn) btn.textContent = document.fullscreenElement ? '✕' : '⛶';
    if(btn) btn.title = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa';
  });

  window.showToast = function(msg, tipo='ok'){
    const bg = tipo==='ok' ? '#15803D' : tipo==='warn' ? '#B45309' : '#DC2626';
    const el = document.createElement('div');
    el.style.cssText = `position:fixed;bottom:28px;right:28px;background:${bg};color:#fff;
      padding:14px 22px;border-radius:12px;font-weight:700;font-size:13.5px;
      box-shadow:0 4px 16px rgba(0,0,0,.18);z-index:9999;max-width:360px;line-height:1.4;`;
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(), 3500);
  };

  // ===================== ORIGEN DE VENTA — helper =====================
  // Distribuye ventas entre tiendas/cajas/vendedores de forma determinística.
  // Formato: "PUREN C1V2" — sucursal corta + caja + vendedor (número de rol).
  const SUCURSAL_SHORT = { T1:'PUREN', T2:'LEBU', B1:'BOD-A', B2:'BOD-B', B3:'BOD-C', WEB:'WEB', MAY:'MAYORISTA' };

  // Canales digitales — se mezclan determinísticamente entre las ventas mock
  const _CANAL_WEB = 'WEB';
  const _CANAL_MAY = 'MAY';

  function getOrigenVenta(v, idx){
    if(v.origen) return v.origen;
    // ~10% Web, ~8% Mayorista, resto sucursales
    if(idx % 10 === 4) return { sucursalId: _CANAL_WEB };
    if(idx % 13 === 7) return { sucursalId: _CANAL_MAY };
    const sId  = (idx % 3 === 1) ? 'T2' : 'T1';
    const caja = ((idx % 2) + 1);
    const vend = ((idx % 3) + 1);
    return { sucursalId: sId, caja, vendedorNum: vend };
  }

  function fmtOrigen(o){
    if(!o) return '—';
    if(o.sucursalId === _CANAL_WEB) return '__WEB__';
    if(o.sucursalId === _CANAL_MAY) return '__MAY__';
    const short = SUCURSAL_SHORT[o.sucursalId] || o.sucursalId;
    return `${short} C${o.caja}V${o.vendedorNum}`;
  }

  // Renderiza chip de origen — usado en la tabla del diario
  function renderOrigenChip(o){
    if(!o) return '<span style="color:var(--muted)">—</span>';
    if(o.sucursalId === _CANAL_WEB)
      return `<span class="origen-chip" style="background:#EFF6FF;color:#1D4ED8;border-color:#BFDBFE;">🌐 Web</span>`;
    if(o.sucursalId === _CANAL_MAY)
      return `<span class="origen-chip" style="background:#F0F7FF;color:#3B5B7A;border-color:#BFDBFE;">📦 Mayorista</span>`;
    const short = SUCURSAL_SHORT[o.sucursalId] || o.sucursalId;
    return `<span class="origen-chip">${short} C${o.caja}V${o.vendedorNum}</span>`;
  }

  // ===================== SOLICITUDES PENDIENTES (notificaciones) =====================
  // modulo: 'caja' | 'inventario' | 'egresos'
  // subseccion: 'diario' | 'mermas' | 'egreso'
  // ruta: texto legible "Caja → Diario de Ventas"
  let SOLICITUDES_PENDIENTES = [
    {id:'SOL-001', tipo:'anulacion', ventaId:'V2026-0035',
     motivo:'Error en precio cobrado al cliente',
     solicitadoPor:'U002', nombreSolicitante:'Rosa Flores',
     fecha:new Date('2026-07-16T14:00:00'), estado:'pendiente',
     modulo:'caja', subseccion:'diario',
     ruta:'Caja → Diario de Ventas'},
    {id:'SOL-002', tipo:'merma',
     productoSku:'CAL-D3S-005', productoNombre:'D3SI Outdoor Provincia Marine T.38', qty:1,
     motivo:'Producto dañado en bodega — humedad',
     solicitadoPor:'U003', nombreSolicitante:'Carlos Fuentes',
     fecha:new Date('2026-07-15T09:30:00'), estado:'pendiente',
     modulo:'inventario', subseccion:'mermas',
     ruta:'Inventario → Mermas'},
  ];

  // Mapa de subsección → función de navegación
  const SUBSECCION_NAV = {
    diario:   ()=>{ document.querySelector('.nav-item[data-view="caja"]')?.click(); },
    mermas:   ()=>{ document.querySelector('.nav-item[data-view="inventario"]')?.click(); },
    egreso:   ()=>{ document.querySelector('.nav-item[data-view="egresos"]')?.click(); },
  };

  function countSolicitudesPendientes(modulo){
    if(modulo) return SOLICITUDES_PENDIENTES.filter(s=>s.estado==='pendiente' && s.modulo===modulo).length;
    return SOLICITUDES_PENDIENTES.filter(s=>s.estado==='pendiente').length;
  }

  function renderSidebarBadges(){
    if(!isAdmin() && !isGerente()) return;
    const badgeMods = ['caja','inventario','egresos'];
    badgeMods.forEach(mod=>{
      const n = countSolicitudesPendientes(mod);
      const navEl = document.querySelector(`.nav-item[data-view="${mod}"]`);
      if(!navEl) return;
      navEl.querySelector('.notif-badge')?.remove();
      if(n > 0){
        const badge = document.createElement('span');
        badge.className = 'notif-badge';
        badge.textContent = n;
        navEl.appendChild(badge);
      }
    });
    const total = countSolicitudesPendientes();
    const globalBadge = document.getElementById('globalNotifBadge');
    if(globalBadge) globalBadge.textContent = total > 0 ? total : '';
    // Actualizar banners dentro de los módulos si están visibles
    renderBannerPendientesDiario();
    renderBannerPendientesInventario();
    renderBannerPendientesEgresos();
  }

  function agregarSolicitud(sol){
    SOLICITUDES_PENDIENTES.unshift({...sol, id:'SOL-'+Date.now(), estado:'pendiente', fecha:new Date()});
    renderSidebarBadges();
  }

  window.resolverSolicitud = function(id, accion){
    const sol = SOLICITUDES_PENDIENTES.find(s=>s.id===id);
    if(!sol) return;
    sol.estado = accion;
    if(accion==='aprobada' && sol.tipo==='anulacion'){
      const v = VENTAS_DIARIO.find(x=>x.id===sol.ventaId);
      if(v) v.estado = 'anulado';
    }
    renderSidebarBadges();
    renderDiario();
    renderPanelNotificaciones();
    showToast(accion==='aprobada' ? '✅ Solicitud aprobada' : '✕ Solicitud rechazada', accion==='aprobada'?'ok':'err');
  };

  // Navegar al ítem exacto desde el panel
  window.irASolicitud = function(id){
    const sol = SOLICITUDES_PENDIENTES.find(s=>s.id===id);
    if(!sol) return;
    document.getElementById('modalNotificaciones').style.display = 'none';
    // Navegar al módulo/subsección correcta
    const nav = SUBSECCION_NAV[sol.subseccion];
    if(nav) nav();
    // Esperar render y luego hacer scroll + highlight al ítem
    setTimeout(()=>{
      if(sol.tipo==='anulacion' && sol.ventaId){
        const row = document.getElementById('diario-row-'+sol.ventaId);
        if(row){
          row.scrollIntoView({behavior:'smooth', block:'center'});
          row.classList.add('sol-highlight');
          setTimeout(()=>row.classList.remove('sol-highlight'), 3000);
        }
      }
    }, 200);
  };

  window.openPanelNotificaciones = function(){
    document.getElementById('modalNotificaciones').style.display = 'flex';
    renderPanelNotificaciones();
  };

  // ---- Banner genérico de solicitudes pendientes para cualquier módulo ----
  function _renderBannerGenerico(bannerId, subsecciones, labelModulo){
    const banner = document.getElementById(bannerId);
    if(!banner) return;
    if(!isAdmin() && !isGerente()){ banner.style.display='none'; return; }
    const sols = SOLICITUDES_PENDIENTES.filter(s=>s.estado==='pendiente' && subsecciones.includes(s.subseccion));
    if(!sols.length){ banner.style.display='none'; return; }
    banner.style.display = 'block';
    banner.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <span style="font-size:15px;">⚠️</span>
        <span style="font-size:12.5px;font-weight:700;color:#92400E;">
          ${sols.length} solicitud${sols.length>1?'es':''} pendiente${sols.length>1?'s':''} en ${labelModulo}
        </span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${sols.map(s=>{
            const etiqueta = s.tipo==='anulacion' ? `🚫 ${s.ventaId}`
                           : s.tipo==='merma'     ? `📦 Merma — ${(s.productoNombre||'').split(' ').slice(0,3).join(' ')}…`
                           : `📋 ${s.id}`;
            return `<button onclick="irASolicitud('${s.id}')"
              style="font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:8px;
                     border:1.5px solid #D97706;background:#FEF3C7;color:#92400E;cursor:pointer;">
              ${etiqueta} — ir ↓
            </button>`;
          }).join('')}
        </div>
        <span style="margin-left:auto;font-size:11px;color:#B45309;">
          Aprueba o rechaza desde 🔔 o directamente aquí ↓
        </span>
      </div>`;
  }

  function renderBannerPendientesDiario(){
    _renderBannerGenerico('diariBannerPendientes', ['diario'], 'el Diario de Ventas');
  }
  function renderBannerPendientesInventario(){
    _renderBannerGenerico('invBannerPendientes', ['mermas','transferencias'], 'Inventario');
  }
  function renderBannerPendientesEgresos(){
    _renderBannerGenerico('egresosBannerPendientes', ['egreso'], 'Egresos');
  }

  function renderPanelNotificaciones(){
    const pendientes = SOLICITUDES_PENDIENTES.filter(s=>s.estado==='pendiente');
    const resueltas  = SOLICITUDES_PENDIENTES.filter(s=>s.estado!=='pendiente').slice(0,5);
    const fmtFecha   = d => new Date(d).toLocaleDateString('es-CL',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});

    const cardSol = (s, resuelta=false) => {
      const icon = s.tipo==='anulacion' ? '🚫' : s.tipo==='merma' ? '📦' : '📋';
      const titulo = s.tipo==='anulacion'
        ? `Anulación · ${s.ventaId}`
        : `Merma · ${s.productoNombre||''}${s.qty?' ×'+s.qty:''}`;
      const colorBar = resuelta ? (s.estado==='aprobada'?'#BBF7D0':'#FECACA') : '#FDE68A';
      const estadoLabel = resuelta ? (s.estado==='aprobada'?'✓ Aprobada':'✕ Rechazada') : '⚠️ Pendiente';
      return `
        <div style="border:1.5px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:10px;background:#fff;">
          <div style="display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-left:4px solid ${colorBar};">
            <span style="font-size:18px;margin-top:1px;">${icon}</span>
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:800;color:var(--ink);">${titulo}</div>
              <!-- Ruta de navegación -->
              <div style="font-size:10.5px;font-weight:700;color:#3B5B7A;margin-top:3px;letter-spacing:.02em;">
                📍 ${s.ruta||s.modulo}
              </div>
              <div style="font-size:11.5px;color:var(--muted);margin-top:3px;">
                Solicita: <b>${s.nombreSolicitante}</b> · ${fmtFecha(s.fecha)}
              </div>
              <div style="font-size:12px;color:#374151;margin-top:4px;font-style:italic;">"${s.motivo}"</div>
            </div>
            <span style="font-size:10px;font-weight:700;padding:3px 8px;border-radius:20px;
                         background:${colorBar};color:#374151;white-space:nowrap;">${estadoLabel}</span>
          </div>
          ${!resuelta ? `
          <div style="display:flex;gap:6px;padding:10px 14px;border-top:1px solid var(--border);background:#FAFAFA;">
            <button onclick="irASolicitud('${s.id}')"
              style="padding:7px 10px;border:1.5px solid #4A6F8A;border-radius:8px;background:#fff;
                     color:#4A6F8A;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;">
              🔍 Ir al ítem
            </button>
            <button onclick="resolverSolicitud('${s.id}','aprobada')"
              style="flex:1;padding:7px;border:none;border-radius:8px;background:#16A34A;
                     color:#fff;font-size:12px;font-weight:700;cursor:pointer;">✓ Aprobar</button>
            <button onclick="resolverSolicitud('${s.id}','rechazada')"
              style="flex:1;padding:7px;border:1.5px solid #DC2626;border-radius:8px;
                     background:#fff;color:#DC2626;font-size:12px;font-weight:700;cursor:pointer;">✕ Rechazar</button>
          </div>` : ''}
        </div>`;
    };

    const content = document.getElementById('notifContent');
    if(!content) return;
    content.innerHTML = `
      <div style="font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.05em;
                  text-transform:uppercase;margin-bottom:12px;">
        Pendientes (${pendientes.length})
      </div>
      ${pendientes.length
        ? pendientes.map(s=>cardSol(s)).join('')
        : '<div style="text-align:center;padding:24px;color:var(--muted);font-size:13px;">✅ Sin solicitudes pendientes</div>'}
      ${resueltas.length ? `
        <div style="font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.05em;
                    text-transform:uppercase;margin:20px 0 12px;">Recientes resueltas</div>
        ${resueltas.map(s=>cardSol(s,true)).join('')}
      ` : ''}`;
  }

  // ===================== DESCUENTOS CONFIGURADOS =====================
  // Los descuentos pre-configurados en Inventario → Descuentos
  let DESCUENTOS_CONFIG = [
    {id:'D001', name:'10% D3SI Laniakea Talla 36', tipo:'por_modelo', activo:true, valor:10, modelo:'D3SI® Laniakea', vigencia:null},
    {id:'D002', name:'10% Pantalon Ellus T50', tipo:'por_talla', activo:true, valor:10, size:'50', vigencia:null},
    {id:'D003', name:'10% Polar Kannu 2XL', tipo:'por_talla', activo:true, valor:10, size:'2XL', vigencia:null},
  ];

  // Autorización de descuento del usuario actual (en %) — lazy para que CONFIG_EMPRESA esté disponible
  function getDescuentoTope(){ return (typeof CONFIG_EMPRESA !== 'undefined' && CONFIG_EMPRESA?.usuarioActual?.role === 'admin') ? 25 : 15; }

  // ===================== POS — ESTADO =====================
  let posCarrito = [];         // [{producto, qty}]
  let posDescuento = null;     // {tipo:'pct'|'monto', valor:Number, label:String, autoConfig:Boolean}
  let posBusquedaIdx = -1;

  // ===================== POS — BÚSQUEDA =====================
  window.posHandleSearch = function(q){
    posBusquedaIdx = -1;
    const res = document.getElementById('posResults');
    if(!q || q.length < 2){ res.classList.remove('open'); res.innerHTML=''; return; }

    const lower = q.toLowerCase();
    const matches = PRODUCTOS_MOCK.filter(p =>
      p.sku.includes(q) ||
      p.name.toLowerCase().includes(lower) ||
      p.size.toLowerCase().includes(lower) ||
      p.brand.toLowerCase().includes(lower) ||
      p.categoria.toLowerCase().includes(lower)
    ).slice(0, 8);

    if(!matches.length){ res.innerHTML='<div class="pos-result-item" style="color:var(--muted);">Sin resultados</div>'; res.classList.add('open'); return; }

    res.innerHTML = matches.map(p=>`
      <div class="pos-result-item" data-sku="${p.sku}" onclick="posAgregarPorSku('${p.sku}')">
        <div>
          <div class="pos-result-nombre">${p.name} <span style="font-weight:400; color:var(--muted);">T.${p.size}</span></div>
          <div class="pos-result-meta">${p.brand} · ${p.categoria} · SKU ${p.sku} · Stock: <span class="${p.stock===0?'pos-result-stock-0':''}">${p.stock}</span></div>
        </div>
        <div class="pos-result-precio">${fmtPeso(p.precio)}</div>
      </div>`).join('');
    res.classList.add('open');
  };

  window.posHandleKey = function(e){
    const items = document.querySelectorAll('#posResults .pos-result-item');
    if(e.key==='ArrowDown'){ posBusquedaIdx = Math.min(posBusquedaIdx+1, items.length-1); items.forEach((el,i)=>el.style.background=i===posBusquedaIdx?'#F0F7FF':''); e.preventDefault(); }
    if(e.key==='ArrowUp'){  posBusquedaIdx = Math.max(posBusquedaIdx-1, 0); items.forEach((el,i)=>el.style.background=i===posBusquedaIdx?'#F0F7FF':''); e.preventDefault(); }
    if(e.key==='Enter' && posBusquedaIdx>=0){ const sku=items[posBusquedaIdx].dataset.sku; if(sku) posAgregarPorSku(sku); }
    if(e.key==='Enter' && posBusquedaIdx===-1){
      // buscar por SKU exacto
      const exact = PRODUCTOS_MOCK.find(p=>p.sku===e.target.value.trim());
      if(exact) posAgregarPorSku(exact.sku);
    }
    if(e.key==='Escape'){ document.getElementById('posResults').classList.remove('open'); }
  };

  document.addEventListener('click', e=>{
    if(!e.target.closest('#posResults') && !e.target.closest('#posSearch'))
      document.getElementById('posResults').classList.remove('open');
  });

  // ===================== POS — CARRITO =====================
  window.posAgregarPorSku = function(sku){
    const prod = PRODUCTOS_MOCK.find(p=>p.sku===sku);
    if(!prod) return;
    const enCarrito = posCarrito.find(c=>c.producto.sku===sku);
    if(enCarrito){ if(enCarrito.qty < prod.stock) enCarrito.qty++; }
    else posCarrito.push({producto:prod, qty:1});
    document.getElementById('posSearch').value = '';
    document.getElementById('posResults').classList.remove('open');
    posRenderCarrito();
    // auto-aplicar descuento configurado si aplica
    posAplicarDescuentoAuto();
  };

  window.posCambiarQty = function(sku, delta){
    const item = posCarrito.find(c=>c.producto.sku===sku);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0) posCarrito = posCarrito.filter(c=>c.producto.sku!==sku);
    posRenderCarrito();
    posAplicarDescuentoAuto();
  };

  window.posEliminarItem = function(sku){
    posCarrito = posCarrito.filter(c=>c.producto.sku!==sku);
    posRenderCarrito();
    if(!posCarrito.length) posDescuento = null;
    posAplicarDescuentoAuto();
  };

  function posSubtotalCalc(){
    return posCarrito.reduce((s,c)=>s+c.producto.precio*c.qty, 0);
  }

  function posDescuentoCalc(){
    if(!posDescuento) return 0;
    const sub = posSubtotalCalc();
    if(posDescuento.tipo==='pct')   return sub * posDescuento.valor / 100;
    if(posDescuento.tipo==='monto') return Math.min(posDescuento.valor, sub);
    return 0;
  }

  function posRenderCarrito(){
    const itemsEl = document.getElementById('posCartItems');
    const footerEl = document.getElementById('posCartFooter');
    const chipEl   = document.getElementById('posDescChip');

    if(!posCarrito.length){
      itemsEl.innerHTML = '<div class="pos-cart-empty"><div class="ec-icon">🛒</div>El carrito está vacío<br>Agrega productos para comenzar una venta.</div>';
      footerEl.style.display = 'none';
      return;
    }

    itemsEl.innerHTML = posCarrito.map(c=>`
      <div class="pos-cart-item">
        <div>
          <div class="pos-ci-name">${c.producto.name} <span style="font-weight:400; color:var(--muted);">T.${c.producto.size}</span></div>
          <div class="pos-ci-meta">${c.producto.brand} · ${c.producto.categoria}</div>
        </div>
        <div class="pos-ci-qty">
          <button class="pos-qty-btn" onclick="posCambiarQty('${c.producto.sku}',-1)">−</button>
          <span class="pos-qty-num">${c.qty}</span>
          <button class="pos-qty-btn" onclick="posCambiarQty('${c.producto.sku}',1)">+</button>
        </div>
        <div class="pos-ci-precio">${fmtPeso(c.producto.precio * c.qty)}</div>
        <button class="pos-ci-del" onclick="posEliminarItem('${c.producto.sku}')">✕</button>
      </div>`).join('');

    const sub   = posSubtotalCalc();
    const desc  = posDescuentoCalc();
    const total = sub - desc;

    document.getElementById('posSubtotal').textContent = fmtPeso(sub);
    document.getElementById('posTotal').textContent    = fmtPeso(total);
    const descRow = document.getElementById('posDescRow');
    const descVal = document.getElementById('posDescVal');
    if(posDescuento && desc > 0){
      descRow.style.display = 'flex';
      descVal.textContent   = '−' + fmtPeso(desc);
    } else {
      descRow.style.display = 'none';
    }

    // chip descuento
    if(posDescuento){
      document.getElementById('posDescChipWrap').style.display = 'none';
      document.getElementById('posDescApplied').style.display  = 'flex';
      document.getElementById('posDescAppliedLabel').textContent = posDescuento.label;
    } else {
      document.getElementById('posDescChipWrap').style.display = 'block';
      document.getElementById('posDescApplied').style.display  = 'none';
      chipEl.classList.remove('disabled');
    }

    footerEl.style.display = 'block';
  }

  // ===================== POS — DESCUENTO AUTO (de Inventario) =====================
  function posAplicarDescuentoAuto(){
    if(!posCarrito.length){ posDescuento = null; posRenderCarrito(); return; }
    if(posDescuento && !posDescuento.autoConfig) return; // ya hay uno manual, no pisar

    let mejorDesc = null;
    let mejorAhorro = 0;

    DESCUENTOS_CONFIG.filter(d=>d.activo).forEach(d=>{
      let ahorro = 0;
      const sub = posSubtotalCalc();

      if(d.tipo==='tienda'){
        ahorro = sub * d.valor / 100;
      } else if(d.tipo==='por_categoria'){
        ahorro = posCarrito.filter(c=>c.producto.categoria===d.categoria).reduce((s,c)=>s+c.producto.precio*c.qty,0) * d.valor / 100;
      } else if(d.tipo==='por_marca'){
        ahorro = posCarrito.filter(c=>c.producto.brand===d.brand).reduce((s,c)=>s+c.producto.precio*c.qty,0) * d.valor / 100;
      } else if(d.tipo==='por_modelo'){
        ahorro = posCarrito.filter(c=>c.producto.name===d.modelo).reduce((s,c)=>s+c.producto.precio*c.qty,0) * d.valor / 100;
      } else if(d.tipo==='por_talla'){
        ahorro = posCarrito.filter(c=>c.producto.size===d.size).reduce((s,c)=>s+c.producto.precio*c.qty,0) * d.valor / 100;
      } else if(d.tipo==='pct_directo'){
        ahorro = sub * d.valor / 100;
      } else if(d.tipo==='monto_directo'){
        ahorro = Math.min(d.valor, sub);
      } else if(d.tipo==='2x1'){
        const precios = posCarrito.flatMap(c=>Array(c.qty).fill(c.producto.precio)).sort((a,b)=>a-b);
        ahorro = precios[0] ? precios[0] * (d.pctSegundo||100) / 100 : 0;
      } else if(d.tipo==='cascada'){
        const precios = posCarrito.flatMap(c=>Array(c.qty).fill(c.producto.precio)).sort((a,b)=>b-a);
        (d.cascada||[]).forEach(nivel=>{ if(precios[nivel.desde-1]) ahorro += precios[nivel.desde-1] * nivel.pct / 100; });
      }

      if(ahorro > mejorAhorro){ mejorAhorro = ahorro; mejorDesc = {d, ahorro}; }
    });

    if(mejorDesc && mejorAhorro > 0){
      const d = mejorDesc.d;
      posDescuento = {tipo:'monto', valor:Math.round(mejorAhorro), label:`${d.name} (−${fmtPeso(Math.round(mejorAhorro))})`, autoConfig:true};
    } else if(posDescuento && posDescuento.autoConfig){
      posDescuento = null;
    }

    posRenderCarrito();
  }

  // ===================== POS — DESCUENTO MANUAL =====================
  let posDescTipoActivo = 'pct';

  window.posAbrirDescuento = function(){
    if(!posCarrito.length) return;
    posDescTipoActivo = 'pct';
    document.getElementById('descTabPct').classList.add('active');
    document.getElementById('descTabMonto').classList.remove('active');
    document.getElementById('descInputLabel').textContent = 'Porcentaje de descuento (%)';
    document.getElementById('descValorInput').value = '';
    document.getElementById('descValorInput').placeholder = 'Ej: 10';
    document.getElementById('descPreview').style.display = 'none';
    document.getElementById('descTopeWarn').style.display = 'none';
    openModal('modalDescuentoManual');
  };

  window.posDescTipoSwitch = function(tipo){
    posDescTipoActivo = tipo;
    document.getElementById('descTabPct').classList.toggle('active', tipo==='pct');
    document.getElementById('descTabMonto').classList.toggle('active', tipo==='monto');
    document.getElementById('descInputLabel').textContent = tipo==='pct' ? 'Porcentaje de descuento (%)' : 'Monto fijo de descuento ($)';
    document.getElementById('descValorInput').placeholder = tipo==='pct' ? 'Ej: 10' : 'Ej: 5000';
    document.getElementById('descValorInput').value = '';
    document.getElementById('descPreview').style.display = 'none';
    document.getElementById('descTopeWarn').style.display = 'none';
  };

  window.posDescPreview = function(){
    const val = parseFloat(document.getElementById('descValorInput').value) || 0;
    const sub = posSubtotalCalc();
    const topeWarn = document.getElementById('descTopeWarn');
    const preview  = document.getElementById('descPreview');
    const btn      = document.getElementById('descConfirmarBtn');

    let ahorro = 0, excedeTope = false;
    if(posDescTipoActivo==='pct'){
      if(val > getDescuentoTope()){ excedeTope = true; }
      ahorro = sub * Math.min(val, getDescuentoTope()) / 100;
    } else {
      const pctEquiv = (val / sub) * 100;
      if(pctEquiv > getDescuentoTope()){ excedeTope = true; }
      ahorro = Math.min(val, sub * getDescuentoTope() / 100);
    }

    if(excedeTope){
      topeWarn.style.display = 'block';
      topeWarn.textContent = `⚠️ Tu tope de descuento autorizado es ${getDescuentoTope()}%. Se aplicará el máximo permitido.`;
    } else {
      topeWarn.style.display = 'none';
    }

    if(val > 0){
      preview.style.display = 'block';
      document.getElementById('descAntes').textContent    = fmtPeso(sub);
      document.getElementById('descDespues').textContent  = fmtPeso(sub - ahorro);
      document.getElementById('descAhorro').textContent   = `Ahorro: ${fmtPeso(ahorro)}`;
      btn.disabled = false;
    } else {
      preview.style.display = 'none';
      btn.disabled = true;
    }
  };

  window.posConfirmarDescuento = function(){
    const val = parseFloat(document.getElementById('descValorInput').value) || 0;
    const sub = posSubtotalCalc();
    let ahorro = 0, label = '';
    if(posDescTipoActivo==='pct'){
      const pctReal = Math.min(val, getDescuentoTope());
      ahorro = sub * pctReal / 100;
      label  = `Descuento manual ${pctReal}% (−${fmtPeso(ahorro)})`;
      posDescuento = {tipo:'pct', valor:pctReal, label, autoConfig:false};
    } else {
      const maxMonto = sub * getDescuentoTope() / 100;
      const montoReal = Math.min(val, maxMonto);
      ahorro = montoReal;
      label  = `Descuento manual ${fmtPeso(montoReal)} (−${fmtPeso(montoReal)})`;
      posDescuento = {tipo:'monto', valor:montoReal, label, autoConfig:false};
    }
    closeModal('modalDescuentoManual');
    posRenderCarrito();
  };

  window.posQuitarDescuento = function(){
    posDescuento = null;
    posAplicarDescuentoAuto();
  };

  // ===================== POS — VENDER =====================
  window.posEjecutarVenta = function(){
    if(!posCarrito.length) return;
    const sub   = posSubtotalCalc();
    const desc  = posDescuentoCalc();
    const total = sub - desc;
    const pago  = document.getElementById('posTipoPago').value;
    const nuevaVenta = {
      id: 'V' + String(VENTAS_DIARIO.length + 1).padStart(3,'0') + '_' + Date.now(),
      fecha: new Date(),
      items: posCarrito.map(c=>({sku:c.producto.sku, name:c.producto.name, size:c.producto.size, qty:c.qty, precio:c.producto.precio})),
      tipoPago: pago,
      total,
      estado: 'pagado',
      descuento: posDescuento ? {label:posDescuento.label, monto:desc} : null
    };
    VENTAS_DIARIO.unshift(nuevaVenta);
    // Reset carrito
    posCarrito = [];
    posDescuento = null;
    posRenderCarrito();
    renderDiario();
    // Feedback
    const msg = document.createElement('div');
    msg.style.cssText='position:fixed;bottom:28px;right:28px;background:#15803D;color:#fff;padding:14px 22px;border-radius:12px;font-weight:700;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.18);z-index:9999;';
    msg.textContent = `✅ Venta registrada — ${fmtPeso(total)} · ${pago.charAt(0).toUpperCase()+pago.slice(1)}`;
    document.body.appendChild(msg);
    setTimeout(()=>msg.remove(), 3000);
  };

  // ===================== DIARIO DE VENTAS =====================
  const MESES_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const DIAS_ES  = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];

  window.renderDiario = function(){
    const q = (document.getElementById('diarioSearch')?.value||'').toLowerCase();
    const contenedor = document.getElementById('diarioContent');
    if(!contenedor) return;

    let ventas = VENTAS_DIARIO.slice();

    // Filtro por canal de venta
    if(typeof SUCURSAL_FILTRO !== 'undefined' && SUCURSAL_FILTRO !== 'todas'){
      ventas = ventas.filter((v, idx) => {
        const o = getOrigenVenta(v, idx);
        return o && o.sucursalId === SUCURSAL_FILTRO;
      });
    }

    if(q){
      ventas = ventas.filter((v,idx)=>{
        const o = getOrigenVenta(v,idx);
        // Texto de búsqueda legible para WEB/MAY
        let origenStr = '';
        if(o){
          if(o.sucursalId === _CANAL_WEB) origenStr = 'web';
          else if(o.sucursalId === _CANAL_MAY) origenStr = 'mayorista';
          else origenStr = fmtOrigen(o).toLowerCase();
        }
        return v.tipoPago.includes(q) ||
          v.estado.includes(q) ||
          v.id.toLowerCase().includes(q) ||
          origenStr.includes(q) ||
          v.items.some(i=>
            i.name.toLowerCase().includes(q) ||
            i.sku.includes(q) ||
            i.size.toLowerCase().includes(q)
          );
      });
    }

    if(!ventas.length){ contenedor.innerHTML = '<div style="text-align:center; padding:32px; color:var(--muted); font-size:13px;">Sin ventas que coincidan con la búsqueda.</div>'; return; }

    // Agrupar por mes → día
    let html = '';
    let lastMes = '', lastDia = '';

    ventas.forEach((v, idx)=>{
      const f   = v.fecha;
      const mes = `${MESES_ES[f.getMonth()]} ${f.getFullYear()}`;
      const dia = `${DIAS_ES[f.getDay()]} ${f.getDate()} de ${MESES_ES[f.getMonth()]}`;
      const hora = f.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});
      const origen      = getOrigenVenta(v, idx);
      const origenChip  = renderOrigenChip(origen);

      if(mes !== lastMes){
        if(lastMes) html += '</tbody></table>';
        html += `<div class="diario-mes-bar">📅 ${mes}</div>`;
        html += `<table class="diario-table"><thead><tr><th>Hora</th><th>Origen</th><th>Productos</th><th>Tipo de pago</th><th>Total</th><th>Estado</th><th></th></tr></thead><tbody>`;
        lastMes = mes; lastDia = '';
      }
      if(dia !== lastDia){
        html += `<tr><td colspan="7" style="padding:0;"><div class="diario-dia-bar"><span class="diario-dia-label">${dia}</span></div></td></tr>`;
        lastDia = dia;
      }

      const prodHtml = v.items.map(i=>`<div class="diario-prod-list">${i.name} <span class="diario-prod-meta">T.${i.size}${i.qty>1?' ×'+i.qty:''}</span></div>`).join('');
      const pagoClass = v.tipoPago==='efectivo'?'efectivo':v.tipoPago==='debito'?'debito':'credito';
      const pagoBadge = v.tipoPago==='efectivo'?'💵 Efectivo':v.tipoPago==='debito'?'💳 Débito':'💳 Crédito';

      // Solicitud pendiente asociada a esta venta
      const solPend = SOLICITUDES_PENDIENTES.find(s=>s.estado==='pendiente' && s.ventaId===v.id);
      const tieneSolicitud = !!solPend;
      const estadoBadge = tieneSolicitud
        ? `<div style="display:flex;flex-direction:column;gap:3px;">
             <span class="diario-estado-badge ${v.estado}">${v.estado==='pagado'?'Pagado':'Anulado'}</span>
             <span style="font-size:10px;font-weight:800;color:#B45309;letter-spacing:.02em;">⚠️ PENDIENTE APROBACIÓN</span>
           </div>`
        : `<span class="diario-estado-badge ${v.estado}">${v.estado==='pagado'?'Pagado':'Anulado'}</span>`;

      // Acciones rápidas en fila si hay solicitud pendiente (solo Admin/Gerente)
      const accionesRapidasSol = (tieneSolicitud && (isAdmin()||isGerente())) ? `
        <div style="display:flex;gap:4px;margin-top:6px;">
          <button onclick="resolverSolicitud('${solPend.id}','aprobada')"
            style="font-size:10.5px;font-weight:700;padding:3px 8px;border:none;border-radius:6px;
                   background:#16A34A;color:#fff;cursor:pointer;">✓ Aprobar</button>
          <button onclick="resolverSolicitud('${solPend.id}','rechazada')"
            style="font-size:10.5px;font-weight:700;padding:3px 8px;border:1.5px solid #DC2626;
                   border-radius:6px;background:#fff;color:#DC2626;cursor:pointer;">✕ Rechazar</button>
        </div>` : '';

      const trClass = tieneSolicitud ? ' class="diario-row-pendiente"' : '';

      html += `<tr id="diario-row-${v.id}"${trClass}>
        <td style="white-space:nowrap; color:var(--muted); font-size:11.5px;">${hora}</td>
        <td>${origenChip}</td>
        <td>${prodHtml}</td>
        <td><span class="diario-pago-badge ${pagoClass}">${pagoBadge}</span></td>
        <td style="font-weight:700;">${fmtPeso(v.total)}</td>
        <td>${estadoBadge}${accionesRapidasSol}</td>
        <td>
          <button class="btn-kebab" onclick="abrirBoleta('${v.id}')" title="Ver detalle">⋯</button>
        </td>
      </tr>`;
    });
    if(lastMes) html += '</tbody></table>';
    contenedor.innerHTML = html;
    // Renderizar banner de pendientes encima del diario
    renderBannerPendientesDiario();
  };

  window.toggleDiarioMenu = function(id){
    document.querySelectorAll('.accion-menu.open').forEach(m=>{ if(m.id!=='menu-'+id) m.classList.remove('open'); });
    document.getElementById('menu-'+id)?.classList.toggle('open');
  };
  document.addEventListener('click', e=>{ if(!e.target.closest('.accion-wrap')) document.querySelectorAll('.accion-menu.open').forEach(m=>m.classList.remove('open')); });

  window.diarioAnular = function(id){
    document.querySelectorAll('.accion-menu.open').forEach(m=>m.classList.remove('open'));
    const v = VENTAS_DIARIO.find(x=>x.id===id);
    if(!v || v.estado==='anulado') return;
    // Admin/Gerente anulan directo; otros roles crean solicitud
    if(isAdmin() || isGerente()){
      v.estado = 'anulado';
      renderDiario();
      showToast('✅ Venta anulada', 'ok');
    } else {
      const motivo = prompt(`Motivo de anulación para ${id}:`);
      if(!motivo) return;
      const usr = USUARIOS_MOCK.find(u=>u.id===USUARIO_ACTUAL.id) || USUARIO_ACTUAL;
      agregarSolicitud({
        tipo:'anulacion', ventaId:id, motivo, modulo:'caja',
        solicitadoPor: USUARIO_ACTUAL.id,
        nombreSolicitante: usr.name || 'Usuario'
      });
      showToast('⚠️ Solicitud de anulación enviada a Administración', 'warn');
    }
  };

  // ===================== CONFIG_EMPRESA — fuente única de verdad =====================
  const CONFIG_EMPRESA = {
    name: 'DESI AVOCCO',
    razonSocial: 'D3SI SpA',
    rut: '77.058.146-K',
    giro: 'VENTA AL POR MAYOR DE VESTUARIO, CALZADO, TECNOLOGÍA Y ACCESORIOS',
    direccion: 'Almargo 593',
    ciudad: 'Purén, La Araucanía',
    telefono: '9 5238 4657',
    email: 'acontreras@desi.cl',
    logo: null,   // base64 tras subir imagen
    m2: 500,
    // Operativos mensuales — se editan directo en Caja por Admin/Gerente
    metaMensual: 30000000,
    diasHabiles: 22,
    bancos: [
      {name:'Banco Chile',  tipo:'Cta Cte', numero:'144 032 6403', titular:'D3SI SpA', rut:'77.058.146-K', email:'alejandro.contreras@d3si.cl'},
      {name:'Banco Estado', tipo:'Cta Cte', numero:'629 0034 9276', titular:'D3SI SpA', rut:'77.058.146-K', email:'alejandro.contreras@d3si.cl'}
    ],
    ppm: 1.0,
    provisionPrimeraCat: 25,
    alertas: {
      sistema: [
        { id:'imposiciones', name:'Pago de imposiciones previsionales', descripcion:'AFP, Isapre/Fonasa de los trabajadores', dia:10, activa:true },
        { id:'sii',          name:'Pago de impuestos SII — F29',        descripcion:'IVA débito neto + PPM del mes anterior', dia:20, activa:true },
        { id:'cierre',       name:'Preparación cierre de mes',           descripcion:'Cálculo de remuneraciones y liquidaciones de sueldo', dia:29, activa:true }
      ],
      custom: [
        { id:'ext001', name:'Revisión de extintores', descripcion:'Inspección semestral obligatoria', frecuencia:'semestral', dia:15, activa:true },
        { id:'aud001', name:'Auditoría interna',       descripcion:'Revisión trimestral de cuentas y procesos', frecuencia:'trimestral', dia:1, activa:true }
      ]
    },
    usuarioActual: {name:'Alejandro Contreras', role:'gerente'}
  };

  // ===================== DEFINICIÓN DE ROLES =====================
  // TODOS los módulos disponibles en la app
  const TODOS_MODULOS = ['caja','inventario','comercial','egresos','kpis','resultados','prebalance','informes','rrhh','configuracion'];

  const ROL_PERMISOS = {
    gerente:  { label:'Gerente',   color:'#1E3A5F', bg:'#EFF6FF',
      modulos: TODOS_MODULOS,   // ve todo
      verCostos:true, editarUsuarios:true, modificarPrecios:true, badgesGerente:true, soloLectura:false },
    admin:    { label:'Admin',     color:'#2D4A66', bg:'#F0F7FF',
      modulos: TODOS_MODULOS,   // ve todo
      verCostos:true, editarUsuarios:false, modificarPrecios:false, badgesGerente:false, soloLectura:false },
    cajero:   { label:'Cajero',    color:'#0F766E', bg:'#CCFBF1',
      modulos:['caja','inventario','comercial'],
      verCostos:false, editarUsuarios:false, modificarPrecios:false, badgesGerente:false, soloLectura:false },
    vendedor: { label:'Vendedor',  color:'#0E7490', bg:'#ECFEFF',
      modulos:['caja','inventario','comercial'],
      verCostos:false, editarUsuarios:false, modificarPrecios:false, badgesGerente:false, soloLectura:false },
    contador: { label:'Contador',  color:'#B45309', bg:'#FFFBEB',
      modulos: TODOS_MODULOS,   // lectura universal + edición Pre-Balance + ingreso Egresos
      verCostos:true, editarUsuarios:false, modificarPrecios:false, badgesGerente:false, soloLectura:false,
      soloLecturaExcepto:['prebalance','egresos'] },  // puede actuar solo en estos dos
    bodeguero:{ label:'Bodeguero', color:'#15803D', bg:'#F0FDF4',
      modulos:['inventario'],
      verCostos:true, editarUsuarios:false, modificarPrecios:false, badgesGerente:false, soloLectura:false },
    auditor:  { label:'Auditor',   color:'#6B7280', bg:'#F9FAFB',
      modulos: TODOS_MODULOS,   // lectura universal sin excepciones
      verCostos:true, editarUsuarios:false, modificarPrecios:false, badgesGerente:false, soloLectura:true },
    trabajador:{ label:'Trabajador', color:'#7C3AED', bg:'#F5F3FF',
      modulos:['rrhh'],          // solo accede a su ficha RRHH
      verCostos:false, editarUsuarios:false, modificarPrecios:false, badgesGerente:false, soloLectura:false },
  };

  // Devuelve los módulos a los que el rol actual tiene acceso
  function modulosPermitidos(){
    const rol = CONFIG_EMPRESA?.usuarioActual?.role || 'gerente';
    return ROL_PERMISOS[rol]?.modulos || TODOS_MODULOS;
  }
  function rolPuedeVerModulo(view){
    return modulosPermitidos().includes(view) || ['caja'].includes(view); // caja siempre como fallback
  }

  const MODULOS_LABELS = {
    caja:'Caja', inventario:'Inventario', comercial:'Comercial',
    egresos:'Egresos', kpis:"KPI's", resultados:'Estado de Resultados',
    prebalance:'Pre-Balance', configuracion:'Configuración'
  };

  let USUARIOS_MOCK = [
    { id:'U001', name:'Alejandro Contreras', rut:'17.234.567-8',
      domicilio:'Almargo 593, Purén', email:'alejandro.contreras@d3si.cl',
      telefono:'+56 9 8765 4321', fechaInicio:'2020-01-15', fechaNacimiento:'1990-07-16', tipoContrato:'remuneracion', duracionContrato:'indefinido', prevision:'isapre', isapre:'banmedica', afp:'cuprum', gratificacion:'absorcion', horasSemanales:42, sueldoBase:2500000, /* cumple mañana 16-jul */
      role:'gerente', sucursales:['T1','T2'], sucursalPrincipal:'T1', activo:true, encendido:true, modulosExtra:[],
      permisos:{ aplicarDescuento:true, solicitarAnulacion:true, crearCotizacion:true,
        ingresarEgreso:true, registrarMerma:true, exportarInformes:true, borrarRegistros:true },
      descuentoMaxPct:25, historial:[
        {fecha:'2020-01-15T09:00:00', tipo:'inicio', evento:'Fundador y Gerente General', detalle:'Inicio de operaciones de DESI AVOCCO. Propietario y responsable de la gestión general.', por:'Sistema'},
      ],
      solicitudesRRHH:[],
      conceptosMes:[
        {id:'CM001',mes:'2026-07',tipo:'asignacionColacion',detalle:'Asignación colación julio 2026',monto:60000,estado:'aprobado',creadoPor:'Sistema'},
        {id:'CM002',mes:'2026-07',tipo:'asignacionMovilizacion',detalle:'Asignación movilización julio 2026',monto:40000,estado:'aprobado',creadoPor:'Sistema'},
      ] },
    { id:'U002', name:'Rosa Flores', rut:'15.432.876-5',
      domicilio:'Los Aromos 234, Purén', email:'rosa.flores@desiavocco.cl',
      telefono:'+56 9 7654 3210', fechaInicio:'2022-06-01', fechaNacimiento:'1995-07-15', tipoContrato:'remuneracion', duracionContrato:'plazo_fijo', plazoMeses:12, numContratosPlazoFijo:1, prevision:'fonasa', afp:'habitat', gratificacion:'art50', horasSemanales:42, sueldoBase:620000, /* cumple hoy 15-jul */
      role:'vendedor', sucursales:['T2'], sucursalPrincipal:'T2', activo:true, encendido:true, modulosExtra:[],
      permisos:{ aplicarDescuento:true, solicitarAnulacion:true, crearCotizacion:true,
        ingresarEgreso:true, registrarMerma:true, exportarInformes:false, borrarRegistros:false },
      descuentoMaxPct:15, historial:[
        {fecha:'2022-06-01T09:00:00', tipo:'inicio', evento:'Incorporación al equipo', detalle:'Inicio contrato indefinido. Rol: Vendedora en tienda física.', por:'Alejandro Contreras'},
        {fecha:'2024-12-10T10:00:00', tipo:'felicitacion', evento:'Empleada del año 2024', detalle:'Reconocimiento por desempeño, puntualidad y trato al cliente durante el año 2024.', por:'Alejandro Contreras'},
      ],
      vacacionesTomadas: 12,
      solicitudesRRHH:[
        {tipo:'vacaciones', detalle:'Vacaciones anuales 10–21 feb 2025 (10 días hábiles)', fecha:'2025-01-20', estado:'aprobado'},
        {tipo:'vacaciones', detalle:'Vacaciones 7–11 jul 2026 (5 días hábiles)', fecha:'2026-06-28', estado:'aprobado'},
        {tipo:'vacaciones', detalle:'Vacaciones 2026-07-07 al 2026-07-13', fecha:'2026-07-07', estado:'aprobado'},
        {tipo:'permiso',    detalle:'Media tarde — retiro médico 14:00 h', fecha:'2026-05-12', estado:'aprobado'},
        {tipo:'horasExtra', detalle:'Jueves 10 jul: 2 h extra por inventario cierre temporada', fecha:'2026-07-11', estado:'pendiente'},
      ],
      conceptosMes:[
        {id:'CM003',mes:'2026-07',tipo:'anticipo',detalle:'Anticipo sueldo julio 2026',monto:-150000,estado:'aprobado',creadoPor:'Alejandro Contreras'},
      ] },
    { id:'U003', name:'Carlos Fuentes', rut:'14.321.765-4',
      domicilio:'Villa Ñancul 45, Purén', email:'carlos.f@desiavocco.cl',
      telefono:'+56 9 6543 2109', fechaInicio:'2021-03-15', fechaNacimiento:'1988-03-22', tipoContrato:'remuneracion', horasSemanales:42, sueldoBase:580000, afp:'capital', gratificacion:'art50',
      role:'bodeguero', sucursales:['B1','B2'], sucursalPrincipal:'B1', activo:true, encendido:false, modulosExtra:[],
      permisos:{ aplicarDescuento:false, solicitarAnulacion:false, crearCotizacion:false,
        ingresarEgreso:false, registrarMerma:true, exportarInformes:false, borrarRegistros:false },
      descuentoMaxPct:0, historial:[
        {fecha:'2021-03-15T09:00:00', tipo:'inicio', evento:'Incorporación al equipo', detalle:'Inicio contrato plazo fijo como Bodeguero. Encargado de inventario y despacho.', por:'Alejandro Contreras'},
      ],
      solicitudesRRHH:[
        {tipo:'licencia', detalle:'Licencia medica enfermedad comun 2026-07-14 al 2026-07-18', fecha:'2026-07-14', estado:'aprobado'},
      ] },
    { id:'U006', name:'Pedro Espinoza', rut:'18.765.432-1',
      domicilio:'Villa El Roble 22, Purén', email:'pedro.e@desiavocco.cl',
      telefono:'+56 9 3210 9876', fechaInicio:'2025-03-01', fechaNacimiento:'1998-04-14', tipoContrato:'remuneracion', horasSemanales:42, sueldoBase:530000, afp:'planvital', gratificacion:'art50',
      role:'cajero', sucursales:['T1'], sucursalPrincipal:'T1', activo:true, encendido:true, modulosExtra:[],
      permisos:{ aplicarDescuento:false, solicitarAnulacion:true, crearCotizacion:false,
        ingresarEgreso:false, registrarMerma:false, exportarInformes:false, borrarRegistros:false },
      descuentoMaxPct:0, historial:[
        {fecha:'2025-03-01T09:00:00', tipo:'inicio', evento:'Incorporación al equipo', detalle:'Inicio contrato indefinido. Rol: Cajero en Tienda Central Purén.', por:'Alejandro Contreras'},
      ],
      vacacionesTomadas: 0,
      solicitudesRRHH:[
        {tipo:'permiso', detalle:'Día completo — trámite Registro Civil (certificado nacimiento)', fecha:'2026-07-03', estado:'aprobado'},
      ],
      conceptosMes:[
        {id:'CM004',mes:'2026-07',tipo:'bono',detalle:'Bono desempeño Q2 2026',monto:50000,estado:'aprobado',creadoPor:'Alejandro Contreras'},
      ] },
    { id:'U005', name:'Ramón Flores', rut:'13.876.543-2',
      domicilio:'Los Boldos 12, Purén', email:'ramon.f@desiavocco.cl',
      telefono:'+56 9 4321 0987', fechaInicio:'2021-08-01', fechaNacimiento:'1992-11-05', tipoContrato:'remuneracion',
      role:'vendedor', sucursales:['T1'], sucursalPrincipal:'T1', activo:false, modulosExtra:[],
      permisos:{ aplicarDescuento:true, solicitarAnulacion:true, crearCotizacion:true,
        ingresarEgreso:false, registrarMerma:false, exportarInformes:false, borrarRegistros:false },
      descuentoMaxPct:10,
      historial:[
        {fecha:'2021-08-02T09:00:00', tipo:'inicio',        evento:'Incorporación al equipo', detalle:'Inicio de contrato a plazo fijo. Rol asignado: Vendedor.', por:'Alejandro Contreras'},
        {fecha:'2022-03-15T10:00:00', tipo:'felicitacion',  evento:'Reconocimiento por desempeño', detalle:'Mayor vendedor del mes de febrero 2022. Superó la meta mensual en un 30%.', por:'Alejandro Contreras'},
        {fecha:'2022-11-14T14:30:00', tipo:'actualizacion', evento:'Actualización de rol y permisos', detalle:'Tope de descuento actualizado de 5% a 10% por buen desempeño sostenido.', por:'Alejandro Contreras'},
        {fecha:'2023-09-05T09:15:00', tipo:'falta',         evento:'Registro de atraso reiterado', detalle:'Tres llegadas tarde en agosto 2023. Se notificó verbalmente al trabajador y quedó registro formal.', por:'Alejandro Contreras'},
        {fecha:'2024-02-20T11:00:00', tipo:'reclamo',       evento:'Reclamo de cliente', detalle:'Cliente reportó cobro incorrecto en venta del 18/02/2024. Se realizó devolución. Se conversó con el trabajador y aceptó la situación.', por:'Alejandro Contreras'},
        {fecha:'2026-06-30T17:45:00', tipo:'desvinculacion',evento:'Desvinculación — Término de contrato', detalle:'Contrato a plazo fijo no renovado. Desvinculación en buenos términos. Se pagó finiquito completo el 30/06/2026.', por:'Alejandro Contreras'},
      ] },
    { id:'U004', name:'Valentina Ríos', rut:'16.543.987-6',
      domicilio:'Calle Los Pinos 78, Temuco', email:'valentina.r@desiavocco.cl',
      telefono:'+56 9 5432 1098', fechaInicio:'2023-01-01', fechaNacimiento:'1985-08-30', tipoContrato:'honorarios',
      role:'contador', activo:false, modulosExtra:[],
      permisos:{ aplicarDescuento:false, solicitarAnulacion:false, crearCotizacion:false,
        ingresarEgreso:false, registrarMerma:false, exportarInformes:true, borrarRegistros:false },
      descuentoMaxPct:0,
      historial:[
        {fecha:'2023-01-02T09:00:00', tipo:'inicio',        evento:'Incorporación al equipo', detalle:'Inicio en modalidad honorarios como Contadora externa. Acceso a módulos financieros.', por:'Alejandro Contreras'},
        {fecha:'2026-03-01T10:00:00', tipo:'desvinculacion',evento:'Término de prestación de servicios', detalle:'Fin de acuerdo de honorarios. La contadora decidió no renovar por proyecto propio. Salida en buenos términos.', por:'Alejandro Contreras'},
      ] },
  ];

  // ---- Navegación del sidebar ----
  const TOPBAR_TEXT = {
    rrhh: { title:'Recursos Humanos', sub:'Gestión de personas y equipo' },
    caja:          {title:'Bienvenido, Alejandro Contreras', sub:'Tienda: DESI AVOCCO'},
    resultados:    {title:'Estado de Resultados',            sub:'Tienda: DESI AVOCCO'},
    egresos:       {title:'Egresos',                         sub:'Tienda: DESI AVOCCO'},
    kpis:          {title:"KPI's",                           sub:'Tienda: DESI AVOCCO'},
    facturacion:   {title:'Comercial',                       sub:'Tienda: DESI AVOCCO'},
    configuracion: {title:'Configuración',                   sub:'Administración del sistema'},
    prebalance:    {title:'Pre-Balance',                     sub:'Tienda: DESI AVOCCO'},
    informes:      {title:'Informes',                        sub:'Tienda: DESI AVOCCO'}
  };

  const ALL_VIEWS = ['caja','inventario','resultados','egresos','kpis','facturacion','configuracion','prebalance','informes','rrhh'];

  document.querySelectorAll('.nav-item').forEach(item=>{
    item.addEventListener('click', ()=>{
      document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
      item.classList.add('active');
      const view = item.dataset.view;

      // ---- Verificación de acceso por rol ----
      const moduloReal = VIEW_ALIAS_REV[view] || view;
      if(!rolPuedeVerModulo(moduloReal)){
        ocultarSinPermisos(); // limpiar por si acaso
        mostrarSinPermisos(moduloReal);
        document.getElementById('filterbarCaja').style.display = 'none';
        return; // no continuar con el renderizado normal
      }
      ocultarSinPermisos();
      cajaBrujulaCerrar(); // siempre colapsar al cambiar de módulo

      // Ocultar todas las vistas normales
      ALL_VIEWS.forEach(v=>{
        const el = document.getElementById('view-'+v);
        if(el) el.style.display = 'none';
      });

      // Mostrar la vista activa
      const target = document.getElementById('view-'+view);
      if(target) target.style.display = 'block';

      document.getElementById('filterbarCaja').style.display = view==='caja' ? 'flex':'none';
      if(view==='caja'){ renderBdayCaja(); renderCajaMesGauge(); }
      if(view==='rrhh'){ renderRRHH(); }
      if(view==='egresos'){ renderRemuneraciones(); actualizarCardsEgresos(); }
      const txt = TOPBAR_TEXT[view] || TOPBAR_TEXT.caja;
      document.getElementById('topbarTitle').textContent = txt.title;
      document.getElementById('topbarSub').textContent = txt.sub;

      // Helper: cerrar todos los acordeones del sidebar
      function closeAllAccordions(){
        ['facturacion','configuracion','prebalance','inventario'].forEach(id=>{
          const m = document.getElementById(id+'SidebarMenu');
          const c = document.getElementById(id+'Caret');
          if(m) m.style.display = 'none';
          if(c) c.style.transform = 'rotate(0deg)';
        });
      }

      if(view==='inventario'){
        const menu = document.getElementById('inventarioSidebarMenu');
        const caret = document.getElementById('inventarioCaret');
        const yaAbierto = menu.style.display === 'block';
        closeAllAccordions();
        if(!yaAbierto){
          menu.style.display = 'block';
          caret.style.transform = 'rotate(180deg)';
          renderInvSidebarMenu(); renderInvSection(invSeccionActiva);
          renderBannerPendientesInventario();
        } else {
          renderInvSection(invSeccionActiva);
          renderBannerPendientesInventario();
        }
      } else if(view==='facturacion'){
        const menu = document.getElementById('facturacionSidebarMenu');
        const caret = document.getElementById('facturacionCaret');
        const yaAbierto = menu.style.display === 'block';
        closeAllAccordions();
        if(!yaAbierto){
          menu.style.display = 'block';
          caret.style.transform = 'rotate(180deg)';
        }
      } else if(view==='configuracion'){
        const menu = document.getElementById('configuracionSidebarMenu');
        const caret = document.getElementById('configuracionCaret');
        closeAllAccordions();
        menu.style.display = 'block';
        caret.style.transform = 'rotate(180deg)';
        renderCfgSidebarMenu();
        renderCfgPanel(cfgSeccionActiva);
      } else if(view==='prebalance'){
        closeAllAccordions();
        renderPreBalance();
      } else if(view==='informes'){
        closeAllAccordions();
      } else if(view==='egresos'){
        closeAllAccordions();
        renderBannerPendientesEgresos();
      } else {
        closeAllAccordions();
      }
    });
  });
  // ===================== CONTROL DE ACCESO POR ROL =====================

  // Mapa data-view → data-view real (comercial en sidebar usa data-view="facturacion")
  const VIEW_ALIAS = { comercial:'facturacion' };
  const VIEW_ALIAS_REV = { facturacion:'comercial' };

  function aplicarFiltroSidebar(){
    const rol = CONFIG_EMPRESA?.usuarioActual?.role || 'gerente';
    const rd = ROL_PERMISOS[rol] || {};
    const permitidos = modulosPermitidos();

    document.querySelectorAll('.nav-item[data-view]').forEach(item=>{
      const view = item.dataset.view;
      const modulo = VIEW_ALIAS_REV[view] || view;
      const permitido = permitidos.includes(modulo);
      item.style.display = permitido ? '' : 'none';
      const submenu = document.getElementById(view + 'SidebarMenu');
      if(submenu && !permitido) submenu.style.display = 'none';
    });

    // Chip "Solo lectura" en topbar
    const chip = document.getElementById('topbarReadonlyChip');
    if(chip) chip.style.display = rd.soloLectura ? 'inline-flex' : 'none';
  }

  // Pantalla "Sin permisos" mostrada cuando se intenta navegar a un módulo no autorizado
  function mostrarSinPermisos(view){
    const rol = CONFIG_EMPRESA?.usuarioActual?.role || '—';
    const rd  = ROL_PERMISOS[rol] || {};
    const label = MODULOS_LABELS[view] || view;
    // Ocultar todas las vistas
    TODOS_MODULOS.forEach(v=>{ const el=document.getElementById('view-'+v); if(el) el.style.display='none'; });
    document.getElementById('view-facturacion') && (document.getElementById('view-facturacion').style.display='none');
    // Mostrar pantalla de acceso denegado
    let panel = document.getElementById('view-sin-permisos');
    if(!panel){
      panel = document.createElement('div');
      panel.id = 'view-sin-permisos';
      document.querySelector('.main').appendChild(panel);
    }
    panel.style.display = 'flex';
    panel.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;
                  height:60vh;text-align:center;gap:16px;">
        <div style="font-size:52px;line-height:1;">🔒</div>
        <div style="font-size:22px;font-weight:800;color:var(--ink);">Acceso restringido</div>
        <div style="font-size:14px;color:var(--muted);max-width:340px;line-height:1.6;">
          El módulo <b>${label}</b> no está disponible para el rol
          <span style="display:inline-block;padding:2px 9px;border-radius:20px;font-size:12px;
                       font-weight:700;background:${rd.bg||'#F3F4F6'};color:${rd.color||'#374151'};">
            ${rd.label||rol}
          </span>
        </div>
        <div style="font-size:12.5px;color:var(--muted);">
          Contacta al Gerente o Admin si necesitas acceso.
        </div>
      </div>`;
  }

  // Ocultar pantalla de sin-permisos cuando se navega a otra vista
  function ocultarSinPermisos(){
    const p = document.getElementById('view-sin-permisos');
    if(p) p.style.display = 'none';
  }

  // set initial active state
  document.querySelector('.nav-item[data-view="caja"]').classList.add('active');
  renderDiario();
  renderCajaMesGauge();
  // Notificaciones, filtro de sidebar y selector de sucursal
  setTimeout(()=>{
    aplicarFiltroSidebar();
    renderSidebarBadges();
    iniciarSucursalSelector();
    const campana = document.getElementById('btnCampana');
    if(campana && (isAdmin() || isGerente())) campana.style.display = 'flex';
  }, 100);

  // ===================== MÓDULO CONFIGURACIÓN =====================
  let cfgSeccionActiva = 'empresa';
  let cfgModoEdicion = false;

  const CFG_MENU = [
    {key:'empresa',  icon:'🏢', label:'Empresa'},
    {key:'tiendas',  icon:'🏪', label:'Tiendas y Bodegas'},
    {key:'usuarios', icon:'👤', label:'Usuarios'},
    {key:'bancos',   icon:'🏦', label:'Datos Bancarios'},
    {key:'ppm',      icon:'📋', label:'PPM, Impuestos y Utilidades'},
    {key:'alertas',   icon:'🔔', label:'Alertas'},
  ];

  function renderCfgSidebarMenu(){
    const el = document.getElementById('configuracionSidebarMenu');
    if(!el) return;
    el.innerHTML = CFG_MENU.map(item=>{
      const isActive = cfgSeccionActiva === item.key;
      const activeStyle = isActive
        ? 'color:#374151;font-weight:600;background:#EFEFF2;border-left:2px solid #9CA3AF;padding-left:42px;border-radius:0;'
        : 'color:#4B5563;';
      return `<div class="fact-sb-group${isActive?' open':''}">
        <div class="fact-sb-header${isActive?' open':''}" style="${activeStyle}" onclick="switchCfgSection('${item.key}')">
          <span>${item.icon}</span><span>${item.label}</span>
          ${item.nuevo ? `<span style="margin-left:auto; font-size:8px; font-weight:800; background:#3B5B7A; color:#fff; padding:1px 5px; border-radius:4px; letter-spacing:.04em;">NUEVO</span>` : ''}
        </div>
      </div>`;
    }).join('');
  }

  window.switchCfgSection = function(sec){
    cfgSeccionActiva = sec;
    cfgModoEdicion = false;
    renderCfgSidebarMenu();
    renderCfgPanel(sec);
  };

  function isAdmin(){ return ['admin','gerente'].includes(CONFIG_EMPRESA.usuarioActual.role); }
  function isGerente(){ return CONFIG_EMPRESA.usuarioActual.role === 'gerente'; }
  // Puede editar Pre-Balance: gerente, admin o contador
  function puedEditarPB(){ return ['admin','gerente','contador'].includes(CONFIG_EMPRESA.usuarioActual.role); }
  // Puede eliminar ítems del Pre-Balance: solo gerente/admin
  function puedEliminarPB(){ return isAdmin(); }

  function renderCfgPanel(sec){
    const panel = document.getElementById('cfgPanel');
    if(!panel) return;
    if(sec==='empresa')   panel.innerHTML = renderCfgEmpresa();
    if(sec==='tiendas')   panel.innerHTML = renderCfgTiendas();
    if(sec==='bancos')    panel.innerHTML = renderCfgBancos();
    if(sec==='ppm')       panel.innerHTML = renderCfgPPM();
    if(sec==='usuarios')  panel.innerHTML = renderCfgUsuarios();
    if(sec==='alertas')   panel.innerHTML = renderCfgAlertas();
  }

  // ---- Sección Empresa ----
  function renderCfgEmpresa(){
    const e = CONFIG_EMPRESA;
    const editando = cfgModoEdicion && isAdmin();
    const v = (val, id) => editando
      ? `<input id="${id}" value="${val||''}">`
      : `<div class="cfg-val">${val||'—'}</div>`;
    const logoHtml = editando
      ? `<div class="cfg-logo-area" onclick="document.getElementById('logoInput').click()">
           ${e.logo ? `<img class="cfg-logo-preview" src="${e.logo}">` : '<div style="font-size:28px; margin-bottom:8px;">🖼️</div>'}
           <div class="cfg-logo-hint">Haz clic para subir el logo de la empresa<br><span style="font-size:11px;">(PNG o JPG, max 2MB)</span></div>
           <input type="file" id="logoInput" accept="image/*" style="display:none" onchange="previewLogo(this)">
         </div>`
      : e.logo
        ? `<img class="cfg-logo-preview" src="${e.logo}" style="max-height:70px; border-radius:8px;">`
        : `<div class="cfg-logo-area" style="pointer-events:none;"><div style="font-size:28px; margin-bottom:6px;">🖼️</div><div class="cfg-logo-hint">Sin logo cargado</div></div>`;
    return `
      <div class="cfg-panel-header">
        <div>
          <h2 class="cfg-panel-title">Empresa</h2>
          <div class="cfg-panel-sub">Datos de identidad de la empresa</div>
        </div>
        ${isAdmin() && !editando ? `<button class="cfg-edit-btn" onclick="cfgModoEdicion=true; renderCfgPanel('empresa')">✏️ Editar</button>` : ''}
      </div>
      <div class="cfg-section">
        <div class="cfg-section-title">Logo</div>
        ${logoHtml}
      </div>
      <div class="cfg-section">
        <div class="cfg-section-title">Identificación</div>
        <div class="cfg-grid2" style="margin-bottom:14px;">
          <div class="cfg-field"><label>Nombre de Fantasía</label>${v(e.name,'cfgNombre')}</div>
          <div class="cfg-field"><label>Razón Social</label>${v(e.razonSocial,'cfgRazonSocial')}</div>
        </div>
        <div class="cfg-grid2" style="margin-bottom:14px;">
          <div class="cfg-field"><label>RUT</label>${v(e.rut,'cfgRut')}</div>
          <div class="cfg-field"><label>Email corporativo</label>${v(e.email,'cfgEmail')}</div>
        </div>
        <div class="cfg-field"><label>Giro SII</label>${v(e.giro,'cfgGiro')}</div>
      </div>
      <div class="cfg-section">
        <div class="cfg-section-title">Ubicación y Local</div>
        <div class="cfg-grid3" style="margin-bottom:14px;">
          <div class="cfg-field"><label>Dirección</label>${v(e.direccion,'cfgDireccion')}</div>
          <div class="cfg-field"><label>Ciudad / Región</label>${v(e.ciudad,'cfgCiudad')}</div>
          <div class="cfg-field"><label>Teléfono</label>${v(e.telefono||'—','cfgTelefono')}</div>
        </div>
        <!-- Días hábiles y Meta mensual se editan en Caja directamente -->
      </div>
      ${editando ? `<div class="cfg-save-row"><button class="cfg-btn-cancel" onclick="cfgModoEdicion=false; renderCfgPanel('empresa')">Cancelar</button><button class="cfg-btn-save" onclick="guardarEmpresa()">Guardar cambios</button></div>` : ''}
    `;
  }

  window.previewLogo = function(input){
    if(!input.files || !input.files[0]) return;
    const reader = new FileReader();
    reader.onload = e => { CONFIG_EMPRESA.logo = e.target.result; renderCfgPanel('empresa'); };
    reader.readAsDataURL(input.files[0]);
  };

  window.guardarEmpresa = function(){
    const get = id => { const el=document.getElementById(id); return el ? el.value : null; };
    if(get('cfgNombre'))      CONFIG_EMPRESA.name       = get('cfgNombre');
    if(get('cfgRazonSocial')) CONFIG_EMPRESA.razonSocial  = get('cfgRazonSocial');
    if(get('cfgRut'))         CONFIG_EMPRESA.rut          = get('cfgRut');
    if(get('cfgEmail'))       CONFIG_EMPRESA.email        = get('cfgEmail');
    if(get('cfgGiro'))        CONFIG_EMPRESA.giro         = get('cfgGiro');
    if(get('cfgDireccion'))   CONFIG_EMPRESA.direccion    = get('cfgDireccion');
    if(get('cfgCiudad'))      CONFIG_EMPRESA.ciudad       = get('cfgCiudad');
    if(get('cfgTelefono'))    CONFIG_EMPRESA.telefono     = get('cfgTelefono');
    if(get('cfgDias'))        CONFIG_EMPRESA.diasHabiles  = parseInt(get('cfgDias'))||22;
    cfgModoEdicion = false;
    renderCfgPanel('empresa');
    // Sincronizar topbar
    document.getElementById('topbarSub').textContent = 'Tienda: '+CONFIG_EMPRESA.name;
  };

  // ---- Sección Datos Bancarios ----
  function renderCfgBancos(){
    const editando = cfgModoEdicion && isAdmin();
    const bancosHtml = CONFIG_EMPRESA.bancos.map((b,i)=>`
      <div class="cfg-bank-card">
        <h4>${editando ? `<input id="bNombre${i}" value="${b.name}" style="font-weight:700; color:var(--violet); border:1px solid var(--border); border-radius:6px; padding:4px 8px; font-size:13px; width:auto;">` : b.name}</h4>
        <div class="cfg-bank-fields">
          <div class="cfg-field"><label>Tipo de Cuenta</label>${editando ? `<input id="bTipo${i}" value="${b.tipo}">` : `<div class="cfg-val">${b.tipo}</div>`}</div>
          <div class="cfg-field"><label>Número</label>${editando ? `<input id="bNum${i}" value="${b.numero}" style="font-family:var(--mono);">` : `<div class="cfg-val" style="font-family:var(--mono);">${b.numero}</div>`}</div>
          <div class="cfg-field"><label>Titular</label>${editando ? `<input id="bTit${i}" value="${b.titular}">` : `<div class="cfg-val">${b.titular}</div>`}</div>
          <div class="cfg-field"><label>RUT Titular</label>${editando ? `<input id="bRut${i}" value="${b.rut}" style="font-family:var(--mono);">` : `<div class="cfg-val" style="font-family:var(--mono);">${b.rut}</div>`}</div>
          <div class="cfg-field" style="grid-column:1/-1"><label>Email Transferencia</label>${editando ? `<input id="bEmail${i}" value="${b.email}">` : `<div class="cfg-val">${b.email}</div>`}</div>
        </div>
      </div>
    `).join('');
    const adminWarning = !isAdmin() ? `<div class="cfg-admin-only">🔒 Solo el Administrador puede editar estos datos</div>` : '';
    return `
      <div class="cfg-panel-header">
        <div>
          <h2 class="cfg-panel-title">Datos Bancarios</h2>
          <div class="cfg-panel-sub">Cuentas para transferencias en cotizaciones y notas de venta</div>
        </div>
        ${isAdmin() && !editando ? `<button class="cfg-edit-btn" onclick="cfgModoEdicion=true; renderCfgPanel('bancos')">✏️ Editar</button>` : ''}
      </div>
      ${adminWarning}
      <div class="cfg-section">
        <div class="cfg-section-title">Cuentas Registradas</div>
        ${bancosHtml}
      </div>
      ${editando ? `<div class="cfg-save-row"><button class="cfg-btn-cancel" onclick="cfgModoEdicion=false; renderCfgPanel('bancos')">Cancelar</button><button class="cfg-btn-save" onclick="guardarBancos()">Guardar cambios</button></div>` : ''}
    `;
  }

  window.guardarBancos = function(){
    CONFIG_EMPRESA.bancos.forEach((b,i)=>{
      const g = id => { const el=document.getElementById(id); return el ? el.value : null; };
      if(g('bNombre'+i))  b.name = g('bNombre'+i);
      if(g('bTipo'+i))    b.tipo   = g('bTipo'+i);
      if(g('bNum'+i))     b.numero = g('bNum'+i);
      if(g('bTit'+i))     b.titular= g('bTit'+i);
      if(g('bRut'+i))     b.rut    = g('bRut'+i);
      if(g('bEmail'+i))   b.email  = g('bEmail'+i);
    });
    cfgModoEdicion = false;
    renderCfgPanel('bancos');
  };

  // ---- Sección PPM e Impuestos ----
  function renderCfgPPM(){
    const e = CONFIG_EMPRESA;
    const editando = cfgModoEdicion && isAdmin();
    const adminWarning = !isAdmin() ? `<div class="cfg-admin-only">🔒 Solo el Administrador puede editar estos valores</div>` : '';
    return `
      <div class="cfg-panel-header">
        <div>
          <h2 class="cfg-panel-title">PPM e Impuestos</h2>
          <div class="cfg-panel-sub">Provisiones fiscales mensuales</div>
        </div>
        ${isAdmin() && !editando ? `<button class="cfg-edit-btn" onclick="cfgModoEdicion=true; renderCfgPanel('ppm')">✏️ Editar</button>` : ''}
      </div>
      ${adminWarning}
      <div class="cfg-section">
        <div class="cfg-section-title">PPM — Pago Provisional Mensual</div>
        <div class="cfg-ppm-row">
          <div class="cfg-ppm-field">
            <label>% sobre ventas brutas del mes</label>
            ${editando
              ? `<input id="cfgPpm" type="number" step="0.1" min="0" max="10" value="${e.ppm}">`
              : `<div class="cfg-val" style="font-family:var(--mono); font-size:22px; font-weight:800; color:var(--violet); border:none; background:transparent; padding:0;">${e.ppm.toFixed(1)}%</div>`}
          </div>
        </div>
        <div class="cfg-ppm-hint">
          El PPM es un <b>anticipo mensual del Impuesto de Primera Categoría</b>: se calcula sobre las ventas brutas y se paga el <b>día 20 de cada mes</b> junto con el IVA.<br>
          En abril de cada año, al hacer la declaración anual (F22), los PPM pagados durante el año se descuentan del impuesto final — si pagaste de más, el SII te devuelve; si pagaste de menos, pagas la diferencia.<br>
          Rango habitual: <b>1% a 5%</b> según el historial tributario de la empresa (el SII lo fija anualmente).
        </div>
      </div>
      <div class="cfg-section">
        <div class="cfg-section-title">Provisión Impuesto de Primera Categoría</div>
        <div class="cfg-ppm-row">
          <div class="cfg-ppm-field">
            <label>% sobre utilidad neta mensual estimada</label>
            ${editando
              ? `<input id="cfgPrimCat" type="number" step="1" min="0" max="40" value="${e.provisionPrimeraCat}">`
              : `<div class="cfg-val" style="font-family:var(--mono); font-size:22px; font-weight:800; color:var(--teal); border:none; background:transparent; padding:0;">${e.provisionPrimeraCat}%</div>`}
          </div>
        </div>
        <div class="cfg-ppm-hint">
          <b>¿No es lo mismo que el PPM?</b> No exactamente. El PPM se calcula sobre ventas brutas (base fácil de medir mes a mes). La Primera Categoría se calcula sobre la <b>utilidad neta anual</b>, que es una base distinta y solo se conoce al cierre del ejercicio.<br>
          Este % permite que el Estado de Resultados muestre mensualmente cuánto de la utilidad ya está comprometida con ese impuesto anual — es una provisión contable interna, no un pago adicional.<br>
          Tasa vigente SII: <b>27%</b> contabilidad completa · <b>25%</b> PYME acogida a régimen 14D.
        </div>
      </div>
      <div class="cfg-section">
        <div class="cfg-section-title">IVA</div>
        <div style="display:flex; align-items:center; gap:14px;">
          <div class="cfg-val" style="font-family:var(--mono); font-size:22px; font-weight:800; color:#374151; border:none; background:transparent; padding:0; width:auto;">19%</div>
          <div class="cfg-ppm-hint" style="margin-top:0;">Tasa fija establecida por el SII. No configurable.<br>Aplica sobre todas las ventas afectas a IVA.</div>
        </div>
      </div>
      ${editando ? `<div class="cfg-save-row"><button class="cfg-btn-cancel" onclick="cfgModoEdicion=false; renderCfgPanel('ppm')">Cancelar</button><button class="cfg-btn-save" onclick="guardarPPM()">Guardar cambios</button></div>` : ''}
    `;
  }


  // ---- Sección Alertas ----
  function renderCfgAlertas(){
    const e = CONFIG_EMPRESA;
    const as = e.alertas;

    const freqLabel = { mensual:'Mensual', trimestral:'Trimestral', semestral:'Semestral', anual:'Anual' };
    const freqIcon  = { mensual:'📅', trimestral:'📆', semestral:'🗓️', anual:'📊' };

    const sistemasHtml = as.sistema.map(a => `
      <div class="alerta-card${a.activa?'':' inactiva'}" id="alerta-card-${a.id}">
        <div class="alerta-icon">🏛️</div>
        <div class="alerta-body">
          <div class="alerta-nombre">${a.name}</div>
          <div class="alerta-desc">${a.descripcion}</div>
          <div class="alerta-dia-row">
            <label>Día del mes:</label>
            <input class="alerta-dia-input" type="number" min="1" max="28" value="${a.dia}"
              onchange="actualizarDiaAlerta('sistema','${a.id}',this.value)">
            <span style="font-size:12px;color:var(--muted);">de cada mes</span>
          </div>
        </div>
        <div class="alerta-toggle">
          <input type="checkbox" ${a.activa?'checked':''} onchange="toggleAlerta('sistema','${a.id}',this.checked)" title="Activar/desactivar">
        </div>
      </div>`).join('');

    const customsHtml = as.custom.length ? as.custom.map(a => `
      <div class="alerta-card${a.activa?'':' inactiva'}" id="alerta-card-${a.id}">
        <div class="alerta-icon">${freqIcon[a.frecuencia]||'📌'}</div>
        <div class="alerta-body">
          <div class="alerta-nombre">${a.name} <span class="alerta-freq-badge">${freqLabel[a.frecuencia]||a.frecuencia}</span></div>
          <div class="alerta-desc">${a.descripcion}</div>
          <div class="alerta-dia-row">
            <label>Día del ciclo:</label>
            <input class="alerta-dia-input" type="number" min="1" max="28" value="${a.dia}"
              onchange="actualizarDiaAlerta('custom','${a.id}',this.value)">
            <button onclick="eliminarAlertaCustom('${a.id}')" style="margin-left:auto;background:none;border:none;color:#EF4444;cursor:pointer;font-size:12px;font-weight:600;">✕ Eliminar</button>
          </div>
        </div>
        <div class="alerta-toggle">
          <input type="checkbox" ${a.activa?'checked':''} onchange="toggleAlerta('custom','${a.id}',this.checked)">
        </div>
      </div>`).join('') : '<div style="text-align:center;padding:24px;color:var(--muted);font-size:13px;">Sin alertas personalizadas todavía.</div>';

    return `
      <div class="cfg-panel-header">
        <h2 class="cfg-panel-title">🔔 Alertas</h2>
      </div>
      <div class="cfg-section-title" style="margin-bottom:14px;">Fechas tributarias y laborales</div>
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:16px;line-height:1.6;">
        Estas 3 fechas se repiten cada mes. Puedes ajustar el día según la política de tu empresa — hay negocios que pagan imposiciones y SII el día 3 apenas reciben los fondos.
      </div>
      ${sistemasHtml}

      <div class="cfg-section-title" style="margin-top:28px;margin-bottom:14px;">Alertas personalizadas</div>
      <div style="font-size:12.5px;color:var(--muted);margin-bottom:16px;line-height:1.6;">
        Agrega recordatorios propios de tu negocio: revisión de extintores, auditorías, aseo general, vencimiento de contratos, etc.
      </div>

      <div id="alertaFormWrap" class="alerta-form">
        <div style="font-size:13px;font-weight:700;color:var(--ink);margin-bottom:12px;">Nueva alerta personalizada</div>
        <div class="alerta-form-grid">
          <div class="fg" style="grid-column:1/-1"><label>Nombre de la alerta</label><input id="nAlNombre" placeholder="Ej: Revisión de extintores"></div>
          <div class="fg" style="grid-column:1/-1"><label>Descripción</label><input id="nAlDesc" placeholder="Ej: Inspección semestral obligatoria por normativa"></div>
          <div class="fg"><label>Frecuencia</label>
            <select id="nAlFrec">
              <option value="mensual">📅 Mensual</option>
              <option value="trimestral">📆 Trimestral</option>
              <option value="semestral" selected>🗓️ Semestral</option>
              <option value="anual">📊 Anual</option>
            </select>
          </div>
          <div class="fg"><label>Día del ciclo (1–28)</label><input id="nAlDia" type="number" min="1" max="28" value="15" placeholder="15"></div>
        </div>
        <div class="alerta-form-btns">
          <button class="cfg-btn-cancel" onclick="document.getElementById('alertaFormWrap').classList.remove('open')">Cancelar</button>
          <button class="cfg-btn-save" onclick="guardarNuevaAlerta()">Guardar alerta</button>
        </div>
      </div>

      <div class="alerta-custom-header">
        <span></span>
        <button class="btn-add-alerta" onclick="document.getElementById('alertaFormWrap').classList.toggle('open')">＋ Nueva alerta</button>
      </div>
      <div id="alertasCustomContainer">${customsHtml}</div>
    `;
  }

  window.actualizarDiaAlerta = function(tipo, id, val){
    const arr = CONFIG_EMPRESA.alertas[tipo];
    const a = arr.find(x=>x.id===id);
    if(a) a.dia = parseInt(val)||a.dia;
    showToast('✅ Día actualizado', 'ok');
  };

  window.toggleAlerta = function(tipo, id, activa){
    const arr = CONFIG_EMPRESA.alertas[tipo];
    const a = arr.find(x=>x.id===id);
    if(a){ a.activa = activa; }
    const card = document.getElementById('alerta-card-'+id);
    if(card) card.classList.toggle('inactiva', !activa);
  };

  window.guardarNuevaAlerta = function(){
    const nombre = document.getElementById('nAlNombre').value.trim();
    const desc   = document.getElementById('nAlDesc').value.trim();
    const frec   = document.getElementById('nAlFrec').value;
    const dia    = parseInt(document.getElementById('nAlDia').value)||15;
    if(!nombre){ showToast('Ingresa un nombre para la alerta', 'error'); return; }
    const nueva = { id:'cust_'+Date.now(), nombre, descripcion:desc, frecuencia:frec, dia, activa:true };
    CONFIG_EMPRESA.alertas.custom.push(nueva);
    document.getElementById('alertaFormWrap').classList.remove('open');
    renderCfgPanel('alertas');
    showToast('✅ Alerta creada', 'ok');
  };

  window.eliminarAlertaCustom = function(id){
    CONFIG_EMPRESA.alertas.custom = CONFIG_EMPRESA.alertas.custom.filter(x=>x.id!==id);
    renderCfgPanel('alertas');
    showToast('Alerta eliminada', 'ok');
  };

  window.guardarPPM = function(){
    const pEl = document.getElementById('cfgPpm');
    const cEl = document.getElementById('cfgPrimCat');
    if(pEl) CONFIG_EMPRESA.ppm = parseFloat(pEl.value)||1;
    if(cEl) CONFIG_EMPRESA.provisionPrimeraCat = parseFloat(cEl.value)||25;
    cfgModoEdicion = false;
    renderCfgPanel('ppm');
  };

  // ---- Sección Usuarios ----
  function renderCfgUsuarios(){
    const rolBadge = r => {
      const rd = ROL_PERMISOS[r] || {};
      return `<span style="display:inline-block; padding:2px 9px; border-radius:20px; font-size:11px; font-weight:700; background:${rd.bg||'#F3F4F6'}; color:${rd.color||'#374151'};">${rd.label||r}</span>`;
    };

    const puedeEditar = isGerente() || isAdmin();
    const editBtn = u => puedeEditar
      ? `<td style="white-space:nowrap;">
           <button onclick="abrirEditarUsuario('${u.id}')" style="padding:5px 12px; border:1px solid var(--border); border-radius:7px; background:#fff; font-size:12px; font-weight:600; color:var(--ink); cursor:pointer;">✏️ Editar</button>
           <div style="position:relative;display:inline-block;margin-left:4px;" id="gearWrap-${u.id}">
             <button onclick="toggleGearMenu('${u.id}',event)" style="padding:5px 8px;border:1px solid var(--border);border-radius:7px;background:#fff;font-size:14px;color:#9CA3AF;cursor:pointer;line-height:1;" title="Opciones">⚙️</button>
             <div id="gearMenu-${u.id}" style="display:none;position:absolute;right:0;top:110%;z-index:9999;background:#fff;border:1.5px solid var(--border);border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.13);min-width:180px;padding:6px 0;">
               <div onclick="abrirResetClave('${u.id}')" style="padding:9px 16px;font-size:13px;font-weight:600;color:var(--ink);cursor:pointer;display:flex;align-items:center;gap:8px;" onmouseover="this.style.background='#F3F4F6'" onmouseout="this.style.background='transparent'">
                 🔑 Resetear clave
               </div>
             </div>
           </div>
         </td>`
      : '<td></td>';
    const toggleBtn = u => puedeEditar
      ? `<td><div class="usr-onoff ${u.encendido!==false?'on':'off'}" onclick="toggleUsrEncendido('${u.id}')" title="${u.encendido!==false?'ON — click para apagar':'OFF — click para encender'}"></div></td>`
      : '<td></td>';

    // --- Activos ---
    const activos = USUARIOS_MOCK.filter(u => u.activo);
    const sucursalChip = u => {
      if(!ROLES_CON_SUCURSAL.includes(u.role)) return '';
      const sids = u.sucursales || [];
      if(!sids.length) return '<span style="font-size:10.5px;color:#9CA3AF;">Sin sucursal</span>';
      const nombres = sids.map(sid=>{
        const t = TIENDAS_BODEGAS.find(x=>x.id===sid);
        return t ? t.name.replace('Tienda ','').replace('Bodega ','') : sid;
      });
      return nombres.map(n=>`<span style="display:inline-block;font-size:10px;font-weight:700;padding:1px 7px;border-radius:8px;background:#F0FDF4;color:#15803D;margin-right:3px;">${n}</span>`).join('');
    };

    const rowsActivos = activos.map(u=>{
      const on = u.encendido !== false;
      return `
      <tr class="${on?'':'usr-row-off'}">
        <td>
          <div style="font-weight:700; font-size:13px;">${u.name}</div>
          <div style="font-size:11px; color:var(--muted);">${u.rut||''}</div>
        </td>
        <td style="color:var(--muted); font-size:12px;">${u.email}</td>
        <td>
          ${rolBadge(u.role)}
          <div style="margin-top:4px;">${sucursalChip(u)}</div>
        </td>
        <td>${on
          ? '<span style="color:var(--green); font-weight:700; font-size:12px;">● Activo</span>'
          : '<span style="font-size:12px; color:#9CA3AF; font-weight:600;">⏸ Pausado</span>'}</td>
        ${editBtn(u)}
        ${toggleBtn(u)}
      </tr>`;
    }).join('');

    // --- Desvinculados: ordenados por fecha de desvinculación más reciente ---
    const desvinculados = USUARIOS_MOCK
      .filter(u => !u.activo)
      .sort((a,b)=>{
        const getFechaDesv = u => {
          const desv = [...(u.historial||[])].filter(h=>h.tipo==='desvinculacion').sort((x,y)=>new Date(y.fecha)-new Date(x.fecha));
          return desv.length ? new Date(desv[0].fecha) : new Date(0);
        };
        return getFechaDesv(b) - getFechaDesv(a);
      });

    const rowsDesvinculados = desvinculados.map(u=>{
      const desv = [...(u.historial||[])].filter(h=>h.tipo==='desvinculacion').sort((x,y)=>new Date(y.fecha)-new Date(x.fecha));
      const fechaDesv = desv.length
        ? new Date(desv[0].fecha).toLocaleDateString('es-CL',{day:'2-digit',month:'short',year:'numeric'})
        : '—';
      return `
      <tr style="opacity:.8;">
        <td>
          <div style="font-weight:700; font-size:13px; color:#6B7280;">${u.name}</div>
          <div style="font-size:11px; color:var(--muted);">${u.rut||''}</div>
        </td>
        <td style="color:var(--muted); font-size:12px;">${u.email}</td>
        <td>${rolBadge(u.role)}</td>
        <td>
          <span style="color:#9CA3AF; font-size:12px; display:block;">○ Desvinculado</span>
          <span style="color:#9CA3AF; font-size:10.5px;">${fechaDesv}</span>
        </td>
        ${editBtn(u)}
      </tr>`;
    }).join('');

    const rolesDesc = [
      {r:'gerente',  d:'Todo el acceso + modificar precios de costo + autorizar solicitudes + badges de aprobación'},
      {r:'admin',    d:'Acceso completo excepto precios de costo y gestión de usuarios. Autoriza transferencias y anulaciones'},
      {r:'cajero',   d:'POS completo, cobro y diario de ventas de su sucursal. Puede solicitar anulaciones. Sin acceso a costos ni reportes financieros'},
      {r:'vendedor', d:'Caja, Comercial, Inventario (sin costos), KPI\'s, Egresos. Puede solicitar anulaciones y transferencias'},
      {r:'contador', d:'Inventario (solo lectura sin costos), Egresos (requiere aprobación), KPI\'s, Estado de Resultados, Pre-Balance (puede editar)'},
      {r:'bodeguero',d:'Inventario completo con costos. Puede registrar mermas y solicitar transferencias'},
      {r:'auditor',  d:'Lee y ve absolutamente todo sin excepción, incluyendo costos. No puede editar nada'},
      {r:'trabajador',d:'Acceso solo a su propia ficha en Recursos Humanos. Puede ver su información personal y generar solicitudes (vacaciones, permisos, licencias, HH.EE.)'},
    ];

    // ---- Cards por rol (estilo RRHH) ----
    const ROLES_ORDEN_CFG = ['gerente','admin','cajero','vendedor','bodeguero','trabajador','contador','auditor'];
    const ROLES_COLORS = {gerente:'#1E3A5F',admin:'#2D4A66',cajero:'#0F766E',vendedor:'#0E7490',
      bodeguero:'#15803D',trabajador:'#7C3AED',contador:'#B45309',auditor:'#6B7280'};
    const ROLES_LABELS_MAP = {gerente:'Gerente',admin:'Admin',cajero:'Cajero',vendedor:'Vendedor',
      bodeguero:'Bodeguero',trabajador:'Trabajador',contador:'Contador',auditor:'Auditor'};

    const sucursalChips = u => {
      if(!ROLES_CON_SUCURSAL.includes(u.role)) return '';
      const sids = u.sucursales || [];
      if(!sids.length) return '';
      return sids.map(sid=>{
        const t = TIENDAS_BODEGAS.find(x=>x.id===sid);
        const n = t ? t.name.replace('Tienda ','').replace('Bodega ','') : sid;
        return `<span style="font-size:10px;font-weight:700;padding:1px 7px;border-radius:8px;background:#F0FDF4;color:#15803D;margin-right:3px;">${n}</span>`;
      }).join('');
    };

    const cardsActivos = (() => {
      let html = '';
      ROLES_ORDEN_CFG.forEach(rol => {
        const grupo = activos.filter(u => u.role === rol);
        if(!grupo.length) return;
        const color = ROLES_COLORS[rol] || '#6B7280';
        const label = ROLES_LABELS_MAP[rol] || rol;
        html += `<div style="margin-bottom:20px;">
          <div style="font-size:11px;font-weight:800;color:${color};text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;display:flex;align-items:center;gap:8px;">
            <span style="background:${color}20;color:${color};border-radius:20px;padding:3px 10px;">${label}</span>
            <span style="color:var(--muted);font-weight:400;">${grupo.length} persona${grupo.length>1?'s':''}</span>
          </div>
          <div style="border:1.5px solid var(--border);border-radius:12px;overflow:hidden;">`;
        grupo.forEach((u, idx) => {
          const on = u.encendido !== false;
          const borderTop = idx > 0 ? 'border-top:1px solid #E5E7EB;' : '';
          const cardCursor = puedeEditar ? 'cursor:pointer;' : '';
          const cardBg = on ? '#fff' : '#FFFBEB';
          const cardBgHover = on ? '#F8FAF9' : '#FEF9C3';
          const hoverAttrs = puedeEditar
            ? `onmouseover="this.style.background='${cardBgHover}'" onmouseout="this.style.background='${cardBg}'"`
            : '';
          const clickAttr = puedeEditar ? `onclick="window.abrirEditarUsuario('${u.id}')"` : '';
          html += `<div ${clickAttr} ${hoverAttrs} style="background:${cardBg};padding:13px 16px;${borderTop}${cardCursor}transition:background .12s;">
            <div style="display:flex;align-items:center;gap:12px;">
              <!-- Avatar -->
              <div style="width:40px;height:40px;border-radius:50%;background:${color}20;color:${color};font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;opacity:${on?'1':'.55'};">
                ${u.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
              </div>
              <!-- Info -->
              <div style="flex:1;min-width:0;">
                <div style="font-weight:700;font-size:13.5px;color:var(--ink);opacity:${on?'1':'.75'};">${u.name}</div>
                <div style="font-size:11px;color:var(--muted);">${u.rut||''} · ${u.email}</div>
                ${sucursalChips(u) ? `<div style="margin-top:4px;">${sucursalChips(u)}</div>` : ''}
                ${!on ? `<div style="font-size:11px;color:#B45309;font-weight:600;margin-top:3px;">⏸ Sin acceso al sistema · desactivado temporalmente</div>` : ''}
              </div>
              <!-- Controles: desvincular + gear + toggle + flecha -->
              <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;" onclick="event.stopPropagation()">
                ${on
                  ? '<span style="font-size:11px;font-weight:700;color:#16A34A;">● Activo</span>'
                  : ''}
                ${puedeEditar && !on ? `<button onclick="window.abrirModalFiniquito('${u.id}')" style="padding:5px 12px;background:#B91C1C;color:#fff;border:none;border-radius:7px;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;">🚫 Desvincular</button>` : ''}
                ${puedeEditar ? `
                  <div style="position:relative;display:inline-block;" id="gearWrap-${u.id}">
                    <button onclick="toggleGearMenu('${u.id}',event)" style="padding:5px 8px;border:1px solid var(--border);border-radius:7px;background:#fff;font-size:13px;color:#9CA3AF;cursor:pointer;line-height:1;" title="Opciones">⚙️</button>
                    <div id="gearMenu-${u.id}" style="display:none;position:absolute;right:0;top:110%;z-index:9999;background:#fff;border:1.5px solid var(--border);border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.13);min-width:180px;padding:6px 0;">
                      <div onclick="abrirResetClave('${u.id}')" style="padding:9px 16px;font-size:13px;font-weight:600;color:var(--ink);cursor:pointer;display:flex;align-items:center;gap:8px;" onmouseover="this.style.background='#F3F4F6'" onmouseout="this.style.background='transparent'">🔑 Resetear clave</div>
                    </div>
                  </div>
                  <div class="usr-onoff ${on?'on':'off'}" onclick="toggleUsrEncendido('${u.id}')" title="${on?'Activo — click para desactivar':'Desactivado — pendiente finiquito'}" style="flex-shrink:0;"></div>
                ` : ''}
                ${puedeEditar ? '<div style="color:#D1D5DB;font-size:18px;margin-left:2px;">›</div>' : ''}
              </div>
            </div>
          </div>`;
        });
        html += '</div></div>';
      });
      return html || '<div style="color:var(--muted);font-size:13px;padding:8px 0;">Sin usuarios activos.</div>';
    })();

    // ---- Desvinculados en card style ----
    const cardsDesvinculados = (() => {
      if(!desvinculados.length) return '';
      let html = `<div style="margin-top:4px;">
        <div style="font-size:11px;font-weight:800;color:#6B7280;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;display:flex;align-items:center;gap:8px;">
          <span style="background:#F3F4F6;color:#6B7280;border-radius:20px;padding:3px 10px;">Desvinculados</span>
          <span style="color:var(--muted);font-weight:400;">${desvinculados.length} persona${desvinculados.length!==1?'s':''} · más reciente primero</span>
        </div>
        <div style="border:1.5px dashed #D1D5DB;border-radius:12px;overflow:hidden;">`;
      desvinculados.forEach((u, idx) => {
        const borderTop = idx > 0 ? 'border-top:1px solid #E5E7EB;' : '';
        const desv = [...(u.historial||[])].filter(h=>h.tipo==='desvinculacion').sort((x,y)=>new Date(y.fecha)-new Date(x.fecha));
        const fechaDesv = desv.length ? new Date(desv[0].fecha).toLocaleDateString('es-CL',{day:'2-digit',month:'short',year:'numeric'}) : '—';
        const color = ROLES_COLORS[u.role] || '#9CA3AF';
        // Desvinculados: visibles para gerente/admin/auditor (en modo solo-lectura, gerente puede reintegrar)
        const puedeVerDesv = ['gerente','admin','auditor'].includes(CONFIG_EMPRESA.usuarioActual.role);
        const clickAttr = puedeVerDesv ? `onclick="window.abrirEditarUsuario('${u.id}')" style="cursor:pointer;"` : '';
        const hoverAttrs = puedeVerDesv ? `onmouseover="this.style.background='#F5F5F5'" onmouseout="this.style.background='#FAFAFA'"` : '';
        html += `<div ${clickAttr} ${hoverAttrs} style="background:#FAFAFA;padding:12px 16px;${borderTop}opacity:.8;transition:background .12s;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:38px;height:38px;border-radius:50%;background:#F3F4F6;color:#9CA3AF;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              ${u.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:700;font-size:13px;color:#6B7280;">${u.name}</div>
              <div style="font-size:11px;color:var(--muted);">${u.rut||''} · ${u.email}</div>
            </div>
            <div style="text-align:right;flex-shrink:0;">
              ${rolBadge(u.role)}
              <div style="font-size:10.5px;color:#9CA3AF;margin-top:4px;">○ Desvinculado ${fechaDesv}</div>
            </div>
            ${puedeVerDesv ? '<div style="color:#D1D5DB;font-size:18px;margin-left:4px;">›</div>' : ''}
          </div>
        </div>`;
      });
      html += '</div></div>';
      return html;
    })();

    return `
      <div class="cfg-panel-header">
        <div>
          <h2 class="cfg-panel-title">Usuarios Registrados</h2>
          <div class="cfg-panel-sub">Acceso, roles y permisos del equipo</div>
        </div>
        ${(isGerente() || isAdmin()) ? `<button class="cfg-edit-btn" onclick="abrirNuevoUsuario()">+ Nuevo Usuario</button>` : ''}
      </div>

      <!-- Alertas cumpleaños -->
      ${(()=>{
        const alerts = renderCumpleanosAlert();
        if(!alerts) return '';
        return `<div style="padding:0 0 4px;">${alerts}</div>`;
      })()}

      ${renderPoliticasRRHH()}

      <!-- Roles del sistema — justo después de Asignaciones -->
      <div class="cfg-section" style="background:#FAFAFB; margin-top:4px;">
        <div class="cfg-section-title">Roles del sistema</div>
        ${rolesDesc.map(({r,d})=>`
          <div style="display:flex; gap:12px; align-items:flex-start; margin-bottom:12px;">
            ${rolBadge(r)}
            <span style="font-size:12px; color:var(--muted); line-height:1.5;">${d}</span>
          </div>`).join('')}
      </div>

      <!-- Usuarios activos — formato tarjeta por rol -->
      <div class="cfg-section">
        <div class="cfg-section-title" style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
          <span style="width:8px;height:8px;background:var(--green);border-radius:50%;display:inline-block;"></span>
          Activos
          <span style="font-size:11px;font-weight:400;color:var(--muted);">${activos.length} usuario${activos.length!==1?'s':''}</span>
        </div>
        ${cardsActivos}
      </div>

      <!-- Desvinculados — formato tarjeta -->
      ${desvinculados.length ? `
      <div class="cfg-section" style="background:#FAFAFA;border-top:2px dashed #E5E7EB;margin-top:4px;">
        <div class="cfg-section-title" style="display:flex;align-items:center;gap:8px;color:#6B7280;margin-bottom:16px;">
          <span style="width:8px;height:8px;background:#9CA3AF;border-radius:50%;display:inline-block;"></span>
          Desvinculados
        </div>
        ${cardsDesvinculados}
      </div>` : ''}
    `;
  }

  // ===================== MODAL EDITAR USUARIO =====================
  let usrEditandoId = null;

  window.switchUsrTab = function(tab){
    document.querySelectorAll('#modalEditarUsuario .usr-tab').forEach((t,i)=>{
      const tabs = ['datos','contrato','acceso','permisos','descuentos','historial','rrhh'];
      t.classList.toggle('active', tabs[i]===tab);
    });
    document.querySelectorAll('#modalEditarUsuario .usr-tab-panel').forEach(p=>p.classList.remove('active'));
    document.getElementById('usrTab-'+tab).classList.add('active');
    if(tab==='historial') renderUsrHistorial();
    if(tab==='contrato') { setTimeout(actualizarSueldoLiquido, 30); }
  };

  window.abrirEditarUsuario = function(id){
    const u = USUARIOS_MOCK.find(x=>x.id===id);
    if(!u) return;
    usrEditandoId = id;
    document.getElementById('usrModalTitle').textContent = '👤 ' + u.name;

    // Tab Personal
    document.getElementById('usrNombre').value           = u.name || '';
    document.getElementById('usrRut').value              = u.rut || '';
    document.getElementById('usrDomicilio').value        = u.domicilio || '';
    document.getElementById('usrEmail').value            = u.email || '';
    document.getElementById('usrTelefono').value         = u.telefono || '';
    document.getElementById('usrFechaNacimiento').value  = u.fechaNacimiento || '';
    // Tab Contrato
    document.getElementById('usrFechaInicio').value      = u.fechaInicio || '';
    document.getElementById('usrTipoContrato').value     = u.tipoContrato || 'remuneracion';
    document.getElementById('usrHorasSemanales').value   = u.horasSemanales || 42;
    document.getElementById('usrJornada') && (document.getElementById('usrJornada').value = u.jornada || 'completa');
    if(document.getElementById('usrDuracionContrato')) document.getElementById('usrDuracionContrato').value = u.duracionContrato || 'indefinido';
    if(document.getElementById('usrPlazoMeses')) document.getElementById('usrPlazoMeses').value = u.plazoMeses || '12';
    if(document.getElementById('usrPrevision')) document.getElementById('usrPrevision').value = u.prevision || 'fonasa';
    if(document.getElementById('usrIsapre')) document.getElementById('usrIsapre').value = u.isapre || 'consalud';
    if(document.getElementById('usrAFP')) document.getElementById('usrAFP').value = u.afp || 'habitat';
    var mutualEl = document.getElementById('usrMutual');
    if(mutualEl) mutualEl.value = u.mutual || 'achs';
    var gratEl = document.getElementById('usrGratificacion');
    if(gratEl) gratEl.value = u.gratificacion || 'art50';
    document.getElementById('usrSueldoBase').value       = u.sueldoBase || '';
    setTimeout(function(){ toggleCamposContrato(); toggleIsapre(); toggleMutual(); actualizarSueldoLiquido(); }, 50);
    // Ocultar tab Descuentos para roles que no aplican descuentos
    const _rolesConDesc = ['gerente','admin','cajero','vendedor'];
    document.querySelectorAll('#modalEditarUsuario .usr-tab').forEach(t=>{
      if(t.textContent.includes('Descuentos'))
        t.style.display = _rolesConDesc.includes(u.role||'') ? '' : 'none';
    });
    // Resetear a tab Personal al abrir
    switchUsrTab('datos');
    // Calcular vacaciones
    const _inicio = u.fechaInicio ? new Date(u.fechaInicio) : null;
    if(_inicio){
      const _anios = (Date.now() - _inicio) / (365.25*24*3600*1000);
      const _acum  = Math.floor(_anios * 15);
      const _tom   = u.vacacionesTomadas || 0;
      const _disp  = Math.max(0, _acum - _tom);
      document.getElementById('usrVacAcum').textContent    = _acum;
      document.getElementById('usrVacTomados').textContent = _tom;
      document.getElementById('usrVacDisp').textContent    = _disp;
    }
    // Solicitudes RRHH
    const solic = u.solicitudesRRHH || [];
    const solDiv = document.getElementById('usrSolicitudesRRHH');
    if(solic.length){
      const tipos = {vacaciones:'🌴',permiso:'🕐',luto:'🖤',horasExtra:'⏱️'};
      const estados = {pendiente:'🟡 Pendiente',aprobado:'🟢 Aprobado',rechazado:'🔴 Rechazado'};
      solDiv.innerHTML = '<table style="width:100%;border-collapse:collapse;font-size:12px;">'
        +'<thead><tr style="border-bottom:1px solid var(--border);">'
        +'<th style="text-align:left;padding:5px 8px;font-weight:700;color:var(--muted);font-size:10.5px;">TIPO</th>'
        +'<th style="text-align:left;padding:5px 8px;font-weight:700;color:var(--muted);font-size:10.5px;">DETALLE</th>'
        +'<th style="text-align:left;padding:5px 8px;font-weight:700;color:var(--muted);font-size:10.5px;">FECHA</th>'
        +'<th style="text-align:left;padding:5px 8px;font-weight:700;color:var(--muted);font-size:10.5px;">ESTADO</th>'
        +'</tr></thead><tbody>'
        +solic.map(s=>'<tr style="border-bottom:1px solid #F3F4F6;">'
          +'<td style="padding:6px 8px;">'+(tipos[s.tipo]||'📄')+' '+s.tipo+'</td>'
          +'<td style="padding:6px 8px;">'+s.detalle+'</td>'
          +'<td style="padding:6px 8px;font-family:var(--mono);font-size:11px;">'+s.fecha+'</td>'
          +'<td style="padding:6px 8px;">'+(estados[s.estado]||s.estado)+'</td>'
        +'</tr>').join('')
        +'</tbody></table>';
    } else {
      solDiv.innerHTML = '<div style="color:var(--muted);font-size:12px;">Sin solicitudes registradas.</div>';
    }

    // Conceptos del mes
    if(typeof renderConceptosMes === 'function') renderConceptosMes(u);
    // also store userId for guardar
    window._editingUserId = u.id;
    // reset form visibility
    _formConceptoVisible = false;
    var fcw = document.getElementById('formConceptoWrap');
    if(fcw) fcw.style.display = 'none';

    // ---- Modo solo-lectura para desvinculados ----
    const esDesvinculado = !u.activo;
    const esGerente = CONFIG_EMPRESA.usuarioActual.role === 'gerente';
    const puedeEditar_modal = !esDesvinculado; // desvinculados son solo-lectura para todos

    // Banner de estado en el header
    const drawerHeader = document.getElementById('usrModalTitle');
    drawerHeader.textContent = (esDesvinculado ? '🚫 ' : '👤 ') + u.name;

    // Banner de solo-lectura visible en tab datos
    let bannerEl = document.getElementById('usrDesvinculadoBanner');
    if(!bannerEl){
      bannerEl = document.createElement('div');
      bannerEl.id = 'usrDesvinculadoBanner';
      // Insertar antes del primer tab-panel
      const firstPanel = document.getElementById('usrTab-datos');
      if(firstPanel && firstPanel.parentNode) firstPanel.parentNode.insertBefore(bannerEl, firstPanel);
    }
    if(esDesvinculado){
      const finiq = u.finiquito || {};
      const fechaDesv = u.historial ? [...u.historial].filter(h=>h.tipo==='desvinculacion').sort((a,b)=>new Date(b.fecha)-new Date(a.fecha))[0] : null;
      bannerEl.style.display = 'block';
      bannerEl.innerHTML = `<div style="background:#FEF2F2;border:1.5px solid #FECACA;border-radius:10px;padding:14px 16px;margin-bottom:16px;">
        <div style="font-size:13px;font-weight:800;color:#B91C1C;margin-bottom:4px;">🚫 Trabajador desvinculado — ficha en solo lectura</div>
        <div style="font-size:12px;color:#7F1D1D;line-height:1.5;">
          ${fechaDesv ? 'Desvinculado el '+new Date(fechaDesv.fecha).toLocaleDateString('es-CL',{day:'2-digit',month:'long',year:'numeric'})+'.' : ''}
          ${finiq.monto>0 ? ' Finiquito registrado: <strong>$'+finiq.monto.toLocaleString('es-CL')+'</strong>.' : ''}
        </div>
        ${esGerente ? `<button onclick="window.iniciarReintegracion('${u.id}')" style="margin-top:10px;padding:7px 16px;background:#1E3A5F;color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">↩ Reintegrar al equipo</button>` : '<div style="font-size:11px;color:#9CA3AF;margin-top:8px;">Solo el Gerente puede reintegrar a este trabajador.</div>'}
      </div>`;
    } else {
      bannerEl.style.display = 'none';
    }

    // Deshabilitar todos los inputs/selects/textareas del drawer si es desvinculado
    setTimeout(function(){
      document.querySelectorAll('#modalEditarUsuario input, #modalEditarUsuario select, #modalEditarUsuario textarea').forEach(function(el){
        el.disabled = esDesvinculado;
      });
      // Footer: ocultar Guardar si es desvinculado
      const footer = document.querySelector('.usr-drawer-footer');
      if(footer){
        footer.style.display = esDesvinculado ? 'none' : '';
      }
    }, 60);

    // Botón desvincular (Tab Historial)
    const dvBtn = document.getElementById('usrDesvincularBtn');
    if(dvBtn){
      if(esDesvinculado){
        dvBtn.style.display = 'none'; // ocultar — ya está desvinculado
      } else {
        dvBtn.style.display = '';
        dvBtn.textContent = '🚫 Registrar desvinculación';
        dvBtn.style.background='#FEF2F2'; dvBtn.style.borderColor='#FECACA'; dvBtn.style.color='#B91C1C';
      }
    }

    // Tab 2: Rol, sucursales y módulos
    usrRenderRolGrid(u.role);
    usrRenderModulosGrid(u.role, u.modulosExtra || []);
    usrRenderSucursalGrid(u.role, u.sucursales || []);

    // Tab 3: Permisos
    const pp = u.permisos || {};
    ['aplicarDescuento','solicitarAnulacion','crearCotizacion','registrarMerma','ingresarEgreso','exportarInformes','borrarRegistros'].forEach(p=>{
      const el = document.getElementById('perm-'+p);
      if(el) el.checked = !!pp[p];
    });

    // Tab 4: Descuentos
    document.getElementById('usrDescSlider').value = u.descuentoMaxPct || 0;
    document.getElementById('usrDescMonto').value  = u.descuentoMaxMonto || 0;
    usrDescUpdate();

    switchUsrTab('datos');
    openModal('modalEditarUsuario');
  };

  function usrRenderRolGrid(rolActual){
    const grid = document.getElementById('usrRolGrid');
    grid.innerHTML = Object.entries(ROL_PERMISOS).map(([key, rd])=>`
      <div class="usr-rol-card ${rolActual===key?'selected':''}" onclick="usrSeleccionarRol('${key}')">
        <div class="rol-label" style="color:${rd.color};">${rd.label}</div>
        <div class="rol-desc">${usrRolShortDesc(key)}</div>
      </div>`).join('');
  }

  function usrRolShortDesc(r){
    const map = {
      gerente:  'Acceso total + precios de costo + badges',
      admin:    'Acceso amplio sin precios de costo',
      cajero:   'POS, cobro, diario de ventas · asignado a sucursal',
      vendedor: 'Caja, Comercial, Inventario (sin costos)',
      contador: 'Reportes y egresos (sin costos)',
      bodeguero:'Inventario completo con costos',
      auditor:    'Lee todo, no edita nada',
      trabajador: 'Solo su ficha RRHH · puede generar solicitudes',
    };
    return map[r] || '';
  }

  window.usrSeleccionarRol = function(rol){
    document.querySelectorAll('#usrRolGrid .usr-rol-card').forEach(c=>c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    usrRenderModulosGrid(rol, []);
    usrRenderSucursalGrid(rol, []);
  };

  function usrRenderSucursalGrid(rol, asignadas){
    const sec  = document.getElementById('usrSucursalSec');
    const grid = document.getElementById('usrSucursalGrid');
    if(!sec || !grid) return;
    const necesita = ROLES_CON_SUCURSAL.includes(rol);
    sec.style.display = necesita ? 'block' : 'none';
    if(!necesita) return;
    grid.innerHTML = TIENDAS_BODEGAS.map(t=>{
      const checked = asignadas.includes(t.id) ? 'checked' : '';
      return `<label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;padding:6px 10px;border:1.5px solid var(--border);border-radius:9px;background:#fff;font-weight:500;color:var(--ink);">
        <input type="checkbox" name="usrSucursal" value="${t.id}" ${checked} style="accent-color:var(--violet);width:14px;height:14px;">
        <span style="font-size:16px;">${t.tipo==='tienda'?'🏪':'🏭'}</span>
        <span>${t.name}</span>
        <span style="font-size:10.5px;color:var(--muted);margin-left:2px;">${t.tipo==='tienda'?'Tienda':'Bodega'}</span>
      </label>`;
    }).join('');
  }

  function usrRenderModulosGrid(rol, extras){
    const grid  = document.getElementById('usrModulosGrid');
    const baseModulos = ROL_PERMISOS[rol]?.modulos || [];
    grid.innerHTML = Object.keys(MODULOS_LABELS).map(m=>{
      const esBase  = baseModulos.includes(m);
      const esExtra = extras.includes(m);
      const clase   = esBase ? 'base' : esExtra ? 'on' : 'off';
      const tag     = esBase ? '<span class="usr-modulo-label base">Rol base</span>' : esExtra ? '<span class="usr-modulo-label extra">Extra</span>' : '';
      return `<div class="usr-modulo-item ${clase}" id="usrMod-${m}" ${esBase?'':'onclick="usrToggleModulo(\''+m+'\')"'}>
        <span>${MODULOS_LABELS[m]}</span>${tag}
      </div>`;
    }).join('');
  }

  window.usrToggleModulo = function(m){
    const el = document.getElementById('usrMod-'+m);
    if(!el || el.classList.contains('base')) return;
    el.classList.toggle('on');
    el.classList.toggle('off');
    if(el.classList.contains('on')) el.innerHTML += '<span class="usr-modulo-label extra">Extra</span>';
    else el.querySelector('.usr-modulo-label')?.remove();
  };

  window.usrDescUpdate = function(){
    const pct = parseInt(document.getElementById('usrDescSlider').value)||0;
    const ticketProm = 36538;
    document.getElementById('usrDescPctDisplay').innerHTML = `${pct} <span>%</span>`;
    document.getElementById('usrDescEquiv').innerHTML = `Equivale a <b>${fmtPeso(ticketProm * pct / 100)}</b> sobre el ticket promedio de la tienda (${fmtPeso(ticketProm)})`;
  };

  window.usrDescMontoUpdate = function(){};

  window.guardarUsuario = function(){
    const u = USUARIOS_MOCK.find(x=>x.id===usrEditandoId);
    if(!u) return;
    u.name        = document.getElementById('usrNombre').value.trim() || u.name;
    u.rut           = document.getElementById('usrRut').value.trim();
    u.domicilio     = document.getElementById('usrDomicilio').value.trim();
    u.email         = document.getElementById('usrEmail').value.trim();
    u.telefono      = document.getElementById('usrTelefono').value.trim();
    u.fechaInicio      = document.getElementById('usrFechaInicio').value;
    u.fechaNacimiento  = document.getElementById('usrFechaNacimiento').value;
    u.tipoContrato     = document.getElementById('usrTipoContrato').value;
    u.jornada          = document.getElementById('usrJornada')?.value || 'completa';
    u.duracionContrato = document.getElementById('usrDuracionContrato')?.value || 'indefinido';
    u.plazoMeses       = parseInt(document.getElementById('usrPlazoMeses')?.value) || 12;
    u.prevision        = document.getElementById('usrPrevision')?.value || 'fonasa';
    u.isapre           = document.getElementById('usrIsapre')?.value || null;
    u.afp              = document.getElementById('usrAFP')?.value || 'habitat';
    u.mutual           = document.getElementById('usrMutual')?.value || 'achs';
    u.gratificacion    = document.getElementById('usrGratificacion')?.value || 'art50';
    u.horasSemanales   = parseInt(document.getElementById('usrHorasSemanales').value)||42;
    u.sueldoBase       = parseInt(document.getElementById('usrSueldoBase').value)||0;
    // Rol (desde la card seleccionada en el grid de edición)
    const selCard = document.querySelector('#usrRolGrid .usr-rol-card.selected');
    if(selCard) u.role = Object.keys(ROL_PERMISOS)[Array.from(document.querySelectorAll('#usrRolGrid .usr-rol-card')).indexOf(selCard)];
    // Sucursales asignadas
    if(ROLES_CON_SUCURSAL.includes(u.role)){
      const checks = document.querySelectorAll('input[name="usrSucursal"]:checked');
      u.sucursales = Array.from(checks).map(c=>c.value);
      u.sucursalPrincipal = u.sucursales[0] || null;
    } else {
      u.sucursales = []; u.sucursalPrincipal = null;
    }
    // Módulos extra
    u.modulosExtra = Array.from(document.querySelectorAll('#usrModulosGrid .usr-modulo-item.on')).map(el=>el.id.replace('usrMod-',''));
    // Permisos
    ['aplicarDescuento','solicitarAnulacion','crearCotizacion','registrarMerma','ingresarEgreso','exportarInformes','borrarRegistros'].forEach(p=>{
      const el = document.getElementById('perm-'+p);
      if(el) u.permisos[p] = el.checked;
    });
    // Descuento
    u.descuentoMaxPct   = parseInt(document.getElementById('usrDescSlider').value)||0;
    u.descuentoMaxMonto = parseFloat(document.getElementById('usrDescMonto').value)||0;

    u.historial.push({fecha: new Date().toISOString(), tipo:'actualizacion', evento:'Actualización de datos personales', por: CONFIG_EMPRESA.usuarioActual.name});
    closeModal('modalEditarUsuario');
    // Re-render the correct view depending on where modal was opened from
    var currentView = document.querySelector('.view.active')?.id || '';
    if(currentView === 'view-rrhh') {
      if(typeof renderRRHH === 'function') renderRRHH();
    } else {
      renderCfgPanel(cfgSeccionActiva);
    }
  };

  // ---- Reintegración (solo Gerente) ----
  window.iniciarReintegracion = function(id){
    const u = USUARIOS_MOCK.find(x=>x.id===id);
    if(!u) return;
    if(CONFIG_EMPRESA.usuarioActual.role !== 'gerente'){ showToast('Solo el Gerente puede reintegrar trabajadores','error'); return; }

    // Modal simple de razón
    const razon = prompt('Razón de reintegración (obligatoria):\n\nEj: Reintegración por mandato judicial · Necesidad operacional · Acuerdo voluntario', '');
    if(razon === null) return; // canceló
    if(!razon.trim()){ showToast('Debes ingresar una razón de reintegración','error'); return; }

    u.activo    = true;
    u.encendido = true;

    u.historial.push({
      fecha: new Date().toISOString(),
      tipo:  'reintegracion',
      evento: 'Reintegración al equipo',
      detalle: razon.trim() + ' · Reintegrado por: '+CONFIG_EMPRESA.usuarioActual.name+'. Este registro es permanente.',
      por: CONFIG_EMPRESA.usuarioActual.name
    });

    closeModal('modalEditarUsuario');
    showToast(u.name+' reintegrado al equipo. Registro permanente en hoja de vida.', 'ok');
    var cv = (document.querySelector('.view.active')||{}).id||'';
    if(cv==='view-rrhh' && typeof renderRRHH==='function') setTimeout(renderRRHH,30);
    else renderCfgPanel(cfgSeccionActiva);
  };

  // ---- Botón "Registrar desvinculación" en Tab Historial del drawer ----
  window.desvincularUsuario = function(){
    const u = USUARIOS_MOCK.find(x=>x.id===usrEditandoId);
    if(!u) return;
    if(!u.activo){
      // Reactivar
      u.activo = true;
      u.encendido = true;
      u.historial.push({fecha:new Date().toISOString(), tipo:'actualizacion', evento:'Usuario reactivado', por:CONFIG_EMPRESA.usuarioActual.name});
      closeModal('modalEditarUsuario');
      renderCfgPanel(cfgSeccionActiva);
    } else {
      // Abrir modal finiquito
      abrirModalFiniquito(u.id);
    }
  };

  // ---- Toggle encendido desde las tarjetas (sin abrir drawer) ----
  window.toggleUsrEncendido = function(id){
    const u = USUARIOS_MOCK.find(x=>x.id===id);
    if(!u || !u.activo) return;
    u.encendido = !(u.encendido !== false);
    // Si se apaga, mostrar badge "Desactivado - pendiente finiquito"
    // Refrescar la vista actual
    var cv = (document.querySelector('.view.active')||{}).id||'';
    if(cv==='view-rrhh' && typeof renderRRHH==='function') renderRRHH();
    else renderCfgPanel(cfgSeccionActiva);
    showToast(u.encendido ? u.name+' reactivado — acceso restaurado' : u.name+' desactivado — sin acceso al sistema', u.encendido?'ok':'warn');
  };

  // ---- Abrir modal finiquito ----
  var finiquitoUsrId = null;
  window.abrirModalFiniquito = function(id){
    const u = USUARIOS_MOCK.find(x=>x.id===id);
    if(!u) return;
    finiquitoUsrId = id;

    // Poblar info trabajador
    const initials = u.name.split(' ').map(n=>n[0]).join('').substring(0,2);
    const rd = ROL_PERMISOS[u.role]||{};
    document.getElementById('finiquitoAvatar').textContent = initials;
    document.getElementById('finiquitoAvatar').style.background = (rd.bg||'#F3F4F6');
    document.getElementById('finiquitoAvatar').style.color = (rd.color||'#374151');
    document.getElementById('finiquitoNombre').textContent = u.name;
    document.getElementById('finiquitoMeta').textContent = (rd.label||u.role)+' · '+u.email;

    // Prellenar fecha hoy
    document.getElementById('finiquitoFecha').value = new Date().toISOString().split('T')[0];
    document.getElementById('finiquitoDetalle').value = '';

    // Causal por defecto según tipo contrato
    const causalEl = document.getElementById('finiquitoCausal');
    if(u.duracionContrato==='plazo_fijo') causalEl.value='termino_plazo';
    else causalEl.value='necesidades_empresa';

    recalcFiniquito();
    openModal('modalFiniquito');
  };

  // ---- Recalcular indemnización Art.163 CT ----
  window.recalcFiniquito = function(){
    const u = USUARIOS_MOCK.find(x=>x.id===finiquitoUsrId);
    if(!u) return;

    const fechaFirma  = document.getElementById('finiquitoFecha').value;
    const causal      = document.getElementById('finiquitoCausal').value;
    const fechaInicio = u.fechaInicio || '';

    // Años de servicio
    let anios = 0;
    if(fechaInicio && fechaFirma){
      const inicio = new Date(fechaInicio);
      const firma  = new Date(fechaFirma);
      const diffMs = firma - inicio;
      const diffDias = diffMs / (1000*60*60*24);
      anios = diffDias / 365.25;
    }

    // Art.163: 1 mes por año y fracción >6m, tope 11 años
    // Causales sin derecho a indemnización: renuncia, falta grave, caso fortuito, mutuo acuerdo sin pacto
    const causalConDerecho = ['necesidades_empresa','termino_plazo'].includes(causal);

    const aniosEntero = Math.floor(anios);
    const fraccion    = anios - aniosEntero;
    const aniosComp   = aniosEntero + (fraccion > 0.5 ? 1 : 0); // fracción >6m cuenta
    const aniosTope   = Math.min(aniosComp, 11);

    // Base: bruto imponible (sueldo base sin colación/movilización)
    // Tope base: 90 UF ≈ $3.200.000 (valor UF 2026 ≈ $35.500)
    const UF_2026 = 35500;
    const TOPE_BASE = 90 * UF_2026; // ~$3.195.000
    const baseCalculo = Math.min(u.sueldoBase || 0, TOPE_BASE);

    const montoSugerido = causalConDerecho ? Math.round(baseCalculo * aniosTope) : 0;

    // Actualizar UI cálculo
    document.getElementById('fcInicio').textContent  = fechaInicio ? new Date(fechaInicio).toLocaleDateString('es-CL',{day:'2-digit',month:'short',year:'numeric'}) : '—';
    document.getElementById('fcAnios').textContent   = anios>0 ? anios.toFixed(1)+' años' : '—';
    document.getElementById('fcAniosTope').textContent = causalConDerecho ? aniosTope+' año'+(aniosTope!==1?'s':'')+' (tope 11)' : 'N/A — causal sin indemnización';
    document.getElementById('fcBase').textContent    = causalConDerecho ? '$'+baseCalculo.toLocaleString('es-CL')+(u.sueldoBase>TOPE_BASE?' (tope 90 UF)':'') : '—';
    document.getElementById('fcMonto').textContent   = '$'+montoSugerido.toLocaleString('es-CL');

    // Nota tributaria
    const TOPE_EXENTO = 990 * UF_2026; // 990 UF exento de impuesto 2ª categoría
    document.getElementById('fcTributario').textContent = causalConDerecho && montoSugerido>0
      ? 'Exento impuesto 2ª categoría hasta $'+TOPE_EXENTO.toLocaleString('es-CL')+' (990 UF). Base: bruto imponible, excluye colación y movilización.'
      : causalConDerecho ? '' : '⚠️ Esta causal no genera derecho a indemnización por años de servicio (Art.163 CT).';

    // Pre-poblar monto en el input si aún está en 0
    const montoInput = document.getElementById('finiquitoMonto');
    if(!montoInput.value || montoInput.value==='0') montoInput.value = montoSugerido;
  };

  // ---- Confirmar desvinculación ----
  window.confirmarFiniquito = function(){
    const u = USUARIOS_MOCK.find(x=>x.id===finiquitoUsrId);
    if(!u) return;

    const causal  = document.getElementById('finiquitoCausal').value;
    const fecha   = document.getElementById('finiquitoFecha').value;
    const monto   = parseInt(document.getElementById('finiquitoMonto').value)||0;
    const detalle = document.getElementById('finiquitoDetalle').value.trim();

    const causalesLabel = {
      necesidades_empresa:'Art. 161 — Necesidades de la empresa',
      mutuo_acuerdo:'Art. 159 N°1 — Mutuo acuerdo',
      renuncia:'Art. 159 N°2 — Renuncia voluntaria',
      termino_plazo:'Art. 159 N°4 — Término contrato a plazo fijo',
      falta_grave:'Art. 160 — Falta grave',
      caso_fortuito:'Art. 159 N°6 — Caso fortuito'
    };

    if(!fecha){ showToast('Ingresa la fecha de firma del finiquito','error'); return; }

    // 1. Marcar usuario desvinculado
    u.activo    = false;
    u.encendido = false;
    u.finiquito = { causal, fecha, monto, detalle, registradoPor: CONFIG_EMPRESA.usuarioActual.name };

    // 2. Entrada en historial laboral
    const detalleHistorial = causalesLabel[causal]
      + (monto>0 ? ' · Finiquito pagado: $'+monto.toLocaleString('es-CL') : '')
      + (detalle ? ' · '+detalle : '');
    u.historial.push({
      fecha: new Date(fecha).toISOString(),
      tipo: 'desvinculacion',
      evento: 'Desvinculación — '+causalesLabel[causal],
      detalle: detalleHistorial,
      montoFiniquito: monto,
      por: CONFIG_EMPRESA.usuarioActual.name
    });

    // 3. Registrar en Egresos
    if(typeof EGRESOS_MOCK !== 'undefined' && monto > 0){
      EGRESOS_MOCK.unshift({
        id: 'E-FIN-'+u.id+'-'+fecha.replace(/-/g,''),
        fecha: fecha,
        categoria: 'Remuneraciones',
        descripcion: 'Finiquito — '+u.name,
        monto: monto,
        estado: 'aprobado',
        tipo: 'finiquito',
        detalle: causalesLabel[causal],
        creadoPor: CONFIG_EMPRESA.usuarioActual.name
      });
    }

    closeModal('modalFiniquito');
    closeModal('modalEditarUsuario');
    showToast('Desvinculación de '+u.name+' registrada'+( monto>0 ? ' · $'+monto.toLocaleString('es-CL')+' añadido a Egresos':'' ), 'ok');

    // Refrescar vista
    var cv = (document.querySelector('.view.active')||{}).id||'';
    if(cv==='view-rrhh' && typeof renderRRHH==='function') setTimeout(renderRRHH,30);
    else renderCfgPanel(cfgSeccionActiva);
  };

  // ===================== HISTORIAL LABORAL =====================
  let hlTipoSeleccionado = null;

  const HL_TIPO_CONFIG = {
    inicio:       {label:'Inicio',       icon:'🟢', clase:'inicio'},
    felicitacion: {label:'Felicitación', icon:'⭐', clase:'felicitacion'},
    actualizacion:{label:'Actualización',icon:'✏️', clase:'actualizacion'},
    falta:        {label:'Falta',        icon:'⚠️', clase:'falta'},
    reclamo:      {label:'Reclamo',      icon:'🚨', clase:'reclamo'},
    desvinculacion:{label:'Desvinculación',icon:'🚫',clase:'desvinculacion'},
  };

  window.hlSelTipo = function(btn){
    document.querySelectorAll('.hl-tipo-btn').forEach(b=>b.classList.remove('sel'));
    btn.classList.add('sel');
    hlTipoSeleccionado = btn.dataset.tipo;
  };

  window.renderUsrHistorial = function(){
    const u = USUARIOS_MOCK.find(x=>x.id===usrEditandoId);
    if(!u) return;
    const el = document.getElementById('usrHistorialTimeline');
    if(!el) return;

    if(!u.historial || !u.historial.length){
      el.innerHTML = '<div style="color:var(--muted); font-size:13px; text-align:center; padding:30px 0;">Sin eventos registrados</div>';
      return;
    }

    // Ordenar más reciente primero
    const sorted = [...u.historial].sort((a,b)=>new Date(b.fecha)-new Date(a.fecha));

    el.innerHTML = `
      <div style="font-size:12px; color:var(--muted); margin-bottom:14px; font-weight:600; text-transform:uppercase; letter-spacing:.04em;">${sorted.length} evento${sorted.length!==1?'s':''} registrado${sorted.length!==1?'s':''}</div>
      <div class="hl-timeline">
        ${sorted.map(h=>{
          const tc = HL_TIPO_CONFIG[h.tipo] || {label:h.tipo||'Evento', icon:'📌', clase:'actualizacion'};
          const f = new Date(h.fecha);
          const fecha = f.toLocaleDateString('es-CL',{day:'2-digit',month:'long',year:'numeric'});
          const hora  = f.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});
          return `
            <div class="hl-item">
              <div class="hl-dot ${tc.clase}"></div>
              <div class="hl-card ${tc.clase}">
                <div class="hl-evento">
                  <span class="hl-tipo-badge ${tc.clase}">${tc.label}</span>
                  ${h.evento}
                </div>
                ${h.detalle ? `<div class="hl-detalle">${h.detalle}</div>` : ''}
                <div class="hl-meta">${tc.icon} ${fecha} a las ${hora}${h.por ? ` · registrado por <b>${h.por}</b>` : ''}</div>
              </div>
            </div>`;
        }).join('')}
      </div>`;
  };

  window.hlAgregarEntrada = function(){
    const u = USUARIOS_MOCK.find(x=>x.id===usrEditandoId);
    if(!u) return;
    if(!hlTipoSeleccionado){ alert('Selecciona el tipo de evento primero.'); return; }
    const evento = document.getElementById('hlEvento').value.trim();
    if(!evento){ alert('Escribe el título del evento.'); return; }
    const detalle = document.getElementById('hlDetalle').value.trim();

    u.historial.push({
      fecha: new Date().toISOString(),
      tipo: hlTipoSeleccionado,
      evento,
      detalle: detalle || undefined,
      por: CONFIG_EMPRESA.usuarioActual.name
    });

    // Si es desvinculación, marcar usuario como inactivo
    if(hlTipoSeleccionado === 'desvinculacion') u.activo = false;

    // Limpiar form
    document.getElementById('hlEvento').value = '';
    document.getElementById('hlDetalle').value = '';
    document.querySelectorAll('.hl-tipo-btn').forEach(b=>b.classList.remove('sel'));
    hlTipoSeleccionado = null;

    renderUsrHistorial();
    // Refrescar panel para que activos/desvinculados se actualice si cambió estado
    if(typeof renderCfgPanel === 'function') renderCfgPanel(cfgSeccionActiva);
  };

  // ===================== MODAL NUEVO USUARIO =====================
  let nwRolSeleccionado = 'vendedor';

  // Roles que Admin puede crear (no puede crear gerente/admin/contador/auditor)
  const ROLES_ADMIN_PUEDE_CREAR = ['cajero','vendedor','bodeguero'];
  const ROLES_CON_SUCURSAL      = ['cajero','vendedor','bodeguero']; // requieren asignación de sucursal

  // ---- Gear menu (opciones usuario) ----
  window.toggleGearMenu = function(id, e){
    e.stopPropagation();
    // cierra todos los demás
    document.querySelectorAll('[id^="gearMenu-"]').forEach(el=>{
      if(el.id !== 'gearMenu-'+id) el.style.display='none';
    });
    const m = document.getElementById('gearMenu-'+id);
    if(m) m.style.display = m.style.display==='none' ? 'block' : 'none';
  };
  // Cierra al click fuera
  document.addEventListener('click', function(){
    document.querySelectorAll('[id^="gearMenu-"]').forEach(el=>el.style.display='none');
  });

  window.abrirResetClave = function(id){
    // cierra gear menu
    document.querySelectorAll('[id^="gearMenu-"]').forEach(el=>el.style.display='none');
    const u = USUARIOS_MOCK.find(x=>x.id===id);
    if(!u) return;
    // Populate modal
    document.getElementById('resetClaveNombre').textContent = u.name;
    document.getElementById('resetClaveEmail').textContent = u.email;
    document.getElementById('resetClaveInput').value = '1234';
    document.getElementById('resetClaveUserId').value = id;
    document.getElementById('resetClaveError').textContent = '';
    openModal('modalResetClave');
  };

  // ===================== REPORTE CIERRE MES =====================
  function obsItem(tipo, titulo, detalle, color) {
    var bg = tipo==='block'?'#FEF2F2': tipo==='warn'?'#FFFBEB': tipo==='ok'?'#F0FDF4':'#EFF6FF';
    var border = tipo==='block'?'#FECACA': tipo==='warn'?'#FDE68A': tipo==='ok'?'#BBF7D0':'#BFDBFE';
    return '<div style="background:'+bg+';border:1.5px solid '+border+';border-radius:10px;padding:11px 14px;margin-bottom:10px;">'
      +'<div style="font-size:13px;font-weight:700;color:'+color+';">'+titulo+'</div>'
      +'<div style="font-size:12px;color:#374151;margin-top:4px;">'+detalle+'</div>'
      +'</div>';
  }

  function buildPDFContent(d) {
    var TIPO_ICONS_PDF = { licencia:'Licencia médica', luto:'Luto (Art.66 C.T.)', permiso:'Permiso administrativo', diaCompleto:'Permiso día completo', mediaMañana:'Permiso ½ mañana', mediaTarde:'Permiso ½ tarde', horasExtra:'HH.EE. aprobadas' };
    var rows = d.remMes.map(function(r){
      var u = USUARIOS_MOCK.find(function(x){ return x.name===r.name; });
      var novs = u ? (u.solicitudesRRHH||[]).filter(function(s){
        return s.fecha && s.fecha.startsWith(d.mesPrefijo) && s.estado==='aprobado'
          && ['licencia','luto','permiso','diaCompleto','mediaMañana','mediaTarde','horasExtra'].includes(s.tipo);
      }) : [];
      var novHtml = novs.length
        ? novs.map(function(n){ return '<div style="font-size:11px;color:#374151;margin-top:3px;"><b>'+(TIPO_ICONS_PDF[n.tipo]||n.tipo)+':</b> '+n.detalle+'</div>'; }).join('')
        : '<span style="color:#9CA3AF;font-size:11px;">Sin novedades</span>';
      var esSII = (r.tipoContrato==='honorarios'||r.tipoContrato==='factura_exenta');
      return '<tr>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;vertical-align:top;"><b>'+r.name+'</b><br><span style="color:#6B7280;font-size:11px;">'+r.role+'</span></td>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;vertical-align:top;">'+(d.tipoLabel[r.tipoContrato]||r.tipoContrato)+'</td>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;vertical-align:top;color:'+(esSII?'#B45309':'#1D4ED8')+';font-weight:600;">'+(d.docLabel[r.tipoContrato]||'—')+(esSII?'<div style="font-size:10px;color:#9CA3AF;font-weight:400;">Pendiente recepción SII</div>':'')+'</td>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;vertical-align:top;">'+novHtml+'</td>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;text-align:right;vertical-align:top;">$'+r.sueldoBase.toLocaleString('es-CL')+'</td>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;text-align:right;vertical-align:top;">$'+(r.previredTrabajador||0).toLocaleString('es-CL')+'</td>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;text-align:right;font-weight:700;vertical-align:top;">$'+r.sueldoLiquido.toLocaleString('es-CL')+'</td>'
        + '<td style="padding:9px 12px;border-bottom:1px solid #E5E7EB;text-align:right;color:#1D4ED8;vertical-align:top;">$'+r.totalCostoEmpresa.toLocaleString('es-CL')+'</td>'
        + '</tr>';
    }).join('');
    var destList = d.destinatarios.map(function(u){ return u.name+' &lt;'+u.email+'&gt;'; }).join(' · ');
    var fechaHoy = new Date().toLocaleDateString('es-CL',{day:'2-digit',month:'long',year:'numeric'});
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Reporte Cierre '+d.mesLabel+'</title>'
      +'<style>body{font-family:Arial,sans-serif;color:#111;margin:0;padding:32px;font-size:13px;}h1{font-size:20px;font-weight:900;margin:0 0 4px;}table{width:100%;border-collapse:collapse;margin-bottom:24px;}th{background:#F8FAFC;padding:8px 12px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.04em;border-bottom:2px solid #E5E7EB;}th.r,td.r{text-align:right;}.totbox{display:flex;gap:0;background:linear-gradient(135deg,#F0F7F2,#EFF6FF);border:1.5px solid #BBD9C4;border-radius:10px;padding:16px 22px;margin-bottom:24px;justify-content:flex-end;}.totitem{max-width:220px;padding:0 22px;border-right:1.5px solid #D1FAE5;text-align:right;}.totitem:last-child{border-right:none;padding-right:0;}.totitem label{font-size:10px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.04em;display:block;margin-bottom:3px;}.totitem .val{font-size:18px;font-weight:900;display:block;}.totitem .sub{font-size:9px;color:#9CA3AF;display:block;margin-top:2px;}.footer{border-top:1.5px solid #E5E7EB;padding-top:12px;margin-top:4px;font-size:10.5px;color:#9CA3AF;}@media print{button{display:none;}}</style></head><body>'
      +'<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;"><div><h1>Reporte de Cierre — '+d.mesLabel+'</h1><div style="color:#6B7280;font-size:12px;">'+CONFIG_EMPRESA.name+' · Emitido: '+fechaHoy+'</div></div>'
      +'<button onclick="window.print()" style="padding:8px 18px;background:#1D4ED8;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Imprimir / PDF</button></div>'
      +'<table><thead><tr><th>Nombre / Rol</th><th>Tipo contrato</th><th>Documento a cursar</th><th>Novedades del mes</th><th class="r">Sueldo base</th><th class="r">Desc. Previred</th><th class="r">Líquido estimado</th><th class="r">Costo empresa</th></tr></thead><tbody>'+rows+'</tbody></table>'
      +'<div class="totbox">'      +'<div class="totitem right"><label>💵 A pagar a trabajadores</label><span class="val" style="color:#15803D;font-size:18px;">$'+d.totalLiquido.toLocaleString('es-CL')+'</span><span class="sub">Líquido a depositar a cada persona</span></div>'      +'<div class="totitem right"><label>🏛️ A pagar a Previred</label><span class="val" style="color:#1D4ED8;font-size:18px;">$'+(d.totalCosto-d.totalLiquido).toLocaleString('es-CL')+'</span><span class="sub">AFP + Salud + Mutual · vence día 10</span></div>'      +'<div class="totitem right" style="border-left:2px solid #E5E7EB;"><label>📊 Costo total planilla</label><span class="val" style="font-size:18px;">$'+d.totalCosto.toLocaleString('es-CL')+'</span><span class="sub">Bruto + carga previsional empleador</span></div>'      +'</div>'
      +'<div class="footer">Enviado a: '+destList+'<br>Los montos de honorarios y facturas exentas son referenciales hasta confirmar recepción del documento en módulo SII Compras.</div>'
      +'</body></html>';
  }

  window.abrirPDFReporte = function() {
    var d = window._rcData; if(!d) return;
    var w = window.open('','_blank','width=1100,height=800');
    w.document.write(buildPDFContent(d)); w.document.close();
  };

  window.abrirModalReporteCierre = function() {
    var y = _rrhhCalYear, m = _rrhhCalMonth;
    var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var mesLabel = MESES[m] + ' ' + y;
    var mesPrefijo = y + '-' + String(m+1).padStart(2,'0');

    // ── CHECKS para observaciones (no bloquean, informan) ─────────────
    var pendientesHHEE = [];
    var pendientesSolic = [];
    USUARIOS_MOCK.filter(function(u){ return u.activo; }).forEach(function(u){
      (u.solicitudesRRHH||[]).forEach(function(s){
        if(s.fecha && s.fecha.startsWith(mesPrefijo) && s.estado==='pendiente') {
          if(s.tipo==='horasExtra') pendientesHHEE.push({ name:u.name, detalle:s.detalle });
          else pendientesSolic.push({ name:u.name, tipo:s.tipo, detalle:s.detalle });
        }
      });
    });
    var extPendientes = REMUNERACIONES_MOCK.filter(function(r){
      return r.mes===mesPrefijo && (r.tipoContrato==='honorarios'||r.tipoContrato==='factura_exenta');
    });
    var canSend = (pendientesHHEE.length === 0);

    // Datos remuneraciones del mes
    var remMes = REMUNERACIONES_MOCK.filter(function(r){ return r.mes === mesPrefijo; });
    if(!remMes.length) remMes = REMUNERACIONES_MOCK;

    // Enriquecer con cálculo dinámico según AFP y Gratificación registradas en ficha de cada trabajador
    var TOPE_GRAT_MENSUAL = 219115; // 4.75 × IMM $553.553 ÷ 12 (vigente desde mayo 2026)
    remMes = remMes.map(function(r) {
      var u = USUARIOS_MOCK.find(function(x){ return x.name === r.name; });
      var afpKey = (u && u.afp) || r.afp || '';
      if(r.tipoContrato === 'remuneracion' || r.tipoContrato === 'remuneracion_liquidacion') {
        // Gratificación
        var tipoGrat = (u && u.gratificacion) || 'art50';
        var grat = 0;
        if(tipoGrat === 'art50') {
          grat = Math.min(Math.round(r.sueldoBase * 0.25), TOPE_GRAT_MENSUAL);
        }
        var imponible = r.sueldoBase + grat;
        // AFP + Salud sobre total imponible (base + gratificación)
        var afpPct   = 0.10 + (AFP_COMISIONES[afpKey] || 0.0111);
        var saludPct = 0.07;
        var prevTrab = Math.round(imponible * (afpPct + saludPct));
        var conceptos    = u ? conceptosMesUsuario(u) : [];
        var netConceptos = conceptos.reduce(function(s,c){ return s + (c.monto||0); }, 0);
        var liquido      = imponible - prevTrab + netConceptos;
        var costoEmp     = Math.round(imponible * 0.0254); // SIS 1.62% + Mutual 0.90% + SANNA 0.02%
        return Object.assign({}, r, {
          _imponible:         imponible,
          _gratificacion:     grat,
          _tipoGrat:          tipoGrat,
          _afpKey:            afpKey,
          previredTrabajador: prevTrab,
          sueldoLiquido:      liquido,
          totalCostoEmpresa:  imponible + costoEmp
        });
      }
      if(r.tipoContrato === 'honorarios') {
        var retPct = ((CONFIG_EMPRESA.rrhhConfig && CONFIG_EMPRESA.rrhhConfig.retencionHonorarios) || 15.25) / 100;
        return Object.assign({}, r, {
          _imponible:         r.sueldoBase,
          _gratificacion:     0,
          previredTrabajador: Math.round(r.sueldoBase * retPct),
          sueldoLiquido:      Math.round(r.sueldoBase * (1 - retPct)),
          totalCostoEmpresa:  r.sueldoBase
        });
      }
      return r; // factura_exenta u otros: sin cambios
    });

    var docLabel  = { remuneracion:'Liquidación de sueldo', honorarios:'Boleta de honorarios', factura_exenta:'Factura exenta' };
    var tipoLabel = { remuneracion:'Contrato laboral', honorarios:'Honorarios', factura_exenta:'Factura exenta' };

    // Helper: novedades del mes para un usuario
    var TIPO_ICONS = { licencia:'🔴 Licencia médica', luto:'🖤 Luto', permiso:'🟡 Permiso adm.', diaCompleto:'🟡 Permiso adm.', mediaMañana:'🟡 ½ Mañana', mediaTarde:'🟡 ½ Tarde', horasExtra:'⏱️ HH.EE. aprobadas', vacaciones:'🌴 Vacaciones' };
    function novedadesMes(usuario) {
      return (usuario.solicitudesRRHH||[]).filter(function(s){
        return s.fecha && s.fecha.startsWith(mesPrefijo) && s.estado === 'aprobado'
          && ['licencia','luto','permiso','diaCompleto','mediaMañana','mediaTarde','horasExtra'].includes(s.tipo);
      });
    }
    function conceptosMesUsuario(usuario) {
      return (usuario.conceptosMes||[]).filter(function(c){ return c.mes === mesPrefijo; });
    }

    // Título
    document.getElementById('rcMesTitulo').textContent = 'Planilla ' + mesLabel;
    document.getElementById('rcResumen').textContent = remMes.length + ' persona' + (remMes.length!==1?'s':'') + ' — incluye remuneraciones, honorarios y facturas exentas · Previred vence 10 del mes siguiente';

    // Tabla enriquecida
    var th = function(t,r){ return '<th style="padding:7px 10px;font-size:11px;font-weight:700;color:#6B7280;text-align:'+(r?'right':'left')+';border-bottom:1.5px solid var(--border);background:#F8FAFC;white-space:nowrap;">'+t+'</th>'; };
    var thead = '<thead><tr>'+th('Persona')+th('Tipo contrato')+th('Documento a cursar')+th('Novedades del mes')+th('Bruto imponible',1)+th('Desc. Previred',1)+th('Líquido estimado',1)+th('Estado',1)+'</tr></thead>';

    var totalBase=0, totalLiquido=0, totalCosto=0;
    var tbody = '<tbody>';
    remMes.forEach(function(r) {
      totalBase    += (r._imponible || r.sueldoBase);
      totalLiquido += r.sueldoLiquido;
      totalCosto   += r.totalCostoEmpresa;
      var u = USUARIOS_MOCK.find(function(x){ return x.name===r.name; });
      var novs = u ? novedadesMes(u) : [];
      var cncs = u ? conceptosMesUsuario(u) : [];
      var CONCEPTO_ICONS_R = {bono:'⭐',asignacionColacion:'🍽️',asignacionMovilizacion:'🚌',ausencia:'⛔',anticipo:'💸',cuotaSindical:'🤝',embargo:'⚖️',prestamo:'🏦'};
      var novHtml = '';
      if(novs.length){
        novHtml += novs.map(function(n){
          var ic = TIPO_ICONS[n.tipo]||n.tipo;
          return '<div style="font-size:11px;color:#374151;margin-bottom:2px;">'+ic+' <span style="color:#6B7280;font-size:10.5px;">'+n.detalle+'</span></div>';
        }).join('');
      }
      if(cncs.length){
        novHtml += cncs.map(function(cn){
          var ic = CONCEPTO_ICONS_R[cn.tipo]||'📋';
          var isDesc = cn.monto<0;
          var montoFmt = (isDesc?'−':'+')+'$'+Math.abs(cn.monto).toLocaleString('es-CL');
          var col = isDesc?'#DC2626':'#15803D';
          return '<div style="font-size:11px;color:#374151;margin-bottom:2px;">'+ic+' <span style="color:'+col+';font-weight:700;">'+montoFmt+'</span> <span style="color:#6B7280;font-size:10px;">'+cn.detalle+'</span></div>';
        }).join('');
      }
      if(!novHtml) novHtml = '<span style="color:#9CA3AF;font-size:11px;">Sin novedades</span>';
      var esSIIext = (r.tipoContrato==='honorarios'||r.tipoContrato==='factura_exenta');
      var docBadge = '<span style="color:'+(esSIIext?'#B45309':'#1D4ED8')+';font-weight:600;font-size:11.5px;">'+(docLabel[r.tipoContrato]||'—')+'</span>'
        + (esSIIext ? '<div style="font-size:10px;color:#9CA3AF;margin-top:2px;">Pendiente recepción SII</div>' : '');
      var estadoColor = r.estado==='pagado'?'#15803D':'#B45309';
      var estadoBg    = r.estado==='pagado'?'#F0FDF4':'#FFFBEB';
      var AFP_LABELS = {uno:'AFP Uno',modelo:'AFP Modelo',planvital:'PlanVital',habitat:'AFP Hábitat',capital:'AFP Capital',cuprum:'AFP Cuprum',provida:'AFP ProVida'};
      var afpBadge = '';
      if((r.tipoContrato==='remuneracion'||r.tipoContrato==='remuneracion_liquidacion') && r._afpKey) {
        var afpLabel = AFP_LABELS[r._afpKey]||r._afpKey;
        var afpComPct = ((AFP_COMISIONES[r._afpKey]||0)*100).toFixed(2);
        afpBadge = '<div style="font-size:10px;color:#0369A1;margin-top:3px;">'+afpLabel+' &nbsp;'+afpComPct+'% com.</div>';
      }
      tbody += '<tr style="border-bottom:1px solid #F3F4F6;vertical-align:top;">'
        + '<td style="padding:9px 10px;"><div style="font-weight:700;font-size:12.5px;">'+r.name+'</div><div style="font-size:11px;color:#6B7280;">'+r.role+'</div></td>'
        + '<td style="padding:9px 10px;font-size:12px;color:var(--muted);">'+(tipoLabel[r.tipoContrato]||r.tipoContrato)+afpBadge+'</td>'
        + '<td style="padding:9px 10px;">'+docBadge+'</td>'
        + '<td style="padding:9px 10px;">'+novHtml+'</td>'
        + '<td style="padding:9px 10px;text-align:right;font-size:12.5px;">'
          + '$'+(r._imponible||r.sueldoBase).toLocaleString('es-CL')
          + (r._gratificacion ? '<div style="font-size:10px;color:#6B7280;margin-top:2px;">Base $'+r.sueldoBase.toLocaleString('es-CL')+'<br>+Grat. $'+r._gratificacion.toLocaleString('es-CL')+' (Art.50)</div>' : '')
          + '</td>'
        + '<td style="padding:9px 10px;text-align:right;font-size:12.5px;color:#DC2626;">−$'+(r.previredTrabajador||0).toLocaleString('es-CL')+'</td>'
        + '<td style="padding:9px 10px;text-align:right;font-size:12.5px;font-weight:700;">$'+r.sueldoLiquido.toLocaleString('es-CL')+'</td>'
        + '<td style="padding:9px 10px;text-align:right;"><span style="background:'+estadoBg+';color:'+estadoColor+';border-radius:20px;padding:2px 9px;font-size:11px;font-weight:700;">'+r.estado+'</span></td>'
        + '</tr>';
    });
    tbody += '</tbody>';
    document.getElementById('rcTabla').innerHTML = '<table style="width:100%;border-collapse:collapse;border:1.5px solid var(--border);border-radius:10px;overflow:hidden;">'+thead+tbody+'</table>';

    // Total
    var totalPrevired = totalCosto - totalLiquido;
    document.getElementById('rcTotal').innerHTML =
      // El div rcTotal ya tiene fondo verde y padding — sólo metemos el grid directo
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;">'
      +'<div style="text-align:center;padding:10px 8px;border-right:1.5px solid #BBD9C4;">'
      +'<div style="font-size:9px;font-weight:800;color:#3D5A47;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;white-space:nowrap;">💵 A pagar trabajadores</div>'
      +'<div style="font-size:20px;font-weight:900;color:#15803D;line-height:1;white-space:nowrap;">$'+totalLiquido.toLocaleString('es-CL')+'</div>'
      +'<div style="font-size:10px;color:#6B7280;margin-top:5px;">Líquido a depositar</div>'
      +'</div>'
      +'<div style="text-align:center;padding:10px 8px;border-right:1.5px solid #BBD9C4;">'
      +'<div style="font-size:9px;font-weight:800;color:#1E3A8A;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;white-space:nowrap;">🏛️ A pagar Previred</div>'
      +'<div style="font-size:20px;font-weight:900;color:#1D4ED8;line-height:1;white-space:nowrap;">$'+totalPrevired.toLocaleString('es-CL')+'</div>'
      +'<div style="font-size:10px;color:#6B7280;margin-top:5px;">AFP + Salud · vence día 10</div>'
      +'</div>'
      +'<div style="text-align:center;padding:10px 8px;">'
      +'<div style="font-size:9px;font-weight:800;color:#374151;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;white-space:nowrap;">📊 Costo total planilla</div>'
      +'<div style="font-size:20px;font-weight:900;color:var(--ink);line-height:1;white-space:nowrap;">$'+totalCosto.toLocaleString('es-CL')+'</div>'
      +'<div style="font-size:10px;color:#6B7280;margin-top:5px;">Bruto + carga empleador</div>'
      +'</div>'
      +'</div>';

    // Destinatarios — siempre los 4 roles, sin importar activo/inactivo
    var ROLES_DEST = [
      { key:'gerente',  label:'Gerente' },
      { key:'admin',    label:'Admin' },
      { key:'contador', label:'Contador' },
      { key:'auditor',  label:'Auditor' }
    ];
    var destinatarios = [];
    var destHtml = '';
    ROLES_DEST.forEach(function(rd){
      var users = USUARIOS_MOCK.filter(function(u){ return u.role===rd.key; });
      // Add external from config
      if(CONFIG_EMPRESA.contadores && rd.key==='contador') {
        CONFIG_EMPRESA.contadores.forEach(function(c){ users.push({name:c.name,email:c.email,role:'contador'}); });
      }
      var rp = ROL_PERMISOS[rd.key]||{};
      if(users.length) {
        users.forEach(function(u){ destinatarios.push(u); });
        destHtml += users.map(function(u){
          return '<div style="display:flex;align-items:center;gap:8px;padding:7px 12px;background:#F8FAFC;border:1px solid var(--border);border-radius:9px;font-size:12.5px;margin-bottom:5px;">'
            +'<span style="background:'+(rp.bg||'#F3F4F6')+';color:'+(rp.color||'#374151')+';border-radius:20px;padding:1px 8px;font-size:11px;font-weight:700;white-space:nowrap;">'+rd.label+'</span>'
            +'<span style="font-weight:700;color:var(--ink);">'+u.name+'</span>'
            +'<span style="color:var(--muted);font-size:11.5px;">'+u.email+'</span>'
            +'</div>';
        }).join('');
      } else {
        destHtml += '<div style="display:flex;align-items:center;gap:8px;padding:7px 12px;background:#F9FAFB;border:1px dashed #D1D5DB;border-radius:9px;font-size:12px;margin-bottom:5px;">'
          +'<span style="background:#F3F4F6;color:#9CA3AF;border-radius:20px;padding:1px 8px;font-size:11px;font-weight:700;">'+rd.label+'</span>'
          +'<span style="color:#9CA3AF;">Sin asignar</span>'
          +'</div>';
      }
    });
    document.getElementById('rcDestinatarios').innerHTML = destHtml;

    // Store for PDF gen
    // ── Observaciones ──────────────────────────────────────────────────
    var obsHtml = '';
    // Previred
    var previredVence = new Date(y, m+1, 10).toLocaleDateString('es-CL',{day:'2-digit',month:'long',year:'numeric'});
    obsHtml += obsItem('info','📅 Previred vence el '+previredVence,'Cotizaciones previsionales AFP + Salud deben pagarse antes del día 10 del próximo mes.','#1D4ED8');

    // HH.EE. pendientes
    if(pendientesHHEE.length) {
      var hhDetail = pendientesHHEE.map(function(p){ return '<div style="margin-top:4px;font-size:11.5px;color:#92400E;">⚠ <b>'+p.name+':</b> '+p.detalle+'</div>'; }).join('');
      obsHtml += obsItem('block','🚫 '+pendientesHHEE.length+' HH.EE. pendiente'+(pendientesHHEE.length>1?'s':'')+' de revisión',hhDetail+'<div style="margin-top:5px;font-size:11px;color:#92400E;">Aprueba o rechaza en la ficha del trabajador antes de enviar.</div>','#B45309');
    } else {
      obsHtml += obsItem('ok','✅ Sin horas extras pendientes','Todas las horas extra del mes están resueltas.','#15803D');
    }

    // Otras solicitudes pendientes
    if(pendientesSolic.length) {
      var solDetail = pendientesSolic.map(function(p){ return '<div style="margin-top:4px;font-size:11.5px;color:#92400E;">⚠ <b>'+p.name+'</b> — '+p.tipo+': '+p.detalle+'</div>'; }).join('');
      obsHtml += obsItem('warn','⚠️ '+pendientesSolic.length+' solicitud'+(pendientesSolic.length>1?'es':'')+' RRHH pendiente'+(pendientesSolic.length>1?'s':''),solDetail,'#B45309');
    }

    // Honorarios / factura exenta
    if(extPendientes.length) {
      var extDetail = extPendientes.map(function(r){ return '<div style="margin-top:4px;font-size:11.5px;color:#6B7280;">• <b>'+r.name+'</b> ('+r.tipoContrato+'): $'+r.sueldoBase.toLocaleString('es-CL')+'</div>'; }).join('');
      obsHtml += obsItem('info','ℹ️ '+extPendientes.length+' pago'+(extPendientes.length>1?'s':'')+' pendiente'+(extPendientes.length>1?'s':'')+' de recepción SII',extDetail+'<div style="margin-top:5px;font-size:11px;color:#6B7280;">Se contabilizarán en Egresos al recibir el documento validado en módulo SII Compras.</div>','#4B5563');
    }

    // Listo para enviar
    if(canSend) {
      obsHtml += obsItem('ok','✅ Reporte listo para enviar','No existen bloqueos. El PDF se registrará en Egresos del mes y en Estado de Resultados como Gastos de Personal.','#15803D');
    }

    document.getElementById('rcObservaciones').innerHTML = obsHtml;

    // Botón enviar
    var btn = document.getElementById('rcBtnEnviar');
    if(!canSend) {
      btn.disabled = true;
      btn.style.background = '#E5E7EB';
      btn.style.color = '#9CA3AF';
      btn.style.cursor = 'not-allowed';
      btn.title = 'Resuelve las HH.EE. pendientes primero';
    } else {
      btn.disabled = false;
      btn.style.background = '';
      btn.style.color = '#fff';
      btn.style.cursor = 'pointer';
      btn.title = '';
    }

    window._rcData = { mesLabel: mesLabel, mesPrefijo: mesPrefijo, remMes: remMes, totalBase: totalBase, totalLiquido: totalLiquido, totalCosto: totalCosto, destinatarios: destinatarios, docLabel: docLabel, tipoLabel: tipoLabel };
    openModal('modalReporteCierre');
  };

  window.generarYEnviarReporte = function() {
    var d = window._rcData; if(!d) return;
    closeModal('modalReporteCierre');

    // Abrir PDF en ventana nueva
    var w = window.open('','_blank','width=1100,height=800');
    w.document.write(buildPDFContent(d)); w.document.close();

    // Registrar en EGRESOS_MOCK como Gastos de Personal
    var fechaHoy = new Date().toISOString().split('T')[0];
    if(typeof EGRESOS_MOCK !== 'undefined') {
      EGRESOS_MOCK.unshift({
        id: 'E-RRHH-'+d.mesPrefijo,
        fecha: fechaHoy,
        categoria: 'Remuneraciones',
        descripcion: 'Gastos de Personal — Planilla '+d.mesLabel,
        monto: d.totalCosto,
        estado: 'aprobado',
        tipo: 'remuneraciones',
        detalle: d.remMes.length+' trabajadores · Previred incluido',
        creadoPor: CONFIG_EMPRESA.usuarioActual.name
      });
    }

    // Toast doble: PDF + registro egresos
    var n = d.destinatarios.length;
    var t = document.createElement('div');
    t.innerHTML = '📤 PDF enviado a <b>'+n+' destinatario'+(n!==1?'s':'')+'</b> · ✅ Registrado en Egresos como Gastos de Personal';
    t.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%);background:#15803D;color:#fff;padding:13px 26px;border-radius:12px;font-size:13px;z-index:99999;box-shadow:0 4px 18px rgba(0,0,0,.18);white-space:nowrap;max-width:90vw;text-align:center;';
    document.body.appendChild(t);
    setTimeout(function(){ t.remove(); }, 5000);
  };

  window.confirmarResetClave = function(){
    const id = document.getElementById('resetClaveUserId').value;
    const nueva = document.getElementById('resetClaveInput').value.trim();
    const errEl = document.getElementById('resetClaveError');
    if(!nueva || nueva.length < 4 || nueva.length > 8){
      errEl.textContent = 'La clave debe tener entre 4 y 8 caracteres.';
      return;
    }
    const u = USUARIOS_MOCK.find(x=>x.id===id);
    if(!u){ errEl.textContent='Usuario no encontrado.'; return; }
    // Simula envío email
    console.log('[AraucoPro] Reset clave para', u.email, '→ nueva clave:', nueva);
    closeModal('modalResetClave');
    // Toast confirmación
    const t = document.createElement('div');
    t.textContent = '📧 Email enviado a ' + u.email + ' con la nueva clave.';
    t.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%);background:#1D4ED8;color:#fff;padding:12px 24px;border-radius:12px;font-size:13.5px;font-weight:600;z-index:99999;box-shadow:0 4px 18px rgba(0,0,0,.18);';
    document.body.appendChild(t);
    setTimeout(()=>t.remove(), 3500);
  }

  // ── Conceptos del mes ──────────────────────────────────────────────
  var _formConceptoVisible = false;
  window.toggleFormConcepto = function(){
    _formConceptoVisible = !_formConceptoVisible;
    var wrap = document.getElementById('formConceptoWrap');
    if(wrap) wrap.style.display = _formConceptoVisible ? 'block' : 'none';
    if(_formConceptoVisible){
      // default mes = current month
      var now = new Date();
      var mesStr = now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
      var el = document.getElementById('cncMes');
      if(el && !el.value) el.value = mesStr;
      actualizarSignoConcepto();
      document.getElementById('cncDetalle') && (document.getElementById('cncDetalle').value='');
      document.getElementById('cncMonto') && (document.getElementById('cncMonto').value='');
    }
  };

  var CONCEPTO_DESCUENTOS = ['ausencia','anticipo','cuotaSindical','embargo','prestamo'];
  window.actualizarSignoConcepto = function(){
    var tipo = document.getElementById('cncTipo') ? document.getElementById('cncTipo').value : '';
    var label = document.getElementById('cncSignoLabel');
    var cuotasWrap = document.getElementById('cncCuotasWrap');
    if(label) label.textContent = CONCEPTO_DESCUENTOS.indexOf(tipo)>=0 ? '−' : '+';
    if(label) label.style.color = CONCEPTO_DESCUENTOS.indexOf(tipo)>=0 ? '#DC2626' : '#15803D';
    if(cuotasWrap) cuotasWrap.style.display = (tipo==='embargo'||tipo==='prestamo') ? 'block' : 'none';
  };

  var CONCEPTO_ICONS = {
    bono:'⭐', asignacionColacion:'🍽️', asignacionMovilizacion:'🚌',
    ausencia:'⛔', anticipo:'💸', cuotaSindical:'🤝', embargo:'⚖️', prestamo:'🏦'
  };
  var CONCEPTO_LABELS = {
    bono:'Bono', asignacionColacion:'Asig. colación', asignacionMovilizacion:'Asig. movilización',
    ausencia:'Ausencia injust.', anticipo:'Anticipo sueldo', cuotaSindical:'Cuota sindical',
    embargo:'Embargo judicial', prestamo:'Préstamo empresa'
  };

  window.guardarConceptoLiquidacion = function(){
    var tipo    = document.getElementById('cncTipo').value;
    var detalle = document.getElementById('cncDetalle').value.trim();
    var montoRaw= parseFloat(document.getElementById('cncMonto').value);
    var mes     = document.getElementById('cncMes').value;
    if(!detalle){ showToast('⚠️ Escribe un detalle para el concepto.'); return; }
    if(!montoRaw || montoRaw <= 0){ showToast('⚠️ El monto debe ser mayor a 0.'); return; }
    if(!mes){ showToast('⚠️ Selecciona el mes de aplicación.'); return; }
    var monto = CONCEPTO_DESCUENTOS.indexOf(tipo)>=0 ? -Math.abs(montoRaw) : Math.abs(montoRaw);
    var cuota = null, totalCuotas = null;
    if(tipo==='embargo'||tipo==='prestamo'){
      cuota = parseInt(document.getElementById('cncCuota').value)||1;
      totalCuotas = parseInt(document.getElementById('cncTotalCuotas').value)||1;
    }
    var u = USUARIOS_MOCK.find(x=>x.id===window._editingUserId);
    if(!u) return;
    if(!u.conceptosMes) u.conceptosMes = [];
    var newId = 'CM'+Date.now();
    var obj = {id:newId, mes:mes, tipo:tipo, detalle:detalle, monto:monto, estado:'aprobado', creadoPor:'Administrador'};
    if(cuota!==null){ obj.cuota=cuota; obj.totalCuotas=totalCuotas; }
    u.conceptosMes.push(obj);
    // refresh display
    _formConceptoVisible = false;
    var wrap = document.getElementById('formConceptoWrap');
    if(wrap) wrap.style.display='none';
    renderConceptosMes(u);
    showToast('✅ Concepto guardado para '+u.name.split(' ')[0]);
  };

  window.eliminarConceptoMes = function(userId, conceptoId){
    var u = USUARIOS_MOCK.find(x=>x.id===userId);
    if(!u||!u.conceptosMes) return;
    u.conceptosMes = u.conceptosMes.filter(function(c){ return c.id!==conceptoId; });
    renderConceptosMes(u);
    showToast('🗑️ Concepto eliminado.');
  };

  function renderConceptosMes(u){
    var el = document.getElementById('usrConceptosMes');
    if(!el) return;
    var now = new Date();
    var mesPref = now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
    var lista = (u.conceptosMes||[]).filter(function(c){ return c.mes===mesPref; });
    if(!lista.length){ el.innerHTML='<span style="color:var(--muted);">Sin conceptos registrados este mes.</span>'; return; }
    var html = '<table style="width:100%;border-collapse:collapse;font-size:12px;">'
      +'<thead><tr style="border-bottom:1.5px solid var(--border);">'
      +'<th style="text-align:left;padding:4px 6px;color:var(--muted);font-weight:700;">Tipo</th>'
      +'<th style="text-align:left;padding:4px 6px;color:var(--muted);font-weight:700;">Detalle</th>'
      +'<th style="text-align:right;padding:4px 6px;color:var(--muted);font-weight:700;">Monto</th>'
      +'<th style="text-align:center;padding:4px 6px;color:var(--muted);font-weight:700;">Estado</th>'
      +'<th style="padding:4px 6px;"></th>'
      +'</tr></thead><tbody>';
    lista.forEach(function(cn){
      var ic = CONCEPTO_ICONS[cn.tipo]||'📋';
      var lbl = CONCEPTO_LABELS[cn.tipo]||cn.tipo;
      var isDescuento = cn.monto < 0;
      var montoFmt = (isDescuento ? '−' : '+') + '$' + Math.abs(cn.monto).toLocaleString('es-CL');
      var montoColor = isDescuento ? '#DC2626' : '#15803D';
      var cuotaStr = '';
      if(cn.cuota && cn.totalCuotas) cuotaStr = ' <span style="color:var(--muted);font-size:10px;">(cuota '+cn.cuota+'/'+cn.totalCuotas+')</span>';
      html += '<tr style="border-bottom:1px solid var(--border);">'
        +'<td style="padding:6px 6px;">' + ic + ' ' + lbl + '</td>'
        +'<td style="padding:6px 6px;">' + cn.detalle + cuotaStr + '</td>'
        +'<td style="padding:6px 6px;text-align:right;font-weight:700;color:'+montoColor+';">' + montoFmt + '</td>'
        +'<td style="padding:6px 6px;text-align:center;">'
          +'<span style="background:#DCFCE7;color:#166534;border-radius:6px;padding:2px 7px;font-size:10.5px;font-weight:700;">'+cn.estado+'</span>'
        +'</td>'
        +'<td style="padding:6px 4px;text-align:center;">'
          +'<button onclick="eliminarConceptoMes(\''+u.id+'\',\''+cn.id+'\')" style="background:none;border:none;cursor:pointer;color:#DC2626;font-size:13px;padding:0 4px;" title="Eliminar">✕</button>'
        +'</td>'
        +'</tr>';
    });
    html += '</tbody></table>';
    el.innerHTML = html;
  }
  window.renderConceptosMes = renderConceptosMes;
;

  window.toggleUsrEncendido = function(id){
    const u = USUARIOS_MOCK.find(x=>x.id===id);
    if(!u) return;
    const nuevoEstado = u.encendido === false ? true : false;
    u.encendido = nuevoEstado;
    u.historial.push({
      fecha: new Date().toISOString(),
      tipo: 'actualizacion',
      evento: nuevoEstado ? 'Acceso restaurado (ON)' : 'Acceso suspendido temporalmente (OFF)',
      por: CONFIG_EMPRESA.usuarioActual.name
    });
    renderCfgPanel(cfgSeccionActiva);
  };

  // Banner cumpleaños para el usuario logueado en vista Caja (08:00-14:00)
  function renderBdayCaja(){
    const el = document.getElementById('bdayBannerCaja');
    if(!el) return;
    const u = USUARIOS_MOCK.find(x=>x.name===CONFIG_EMPRESA.usuarioActual.name);
    if(!u || !u.fechaNacimiento) { el.innerHTML=''; return; }
    const ahora = new Date();
    const h = ahora.getHours();
    if(h < 8 || h >= 14) { el.innerHTML=''; return; }
    const md = u.fechaNacimiento.slice(5);
    const hoyMD = String(ahora.getMonth()+1).padStart(2,'0') + '-' + String(ahora.getDate()).padStart(2,'0');
    if(md !== hoyMD) { el.innerHTML=''; return; }
    const edad = ahora.getFullYear() - parseInt(u.fechaNacimiento.slice(0,4));
    el.innerHTML = `
      <div class="bday-banner">
        <div style="font-size:36px; flex-shrink:0;">🎂</div>
        <div>
          <div style="font-size:15px; font-weight:800; color:#92400E;">¡Felicitaciones en el día de tu cumpleaños, ${u.name.split(' ')[0]}!</div>
          <div style="font-size:13px; color:#B45309; margin-top:3px;">Hoy cumples ${edad} años. Un abrazo grande de todo el equipo de DESI AVOCCO 🎉</div>
        </div>
      </div>`;
  }

  // ===================== ACORDEÓN BRÚJULA =====================
  let _brujulaAbierta = false;
  let _brujulaScrollListener = null;

  window.cajaBrujulaAbrir = function(){
    if(_brujulaAbierta){ cajaBrujulaCerrar(); return; }
    _brujulaAbierta = true;
    const body   = document.getElementById('cajaBrujulaBody');
    const toggle = document.getElementById('cajaBrujulaToggle');
    const arrow  = document.getElementById('cajaBrujulaArrow');
    const hint   = document.getElementById('cajaBrujulaHint');
    body.style.display   = 'block';
    toggle.setAttribute('aria-expanded','true');
    arrow.style.transform = 'rotate(90deg)';
    hint.textContent = 'Scroll para cerrar';

    // Auto-colapso: scroll o clic fuera del acordeón
    const content = document.querySelector('.content');

    // Scroll: si el usuario baja, cerrar
    _brujulaScrollListener = () => {
      if(content.scrollTop > 40) cajaBrujulaCerrar();
    };
    content.addEventListener('scroll', _brujulaScrollListener, { passive:true });

    // Clic en el POS o fuera del acordeón
    setTimeout(()=>{
      document.addEventListener('click', _brujulaClickOutside, true);
    }, 100);
  };

  function _brujulaClickOutside(e){
    const acordeon = document.getElementById('cajaBrujulaAccordion');
    if(acordeon && !acordeon.contains(e.target)){
      cajaBrujulaCerrar();
    }
  }

  function cajaBrujulaCerrar(){
    if(!_brujulaAbierta) return;
    _brujulaAbierta = false;
    const body   = document.getElementById('cajaBrujulaBody');
    const toggle = document.getElementById('cajaBrujulaToggle');
    const arrow  = document.getElementById('cajaBrujulaArrow');
    const hint   = document.getElementById('cajaBrujulaHint');
    if(!body) return;
    body.style.display = 'none';
    toggle.setAttribute('aria-expanded','false');
    arrow.style.transform = 'rotate(0deg)';
    hint.textContent = 'Ver resumen';

    // Limpiar listeners
    const content = document.querySelector('.content');
    if(_brujulaScrollListener) content.removeEventListener('scroll', _brujulaScrollListener);
    _brujulaScrollListener = null;
    document.removeEventListener('click', _brujulaClickOutside, true);
  }

  // Al cambiar de módulo, asegurar que el acordeón se resetea
  // (cajaBrujulaCerrar se llama también desde el nav click genérico abajo)

  // ===================== GAUGE MENSUAL — Meta + Días Hábiles =====================
  // Ventas acumuladas del mes actual (suma de VENTAS_DIARIO del mes en curso)
  function ventasAcumuladasMes(){
    const ahora = new Date();
    return VENTAS_DIARIO
      .filter(v => v.estado !== 'anulado'
               && v.fecha.getFullYear() === ahora.getFullYear()
               && v.fecha.getMonth()    === ahora.getMonth())
      .reduce((s, v) => s + v.total, 0);
  }

  function renderCajaMesGauge(){
    const card = document.getElementById('cajaMesGaugeCard');
    if(!card) return;

    const meta  = CONFIG_EMPRESA.metaMensual  || 30000000;
    const dias  = CONFIG_EMPRESA.diasHabiles  || 22;
    const acum  = ventasAcumuladasMes();
    const pct   = Math.min(acum / meta, 1);
    const pctTx = (acum / meta * 100).toFixed(1);
    const color = pct >= 1 ? '#15803D' : pct >= 0.8 ? '#15803D' : pct >= 0.5 ? '#B45309' : '#DC2626';

    // Días transcurridos del mes (hábiles aproximados: días naturales × 5/7)
    const ahora    = new Date();
    const diaDelMes = ahora.getDate();
    const totalDias = new Date(ahora.getFullYear(), ahora.getMonth()+1, 0).getDate();
    const diasTransc = Math.round(diaDelMes * (dias / totalDias));
    const promDiario = diasTransc > 0 ? acum / diasTransc : 0;
    const proyeccion = Math.round(promDiario * dias);
    const metaDiaria = Math.round(meta / dias);
    const proyColor  = proyeccion >= meta ? '#15803D' : '#DC2626';
    const proyArrow  = proyeccion >= meta ? '↑' : '↓';

    // Arco SVG: semicírculo 180°, radio 75, origen (90,95)
    const ang  = pct * Math.PI;                         // 0..π
    const x    = 90 - 75 * Math.cos(ang);
    const y    = 95 - 75 * Math.sin(ang);
    const large = ang > Math.PI/2 ? 1 : 0;

    const canEdit = isAdmin() || isGerente();

    card.innerHTML = `
      <div class="gtitle">Ventas del Mes VS Meta</div>

      <!-- SVG gauge -->
      <svg width="140" height="78" viewBox="0 0 180 100" style="display:block;margin:0 auto;">
        <path d="M 15 95 A 75 75 0 0 1 165 95" fill="none" stroke="#E5E7EB" stroke-width="14" stroke-linecap="round"/>
        <path d="M 15 95 A 75 75 0 ${large} 1 ${x.toFixed(1)} ${y.toFixed(1)}"
              fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round"/>
      </svg>

      <div class="gauge-num" style="color:${color};">${fmtPeso(acum)}</div>

      <!-- Meta mensual — editable inline -->
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px;">
        <span style="font-size:12px;color:var(--muted);">Meta:</span>
        <span id="gaugeMetaDisplay" style="font-size:12px;font-weight:700;color:var(--ink);">${fmtPeso(meta)}</span>
        ${canEdit ? `<button onclick="gaugeEditarMeta()" title="Editar meta"
          style="background:none;border:none;cursor:pointer;font-size:11px;color:var(--muted);padding:0 2px;">✏️</button>` : ''}
      </div>
      <div id="gaugeMetaEdit" style="display:none;margin-top:4px;text-align:center;">
        <input id="gaugeMetaInput" type="number" value="${meta}"
          style="width:130px;padding:4px 8px;border:1.5px solid #4A6F8A;border-radius:8px;font-size:12px;text-align:center;"
          onkeydown="if(event.key==='Enter') gaugeGuardarMeta(); if(event.key==='Escape') gaugeCancelarMeta()">
        <button onclick="gaugeGuardarMeta()"
          style="margin-left:4px;padding:4px 10px;border:none;border-radius:8px;background:#4A6F8A;color:#fff;font-size:11px;font-weight:700;cursor:pointer;">✓</button>
        <button onclick="gaugeCancelarMeta()"
          style="padding:4px 8px;border:none;border-radius:8px;background:#F3F4F6;color:#374151;font-size:11px;cursor:pointer;">✕</button>
      </div>

      <div class="gauge-pct" style="color:${color};margin-top:4px;">${pctTx}% completado</div>

      <!-- Separador -->
      <div style="border-top:1px solid var(--border);margin:12px 0 10px;"></div>

      <!-- Días hábiles — editable -->
      <div style="display:flex;align-items:center;justify-content:center;gap:5px;margin-bottom:6px;">
        <span style="font-size:11px;color:var(--muted);">Días hábiles del mes:</span>
        <span id="gaugeDiasDisplay" style="font-size:11.5px;font-weight:700;color:var(--ink);">${dias}</span>
        ${canEdit ? `<button onclick="gaugeEditarDias()" title="Editar"
          style="background:none;border:none;cursor:pointer;font-size:10px;color:var(--muted);padding:0;">✏️</button>` : ''}
      </div>
      <div id="gaugeDiasEdit" style="display:none;margin-bottom:8px;text-align:center;">
        <input id="gaugeDiasInput" type="number" min="1" max="31" value="${dias}"
          style="width:70px;padding:4px 8px;border:1.5px solid #0E7490;border-radius:8px;font-size:12px;text-align:center;"
          onkeydown="if(event.key==='Enter') gaugeGuardarDias(); if(event.key==='Escape') gaugeCancelarDias()">
        <button onclick="gaugeGuardarDias()"
          style="margin-left:4px;padding:4px 10px;border:none;border-radius:8px;background:#0E7490;color:#fff;font-size:11px;font-weight:700;cursor:pointer;">✓</button>
        <button onclick="gaugeCancelarDias()"
          style="padding:4px 8px;border:none;border-radius:8px;background:#F3F4F6;color:#374151;font-size:11px;cursor:pointer;">✕</button>
      </div>

      <!-- 2 KPIs: meta diaria + proyección -->
      <div style="display:flex;gap:8px;text-align:center;">
        <div style="flex:1;background:#F9FAFB;border-radius:8px;padding:8px 6px;">
          <div style="font-size:10px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.04em;margin-bottom:3px;">Meta diaria</div>
          <div style="font-size:13px;font-weight:800;color:var(--ink);">${fmtPeso(metaDiaria)}</div>
        </div>
        <div style="flex:1;background:${proyeccion>=meta?'#F0FDF4':'#FEF2F2'};border-radius:8px;padding:8px 6px;">
          <div style="font-size:10px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.04em;margin-bottom:3px;">Proyección</div>
          <div style="font-size:13px;font-weight:800;color:${proyColor};">${proyArrow} ${fmtPeso(proyeccion)}</div>
        </div>
      </div>`;
  }

  window.gaugeEditarMeta = ()=>{
    document.getElementById('gaugeMetaDisplay').closest('div').style.display='none';
    document.getElementById('gaugeMetaEdit').style.display='block';
    document.getElementById('gaugeMetaInput').focus();
    document.getElementById('gaugeMetaInput').select();
  };
  window.gaugeGuardarMeta = ()=>{
    const v = parseInt(document.getElementById('gaugeMetaInput').value.replace(/\D/g,''));
    if(v > 0){ CONFIG_EMPRESA.metaMensual = v; }
    renderCajaMesGauge();
    showToast('✅ Meta mensual actualizada','ok');
  };
  window.gaugeCancelarMeta = ()=>{ renderCajaMesGauge(); };

  window.gaugeEditarDias = ()=>{
    document.getElementById('gaugeDiasDisplay').closest('div').style.display='none';
    document.getElementById('gaugeDiasEdit').style.display='block';
    document.getElementById('gaugeDiasInput').focus();
    document.getElementById('gaugeDiasInput').select();
  };
  window.gaugeGuardarDias = ()=>{
    const v = parseInt(document.getElementById('gaugeDiasInput').value);
    if(v > 0 && v <= 31){ CONFIG_EMPRESA.diasHabiles = v; }
    renderCajaMesGauge();
    showToast('✅ Días hábiles actualizados','ok');
  };
  window.gaugeCancelarDias = ()=>{ renderCajaMesGauge(); };

  window.abrirNuevoUsuario = function(){
    // Reset form
    ['nwNombre','nwRut','nwDomicilio','nwEmail','nwTelefono','nwInicioDetalle'].forEach(id=>{
      const el = document.getElementById(id); if(el) el.value='';
    });
    document.getElementById('nwFechaInicio').value = new Date().toISOString().split('T')[0];
    document.getElementById('nwFechaNacimiento').value = '';
    document.getElementById('nwTipoContrato').value = 'indefinido';
    document.getElementById('nwDescSlider').value = 0;
    nwDescUpdate();

    // Admin solo puede crear vendedor/bodeguero; gerente puede crear todos
    const rolesDisponibles = isGerente()
      ? Object.entries(ROL_PERMISOS)
      : Object.entries(ROL_PERMISOS).filter(([k])=>ROLES_ADMIN_PUEDE_CREAR.includes(k));

    nwRolSeleccionado = rolesDisponibles[0][0];

    // Render rol grid
    const rolGrid = document.getElementById('nwRolGrid');
    rolGrid.innerHTML = rolesDisponibles.map(([key,rd])=>`
      <div class="usr-rol-card${key===nwRolSeleccionado?' selected':''}" onclick="nwSelRol('${key}',this)" style="border-color:${key===nwRolSeleccionado?rd.color:'var(--border)'}; background:${key===nwRolSeleccionado?rd.bg:'#fff'};">
        <div style="font-size:10px; font-weight:800; color:${rd.color}; text-transform:uppercase; letter-spacing:.05em;">${rd.label}</div>
        <div style="font-size:10.5px; color:var(--muted); margin-top:2px;">${rd.modulos.slice(0,3).join(', ')}${rd.modulos.length>3?'…':''}</div>
      </div>`).join('') + (!isGerente() ? `<div style="font-size:11px; color:var(--muted); margin-top:8px; grid-column:1/-1;">ℹ️ Admin puede crear Vendedor y Bodeguero. Para otros roles contacta al Gerente.</div>` : '');

    nwRenderModulos();
    nwRenderPermisos();

    // Tabs: reset to tab 1
    document.querySelectorAll('.nw-tab').forEach((t,i)=>t.classList.toggle('active',i===0));
    document.querySelectorAll('[id^="nwTab-"]').forEach(p=>p.classList.remove('active'));
    document.getElementById('nwTab-datos').classList.add('active');

    openModal('modalNuevoUsuario');
  };

  window.switchNwTab = function(tab){
    document.querySelectorAll('.nw-tab').forEach((t,i)=>{
      const tabs=['datos','acceso','permisos','descuentos','historial'];
      t.classList.toggle('active', tabs[i]===tab);
    });
    document.querySelectorAll('[id^="nwTab-"]').forEach(p=>p.classList.remove('active'));
    document.getElementById('nwTab-'+tab).classList.add('active');
  };

  window.nwSelRol = function(rol, el){
    nwRolSeleccionado = rol;
    document.querySelectorAll('#nwRolGrid .usr-rol-card').forEach(c=>{
      const cRol = Object.keys(ROL_PERMISOS)[Array.from(document.querySelectorAll('#nwRolGrid .usr-rol-card')).indexOf(c)];
      const cRd  = ROL_PERMISOS[cRol]||{};
      c.classList.toggle('selected', c===el);
      c.style.borderColor  = c===el ? cRd.color : 'var(--border)';
      c.style.background   = c===el ? cRd.bg    : '#fff';
    });
    // Mostrar/ocultar sección sucursales según rol
    const sec = document.getElementById('nwSucursalSec');
    if(sec) sec.style.display = ROLES_CON_SUCURSAL.includes(rol) ? 'block' : 'none';
    // Desmarcar todas las sucursales al cambiar de rol
    document.querySelectorAll('input[name="nwSucursal"]').forEach(c=>c.checked=false);
    nwRenderModulos();
    nwRenderPermisos();
    // Ocultar/mostrar tab Descuentos según rol
    const _rolesConDesc2 = ['gerente','admin','cajero','vendedor'];
    document.querySelectorAll('.nw-tab').forEach(t=>{
      if(t.textContent.includes('Descuentos'))
        t.style.display = _rolesConDesc2.includes(rol) ? '' : 'none';
    });
  };

  function nwRenderModulos(){
    const rd = ROL_PERMISOS[nwRolSeleccionado]||{modulos:[]};
    const todos = ['caja','inventario','comercial','egresos','kpis','resultados','prebalance','configuracion'];
    const labels = {caja:'🏠 Caja',inventario:'📦 Inventario',comercial:'🧾 Comercial',egresos:'💸 Egresos',
      kpis:'📈 KPI\'s',resultados:'📊 Resultados',prebalance:'⚖️ Pre-Balance',configuracion:'⚙️ Config'};
    document.getElementById('nwModulosGrid').innerHTML = todos.map(m=>{
      const base = rd.modulos.includes(m);
      return `<div class="usr-modulo-item ${base?'on':''}" id="nwMod-${m}" style="${base?'background:var(--violet-soft,#EFF6FF); border-color:var(--violet); color:var(--violet);':''}" onclick="if(!${base})this.classList.toggle('on')" title="${base?'Incluido en el rol base':'Módulo extra'}">
        ${labels[m]||m}${base?'':' <span style="font-size:9px;">extra</span>'}
      </div>`;
    }).join('');
  }

  function nwRenderPermisos(){
    const permsData = [
      {id:'np-aplicarDescuento',   label:'Aplicar descuento manual', area:'Ventas y Caja', nota:''},
      {id:'np-solicitarAnulacion', label:'Solicitar anulación boleta', area:'Ventas y Caja', nota:'Autoriza: Admin'},
      {id:'np-crearCotizacion',    label:'Crear cotizaciones', area:'Ventas y Caja', nota:''},
      {id:'np-registrarMerma',     label:'Registrar mermas', area:'Inventario', nota:''},
      {id:'np-ingresarEgreso',     label:'Ingresar egresos', area:'Egresos y Reportes', nota:''},
      {id:'np-exportarInformes',   label:'Exportar informes', area:'Egresos y Reportes', nota:''},
      {id:'np-borrarRegistros',    label:'Borrar registros', area:'Egresos y Reportes', nota:'Autoriza: Gerente'},
    ];
    const grupos = [...new Set(permsData.map(p=>p.area))];
    document.getElementById('nwPermisosPanel').innerHTML = grupos.map(g=>`
      <div style="font-size:10.5px; font-weight:700; color:var(--muted); text-transform:uppercase; letter-spacing:.04em; margin:12px 0 8px;">${g}</div>
      ${permsData.filter(p=>p.area===g).map(p=>`
        <label class="usr-perm-row" style="display:flex; align-items:center; gap:10px; margin-bottom:8px; cursor:pointer;">
          <input type="checkbox" id="${p.id}" style="width:16px; height:16px; accent-color:var(--violet);">
          <span style="flex:1; font-size:13px;">${p.label}</span>
          ${p.nota ? `<span style="font-size:10px; padding:2px 7px; border-radius:10px; background:#FEF9C3; color:#854D0E;">${p.nota}</span>` : ''}
        </label>`).join('')}
    `).join('');
  }

  window.nwDescUpdate = function(){
    const v = parseInt(document.getElementById('nwDescSlider')?.value||0);
    const disp = document.getElementById('nwDescPctDisplay');
    const eqv  = document.getElementById('nwDescEquiv');
    if(disp) disp.innerHTML = `${v} <span>%</span>`;
    if(eqv)  eqv.innerHTML  = `Equivale a <b>$${Math.round(36538*v/100).toLocaleString('es-CL')}</b> sobre el ticket promedio de la tienda ($36.538)`;
  };

  window.crearUsuario = function(){
    const nombre = document.getElementById('nwNombre').value.trim();
    const rut    = document.getElementById('nwRut').value.trim();
    const email  = document.getElementById('nwEmail').value.trim();
    const fecha  = document.getElementById('nwFechaInicio').value;
    if(!nombre || !rut || !email || !fecha){
      alert('Completa al menos Nombre, RUT, Email y Fecha de inicio.'); return;
    }
    const detalle = document.getElementById('nwInicioDetalle').value.trim();
    const newId   = 'U' + String(Date.now()).slice(-4);
    const permisos = {};
    ['np-aplicarDescuento','np-solicitarAnulacion','np-crearCotizacion','np-registrarMerma',
     'np-ingresarEgreso','np-exportarInformes','np-borrarRegistros'].forEach(id=>{
       const key = id.replace('np-','');
       const el  = document.getElementById(id);
       permisos[key] = el ? el.checked : false;
    });
    const modulosExtra = Array.from(document.querySelectorAll('#nwModulosGrid .usr-modulo-item.on'))
      .map(el=>el.id.replace('nwMod-',''))
      .filter(m=>!(ROL_PERMISOS[nwRolSeleccionado]?.modulos||[]).includes(m));

    // Sucursales (solo para roles operativos)
    let nwSucursales = [], nwSucursalPrincipal = null;
    if(ROLES_CON_SUCURSAL.includes(nwRolSeleccionado)){
      const checks = document.querySelectorAll('input[name="nwSucursal"]:checked');
      nwSucursales = Array.from(checks).map(c=>c.value);
      nwSucursalPrincipal = nwSucursales[0] || null;
    }

    USUARIOS_MOCK.push({
      id: newId,
      nombre,
      rut,
      domicilio:          document.getElementById('nwDomicilio').value.trim(),
      email,
      telefono:           document.getElementById('nwTelefono').value.trim(),
      fechaInicio:        fecha,
      fechaNacimiento:    document.getElementById('nwFechaNacimiento').value || undefined,
      tipoContrato:       document.getElementById('nwTipoContrato').value,
      role:                nwRolSeleccionado,
      sucursales:         nwSucursales,
      sucursalPrincipal:  nwSucursalPrincipal,
      activo:             true,
      modulosExtra,
      permisos,
      descuentoMaxPct:    parseInt(document.getElementById('nwDescSlider').value)||0,
      descuentoMaxMonto:  parseFloat(document.getElementById('nwDescMonto')?.value||0)||0,
      historial:[{
        fecha:  new Date().toISOString(),
        tipo:   'inicio',
        evento: 'Incorporación al equipo',
        detalle: detalle || `Inicio como ${ROL_PERMISOS[nwRolSeleccionado]?.label||nwRolSeleccionado}.`,
        por:    CONFIG_EMPRESA.usuarioActual.name
      }]
    });

    closeModal('modalNuevoUsuario');
    renderCfgPanel(cfgSeccionActiva);
    // pequeño toast
    const t=document.createElement('div');
    t.style.cssText='position:fixed;bottom:32px;right:32px;background:#15803D;color:#fff;padding:12px 20px;border-radius:12px;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 4px 20px #0004;';
    t.textContent=`✅ ${nombre} fue agregado como ${ROL_PERMISOS[nwRolSeleccionado]?.label||nwRolSeleccionado}`;
    document.body.appendChild(t);
    setTimeout(()=>t.remove(),3500);
  };

  // ===================== NOTIFICACIONES CUMPLEAÑOS =====================
  function getCumpleanosHoy(){
    // Retorna usuarios activos que cumplen hoy o mañana
    const hoy = new Date();
    const manana = new Date(hoy); manana.setDate(hoy.getDate()+1);
    const fmt = d => `${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const hoyMD    = fmt(hoy);
    const mananaMD = fmt(manana);

    return USUARIOS_MOCK.filter(u=>u.activo && u.fechaNacimiento).map(u=>{
      const md = u.fechaNacimiento.slice(5); // MM-DD
      const nacYear = parseInt(u.fechaNacimiento.slice(0,4));
      const edad = hoy.getFullYear() - nacYear - (md > fmt(hoy) ? 1 : 0);
      if(md === hoyMD)    return {u, cuando:'hoy',   edad: hoy.getFullYear()-nacYear};
      if(md === mananaMD) return {u, cuando:'manana', edad: manana.getFullYear()-nacYear};
      return null;
    }).filter(Boolean);
  }

  function renderCumpleanosAlert(){
    const rol = CONFIG_EMPRESA.usuarioActual.role;
    if(!['gerente','admin'].includes(rol)) return '';
    const cumple = getCumpleanosHoy();
    if(!cumple.length) return '';

    return cumple.map(({u,cuando,edad})=>{
      const esHoy = cuando==='hoy';
      return `<div style="display:flex; align-items:center; gap:12px; padding:12px 16px; background:${esHoy?'#FFF7ED':'#FAFAFA'}; border:1.5px solid ${esHoy?'#FED7AA':'#E5E7EB'}; border-radius:12px; margin-bottom:8px;">
        <div style="font-size:28px; flex-shrink:0;">${esHoy?'🎂':'🎁'}</div>
        <div>
          <div style="font-size:13px; font-weight:700; color:var(--ink);">${u.name} cumple ${edad} años ${esHoy?'<span style="color:#EA580C; font-weight:800;">HOY</span>':'mañana'}</div>
          <div style="font-size:12px; color:var(--muted); margin-top:1px;">${esHoy?'¡No olvides felicitarlo/a!':'Recuerda felicitarlo/a mañana.'}</div>
        </div>
      </div>`;
    }).join('');
  }

  // ===================== MÓDULO INVENTARIO =====================

  let invSeccionActiva = 'mi-inventario';

  const INV_MENU = [
    {key:'mi-inventario',   icon:'📦', label:'Mi Inventario'},
    {key:'descuentos',      icon:'🏷️',  label:'Descuentos'},
    {key:'transferencias',  icon:'🔄',  label:'Transferencias'},
  ];

  const INV_CATS = [
    {name:'Calzado',        color:'#2563EB', productos:197, stock:2727, costo:87788546, pct:91.7},
    {name:'Vestuario Alto', color:'#16A34A', productos:128, stock:484,  costo:5706462,  pct:6.0},
    {name:'Vestuario Bajo', color:'#0891B2', productos:27,  stock:126,  costo:1210136,  pct:1.3},
    {name:'Accesorios',     color:'#4A6F8A', productos:32,  stock:127,  costo:1034066,  pct:1.1},
  ];

  const INV_PRODUCTOS = [
    {sku:'CAL-D3S-001-00', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.70, size:'34', stockC:6, stockT:6, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'35', stockC:3, stockT:3, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'36', stockC:0, stockT:0, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'37', stockC:0, stockT:0, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'38', stockC:2, stockT:2, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'39', stockC:8, stockT:8, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'40', stockC:29, stockT:29, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'41', stockC:27, stockT:27, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-08', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'42', stockC:22, stockT:22, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-09', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'43', stockC:29, stockT:29, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-10', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'44', stockC:18, stockT:18, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-001-11', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'45', stockC:12, stockT:12, name:'Avocco Trail Vento Andes'},
    {sku:'CAL-D3S-002-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'39', stockC:17, stockT:17, name:'Avocco® Trail Vento Jaguar Carbon™'},
    {sku:'CAL-D3S-002-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'40', stockC:27, stockT:27, name:'Avocco® Trail Vento Jaguar Carbon™'},
    {sku:'CAL-D3S-002-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'41', stockC:20, stockT:20, name:'Avocco® Trail Vento Jaguar Carbon™'},
    {sku:'CAL-D3S-002-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'42', stockC:13, stockT:13, name:'Avocco® Trail Vento Jaguar Carbon™'},
    {sku:'CAL-D3S-002-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'43', stockC:23, stockT:23, name:'Avocco® Trail Vento Jaguar Carbon™'},
    {sku:'CAL-D3S-002-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'44', stockC:14, stockT:14, name:'Avocco® Trail Vento Jaguar Carbon™'},
    {sku:'CAL-D3S-002-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'45', stockC:6, stockT:6, name:'Avocco® Trail Vento Jaguar Carbon™'},
    {sku:'CAL-D3S-003-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'35', stockC:1, stockT:1, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'36', stockC:1, stockT:1, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'37', stockC:0, stockT:0, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'38', stockC:0, stockT:0, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'39', stockC:13, stockT:13, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'40', stockC:24, stockT:24, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'41', stockC:30, stockT:30, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-08', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'42', stockC:16, stockT:16, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-09', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'43', stockC:21, stockT:21, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-10', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'44', stockC:18, stockT:18, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-D3S-003-11', brand:'D3SI', cat:'Calzado', costo:37000, precio:99900, markup:2.7, size:'45', stockC:13, stockT:13, name:'Avocco® Trail Vento Patriot Carbon™'},
    {sku:'CAL-KAN-001-01', brand:'KANNU', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'NEGRO', stockC:1, stockT:1, name:'BANDANA'},
    {sku:'CAL-KAN-001-02', brand:'KANNU', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'NARANJO MEDIO', stockC:2, stockT:2, name:'BANDANA'},
    {sku:'CAL-KAN-001-03', brand:'KANNU', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'CELESTE', stockC:2, stockT:2, name:'BANDANA'},
    {sku:'CAL-KAN-001-04', brand:'KANNU', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'BEIGE MEDIO', stockC:2, stockT:2, name:'BANDANA'},
    {sku:'CAL-KAN-001-05', brand:'KANNU', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'MORADO', stockC:2, stockT:2, name:'BANDANA'},
    {sku:'ACC-GNO-001-01', brand:'Gnomo', cat:'Accesorios', costo:12600, precio:26990, markup:2.14, size:'Multicolor', stockC:0, stockT:0, name:'Banano Albar 3L'},
    {sku:'ACC-GNO-001-02', brand:'Gnomo', cat:'Accesorios', costo:12600, precio:26990, markup:2.14, size:'Multicolor blue', stockC:1, stockT:1, name:'Banano Albar 3L'},
    {sku:'ACC-DOI-001-01', brand:'Doite', cat:'Accesorios', costo:4618, precio:11990, markup:2.6, size:'stadium', stockC:2, stockT:2, name:'Banano Doite'},
    {sku:'ACC-DOI-001-02', brand:'Doite', cat:'Accesorios', costo:4618, precio:11990, markup:2.6, size:'Argus', stockC:4, stockT:4, name:'Banano Doite'},
    {sku:'ACC-GNO-002-01', brand:'Gnomo', cat:'Accesorios', costo:10079, precio:21990, markup:2.18, size:'multicolor', stockC:1, stockT:1, name:'Banano Kazbu'},
    {sku:'ACC-GNO-002-02', brand:'Gnomo', cat:'Accesorios', costo:10079, precio:21990, markup:2.18, size:'azul', stockC:0, stockT:0, name:'Banano Kazbu'},
    {sku:'ACC-MOR-001-01', brand:'Mormaii', cat:'Accesorios', costo:11000, precio:24990, markup:2.27, size:'Frontal', stockC:2, stockT:2, name:'Banano Moramii'},
    {sku:'ACC-MOR-001-02', brand:'Mormaii', cat:'Accesorios', costo:11000, precio:24990, markup:2.27, size:'Cruzado', stockC:2, stockT:2, name:'Banano Moramii'},
    {sku:'ACC-OTR-001-01', brand:'Otro', cat:'Accesorios', costo:5900, precio:16990, markup:2.88, size:'Rojo', stockC:5, stockT:5, name:'Banano Trail Kannu 1.5 LT'},
    {sku:'ACC-OTR-001-02', brand:'Otro', cat:'Accesorios', costo:5900, precio:16990, markup:2.88, size:'Negro', stockC:0, stockT:0, name:'Banano Trail Kannu 1.5 LT'},
    {sku:'CAL-KAN-002-01', brand:'Kannu', cat:'Calzado', costo:2710, precio:6990, markup:2.58, size:'Azul', stockC:0, stockT:0, name:'Bandana Coolmax Kannu'},
    {sku:'CAL-KAN-002-02', brand:'Kannu', cat:'Calzado', costo:2710, precio:6990, markup:2.58, size:'Cafe medio', stockC:0, stockT:0, name:'Bandana Coolmax Kannu'},
    {sku:'CAL-KAN-002-03', brand:'Kannu', cat:'Calzado', costo:2710, precio:6990, markup:2.58, size:'Turquesa', stockC:0, stockT:0, name:'Bandana Coolmax Kannu'},
    {sku:'CAL-KAN-002-04', brand:'Kannu', cat:'Calzado', costo:2710, precio:6990, markup:2.58, size:'Rosado', stockC:0, stockT:0, name:'Bandana Coolmax Kannu'},
    {sku:'CAL-KAN-002-05', brand:'Kannu', cat:'Calzado', costo:2710, precio:6990, markup:2.58, size:'Azul marino', stockC:0, stockT:0, name:'Bandana Coolmax Kannu'},
    {sku:'ACC-OTR-002-01', brand:'Otro', cat:'Accesorios', costo:10079, precio:22990, markup:2.28, size:'Billetera Inoch', stockC:3, stockT:3, name:'Billetera Gnomo'},
    {sku:'ACC-OTR-002-02', brand:'Otro', cat:'Accesorios', costo:10079, precio:22990, markup:2.28, size:'Tarjetero Cilibir', stockC:1, stockT:1, name:'Billetera Gnomo'},
    {sku:'ACC-OTR-002-03', brand:'Otro', cat:'Accesorios', costo:10079, precio:22990, markup:2.28, size:'Billetera Cuero Gnomo Cafe & Negra', stockC:31, stockT:31, name:'Billetera Gnomo'},
    {sku:'CAL-PUM-001-01', brand:'Puma', cat:'Calzado', costo:19438, precio:34988, markup:1.8, size:'U', stockC:2, stockT:2, name:'Bolso Puma Deportivo'},
    {sku:'CAL-OTR-002-01', brand:'Otro', cat:'Calzado', costo:4800, precio:9990, markup:2.08, size:'Verde Agua', stockC:12, stockT:12, name:'Botella 1 litro Tritan'},
    {sku:'CAL-OTR-002-02', brand:'Otro', cat:'Calzado', costo:4800, precio:9990, markup:2.08, size:'Negra', stockC:9, stockT:9, name:'Botella 1 litro Tritan'},
    {sku:'CAL-OTR-003-01', brand:'Otro', cat:'Calzado', costo:7990, precio:15990, markup:2.0, size:'U Negra', stockC:8, stockT:8, name:'Botella 750ml Kannu'},
    {sku:'CAL-OTR-003-02', brand:'Otro', cat:'Calzado', costo:7990, precio:15990, markup:2.0, size:'U Blanca', stockC:10, stockT:10, name:'Botella 750ml Kannu'},
    {sku:'CAL-GNO-001-01', brand:'Gnomo', cat:'Calzado', costo:12600, precio:24990, markup:1.98, size:'Azul', stockC:0, stockT:0, name:'Botella Termica 651 Gnomo'},
    {sku:'CAL-GNO-001-02', brand:'Gnomo', cat:'Calzado', costo:12600, precio:24990, markup:1.98, size:'Celeste', stockC:0, stockT:0, name:'Botella Termica 651 Gnomo'},
    {sku:'CAL-KAN-003-01', brand:'KANNU', cat:'Calzado', costo:14100, precio:28990, markup:2.06, size:'M', stockC:1, stockT:1, name:'CAMISA FITZ ROY KHAKI OSCURO'},
    {sku:'CAL-KAN-003-02', brand:'KANNU', cat:'Calzado', costo:14100, precio:28990, markup:2.06, size:'L', stockC:0, stockT:0, name:'CAMISA FITZ ROY KHAKI OSCURO'},
    {sku:'CAL-KAN-003-03', brand:'KANNU', cat:'Calzado', costo:14100, precio:28990, markup:2.06, size:'XL', stockC:0, stockT:0, name:'CAMISA FITZ ROY KHAKI OSCURO'},
    {sku:'CAL-OTR-004-01', brand:'Otro', cat:'Calzado', costo:4200, precio:9990, markup:2.38, size:'sur m1', stockC:1, stockT:1, name:'Calcentin Invisible Mormaii'},
    {sku:'CAL-OTR-004-02', brand:'Otro', cat:'Calzado', costo:4200, precio:9990, markup:2.38, size:'sur 2', stockC:1, stockT:1, name:'Calcentin Invisible Mormaii'},
    {sku:'CAL-OTR-004-03', brand:'Otro', cat:'Calzado', costo:4200, precio:9990, markup:2.38, size:'Sur 1', stockC:1, stockT:1, name:'Calcentin Invisible Mormaii'},
    {sku:'CAL-CAT-001-01', brand:'Caterpillar', cat:'Calzado', costo:7500, precio:19990, markup:2.67, size:'TRIPACK BLANCO', stockC:0, stockT:0, name:'Calcentines Caterpillar'},
    {sku:'CAL-CAT-001-02', brand:'Caterpillar', cat:'Calzado', costo:7500, precio:19990, markup:2.67, size:'ML- NEGRO 1 PAR', stockC:1, stockT:1, name:'Calcentines Caterpillar'},
    {sku:'CAL-CAT-001-03', brand:'Caterpillar', cat:'Calzado', costo:7500, precio:19990, markup:2.67, size:'M-L GRIS 1 PAR', stockC:2, stockT:2, name:'Calcentines Caterpillar'},
    {sku:'CAL-CAT-001-04', brand:'Caterpillar', cat:'Calzado', costo:7500, precio:19990, markup:2.67, size:'TRIPACK GRIS OSCURO', stockC:1, stockT:1, name:'Calcentines Caterpillar'},
    {sku:'VBJ-OTR-001-01', brand:'Otro', cat:'Vestuario Bajo', costo:5453, precio:18990, markup:3.48, size:'3 Pack Ellus Largo Diseño', stockC:4, stockT:4, name:'Calcetin 3Pack'},
    {sku:'VBJ-OTR-001-02', brand:'Otro', cat:'Vestuario Bajo', costo:5453, precio:18990, markup:3.48, size:'3 Pack Calcetin Lineas Ellus', stockC:5, stockT:5, name:'Calcetin 3Pack'},
    {sku:'VBJ-OTR-001-03', brand:'Otro', cat:'Vestuario Bajo', costo:5453, precio:18990, markup:3.48, size:'Tricolor', stockC:5, stockT:5, name:'Calcetin 3Pack'},
    {sku:'VBJ-OTR-002-01', brand:'Otro', cat:'Vestuario Bajo', costo:5541, precio:16990, markup:3.07, size:'Largo L/XL', stockC:1, stockT:1, name:'Calcetin 3Pack Gnomo'},
    {sku:'VBJ-OTR-002-02', brand:'Otro', cat:'Vestuario Bajo', costo:5541, precio:16990, markup:3.07, size:'Largo S/M', stockC:0, stockT:0, name:'Calcetin 3Pack Gnomo'},
    {sku:'VBJ-OTR-002-03', brand:'Otro', cat:'Vestuario Bajo', costo:5541, precio:16990, markup:3.07, size:'Corto S/M', stockC:0, stockT:0, name:'Calcetin 3Pack Gnomo'},
    {sku:'VBJ-OTR-002-04', brand:'Otro', cat:'Vestuario Bajo', costo:5541, precio:16990, markup:3.07, size:'CortoL/XL', stockC:0, stockT:0, name:'Calcetin 3Pack Gnomo'},
    {sku:'VBJ-MOR-001-01', brand:'Mormaii', cat:'Vestuario Bajo', costo:4500, precio:16990, markup:3.78, size:'40-45', stockC:3, stockT:3, name:'Calcetin tricolor Mormaii'},
    {sku:'VBJ-MOR-002-01', brand:'Mormaii', cat:'Vestuario Bajo', costo:5000, precio:15990, markup:3.2, size:'blanco', stockC:3, stockT:3, name:'Calcetines tripack'},
    {sku:'VBJ-MOR-002-02', brand:'Mormaii', cat:'Vestuario Bajo', costo:5000, precio:15990, markup:3.2, size:'negro', stockC:4, stockT:4, name:'Calcetines tripack'},
    {sku:'CAL-HUS-001-01', brand:'Hush Puppies', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'39', stockC:0, stockT:0, name:'Calzado Vicuña Hush Puppies'},
    {sku:'CAL-HUS-001-02', brand:'Hush Puppies', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'40', stockC:1, stockT:1, name:'Calzado Vicuña Hush Puppies'},
    {sku:'CAL-NOR-001-01', brand:'Norseg', cat:'Calzado', costo:19990, precio:37990, markup:1.9, size:'39', stockC:1, stockT:1, name:'Calzado seguridad Norseg'},
    {sku:'CAL-KIV-001-01', brand:'Kivul', cat:'Calzado', costo:7000, precio:34990, markup:5.0, size:'Celeste -  M', stockC:1, stockT:1, name:'Camisa Kivul Manga Corta'},
    {sku:'CAL-KIV-001-02', brand:'Kivul', cat:'Calzado', costo:7000, precio:34990, markup:5.0, size:'Verde - S', stockC:1, stockT:1, name:'Camisa Kivul Manga Corta'},
    {sku:'CAL-KIV-001-03', brand:'Kivul', cat:'Calzado', costo:7000, precio:34990, markup:5.0, size:'Verde - L', stockC:2, stockT:2, name:'Camisa Kivul Manga Corta'},
    {sku:'CAL-KIV-001-04', brand:'Kivul', cat:'Calzado', costo:7000, precio:34990, markup:5.0, size:'Verde - M', stockC:3, stockT:3, name:'Camisa Kivul Manga Corta'},
    {sku:'CAL-KIV-001-05', brand:'Kivul', cat:'Calzado', costo:7000, precio:34990, markup:5.0, size:'Celeste - XL', stockC:2, stockT:2, name:'Camisa Kivul Manga Corta'},
    {sku:'CAL-KIV-001-06', brand:'Kivul', cat:'Calzado', costo:7000, precio:34990, markup:5.0, size:'Celeste - L', stockC:1, stockT:1, name:'Camisa Kivul Manga Corta'},
    {sku:'CAL-KOS-001-01', brand:'Kostumo', cat:'Calzado', costo:7000, precio:29990, markup:4.28, size:'Verde Olivo - S', stockC:0, stockT:0, name:'Camisa Kostumo Manga Corta'},
    {sku:'CAL-KOS-001-02', brand:'Kostumo', cat:'Calzado', costo:7000, precio:29990, markup:4.28, size:'Rosado - S', stockC:2, stockT:2, name:'Camisa Kostumo Manga Corta'},
    {sku:'CAL-KOS-001-03', brand:'Kostumo', cat:'Calzado', costo:7000, precio:29990, markup:4.28, size:'Rosado - M', stockC:3, stockT:3, name:'Camisa Kostumo Manga Corta'},
    {sku:'CAL-ZAR-001-01', brand:'Zara', cat:'Calzado', costo:11500, precio:37990, markup:3.3, size:'Camiza Azul Corta', stockC:1, stockT:1, name:'Camisa Manga Corta Zara'},
    {sku:'CAL-POT-001-01', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'XL  -  Celeste 571', stockC:2, stockT:2, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-02', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'XL  - verde 512', stockC:2, stockT:2, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-03', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'2XL  -  Celeste 571', stockC:0, stockT:0, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-04', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'m  -  Celeste 571', stockC:1, stockT:1, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-05', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'S - verde 512', stockC:1, stockT:1, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-06', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'M - verde 512', stockC:2, stockT:2, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-07', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'S -  Celeste 571', stockC:1, stockT:1, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-08', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'L - verde 512', stockC:1, stockT:1, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-09', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'2XL - verde 512', stockC:0, stockT:0, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-POT-001-10', brand:'Potros', cat:'Calzado', costo:8950, precio:19990, markup:2.23, size:'L -  Celeste 571', stockC:0, stockT:0, name:'Camisa Potros Manga corta Edimburgo'},
    {sku:'CAL-VAN-001-01', brand:'Van Heusen', cat:'Calzado', costo:12990, precio:24990, markup:1.92, size:'M 34-35', stockC:1, stockT:1, name:'Camisa Van Heusen'},
    {sku:'CAL-OTR-005-01', brand:'Otro', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'10', stockC:1, stockT:1, name:'Camisa blanca colegio'},
    {sku:'CAL-OTR-005-02', brand:'Otro', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'37', stockC:1, stockT:1, name:'Camisa blanca colegio'},
    {sku:'CAL-OTR-006-01', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'2XL - ROJA 554', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-02', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'XL', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-03', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'M', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-04', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'L', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-05', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'L', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-06', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'XL', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-07', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'XL', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-08', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'L', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-09', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'M- AZUL 579', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-10', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'S - KAKI 592', stockC:0, stockT:0, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-11', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'M-OLIVA', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-12', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'2XL - KAKI 592', stockC:0, stockT:0, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-006-13', brand:'Otro', cat:'Calzado', costo:9350, precio:22490, markup:2.41, size:'2XL - AZUL 579', stockC:1, stockT:1, name:'Camisa mcGregor cuadrille'},
    {sku:'CAL-OTR-007-01', brand:'Otro', cat:'Calzado', costo:9235, precio:49990, markup:5.41, size:'U', stockC:8, stockT:8, name:'Carpa 4 Personas marca Kimber'},
    {sku:'CAL-KIM-001-01', brand:'Kimber', cat:'Calzado', costo:42008, precio:109990, markup:2.62, size:'U', stockC:0, stockT:0, name:'Carpa 8 Personas marca Kimber'},
    {sku:'CAL-SOV-001-01', brand:'Soviet', cat:'Calzado', costo:11000, precio:59990, markup:5.45, size:'L', stockC:2, stockT:2, name:'Chaqueta Chiporro Soviet'},
    {sku:'CAL-SOV-001-02', brand:'Soviet', cat:'Calzado', costo:11000, precio:59990, markup:5.45, size:'XL', stockC:0, stockT:0, name:'Chaqueta Chiporro Soviet'},
    {sku:'CAL-OTR-008-01', brand:'Otro', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'U', stockC:1, stockT:1, name:'Cinturon mujer'},
    {sku:'CAL-PUE-001-01', brand:'Pueller', cat:'Calzado', costo:5000, precio:9990, markup:2.0, size:'caja roja campsor', stockC:1, stockT:1, name:'Cocinilla Pueller'},
    {sku:'CAL-PUE-001-02', brand:'Pueller', cat:'Calzado', costo:5000, precio:9990, markup:2.0, size:'Mini cocinilla caja roja campsor muy pequeña', stockC:1, stockT:1, name:'Cocinilla Pueller'},
    {sku:'CAL-PUE-001-03', brand:'Pueller', cat:'Calzado', costo:5000, precio:9990, markup:2.0, size:'Caja naranja cuadrada', stockC:2, stockT:2, name:'Cocinilla Pueller'},
    {sku:'CAL-AVE-001-01', brand:'Avenli', cat:'Calzado', costo:15000, precio:24990, markup:1.67, size:'1 plaza camping', stockC:1, stockT:1, name:'Colchon Inflable 1 plaza'},
    {sku:'CAL-KIM-002-01', brand:'Kimber', cat:'Calzado', costo:3000, precio:6990, markup:2.33, size:'U', stockC:1, stockT:1, name:'Colchoneta camping'},
    {sku:'CAL-D3S-004-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:87990, markup:2.38, size:'39', stockC:16, stockT:16, name:'D3SI Outdoor Queulat Vantablack Hiking'},
    {sku:'CAL-D3S-004-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:87990, markup:2.38, size:'40', stockC:9, stockT:9, name:'D3SI Outdoor Queulat Vantablack Hiking'},
    {sku:'CAL-D3S-004-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:87990, markup:2.38, size:'41', stockC:0, stockT:0, name:'D3SI Outdoor Queulat Vantablack Hiking'},
    {sku:'CAL-D3S-004-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:87990, markup:2.38, size:'42', stockC:0, stockT:0, name:'D3SI Outdoor Queulat Vantablack Hiking'},
    {sku:'CAL-D3S-004-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:87990, markup:2.38, size:'43', stockC:0, stockT:0, name:'D3SI Outdoor Queulat Vantablack Hiking'},
    {sku:'CAL-D3S-004-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:87990, markup:2.38, size:'44', stockC:0, stockT:0, name:'D3SI Outdoor Queulat Vantablack Hiking'},
    {sku:'CAL-D3S-004-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:87990, markup:2.38, size:'45', stockC:0, stockT:0, name:'D3SI Outdoor Queulat Vantablack Hiking'},
    {sku:'CAL-D3S-005-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:88900, markup:2.4, size:'39', stockC:27, stockT:27, name:'D3SI ® Fitz Roy Greenland Impermable.'},
    {sku:'CAL-D3S-005-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:88900, markup:2.4, size:'40', stockC:23, stockT:23, name:'D3SI ® Fitz Roy Greenland Impermable.'},
    {sku:'CAL-D3S-005-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:88900, markup:2.4, size:'41', stockC:11, stockT:11, name:'D3SI ® Fitz Roy Greenland Impermable.'},
    {sku:'CAL-D3S-005-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:88900, markup:2.4, size:'42', stockC:3, stockT:3, name:'D3SI ® Fitz Roy Greenland Impermable.'},
    {sku:'CAL-D3S-005-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:88900, markup:2.4, size:'43', stockC:20, stockT:20, name:'D3SI ® Fitz Roy Greenland Impermable.'},
    {sku:'CAL-D3S-005-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:88900, markup:2.4, size:'44', stockC:16, stockT:16, name:'D3SI ® Fitz Roy Greenland Impermable.'},
    {sku:'CAL-D3S-005-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:88900, markup:2.4, size:'45', stockC:2, stockT:2, name:'D3SI ® Fitz Roy Greenland Impermable.'},
    {sku:'CAL-D3S-006-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'36', stockC:28, stockT:28, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'37', stockC:32, stockT:32, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'38', stockC:34, stockT:34, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'39', stockC:28, stockT:28, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'40', stockC:32, stockT:32, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'41', stockC:12, stockT:12, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'42', stockC:7, stockT:7, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-08', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'43', stockC:23, stockT:23, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-09', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'44', stockC:16, stockT:16, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-006-10', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'45', stockC:8, stockT:8, name:'D3SI ® Provincia Brown'},
    {sku:'CAL-D3S-007-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'36', stockC:16, stockT:16, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'37', stockC:1, stockT:1, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'38', stockC:1, stockT:1, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'39', stockC:1, stockT:1, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'40', stockC:25, stockT:25, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'41', stockC:42, stockT:42, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'42', stockC:23, stockT:23, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-08', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'43', stockC:22, stockT:22, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-09', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'44', stockC:17, stockT:17, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-007-10', brand:'D3SI', cat:'Calzado', costo:37000, precio:86990, markup:2.35, size:'45', stockC:9, stockT:9, name:'D3SI® La Fusta Outdoor Senderismo Trekking'},
    {sku:'CAL-D3S-008-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:89900, markup:2.43, size:'36', stockC:91, stockT:91, name:'D3SI® Laniakea'},
    {sku:'CAL-D3S-008-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:89900, markup:2.43, size:'37', stockC:69, stockT:69, name:'D3SI® Laniakea'},
    {sku:'CAL-D3S-008-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:89900, markup:2.43, size:'38', stockC:36, stockT:36, name:'D3SI® Laniakea'},
    {sku:'CAL-D3S-008-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:89900, markup:2.43, size:'39', stockC:86, stockT:86, name:'D3SI® Laniakea'},
    {sku:'CAL-D3S-008-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:89900, markup:2.43, size:'40', stockC:104, stockT:104, name:'D3SI® Laniakea'},
    {sku:'CAL-D3S-009-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:87900, markup:2.38, size:'39', stockC:39, stockT:39, name:'D3SI® Outdoor Escultor Vibram'},
    {sku:'CAL-D3S-009-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:87900, markup:2.38, size:'40', stockC:172, stockT:172, name:'D3SI® Outdoor Escultor Vibram'},
    {sku:'CAL-D3S-009-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:87900, markup:2.38, size:'41', stockC:100, stockT:100, name:'D3SI® Outdoor Escultor Vibram'},
    {sku:'CAL-D3S-009-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:87900, markup:2.38, size:'42', stockC:73, stockT:73, name:'D3SI® Outdoor Escultor Vibram'},
    {sku:'CAL-D3S-009-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:87900, markup:2.38, size:'43', stockC:34, stockT:34, name:'D3SI® Outdoor Escultor Vibram'},
    {sku:'CAL-D3S-009-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:87900, markup:2.38, size:'44', stockC:0, stockT:0, name:'D3SI® Outdoor Escultor Vibram'},
    {sku:'CAL-D3S-010-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:79990, markup:2.16, size:'36', stockC:26, stockT:26, name:'D3SI® Outdoor Fitz Roy Fucsia Waterproof Trekking'},
    {sku:'CAL-D3S-010-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:79990, markup:2.16, size:'37', stockC:16, stockT:16, name:'D3SI® Outdoor Fitz Roy Fucsia Waterproof Trekking'},
    {sku:'CAL-D3S-010-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:79990, markup:2.16, size:'38', stockC:12, stockT:12, name:'D3SI® Outdoor Fitz Roy Fucsia Waterproof Trekking'},
    {sku:'CAL-D3S-010-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:79990, markup:2.16, size:'39', stockC:34, stockT:34, name:'D3SI® Outdoor Fitz Roy Fucsia Waterproof Trekking'},
    {sku:'CAL-D3S-010-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:79990, markup:2.16, size:'40', stockC:22, stockT:22, name:'D3SI® Outdoor Fitz Roy Fucsia Waterproof Trekking'},
    {sku:'CAL-D3S-011-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:83300, markup:2.25, size:'39', stockC:4, stockT:4, name:'D3SI® Outdoor Icalma Impermeable'},
    {sku:'CAL-D3S-011-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:83300, markup:2.25, size:'40', stockC:1, stockT:1, name:'D3SI® Outdoor Icalma Impermeable'},
    {sku:'CAL-D3S-011-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:83300, markup:2.25, size:'41', stockC:1, stockT:1, name:'D3SI® Outdoor Icalma Impermeable'},
    {sku:'CAL-D3S-011-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:83300, markup:2.25, size:'42', stockC:0, stockT:0, name:'D3SI® Outdoor Icalma Impermeable'},
    {sku:'CAL-D3S-011-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:83300, markup:2.25, size:'43', stockC:1, stockT:1, name:'D3SI® Outdoor Icalma Impermeable'},
    {sku:'CAL-D3S-011-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:83300, markup:2.25, size:'44', stockC:1, stockT:1, name:'D3SI® Outdoor Icalma Impermeable'},
    {sku:'CAL-D3S-012-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'36', stockC:30, stockT:30, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'37', stockC:37, stockT:37, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'38', stockC:33, stockT:33, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'39', stockC:20, stockT:20, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'40', stockC:27, stockT:27, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'41', stockC:17, stockT:17, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'42', stockC:3, stockT:3, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-08', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'43', stockC:15, stockT:15, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-09', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'44', stockC:8, stockT:8, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-012-10', brand:'D3SI', cat:'Calzado', costo:37000, precio:84990, markup:2.3, size:'45', stockC:5, stockT:5, name:'D3SI® Outdoor Provincia Marine Impermeable'},
    {sku:'CAL-D3S-013-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:85990, markup:2.32, size:'36', stockC:0, stockT:0, name:'D3SI® Outdoor Queulat Fucsia Waterproof'},
    {sku:'CAL-D3S-013-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:85990, markup:2.32, size:'37', stockC:1, stockT:1, name:'D3SI® Outdoor Queulat Fucsia Waterproof'},
    {sku:'CAL-D3S-013-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:85990, markup:2.32, size:'38', stockC:0, stockT:0, name:'D3SI® Outdoor Queulat Fucsia Waterproof'},
    {sku:'CAL-D3S-013-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:85990, markup:2.32, size:'39', stockC:13, stockT:13, name:'D3SI® Outdoor Queulat Fucsia Waterproof'},
    {sku:'CAL-D3S-013-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:85990, markup:2.32, size:'40', stockC:7, stockT:7, name:'D3SI® Outdoor Queulat Fucsia Waterproof'},
    {sku:'CAL-D3S-014-01', brand:'D3SI', cat:'Calzado', costo:37000, precio:83400, markup:2.25, size:'39', stockC:23, stockT:23, name:'D3SI® Zapatilla Fitz Roy Vantablack'},
    {sku:'CAL-D3S-014-02', brand:'D3SI', cat:'Calzado', costo:37000, precio:83400, markup:2.25, size:'40', stockC:16, stockT:16, name:'D3SI® Zapatilla Fitz Roy Vantablack'},
    {sku:'CAL-D3S-014-03', brand:'D3SI', cat:'Calzado', costo:37000, precio:83400, markup:2.25, size:'41', stockC:0, stockT:0, name:'D3SI® Zapatilla Fitz Roy Vantablack'},
    {sku:'CAL-D3S-014-04', brand:'D3SI', cat:'Calzado', costo:37000, precio:83400, markup:2.25, size:'42', stockC:0, stockT:0, name:'D3SI® Zapatilla Fitz Roy Vantablack'},
    {sku:'CAL-D3S-014-05', brand:'D3SI', cat:'Calzado', costo:37000, precio:83400, markup:2.25, size:'43', stockC:16, stockT:16, name:'D3SI® Zapatilla Fitz Roy Vantablack'},
    {sku:'CAL-D3S-014-06', brand:'D3SI', cat:'Calzado', costo:37000, precio:83400, markup:2.25, size:'44', stockC:3, stockT:3, name:'D3SI® Zapatilla Fitz Roy Vantablack'},
    {sku:'CAL-D3S-014-07', brand:'D3SI', cat:'Calzado', costo:37000, precio:83400, markup:2.25, size:'45', stockC:2, stockT:2, name:'D3SI® Zapatilla Fitz Roy Vantablack'},
    {sku:'CAL-OTR-009-01', brand:'Otro', cat:'Calzado', costo:2500, precio:4990, markup:2.0, size:'16 - gris', stockC:1, stockT:1, name:'Falda colegio niña'},
    {sku:'CAL-OTR-009-02', brand:'Otro', cat:'Calzado', costo:2500, precio:4990, markup:2.0, size:'12 - gris', stockC:1, stockT:1, name:'Falda colegio niña'},
    {sku:'CAL-OTR-009-03', brand:'Otro', cat:'Calzado', costo:2500, precio:4990, markup:2.0, size:'S - escocesa', stockC:1, stockT:1, name:'Falda colegio niña'},
    {sku:'ACC-KAN-001-01', brand:'KANNU', cat:'Accesorios', costo:9500, precio:18990, markup:2.0, size:'XL', stockC:1, stockT:1, name:'GUANTES'},
    {sku:'ACC-KAN-001-02', brand:'KANNU', cat:'Accesorios', costo:9500, precio:18990, markup:2.0, size:'L', stockC:1, stockT:1, name:'GUANTES'},
    {sku:'ACC-KAN-001-03', brand:'KANNU', cat:'Accesorios', costo:9500, precio:18990, markup:2.0, size:'M', stockC:1, stockT:1, name:'GUANTES'},
    {sku:'ACC-KAN-001-04', brand:'KANNU', cat:'Accesorios', costo:9500, precio:18990, markup:2.0, size:'M', stockC:1, stockT:1, name:'GUANTES'},
    {sku:'ACC-KAN-001-05', brand:'KANNU', cat:'Accesorios', costo:9500, precio:18990, markup:2.0, size:'S', stockC:1, stockT:1, name:'GUANTES'},
    {sku:'ACC-KAN-001-06', brand:'KANNU', cat:'Accesorios', costo:9500, precio:18990, markup:2.0, size:'S', stockC:0, stockT:0, name:'GUANTES'},
    {sku:'ACC-KAN-001-07', brand:'KANNU', cat:'Accesorios', costo:9500, precio:18990, markup:2.0, size:'XL', stockC:0, stockT:0, name:'GUANTES'},
    {sku:'CAL-OTR-010-01', brand:'Otro', cat:'Calzado', costo:1000, precio:2500, markup:2.5, size:'400ML', stockC:12, stockT:12, name:'Gas Cartucho Camping'},
    {sku:'ACC-OTR-003-01', brand:'Otro', cat:'Accesorios', costo:6000, precio:19990, markup:3.33, size:'Morado', stockC:2, stockT:2, name:'Gorro Invierno'},
    {sku:'ACC-OTR-003-02', brand:'Otro', cat:'Accesorios', costo:6000, precio:19990, markup:3.33, size:'DC - negro bandido', stockC:0, stockT:0, name:'Gorro Invierno'},
    {sku:'ACC-OTR-003-03', brand:'Otro', cat:'Accesorios', costo:6000, precio:19990, markup:3.33, size:'Andesgear Multicolor', stockC:3, stockT:3, name:'Gorro Invierno'},
    {sku:'ACC-OTR-003-04', brand:'Otro', cat:'Accesorios', costo:6000, precio:19990, markup:3.33, size:'DC - Verde', stockC:2, stockT:2, name:'Gorro Invierno'},
    {sku:'ACC-OTR-003-05', brand:'Otro', cat:'Accesorios', costo:6000, precio:19990, markup:3.33, size:'DC - negro', stockC:0, stockT:0, name:'Gorro Invierno'},
    {sku:'ACC-OTR-004-01', brand:'Otro', cat:'Accesorios', costo:8300, precio:16990, markup:2.05, size:'S-M Gris oscuro', stockC:1, stockT:1, name:'Gorro Pescador Sun Hat Kannu'},
    {sku:'ACC-OTR-004-02', brand:'Otro', cat:'Accesorios', costo:8300, precio:16990, markup:2.05, size:'L-XL Beige medio', stockC:1, stockT:1, name:'Gorro Pescador Sun Hat Kannu'},
    {sku:'ACC-OTR-004-03', brand:'Otro', cat:'Accesorios', costo:8300, precio:16990, markup:2.05, size:'L-XL Gris oscuro', stockC:0, stockT:0, name:'Gorro Pescador Sun Hat Kannu'},
    {sku:'ACC-OTR-004-04', brand:'Otro', cat:'Accesorios', costo:8300, precio:16990, markup:2.05, size:'S-M Beige medio', stockC:3, stockT:3, name:'Gorro Pescador Sun Hat Kannu'},
    {sku:'CAL-LEV-001-01', brand:'Levis', cat:'Calzado', costo:15124, precio:59990, markup:3.97, size:'32x32', stockC:1, stockT:1, name:'Jean 514 Straight Levis'},
    {sku:'CAL-LEV-002-01', brand:'Levis', cat:'Calzado', costo:10916, precio:69990, markup:6.41, size:'30x32', stockC:0, stockT:0, name:'Jeans 505 Regular Levis'},
    {sku:'CAL-LEV-003-01', brand:'Levis', cat:'Calzado', costo:15880, precio:62990, markup:3.97, size:'32x32', stockC:1, stockT:1, name:'Jeans 514 Blue Wor Levis'},
    {sku:'CAL-LEV-004-01', brand:'Levis', cat:'Calzado', costo:10916, precio:62990, markup:5.77, size:'31x30', stockC:1, stockT:1, name:'Jeans 514 Straight Levis'},
    {sku:'CAL-LEV-005-01', brand:'Levis', cat:'Calzado', costo:21173, precio:62990, markup:2.98, size:'30x32', stockC:0, stockT:0, name:'Jeans 514 Straight Stonewash Levis'},
    {sku:'CAL-POT-002-01', brand:'Potros', cat:'Calzado', costo:12000, precio:29990, markup:2.5, size:'52 color 009', stockC:2, stockT:2, name:'Jeans Basico Regular Fit Monaco'},
    {sku:'CAL-POT-002-02', brand:'Potros', cat:'Calzado', costo:12000, precio:29990, markup:2.5, size:'50 color 004', stockC:1, stockT:1, name:'Jeans Basico Regular Fit Monaco'},
    {sku:'CAL-POT-002-03', brand:'Potros', cat:'Calzado', costo:12000, precio:29990, markup:2.5, size:'50 color 009', stockC:2, stockT:2, name:'Jeans Basico Regular Fit Monaco'},
    {sku:'CAL-POT-002-04', brand:'Potros', cat:'Calzado', costo:12000, precio:29990, markup:2.5, size:'52 color 004', stockC:2, stockT:2, name:'Jeans Basico Regular Fit Monaco'},
    {sku:'CAL-POT-002-05', brand:'Potros', cat:'Calzado', costo:12000, precio:29990, markup:2.5, size:'52 color 084', stockC:1, stockT:1, name:'Jeans Basico Regular Fit Monaco'},
    {sku:'CAL-LEV-006-01', brand:'Levis', cat:'Calzado', costo:16384, precio:64990, markup:3.97, size:'32x32', stockC:1, stockT:1, name:'Jeans Bootcut Levis'},
    {sku:'CAL-LEV-006-02', brand:'Levis', cat:'Calzado', costo:16384, precio:64990, markup:3.97, size:'34x32', stockC:0, stockT:0, name:'Jeans Bootcut Levis'},
    {sku:'CAL-LEV-007-01', brand:'Levis', cat:'Calzado', costo:16803, precio:49990, markup:2.98, size:'32x32', stockC:2, stockT:2, name:'Jeans Comin Round Levis'},
    {sku:'CAL-LEV-007-02', brand:'Levis', cat:'Calzado', costo:16803, precio:49990, markup:2.98, size:'31x32', stockC:1, stockT:1, name:'Jeans Comin Round Levis'},
    {sku:'CAL-LEV-007-03', brand:'Levis', cat:'Calzado', costo:16803, precio:49990, markup:2.98, size:'33x32', stockC:2, stockT:2, name:'Jeans Comin Round Levis'},
    {sku:'CAL-ELL-001-01', brand:'Ellus', cat:'Calzado', costo:9500, precio:39990, markup:4.21, size:'40', stockC:2, stockT:2, name:'Jeans Ellus Janice Mujer'},
    {sku:'CAL-ELL-001-02', brand:'Ellus', cat:'Calzado', costo:9500, precio:39990, markup:4.21, size:'42', stockC:2, stockT:2, name:'Jeans Ellus Janice Mujer'},
    {sku:'CAL-ELL-001-03', brand:'Ellus', cat:'Calzado', costo:9500, precio:39990, markup:4.21, size:'44', stockC:2, stockT:2, name:'Jeans Ellus Janice Mujer'},
    {sku:'CAL-ELL-001-04', brand:'Ellus', cat:'Calzado', costo:9500, precio:39990, markup:4.21, size:'46', stockC:2, stockT:2, name:'Jeans Ellus Janice Mujer'},
    {sku:'CAL-ELL-002-01', brand:'Ellus', cat:'Calzado', costo:7642, precio:44990, markup:5.89, size:'46 mujer', stockC:0, stockT:0, name:'Jeans Ellus Mujer'},
    {sku:'CAL-ELL-002-02', brand:'Ellus', cat:'Calzado', costo:7642, precio:44990, markup:5.89, size:'40 mujer', stockC:1, stockT:1, name:'Jeans Ellus Mujer'},
    {sku:'CAL-ELL-002-03', brand:'Ellus', cat:'Calzado', costo:7642, precio:44990, markup:5.89, size:'44 mujer', stockC:4, stockT:4, name:'Jeans Ellus Mujer'},
    {sku:'CAL-ELL-002-04', brand:'Ellus', cat:'Calzado', costo:7642, precio:44990, markup:5.89, size:'36 mujer', stockC:4, stockT:4, name:'Jeans Ellus Mujer'},
    {sku:'CAL-ELL-002-05', brand:'Ellus', cat:'Calzado', costo:7642, precio:44990, markup:5.89, size:'38 mujer', stockC:5, stockT:5, name:'Jeans Ellus Mujer'},
    {sku:'CAL-LEV-008-01', brand:'Levis', cat:'Calzado', costo:19000, precio:64990, markup:3.42, size:'511 - 33x32', stockC:1, stockT:1, name:'Jeans Levis'},
    {sku:'CAL-LEV-008-02', brand:'Levis', cat:'Calzado', costo:19000, precio:64990, markup:3.42, size:'505 - 33x30', stockC:1, stockT:1, name:'Jeans Levis'},
    {sku:'CAL-LEV-008-03', brand:'Levis', cat:'Calzado', costo:19000, precio:64990, markup:3.42, size:'505 - 33x32', stockC:1, stockT:1, name:'Jeans Levis'},
    {sku:'CAL-LEV-008-04', brand:'Levis', cat:'Calzado', costo:19000, precio:64990, markup:3.42, size:'502 - 33x32 hombre', stockC:3, stockT:3, name:'Jeans Levis'},
    {sku:'CAL-LEV-008-05', brand:'Levis', cat:'Calzado', costo:19000, precio:64990, markup:3.42, size:'511 - 33x32', stockC:0, stockT:0, name:'Jeans Levis'},
    {sku:'CAL-LEV-008-06', brand:'Levis', cat:'Calzado', costo:19000, precio:64990, markup:3.42, size:'514 - 32x32', stockC:1, stockT:1, name:'Jeans Levis'},
    {sku:'CAL-IL-001-01', brand:'iL Gioco', cat:'Calzado', costo:10000, precio:29990, markup:3.0, size:'40', stockC:2, stockT:2, name:'Jeans Mujer iL Gioco Mom'},
    {sku:'CAL-IL-001-02', brand:'iL Gioco', cat:'Calzado', costo:10000, precio:29990, markup:3.0, size:'42', stockC:2, stockT:2, name:'Jeans Mujer iL Gioco Mom'},
    {sku:'CAL-IL-001-03', brand:'iL Gioco', cat:'Calzado', costo:10000, precio:29990, markup:3.0, size:'44', stockC:2, stockT:2, name:'Jeans Mujer iL Gioco Mom'},
    {sku:'CAL-IL-001-04', brand:'iL Gioco', cat:'Calzado', costo:10000, precio:29990, markup:3.0, size:'46', stockC:1, stockT:1, name:'Jeans Mujer iL Gioco Mom'},
    {sku:'CAL-POT-003-01', brand:'Potros', cat:'Calzado', costo:12470, precio:29990, markup:2.4, size:'46', stockC:1, stockT:1, name:'Jeans Potros Slim Fit'},
    {sku:'CAL-POT-003-02', brand:'Potros', cat:'Calzado', costo:12470, precio:29990, markup:2.4, size:'48', stockC:0, stockT:0, name:'Jeans Potros Slim Fit'},
    {sku:'CAL-POT-003-03', brand:'Potros', cat:'Calzado', costo:12470, precio:29990, markup:2.4, size:'50', stockC:2, stockT:2, name:'Jeans Potros Slim Fit'},
    {sku:'CAL-LEV-009-01', brand:'Levis', cat:'Calzado', costo:10916, precio:64990, markup:5.95, size:'32x32', stockC:1, stockT:1, name:'Jeans Slim Dolf Levis'},
    {sku:'CAL-LEV-009-02', brand:'Levis', cat:'Calzado', costo:10916, precio:64990, markup:5.95, size:'30x32', stockC:1, stockT:1, name:'Jeans Slim Dolf Levis'},
    {sku:'CAL-LEV-010-01', brand:'Levis', cat:'Calzado', costo:15880, precio:62990, markup:3.97, size:'32x32', stockC:1, stockT:1, name:'Jeans Slim Z Indigo Levis'},
    {sku:'CAL-SOV-002-01', brand:'Soviet', cat:'Calzado', costo:7000, precio:34990, markup:5.0, size:'40', stockC:2, stockT:2, name:'Jeans Soviet Carpenter'},
    {sku:'CAL-SOV-003-01', brand:'Soviet', cat:'Calzado', costo:7000, precio:39990, markup:5.71, size:'38', stockC:7, stockT:7, name:'Jeans Soviet Negro Boyfriend de Mujer'},
    {sku:'CAL-SOV-003-02', brand:'Soviet', cat:'Calzado', costo:7000, precio:39990, markup:5.71, size:'40', stockC:3, stockT:3, name:'Jeans Soviet Negro Boyfriend de Mujer'},
    {sku:'ACC-OTR-005-01', brand:'Otro', cat:'Accesorios', costo:12600, precio:24990, markup:1.98, size:'Legionario Flex', stockC:0, stockT:0, name:'Jockey Gnomo'},
    {sku:'ACC-OTR-005-02', brand:'Otro', cat:'Accesorios', costo:12600, precio:24990, markup:1.98, size:'Runner Multicolor Verde', stockC:0, stockT:0, name:'Jockey Gnomo'},
    {sku:'ACC-OTR-005-03', brand:'Otro', cat:'Accesorios', costo:12600, precio:24990, markup:1.98, size:'Runner negro', stockC:0, stockT:0, name:'Jockey Gnomo'},
    {sku:'ACC-OTR-005-04', brand:'Otro', cat:'Accesorios', costo:12600, precio:24990, markup:1.98, size:'Trad Twill GWC2 Azul', stockC:0, stockT:0, name:'Jockey Gnomo'},
    {sku:'ACC-OTR-005-05', brand:'Otro', cat:'Accesorios', costo:12600, precio:24990, markup:1.98, size:'Trad Twill GWC2 Gris', stockC:0, stockT:0, name:'Jockey Gnomo'},
    {sku:'ACC-OTR-005-06', brand:'Otro', cat:'Accesorios', costo:12600, precio:24990, markup:1.98, size:'Trad Twill GWC2 Verde', stockC:1, stockT:1, name:'Jockey Gnomo'},
    {sku:'ACC-OTR-006-01', brand:'Otro', cat:'Accesorios', costo:5830, precio:16990, markup:2.91, size:'Taupe', stockC:0, stockT:0, name:'Jockey Kannu Malla'},
    {sku:'ACC-OTR-006-02', brand:'Otro', cat:'Accesorios', costo:5830, precio:16990, markup:2.91, size:'Gris Claro', stockC:0, stockT:0, name:'Jockey Kannu Malla'},
    {sku:'ACC-OTR-006-03', brand:'Otro', cat:'Accesorios', costo:5830, precio:16990, markup:2.91, size:'Terracota', stockC:0, stockT:0, name:'Jockey Kannu Malla'},
    {sku:'ACC-OTR-006-04', brand:'Otro', cat:'Accesorios', costo:5830, precio:16990, markup:2.91, size:'Celeste', stockC:0, stockT:0, name:'Jockey Kannu Malla'},
    {sku:'ACC-OTR-007-01', brand:'Otro', cat:'Accesorios', costo:5000, precio:16990, markup:3.4, size:'NEGRO', stockC:3, stockT:3, name:'Jockey Kannu Patch'},
    {sku:'ACC-OTR-007-02', brand:'Otro', cat:'Accesorios', costo:5000, precio:16990, markup:3.4, size:'Cafe', stockC:0, stockT:0, name:'Jockey Kannu Patch'},
    {sku:'ACC-OTR-007-03', brand:'Otro', cat:'Accesorios', costo:5000, precio:16990, markup:3.4, size:'Gris claro', stockC:2, stockT:2, name:'Jockey Kannu Patch'},
    {sku:'ACC-OTR-007-04', brand:'Otro', cat:'Accesorios', costo:5000, precio:16990, markup:3.4, size:'Olivo Taupe', stockC:0, stockT:0, name:'Jockey Kannu Patch'},
    {sku:'ACC-OTR-007-05', brand:'Otro', cat:'Accesorios', costo:5000, precio:16990, markup:3.4, size:'Celeste piedra', stockC:1, stockT:1, name:'Jockey Kannu Patch'},
    {sku:'ACC-ONE-001-01', brand:'Oneill', cat:'Accesorios', costo:7990, precio:14990, markup:1.88, size:'Cafe', stockC:2, stockT:2, name:'Jockey Oneill'},
    {sku:'ACC-ONE-001-02', brand:'Oneill', cat:'Accesorios', costo:7990, precio:14990, markup:1.88, size:'Gris oscuro', stockC:2, stockT:2, name:'Jockey Oneill'},
    {sku:'ACC-ONE-001-03', brand:'Oneill', cat:'Accesorios', costo:7990, precio:14990, markup:1.88, size:'Negro', stockC:1, stockT:1, name:'Jockey Oneill'},
    {sku:'ACC-ONE-001-04', brand:'Oneill', cat:'Accesorios', costo:7990, precio:14990, markup:1.88, size:'Verde', stockC:1, stockT:1, name:'Jockey Oneill'},
    {sku:'ACC-ONE-001-05', brand:'Oneill', cat:'Accesorios', costo:7990, precio:14990, markup:1.88, size:'Negro', stockC:1, stockT:1, name:'Jockey Oneill'},
    {sku:'CAL-GNO-002-01', brand:'Gnomo', cat:'Calzado', costo:8566, precio:18400, markup:2.15, size:'Matera', stockC:4, stockT:4, name:'Matera termica 236'},
    {sku:'CAL-NEW-001-01', brand:'New Balance', cat:'Calzado', costo:10084, precio:29990, markup:2.97, size:'Negra', stockC:3, stockT:3, name:'Mochila New Balance'},
    {sku:'CAL-PUM-002-01', brand:'Puma', cat:'Calzado', costo:8333, precio:26990, markup:3.24, size:'Azul', stockC:2, stockT:2, name:'Mochila Puma'},
    {sku:'CAL-OTR-011-01', brand:'Otro', cat:'Calzado', costo:6710, precio:13490, markup:2.01, size:'negro', stockC:15, stockT:15, name:'Mug tazon Kannu'},
    {sku:'VBJ-OTR-003-01', brand:'Otro', cat:'Vestuario Bajo', costo:17200, precio:44990, markup:2.62, size:'XS - S', stockC:1, stockT:1, name:'PANTALON IMPERMEABLE COYHAIQUE'},
    {sku:'VBJ-OTR-003-02', brand:'Otro', cat:'Vestuario Bajo', costo:17200, precio:44990, markup:2.62, size:'M - L', stockC:0, stockT:0, name:'PANTALON IMPERMEABLE COYHAIQUE'},
    {sku:'VBJ-OTR-003-03', brand:'Otro', cat:'Vestuario Bajo', costo:17200, precio:44990, markup:2.62, size:'XL - 2XL', stockC:1, stockT:1, name:'PANTALON IMPERMEABLE COYHAIQUE'},
    {sku:'VAL-KAN-001-01', brand:'KANNU', cat:'Vestuario Alto', costo:12200, precio:28990, markup:2.38, size:'S', stockC:0, stockT:0, name:'POLAR CHACABUCO AZUL'},
    {sku:'VAL-KAN-001-02', brand:'KANNU', cat:'Vestuario Alto', costo:12200, precio:28990, markup:2.38, size:'M', stockC:0, stockT:0, name:'POLAR CHACABUCO AZUL'},
    {sku:'VAL-KAN-001-03', brand:'KANNU', cat:'Vestuario Alto', costo:12200, precio:28990, markup:2.38, size:'L', stockC:0, stockT:0, name:'POLAR CHACABUCO AZUL'},
    {sku:'VAL-OTR-001-01', brand:'Otro', cat:'Vestuario Alto', costo:10200, precio:29990, markup:2.94, size:'L', stockC:0, stockT:0, name:'POLAR FULL ZIPPER NEGRO'},
    {sku:'VAL-OTR-001-02', brand:'Otro', cat:'Vestuario Alto', costo:10200, precio:29990, markup:2.94, size:'M', stockC:1, stockT:1, name:'POLAR FULL ZIPPER NEGRO'},
    {sku:'VAL-OTR-001-03', brand:'Otro', cat:'Vestuario Alto', costo:10200, precio:29990, markup:2.94, size:'S', stockC:1, stockT:1, name:'POLAR FULL ZIPPER NEGRO'},
    {sku:'VAL-KAN-002-01', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'XL', stockC:1, stockT:1, name:'POLAR HALF ZIPPER HOMBRE NEGRO'},
    {sku:'VAL-KAN-002-02', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'M', stockC:1, stockT:1, name:'POLAR HALF ZIPPER HOMBRE NEGRO'},
    {sku:'VAL-KAN-002-03', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'S', stockC:1, stockT:1, name:'POLAR HALF ZIPPER HOMBRE NEGRO'},
    {sku:'VAL-KAN-002-04', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'L', stockC:0, stockT:0, name:'POLAR HALF ZIPPER HOMBRE NEGRO'},
    {sku:'VAL-KAN-003-01', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'2XL', stockC:1, stockT:1, name:'POLAR HOMBRE HALF AZUL MARINO'},
    {sku:'VAL-KAN-003-02', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'M', stockC:1, stockT:1, name:'POLAR HOMBRE HALF AZUL MARINO'},
    {sku:'VAL-KAN-003-03', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'S', stockC:1, stockT:1, name:'POLAR HOMBRE HALF AZUL MARINO'},
    {sku:'VAL-KAN-003-04', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'L', stockC:0, stockT:0, name:'POLAR HOMBRE HALF AZUL MARINO'},
    {sku:'VAL-KAN-003-05', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:28990, markup:3.05, size:'XL', stockC:0, stockT:0, name:'POLAR HOMBRE HALF AZUL MARINO'},
    {sku:'VAL-KAN-004-01', brand:'KANNU', cat:'Vestuario Alto', costo:7200, precio:19990, markup:2.78, size:'XL', stockC:1, stockT:1, name:'POLAR MUJER CORAL 099'},
    {sku:'VAL-KAN-004-02', brand:'KANNU', cat:'Vestuario Alto', costo:7200, precio:19990, markup:2.78, size:'XS', stockC:1, stockT:1, name:'POLAR MUJER CORAL 099'},
    {sku:'VAL-KAN-004-03', brand:'KANNU', cat:'Vestuario Alto', costo:7200, precio:19990, markup:2.78, size:'S', stockC:0, stockT:0, name:'POLAR MUJER CORAL 099'},
    {sku:'VAL-KAN-005-01', brand:'KANNU', cat:'Vestuario Alto', costo:16000, precio:38990, markup:2.44, size:'XL', stockC:0, stockT:0, name:'POLAR NAVARINO CAFE OSCURO'},
    {sku:'VAL-KAN-005-02', brand:'KANNU', cat:'Vestuario Alto', costo:16000, precio:38990, markup:2.44, size:'M', stockC:0, stockT:0, name:'POLAR NAVARINO CAFE OSCURO'},
    {sku:'VAL-KAN-005-03', brand:'KANNU', cat:'Vestuario Alto', costo:16000, precio:38990, markup:2.44, size:'L', stockC:0, stockT:0, name:'POLAR NAVARINO CAFE OSCURO'},
    {sku:'VAL-KAN-006-01', brand:'KANNU  VERDE PETROLEO', cat:'Vestuario Alto', costo:11500, precio:28990, markup:2.52, size:'S', stockC:1, stockT:1, name:'POLAR TORRES DEL PAINE MUJER'},
    {sku:'VAL-KAN-006-02', brand:'KANNU  VERDE PETROLEO', cat:'Vestuario Alto', costo:11500, precio:28990, markup:2.52, size:'L', stockC:1, stockT:1, name:'POLAR TORRES DEL PAINE MUJER'},
    {sku:'VAL-KAN-006-03', brand:'KANNU  VERDE PETROLEO', cat:'Vestuario Alto', costo:11500, precio:28990, markup:2.52, size:'M', stockC:1, stockT:1, name:'POLAR TORRES DEL PAINE MUJER'},
    {sku:'VAL-OTR-002-01', brand:'Otro', cat:'Vestuario Alto', costo:7500, precio:14990, markup:2.0, size:'L', stockC:1, stockT:1, name:'POLERA LIFESTYLE HOMBRE'},
    {sku:'VAL-OTR-002-02', brand:'Otro', cat:'Vestuario Alto', costo:7500, precio:14990, markup:2.0, size:'S', stockC:0, stockT:0, name:'POLERA LIFESTYLE HOMBRE'},
    {sku:'VAL-OTR-002-03', brand:'Otro', cat:'Vestuario Alto', costo:7500, precio:14990, markup:2.0, size:'M', stockC:0, stockT:0, name:'POLERA LIFESTYLE HOMBRE'},
    {sku:'VAL-OTR-003-01', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'S - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-02', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'XL - AZUL 080', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-03', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'L - AZUL 080', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-04', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'2XL - AZUL 080', stockC:1, stockT:1, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-05', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'M - AZUL 080', stockC:1, stockT:1, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-06', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'2XL - VERDE 019', stockC:1, stockT:1, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-07', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'S - AZUL 080', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-08', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'M - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-09', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'L - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-10', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'L - PALO ROSA', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-11', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'M - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-12', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'S - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-13', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'XL - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-14', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'XL - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-003-15', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'2XL - VERDE 019', stockC:0, stockT:0, name:'POLERA PALMA'},
    {sku:'VAL-OTR-004-01', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'M - NEGRO 009', stockC:0, stockT:0, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-02', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'XL - ROJO 054', stockC:2, stockT:2, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-03', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'M - AZUL 074', stockC:1, stockT:1, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-04', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'XL - NEGRO 009', stockC:0, stockT:0, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-05', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'S - ROJO 054', stockC:1, stockT:1, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-06', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'2XL -ROJO 054', stockC:2, stockT:2, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-07', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'XL - AZUL 074', stockC:1, stockT:1, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-08', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'M - ROJO 054', stockC:1, stockT:1, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-09', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'L - ROJO 054', stockC:1, stockT:1, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-OTR-004-10', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'L - AZUL 074', stockC:0, stockT:0, name:'POLERA TORRECILLAS HOMBRE KANNU'},
    {sku:'VAL-KAN-007-01', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:20990, markup:2.21, size:'S', stockC:2, stockT:2, name:'PRIMERA CAPA CAMISETA HOMBRE NEGRO'},
    {sku:'VAL-KAN-007-02', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:20990, markup:2.21, size:'XL', stockC:2, stockT:2, name:'PRIMERA CAPA CAMISETA HOMBRE NEGRO'},
    {sku:'CAL-KAN-004-01', brand:'KANNU', cat:'Calzado', costo:9500, precio:20990, markup:2.21, size:'M', stockC:2, stockT:2, name:'PRIMERA CAPA PNTALON HOMBRE'},
    {sku:'CAL-KAN-004-02', brand:'KANNU', cat:'Calzado', costo:9500, precio:20990, markup:2.21, size:'S', stockC:2, stockT:2, name:'PRIMERA CAPA PNTALON HOMBRE'},
    {sku:'CAL-KAN-004-03', brand:'KANNU', cat:'Calzado', costo:9500, precio:20990, markup:2.21, size:'L', stockC:2, stockT:2, name:'PRIMERA CAPA PNTALON HOMBRE'},
    {sku:'VAL-KAN-008-01', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:20990, markup:2.21, size:'L  AZUL MARINO', stockC:1, stockT:1, name:'PRIMERA CAPA TOP CAMISETA'},
    {sku:'VAL-KAN-008-02', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:20990, markup:2.21, size:'M  AZUL MARINO', stockC:1, stockT:1, name:'PRIMERA CAPA TOP CAMISETA'},
    {sku:'VAL-KAN-008-03', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:20990, markup:2.21, size:'S   AZUL MARINO', stockC:0, stockT:0, name:'PRIMERA CAPA TOP CAMISETA'},
    {sku:'VAL-KAN-008-04', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:20990, markup:2.21, size:'XL  AZUL MARINO', stockC:1, stockT:1, name:'PRIMERA CAPA TOP CAMISETA'},
    {sku:'VAL-KAN-009-01', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:19990, markup:2.1, size:'L', stockC:0, stockT:0, name:'PRIMERAS CAPAS CAMISETAS'},
    {sku:'VAL-KAN-009-02', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:19990, markup:2.1, size:'M', stockC:1, stockT:1, name:'PRIMERAS CAPAS CAMISETAS'},
    {sku:'VAL-KAN-009-03', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:19990, markup:2.1, size:'XS', stockC:1, stockT:1, name:'PRIMERAS CAPAS CAMISETAS'},
    {sku:'VAL-KAN-009-04', brand:'KANNU', cat:'Vestuario Alto', costo:9500, precio:19990, markup:2.1, size:'S', stockC:0, stockT:0, name:'PRIMERAS CAPAS CAMISETAS'},
    {sku:'VBJ-POT-001-01', brand:'Potros', cat:'Vestuario Bajo', costo:10500, precio:29990, markup:2.86, size:'42', stockC:1, stockT:1, name:'Pantalon Cargo Potros'},
    {sku:'VBJ-POT-001-02', brand:'Potros', cat:'Vestuario Bajo', costo:10500, precio:29990, markup:2.86, size:'44', stockC:1, stockT:1, name:'Pantalon Cargo Potros'},
    {sku:'VBJ-POT-001-03', brand:'Potros', cat:'Vestuario Bajo', costo:10500, precio:29990, markup:2.86, size:'46', stockC:1, stockT:1, name:'Pantalon Cargo Potros'},
    {sku:'VBJ-POT-001-04', brand:'Potros', cat:'Vestuario Bajo', costo:10500, precio:29990, markup:2.86, size:'48', stockC:1, stockT:1, name:'Pantalon Cargo Potros'},
    {sku:'VBJ-POT-001-05', brand:'Potros', cat:'Vestuario Bajo', costo:10500, precio:29990, markup:2.86, size:'50', stockC:1, stockT:1, name:'Pantalon Cargo Potros'},
    {sku:'VBJ-OTR-004-01', brand:'Otro', cat:'Vestuario Bajo', costo:14367, precio:56990, markup:3.97, size:'33x32', stockC:0, stockT:0, name:'Pantalon Chino Levis Verde'},
    {sku:'VBJ-MOR-003-01', brand:'Mormaii', cat:'Vestuario Bajo', costo:7642, precio:26990, markup:3.53, size:'M', stockC:2, stockT:2, name:'Pantalon Cotele Mormaii'},
    {sku:'VBJ-MOR-003-02', brand:'Mormaii', cat:'Vestuario Bajo', costo:7642, precio:26990, markup:3.53, size:'L', stockC:2, stockT:2, name:'Pantalon Cotele Mormaii'},
    {sku:'VBJ-MOR-003-03', brand:'Mormaii', cat:'Vestuario Bajo', costo:7642, precio:26990, markup:3.53, size:'S', stockC:2, stockT:2, name:'Pantalon Cotele Mormaii'},
    {sku:'VBJ-ELL-001-01', brand:'Ellus', cat:'Vestuario Bajo', costo:7642, precio:44990, markup:5.89, size:'50', stockC:3, stockT:3, name:'Pantalon Cotelé Ellus Hombre'},
    {sku:'VBJ-ELL-001-02', brand:'Ellus', cat:'Vestuario Bajo', costo:7642, precio:44990, markup:5.89, size:'52', stockC:2, stockT:2, name:'Pantalon Cotelé Ellus Hombre'},
    {sku:'VBJ-KAN-001-01', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'XL - gris oscuro', stockC:0, stockT:0, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-02', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'M - mostaza', stockC:0, stockT:0, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-03', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'2XL - gris oscuro', stockC:0, stockT:0, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-04', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'L - mostaza', stockC:1, stockT:1, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-05', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'2XL - mostaza', stockC:1, stockT:1, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-06', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'M', stockC:1, stockT:1, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-07', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'XL - mostaza', stockC:2, stockT:2, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-08', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'S - mostaza', stockC:1, stockT:1, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-09', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'S', stockC:1, stockT:1, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-KAN-001-10', brand:'Kannu', cat:'Vestuario Bajo', costo:17750, precio:38990, markup:2.2, size:'L', stockC:0, stockT:0, name:'Pantalon Desmontable Kannu'},
    {sku:'VBJ-ELL-002-01', brand:'Ellus', cat:'Vestuario Bajo', costo:9500, precio:39990, markup:4.21, size:'42', stockC:0, stockT:0, name:'Pantalon Ellus Cotele Hombre'},
    {sku:'VBJ-ELL-002-02', brand:'Ellus', cat:'Vestuario Bajo', costo:9500, precio:39990, markup:4.21, size:'48', stockC:0, stockT:0, name:'Pantalon Ellus Cotele Hombre'},
    {sku:'VBJ-ELL-002-03', brand:'Ellus', cat:'Vestuario Bajo', costo:9500, precio:39990, markup:4.21, size:'50', stockC:1, stockT:1, name:'Pantalon Ellus Cotele Hombre'},
    {sku:'VBJ-GAP-001-01', brand:'GAP', cat:'Vestuario Bajo', costo:6000, precio:29990, markup:5.0, size:'27', stockC:1, stockT:1, name:'Pantalon Jean GAP Mujer'},
    {sku:'VBJ-KOS-001-01', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Azul Marino - 44', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-02', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Negro - 48', stockC:2, stockT:2, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-03', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Azul Marino - 50', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-04', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Azul Marino - 40', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-05', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Azul Marino - 42', stockC:2, stockT:2, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-06', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Negro - 46', stockC:2, stockT:2, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-07', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Negro - 54', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-08', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Gris Oscuro - 44', stockC:2, stockT:2, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-09', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Negro - 52', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-10', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Beige - 50', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-11', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Beige - 48', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-12', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Beige - 40', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-13', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Negro - 50', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-14', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Beige - 42', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-15', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Azul Marino - 48', stockC:2, stockT:2, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-16', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Gris Oscuro - 50', stockC:0, stockT:0, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-17', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Beige - 44', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-18', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Beige - 46', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-19', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Negro - 44', stockC:2, stockT:2, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-20', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Gris Oscuro - 48', stockC:0, stockT:0, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-KOS-001-21', brand:'Kostumo', cat:'Vestuario Bajo', costo:10000, precio:34990, markup:3.5, size:'Azul Marino - 46', stockC:1, stockT:1, name:'Pantalon Kostumo Gabardina'},
    {sku:'VBJ-MC-001-01', brand:'Mc Gregor', cat:'Vestuario Bajo', costo:12772, precio:22990, markup:1.8, size:'S', stockC:1, stockT:1, name:'Pantalon Mc gregor traje de baño 076'},
    {sku:'VBJ-MC-002-01', brand:'Mc Gregor', cat:'Vestuario Bajo', costo:12772, precio:22990, markup:1.8, size:'M', stockC:1, stockT:1, name:'Pantalon Mc gregor traje de baño 098'},
    {sku:'VBJ-MC-002-02', brand:'Mc Gregor', cat:'Vestuario Bajo', costo:12772, precio:22990, markup:1.8, size:'S', stockC:4, stockT:4, name:'Pantalon Mc gregor traje de baño 098'},
    {sku:'VBJ-OTR-005-01', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:19990, markup:3.33, size:'L', stockC:1, stockT:1, name:'Pantalon Outdoor Pueller Gris & Negro'},
    {sku:'VBJ-OTR-005-02', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:19990, markup:3.33, size:'XL', stockC:2, stockT:2, name:'Pantalon Outdoor Pueller Gris & Negro'},
    {sku:'VBJ-OTR-005-03', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:19990, markup:3.33, size:'S', stockC:5, stockT:5, name:'Pantalon Outdoor Pueller Gris & Negro'},
    {sku:'VBJ-OTR-005-04', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:19990, markup:3.33, size:'M', stockC:4, stockT:4, name:'Pantalon Outdoor Pueller Gris & Negro'},
    {sku:'VBJ-OTR-006-01', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:12990, markup:2.17, size:'38', stockC:1, stockT:1, name:'Pantalon colegio niño'},
    {sku:'VBJ-OTR-006-02', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:12990, markup:2.17, size:'40', stockC:1, stockT:1, name:'Pantalon colegio niño'},
    {sku:'VBJ-OTR-006-03', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:12990, markup:2.17, size:'8 - plomo', stockC:1, stockT:1, name:'Pantalon colegio niño'},
    {sku:'VBJ-OTR-006-04', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:12990, markup:2.17, size:'8 - color negro', stockC:1, stockT:1, name:'Pantalon colegio niño'},
    {sku:'VBJ-OTR-006-05', brand:'Otro', cat:'Vestuario Bajo', costo:6000, precio:12990, markup:2.17, size:'38 - negro', stockC:1, stockT:1, name:'Pantalon colegio niño'},
    {sku:'VBJ-KAN-002-01', brand:'Kannu', cat:'Vestuario Bajo', costo:23883, precio:42989, markup:1.8, size:'S', stockC:1, stockT:1, name:'Pantalon kannu desmontable 004'},
    {sku:'VBJ-KAN-002-02', brand:'Kannu', cat:'Vestuario Bajo', costo:23883, precio:42989, markup:1.8, size:'M', stockC:0, stockT:0, name:'Pantalon kannu desmontable 004'},
    {sku:'VBJ-KAN-003-01', brand:'Kannu', cat:'Vestuario Bajo', costo:23883, precio:42989, markup:1.8, size:'S', stockC:1, stockT:1, name:'Pantalon kannu desmontable 031'},
    {sku:'VBJ-KAN-004-01', brand:'Kannu', cat:'Vestuario Bajo', costo:19722, precio:35500, markup:1.8, size:'S', stockC:0, stockT:0, name:'Pantalon kannu leggins 003'},
    {sku:'VBJ-KAN-005-01', brand:'Kannu', cat:'Vestuario Bajo', costo:23883, precio:42989, markup:1.8, size:'M', stockC:1, stockT:1, name:'Pantalon kannu multibolsillo 031'},
    {sku:'VAL-OTR-005-01', brand:'Otro', cat:'Vestuario Alto', costo:10000, precio:25000, markup:2.5, size:'XL', stockC:0, stockT:0, name:'Parka Europa Negra Impermeable'},
    {sku:'VAL-OTR-006-01', brand:'Otro', cat:'Vestuario Alto', costo:7000, precio:14900, markup:2.13, size:'S', stockC:0, stockT:0, name:'Parka casaca niño'},
    {sku:'VAL-OTR-006-02', brand:'Otro', cat:'Vestuario Alto', costo:7000, precio:14900, markup:2.13, size:'10', stockC:0, stockT:0, name:'Parka casaca niño'},
    {sku:'VAL-OTR-006-03', brand:'Otro', cat:'Vestuario Alto', costo:7000, precio:14900, markup:2.13, size:'12', stockC:1, stockT:1, name:'Parka casaca niño'},
    {sku:'VAL-OTR-006-04', brand:'Otro', cat:'Vestuario Alto', costo:7000, precio:14900, markup:2.13, size:'12', stockC:0, stockT:0, name:'Parka casaca niño'},
    {sku:'CAL-OTR-012-01', brand:'Otro', cat:'Calzado', costo:4193, precio:13990, markup:3.34, size:'lisa', stockC:1, stockT:1, name:'Pelota balon futbol'},
    {sku:'CAL-OTR-012-02', brand:'Otro', cat:'Calzado', costo:4193, precio:13990, markup:3.34, size:'paises', stockC:2, stockT:2, name:'Pelota balon futbol'},
    {sku:'CAL-WIL-001-01', brand:'Wilson', cat:'Calzado', costo:22000, precio:44990, markup:2.04, size:'Gold Edition EDICIÒN ORO', stockC:1, stockT:1, name:'Pelota de Basquetbol Wilson'},
    {sku:'CAL-WIL-001-02', brand:'Wilson', cat:'Calzado', costo:22000, precio:44990, markup:2.04, size:'NBA Tribute Gris Negro', stockC:0, stockT:0, name:'Pelota de Basquetbol Wilson'},
    {sku:'CAL-WIL-001-03', brand:'Wilson', cat:'Calzado', costo:22000, precio:44990, markup:2.04, size:'NBA Tribute Roja', stockC:1, stockT:1, name:'Pelota de Basquetbol Wilson'},
    {sku:'CAL-WIL-001-04', brand:'Wilson', cat:'Calzado', costo:22000, precio:44990, markup:2.04, size:'NBA Forge 7', stockC:2, stockT:2, name:'Pelota de Basquetbol Wilson'},
    {sku:'CAL-WIL-001-05', brand:'Wilson', cat:'Calzado', costo:22000, precio:44990, markup:2.04, size:'NBA Tribute Azul', stockC:1, stockT:1, name:'Pelota de Basquetbol Wilson'},
    {sku:'CAL-OTR-013-01', brand:'Otro', cat:'Calzado', costo:3000, precio:4990, markup:1.66, size:'U', stockC:5, stockT:5, name:'Pelota de Padel'},
    {sku:'CAL-OTR-014-01', brand:'Otro', cat:'Calzado', costo:3000, precio:9990, markup:3.33, size:'Body and Soul', stockC:1, stockT:1, name:'Pelota de fultbol'},
    {sku:'CAL-PUM-003-01', brand:'Puma', cat:'Calzado', costo:5000, precio:17990, markup:3.6, size:'6', stockC:3, stockT:3, name:'Pelota futbol PUMA'},
    {sku:'ACC-MUJ-001-01', brand:'Mujer', cat:'Accesorios', costo:3300, precio:14990, markup:4.54, size:'100 ML', stockC:6, stockT:6, name:'Perfume Mujer Soviet'},
    {sku:'VAL-KAN-010-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:0, stockT:0, name:'Polar Kannu Running 041'},
    {sku:'VAL-KAN-010-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:0, stockT:0, name:'Polar Kannu Running 041'},
    {sku:'VAL-KAN-010-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:1, stockT:1, name:'Polar Kannu Running 041'},
    {sku:'VAL-KAN-011-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:1, stockT:1, name:'Polar Kannu Running 042'},
    {sku:'VAL-KAN-011-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:0, stockT:0, name:'Polar Kannu Running 042'},
    {sku:'VAL-KAN-012-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:1, stockT:1, name:'Polar Kannu Running 081'},
    {sku:'VAL-KAN-012-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'Polar Kannu Running 081'},
    {sku:'VAL-KAN-013-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'Polar Kannu Running 106'},
    {sku:'VAL-KAN-013-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:0, stockT:0, name:'Polar Kannu Running 106'},
    {sku:'VAL-KAN-013-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'Polar Kannu Running 106'},
    {sku:'VAL-KAN-014-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:0, stockT:0, name:'Polar kannu running 081'},
    {sku:'VAL-OTR-007-01', brand:'Otro', cat:'Vestuario Alto', costo:8000, precio:16490, markup:2.06, size:'12', stockC:0, stockT:0, name:'Polar niño colegio azul'},
    {sku:'VAL-OTR-007-02', brand:'Otro', cat:'Vestuario Alto', costo:8000, precio:16490, markup:2.06, size:'S', stockC:1, stockT:1, name:'Polar niño colegio azul'},
    {sku:'VAL-OTR-008-01', brand:'Otro', cat:'Vestuario Alto', costo:4500, precio:16990, markup:3.78, size:'Talla S', stockC:1, stockT:1, name:'Polera Ferouch'},
    {sku:'VAL-GNO-001-01', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'M - Gris', stockC:1, stockT:1, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-02', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'L -gris', stockC:0, stockT:0, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-03', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'2XL - blanca', stockC:1, stockT:1, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-04', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'XL- gris', stockC:0, stockT:0, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-05', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'S - blanca', stockC:1, stockT:1, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-06', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'M - blanca', stockC:1, stockT:1, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-07', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'L - blanca', stockC:0, stockT:0, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-08', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'XL - blanca', stockC:1, stockT:1, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-09', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'S - Gris', stockC:0, stockT:0, name:'Polera Gnomo Algodon'},
    {sku:'VAL-GNO-001-10', brand:'Gnomo', cat:'Vestuario Alto', costo:11087, precio:21990, markup:1.98, size:'2XL - gris', stockC:0, stockT:0, name:'Polera Gnomo Algodon'},
    {sku:'VAL-OTR-009-01', brand:'Otro', cat:'Vestuario Alto', costo:5800, precio:20990, markup:3.62, size:'S', stockC:1, stockT:1, name:'Polera Levis 520 blanca'},
    {sku:'VAL-OTR-009-02', brand:'Otro', cat:'Vestuario Alto', costo:5800, precio:20990, markup:3.62, size:'M', stockC:1, stockT:1, name:'Polera Levis 520 blanca'},
    {sku:'VAL-OTR-009-03', brand:'Otro', cat:'Vestuario Alto', costo:5800, precio:20990, markup:3.62, size:'XL', stockC:0, stockT:0, name:'Polera Levis 520 blanca'},
    {sku:'VAL-OTR-009-04', brand:'Otro', cat:'Vestuario Alto', costo:5800, precio:20990, markup:3.62, size:'L', stockC:0, stockT:0, name:'Polera Levis 520 blanca'},
    {sku:'VAL-LEV-001-01', brand:'Levis', cat:'Vestuario Alto', costo:5800, precio:22990, markup:3.96, size:'S', stockC:1, stockT:1, name:'Polera Levis Standard Fit 73'},
    {sku:'VAL-KAN-015-01', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'L - VERDE 010', stockC:0, stockT:0, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-02', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'L - GRIS 002', stockC:1, stockT:1, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-03', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'XS - VERDE 010', stockC:0, stockT:0, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-04', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'XL - VERDE 010', stockC:2, stockT:2, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-05', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'XL - GRIS 002', stockC:2, stockT:2, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-06', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'2XL - VERDE 010', stockC:1, stockT:1, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-07', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'2XL - GRIS 002', stockC:2, stockT:2, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-08', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'M - VERDE 010', stockC:0, stockT:0, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-KAN-015-09', brand:'Kannu', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'S - VERDE 010', stockC:0, stockT:0, name:'Polera Mujer Torrecillas Kannu Deportiva'},
    {sku:'VAL-ONE-001-01', brand:'Oneill', cat:'Vestuario Alto', costo:5000, precio:14990, markup:3.0, size:'L', stockC:2, stockT:2, name:'Polera Oneill'},
    {sku:'VAL-ONE-001-02', brand:'Oneill', cat:'Vestuario Alto', costo:5000, precio:14990, markup:3.0, size:'XL', stockC:0, stockT:0, name:'Polera Oneill'},
    {sku:'VAL-ONE-001-03', brand:'Oneill', cat:'Vestuario Alto', costo:5000, precio:14990, markup:3.0, size:'S', stockC:0, stockT:0, name:'Polera Oneill'},
    {sku:'VAL-OTR-010-01', brand:'Otro', cat:'Vestuario Alto', costo:5500, precio:18990, markup:3.45, size:'Verde Olivo - L', stockC:2, stockT:2, name:'Polera Polo Pique'},
    {sku:'VAL-OTR-010-02', brand:'Otro', cat:'Vestuario Alto', costo:5500, precio:18990, markup:3.45, size:'Verde - XL', stockC:2, stockT:2, name:'Polera Polo Pique'},
    {sku:'VAL-OTR-010-03', brand:'Otro', cat:'Vestuario Alto', costo:5500, precio:18990, markup:3.45, size:'Burdeo - XL', stockC:3, stockT:3, name:'Polera Polo Pique'},
    {sku:'VAL-OTR-010-04', brand:'Otro', cat:'Vestuario Alto', costo:5500, precio:18990, markup:3.45, size:'Verde Olivo - XL', stockC:1, stockT:1, name:'Polera Polo Pique'},
    {sku:'VAL-POT-001-01', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'XL BLANCA', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-02', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'S - BLANCA', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-03', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'M - NEGRA', stockC:2, stockT:2, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-04', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'2XL NEGRA', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-05', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'S- NEGRA', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-06', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'L - BLANCA', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-07', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'XL NEGRA', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-08', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'L - NEGRA 009', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-POT-001-09', brand:'Potros', cat:'Vestuario Alto', costo:5830, precio:11990, markup:2.06, size:'M - BLANCA', stockC:0, stockT:0, name:'Polera Potros blanca 001'},
    {sku:'VAL-PUM-001-01', brand:'Puma', cat:'Vestuario Alto', costo:7500, precio:18400, markup:2.45, size:'Blanca XL', stockC:1, stockT:1, name:'Polera Puma'},
    {sku:'VAL-PUM-001-02', brand:'Puma', cat:'Vestuario Alto', costo:7500, precio:18400, markup:2.45, size:'Blanca L', stockC:1, stockT:1, name:'Polera Puma'},
    {sku:'VAL-PUM-001-03', brand:'Puma', cat:'Vestuario Alto', costo:7500, precio:18400, markup:2.45, size:'M - NEGRA LOGO GRANDE', stockC:0, stockT:0, name:'Polera Puma'},
    {sku:'VAL-PUM-001-04', brand:'Puma', cat:'Vestuario Alto', costo:7500, precio:18400, markup:2.45, size:'L - LOGO CHICO', stockC:0, stockT:0, name:'Polera Puma'},
    {sku:'VAL-PUM-001-05', brand:'Puma', cat:'Vestuario Alto', costo:7500, precio:18400, markup:2.45, size:'L - NEGRA LOGO GRANDE', stockC:0, stockT:0, name:'Polera Puma'},
    {sku:'VAL-PUM-001-06', brand:'Puma', cat:'Vestuario Alto', costo:7500, precio:18400, markup:2.45, size:'Blanca M', stockC:1, stockT:1, name:'Polera Puma'},
    {sku:'VAL-OTR-011-01', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'XL - VERDE 016', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-02', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'L - DAMASCO 046', stockC:1, stockT:1, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-03', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'S - VERDE 016', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-04', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'L - GRIS 004', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-05', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'2XL - GRIS 004', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-06', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'2XL - VERDE 016', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-07', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'M - VERDE 016', stockC:1, stockT:1, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-08', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'2XL - ROSADO', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-09', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'XL - ROSADO', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-10', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'M - DAMASCO 046', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-11', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'L - ROSADO', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-12', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'XL - DAMASCO 046', stockC:1, stockT:1, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-13', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'M - ROSADO', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-14', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'L - VERDE 016', stockC:1, stockT:1, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-15', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'S- ROSADO', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-16', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'S - GRIS 004', stockC:1, stockT:1, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-17', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'XL - GRIS 004', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-18', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'M - GRIS 004', stockC:1, stockT:1, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-19', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'S - DAMASCO 046', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-011-20', brand:'Otro', cat:'Vestuario Alto', costo:6710, precio:12990, markup:1.94, size:'2XL - DAMASCO 046', stockC:0, stockT:0, name:'Polera San Lorenzo - Potros'},
    {sku:'VAL-OTR-012-01', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:24990, markup:2.23, size:'L - NEGRA', stockC:1, stockT:1, name:'Polera Torrecillas Kannu Hombre'},
    {sku:'VAL-KOT-001-01', brand:'Kotting', cat:'Vestuario Alto', costo:5000, precio:9990, markup:2.0, size:'12', stockC:1, stockT:1, name:'Polera gris colegio'},
    {sku:'VAL-KOT-002-01', brand:'Kotting', cat:'Vestuario Alto', costo:3000, precio:6990, markup:2.33, size:'12', stockC:0, stockT:0, name:'Polera niño Kotting'},
    {sku:'VAL-OTR-013-01', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'L - NEGRA 009', stockC:0, stockT:0, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-02', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'L - FUCSIA 053', stockC:1, stockT:1, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-03', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'M - NEGRA', stockC:0, stockT:0, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-04', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'S - BLANCA', stockC:1, stockT:1, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-05', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'M - BLANCA', stockC:1, stockT:1, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-06', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'L - NEGRA 009', stockC:0, stockT:0, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-07', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'M - FUCSIA', stockC:0, stockT:0, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-08', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'S - FUCSIA', stockC:0, stockT:0, name:'Polera polo pique Potros'},
    {sku:'VAL-OTR-013-09', brand:'Otro', cat:'Vestuario Alto', costo:11190, precio:17990, markup:1.61, size:'S - NEGRA', stockC:0, stockT:0, name:'Polera polo pique Potros'},
    {sku:'VAL-POT-002-01', brand:'Potros', cat:'Vestuario Alto', costo:4150, precio:14990, markup:3.61, size:'S', stockC:0, stockT:0, name:'Polera verde 087 Cuello Redondo Potros'},
    {sku:'VAL-POT-002-02', brand:'Potros', cat:'Vestuario Alto', costo:4150, precio:14990, markup:3.61, size:'2XL', stockC:1, stockT:1, name:'Polera verde 087 Cuello Redondo Potros'},
    {sku:'VAL-POT-002-03', brand:'Potros', cat:'Vestuario Alto', costo:4150, precio:14990, markup:3.61, size:'XL', stockC:2, stockT:2, name:'Polera verde 087 Cuello Redondo Potros'},
    {sku:'VAL-ELL-001-01', brand:'Ellus', cat:'Vestuario Alto', costo:2513, precio:14990, markup:5.96, size:'Lavada Fucsia', stockC:2, stockT:2, name:'Poleras Ellus'},
    {sku:'VAL-ELL-001-02', brand:'Ellus', cat:'Vestuario Alto', costo:2513, precio:14990, markup:5.96, size:'Lavada Celeste', stockC:3, stockT:3, name:'Poleras Ellus'},
    {sku:'CAL-ELL-003-01', brand:'Ellus', cat:'Calzado', costo:12000, precio:25990, markup:2.17, size:'Gris Deluxe - M', stockC:2, stockT:2, name:'Poleron Ellus Hombre'},
    {sku:'CAL-ELL-003-02', brand:'Ellus', cat:'Calzado', costo:12000, precio:25990, markup:2.17, size:'Aguila - M', stockC:0, stockT:0, name:'Poleron Ellus Hombre'},
    {sku:'CAL-OTR-015-01', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'Pantalon Mujer - L', stockC:0, stockT:0, name:'Primera Capa Andesgear'},
    {sku:'CAL-OTR-015-02', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'camiseta mujer - M', stockC:0, stockT:0, name:'Primera Capa Andesgear'},
    {sku:'CAL-OTR-015-03', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'camiseta hombre - XL', stockC:0, stockT:0, name:'Primera Capa Andesgear'},
    {sku:'CAL-OTR-015-04', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'camiseta hombre - 2XL', stockC:1, stockT:1, name:'Primera Capa Andesgear'},
    {sku:'CAL-OTR-015-05', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'camiseta hombre - L', stockC:1, stockT:1, name:'Primera Capa Andesgear'},
    {sku:'CAL-OTR-015-06', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'camiseta mujer - L', stockC:1, stockT:1, name:'Primera Capa Andesgear'},
    {sku:'CAL-OTR-015-07', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'Pantalon Mujer S', stockC:1, stockT:1, name:'Primera Capa Andesgear'},
    {sku:'CAL-OTR-015-08', brand:'Otro', cat:'Calzado', costo:14000, precio:26990, markup:1.93, size:'camiseta hombre - M', stockC:1, stockT:1, name:'Primera Capa Andesgear'},
    {sku:'CAL-KIM-003-01', brand:'Kimber', cat:'Calzado', costo:1672, precio:9990, markup:5.97, size:'U', stockC:5, stockT:5, name:'Saco Dormir Azul Basic'},
    {sku:'CAL-KIM-003-02', brand:'Kimber', cat:'Calzado', costo:1672, precio:9990, markup:5.97, size:'U', stockC:5, stockT:5, name:'Saco Dormir Azul Basic'},
    {sku:'ACC-KIM-001-01', brand:'Kimber', cat:'Accesorios', costo:6714, precio:28990, markup:4.32, size:'U', stockC:2, stockT:2, name:'Saco Gorro Turquesa'},
    {sku:'ACC-KIM-001-02', brand:'Kimber', cat:'Accesorios', costo:6714, precio:28990, markup:4.32, size:'U', stockC:7, stockT:7, name:'Saco Gorro Turquesa'},
    {sku:'CAL-OTR-016-01', brand:'Otro', cat:'Calzado', costo:5200, precio:16990, markup:3.27, size:'Rustik Gris', stockC:2, stockT:2, name:'Sandalia Hawaiana'},
    {sku:'CAL-OTR-016-02', brand:'Otro', cat:'Calzado', costo:5200, precio:16990, markup:3.27, size:'Cafe', stockC:1, stockT:1, name:'Sandalia Hawaiana'},
    {sku:'CAL-OTR-016-03', brand:'Otro', cat:'Calzado', costo:5200, precio:16990, markup:3.27, size:'verde', stockC:1, stockT:1, name:'Sandalia Hawaiana'},
    {sku:'CAL-OTR-016-04', brand:'Otro', cat:'Calzado', costo:5200, precio:16990, markup:3.27, size:'negra', stockC:1, stockT:1, name:'Sandalia Hawaiana'},
    {sku:'CAL-OTR-016-05', brand:'Otro', cat:'Calzado', costo:5200, precio:16990, markup:3.27, size:'Mole negra', stockC:3, stockT:3, name:'Sandalia Hawaiana'},
    {sku:'CAL-KOS-002-01', brand:'Kostumo', cat:'Calzado', costo:6000, precio:29990, markup:5.0, size:'L', stockC:4, stockT:4, name:'Short Bermuda de Vestir'},
    {sku:'CAL-KOS-002-02', brand:'Kostumo', cat:'Calzado', costo:6000, precio:29990, markup:5.0, size:'XL', stockC:2, stockT:2, name:'Short Bermuda de Vestir'},
    {sku:'CAL-KOS-002-03', brand:'Kostumo', cat:'Calzado', costo:6000, precio:29990, markup:5.0, size:'M', stockC:1, stockT:1, name:'Short Bermuda de Vestir'},
    {sku:'CAL-OTR-017-01', brand:'Otro', cat:'Calzado', costo:6000, precio:23990, markup:4.0, size:'Stoked Verde Duna - S', stockC:2, stockT:2, name:'Short traje de baño hombre'},
    {sku:'CAL-OTR-017-02', brand:'Otro', cat:'Calzado', costo:6000, precio:23990, markup:4.0, size:'Kivul Naranjo - S', stockC:2, stockT:2, name:'Short traje de baño hombre'},
    {sku:'CAL-COL-001-01', brand:'Coleman', cat:'Calzado', costo:4000, precio:13000, markup:3.25, size:'Celeste', stockC:8, stockT:8, name:'Silla Playa'},
    {sku:'CAL-COL-001-02', brand:'Coleman', cat:'Calzado', costo:4000, precio:13000, markup:3.25, size:'Verde', stockC:10, stockT:10, name:'Silla Playa'},
    {sku:'CAL-OTR-018-01', brand:'Otro', cat:'Calzado', costo:7000, precio:32990, markup:4.71, size:'Rojo Talla L', stockC:1, stockT:1, name:'Sweater Ferouch'},
    {sku:'CAL-OTR-018-02', brand:'Otro', cat:'Calzado', costo:7000, precio:32990, markup:4.71, size:'Rojo Talla M', stockC:1, stockT:1, name:'Sweater Ferouch'},
    {sku:'CAL-OTR-018-03', brand:'Otro', cat:'Calzado', costo:7000, precio:32990, markup:4.71, size:'Azul Talla L', stockC:1, stockT:1, name:'Sweater Ferouch'},
    {sku:'CAL-OTR-018-04', brand:'Otro', cat:'Calzado', costo:7000, precio:32990, markup:4.71, size:'Kansas Talla M', stockC:1, stockT:1, name:'Sweater Ferouch'},
    {sku:'CAL-OTR-018-05', brand:'Otro', cat:'Calzado', costo:7000, precio:32990, markup:4.71, size:'Gris Talla L', stockC:0, stockT:0, name:'Sweater Ferouch'},
    {sku:'CAL-GNO-003-01', brand:'Gnomo', cat:'Calzado', costo:8566, precio:16990, markup:1.98, size:'Azul', stockC:1, stockT:1, name:'Taza Térmica Gnomo'},
    {sku:'CAL-KIM-004-01', brand:'Kimber', cat:'Calzado', costo:7555, precio:32990, markup:4.37, size:'U', stockC:2, stockT:2, name:'Toldo 3x3'},
    {sku:'CAL-OTR-019-01', brand:'Otro', cat:'Calzado', costo:10000, precio:22990, markup:2.3, size:'36', stockC:1, stockT:1, name:'Zapatilla Nike Bruin Lite'},
    {sku:'CAL-NIK-001-01', brand:'Nike', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'28', stockC:1, stockT:1, name:'Zapatilla Nike Pico 5'},
    {sku:'CAL-OTR-020-01', brand:'Otro', cat:'Calzado', costo:12000, precio:32990, markup:2.75, size:'35', stockC:2, stockT:2, name:'Zapato Colegio Albano'},
    {sku:'CAL-OTR-020-02', brand:'Otro', cat:'Calzado', costo:12000, precio:32990, markup:2.75, size:'36', stockC:0, stockT:0, name:'Zapato Colegio Albano'},
    {sku:'CAL-OTR-020-03', brand:'Otro', cat:'Calzado', costo:12000, precio:32990, markup:2.75, size:'37', stockC:6, stockT:6, name:'Zapato Colegio Albano'},
    {sku:'CAL-OTR-020-04', brand:'Otro', cat:'Calzado', costo:12000, precio:32990, markup:2.75, size:'38', stockC:24, stockT:24, name:'Zapato Colegio Albano'},
    {sku:'CAL-OTR-020-05', brand:'Otro', cat:'Calzado', costo:12000, precio:32990, markup:2.75, size:'39', stockC:3, stockT:3, name:'Zapato Colegio Albano'},
    {sku:'CAL-OTR-020-06', brand:'Otro', cat:'Calzado', costo:12000, precio:32990, markup:2.75, size:'40', stockC:12, stockT:12, name:'Zapato Colegio Albano'},
    {sku:'CAL-OTR-021-01', brand:'Otro', cat:'Calzado', costo:10000, precio:34990, markup:3.5, size:'35', stockC:2, stockT:2, name:'Zapato Colegio Hush Puppies'},
    {sku:'CAL-OTR-021-02', brand:'Otro', cat:'Calzado', costo:10000, precio:34990, markup:3.5, size:'36', stockC:1, stockT:1, name:'Zapato Colegio Hush Puppies'},
    {sku:'ACC-OTR-008-01', brand:'Otro', cat:'Accesorios', costo:9000, precio:19990, markup:2.22, size:'U', stockC:2, stockT:2, name:'audifonos apple airpods pro'},
    {sku:'ACC-KAN-002-01', brand:'kannu', cat:'Accesorios', costo:8300, precio:23990, markup:2.89, size:'verde', stockC:4, stockT:4, name:'banano 4 litros'},
    {sku:'ACC-KAN-002-02', brand:'kannu', cat:'Accesorios', costo:8300, precio:23990, markup:2.89, size:'negro', stockC:3, stockT:3, name:'banano 4 litros'},
    {sku:'ACC-LIP-001-01', brand:'Lippi', cat:'Accesorios', costo:12772, precio:22990, markup:1.8, size:'U', stockC:0, stockT:0, name:'banano lippi frontera gris claro'},
    {sku:'ACC-LIP-002-01', brand:'Lippi', cat:'Accesorios', costo:12772, precio:22990, markup:1.8, size:'U', stockC:0, stockT:0, name:'banano lippi frontera jade tur'},
    {sku:'ACC-LIP-003-01', brand:'Lippi', cat:'Accesorios', costo:13328, precio:23990, markup:1.8, size:'U', stockC:0, stockT:0, name:'banano lippi waisbag mostaza'},
    {sku:'CAL-KAN-005-01', brand:'Kannu', cat:'Calzado', costo:13328, precio:23990, markup:1.8, size:'U', stockC:0, stockT:0, name:'baston kannu trekking'},
    {sku:'ACC-MAU-001-01', brand:'Maui and sons', cat:'Accesorios', costo:8328, precio:14990, markup:1.8, size:'U', stockC:6, stockT:6, name:'billetera maui mauikids verde'},
    {sku:'CAL-KAN-006-01', brand:'Kannu', cat:'Calzado', costo:14994, precio:26989, markup:1.8, size:'L', stockC:1, stockT:1, name:'blusa kannu continuativa'},
    {sku:'CAL-KAN-006-02', brand:'Kannu', cat:'Calzado', costo:14994, precio:26989, markup:1.8, size:'M', stockC:2, stockT:2, name:'blusa kannu continuativa'},
    {sku:'CAL-OTR-022-01', brand:'Otro', cat:'Calzado', costo:3353, precio:4990, markup:1.49, size:'1 litro', stockC:1, stockT:1, name:'botellas de agua'},
    {sku:'CAL-OTR-022-02', brand:'Otro', cat:'Calzado', costo:3353, precio:4990, markup:1.49, size:'900 ml', stockC:2, stockT:2, name:'botellas de agua'},
    {sku:'VAL-OTR-014-01', brand:'Otro', cat:'Vestuario Alto', costo:11106, precio:19990, markup:1.8, size:'M', stockC:1, stockT:1, name:'boxer dockers 3 pack blanco'},
    {sku:'CAL-BIL-001-01', brand:'Billabong', cat:'Calzado', costo:5000, precio:9990, markup:2.0, size:'gris', stockC:0, stockT:0, name:'bufanda billabong'},
    {sku:'CAL-BIL-002-01', brand:'Billabong', cat:'Calzado', costo:5550, precio:9990, markup:1.8, size:'U', stockC:5, stockT:5, name:'bufanda billabong lifestyle marino'},
    {sku:'CAL-BIL-003-01', brand:'Billabong', cat:'Calzado', costo:5550, precio:9990, markup:1.8, size:'U', stockC:1, stockT:1, name:'bufanda billabong negro'},
    {sku:'CAL-BIL-004-01', brand:'Billabong', cat:'Calzado', costo:5550, precio:9990, markup:1.8, size:'U', stockC:1, stockT:1, name:'bufanda billabong verde gris'},
    {sku:'CAL-ONE-001-01', brand:'Oneill', cat:'Calzado', costo:5550, precio:9990, markup:1.8, size:'U', stockC:3, stockT:3, name:'bufanda billabong verde olivo'},
    {sku:'VAL-KAN-016-01', brand:'Kannu', cat:'Vestuario Alto', costo:21106, precio:37990, markup:1.8, size:'L', stockC:0, stockT:0, name:'c. viento kannu mujer burdeo 056'},
    {sku:'VAL-KAN-017-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'M', stockC:0, stockT:0, name:'c. viento kannu mujer turquesa 085'},
    {sku:'VAL-KAN-018-01', brand:'Kannu', cat:'Vestuario Alto', costo:23883, precio:42989, markup:1.8, size:'M', stockC:0, stockT:0, name:'c.viento kannu active 042'},
    {sku:'VAL-KAN-018-02', brand:'Kannu', cat:'Vestuario Alto', costo:23883, precio:42989, markup:1.8, size:'L', stockC:1, stockT:1, name:'c.viento kannu active 042'},
    {sku:'VAL-KAN-018-03', brand:'Kannu', cat:'Vestuario Alto', costo:23883, precio:42989, markup:1.8, size:'S', stockC:0, stockT:0, name:'c.viento kannu active 042'},
    {sku:'VAL-KAN-019-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'M', stockC:1, stockT:1, name:'c.viento kannu banano 024'},
    {sku:'VAL-KAN-020-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'XL', stockC:0, stockT:0, name:'c.viento kannu mujer burdeo 056'},
    {sku:'VAL-KAN-020-02', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'M', stockC:0, stockT:0, name:'c.viento kannu mujer burdeo 056'},
    {sku:'VAL-KAN-021-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'XS', stockC:1, stockT:1, name:'c.viento kannu mujer fuc 053'},
    {sku:'VAL-KAN-021-02', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'S', stockC:0, stockT:0, name:'c.viento kannu mujer fuc 053'},
    {sku:'VAL-KAN-022-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'XS', stockC:1, stockT:1, name:'c.viento kannu mujer tur 083'},
    {sku:'VBJ-OTR-007-01', brand:'Otro', cat:'Vestuario Bajo', costo:5550, precio:9990, markup:1.8, size:'42 45', stockC:0, stockT:0, name:'calcetin kannu antibacterial'},
    {sku:'VBJ-OTR-007-02', brand:'Otro', cat:'Vestuario Bajo', costo:5550, precio:9990, markup:1.8, size:'38 41', stockC:2, stockT:2, name:'calcetin kannu antibacterial'},
    {sku:'CAL-361-001-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44', stockC:0, stockT:0, name:'calzado 361 ebony black'},
    {sku:'CAL-361-002-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'37', stockC:1, stockT:1, name:'calzado 361 hazard black'},
    {sku:'CAL-361-002-02', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'38', stockC:2, stockT:2, name:'calzado 361 hazard black'},
    {sku:'CAL-361-002-03', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'39', stockC:2, stockT:2, name:'calzado 361 hazard black'},
    {sku:'CAL-361-003-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'40', stockC:2, stockT:2, name:'calzado 361 jolt black'},
    {sku:'CAL-361-003-02', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'40.5', stockC:1, stockT:1, name:'calzado 361 jolt black'},
    {sku:'CAL-361-003-03', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'41.5', stockC:1, stockT:1, name:'calzado 361 jolt black'},
    {sku:'CAL-361-003-04', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'42', stockC:2, stockT:2, name:'calzado 361 jolt black'},
    {sku:'CAL-361-003-05', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'42.5', stockC:2, stockT:2, name:'calzado 361 jolt black'},
    {sku:'CAL-361-003-06', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44', stockC:2, stockT:2, name:'calzado 361 jolt black'},
    {sku:'CAL-361-003-07', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44.5', stockC:1, stockT:1, name:'calzado 361 jolt black'},
    {sku:'CAL-361-004-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44', stockC:2, stockT:2, name:'calzado 361 oyster ebony'},
    {sku:'CAL-361-005-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'41.5', stockC:0, stockT:0, name:'calzado 361 peacoat phlox'},
    {sku:'CAL-361-006-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'43.5', stockC:2, stockT:2, name:'calzado 361 sleet ebony'},
    {sku:'CAL-361-006-02', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44', stockC:1, stockT:1, name:'calzado 361 sleet ebony'},
    {sku:'CAL-361-006-03', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44.5', stockC:0, stockT:0, name:'calzado 361 sleet ebony'},
    {sku:'CAL-361-007-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'42.5', stockC:1, stockT:1, name:'calzado 361 spark black'},
    {sku:'CAL-361-007-02', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'43.5', stockC:1, stockT:1, name:'calzado 361 spark black'},
    {sku:'CAL-361-007-03', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44', stockC:2, stockT:2, name:'calzado 361 spark black'},
    {sku:'CAL-361-008-01', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'42', stockC:2, stockT:2, name:'calzado 361 stratomic'},
    {sku:'CAL-361-008-02', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'42.5', stockC:1, stockT:1, name:'calzado 361 stratomic'},
    {sku:'CAL-361-008-03', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'43.5', stockC:2, stockT:2, name:'calzado 361 stratomic'},
    {sku:'CAL-361-008-04', brand:'361', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44', stockC:1, stockT:1, name:'calzado 361 stratomic'},
    {sku:'CAL-OTR-023-01', brand:'Otro', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'41.5', stockC:2, stockT:2, name:'calzado 361 true blue black'},
    {sku:'CAL-OTR-023-02', brand:'Otro', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'42.5', stockC:2, stockT:2, name:'calzado 361 true blue black'},
    {sku:'CAL-OTR-023-03', brand:'Otro', cat:'Calzado', costo:41105, precio:73989, markup:1.8, size:'44', stockC:0, stockT:0, name:'calzado 361 true blue black'},
    {sku:'CAL-AZA-001-01', brand:'Azaleia', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'35', stockC:1, stockT:1, name:'calzado azaleia balen'},
    {sku:'CAL-AZA-001-02', brand:'Azaleia', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado azaleia balen'},
    {sku:'CAL-AZA-001-03', brand:'Azaleia', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'37', stockC:1, stockT:1, name:'calzado azaleia balen'},
    {sku:'CAL-AZA-002-01', brand:'AZALEIA', cat:'Calzado', costo:26661, precio:47990, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado azaleia galvan black'},
    {sku:'CAL-AZA-003-01', brand:'Azaleia', cat:'Calzado', costo:26661, precio:47990, markup:1.8, size:'36', stockC:3, stockT:3, name:'calzado azaleia galvan brown'},
    {sku:'CAL-AZA-003-02', brand:'Azaleia', cat:'Calzado', costo:26661, precio:47990, markup:1.8, size:'37', stockC:1, stockT:1, name:'calzado azaleia galvan brown'},
    {sku:'CAL-AZA-004-01', brand:'Azaleia', cat:'Calzado', costo:7000, precio:14990, markup:2.14, size:'36', stockC:1, stockT:1, name:'calzado azaleia knit rose'},
    {sku:'CAL-CAT-002-01', brand:'Caterpillar', cat:'Calzado', costo:36661, precio:65990, markup:1.8, size:'42.5', stockC:0, stockT:0, name:'calzado caterpillar bering canvas'},
    {sku:'CAL-CAT-003-01', brand:'Caterpillar', cat:'Calzado', costo:30550, precio:54990, markup:1.8, size:'38', stockC:4, stockT:4, name:'calzado caterpillar crossword'},
    {sku:'CAL-CAT-003-02', brand:'Caterpillar', cat:'Calzado', costo:30550, precio:54990, markup:1.8, size:'38.5', stockC:1, stockT:1, name:'calzado caterpillar crossword'},
    {sku:'CAL-CAT-003-03', brand:'Caterpillar', cat:'Calzado', costo:30550, precio:54990, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado caterpillar crossword'},
    {sku:'CAL-CAT-004-01', brand:'Caterpillar', cat:'Calzado', costo:30550, precio:54990, markup:1.8, size:'36.5', stockC:1, stockT:1, name:'calzado caterpillar guees work'},
    {sku:'CAL-CAT-004-02', brand:'Caterpillar', cat:'Calzado', costo:30550, precio:54990, markup:1.8, size:'37.5', stockC:1, stockT:1, name:'calzado caterpillar guees work'},
    {sku:'CAL-OTR-024-01', brand:'Otro', cat:'Calzado', costo:30550, precio:54990, markup:1.8, size:'36', stockC:0, stockT:0, name:'calzado caterpillar lovesick'},
    {sku:'CAL-CAT-005-01', brand:'Caterpillar', cat:'Calzado', costo:37772, precio:67990, markup:1.8, size:'41', stockC:0, stockT:0, name:'calzado caterpillar megs'},
    {sku:'CAL-CAT-006-01', brand:'Caterpillar', cat:'Calzado', costo:37772, precio:67990, markup:1.8, size:'43', stockC:1, stockT:1, name:'calzado caterpillar pause'},
    {sku:'CAL-CAT-007-01', brand:'Caterpillar', cat:'Calzado', costo:36105, precio:64989, markup:1.8, size:'38', stockC:0, stockT:0, name:'calzado caterpillar rosebloom'},
    {sku:'CAL-OTR-025-01', brand:'Otro', cat:'Calzado', costo:32772, precio:78990, markup:2.41, size:'36', stockC:2, stockT:2, name:'calzado caterpillar rugged crux'},
    {sku:'CAL-OTR-025-02', brand:'Otro', cat:'Calzado', costo:32772, precio:78990, markup:2.41, size:'38.5', stockC:2, stockT:2, name:'calzado caterpillar rugged crux'},
    {sku:'CAL-OTR-025-03', brand:'Otro', cat:'Calzado', costo:32772, precio:78990, markup:2.41, size:'39', stockC:2, stockT:2, name:'calzado caterpillar rugged crux'},
    {sku:'CAL-OTR-025-04', brand:'Otro', cat:'Calzado', costo:32772, precio:78990, markup:2.41, size:'39.5', stockC:2, stockT:2, name:'calzado caterpillar rugged crux'},
    {sku:'CAL-OTR-025-05', brand:'Otro', cat:'Calzado', costo:32772, precio:78990, markup:2.41, size:'40', stockC:1, stockT:1, name:'calzado caterpillar rugged crux'},
    {sku:'CAL-CAT-008-01', brand:'Caterpillar', cat:'Calzado', costo:38883, precio:69989, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado caterpillar scout slip'},
    {sku:'CAL-CAT-008-02', brand:'Caterpillar', cat:'Calzado', costo:38883, precio:69989, markup:1.8, size:'43', stockC:0, stockT:0, name:'calzado caterpillar scout slip'},
    {sku:'CAL-CAT-008-03', brand:'Caterpillar', cat:'Calzado', costo:38883, precio:69989, markup:1.8, size:'43.5', stockC:0, stockT:0, name:'calzado caterpillar scout slip'},
    {sku:'CAL-CAT-009-01', brand:'Caterpillar', cat:'Calzado', costo:40550, precio:72990, markup:1.8, size:'43', stockC:0, stockT:0, name:'calzado caterpillar ventura hiker lo'},
    {sku:'CAL-CAT-009-02', brand:'Caterpillar', cat:'Calzado', costo:40550, precio:72990, markup:1.8, size:'43', stockC:0, stockT:0, name:'calzado caterpillar ventura hiker lo'},
    {sku:'CAL-CAT-009-03', brand:'Caterpillar', cat:'Calzado', costo:40550, precio:72990, markup:1.8, size:'43.5', stockC:0, stockT:0, name:'calzado caterpillar ventura hiker lo'},
    {sku:'CAL-CAT-010-01', brand:'Caterpillar', cat:'Calzado', costo:37772, precio:67990, markup:1.8, size:'37.5', stockC:1, stockT:1, name:'calzado caterpillar zoom'},
    {sku:'CAL-CAT-010-02', brand:'Caterpillar', cat:'Calzado', costo:37772, precio:67990, markup:1.8, size:'38', stockC:1, stockT:1, name:'calzado caterpillar zoom'},
    {sku:'CAL-CAT-010-03', brand:'Caterpillar', cat:'Calzado', costo:37772, precio:67990, markup:1.8, size:'39.5', stockC:1, stockT:1, name:'calzado caterpillar zoom'},
    {sku:'CAL-CAT-010-04', brand:'Caterpillar', cat:'Calzado', costo:37772, precio:67990, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado caterpillar zoom'},
    {sku:'CAL-CMP-001-01', brand:'CMP', cat:'Calzado', costo:49722, precio:89500, markup:1.8, size:'37', stockC:1, stockT:1, name:'calzado cmp alcor mid'},
    {sku:'CAL-CMP-001-02', brand:'CMP', cat:'Calzado', costo:49722, precio:89500, markup:1.8, size:'39', stockC:0, stockT:0, name:'calzado cmp alcor mid'},
    {sku:'CAL-CMP-002-01', brand:'CMP', cat:'Calzado', costo:44994, precio:80989, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado cmp antracite torba'},
    {sku:'CAL-CMP-002-02', brand:'CMP', cat:'Calzado', costo:44994, precio:80989, markup:1.8, size:'41', stockC:1, stockT:1, name:'calzado cmp antracite torba'},
    {sku:'CAL-CMP-002-03', brand:'CMP', cat:'Calzado', costo:44994, precio:80989, markup:1.8, size:'42', stockC:0, stockT:0, name:'calzado cmp antracite torba'},
    {sku:'CAL-CMP-003-01', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'41', stockC:1, stockT:1, name:'calzado cmp asphalt rose'},
    {sku:'CAL-CMP-004-01', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'40', stockC:0, stockT:0, name:'calzado cmp asphalt syrah'},
    {sku:'CAL-CMP-005-01', brand:'CMP', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'41', stockC:1, stockT:1, name:'calzado cmp bota nero'},
    {sku:'CAL-CMP-006-01', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'40', stockC:2, stockT:2, name:'calzado cmp castoro'},
    {sku:'CAL-CMP-006-02', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'41', stockC:0, stockT:0, name:'calzado cmp castoro'},
    {sku:'CAL-CMP-007-01', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'40', stockC:0, stockT:0, name:'calzado cmp cosmo plutone'},
    {sku:'CAL-CMP-007-02', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'41', stockC:1, stockT:1, name:'calzado cmp cosmo plutone'},
    {sku:'CAL-OTR-026-01', brand:'Otro', cat:'Calzado', costo:44994, precio:80989, markup:1.8, size:'42', stockC:0, stockT:0, name:'calzado cmp graffite antracite'},
    {sku:'CAL-OTR-026-02', brand:'Otro', cat:'Calzado', costo:44994, precio:80989, markup:1.8, size:'44', stockC:0, stockT:0, name:'calzado cmp graffite antracite'},
    {sku:'CAL-CMP-008-01', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado cmp grey fuxia'},
    {sku:'CAL-CMP-008-02', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'40', stockC:3, stockT:3, name:'calzado cmp grey fuxia'},
    {sku:'CAL-CMP-009-01', brand:'CMP', cat:'Calzado', costo:47772, precio:85990, markup:1.8, size:'37', stockC:0, stockT:0, name:'calzado cmp heka blue berry'},
    {sku:'CAL-CMP-009-02', brand:'CMP', cat:'Calzado', costo:47772, precio:85990, markup:1.8, size:'38', stockC:4, stockT:4, name:'calzado cmp heka blue berry'},
    {sku:'CAL-CMP-009-03', brand:'CMP', cat:'Calzado', costo:47772, precio:85990, markup:1.8, size:'39', stockC:3, stockT:3, name:'calzado cmp heka blue berry'},
    {sku:'CAL-CMP-009-04', brand:'CMP', cat:'Calzado', costo:47772, precio:85990, markup:1.8, size:'40', stockC:2, stockT:2, name:'calzado cmp heka blue berry'},
    {sku:'CAL-CMP-010-01', brand:'CMP', cat:'Calzado', costo:48883, precio:87989, markup:1.8, size:'38', stockC:3, stockT:3, name:'calzado cmp mid antracite'},
    {sku:'CAL-OTR-027-01', brand:'Otro', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'39', stockC:1, stockT:1, name:'calzado cmp nero verde fluo'},
    {sku:'CAL-OTR-027-02', brand:'Otro', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'40', stockC:2, stockT:2, name:'calzado cmp nero verde fluo'},
    {sku:'CAL-OTR-027-03', brand:'Otro', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'41', stockC:1, stockT:1, name:'calzado cmp nero verde fluo'},
    {sku:'CAL-OTR-027-04', brand:'Otro', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'42', stockC:0, stockT:0, name:'calzado cmp nero verde fluo'},
    {sku:'CAL-OTR-027-05', brand:'Otro', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'43', stockC:2, stockT:2, name:'calzado cmp nero verde fluo'},
    {sku:'CAL-OTR-027-06', brand:'Otro', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'44', stockC:2, stockT:2, name:'calzado cmp nero verde fluo'},
    {sku:'CAL-CMP-011-01', brand:'CMP', cat:'Calzado', costo:44333, precio:79799, markup:1.8, size:'39', stockC:0, stockT:0, name:'calzado cmp rigel wood arena'},
    {sku:'CAL-CMP-012-01', brand:'CMP', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'36', stockC:2, stockT:2, name:'calzado cmp sheratan gesso'},
    {sku:'CAL-CMP-012-02', brand:'CMP', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'37', stockC:2, stockT:2, name:'calzado cmp sheratan gesso'},
    {sku:'CAL-CMP-012-03', brand:'CMP', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'39', stockC:3, stockT:3, name:'calzado cmp sheratan gesso'},
    {sku:'CAL-CMP-012-04', brand:'CMP', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado cmp sheratan gesso'},
    {sku:'CAL-CMP-013-01', brand:'CMP', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado cmp slippers carminio'},
    {sku:'CAL-CMP-013-02', brand:'CMP', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'38', stockC:2, stockT:2, name:'calzado cmp slippers carminio'},
    {sku:'CAL-CMP-014-01', brand:'CMP', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'36', stockC:3, stockT:3, name:'calzado cmp slippers ice mel'},
    {sku:'CAL-CMP-014-02', brand:'CMP', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'38', stockC:1, stockT:1, name:'calzado cmp slippers ice mel'},
    {sku:'CAL-CMP-015-01', brand:'CMP', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'36', stockC:2, stockT:2, name:'calzado cmp slippers nero'},
    {sku:'CAL-CMP-015-02', brand:'CMP', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'38', stockC:3, stockT:3, name:'calzado cmp slippers nero'},
    {sku:'CAL-OTR-028-01', brand:'Otro', cat:'Calzado', costo:48883, precio:87989, markup:1.8, size:'43', stockC:0, stockT:0, name:'calzado cmp titanio'},
    {sku:'CAL-OTR-028-02', brand:'Otro', cat:'Calzado', costo:48883, precio:87989, markup:1.8, size:'44', stockC:1, stockT:1, name:'calzado cmp titanio'},
    {sku:'CAL-OTR-028-03', brand:'Otro', cat:'Calzado', costo:48883, precio:87989, markup:1.8, size:'45', stockC:0, stockT:0, name:'calzado cmp titanio'},
    {sku:'CAL-SOR-001-01', brand:'Sorel', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'36.5', stockC:0, stockT:0, name:'calzado invierno Sorel'},
    {sku:'CAL-LIP-001-01', brand:'Lippi', cat:'Calzado', costo:54994, precio:98989, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado lippi all terra mid'},
    {sku:'CAL-LIP-001-02', brand:'Lippi', cat:'Calzado', costo:54994, precio:98989, markup:1.8, size:'39', stockC:0, stockT:0, name:'calzado lippi all terra mid'},
    {sku:'CAL-LIP-001-03', brand:'Lippi', cat:'Calzado', costo:54994, precio:98989, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado lippi all terra mid'},
    {sku:'CAL-LIP-002-01', brand:'Lippi', cat:'Calzado', costo:51661, precio:92990, markup:1.8, size:'44', stockC:0, stockT:0, name:'calzado lippi blue petroleum'},
    {sku:'CAL-LIP-003-01', brand:'Lippi', cat:'Calzado', costo:51661, precio:92990, markup:1.8, size:'37', stockC:1, stockT:1, name:'calzado lippi iron stone bdry'},
    {sku:'CAL-LIP-004-01', brand:'Lippi', cat:'Calzado', costo:27772, precio:49990, markup:1.8, size:'35', stockC:1, stockT:1, name:'calzado lippi panal flowshell'},
    {sku:'CAL-LIP-005-01', brand:'Lippi', cat:'Calzado', costo:52772, precio:94990, markup:1.8, size:'35', stockC:1, stockT:1, name:'calzado lippi puelo cs hi'},
    {sku:'CAL-LIP-005-02', brand:'Lippi', cat:'Calzado', costo:52772, precio:94990, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado lippi puelo cs hi'},
    {sku:'CAL-LIP-005-03', brand:'Lippi', cat:'Calzado', costo:52772, precio:94990, markup:1.8, size:'38', stockC:0, stockT:0, name:'calzado lippi puelo cs hi'},
    {sku:'CAL-LIP-005-04', brand:'Lippi', cat:'Calzado', costo:52772, precio:94990, markup:1.8, size:'39', stockC:0, stockT:0, name:'calzado lippi puelo cs hi'},
    {sku:'CAL-LIP-005-05', brand:'Lippi', cat:'Calzado', costo:52772, precio:94990, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado lippi puelo cs hi'},
    {sku:'CAL-LIP-006-01', brand:'Lippi', cat:'Calzado', costo:53883, precio:96989, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado lippi tellus mid'},
    {sku:'CAL-LIP-006-02', brand:'Lippi', cat:'Calzado', costo:53883, precio:96989, markup:1.8, size:'38', stockC:0, stockT:0, name:'calzado lippi tellus mid'},
    {sku:'CAL-LIP-006-03', brand:'Lippi', cat:'Calzado', costo:53883, precio:96989, markup:1.8, size:'39', stockC:1, stockT:1, name:'calzado lippi tellus mid'},
    {sku:'CAL-LIP-006-04', brand:'Lippi', cat:'Calzado', costo:53883, precio:96989, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado lippi tellus mid'},
    {sku:'CAL-CMP-016-01', brand:'CMP', cat:'Calzado', costo:53883, precio:96989, markup:1.8, size:'35', stockC:0, stockT:0, name:'calzado lippi tellus uva'},
    {sku:'CAL-LIP-007-01', brand:'Lippi', cat:'Calzado', costo:51661, precio:92990, markup:1.8, size:'35', stockC:0, stockT:0, name:'calzado lippi vulcano iron'},
    {sku:'CAL-LIP-007-02', brand:'Lippi', cat:'Calzado', costo:51661, precio:92990, markup:1.8, size:'36', stockC:1, stockT:1, name:'calzado lippi vulcano iron'},
    {sku:'CAL-MER-001-01', brand:'Merrell', cat:'Calzado', costo:61105, precio:109989, markup:1.8, size:'37', stockC:1, stockT:1, name:'calzado merrell alverstone'},
    {sku:'CAL-MER-001-02', brand:'Merrell', cat:'Calzado', costo:61105, precio:109989, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado merrell alverstone'},
    {sku:'CAL-MER-002-01', brand:'Merrell', cat:'Calzado', costo:53444, precio:96199, markup:1.8, size:'45', stockC:2, stockT:2, name:'calzado merrell moab 2 vent'},
    {sku:'CAL-MER-003-01', brand:'Merrell', cat:'Calzado', costo:51222, precio:92200, markup:1.8, size:'41.5', stockC:1, stockT:1, name:'calzado merrell moab 3 moss'},
    {sku:'CAL-MER-004-01', brand:'Merrell', cat:'Calzado', costo:51888, precio:93398, markup:1.8, size:'40', stockC:0, stockT:0, name:'calzado merrell speed solo'},
    {sku:'CAL-MER-004-02', brand:'Merrell', cat:'Calzado', costo:51888, precio:93398, markup:1.8, size:'43.5', stockC:0, stockT:0, name:'calzado merrell speed solo'},
    {sku:'CAL-MER-005-01', brand:'Merrell', cat:'Calzado', costo:43833, precio:78899, markup:1.8, size:'40', stockC:1, stockT:1, name:'calzado merrell wildwood'},
    {sku:'CAL-UND-001-01', brand:'Under Armour', cat:'Calzado', costo:36105, precio:64989, markup:1.8, size:'38.5', stockC:0, stockT:0, name:'calzado under armour w charged'},
    {sku:'CAL-UND-001-02', brand:'Under Armour', cat:'Calzado', costo:36105, precio:64989, markup:1.8, size:'39', stockC:1, stockT:1, name:'calzado under armour w charged'},
    {sku:'CAL-UND-002-01', brand:'Under Armour', cat:'Calzado', costo:36105, precio:64989, markup:1.8, size:'38', stockC:2, stockT:2, name:'calzado under armour w surge2'},
    {sku:'CAL-UND-002-02', brand:'Under Armour', cat:'Calzado', costo:36105, precio:64989, markup:1.8, size:'38.5', stockC:1, stockT:1, name:'calzado under armour w surge2'},
    {sku:'CAL-VAN-002-01', brand:'Vans', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'29', stockC:3, stockT:3, name:'calzado vans canvas black'},
    {sku:'CAL-VAN-002-02', brand:'Vans', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'30', stockC:2, stockT:2, name:'calzado vans canvas black'},
    {sku:'CAL-VAN-002-03', brand:'Vans', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'32', stockC:1, stockT:1, name:'calzado vans canvas black'},
    {sku:'CAL-MC-001-01', brand:'Mc Gregor', cat:'Calzado', costo:11388, precio:20498, markup:1.8, size:'L', stockC:1, stockT:1, name:'camisa Mcgregor blanca'},
    {sku:'CAL-MC-001-02', brand:'Mc Gregor', cat:'Calzado', costo:11388, precio:20498, markup:1.8, size:'M', stockC:1, stockT:1, name:'camisa Mcgregor blanca'},
    {sku:'CAL-MC-002-01', brand:'Mc Gregor', cat:'Calzado', costo:12500, precio:22500, markup:1.8, size:'L', stockC:1, stockT:1, name:'camisa Mcgregor cuadros rojo'},
    {sku:'CAL-MC-003-01', brand:'Mc Gregor', cat:'Calzado', costo:12216, precio:21989, markup:1.8, size:'2XL', stockC:0, stockT:0, name:'camisa Mcgregor franela verde'},
    {sku:'CAL-MC-003-02', brand:'Mc Gregor', cat:'Calzado', costo:12216, precio:21989, markup:1.8, size:'L', stockC:1, stockT:1, name:'camisa Mcgregor franela verde'},
    {sku:'CAL-MC-003-03', brand:'Mc Gregor', cat:'Calzado', costo:12216, precio:21989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Mcgregor franela verde'},
    {sku:'CAL-MC-004-01', brand:'Mc Gregor', cat:'Calzado', costo:11388, precio:20498, markup:1.8, size:'M', stockC:1, stockT:1, name:'camisa Mcgregor trevira cuadros'},
    {sku:'CAL-MC-004-02', brand:'Mc Gregor', cat:'Calzado', costo:11388, precio:20498, markup:1.8, size:'S', stockC:0, stockT:0, name:'camisa Mcgregor trevira cuadros'},
    {sku:'CAL-MC-004-03', brand:'Mc Gregor', cat:'Calzado', costo:11388, precio:20498, markup:1.8, size:'2XL', stockC:4, stockT:4, name:'camisa Mcgregor trevira cuadros'},
    {sku:'CAL-POT-004-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros Button 003'},
    {sku:'CAL-POT-005-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros Button 004'},
    {sku:'CAL-POT-006-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:3, stockT:3, name:'camisa Potros Button 005'},
    {sku:'CAL-POT-007-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'M', stockC:0, stockT:0, name:'camisa Potros fantasia 001'},
    {sku:'CAL-POT-008-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros fantasia 002'},
    {sku:'CAL-POT-009-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros fantasia 005'},
    {sku:'CAL-MC-005-01', brand:'Mc Gregor', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros fantasia 007'},
    {sku:'CAL-POT-010-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros fantasia C30'},
    {sku:'CAL-MC-006-01', brand:'Mc Gregor', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:3, stockT:3, name:'camisa Potros fantasia design'},
    {sku:'CAL-POT-011-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros fantasia slim 001'},
    {sku:'CAL-POT-012-01', brand:'Potros', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros oxford 002'},
    {sku:'CAL-MC-007-01', brand:'Mc Gregor', cat:'Calzado', costo:12772, precio:22990, markup:1.8, size:'S', stockC:1, stockT:1, name:'camisa Potros villela franela'},
    {sku:'CAL-MC-007-02', brand:'Mc Gregor', cat:'Calzado', costo:12772, precio:22990, markup:1.8, size:'L', stockC:0, stockT:0, name:'camisa Potros villela franela'},
    {sku:'CAL-OTR-029-01', brand:'Otro', cat:'Calzado', costo:11105, precio:19989, markup:1.8, size:'M', stockC:1, stockT:1, name:'camisa Ripcurl man ray'},
    {sku:'CAL-MC--001-01', brand:'mc-gregor', cat:'Calzado', costo:10000, precio:22990, markup:2.3, size:'L', stockC:1, stockT:1, name:'camisa cuadrille'},
    {sku:'CAL-MC--001-02', brand:'mc-gregor', cat:'Calzado', costo:10000, precio:22990, markup:2.3, size:'XL', stockC:1, stockT:1, name:'camisa cuadrille'},
    {sku:'CAL-OTR-030-01', brand:'Otro', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'L- CREMA', stockC:1, stockT:1, name:'camisa escocesa potros'},
    {sku:'CAL-OTR-030-02', brand:'Otro', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'M-VERDE ALCALA', stockC:1, stockT:1, name:'camisa escocesa potros'},
    {sku:'CAL-OTR-030-03', brand:'Otro', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'L-VERDE ALCALA', stockC:0, stockT:0, name:'camisa escocesa potros'},
    {sku:'CAL-OTR-030-04', brand:'Otro', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'XL -VERDE ALCALA', stockC:1, stockT:1, name:'camisa escocesa potros'},
    {sku:'CAL-OTR-030-05', brand:'Otro', cat:'Calzado', costo:10000, precio:19990, markup:2.0, size:'M-CREMA', stockC:1, stockT:1, name:'camisa escocesa potros'},
    {sku:'CAL-OTR-031-01', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'2XL - verde musgo 017', stockC:1, stockT:1, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-031-02', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'L - azul 077', stockC:0, stockT:0, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-031-03', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'2XL - azul 077', stockC:1, stockT:1, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-031-04', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'L - verde musgo 017', stockC:0, stockT:0, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-031-05', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'M - azul 077', stockC:0, stockT:0, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-031-06', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'M - verde musgo 017', stockC:0, stockT:0, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-031-07', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'XL - verde musgo 017', stockC:0, stockT:0, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-031-08', brand:'Otro', cat:'Calzado', costo:10230, precio:19990, markup:1.95, size:'XL - azul 077', stockC:0, stockT:0, name:'camisa estampada santiago'},
    {sku:'CAL-OTR-032-01', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'L -  CELESTE 071', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-02', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'S - ROSADO 050', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-03', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'S - BLANCA 001', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-04', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'M - ROSADO 050', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-05', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'S -  CELESTE 071', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-06', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'2XL - BLANCA 001', stockC:2, stockT:2, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-07', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'XL - ROSADO 050', stockC:0, stockT:0, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-08', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'2XL - ROSADO 050', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-09', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'2XL -  CELESTE 071', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-10', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'M -  CELESTE 071', stockC:0, stockT:0, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-11', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'XL -  CELESTE 071', stockC:0, stockT:0, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-12', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'3XL - BLANCA 001', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-13', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'L - ROSADO 050', stockC:0, stockT:0, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-14', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'L - BLANCA 001', stockC:0, stockT:0, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-15', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'M - BLANCA 001', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'CAL-OTR-032-16', brand:'Otro', cat:'Calzado', costo:8950, precio:22500, markup:2.51, size:'XL - BLANCA 001', stockC:1, stockT:1, name:'camisa potros oxford colon'},
    {sku:'VAL-KAN-023-01', brand:'Kannu', cat:'Vestuario Alto', costo:11106, precio:19990, markup:1.8, size:'S', stockC:0, stockT:0, name:'camiseta kannu primera capa hombre'},
    {sku:'VAL-KAN-024-01', brand:'Kannu', cat:'Vestuario Alto', costo:11106, precio:19990, markup:1.8, size:'M', stockC:1, stockT:1, name:'camiseta kannu primera capa mujer'},
    {sku:'VAL-KAN-024-02', brand:'Kannu', cat:'Vestuario Alto', costo:11106, precio:19990, markup:1.8, size:'XL', stockC:4, stockT:4, name:'camiseta kannu primera capa mujer'},
    {sku:'VAL-KAN-024-03', brand:'Kannu', cat:'Vestuario Alto', costo:11106, precio:19990, markup:1.8, size:'S', stockC:1, stockT:1, name:'camiseta kannu primera capa mujer'},
    {sku:'VAL-KAN-024-04', brand:'Kannu', cat:'Vestuario Alto', costo:11106, precio:19990, markup:1.8, size:'XS', stockC:0, stockT:0, name:'camiseta kannu primera capa mujer'},
    {sku:'VAL-COL-001-01', brand:'Columbia', cat:'Vestuario Alto', costo:57111, precio:102800, markup:1.8, size:'L', stockC:1, stockT:1, name:'casaca columbia sofshel gris'},
    {sku:'VAL-COL-002-01', brand:'Columbia', cat:'Vestuario Alto', costo:57111, precio:102800, markup:1.8, size:'L G', stockC:0, stockT:0, name:'casaca columbia sofshel negra'},
    {sku:'VAL-ONE-002-01', brand:'Oneill', cat:'Vestuario Alto', costo:36661, precio:65990, markup:1.8, size:'S', stockC:1, stockT:1, name:'casaca oneill cotele cafe h'},
    {sku:'VAL-ONE-003-01', brand:'Oneill', cat:'Vestuario Alto', costo:36661, precio:65990, markup:1.8, size:'XL', stockC:0, stockT:0, name:'casaca oneill cotele cafe m'},
    {sku:'VAL-ONE-004-01', brand:'Oneill', cat:'Vestuario Alto', costo:36661, precio:65990, markup:1.8, size:'M', stockC:1, stockT:1, name:'casaca oneill cotele olivo'},
    {sku:'VAL-ONE-004-02', brand:'Oneill', cat:'Vestuario Alto', costo:36661, precio:65990, markup:1.8, size:'S', stockC:2, stockT:2, name:'casaca oneill cotele olivo'},
    {sku:'VAL-OTR-015-01', brand:'Otro', cat:'Vestuario Alto', costo:28327, precio:69990, markup:2.47, size:'XL', stockC:3, stockT:3, name:'casaca oneill poliester azul'},
    {sku:'VAL-OTR-015-02', brand:'Otro', cat:'Vestuario Alto', costo:28327, precio:69990, markup:2.47, size:'M', stockC:2, stockT:2, name:'casaca oneill poliester azul'},
    {sku:'VAL-OTR-015-03', brand:'Otro', cat:'Vestuario Alto', costo:28327, precio:69990, markup:2.47, size:'L', stockC:3, stockT:3, name:'casaca oneill poliester azul'},
    {sku:'VAL-OTR-016-01', brand:'Otro', cat:'Vestuario Alto', costo:28327, precio:69990, markup:2.47, size:'M', stockC:1, stockT:1, name:'casaca oneill poliester negro'},
    {sku:'VAL-OTR-016-02', brand:'Otro', cat:'Vestuario Alto', costo:28327, precio:69990, markup:2.47, size:'XL', stockC:3, stockT:3, name:'casaca oneill poliester negro'},
    {sku:'VAL-OTR-016-03', brand:'Otro', cat:'Vestuario Alto', costo:28327, precio:69990, markup:2.47, size:'L', stockC:3, stockT:3, name:'casaca oneill poliester negro'},
    {sku:'CAL-ROL-001-01', brand:'Roly', cat:'Calzado', costo:7772, precio:13990, markup:1.8, size:'M', stockC:1, stockT:1, name:'corta viento roly azul'},
    {sku:'CAL-OTR-033-01', brand:'Otro', cat:'Calzado', costo:5000, precio:9990, markup:2.0, size:'celeste cuadrito', stockC:1, stockT:1, name:'delantal cotona blanca, rojo y/o celeste'},
    {sku:'CAL-OTR-033-02', brand:'Otro', cat:'Calzado', costo:5000, precio:9990, markup:2.0, size:'blanca', stockC:3, stockT:3, name:'delantal cotona blanca, rojo y/o celeste'},
    {sku:'CAL-OTR-033-03', brand:'Otro', cat:'Calzado', costo:5000, precio:9990, markup:2.0, size:'roja', stockC:1, stockT:1, name:'delantal cotona blanca, rojo y/o celeste'},
    {sku:'CAL-OTR-034-01', brand:'Otro', cat:'Calzado', costo:2772, precio:4990, markup:1.8, size:'U', stockC:2, stockT:2, name:'estuche 7veinte negro'},
    {sku:'ACC-CAT-001-01', brand:'Caterpillar', cat:'Accesorios', costo:10000, precio:22990, markup:2.3, size:'Verde', stockC:0, stockT:0, name:'gorro Caterpillar Invierno'},
    {sku:'ACC-CAT-001-02', brand:'Caterpillar', cat:'Accesorios', costo:10000, precio:22990, markup:2.3, size:'Gris', stockC:0, stockT:0, name:'gorro Caterpillar Invierno'},
    {sku:'ACC-ONE-002-01', brand:'Oneill', cat:'Accesorios', costo:6661, precio:11990, markup:1.8, size:'U', stockC:0, stockT:0, name:'gorro oneill beanies gris'},
    {sku:'ACC-ONE-003-01', brand:'Oneill', cat:'Accesorios', costo:6661, precio:11990, markup:1.8, size:'U', stockC:2, stockT:2, name:'gorro oneill beanies negro'},
    {sku:'ACC-OTR-009-01', brand:'Otro', cat:'Accesorios', costo:13883, precio:24990, markup:1.8, size:'L-XL', stockC:1, stockT:1, name:'gorros lippi wool beanie negro'},
    {sku:'ACC-OTR-009-02', brand:'Otro', cat:'Accesorios', costo:13883, precio:24990, markup:1.8, size:'S-M', stockC:1, stockT:1, name:'gorros lippi wool beanie negro'},
    {sku:'ACC-LIP-004-01', brand:'Lippi', cat:'Accesorios', costo:13883, precio:24990, markup:1.8, size:'XL', stockC:0, stockT:0, name:'guantes lippi b- connect termico'},
    {sku:'CAL-POT-013-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'40', stockC:2, stockT:2, name:'jeans potros clasico azul denim'},
    {sku:'CAL-POT-014-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'52', stockC:1, stockT:1, name:'jeans potros regulart fit 004'},
    {sku:'CAL-POT-014-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:1, stockT:1, name:'jeans potros regulart fit 004'},
    {sku:'CAL-POT-015-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'44', stockC:0, stockT:0, name:'jeans potros regulart fit 089'},
    {sku:'CAL-POT-015-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'48', stockC:0, stockT:0, name:'jeans potros regulart fit 089'},
    {sku:'CAL-POT-015-03', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'48', stockC:1, stockT:1, name:'jeans potros regulart fit 089'},
    {sku:'CAL-POT-015-04', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'50', stockC:0, stockT:0, name:'jeans potros regulart fit 089'},
    {sku:'CAL-POT-015-05', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'52', stockC:1, stockT:1, name:'jeans potros regulart fit 089'},
    {sku:'CAL-POT-015-06', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:1, stockT:1, name:'jeans potros regulart fit 089'},
    {sku:'CAL-POT-016-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:0, stockT:0, name:'jeans potros regulart fit 09'},
    {sku:'CAL-POT-017-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'52', stockC:0, stockT:0, name:'jeans potros regulart fit denim'},
    {sku:'CAL-POT-017-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:1, stockT:1, name:'jeans potros regulart fit denim'},
    {sku:'CAL-POT-017-03', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'56', stockC:0, stockT:0, name:'jeans potros regulart fit denim'},
    {sku:'CAL-POT-018-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'42', stockC:0, stockT:0, name:'jeans potros spandex slim 089'},
    {sku:'CAL-POT-018-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'48', stockC:1, stockT:1, name:'jeans potros spandex slim 089'},
    {sku:'CAL-POT-018-03', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'50', stockC:0, stockT:0, name:'jeans potros spandex slim 089'},
    {sku:'CAL-POT-018-04', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'52', stockC:1, stockT:1, name:'jeans potros spandex slim 089'},
    {sku:'CAL-POT-018-05', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:1, stockT:1, name:'jeans potros spandex slim 089'},
    {sku:'CAL-POT-019-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'42', stockC:1, stockT:1, name:'jeans potros spandex slim fit'},
    {sku:'CAL-POT-019-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'44', stockC:0, stockT:0, name:'jeans potros spandex slim fit'},
    {sku:'CAL-POT-019-03', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'52', stockC:0, stockT:0, name:'jeans potros spandex slim fit'},
    {sku:'CAL-POT-019-04', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:0, stockT:0, name:'jeans potros spandex slim fit'},
    {sku:'CAL-POT-020-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'42', stockC:1, stockT:1, name:'jeans potros ultra slim'},
    {sku:'CAL-POT-020-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'44', stockC:0, stockT:0, name:'jeans potros ultra slim'},
    {sku:'CAL-POT-020-03', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'46', stockC:0, stockT:0, name:'jeans potros ultra slim'},
    {sku:'CAL-POT-020-04', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'48', stockC:1, stockT:1, name:'jeans potros ultra slim'},
    {sku:'CAL-POT-020-05', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'50', stockC:1, stockT:1, name:'jeans potros ultra slim'},
    {sku:'CAL-POT-020-06', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'52', stockC:1, stockT:1, name:'jeans potros ultra slim'},
    {sku:'CAL-POT-020-07', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:1, stockT:1, name:'jeans potros ultra slim'},
    {sku:'CAL-POT-021-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'42', stockC:1, stockT:1, name:'jeans potros ultra slim 09'},
    {sku:'CAL-POT-021-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'48', stockC:0, stockT:0, name:'jeans potros ultra slim 09'},
    {sku:'CAL-POT-022-01', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'48', stockC:2, stockT:2, name:'jeans potros ultra slim claro'},
    {sku:'CAL-POT-022-02', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'50', stockC:2, stockT:2, name:'jeans potros ultra slim claro'},
    {sku:'CAL-POT-022-03', brand:'Potros', cat:'Calzado', costo:16661, precio:29990, markup:1.8, size:'54', stockC:1, stockT:1, name:'jeans potros ultra slim claro'},
    {sku:'ACC-KAN-003-01', brand:'Kannu', cat:'Accesorios', costo:9994, precio:17990, markup:1.8, size:'U', stockC:0, stockT:0, name:'jockey kannu cotele ladrillo'},
    {sku:'ACC-MER-001-01', brand:'Mercedes Benz', cat:'Accesorios', costo:8328, precio:14990, markup:1.8, size:'M', stockC:1, stockT:1, name:'jockey mercedes rojo'},
    {sku:'ACC-ONE-004-01', brand:'Oneill', cat:'Accesorios', costo:8328, precio:14990, markup:1.8, size:'U', stockC:8, stockT:8, name:'jockey oneill blanco'},
    {sku:'CAL-OTR-035-01', brand:'Otro', cat:'Calzado', costo:44444, precio:79999, markup:1.8, size:'unica', stockC:1, stockT:1, name:'manta artesanal cuervo'},
    {sku:'CAL-7V-001-01', brand:'7 Veinte', cat:'Calzado', costo:8327, precio:14989, markup:1.8, size:'u', stockC:1, stockT:1, name:'mochila 7 veinte cassette'},
    {sku:'CAL-OTR-036-01', brand:'Otro', cat:'Calzado', costo:19438, precio:34988, markup:1.8, size:'u', stockC:1, stockT:1, name:'mochila WB rennell green'},
    {sku:'CAL-HUS-002-01', brand:'Hush Puppies', cat:'Calzado', costo:8327, precio:14989, markup:1.8, size:'u', stockC:1, stockT:1, name:'mochila hush puppies C18 HP live'},
    {sku:'CAL-HUS-003-01', brand:'Hush Puppies', cat:'Calzado', costo:8327, precio:14989, markup:1.8, size:'u', stockC:1, stockT:1, name:'mochila hush puppies backpack'},
    {sku:'CAL-OTR-037-01', brand:'Otro', cat:'Calzado', costo:22216, precio:39989, markup:1.8, size:'U', stockC:2, stockT:2, name:'mochila jansport russet red'},
    {sku:'CAL-FJA-001-01', brand:'Fjall Raven', cat:'Calzado', costo:38883, precio:69989, markup:1.8, size:'u', stockC:1, stockT:1, name:'mochila kanken deep blue'},
    {sku:'CAL-OTR-038-01', brand:'Otro', cat:'Calzado', costo:9990, precio:37990, markup:3.8, size:'u', stockC:0, stockT:0, name:'mochila polo ralph laurent'},
    {sku:'VBJ-OTR-008-01', brand:'Otro', cat:'Vestuario Bajo', costo:5000, precio:9990, markup:2.0, size:'XS', stockC:1, stockT:1, name:'pantalon buzo colegio'},
    {sku:'VBJ-OTR-008-02', brand:'Otro', cat:'Vestuario Bajo', costo:5000, precio:9990, markup:2.0, size:'12 - unisex', stockC:1, stockT:1, name:'pantalon buzo colegio'},
    {sku:'VBJ-OTR-009-01', brand:'Otro', cat:'Vestuario Bajo', costo:22216, precio:39989, markup:1.8, size:'L', stockC:0, stockT:0, name:'pantalon kannu hikking force 079'},
    {sku:'VBJ-OTR-009-02', brand:'Otro', cat:'Vestuario Bajo', costo:22216, precio:39989, markup:1.8, size:'S', stockC:0, stockT:0, name:'pantalon kannu hikking force 079'},
    {sku:'VBJ-OTR-009-03', brand:'Otro', cat:'Vestuario Bajo', costo:22216, precio:39989, markup:1.8, size:'XL', stockC:0, stockT:0, name:'pantalon kannu hikking force 079'},
    {sku:'VBJ-OTR-009-04', brand:'Otro', cat:'Vestuario Bajo', costo:22216, precio:39989, markup:1.8, size:'M', stockC:1, stockT:1, name:'pantalon kannu hikking force 079'},
    {sku:'VBJ-KAN-006-01', brand:'Kannu', cat:'Vestuario Bajo', costo:11106, precio:19990, markup:1.8, size:'M', stockC:0, stockT:0, name:'pantalon kannu primera capa hombre'},
    {sku:'VBJ-KAN-006-02', brand:'Kannu', cat:'Vestuario Bajo', costo:11106, precio:19990, markup:1.8, size:'S', stockC:0, stockT:0, name:'pantalon kannu primera capa hombre'},
    {sku:'VBJ-KAN-006-03', brand:'Kannu', cat:'Vestuario Bajo', costo:11106, precio:19990, markup:1.8, size:'XL', stockC:2, stockT:2, name:'pantalon kannu primera capa hombre'},
    {sku:'VBJ-KAN-007-01', brand:'Kannu', cat:'Vestuario Bajo', costo:11106, precio:19990, markup:1.8, size:'XS', stockC:3, stockT:3, name:'pantalon kannu primera capa mujer'},
    {sku:'VBJ-KAN-007-02', brand:'Kannu', cat:'Vestuario Bajo', costo:11106, precio:19990, markup:1.8, size:'XL', stockC:3, stockT:3, name:'pantalon kannu primera capa mujer'},
    {sku:'VBJ-KAN-007-03', brand:'Kannu', cat:'Vestuario Bajo', costo:11106, precio:19990, markup:1.8, size:'2XL', stockC:6, stockT:6, name:'pantalon kannu primera capa mujer'},
    {sku:'VBJ-KAN-008-01', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'XL - sauco', stockC:1, stockT:1, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-02', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'M - BEIGE', stockC:1, stockT:1, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-03', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'S - BEIGE', stockC:1, stockT:1, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-04', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'L - SAUCO', stockC:0, stockT:0, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-05', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'M - SAUCO', stockC:0, stockT:0, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-06', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'L - BEIGE', stockC:1, stockT:1, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-07', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'XL BEIGE', stockC:0, stockT:0, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-08', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'S - SAUCO', stockC:0, stockT:0, name:'pantalon trekking mujer'},
    {sku:'VBJ-KAN-008-09', brand:'kannu', cat:'Vestuario Bajo', costo:17490, precio:41990, markup:2.4, size:'2XL - BEIGE', stockC:0, stockT:0, name:'pantalon trekking mujer'},
    {sku:'VAL-KAN-025-01', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'M', stockC:0, stockT:0, name:'parka kannu acolchada 081'},
    {sku:'VAL-KAN-025-02', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'XL', stockC:1, stockT:1, name:'parka kannu acolchada 081'},
    {sku:'VAL-KAN-025-03', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'L', stockC:1, stockT:1, name:'parka kannu acolchada 081'},
    {sku:'VAL-KAN-025-04', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'3XL', stockC:1, stockT:1, name:'parka kannu acolchada 081'},
    {sku:'VAL-KAN-025-05', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'S', stockC:1, stockT:1, name:'parka kannu acolchada 081'},
    {sku:'VAL-KAN-025-06', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'2XL', stockC:1, stockT:1, name:'parka kannu acolchada 081'},
    {sku:'VAL-KAN-025-07', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'XS', stockC:1, stockT:1, name:'parka kannu acolchada 081'},
    {sku:'VAL-KAN-026-01', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'L', stockC:0, stockT:0, name:'parka kannu calipso 081 hom'},
    {sku:'VAL-KAN-026-02', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'M', stockC:1, stockT:1, name:'parka kannu calipso 081 hom'},
    {sku:'VAL-KAN-026-03', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'XL', stockC:0, stockT:0, name:'parka kannu calipso 081 hom'},
    {sku:'VAL-KAN-026-04', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'2XL', stockC:0, stockT:0, name:'parka kannu calipso 081 hom'},
    {sku:'VAL-KAN-027-01', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'S', stockC:1, stockT:1, name:'parka kannu double face 009'},
    {sku:'VAL-KAN-028-01', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'L', stockC:1, stockT:1, name:'parka kannu double face 079'},
    {sku:'VAL-KAN-029-01', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'M', stockC:0, stockT:0, name:'parka kannu double face 081'},
    {sku:'VAL-KAN-029-02', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'S', stockC:1, stockT:1, name:'parka kannu double face 081'},
    {sku:'VAL-KAN-030-01', brand:'Kannu', cat:'Vestuario Alto', costo:54994, precio:98989, markup:1.8, size:'S', stockC:1, stockT:1, name:'parka kannu impermeable verd.'},
    {sku:'VAL-KAN-031-01', brand:'Kannu', cat:'Vestuario Alto', costo:38883, precio:69989, markup:1.8, size:'4XL', stockC:5, stockT:5, name:'parka kannu outdoor azul R'},
    {sku:'VAL-KAN-032-01', brand:'Kannu', cat:'Vestuario Alto', costo:54994, precio:98989, markup:1.8, size:'L', stockC:0, stockT:0, name:'parka kannu print mujer lila'},
    {sku:'VAL-KAN-033-01', brand:'Kannu', cat:'Vestuario Alto', costo:44438, precio:79988, markup:1.8, size:'M', stockC:0, stockT:0, name:'parka kannu termosellada'},
    {sku:'VAL-KAN-034-01', brand:'Kannu', cat:'Vestuario Alto', costo:35550, precio:63990, markup:1.8, size:'S', stockC:1, stockT:1, name:'parka kannu ventisquero'},
    {sku:'VAL-ONE-005-01', brand:'Oneill', cat:'Vestuario Alto', costo:47666, precio:85799, markup:1.8, size:'L', stockC:2, stockT:2, name:'parka oneill negro chiporro'},
    {sku:'ACC-OTR-010-01', brand:'Otro', cat:'Accesorios', costo:5550, precio:9990, markup:1.8, size:'U', stockC:0, stockT:0, name:'perfume euroluxe 663 hombre'},
    {sku:'ACC-OTR-011-01', brand:'Otro', cat:'Accesorios', costo:11944, precio:21500, markup:1.8, size:'U', stockC:0, stockT:0, name:'perfume halloween kiss sexy'},
    {sku:'ACC-OTR-012-01', brand:'Otro', cat:'Accesorios', costo:5550, precio:9990, markup:1.8, size:'U', stockC:1, stockT:1, name:'perfume magnate 30 hombre'},
    {sku:'VAL-CMP-001-01', brand:'CMP', cat:'Vestuario Alto', costo:21388, precio:38498, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar CMP jacket mujer'},
    {sku:'VAL-KAN-035-01', brand:'Kannu', cat:'Vestuario Alto', costo:24994, precio:44989, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polar kannu bicolor 053 fucs'},
    {sku:'VAL-KAN-036-01', brand:'Kannu', cat:'Vestuario Alto', costo:24994, precio:44989, markup:1.8, size:'S', stockC:1, stockT:1, name:'polar kannu bicolor 077 az'},
    {sku:'VAL-KAN-037-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar kannu cuadrito 098 V C'},
    {sku:'VAL-KAN-037-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'2XL', stockC:0, stockT:0, name:'polar kannu cuadrito 098 V C'},
    {sku:'VAL-KAN-037-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'polar kannu cuadrito 098 V C'},
    {sku:'VAL-KAN-038-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:0, stockT:0, name:'polar kannu cuadrito calipso'},
    {sku:'VAL-KAN-038-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polar kannu cuadrito calipso'},
    {sku:'VAL-KAN-038-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'2XL', stockC:1, stockT:1, name:'polar kannu cuadrito calipso'},
    {sku:'VAL-KAN-039-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'polar kannu cuadritos calipso'},
    {sku:'VAL-KAN-039-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar kannu cuadritos calipso'},
    {sku:'VAL-KAN-040-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar kannu cuadritos coral'},
    {sku:'VAL-KAN-040-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'2XL', stockC:1, stockT:1, name:'polar kannu cuadritos coral'},
    {sku:'VAL-KAN-040-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polar kannu cuadritos coral'},
    {sku:'VAL-KAN-040-04', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:1, stockT:1, name:'polar kannu cuadritos coral'},
    {sku:'VAL-KAN-040-05', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'polar kannu cuadritos coral'},
    {sku:'VAL-KAN-041-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'polar kannu cuadritos verde'},
    {sku:'VAL-KAN-041-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'2XL', stockC:1, stockT:1, name:'polar kannu cuadritos verde'},
    {sku:'VAL-KAN-041-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar kannu cuadritos verde'},
    {sku:'VAL-KAN-042-01', brand:'Kannu', cat:'Vestuario Alto', costo:25277, precio:45499, markup:1.8, size:'M', stockC:1, stockT:1, name:'polar kannu deportivo 081'},
    {sku:'VAL-KAN-042-02', brand:'Kannu', cat:'Vestuario Alto', costo:25277, precio:45499, markup:1.8, size:'L', stockC:3, stockT:3, name:'polar kannu deportivo 081'},
    {sku:'VAL-KAN-043-01', brand:'Kannu', cat:'Vestuario Alto', costo:22216, precio:39989, markup:1.8, size:'M', stockC:3, stockT:3, name:'polar kannu detalles mujer'},
    {sku:'VAL-KAN-043-02', brand:'Kannu', cat:'Vestuario Alto', costo:22216, precio:39989, markup:1.8, size:'L', stockC:3, stockT:3, name:'polar kannu detalles mujer'},
    {sku:'VAL-OTR-017-01', brand:'Otro', cat:'Vestuario Alto', costo:10827, precio:19489, markup:1.8, size:'4XL', stockC:2, stockT:2, name:'polar kannu half zip azul'},
    {sku:'VAL-KAN-044-01', brand:'Kannu', cat:'Vestuario Alto', costo:10827, precio:19489, markup:1.8, size:'4XL', stockC:1, stockT:1, name:'polar kannu half zip naranjo'},
    {sku:'VAL-KAN-045-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'3XL', stockC:1, stockT:1, name:'polar kannu nature melange'},
    {sku:'VAL-KAN-046-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'XS', stockC:1, stockT:1, name:'polar kannu nature terracota'},
    {sku:'VAL-KAN-047-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'3XL', stockC:1, stockT:1, name:'polar kannu peludo 053 fucs'},
    {sku:'VAL-KAN-048-01', brand:'Kannu', cat:'Vestuario Alto', costo:24994, precio:44989, markup:1.8, size:'3XL', stockC:1, stockT:1, name:'polar kannu peludo 083 turq'},
    {sku:'VAL-KAN-049-01', brand:'Kannu', cat:'Vestuario Alto', costo:16661, precio:29990, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polar kannu running 009'},
    {sku:'VAL-KAN-049-02', brand:'Kannu', cat:'Vestuario Alto', costo:16661, precio:29990, markup:1.8, size:'L', stockC:0, stockT:0, name:'polar kannu running 009'},
    {sku:'VAL-KAN-050-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polar kannu running 081'},
    {sku:'VAL-KAN-051-01', brand:'Kannu', cat:'Vestuario Alto', costo:15550, precio:27990, markup:1.8, size:'S', stockC:1, stockT:1, name:'polar kannu running terra.040'},
    {sku:'VAL-KAN-051-02', brand:'Kannu', cat:'Vestuario Alto', costo:15550, precio:27990, markup:1.8, size:'3XL', stockC:1, stockT:1, name:'polar kannu running terra.040'},
    {sku:'VAL-KAN-051-03', brand:'Kannu', cat:'Vestuario Alto', costo:15550, precio:27990, markup:1.8, size:'XL', stockC:2, stockT:2, name:'polar kannu running terra.040'},
    {sku:'VAL-KAN-052-01', brand:'Kannu', cat:'Vestuario Alto', costo:20550, precio:36990, markup:1.8, size:'2XL', stockC:1, stockT:1, name:'polar kannu square 011 V C'},
    {sku:'VAL-KAN-053-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'polar kannu square 056'},
    {sku:'VAL-KAN-053-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:0, stockT:0, name:'polar kannu square 056'},
    {sku:'VAL-KAN-053-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polar kannu square 056'},
    {sku:'VAL-KAN-054-01', brand:'Kannu', cat:'Vestuario Alto', costo:20550, precio:36990, markup:1.8, size:'3XL', stockC:0, stockT:0, name:'polar kannu square 081 C'},
    {sku:'VAL-KAN-055-01', brand:'Kannu', cat:'Vestuario Alto', costo:20550, precio:36990, markup:1.8, size:'M', stockC:1, stockT:1, name:'polar kannu square 089 denin'},
    {sku:'VAL-KAN-055-02', brand:'Kannu', cat:'Vestuario Alto', costo:20550, precio:36990, markup:1.8, size:'2XL', stockC:0, stockT:0, name:'polar kannu square 089 denin'},
    {sku:'VAL-KAN-056-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polar kannu square renovation'},
    {sku:'VAL-KAN-056-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar kannu square renovation'},
    {sku:'VAL-KAN-056-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'L', stockC:1, stockT:1, name:'polar kannu square renovation'},
    {sku:'VAL-KAN-057-01', brand:'Kannu', cat:'Vestuario Alto', costo:24994, precio:44989, markup:1.8, size:'M', stockC:1, stockT:1, name:'polar kannu teddy 077 azul'},
    {sku:'VAL-KAN-058-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'M', stockC:2, stockT:2, name:'polar kannu thermo 077 azul'},
    {sku:'VAL-KAN-058-02', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polar kannu thermo 077 azul'},
    {sku:'VAL-KAN-058-03', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'2XL', stockC:1, stockT:1, name:'polar kannu thermo 077 azul'},
    {sku:'VAL-KAN-058-04', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'S', stockC:1, stockT:1, name:'polar kannu thermo 077 azul'},
    {sku:'VAL-KAN-058-05', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'L', stockC:1, stockT:1, name:'polar kannu thermo 077 azul'},
    {sku:'VAL-KAN-059-01', brand:'Kannu', cat:'Vestuario Alto', costo:17777, precio:31999, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar kannu thermo native'},
    {sku:'VAL-KAN-060-01', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'2XL', stockC:2, stockT:2, name:'polar kannu thermo pro native'},
    {sku:'VAL-KAN-060-02', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'S', stockC:1, stockT:1, name:'polar kannu thermo pro native'},
    {sku:'VAL-KAN-060-03', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'M', stockC:2, stockT:2, name:'polar kannu thermo pro native'},
    {sku:'VAL-KAN-060-04', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'L', stockC:3, stockT:3, name:'polar kannu thermo pro native'},
    {sku:'VAL-KAN-060-05', brand:'Kannu', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'XL', stockC:2, stockT:2, name:'polar kannu thermo pro native'},
    {sku:'VAL-KAN-061-01', brand:'Kannu', cat:'Vestuario Alto', costo:18327, precio:32989, markup:1.8, size:'L', stockC:0, stockT:0, name:'polar kannu torres del paine'},
    {sku:'VAL-KAN-061-02', brand:'Kannu', cat:'Vestuario Alto', costo:18327, precio:32989, markup:1.8, size:'2XL', stockC:0, stockT:0, name:'polar kannu torres del paine'},
    {sku:'VAL-KAN-062-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polar kannu vintage 042'},
    {sku:'VAL-KAN-062-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'M', stockC:0, stockT:0, name:'polar kannu vintage 042'},
    {sku:'VAL-KAN-062-03', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'2XL', stockC:1, stockT:1, name:'polar kannu vintage 042'},
    {sku:'VAL-OTR-018-01', brand:'Otro', cat:'Vestuario Alto', costo:13883, precio:24989, markup:1.8, size:'4XL', stockC:0, stockT:0, name:'polar kannu zipper 004'},
    {sku:'VAL-KAN-063-01', brand:'Kannu', cat:'Vestuario Alto', costo:13883, precio:24989, markup:1.8, size:'4XL', stockC:2, stockT:2, name:'polar kannu zipper 017'},
    {sku:'VAL-KAN-064-01', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'S', stockC:0, stockT:0, name:'polar kannu zipper bitone'},
    {sku:'VAL-KAN-064-02', brand:'Kannu', cat:'Vestuario Alto', costo:16105, precio:28989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polar kannu zipper bitone'},
    {sku:'VAL-OTR-019-01', brand:'Otro', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'M', stockC:1, stockT:1, name:'polar oneill cang.militar ver.'},
    {sku:'VAL-OTR-019-02', brand:'Otro', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polar oneill cang.militar ver.'},
    {sku:'VAL-OTR-019-03', brand:'Otro', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'L', stockC:2, stockT:2, name:'polar oneill cang.militar ver.'},
    {sku:'VAL-ONE-006-01', brand:'Oneill', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'L', stockC:1, stockT:1, name:'polar oneill canguro c.rojo'},
    {sku:'VAL-ONE-006-02', brand:'Oneill', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'M', stockC:3, stockT:3, name:'polar oneill canguro c.rojo'},
    {sku:'VAL-ONE-006-03', brand:'Oneill', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'S', stockC:1, stockT:1, name:'polar oneill canguro c.rojo'},
    {sku:'VAL-ONE-007-01', brand:'Oneill', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'M', stockC:1, stockT:1, name:'polar oneill canguro gris neg'},
    {sku:'VAL-ONE-007-02', brand:'Oneill', cat:'Vestuario Alto', costo:14438, precio:25988, markup:1.8, size:'L', stockC:2, stockT:2, name:'polar oneill canguro gris neg'},
    {sku:'VAL-OTR-020-01', brand:'Otro', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'L', stockC:0, stockT:0, name:'polar oneill fibra rosado'},
    {sku:'VAL-OTR-020-02', brand:'Otro', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'S', stockC:1, stockT:1, name:'polar oneill fibra rosado'},
    {sku:'VAL-OTR-020-03', brand:'Otro', cat:'Vestuario Alto', costo:21105, precio:37989, markup:1.8, size:'M', stockC:1, stockT:1, name:'polar oneill fibra rosado'},
    {sku:'VAL-OTR-021-01', brand:'Otro', cat:'Vestuario Alto', costo:14439, precio:40990, markup:2.84, size:'S', stockC:7, stockT:7, name:'polar oneill peludo negro cierre comp'},
    {sku:'VAL-OTR-021-02', brand:'Otro', cat:'Vestuario Alto', costo:14439, precio:40990, markup:2.84, size:'M', stockC:0, stockT:0, name:'polar oneill peludo negro cierre comp'},
    {sku:'VAL-OTR-022-01', brand:'Otro', cat:'Vestuario Alto', costo:14439, precio:40990, markup:2.84, size:'S', stockC:9, stockT:9, name:'polar oneill peludo verde cierre comp'},
    {sku:'VAL-OTR-023-01', brand:'Otro', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'XL', stockC:2, stockT:2, name:'polera Lippi negro dry'},
    {sku:'VAL-LIP-001-01', brand:'Lippi', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'L', stockC:0, stockT:0, name:'polera Lippi rosa claro'},
    {sku:'VAL-D3S-001-01', brand:'D3SI', cat:'Vestuario Alto', costo:11105, precio:19989, markup:1.8, size:'4XL', stockC:1, stockT:1, name:'polera d3si deportiva blanca'},
    {sku:'VAL-D3S-001-02', brand:'D3SI', cat:'Vestuario Alto', costo:11105, precio:19989, markup:1.8, size:'M', stockC:4, stockT:4, name:'polera d3si deportiva blanca'},
    {sku:'VAL-D3S-001-03', brand:'D3SI', cat:'Vestuario Alto', costo:11105, precio:19989, markup:1.8, size:'XXL', stockC:1, stockT:1, name:'polera d3si deportiva blanca'},
    {sku:'VAL-D3S-001-04', brand:'D3SI', cat:'Vestuario Alto', costo:11105, precio:19989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polera d3si deportiva blanca'},
    {sku:'VAL-D3S-002-01', brand:'D3SI', cat:'Vestuario Alto', costo:6661, precio:11990, markup:1.8, size:'M', stockC:27, stockT:27, name:'polera hombre blanca h'},
    {sku:'VAL-D3S-003-01', brand:'D3SI', cat:'Vestuario Alto', costo:6661, precio:11990, markup:1.8, size:'L', stockC:32, stockT:32, name:'polera hombre burdeo'},
    {sku:'VAL-D3S-003-02', brand:'D3SI', cat:'Vestuario Alto', costo:6661, precio:11990, markup:1.8, size:'M', stockC:91, stockT:91, name:'polera hombre burdeo'},
    {sku:'VAL-KAN-065-01', brand:'Kannu', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'L', stockC:0, stockT:0, name:'polera kannu back details 002'},
    {sku:'VAL-KAN-065-02', brand:'Kannu', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polera kannu back details 002'},
    {sku:'VAL-KAN-065-03', brand:'Kannu', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'M', stockC:1, stockT:1, name:'polera kannu back details 002'},
    {sku:'VAL-OTR-024-01', brand:'Otro', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'L', stockC:1, stockT:1, name:'polera kannu back details 021'},
    {sku:'VAL-OTR-024-02', brand:'Otro', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'XL', stockC:2, stockT:2, name:'polera kannu back details 021'},
    {sku:'VAL-OTR-024-03', brand:'Otro', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'M', stockC:0, stockT:0, name:'polera kannu back details 021'},
    {sku:'VAL-KAN-066-01', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'L', stockC:1, stockT:1, name:'polera kannu coñaripe 005'},
    {sku:'VAL-KAN-066-02', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'M', stockC:0, stockT:0, name:'polera kannu coñaripe 005'},
    {sku:'VAL-KAN-066-03', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polera kannu coñaripe 005'},
    {sku:'VAL-KAN-067-01', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'L', stockC:1, stockT:1, name:'polera kannu deportiva coñaripe'},
    {sku:'VAL-KAN-067-02', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polera kannu deportiva coñaripe'},
    {sku:'VAL-KAN-068-01', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polera kannu estampada 003'},
    {sku:'VAL-KAN-068-02', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'L', stockC:1, stockT:1, name:'polera kannu estampada 003'},
    {sku:'VAL-OTR-025-01', brand:'Otro', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'M', stockC:1, stockT:1, name:'polera kannu estampada 041'},
    {sku:'VAL-OTR-025-02', brand:'Otro', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'4XL', stockC:1, stockT:1, name:'polera kannu estampada 041'},
    {sku:'VAL-OTR-025-03', brand:'Otro', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'L', stockC:0, stockT:0, name:'polera kannu estampada 041'},
    {sku:'VAL-OTR-025-04', brand:'Otro', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polera kannu estampada 041'},
    {sku:'VAL-KAN-069-01', brand:'Kannu', cat:'Vestuario Alto', costo:7216, precio:12989, markup:1.8, size:'M', stockC:1, stockT:1, name:'polera kannu jersey 062 lavan.'},
    {sku:'VAL-OTR-026-01', brand:'Otro', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'M', stockC:1, stockT:1, name:'polera kannu lifestile 007'},
    {sku:'VAL-OTR-026-02', brand:'Otro', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'L', stockC:0, stockT:0, name:'polera kannu lifestile 007'},
    {sku:'VAL-KAN-070-01', brand:'Kannu', cat:'Vestuario Alto', costo:10833, precio:19499, markup:1.8, size:'3XL', stockC:0, stockT:0, name:'polera kannu lifestyle botones'},
    {sku:'VAL-KAN-071-01', brand:'Kannu', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'XL', stockC:0, stockT:0, name:'polera kannu tecnica 003 gris'},
    {sku:'VAL-KAN-071-02', brand:'Kannu', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'M', stockC:1, stockT:1, name:'polera kannu tecnica 003 gris'},
    {sku:'VAL-KAN-071-03', brand:'Kannu', cat:'Vestuario Alto', costo:8327, precio:14989, markup:1.8, size:'L', stockC:0, stockT:0, name:'polera kannu tecnica 003 gris'},
    {sku:'VAL-KAN-072-01', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'XL', stockC:1, stockT:1, name:'polera kannu tecnica 005 piz'},
    {sku:'VAL-KAN-073-01', brand:'Kannu', cat:'Vestuario Alto', costo:10550, precio:18990, markup:1.8, size:'M', stockC:0, stockT:0, name:'polera kannu tecnica 2 079'},
    {sku:'VAL-KAN-074-01', brand:'Kannu', cat:'Vestuario Alto', costo:12772, precio:22990, markup:1.8, size:'L', stockC:1, stockT:1, name:'polera kannu tecnica 2 azul'},
    {sku:'VAL-KEN-001-01', brand:'Keneth Stevens', cat:'Vestuario Alto', costo:3000, precio:14990, markup:5.0, size:'L', stockC:0, stockT:0, name:'polera keneth stevens piqué'},
    {sku:'VAL-KEN-001-02', brand:'Keneth Stevens', cat:'Vestuario Alto', costo:3000, precio:14990, markup:5.0, size:'XXL', stockC:0, stockT:0, name:'polera keneth stevens piqué'},
    {sku:'VAL-KEN-001-03', brand:'Keneth Stevens', cat:'Vestuario Alto', costo:3000, precio:14990, markup:5.0, size:'S', stockC:4, stockT:4, name:'polera keneth stevens piqué'},
    {sku:'VAL-KEN-001-04', brand:'Keneth Stevens', cat:'Vestuario Alto', costo:3000, precio:14990, markup:5.0, size:'XL', stockC:0, stockT:0, name:'polera keneth stevens piqué'},
    {sku:'VAL-OTR-027-01', brand:'Otro', cat:'Vestuario Alto', costo:5550, precio:9990, markup:1.8, size:'S', stockC:3, stockT:3, name:'polera mtx dept.amarillo fluo.'},
    {sku:'VAL-OTR-027-02', brand:'Otro', cat:'Vestuario Alto', costo:5550, precio:9990, markup:1.8, size:'XXL', stockC:1, stockT:1, name:'polera mtx dept.amarillo fluo.'},
    {sku:'VAL-OTR-028-01', brand:'Otro', cat:'Vestuario Alto', costo:5550, precio:9990, markup:1.8, size:'S', stockC:0, stockT:0, name:'polera mtx dept.naranjo.fluo'},
    {sku:'VAL-D3S-004-01', brand:'D3SI', cat:'Vestuario Alto', costo:6661, precio:11990, markup:1.8, size:'L', stockC:39, stockT:39, name:'polera mujer blanca'},
    {sku:'VAL-D3S-004-02', brand:'D3SI', cat:'Vestuario Alto', costo:6661, precio:11990, markup:1.8, size:'S', stockC:20, stockT:20, name:'polera mujer blanca'},
    {sku:'VAL-D3S-005-01', brand:'D3SI', cat:'Vestuario Alto', costo:6661, precio:11990, markup:1.8, size:'M', stockC:14, stockT:14, name:'polera mujer negro'},
    {sku:'VAL-OTR-029-01', brand:'Otro', cat:'Vestuario Alto', costo:3000, precio:12990, markup:4.33, size:'L', stockC:1, stockT:1, name:'polera pique'},
    {sku:'VAL-OTR-029-02', brand:'Otro', cat:'Vestuario Alto', costo:3000, precio:12990, markup:4.33, size:'S', stockC:1, stockT:1, name:'polera pique'},
    {sku:'CAL-LIP-008-01', brand:'Lippi', cat:'Calzado', costo:5550, precio:9990, markup:1.8, size:'U', stockC:2, stockT:2, name:'tazon lippi rojo'},
    {sku:'CAL-LIP-009-01', brand:'lippi', cat:'Calzado', costo:57772, precio:103990, markup:1.8, size:'37', stockC:1, stockT:1, name:'zapatilla'},
    {sku:'CAL-OTR-039-01', brand:'Otro', cat:'Calzado', costo:24994, precio:44990, markup:1.8, size:'38', stockC:1, stockT:1, name:'zapatilla body and soul beige'},
    {sku:'CAL-BOD-001-01', brand:'Body and soul', cat:'Calzado', costo:24994, precio:44990, markup:1.8, size:'37', stockC:1, stockT:1, name:'zapatilla body and soul gris'},
    {sku:'CAL-BOD-001-02', brand:'Body and soul', cat:'Calzado', costo:24994, precio:44990, markup:1.8, size:'38', stockC:1, stockT:1, name:'zapatilla body and soul gris'},
    {sku:'CAL-BOD-001-03', brand:'Body and soul', cat:'Calzado', costo:24994, precio:44990, markup:1.8, size:'39', stockC:0, stockT:0, name:'zapatilla body and soul gris'},
    {sku:'CAL-BOD-002-01', brand:'Body and soul', cat:'Calzado', costo:24994, precio:44990, markup:1.8, size:'39', stockC:1, stockT:1, name:'zapatilla body and soul negro'}
  ];

  let invFlipped = false;
  let invBusqueda = '';
  let invFiltroMarca = '';
  let invFiltroCat = '';
  let invFiltroTalla = '';
  let invPagina = 1;
  const INV_POR_PAGINA = 10;

  function renderInvSidebarMenu(){
    const el = document.getElementById('inventarioSidebarMenu');
    if(!el) return;
    el.innerHTML = INV_MENU.map(item=>{
      const isActive = invSeccionActiva === item.key;
      const st = isActive
        ? 'color:#374151;font-weight:600;background:#EFEFF2;border-left:2px solid #9CA3AF;padding-left:42px;border-radius:0;'
        : 'color:#4B5563;';
      return `<div class="fact-sb-group">
        <div class="fact-sb-header${isActive?' open':''}" style="${st}" onclick="switchInvSection('${item.key}')">
          <span>${item.icon}</span><span>${item.label}</span>
        </div>
      </div>`;
    }).join('');
  }

  window.switchInvSection = function(sec){
    invSeccionActiva = sec;
    renderInvSidebarMenu();
    renderInvSection(sec);
  };

  function renderInvSection(sec){
    const el = document.getElementById('invContent');
    if(!el) return;
    if(sec==='mi-inventario') el.innerHTML = renderMiInventario();
    else if(sec==='descuentos') el.innerHTML = renderDescuentos();
    else if(sec==='transferencias') el.innerHTML = renderTransferencias();
  }

  // ---- Mi Inventario ----
  function fmtPeso(n){ return '$'+(n||0).toLocaleString('es-CL'); }
  const verCostos = () => ROL_PERMISOS[CONFIG_EMPRESA.usuarioActual.role]?.verCostos !== false;

  function _donutPt(cx,cy,r,deg){
    const rad=deg*Math.PI/180;
    return {x:cx+r*Math.cos(rad), y:cy+r*Math.sin(rad)};
  }

  function buildDonutSVG(){
    const cx=80, cy=80, ro=72, ri=50;
    let ang=-90;
    const paths = INV_CATS.map((c,i)=>{
      const sweep = c.pct/100*360;
      const a1=ang, a2=ang+sweep-0.5;
      ang+=sweep;
      const p1=_donutPt(cx,cy,ro,a1), p2=_donutPt(cx,cy,ro,a2);
      const p3=_donutPt(cx,cy,ri,a2), p4=_donutPt(cx,cy,ri,a1);
      const lg=sweep>180?1:0;
      const d=`M${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A${ro} ${ro} 0 ${lg} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L${p3.x.toFixed(2)} ${p3.y.toFixed(2)} A${ri} ${ri} 0 ${lg} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}Z`;
      return `<path d="${d}" fill="${c.color}" onmouseover="showInvTooltip(${i},event)" onmousemove="moveInvTooltip(event)" onmouseout="hideInvTooltip()" style="cursor:pointer;transition:opacity .12s;" onmouseenter="this.style.opacity='.82'" onmouseleave="this.style.opacity='1'"/>`;
    });
    return `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="80" r="72" fill="#F3F4F6"/>
      <circle cx="80" cy="80" r="50" fill="#fff"/>
      ${paths.join('')}
      <circle cx="80" cy="80" r="50" fill="#fff"/>
    </svg>`;
  }

  function renderMiInventario(){
    const totalCosto = INV_CATS.reduce((s,c)=>s+c.costo,0);
    const totalStock = INV_CATS.reduce((s,c)=>s+c.stock,0);

    const frontHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
        <div>
          <div class="inv-dist-title">Distribución de inventario por Categoría</div>
          <div class="inv-dist-sub">Categorías Principales</div>
        </div>
        <div class="inv-dist-total">${verCostos()?'Costo Neto Total: '+fmtPeso(totalCosto):''}</div>
      </div>
      <div class="inv-donut-wrap">
        <div class="inv-donut">${buildDonutSVG()}</div>
        <div class="inv-donut-legend">
          ${INV_CATS.map(c=>`
            <div class="inv-legend-item" style="align-items:flex-start; margin-bottom:12px;">
              <div class="inv-legend-dot" style="background:${c.color}; margin-top:3px;"></div>
              <div style="flex:1; min-width:0;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:3px;">
                  <span style="font-size:12.5px; font-weight:700; color:var(--ink);">${c.name}</span>
                  <span class="inv-legend-pct" style="color:${c.color};">${c.pct}%</span>
                </div>
                <div style="font-size:11px; color:var(--muted); margin-bottom:4px;">Cantidad: <b>${c.stock.toLocaleString('es-CL')}</b> unidades${verCostos() ? ' &nbsp;|&nbsp; Costo Neto: <b>'+fmtPeso(c.costo)+'</b>' : ''}</div>
                <div class="inv-legend-bar-wrap"><div class="inv-legend-bar" style="width:${c.pct}%; background:${c.color};"></div></div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;

    const backHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:16px;">
        <div>
          <div class="inv-dist-title">Distribución de inventario por Categoría</div>
          <div class="inv-dist-sub">Resumen de Categorías Principales</div>
        </div>
        <div class="inv-dist-total">${verCostos()?'Costo Neto Total: '+fmtPeso(totalCosto):''}</div>
      </div>
      <div class="inv-cat-grid">
        ${INV_CATS.map(c=>`
          <div class="inv-cat-card">
            <div class="inv-cat-name">${c.name}</div>
            <div class="inv-cat-row"><span>Productos:</span><span style="font-weight:700;">${c.productos}</span></div>
            <div class="inv-cat-row"><span>Stock Total:</span><span style="font-weight:700;">${c.stock.toLocaleString('es-CL')}</span></div>
            ${verCostos() ? `<div class="inv-cat-row"><span>Costo Neto:</span><span class="inv-cat-val">${fmtPeso(c.costo)}</span></div>` : ''}
          </div>`).join('')}
      </div>`;

    // Filtrar productos
    let prods = INV_PRODUCTOS.filter(p=>{
      const q = invBusqueda.toLowerCase();
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.includes(q) || p.brand.toLowerCase().includes(q);
      const matchM = !invFiltroMarca || p.brand.toLowerCase().includes(invFiltroMarca.toLowerCase());
      const matchC = !invFiltroCat  || p.cat.toLowerCase().includes(invFiltroCat.toLowerCase());
      const matchT = !invFiltroTalla|| String(p.size).toLowerCase().includes(invFiltroTalla.toLowerCase());
      return matchQ && matchM && matchC && matchT;
    });
    const total = prods.length;
    const pages = Math.ceil(total/INV_POR_PAGINA) || 1;
    if(invPagina > pages) invPagina = 1;
    prods = prods.slice((invPagina-1)*INV_POR_PAGINA, invPagina*INV_POR_PAGINA);

    const tableRows = prods.map(p=>`
      <tr>
        <td><div style="font-size:12px; font-weight:600; color:var(--ink);">${p.name}</div></td>
        <td class="inv-sku">${p.sku}</td>
        <td style="font-size:12px;">${p.brand}</td>
        <td style="font-size:12px;">${p.cat}</td>
        ${verCostos() ? `<td style="font-size:12px; font-weight:700;">${fmtPeso(p.costo)}</td>` : ''}
        <td>
          <div style="font-size:13px; font-weight:700;">${fmtPeso(p.precio)}</div>
          ${verCostos() ? `<div class="inv-markup">Markup: ${p.markup.toFixed(2)}</div>` : ''}
          <div class="inv-pricing-tag">🏷️ Pricing</div>
        </td>
        <td style="font-size:12px;">${p.size}</td>
        <td><span class="inv-stock-badge ${p.stockC<=3?'inv-stock-low':'inv-stock-ok'}">${p.stockC}</span></td>
        <td style="font-size:12px; font-weight:600;">${p.stockT}</td>
      </tr>`).join('') || `<tr><td colspan="9" style="text-align:center; color:var(--muted); padding:30px;">Sin resultados</td></tr>`;

    return `
      <!-- Inventario General accordion -->
      <div id="invGeneralAccordion">
        <button id="invGeneralToggle" onclick="invGeneralAbrir()" aria-expanded="false">
          <span id="invGeneralArrow" style="font-size:13px;transition:transform .25s;">▶</span>
          <span style="font-size:13.5px;font-weight:700;color:var(--ink);">📊 Inventario General</span>
          <span id="invGeneralHint" style="margin-left:auto;font-size:11px;color:var(--muted);font-weight:400;">Ver distribución</span>
        </button>
        <div id="invGeneralBody" style="display:none;overflow:hidden;">
          <!-- Flip card distribución -->
          <div class="inv-flip-wrap">
        <div class="inv-flip-inner${invFlipped?' flipped':''}" id="invFlipInner">
          <div class="inv-flip-front">${frontHTML}</div>
          <div class="inv-flip-back">${backHTML}</div>
        </div>
        <button class="inv-flip-btn" onclick="invToggleFlip()" style="top:auto; bottom:-18px; right:24px; transform:none;">${invFlipped?'‹':'›'}</button>
          </div>
        </div><!-- /invGeneralBody -->
      </div><!-- /invGeneralAccordion -->

      <!-- Tabla productos -->
      <div class="inv-section-header">
        <div class="inv-section-title">Productos del Inventario</div>
        <div class="inv-header-btns">
          <button class="inv-btn dark" onclick="alert('Administrar Categorías — próximamente')">Administrar Categorías</button>
          <button class="inv-btn green" onclick="abrirModalCrearProducto()">Crear Producto</button>
          <button class="inv-btn" onclick="abrirIngresarMercaderia()">📦 Ingresar Mercadería</button>
          <button class="inv-btn blue" onclick="alert('Exportar Excel — próximamente')">Descargar Excel</button>
        </div>
      </div>
      <div class="inv-stats-bar">
        <span><span class="inv-stat-chip">${totalStock.toLocaleString('es-CL')}</span> productos en stock</span>
        <span class="inv-stat-sep">·</span>
        <span>Mostrando: <span class="inv-stat-chip">${total}</span> de ${INV_PRODUCTOS.length} productos</span>
      </div>
      <div style="font-size:12px; color:var(--muted); margin-bottom:10px;">Página ${invPagina} de ${pages} — ${total} productos</div>
      <div class="inv-search-row">
        <div class="inv-search-field inv-search-main">
          <span class="inv-search-icon">🔍</span>
          <input class="inv-search-input" placeholder="Buscar por producto, SKU, género…" value="${invBusqueda}" oninput="invBuscar(this.value)">
        </div>
        <div class="inv-search-field inv-search-mini">
          <span class="inv-search-icon">🔍</span>
          <input class="inv-search-input" placeholder="Marca…" value="${invFiltroMarca}" oninput="invFiltrar('marca',this.value)">
        </div>
        <div class="inv-search-field inv-search-mini">
          <span class="inv-search-icon">🔍</span>
          <input class="inv-search-input" placeholder="Categoría…" value="${invFiltroCat}" oninput="invFiltrar('cat',this.value)">
        </div>
        <div class="inv-search-field" style="width:80px;">
          <span class="inv-search-icon">🔍</span>
          <input class="inv-search-input" placeholder="Talla…" value="${invFiltroTalla}" oninput="invFiltrar('talla',this.value)">
        </div>
      </div>
      <table class="inv-table">
        <thead><tr>
          <th>Producto</th><th>SKU</th><th>Marca</th><th>Categoría</th>
          ${verCostos()?'<th>Costo Neto</th>':''}
          <th>Precio Plaza</th><th>Talla</th><th>Stock Central</th><th>Stock Agregado</th>
        </tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
      ${pages>1 ? `<div style="display:flex; gap:8px; justify-content:center; margin-top:16px;">
        ${invPagina>1?`<button onclick="invPag(${invPagina-1})" class="inv-btn dark" style="padding:6px 14px;">‹ Anterior</button>`:''}
        <span style="padding:6px 10px; font-size:13px; color:var(--muted);">Pág ${invPagina}/${pages}</span>
        ${invPagina<pages?`<button onclick="invPag(${invPagina+1})" class="inv-btn dark" style="padding:6px 14px;">Siguiente ›</button>`:''}
      </div>` : ''}`;
  }

  window.showInvTooltip = function(idx, e){
    const c = INV_CATS[idx];
    let tip = document.getElementById('invDonutTooltip');
    if(!tip){
      tip = document.createElement('div');
      tip.id = 'invDonutTooltip';
      tip.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;background:#1F2937;color:#fff;border-radius:14px;padding:14px 18px;min-width:210px;box-shadow:0 8px 28px #0006;font-size:13px;line-height:1.7;display:none;';
      document.body.appendChild(tip);
    }
    tip.innerHTML = `<div style="font-size:14px;font-weight:800;margin-bottom:8px;border-bottom:1px solid #374151;padding-bottom:6px;display:flex;align-items:center;gap:7px;"><span style="width:10px;height:10px;border-radius:50%;background:${c.color};display:inline-block;"></span>${c.name}</div>
      <div style="display:flex;justify-content:space-between;gap:24px;"><span style="color:#9CA3AF;">Productos:</span><span style="font-weight:700;">${c.productos}</span></div>
      <div style="display:flex;justify-content:space-between;gap:24px;"><span style="color:#9CA3AF;">Stock Total:</span><span style="font-weight:700;">${c.stock.toLocaleString('es-CL')}</span></div>
      ${verCostos()?`<div style="display:flex;justify-content:space-between;gap:24px;"><span style="color:#9CA3AF;">Costo Neto:</span><span style="font-weight:700;">${fmtPeso(c.costo)}</span></div>`:''}
      <div style="margin-top:6px;height:3px;border-radius:3px;background:${c.color};opacity:.7;"></div>`;
    tip.style.display = 'block';
    moveInvTooltip(e);
  };
  window.moveInvTooltip = function(e){
    const tip = document.getElementById('invDonutTooltip');
    if(!tip||tip.style.display==='none') return;
    const x = e.clientX+16, y = e.clientY-10;
    const vw=window.innerWidth, vh=window.innerHeight;
    tip.style.left = (x+tip.offsetWidth>vw ? e.clientX-tip.offsetWidth-10 : x)+'px';
    tip.style.top  = (y+tip.offsetHeight>vh ? e.clientY-tip.offsetHeight-10 : y)+'px';
  };
  window.hideInvTooltip = function(){
    const tip = document.getElementById('invDonutTooltip');
    if(tip) tip.style.display='none';
  };

  // ===================== CREAR PRODUCTO =====================
  let CP_PRODS = [];

  function cpNewProd(){
    return {name:'',imagen:'',genero:'Unisex',brand:'',categoria:'',catSearch:'',catOpen:false,factura:'',proveedor:'',tallas:[cpNewTalla()]};
  }
  function cpNewTalla(){
    return {size:'',costo:'',precio:'',sku:Array.from({length:14},()=>Math.floor(Math.random()*10)).join(''),stock:''};
  }

  window.abrirModalCrearProducto = function(){
    CP_PRODS = [cpNewProd()];
    openModal('modalCrearProducto');
    setTimeout(cpRenderBody, 50);
  };

  function cpRenderBody(){
    const container = document.getElementById('cpModalBody');
    if(!container) return;
    const totalV = CP_PRODS.reduce((s,p)=>s+p.tallas.length, 0);
    container.innerHTML = `
      <div class="cp-stats-bar">
        <span><span class="cp-stat-dot" style="background:#2563EB;"></span>${CP_PRODS.length} producto${CP_PRODS.length!==1?'s':''}</span>
        <span><span class="cp-stat-dot" style="background:#4A6F8A;"></span>${totalV} variante${totalV!==1?'s':''}</span>
      </div>
      <div class="cp-import-zone">
        <div><b>Importar productos desde Excel (.xlsx):</b><br><span style="font-size:12px;">Arrastra y suelta el archivo aquí o haz clic para seleccionarlo.</span></div>
        <button class="cp-btn-import" onclick="document.getElementById('cpExcelInput').click()">Seleccionar archivo Sin archivos…leccionados</button>
        <input type="file" id="cpExcelInput" accept=".xlsx,.csv" style="display:none">
      </div>
      ${CP_PRODS.map((p,pi)=>cpRenderProd(p,pi)).join('')}
      <div class="cp-footer">
        <button class="cp-btn-add-prod" onclick="cpAgregarProducto()">+ Agregar otro producto</button>
        <button class="cp-btn-guardar" onclick="cpGuardar()">💾 Guardar Productos</button>
      </div>`;
  }

  function cpRenderProd(p,pi){
    const allCats = Object.entries(CP_CATS).flatMap(([cat,subs])=>subs.map(s=>({label:`${cat} / ${s}`,cat,sub:s})));
    const q = p.catSearch;
    const filtered = q ? allCats.filter(c=>c.label.toLowerCase().includes(q.toLowerCase())) : allCats;
    const showDrop = p.catOpen && filtered.length>0;
    return `<div class="cp-prod-card">
      <div class="cp-prod-header">
        <div class="cp-prod-icon">📦</div>
        <div>
          <div class="cp-prod-title" id="cp-title-${pi}">${p.name||'Producto '+(pi+1)}</div>
          <div class="cp-prod-sub" id="cp-sub-${pi}">${p.tallas.length} talla${p.tallas.length!==1?'s':''}</div>
        </div>
        ${CP_PRODS.length>1?`<button onclick="cpEliminarProducto(${pi})" style="margin-left:auto;background:rgba(255,255,255,.22);border:none;border-radius:8px;padding:5px 12px;color:#fff;font-size:12.5px;font-weight:700;cursor:pointer;">✕ Eliminar</button>`:''}
      </div>
      <div class="cp-prod-body">
        <div class="cp-grid3">
          <div class="cp-field">
            <label>👕 Nombre del producto</label>
            <input value="${p.name}" oninput="CP_PRODS[${pi}].name=this.value;const t=document.getElementById('cp-title-${pi}');if(t)t.textContent=this.value||'Producto ${pi+1}';" placeholder="Ej: Zapatillas deportivas">
          </div>
          <div class="cp-field">
            <label>🖼️ URL de imagen</label>
            <input value="${p.imagen}" oninput="CP_PRODS[${pi}].imagen=this.value" placeholder="https://ejemplo.com/imagen.jpg">
          </div>
          <div class="cp-field">
            <label>👤 Género</label>
            <select onchange="CP_PRODS[${pi}].genero=this.value">
              ${['Unisex','Hombre','Mujer'].map(g=>`<option ${p.genero===g?'selected':''}>${g}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="cp-grid3">
          <div class="cp-field">
            <label>📦 Marca</label>
            <input value="${p.brand}" oninput="CP_PRODS[${pi}].brand=this.value" placeholder="Ej: D3SI, Kannu">
          </div>
          <div class="cp-field">
            <label>🧾 Factura N°</label>
            <input value="${p.factura}" oninput="CP_PRODS[${pi}].factura=this.value" placeholder="Ej: 9999" style="font-family:var(--mono);">
          </div>
          <div class="cp-field">
            <label>🏭 Proveedor</label>
            <select onchange="CP_PRODS[${pi}].proveedor=this.value" style="width:100%;">
              <option value="">Seleccionar proveedor…</option>
              ${PROVEEDORES_MOCK.map(pr=>`<option value="${pr.id}" ${p.proveedor===pr.id?'selected':''}>${pr.razonSocial}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="cp-field" style="margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
            <label style="margin-bottom:0;">Categoría</label>
            <button style="width:28px;height:28px;border-radius:8px;background:#EFF6FF;border:none;font-size:17px;font-weight:700;color:var(--violet);cursor:pointer;line-height:1;">+</button>
          </div>
          <input id="cp-cat-inp-${pi}"
            value="${p.categoria||p.catSearch}"
            oninput="cpUpdateCatSearch(${pi},this.value)"
            onfocus="cpShowCatDrop(${pi})"
            onblur="setTimeout(()=>cpHideCatDrop(${pi}),200)"
            placeholder="Buscar categoría…"
            style="width:100%;padding:9px 11px;border:1.5px solid ${showDrop?'var(--violet)':'var(--border)'};border-radius:${showDrop?'9px 9px 0 0':'9px'};box-sizing:border-box;font-size:13px;">
          <div id="cp-cat-dd-${pi}" class="cp-cat-dropdown" style="display:${showDrop?'block':'none'};">
            ${filtered.slice(0,10).map(c=>`<div class="cp-cat-option" onmousedown="cpSelCat(${pi},'${c.label}')"><span style="font-weight:700;color:var(--ink);">${c.cat}</span><span class="cp-cat-arrow"> › </span><span style="color:var(--muted);">${c.sub}</span></div>`).join('')}
          </div>
        </div>
        <div class="cp-tallas-header">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:9px;background:var(--violet);color:#fff;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:900;">#</div>
            <span style="font-weight:800;font-size:15px;">Tallas y Precios</span>
          </div>
          <button class="cp-btn-add-talla" onclick="cpAgregarTalla(${pi})">+ Agregar talla</button>
        </div>
        ${p.tallas.map((t,ti)=>cpRenderTalla(pi,ti,t,p.tallas.length>1)).join('')}
      </div>
    </div>`;
  }

  function cpRenderTalla(pi,ti,t,canDel){
    const c=parseFloat(t.costo), pr=parseFloat(t.precio);
    const markup=(c>0&&pr>0)?(pr/c).toFixed(2):'N/A';
    return `<div class="cp-talla-card">
      <div class="cp-talla-grid">
        <div>
          <div class="cp-talla-label">TALLA</div>
          <input class="cp-talla-input" value="${t.size}" oninput="CP_PRODS[${pi}].tallas[${ti}].size=this.value" placeholder="XL, 42, M…">
        </div>
        <div>
          <div class="cp-talla-label">$ COSTO NETO</div>
          <input class="cp-talla-input" type="number" value="${t.costo}" oninput="cpUpdCosto(${pi},${ti},this.value)" min="0" placeholder="0">
        </div>
        <div>
          <div class="cp-talla-label">$ PRECIO PLAZA</div>
          <input class="cp-talla-input" type="number" value="${t.precio}" oninput="cpUpdPrecio(${pi},${ti},this.value)" min="0" placeholder="0">
        </div>
        <div>
          <div class="cp-talla-label"># SKU</div>
          <input class="cp-talla-input" value="${t.sku}" oninput="CP_PRODS[${pi}].tallas[${ti}].sku=this.value" style="color:#DC2626;font-weight:700;font-family:var(--mono);font-size:11px;">
        </div>
        <div>
          <div class="cp-talla-label">📦 STOCK</div>
          <input class="cp-talla-input" type="number" value="${t.stock}" oninput="CP_PRODS[${pi}].tallas[${ti}].stock=this.value" min="0" placeholder="0">
        </div>
        <div style="display:flex;align-items:flex-end;">
          ${canDel?`<button class="cp-btn-del-talla" onclick="cpEliminarTalla(${pi},${ti})">✕</button>`:'<div style="width:26px;"></div>'}
        </div>
      </div>
      <div class="cp-markup-row"><span class="cp-markup-dot"></span><span id="cp-mk-${pi}-${ti}">Markup: ${markup}</span></div>
    </div>`;
  }

  window.cpUpdCosto = function(pi,ti,val){
    CP_PRODS[pi].tallas[ti].costo=val;
    const c=parseFloat(val), p=parseFloat(CP_PRODS[pi].tallas[ti].precio);
    const el=document.getElementById('cp-mk-'+pi+'-'+ti);
    if(el) el.textContent='Markup: '+((c>0&&p>0)?(p/c).toFixed(2):'N/A');
  };
  window.cpUpdPrecio = function(pi,ti,val){
    CP_PRODS[pi].tallas[ti].precio=val;
    const p=parseFloat(val), c=parseFloat(CP_PRODS[pi].tallas[ti].costo);
    const el=document.getElementById('cp-mk-'+pi+'-'+ti);
    if(el) el.textContent='Markup: '+((c>0&&p>0)?(p/c).toFixed(2):'N/A');
  };
  window.cpUpdateCatSearch = function(pi,val){
    CP_PRODS[pi].catSearch=val;
    CP_PRODS[pi].categoria='';
    const dd=document.getElementById('cp-cat-dd-'+pi);
    const inp=document.getElementById('cp-cat-inp-'+pi);
    if(!dd) return;
    const allCats=Object.entries(CP_CATS).flatMap(([cat,subs])=>subs.map(s=>({label:`${cat} / ${s}`,cat,sub:s})));
    const filtered=val?allCats.filter(c=>c.label.toLowerCase().includes(val.toLowerCase())):allCats;
    dd.style.display=filtered.length?'block':'none';
    if(inp) inp.style.borderRadius=filtered.length?'9px 9px 0 0':'9px';
    dd.innerHTML=filtered.slice(0,10).map(c=>`<div class="cp-cat-option" onmousedown="cpSelCat(${pi},'${c.label}')"><span style="font-weight:700;color:var(--ink);">${c.cat}</span><span class="cp-cat-arrow"> › </span><span style="color:var(--muted);">${c.sub}</span></div>`).join('');
  };
  window.cpShowCatDrop = function(pi){
    CP_PRODS[pi].catOpen=true;
    const allCats=Object.entries(CP_CATS).flatMap(([cat,subs])=>subs.map(s=>({label:`${cat} / ${s}`,cat,sub:s})));
    const val=CP_PRODS[pi].catSearch;
    const filtered=val?allCats.filter(c=>c.label.toLowerCase().includes(val.toLowerCase())):allCats;
    const dd=document.getElementById('cp-cat-dd-'+pi);
    const inp=document.getElementById('cp-cat-inp-'+pi);
    if(dd){ dd.style.display=filtered.length?'block':'none'; dd.innerHTML=filtered.slice(0,10).map(c=>`<div class="cp-cat-option" onmousedown="cpSelCat(${pi},'${c.label}')"><span style="font-weight:700;color:var(--ink);">${c.cat}</span><span class="cp-cat-arrow"> › </span><span style="color:var(--muted);">${c.sub}</span></div>`).join('');}
    if(inp&&filtered.length) inp.style.borderRadius='9px 9px 0 0';
  };
  window.cpHideCatDrop = function(pi){
    CP_PRODS[pi].catOpen=false;
    const dd=document.getElementById('cp-cat-dd-'+pi);
    const inp=document.getElementById('cp-cat-inp-'+pi);
    if(dd) dd.style.display='none';
    if(inp) inp.style.borderRadius='9px';
  };
  window.cpSelCat = function(pi,label){
    CP_PRODS[pi].categoria=label;
    CP_PRODS[pi].catSearch='';
    CP_PRODS[pi].catOpen=false;
    const inp=document.getElementById('cp-cat-inp-'+pi);
    if(inp){inp.value=label;inp.style.borderRadius='9px';}
    const dd=document.getElementById('cp-cat-dd-'+pi);
    if(dd) dd.style.display='none';
  };
  window.cpAgregarTalla = function(pi){
    CP_PRODS[pi].tallas.push(cpNewTalla());
    cpRenderBody();
  };
  window.cpEliminarTalla = function(pi,ti){
    CP_PRODS[pi].tallas.splice(ti,1);
    cpRenderBody();
  };
  window.cpAgregarProducto = function(){
    CP_PRODS.push(cpNewProd());
    cpRenderBody();
    setTimeout(()=>{const el=document.getElementById('cpModalBody');if(el)el.scrollTo({top:el.scrollHeight,behavior:'smooth'});},80);
  };
  window.cpEliminarProducto = function(pi){
    CP_PRODS.splice(pi,1);
    cpRenderBody();
  };
  window.cpGuardar = function(){
    let count=0;
    CP_PRODS.forEach(p=>{
      if(!p.name.trim()) return;
      p.tallas.forEach(t=>{
        if(!t.size) return;
        const costo=parseFloat(t.costo)||0, precio=parseFloat(t.precio)||0;
        INV_PRODUCTOS.push({sku:t.sku, name:p.name, brand:p.brand||'—', cat:p.categoria||'Sin categoría', costo, precio, markup:costo>0&&precio>0?parseFloat((precio/costo).toFixed(2)):0, size:t.size, stockC:parseInt(t.stock)||0, stockT:parseInt(t.stock)||0});
        count++;
      });
    });
    closeModal('modalCrearProducto');
    if(invSeccionActiva==='mi-inventario') renderInvSection('mi-inventario');
    const toast=document.createElement('div');
    toast.style.cssText='position:fixed;bottom:32px;right:32px;background:#16A34A;color:#fff;padding:12px 20px;border-radius:12px;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 4px 20px #0004;';
    toast.textContent=`✅ ${count} variante${count!==1?'s':''} guardada${count!==1?'s':''} en inventario`;
    document.body.appendChild(toast); setTimeout(()=>toast.remove(),3500);
  };

  window.invToggleFlip = function(){
    invFlipped = !invFlipped;
    // Flip solo via CSS — no re-renderizar el DOM (evita colapsar el acordeón)
    const inner = document.getElementById('invFlipInner');
    const btn   = inner?.parentElement?.querySelector('.inv-flip-btn');
    if(inner){ invFlipped ? inner.classList.add('flipped') : inner.classList.remove('flipped'); }
    if(btn)  { btn.textContent = invFlipped ? '‹' : '›'; }
  };
  window.invBuscar = function(v){ invBusqueda=v; invPagina=1; renderInvSection('mi-inventario'); };
  window.invFiltrar = function(campo,v){
    if(campo==='marca') invFiltroMarca=v;
    else if(campo==='cat') invFiltroCat=v;
    else if(campo==='talla') invFiltroTalla=v;
    invPagina=1; renderInvSection('mi-inventario');
  };
  window.invPag = function(p){ invPagina=p; renderInvSection('mi-inventario'); };

  // ---- Descuentos ----
  const TIPOS_DESCUENTO = {
    'tienda-pct':  {label:'Tienda %',         color:'#4A6F8A', bg:'#F0F7FF'},
    'pct-directo': {label:'% Directo',         color:'#2563EB', bg:'#EFF6FF'},
    'monto-fijo':  {label:'$ Fijo',            color:'#16A34A', bg:'#F0FDF4'},
    'categoria':   {label:'Por Categoría',     color:'#B45309', bg:'#FFFBEB'},
    'marca':       {label:'Por Marca',         color:'#0891B2', bg:'#ECFEFF'},
    'modelo':      {label:'Por Modelo',        color:'#DB2777', bg:'#FDF2F8'},
    'talla':       {label:'Por Talla',         color:'#6366F1', bg:'#EEF2FF'},
    '2x1':         {label:'2×1',               color:'#EA580C', bg:'#FFF7ED'},
    'cascada':     {label:'Cascada',           color:'#0F766E', bg:'#F0FDFA'},
    'temporada':   {label:'Temporada',         color:'#2D4A66', bg:'#EEF2FF'},
    'combo':       {label:'Combo',             color:'#BE185D', bg:'#FDF2F8'},
  };

  let DESCUENTOS_MOCK = [
    {id:'D001', tipo:'tienda-pct',  name:'Rebajas de Invierno',        alcance:'Toda la tienda', valor:'15%',   base:'',         vigencia:'01-06-2026 → 31-08-2026', encendido:true},
    {id:'D002', tipo:'pct-directo', name:'Oferta Lanzamiento D3SI',    alcance:'D3SI® La Fusta', valor:'10%',   base:'$86.990',  vigencia:'Permanente',               encendido:true},
    {id:'D003', tipo:'monto-fijo',  name:'Descuento Fijo Cinturón',    alcance:'Cinturón Trekking', valor:'$3.000', base:'$14.990', vigencia:'Permanente',             encendido:true},
    {id:'D004', tipo:'categoria',   name:'Accesorios -20%',            alcance:'Accesorios',     valor:'20%',   base:'',         vigencia:'15-07-2026 → 15-08-2026', encendido:true},
    {id:'D005', tipo:'marca',       name:'Kannu Season Sale',          alcance:'Marca: Kannu',   valor:'12%',   base:'',         vigencia:'01-07-2026 → 31-07-2026', encendido:false},
    {id:'D006', tipo:'modelo',      name:'Oferta Provincia Marine',    alcance:'Outdoor Provincia Marine', valor:'8%', base:'$84.990', vigencia:'Permanente',        encendido:true},
    {id:'D007', tipo:'talla',       name:'Tallas Grandes Calzado',     alcance:'Tallas 43-46',   valor:'18%',   base:'',         vigencia:'Permanente',               encendido:true},
    {id:'D008', tipo:'2x1',         name:'2×1 Cinturones',             alcance:'Accesorios Cuero', valor:'2×1', base:'',        vigencia:'20-07-2026 → 31-07-2026', encendido:false},
    {id:'D009', tipo:'cascada',     name:'Compra 3+ artículos',        alcance:'Todo el stock',  valor:'5%+8%', base:'',         vigencia:'Permanente',               encendido:true},
    {id:'D010', tipo:'temporada',   name:'Pre-Temporada Primavera',    alcance:'Vestuario',      valor:'25%',   base:'',         vigencia:'01-09-2026 → 30-09-2026', encendido:false},
    {id:'D011', tipo:'combo',       name:'Pack Calzado + Cinturón',    alcance:'Calzado+Acces.', valor:'$5.000',base:'',         vigencia:'Permanente',               encendido:true},
  ];

  function renderDescuentos(){
    const canToggle = isAdmin();
    const rows = DESCUENTOS_MOCK.map(d=>{
      const tc = TIPOS_DESCUENTO[d.tipo] || {};
      return `
        <tr>
          <td><span class="dsc-estado ${d.encendido?'activa':'pausada'}">${d.encendido?'Activa':'Pausada'}</span></td>
          <td>
            <div style="font-weight:700; font-size:13px;">${d.name}</div>
            <div style="font-size:11.5px; color:var(--muted); margin-top:2px;">${d.alcance}</div>
          </td>
          <td style="min-width:70px;"><span style="display:inline-block; padding:2px 8px; border-radius:8px; font-size:10.5px; font-weight:700; background:${tc.bg||'#F3F4F6'}; color:${tc.color||'#374151'};">${tc.label||d.tipo}</span></td>
          <td style="font-size:12px; color:var(--muted);">${d.vigencia}</td>
          <td><span class="dsc-valor">${d.valor}${d.base?'<br><span style="font-size:10.5px; font-weight:400; color:var(--muted);">Base: '+d.base+'</span>':''}</span></td>
          <td>${canToggle ? `<div class="usr-onoff ${d.encendido?'on':'off'}" onclick="dscToggle('${d.id}')" title="${d.encendido?'Pausar':'Activar'}"></div>` : ''}</td>
        </tr>`;
    }).join('');

    return `
      <div class="dsc-header">
        <div>
          <div style="font-size:11px; font-weight:700; color:var(--violet); text-transform:uppercase; letter-spacing:.06em; margin-bottom:4px;">INVENTARIO</div>
          <div class="dsc-titulo">Ofertas y Descuentos</div>
          <div class="dsc-sub">Revisa todas las ofertas creadas y crea nuevas promociones desde un solo lugar.</div>
        </div>
        <button class="inv-btn green" onclick="abrirModalDescuento()">+ Crear descuento</button>
      </div>
      <table class="dsc-table">
        <thead><tr><th>Estado</th><th>Oferta</th><th>Tipo</th><th>Vigencia</th><th>Valor</th><th>${canToggle?'ON/OFF':''}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="text-align:center; font-size:12px; color:var(--muted); margin-top:18px;">Mostrando ${DESCUENTOS_MOCK.length} ofertas creadas.</div>`;
  }

  window.dscToggle = function(id){
    const d = DESCUENTOS_MOCK.find(x=>x.id===id);
    if(d){ d.encendido = !d.encendido; renderInvSection('descuentos'); }
  };

  // ---- Datos Proveedores, Clientes y Categorías ----
  const PROVEEDORES_MOCK = [
    {id:'P001', razonSocial:'Distribuidora Andes Sur Ltda.',     nombreFantasia:'Andes Sur',    rut:'76.543.210-9', direccion:'Av. Industrial 210, Concepción',  email:'pedidos@andessur.cl',  responsable:'Tomás Sandoval',      celular:'+56 9 4321 0987'},
    {id:'P002', razonSocial:'Importadora Pacific Footwear S.A.', nombreFantasia:'Pacific FW',   rut:'77.123.456-3', direccion:'Av. Matta 333, Santiago',          email:'ventas@pacificfw.cl',  responsable:'Claudia Herrera',     celular:'+56 9 3210 9876'},
    {id:'P003', razonSocial:'Textiles del Norte SpA',            nombreFantasia:'TextNorte',    rut:'76.789.012-5', direccion:'Los Alerces 77, Chillán',          email:'contacto@texnorte.cl', responsable:'Pablo Reyes',         celular:'+56 9 2109 8765'},
    {id:'P004', razonSocial:'D3SI Factory Chile Ltda.',          nombreFantasia:'D3SI Factory', rut:'76.321.654-7', direccion:'Parque Industrial Sur 44, Purén',  email:'fabrica@d3si.cl',      responsable:'Alejandro Contreras', celular:'+56 9 8765 4321'},
    {id:'P005', razonSocial:'Accesorios Global Import',          nombreFantasia:'GlobalAcc',    rut:'77.654.321-2', direccion:'Av. Las Américas 1200, Temuco',    email:'import@globalacc.cl',  responsable:'Valeria Moreno',      celular:'+56 9 1098 7654'},
  ];

  const CLIENTES_MOCK = [
    {id:'C001', razonSocial:'Rodrigo Pérez Soto',       nombreFantasia:'Rodrigo Pérez',  rut:'12.345.678-9', direccion:'Av. Libertad 234, Purén',    email:'rodrigo.perez@gmail.com',    responsable:'Alejandro Contreras', celular:'+56 9 8765 4321'},
    {id:'C002', razonSocial:'María González López',      nombreFantasia:'María González', rut:'11.222.333-4', direccion:'Los Robles 45, Lebu',         email:'maria.gonzalez@hotmail.com', responsable:'Rosa Flores',         celular:'+56 9 7654 3210'},
    {id:'C003', razonSocial:'Comercial El Clavo Ltda.', nombreFantasia:'El Clavo',       rut:'76.111.222-3', direccion:'Almargo 100, Purén',          email:'contacto@elclavo.cl',        responsable:'Alejandro Contreras', celular:'+56 9 6543 2109'},
    {id:'C004', razonSocial:'Juan Martínez Fuentes',    nombreFantasia:'Juan Martínez',  rut:'15.432.765-2', direccion:'Calle 5 Sur 789, Cañete',     email:'jmartinez@gmail.com',        responsable:'Rosa Flores',         celular:'+56 9 9876 5432'},
    {id:'C005', razonSocial:'Deportes Lebu S.A.',       nombreFantasia:'Deportes Lebu',  rut:'77.888.999-1', direccion:'Zenteno 55, Lebu',            email:'deportes@lebu.cl',           responsable:'Carlos Fuentes',      celular:'+56 9 5432 1098'},
  ];

  const CP_CATS = {
    'Calzado':        ['Outdoor/Trekking','Running','Casual','Formal','Deportivo'],
    'Accesorios':     ['Cinturones','Gorros','Guantes','Bolsos','Calcetines','Cordones'],
    'Vestuario Bajo': ['Pantalones','Jeans','Shorts','Leggings','Bermudas'],
    'Vestuario Alto': ['Poleras','Polerones','Sweaters','Polares','Chaquetas','Camisas'],
    'Deportes':       ['Equipamiento','Protecciones','Accesorios Deporte'],
  };

  // ---- Transferencias ----
  let TIENDAS_BODEGAS = [
    {id:'T1', tipo:'tienda', name:'Tienda Central Purén',   direccion:'Almargo 593, Purén',       m2:120, contacto:'Alejandro Contreras', tel:'+56 9 8765 4321',
     administrador:'U001', nCajas:2, modoOperativo:'vendedor_cajero',    turnos:'am_pm'},
    {id:'T2', tipo:'tienda', name:'Tienda Sucursal Lebu',   direccion:'Av. Zenteno 112, Lebu',    m2:95,  contacto:'Rosa Flores',          tel:'+56 9 7654 3210',
     administrador:'U002', nCajas:1, modoOperativo:'caja_centralizada',  turnos:'unico'},
    {id:'B1', tipo:'bodega', name:'Bodega A — Central',     direccion:'Almargo 595, Purén',       m2:80,  contacto:'Carlos Fuentes',       tel:'+56 9 6543 2109',
     administrador:'U001', nCajas:0, modoOperativo:null, turnos:null},
    {id:'B2', tipo:'bodega', name:'Bodega B — Secundaria',  direccion:'Av. Libertad 210, Purén',  m2:60,  contacto:'Carlos Fuentes',       tel:'+56 9 6543 2109',
     administrador:'U001', nCajas:0, modoOperativo:null, turnos:null},
    {id:'B3', tipo:'bodega', name:'Bodega C — Overflow',    direccion:'Industrial Sur 44, Purén', m2:40,  contacto:'Rosa Flores',          tel:'+56 9 7654 3210',
     administrador:'U003', nCajas:0, modoOperativo:null, turnos:null},
  ];
  const MODO_OP_LABEL = { vendedor_cajero:'Vendedor = Cajero', caja_centralizada:'Caja Centralizada' };
  const TURNO_LABEL   = { unico:'Turno único', am_pm:'AM – PM', am_tarde_pm:'AM – Tarde – PM' };

  let TRANSFERENCIAS_MOCK = [
    {id:'TR-0001', origen:'Bodega A — Central', destino:'Tienda Central Purén', fecha:'15-07-2026', estado:'recibida',    items:[{prod:'D3SI® La Fusta T.40',qty:5}]},
    {id:'TR-0002', origen:'Tienda Central Purén', destino:'Tienda Sucursal Lebu', fecha:'14-07-2026', estado:'en-transito', items:[{prod:'Pantalon Kannu XS',qty:3},{prod:'Cinturón Trekking',qty:10}]},
    {id:'TR-0003', origen:'Bodega B — Secundaria', destino:'Bodega A — Central', fecha:'12-07-2026', estado:'recibida',    items:[{prod:'D3SI® Provincia Marine T.38',qty:8}]},
    {id:'TR-0004', origen:'Tienda Sucursal Lebu', destino:'Tienda Central Purén', fecha:'10-07-2026', estado:'pendiente',   items:[{prod:'Ellus Cotele Hombre T.50',qty:2}]},
    {id:'TR-0005', origen:'Bodega C — Overflow', destino:'Bodega A — Central', fecha:'08-07-2026', estado:'cancelada',    items:[{prod:'Stock sin identificar',qty:20}]},
  ];
  let trFiltroOrigen='', trFiltroDestino='', trFiltroEstado='';

  function renderTransferencias(){
    const opciones = ['Todas las tiendas/bodegas', ...TIENDAS_BODEGAS.map(t=>t.name)];
    const estados  = ['Todos los estados','pendiente','en-transito','recibida','cancelada'];
    const etLabel  = {pendiente:'Pendiente', 'en-transito':'En tránsito', recibida:'Recibida', cancelada:'Cancelada'};

    let trs = TRANSFERENCIAS_MOCK.filter(t=>{
      const matchO = !trFiltroOrigen  || trFiltroOrigen==='Todas las tiendas/bodegas'  || t.origen===trFiltroOrigen;
      const matchD = !trFiltroDestino || trFiltroDestino==='Todas las tiendas/bodegas' || t.destino===trFiltroDestino;
      const matchE = !trFiltroEstado  || trFiltroEstado==='Todos los estados'           || t.estado===trFiltroEstado;
      return matchO && matchD && matchE;
    });

    const rows = trs.map(t=>`
      <tr>
        <td style="font-family:monospace; font-size:12px; color:var(--muted);">${t.id}</td>
        <td style="font-size:13px; font-weight:600;">${t.origen}</td>
        <td class="tr-arrow">⇄</td>
        <td style="font-size:13px; font-weight:600;">${t.destino}</td>
        <td style="font-size:12px; color:var(--muted);">${t.fecha}</td>
        <td><span class="tr-estado ${t.estado}">${etLabel[t.estado]||t.estado}</span></td>
        <td>
          <button onclick="alert('Ver detalle TR ${t.id}')" style="padding:4px 10px; border:1px solid var(--border); border-radius:7px; background:#fff; font-size:11.5px; font-weight:600; cursor:pointer;">Ver</button>
        </td>
      </tr>`).join('') || `<tr><td colspan="7" style="text-align:center; color:var(--muted); padding:30px;">No hay transferencias con estos filtros</td></tr>`;

    const selOpts = list => list.map(o=>`<option value="${o}" ${o===trFiltroOrigen||o===trFiltroDestino||o===trFiltroEstado?'selected':''}>${o}</option>`).join('');

    return `
      <div class="tr-header">
        <div>
          <div style="font-size:22px; font-weight:800; margin-bottom:4px;">⇄ Transferencias entre Tiendas y Bodegas</div>
          <div class="tr-sub">Gestiona el movimiento de stock entre sucursales y bodegas</div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="inv-btn dark" onclick="trLimpiarFiltros()">↺ Limpiar filtros</button>
          <button class="inv-btn green" onclick="abrirModalTransferencia()">+ Nueva Transferencia</button>
        </div>
      </div>
      <div class="tr-filters">
        <div>
          <div style="font-size:10px; font-weight:700; color:var(--muted); text-transform:uppercase; margin-bottom:4px;">Origen</div>
          <select class="tr-select" onchange="trFiltrar('origen',this.value)">
            ${opciones.map(o=>`<option ${o===trFiltroOrigen?'selected':''}>${o}</option>`).join('')}
          </select>
        </div>
        <div>
          <div style="font-size:10px; font-weight:700; color:var(--muted); text-transform:uppercase; margin-bottom:4px;">Destino</div>
          <select class="tr-select" onchange="trFiltrar('destino',this.value)">
            ${opciones.map(o=>`<option ${o===trFiltroDestino?'selected':''}>${o}</option>`).join('')}
          </select>
        </div>
        <div>
          <div style="font-size:10px; font-weight:700; color:var(--muted); text-transform:uppercase; margin-bottom:4px;">Estado</div>
          <select class="tr-select" onchange="trFiltrar('estado',this.value)">
            ${estados.map(o=>`<option ${o===trFiltroEstado?'selected':''}>${o}</option>`).join('')}
          </select>
        </div>
        <div style="display:flex; align-items:flex-end;">
          <button class="inv-btn blue" onclick="trAplicarFiltros()">Aplicar filtros</button>
        </div>
      </div>
      <div style="font-size:12px; color:var(--muted); margin-bottom:12px;">↳ Mostrando página 1 de 1 con ${trs.length} registros.</div>
      <table class="tr-table">
        <thead><tr><th>ID</th><th>Origen</th><th>⇄</th><th>Destino</th><th>Fecha</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  window.trFiltrar = function(campo, val){
    if(campo==='origen')  trFiltroOrigen  = val;
    if(campo==='destino') trFiltroDestino = val;
    if(campo==='estado')  trFiltroEstado  = val;
  };
  window.trAplicarFiltros = function(){ renderInvSection('transferencias'); };
  window.trLimpiarFiltros = function(){ trFiltroOrigen=''; trFiltroDestino=''; trFiltroEstado=''; renderInvSection('transferencias'); };

  // ---- Config: Tiendas y Bodegas ----
  function renderCfgTiendas(){
    const canEdit = isAdmin();

    function adminNombre(uid){
      const u = USUARIOS_MOCK.find(x=>x.id===uid);
      return u ? u.name : '—';
    }

    function chip(label, color, bg){
      return `<span style="display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:10px;background:${bg};color:${color};">${label}</span>`;
    }

    function renderCard(t){
      const isTienda = t.tipo==='tienda';
      const modoChip = isTienda && t.modoOperativo
        ? (t.modoOperativo==='vendedor_cajero'
            ? chip('Vendedor = Cajero','#1D4ED8','#DBEAFE')
            : chip('Caja Centralizada','#4A6F8A','#EFF6FF'))
        : '';
      const turnoChip = isTienda && t.turnos
        ? chip(TURNO_LABEL[t.turnos]||t.turnos,'#374151','#F3F4F6')
        : '';
      const cajasChip = isTienda && t.nCajas
        ? chip(`${t.nCajas} ${t.nCajas===1?'caja':'cajas'}`,'#065F46','#D1FAE5')
        : '';

      return `
        <div style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:18px 20px;">
          <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:12px;">
            <span style="font-size:22px;margin-top:1px;">${isTienda?'🏪':'🏭'}</span>
            <div style="flex:1;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-size:13.5px;font-weight:800;color:var(--ink);">${t.name}</span>
                ${isTienda ? chip('TIENDA','#2D4A66','#EFF6FF') : chip('BODEGA','#15803D','#F0FDF4')}
                ${modoChip} ${cajasChip} ${turnoChip}
              </div>
              <div style="font-size:12px;color:var(--muted);margin-top:5px;">${t.id}</div>
            </div>
            ${canEdit?`<button onclick="abrirModalLocal('${t.id}')" style="flex-shrink:0;padding:5px 13px;border:1px solid var(--border);border-radius:8px;background:#fff;font-size:12px;font-weight:600;cursor:pointer;color:var(--ink);">✏️ Editar</button>`:''}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 20px;font-size:12.5px;color:var(--muted);">
            <div><b style="color:var(--ink);">Dirección:</b> ${t.direccion}</div>
            <div><b style="color:var(--ink);">Superficie:</b> ${t.m2} m²</div>
            <div><b style="color:var(--ink);">Contacto:</b> ${t.contacto}</div>
            <div><b style="color:var(--ink);">Teléfono:</b> ${t.tel}</div>
            ${isTienda?`<div><b style="color:var(--ink);">Administrador:</b> ${adminNombre(t.administrador)}</div>`:''}
          </div>
        </div>`;
    }

    const tiendas = TIENDAS_BODEGAS.filter(t=>t.tipo==='tienda');
    const bodegas = TIENDAS_BODEGAS.filter(t=>t.tipo==='bodega');
    const totalCapacidad = tiendas.reduce((s,t)=>s+(t.nCajas||0),0);

    return `
      <div class="cfg-panel-header">
        <div>
          <h2 class="cfg-panel-title">Tiendas y Bodegas</h2>
          <div class="cfg-panel-sub">${tiendas.length} tienda(s) · ${totalCapacidad} caja(s) en total · ${bodegas.length} bodega(s)</div>
        </div>
        ${canEdit?`<button class="cfg-edit-btn" onclick="abrirModalLocal(null)">+ Agregar local</button>`:''}
      </div>
      <div class="cfg-section">
        <div class="cfg-section-title">Tiendas (${tiendas.length})</div>
        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px;">
          ${tiendas.map(renderCard).join('')}
        </div>
      </div>
      <div class="cfg-section">
        <div class="cfg-section-title">Bodegas (${bodegas.length})</div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${bodegas.map(renderCard).join('')}
        </div>
      </div>`;
  }

  // ---- Modal Agregar / Editar Local ----
  window.abrirModalLocal = function(id){
    const t = id ? TIENDAS_BODEGAS.find(x=>x.id===id) : null;
    const titulo = t ? `Editar ${t.name}` : 'Agregar local';

    // Generar ID nuevo
    const nextTiendaNum = TIENDAS_BODEGAS.filter(x=>x.tipo==='tienda').length + 1;
    const nextBodegaNum = TIENDAS_BODEGAS.filter(x=>x.tipo==='bodega').length + 1;

    const adminOpts = USUARIOS_MOCK
      .filter(u=>u.activo && ['gerente','admin'].includes(u.role))
      .map(u=>`<option value="${u.id}" ${t&&t.administrador===u.id?'selected':''}>${u.name} (${u.role})</option>`)
      .join('');

    const m = document.getElementById('modalLocalBox');
    m.innerHTML = `
      <div class="modal-header">
        <h2>🏪 ${titulo}</h2>
        <button class="modal-close" onclick="closeModal('modalLocal')">×</button>
      </div>
      <div class="modal-body" style="display:flex;flex-direction:column;gap:0;">

        <!-- Tipo -->
        <div class="usr-field">
          <label>Tipo de local</label>
          <select id="locTipo" onchange="localTipoChange()" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;">
            <option value="tienda" ${!t||t.tipo==='tienda'?'selected':''}>🏪 Tienda / Sucursal</option>
            <option value="bodega" ${t&&t.tipo==='bodega'?'selected':''}>🏭 Bodega</option>
          </select>
        </div>

        <!-- Nombre -->
        <div class="usr-field">
          <label>Nombre del local</label>
          <input id="locNombre" type="text" placeholder="Ej: Tienda Central Purén" value="${t?t.name:''}" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;box-sizing:border-box;">
        </div>

        <!-- Dirección + Superficie -->
        <div class="usr-grid2">
          <div class="usr-field">
            <label>Dirección</label>
            <input id="locDireccion" type="text" placeholder="Ej: Almargo 593, Purén" value="${t?t.direccion:''}" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;box-sizing:border-box;">
          </div>
          <div class="usr-field">
            <label>Superficie (m²)</label>
            <input id="locM2" type="number" min="1" placeholder="Ej: 120" value="${t?t.m2:''}" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;box-sizing:border-box;">
          </div>
        </div>

        <!-- Contacto + Teléfono -->
        <div class="usr-grid2">
          <div class="usr-field">
            <label>Contacto</label>
            <input id="locContacto" type="text" placeholder="Nombre del encargado" value="${t?t.contacto:''}" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;box-sizing:border-box;">
          </div>
          <div class="usr-field">
            <label>Teléfono</label>
            <input id="locTel" type="text" placeholder="+56 9 XXXX XXXX" value="${t?t.tel:''}" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;box-sizing:border-box;">
          </div>
        </div>

        <!-- Sección solo para tiendas -->
        <div id="locSeccionTienda">
          <div style="margin:8px 0 14px;border-top:1.5px solid var(--border);padding-top:16px;">
            <div style="font-size:11px;font-weight:800;color:var(--muted);letter-spacing:.05em;margin-bottom:12px;">CONFIGURACIÓN OPERATIVA</div>
          </div>

          <!-- Administrador -->
          <div class="usr-field">
            <label>Administrador responsable</label>
            <select id="locAdmin" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;">
              <option value="">— Sin asignar —</option>
              ${adminOpts}
            </select>
          </div>

          <!-- N° Cajas + Modo operativo -->
          <div class="usr-grid2">
            <div class="usr-field">
              <label>N° de cajas (1–9)</label>
              <input id="locNCajas" type="number" min="1" max="9" placeholder="Ej: 2" value="${t&&t.nCajas?t.nCajas:''}" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;box-sizing:border-box;">
            </div>
            <div class="usr-field">
              <label>Modo operativo</label>
              <select id="locModo" style="width:100%;padding:9px 12px;border:1.5px solid var(--border);border-radius:9px;font-size:13px;">
                <option value="vendedor_cajero" ${!t||t.modoOperativo==='vendedor_cajero'?'selected':''}>Vendedor = Cajero</option>
                <option value="caja_centralizada" ${t&&t.modoOperativo==='caja_centralizada'?'selected':''}>Caja Centralizada</option>
              </select>
            </div>
          </div>

          <!-- Turnos -->
          <div class="usr-field">
            <label>Turnos de operación</label>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">
              ${['unico','am_pm','am_tarde_pm'].map(k=>`
                <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;font-weight:500;color:var(--ink);">
                  <input type="radio" name="locTurnos" value="${k}" ${(!t&&k==='unico')||(t&&t.turnos===k)?'checked':''} style="accent-color:var(--violet);">
                  ${TURNO_LABEL[k]}
                </label>`).join('')}
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;padding-top:16px;border-top:1.5px solid var(--border);">
          <button onclick="closeModal('modalLocal')" style="padding:9px 20px;border:1.5px solid var(--border);border-radius:9px;background:#fff;font-size:13px;font-weight:600;cursor:pointer;">Cancelar</button>
          <button onclick="guardarLocal('${id||''}')" style="padding:9px 22px;border:none;border-radius:9px;background:var(--violet);color:#fff;font-size:13px;font-weight:700;cursor:pointer;">${t?'Guardar cambios':'Agregar local'}</button>
        </div>
      </div>`;

    openModal('modalLocal');
    localTipoChange();
  };

  window.localTipoChange = function(){
    const tipo = document.getElementById('locTipo')?.value;
    const sec  = document.getElementById('locSeccionTienda');
    if(sec) sec.style.display = tipo==='tienda' ? 'block' : 'none';
  };

  window.guardarLocal = function(id){
    const tipo      = document.getElementById('locTipo').value;
    const nombre    = document.getElementById('locNombre').value.trim();
    const direccion = document.getElementById('locDireccion').value.trim();
    const m2        = parseInt(document.getElementById('locM2').value)||0;
    const contacto  = document.getElementById('locContacto').value.trim();
    const tel       = document.getElementById('locTel').value.trim();
    if(!nombre||!direccion){ alert('Nombre y dirección son obligatorios.'); return; }

    let entry;
    if(id){
      entry = TIENDAS_BODEGAS.find(x=>x.id===id);
      if(!entry) return;
    } else {
      const tiendaCount = TIENDAS_BODEGAS.filter(x=>x.tipo==='tienda').length;
      const bodegaCount = TIENDAS_BODEGAS.filter(x=>x.tipo==='bodega').length;
      const tiendaMax = 9, bodegaMax = 20;
      if(tipo==='tienda' && tiendaCount >= tiendaMax){ alert('Máximo 9 tiendas.'); return; }
      const newId = tipo==='tienda' ? 'T'+(tiendaCount+1) : 'B'+(bodegaCount+1);
      entry = {id:newId, tipo};
      TIENDAS_BODEGAS.push(entry);
    }

    entry.tipo      = tipo;
    entry.name    = nombre;
    entry.direccion = direccion;
    entry.m2        = m2;
    entry.contacto  = contacto;
    entry.tel       = tel;

    if(tipo==='tienda'){
      entry.administrador  = document.getElementById('locAdmin').value || null;
      entry.nCajas         = parseInt(document.getElementById('locNCajas').value)||1;
      entry.modoOperativo  = document.getElementById('locModo').value;
      entry.turnos         = document.querySelector('input[name="locTurnos"]:checked')?.value || 'unico';
    } else {
      entry.administrador  = null;
      entry.nCajas         = 0;
      entry.modoOperativo  = null;
      entry.turnos         = null;
    }

    closeModal('modalLocal');
    renderCfgPanel('tiendas');

    const toast = document.createElement('div');
    toast.style.cssText='position:fixed;bottom:32px;right:32px;background:#2563EB;color:#fff;padding:12px 20px;border-radius:12px;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 4px 20px #0004;';
    toast.textContent = id ? `✅ ${nombre} actualizada` : `✅ ${nombre} agregada`;
    document.body.appendChild(toast); setTimeout(()=>toast.remove(),3000);
  };

  // -- Modal Nueva Transferencia --
  window.abrirModalTransferencia = function(){
    openModal('modalNuevaTransferencia');
    // Poblar selects
    const opts = TIENDAS_BODEGAS.map(t=>`<option value="${t.name}">${t.tipo==='tienda'?'🏪':'🏭'} ${t.name}</option>`).join('');
    document.getElementById('trModalOrigen').innerHTML  = '<option value="">Seleccionar…</option>'+opts;
    document.getElementById('trModalDestino').innerHTML = '<option value="">Seleccionar…</option>'+opts;
  };

  window.confirmarTransferencia = function(){
    const origen  = document.getElementById('trModalOrigen').value;
    const destino = document.getElementById('trModalDestino').value;
    const prod    = document.getElementById('trModalProducto').value.trim();
    const qty     = parseInt(document.getElementById('trModalQty').value)||0;
    if(!origen||!destino||!prod||!qty){ alert('Completa todos los campos.'); return; }
    if(origen===destino){ alert('Origen y destino no pueden ser iguales.'); return; }
    const newId = 'TR-'+ String(TRANSFERENCIAS_MOCK.length+1).padStart(4,'0');
    TRANSFERENCIAS_MOCK.unshift({
      id:newId, origen, destino,
      fecha: new Date().toLocaleDateString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric'}).replace(/\//g,'-'),
      estado:'pendiente',
      items:[{prod, qty}]
    });
    closeModal('modalNuevaTransferencia');
    renderInvSection('transferencias');
    const t=document.createElement('div');
    t.style.cssText='position:fixed;bottom:32px;right:32px;background:#2563EB;color:#fff;padding:12px 20px;border-radius:12px;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 4px 20px #0004;';
    t.textContent=`✅ Transferencia ${newId} creada`;
    document.body.appendChild(t); setTimeout(()=>t.remove(),3500);
  };

  // -- Modal Agregar Descuento --
  window.abrirModalDescuento = function(){
    dscTipoSel = '';
    dscVigencia = false;
    document.getElementById('dscModalTipoGrid').innerHTML = Object.entries(TIPOS_DESCUENTO).map(([k,v])=>`
      <div class="dsc-tipo-card" data-tipo="${k}" onclick="dscSelTipo('${k}',this)"
        style="padding:10px 14px; border:1.5px solid var(--border); border-radius:10px; cursor:pointer; background:#fff; transition:all .15s;">
        <div style="font-size:11px; font-weight:800; color:${v.color}; text-transform:uppercase;">${v.label}</div>
      </div>`).join('');
    openModal('modalAgregarDescuento');
  };

  let dscTipoSel = '', dscVigencia = false;

  window.dscSelTipo = function(tipo, el){
    dscTipoSel = tipo;
    const tc = TIPOS_DESCUENTO[tipo];
    document.querySelectorAll('.dsc-tipo-card').forEach(c=>{
      c.style.borderColor = 'var(--border)'; c.style.background='#fff';
    });
    el.style.borderColor = tc.color;
    el.style.background  = tc.bg;
    // Mostrar campos dinámicos según tipo
    const dinamico = document.getElementById('dscCamposDinamicos');
    const campos2x1    = tipo==='2x1';
    const camposCombo  = tipo==='combo';
    const camposCasc   = tipo==='cascada';
    const camposValor  = !campos2x1 && !camposCombo;
    dinamico.innerHTML = `
      ${camposValor ? `
        <div class="usr-field">
          <label>${tipo==='monto-fijo'?'Monto de descuento ($)':'Porcentaje de descuento (%)'}</label>
          <input id="dscValor" type="number" placeholder="${tipo==='monto-fijo'?'Ej: 5000':'Ej: 10'}" min="0" max="${tipo==='monto-fijo'?'999999':'100'}">
        </div>` : ''}
      ${tipo==='talla' ? `<div class="usr-field"><label>Tallas aplicables (separadas por coma)</label><input id="dscTallas" placeholder="Ej: 42, 43, 44, 45"></div>` : ''}
      ${tipo==='categoria' ? `<div class="usr-field"><label>Categoría</label><select id="dscCat"><option>Calzado</option><option>Accesorios</option><option>Vestuario Bajo</option><option>Vestuario Alto</option><option>Deportes</option></select></div>` : ''}
      ${tipo==='marca' ? `<div class="usr-field"><label>Marca</label><input id="dscMarca" placeholder="Ej: D3SI, Kannu, Ellus"></div>` : ''}
      ${tipo==='modelo' ? `<div class="usr-field"><label>Nombre del modelo/producto</label><input id="dscModelo" placeholder="Ej: D3SI® La Fusta"></div>` : ''}
      ${campos2x1 ? `<div style="background:#FFF7ED; border:1px solid #FED7AA; border-radius:10px; padding:12px; font-size:13px; color:#92400E;">🛍️ Al comprar 2 unidades del mismo ítem, el cliente paga solo 1. El sistema aplica el menor precio como gratuito.</div>` : ''}
      ${camposCombo ? `<div class="usr-field"><label>Producto A</label><input id="dscComboA" placeholder="Nombre o categoría"></div>
        <div class="usr-field"><label>Producto B</label><input id="dscComboB" placeholder="Nombre o categoría"></div>
        <div class="usr-field"><label>Descuento al combinar</label><input id="dscComboVal" type="number" placeholder="Ej: 5000 ($) o 10 (%)"></div>` : ''}
      ${camposCasc ? `<div class="usr-grid2">
        <div class="usr-field"><label>Descuento 2 ítems (%)</label><input id="dscCasc2" type="number" placeholder="Ej: 5"></div>
        <div class="usr-field"><label>Descuento 3+ ítems (%)</label><input id="dscCasc3" type="number" placeholder="Ej: 8"></div></div>` : ''}`;
  };

  window.dscToggleVigencia = function(cb){
    dscVigencia = cb.checked;
    document.getElementById('dscVigenciaFechas').style.display = dscVigencia ? 'flex' : 'none';
  };

  window.guardarDescuento = function(){
    const nombre = document.getElementById('dscNombre').value.trim();
    if(!nombre){ alert('Escribe un nombre para el descuento.'); return; }
    if(!dscTipoSel){ alert('Selecciona el tipo de descuento.'); return; }
    const newId = 'D'+ String(DESCUENTOS_MOCK.length+1).padStart(3,'0');
    const valor = document.getElementById('dscValor')?.value || '—';
    DESCUENTOS_MOCK.push({
      id:newId, tipo:dscTipoSel, nombre,
      alcance: document.getElementById('dscAlcance').value || 'General',
      valor: TIPOS_DESCUENTO[dscTipoSel]?.label==='$ Fijo' ? `$${valor}` : `${valor}%`,
      base:'', vigencia: dscVigencia
        ? (document.getElementById('dscFechaInicio').value + ' → ' + document.getElementById('dscFechaFin').value)
        : 'Permanente',
      encendido: true
    });
    closeModal('modalAgregarDescuento');
    renderInvSection('descuentos');
    const t=document.createElement('div');
    t.style.cssText='position:fixed;bottom:32px;right:32px;background:#16A34A;color:#fff;padding:12px 20px;border-radius:12px;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 4px 20px #0004;';
    t.textContent=`✅ Descuento "${nombre}" creado`;
    document.body.appendChild(t); setTimeout(()=>t.remove(),3500);
  };

  // ---- renderCfgTiendas corregido ----
  // (reemplaza la función anterior que tenía bug con split)

  // ===================== MÓDULO PRE-BALANCE =====================

  // --- Datos mock de inventario (origen: Módulo Inventario) ---
  // Inventario restante al cierre del ejercicio 2026.
  // Inversión FOB inicial: $100.000.000. CMV consumido (al costo FOB): $84.033.613.
  // Restante FOB: $15.966.387 distribuido por categoría de peso en inventario real.
  // Inventario calculado dinámicamente desde INV_PRODUCTOS (sincronizado con Módulo Inventario)
  function computeInventarioValores(){
    const CATS = ['Calzado','Vestuario Alto','Vestuario Bajo','Accesorios'];
    const categorias = CATS.map(cat=>{
      const valor = INV_PRODUCTOS
        .filter(p=>p.cat===cat)
        .reduce((s,p)=>s + (p.costo||0)*(p.stockC||0), 0);
      const unidades = INV_PRODUCTOS
        .filter(p=>p.cat===cat)
        .reduce((s,p)=>s + (p.stockC||0), 0);
      return {name:cat, valor, unidades};
    });
    const totalValorCosto = categorias.reduce((s,c)=>s+c.valor, 0);
    const totalUnidades   = categorias.reduce((s,c)=>s+c.unidades, 0);
    return {categorias, totalValorCosto, totalUnidades};
  }

  // --- Pre-Balance Ejercicio 2026 (aproximado) ---
  // Activos: inventario restante + activos fijos + efectivo estimado.
  // Pasivos: IVA a pagar anual ($26.8M aprox) + PPM acumulado ($9M) + proveedores.
  // Efectivo estimado: Ventas brutas $300M - Inversión CIF $108M - Viaje $10M - Internación $3.57M
  //   - Gastos fijos año $42.24M - Comisiones $3.76M - IVA a pagar $26.8M - PPM $9M ≈ $96.6M
  let PREBALANCE_DATA = {
    activos: [
      {name:'Estanterías y exhibidores',       valor:  3200000, vida_util: 60},
      {name:'POS y cajas registradoras',       valor:   980000, vida_util: 36},
      {name:'Computadores y equipos',          valor:  1200000, vida_util: 36},
    ],
    // Activo Corriente adicional (más allá del inventario automático)
    activoCorrienteExtra: [],
    // Intangibles: marcas, software, licencias, etc.
    intangibles: [
      {name:'Marca Desi Outdoor', valor: 0},
      {name:'Marca Avocco',       valor: 0},
    ],
    // Solo créditos bancarios — el formato debe coincidir con lo que guarda el modal:
    // {banco, cuenta, capital, cuota, nCuotas, tasa, tasaTipo, fechaInicio}
    pasivos: [
      {
        banco:'Banco (Empresa)',
        cuenta:'Préstamo 6 cuotas Jul–Dic 2026',
        capital:142090000,
        cuota:24416387,
        nCuotas:6,
        tasa:0.88,
        tasaTipo:'mensual',
        fechaInicio:'2026-07-01'
      }
    ],
    // Pasivo Corriente adicional manual (proveedores, cuentas por pagar, etc.)
    pasivoCorrienteExtra: [],
    // Reservas de patrimonio
    reservas: 0,
  };

  // Obligaciones tributarias computadas dinámicamente desde IVA_SERIES y MESES_DATA.
  // IVA_SERIES y MESES_DATA están declaradas más abajo; esta función se llama sólo
  // al renderizar el panel (no en el top-level), así que el orden no es un problema.
  function computePasivosObligaciones(){
    const ivaPagarTotal = IVA_SERIES.ivaPagarPorMes.reduce((s,v)=>s+v, 0);
    const ppmTotal      = MESES_DATA.reduce((s,d)=>s + d.ventas*0.03, 0);
    return { ivaPagarTotal, ppmTotal, totalSII: ivaPagarTotal + ppmTotal };
  }

  // --- Amortización francesa ---
  function calcTasaMensual(tasa, tipo){
    return tipo === 'anual'
      ? Math.pow(1 + tasa / 100, 1/12) - 1
      : tasa / 100;
  }

  function calcAmortizacion(capital, tasaMensual, cuotaMensual, numCuotas){
    const tabla = [];
    let saldo = capital;
    for(let i = 1; i <= numCuotas; i++){
      const interes  = saldo * tasaMensual;
      const capAm    = cuotaMensual - interes;
      saldo          = Math.max(0, saldo - capAm);
      tabla.push({ n: i, cuota: cuotaMensual, interes, capital: capAm, saldo });
    }
    return tabla;
  }

  function cuotaActualNum(fechaInicio){
    if(!fechaInicio) return 1;
    const inicio = new Date(fechaInicio);
    const hoy    = new Date();
    const meses  = (hoy.getFullYear() - inicio.getFullYear()) * 12 + (hoy.getMonth() - inicio.getMonth()) + 1;
    return Math.max(1, meses);
  }

  function fmtPeso(n){ return '$' + Math.round(n).toLocaleString('es-CL'); }
  function fmtPct(n){ return n.toFixed(2) + '%'; }

  // --- Helper: utilidad neta anual para Patrimonio ---
  function computeUtilidadNetaAnual(){
    let ventas=0, costo=0, gastos=0, ingresosFin=0, otrosIng=0;
    MESES_DATA.forEach(d=>{
      ventas += d.ventas;
      costo  += d.costoMerc;
      gastos += d.comisionVentasPct + d.comisionBoletas + d.fletes + d.viaticos + d.marketing
              + d.arriendo + d.personalLuzInternet + d.diesel + d.aduanero + d.gastosFin + d.otrosGast;
      ingresosFin += (d.ingresosFin||0);
      otrosIng    += (d.otrosIng||0);
    });
    const ebt      = ventas - costo - gastos + ingresosFin + otrosIng;
    const ivaTotal = IVA_SERIES.ivaPagarPorMes.reduce((s,v)=>s+v, 0);
    const ir       = Math.round(Math.max(0, ebt) * 0.25);
    return ebt - ivaTotal - ir;
  }

  // --- Pre-Balance: calcula saldo corriente / no corriente de un crédito ---
  // Corriente = cuotas que vencen en los próximos 12 meses (capital acumulado)
  // No Corriente = saldo restante después de 12 meses
  function calcSaldoCC(p){
    const tm    = calcTasaMensual(p.tasa, p.tasaTipo);
    const tabla = calcAmortizacion(p.capital, tm, p.cuota, p.nCuotas);
    const cuotaN = cuotaActualNum(p.fechaInicio);
    const idx   = Math.min(cuotaN - 1, tabla.length - 1);
    const saldoTotal = tabla[idx] ? tabla[idx].saldo : 0;
    const cuotasRestantes = p.nCuotas - cuotaN; // cuotas que aún no vencieron

    if(cuotasRestantes <= 0) return {saldo:0, corriente:0, noCorriente:0, cuotaN, restantes:0};
    if(cuotasRestantes <= 12){
      return {saldo:saldoTotal, corriente:saldoTotal, noCorriente:0, cuotaN, restantes:cuotasRestantes};
    }
    // Cuotas 1-12 → corriente (capital amortizado en 12 meses)
    let corriente = 0;
    for(let i = idx + 1; i < Math.min(idx + 13, tabla.length); i++){
      corriente += tabla[i] ? tabla[i].capital : 0;
    }
    return {saldo:saldoTotal, corriente, noCorriente:saldoTotal - corriente, cuotaN, restantes:cuotasRestantes};
  }


  // ══════════════════════════════════════════════════════════════════
  // BALANCE DE TRABAJO ESTIMADO — BT_DATA + renderBalanceTrabajo()
  // ══════════════════════════════════════════════════════════════════

  // Datos manuales que el usuario ingresa 1 vez por período fiscal
  let BT_DATA = {
    remananteIVAAnterior: 0,        // Remanente crédito fiscal del año anterior
    utilidadesAcumuladas: 0,        // Utilidades retenidas de períodos anteriores
    capitalSocial: 12000000,        // Capital social (Configuración)
    clientes: 0,                    // Cuentas por cobrar (CxC) pendientes
    proveedores: 0,                 // Cuentas por pagar a proveedores
    obligacionesPrevisionales: 0,   // AFP + Isapre por pagar
    honorariosExtra: 0,             // Honorarios adicionales no registrados
    activosFijos: [                 // Activos fijos con depreciación lineal
      {name:'Estanterías y exhibidores', valorOriginal:3200000, depAnual:20},
      {name:'POS y cajas registradoras', valorOriginal:980000,  depAnual:33},
      {name:'Computadores y equipos',   valorOriginal:1200000,  depAnual:33},
    ]
  };

  let _pbTabActual = 1;

  window.switchPbTab = function(n){
    _pbTabActual = n;
    document.getElementById('pbTab1').classList.toggle('active', n===1);
    document.getElementById('pbTab2').classList.toggle('active', n===2);
    document.getElementById('pbPanel').style.display  = n===1 ? '' : 'none';
    document.getElementById('pbPanel2').style.display = n===2 ? '' : 'none';
    if(n===2) renderBalanceTrabajo();
  };

  // ── Cómputo central del Balance de Trabajo ──────────────────────
  function computeBT(){
    let tVentas=0, tCosto=0, tCom=0, tArr=0, tPers=0, tMkt=0,
        tFlet=0, tViat=0, tAduan=0, tGFin=0, tOtros=0, tDiesel=0;
    MESES_DATA.forEach(d=>{
      tVentas += d.ventas;
      tCosto  += d.costoMerc;
      tCom    += (d.comisionVentasPct||0) + (d.comisionBoletas||0);
      tArr    += d.arriendo||0;
      tPers   += d.personalLuzInternet||0;
      tMkt    += d.marketing||0;
      tFlet   += d.fletes||0;
      tViat   += d.viaticos||0;
      tAduan  += d.aduanero||0;
      tGFin   += d.gastosFin||0;
      tOtros  += d.otrosGast||0;
      tDiesel += d.diesel||0;
    });

    const ivaPagado      = IVA_SERIES.ivaPagarPorMes.reduce((s,v)=>s+v,0);
    const remanIVAFinal  = IVA_SERIES.remanenteFinPorMes[11]||0;
    const PPM            = Math.round((tVentas/1.19)*0.0025);

    // Activos fijos: valor libro = original - depreciación 1 año
    const activosFijosVL = BT_DATA.activosFijos.map(a=>{
      const depAnio = Math.round(a.valorOriginal * (a.depAnual/100));
      return {...a, depAnio, valorLibro: Math.max(0, a.valorOriginal - depAnio)};
    });
    const totalAF = activosFijosVL.reduce((s,a)=>s+a.valorLibro,0);

    // Saldo créditos bancarios
    let saldoCredito = 0;
    PREBALANCE_DATA.pasivos.forEach(p=>{
      const tm    = calcTasaMensual(p.tasa, p.tasaTipo);
      const tabla = calcAmortizacion(p.capital, tm, p.cuota, p.nCuotas);
      const n     = Math.min(cuotaActualNum(p.fechaInicio)-1, tabla.length-1);
      saldoCredito += tabla[n] ? tabla[n].saldo : 0;
    });

    // Compras pagadas (costo + IVA)
    const comprasPagadas = tCosto * 1.19;
    const gastosPagados  = tCom + tArr + tPers + tMkt + tFlet + tViat + tAduan + tGFin + tOtros + tDiesel;
    const caja           = Math.round(tVentas - comprasPagadas - gastosPagados - ivaPagado - saldoCredito*0);
    // Nota: saldo crédito NO se resta del caja porque es deuda, no gasto de caja ya pagado (solo cuotas pagadas)

    const invData   = computeInventarioValores();
    const mercat    = invData.totalValorCosto||0;

    // ACTIVO (col 5)
    const actRows = [
      {n:'Caja',                         v: Math.max(0,caja), auto:true},
      {n:'Clientes (Cuentas por Cobrar)',v: BT_DATA.clientes||0, manual:true},
      {n:'Mercadería (Inventario)',       v: mercat, auto:true},
      {n:'PPM estimado (0,25% ventas)', v: PPM, auto:true},
      {n:'Remanente Crédito Fiscal IVA', v: remanIVAFinal + (BT_DATA.remananteIVAAnterior||0), auto:true},
    ].concat(activosFijosVL.map(a=>({n:a.name+' (V.Libro)', v:a.valorLibro, auto:true})));
    const totalActivo = actRows.reduce((s,r)=>s+r.v,0);

    // PASIVO (col 6)
    const pasRows = [
      {n:'Proveedores',                  v: BT_DATA.proveedores||0, manual:true},
      {n:'Créditos bancarios (saldo)',   v: saldoCredito, auto:true},
      {n:'Obligaciones Previsionales',   v: BT_DATA.obligacionesPrevisionales||0, manual:true},
      {n:'Capital Social',               v: BT_DATA.capitalSocial||0, manual:true},
      {n:'Utilidades acumuladas ant.',   v: BT_DATA.utilidadesAcumuladas||0, manual:true},
    ];
    const totalPasivo0 = pasRows.reduce((s,r)=>s+r.v,0);

    // PÉRDIDA (col 7)
    const perdRows = [
      {n:'Costo de Ventas (CMV)',        v: tCosto},
      {n:'Remuneraciones y beneficios',  v: tPers},
      {n:'Comisiones AraucoPro',         v: tCom},
      {n:'Arriendo',                     v: tArr},
      {n:'Marketing y publicidad',       v: tMkt},
      {n:'Fletes y viáticos',            v: tFlet+tViat},
      {n:'Gastos de importación',        v: tAduan},
      {n:'Intereses bancarios',          v: tGFin},
      {n:'Honorarios',                   v: BT_DATA.honorariosExtra||0, manual:true},
      {n:'Combustible',                  v: tDiesel},
      {n:'Otros gastos',                 v: tOtros},
    ].filter(r=>r.v>0);
    const totalPerd0 = perdRows.reduce((s,r)=>s+r.v,0);

    // GANANCIA (col 8)
    const ganRows = [
      {n:'Ventas (brutas)', v: tVentas},
    ];
    const totalGan = ganRows.reduce((s,r)=>s+r.v,0);

    const utilidad = totalGan - totalPerd0;

    return {
      actRows, totalActivo,
      pasRows, totalPasivo0, totalPasivo: totalPasivo0 + Math.max(0,utilidad),
      perdRows, totalPerd0, totalPerd: totalPerd0 + Math.max(0,utilidad),
      ganRows, totalGan,
      utilidad,
      activosFijosVL
    };
  }

  // ── Render Balance de Trabajo ───────────────────────────────────
  function renderBalanceTrabajo(){
    const panel = document.getElementById('pbPanel2');
    if(!panel) return;
    const bt = computeBT();
    const F = v => v>0 ? fmtPeso(v) : '<span style="color:#E5E7EB;">—</span>';
    const FA = (v, col) => `<td class="val ${v>0?'has-val':'empty'}">${v>0?fmtPeso(v):'—'}</td>`;

    // Tabla Activo Fijo
    const afRows = BT_DATA.activosFijos.map((a,i)=>{
      const dep = Math.round(a.valorOriginal*(a.depAnual/100));
      const vl  = Math.max(0, a.valorOriginal - dep);
      return `<tr>
        <td>${a.name}</td>
        <td>${fmtPeso(a.valorOriginal)}</td>
        <td>${a.depAnual}%</td>
        <td>${fmtPeso(dep)}</td>
        <td style="font-weight:800;">${fmtPeso(vl)}</td>
        <td><span class="bt-af-del" onclick="btDelAF(${i})">✕</span></td>
      </tr>`;
    }).join('');

    // Filas de la tabla principal
    const actRowsHtml = bt.actRows.map(r=>`
      <tr>
        <td class="cuenta">${r.n}${r.manual?' <span style="font-size:10px;color:#9CA3AF;">(manual)</span>':''}</td>
        ${FA(r.v,'activo')}<td class="val empty">—</td><td class="val empty">—</td><td class="val empty">—</td>
      </tr>`).join('');

    const pasRowsHtml = bt.pasRows.map(r=>`
      <tr>
        <td class="cuenta">${r.n}${r.manual?' <span style="font-size:10px;color:#9CA3AF;">(manual)</span>':''}</td>
        <td class="val empty">—</td>${FA(r.v,'pasivo')}<td class="val empty">—</td><td class="val empty">—</td>
      </tr>`).join('');

    const perdRowsHtml = bt.perdRows.map(r=>`
      <tr>
        <td class="cuenta">${r.n}${r.manual?' <span style="font-size:10px;color:#9CA3AF;">(manual)</span>':''}</td>
        <td class="val empty">—</td><td class="val empty">—</td>${FA(r.v,'perdida')}<td class="val empty">—</td>
      </tr>`).join('');

    const ganRowsHtml = bt.ganRows.map(r=>`
      <tr>
        <td class="cuenta">${r.n}</td>
        <td class="val empty">—</td><td class="val empty">—</td><td class="val empty">—</td>${FA(r.v,'ganancia')}
      </tr>`).join('');

    const utilLabel = bt.utilidad >= 0 ? 'Utilidad del Ejercicio' : 'Pérdida del Ejercicio';
    const utilAbs   = Math.abs(bt.utilidad);
    const utilHtml  = bt.utilidad >= 0
      ? `<tr class="bt-util"><td class="cuenta">${utilLabel}</td><td class="val empty">—</td>${FA(utilAbs,'pasivo')}${FA(utilAbs,'perdida')}<td class="val empty">—</td></tr>`
      : `<tr class="bt-util"><td class="cuenta">${utilLabel}</td>${FA(utilAbs,'activo')}<td class="val empty">—</td><td class="val empty">—</td>${FA(utilAbs,'ganancia')}</tr>`;

    const balanced = Math.abs(bt.totalActivo - bt.totalPasivo) < 500;
    const pillHtml = balanced
      ? `<div class="bt-pill-ok">✓ Balance cuadrado</div>`
      : `<div class="bt-pill-warn">⚠ Descuadre estimado: ${fmtPeso(Math.abs(bt.totalActivo-bt.totalPasivo))} — normal en estimación</div>`;

    panel.innerHTML = `
<div class="bt-wrap">

  <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
    <button class="pb-bs-dl-btn" onclick="btDescargarPDF()">⬇ Descargar PDF</button>
  </div>

  <!-- Panel Datos del Período -->
  <div class="bt-panel-datos">
    <div class="bt-panel-hd" onclick="btTogglePanel()">
      <span class="bt-panel-hd-title">📥 Datos del período <span style="font-weight:400;font-size:10px;text-transform:none;">(ingresar una vez por año fiscal)</span></span>
      <span id="btPanelArrow" style="font-size:11px;color:var(--violet);">▾</span>
    </div>
    <div id="btPanelBody" class="bt-panel-body">
      <div class="bt-field">
        <label>Capital Social</label>
        <input type="text" id="bt-capitalSocial" value="${(BT_DATA.capitalSocial||0).toLocaleString('es-CL')}">
        <div class="bt-field-hint">Aportes de socios al inicio de la empresa</div>
      </div>
      <div class="bt-field">
        <label>Remanente IVA año anterior</label>
        <input type="text" id="bt-remIVA" value="${(BT_DATA.remananteIVAAnterior||0).toLocaleString('es-CL')}">
        <div class="bt-field-hint">Crédito fiscal arrastrado del ejercicio previo</div>
      </div>
      <div class="bt-field">
        <label>Utilidades acumuladas ant.</label>
        <input type="text" id="bt-utilAcum" value="${(BT_DATA.utilidadesAcumuladas||0).toLocaleString('es-CL')}">
        <div class="bt-field-hint">Ganancias retenidas de períodos anteriores</div>
      </div>
      <div class="bt-field">
        <label>Clientes (Cuentas por Cobrar)</label>
        <input type="text" id="bt-clientes" value="${(BT_DATA.clientes||0).toLocaleString('es-CL')}">
        <div class="bt-field-hint">Ventas a crédito pendientes de cobro</div>
      </div>
      <div class="bt-field">
        <label>Proveedores (Cuentas por Pagar)</label>
        <input type="text" id="bt-proveedores" value="${(BT_DATA.proveedores||0).toLocaleString('es-CL')}">
        <div class="bt-field-hint">Compras a crédito pendientes de pago</div>
      </div>
      <div class="bt-field">
        <label>Honorarios adicionales</label>
        <input type="text" id="bt-honorarios" value="${(BT_DATA.honorariosExtra||0).toLocaleString('es-CL')}">
        <div class="bt-field-hint">Contador, abogados u otros no registrados</div>
      </div>
    </div>
    <div style="margin-top:16px;border-top:1px solid #C7D9EE;padding-top:14px;">
      <button onclick="btGuardarTodo()" style="padding:10px 24px;background:var(--violet);color:#fff;border:none;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;letter-spacing:.01em;">✓ Ingresar Información</button>
    </div>
  </div>

  <!-- Activo Fijo -->
  <div style="margin-bottom:20px;">
    <div class="bt-af-hd">
      <span>Activo Fijo (Depreciación Lineal)</span>
      <button class="bt-af-add" onclick="btAddAF()">+ Agregar activo</button>
    </div>
    <table class="bt-af-table">
      <thead><tr>
        <th>Descripción</th><th>Valor Original</th><th>% Dep. Anual</th><th>Dep. Año</th><th>Valor Libro</th><th></th>
      </tr></thead>
      <tbody id="btAFBody">${afRows}</tbody>
    </table>
  </div>

  <!-- Pill estado -->
  ${pillHtml}

  <!-- Tabla principal 4 columnas -->
  <div class="bt-table-wrap">
    <table class="bt-table">
      <thead>
        <tr>
          <th class="cuenta">Cuenta</th>
          <th class="activo">Inventario<br>Activo</th>
          <th class="pasivo">Inventario<br>Pasivo</th>
          <th class="perdida">Resultado<br>Pérdida</th>
          <th class="ganancia">Resultado<br>Ganancia</th>
        </tr>
      </thead>
      <tbody>
        <tr class="bt-section"><td colspan="5">ACTIVO</td></tr>
        ${actRowsHtml}
        <tr class="bt-subtotal">
          <td class="cuenta">Subtotal Activo</td>
          <td class="val">${fmtPeso(bt.totalActivo)}</td>
          <td class="val">—</td><td class="val">—</td><td class="val">—</td>
        </tr>

        <tr class="bt-section"><td colspan="5">PASIVO Y PATRIMONIO</td></tr>
        ${pasRowsHtml}
        <tr class="bt-subtotal">
          <td class="cuenta">Subtotal Pasivo + Patrimonio</td>
          <td class="val">—</td>
          <td class="val">${fmtPeso(bt.totalPasivo0)}</td>
          <td class="val">—</td><td class="val">—</td>
        </tr>

        <tr class="bt-section"><td colspan="5">RESULTADO PÉRDIDA</td></tr>
        ${perdRowsHtml}
        <tr class="bt-subtotal">
          <td class="cuenta">Subtotal Pérdidas</td>
          <td class="val">—</td><td class="val">—</td>
          <td class="val">${fmtPeso(bt.totalPerd0)}</td>
          <td class="val">—</td>
        </tr>

        <tr class="bt-section"><td colspan="5">RESULTADO GANANCIA</td></tr>
        ${ganRowsHtml}
        <tr class="bt-subtotal">
          <td class="cuenta">Subtotal Ganancias</td>
          <td class="val">—</td><td class="val">—</td><td class="val">—</td>
          <td class="val">${fmtPeso(bt.totalGan)}</td>
        </tr>

        ${utilHtml}

        <tr class="bt-total">
          <td class="cuenta">SUMAS IGUALES</td>
          <td class="val">${fmtPeso(bt.totalActivo)}</td>
          <td class="val">${fmtPeso(bt.totalPasivo)}</td>
          <td class="val">${fmtPeso(bt.totalPerd)}</td>
          <td class="val">${fmtPeso(bt.totalGan)}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="bt-disclaimer">
    ⚠️ <strong>Estimación para revisión con tu contador.</strong>
    Los valores se calculan automáticamente desde los módulos ERP, Inventario e IVA de AraucoPro.
    Los campos marcados <em>(manual)</em> requieren datos que tu contador o administrador debe confirmar.
    Este balance <strong>no reemplaza la contabilidad formal</strong> ni los estados financieros auditados.
  </div>

</div>`;
  }

  // ── Helpers BT ─────────────────────────────────────────────────
  window.btTogglePanel = function(){
    const body  = document.getElementById('btPanelBody');
    const arrow = document.getElementById('btPanelArrow');
    const open  = body.style.display !== 'none';
    body.style.display  = open ? 'none' : '';
    arrow.textContent   = open ? '▸' : '▾';
  };

  window.btDescargarPDF = function(){
    if(typeof window.jsPDF === 'undefined'){
      alert('La librería PDF no está disponible en esta vista. Use la función de impresión del navegador (Ctrl+P / Cmd+P) y seleccione "Guardar como PDF".');
      return;
    }
    const bt = computeBT();
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });
    const F = v => v>0 ? '$'+Math.round(v).toLocaleString('es-CL') : '—';
    const pageW = doc.internal.pageSize.getWidth();
    const mX = 14;
    doc.setFontSize(14); doc.setFont(undefined,'bold');
    doc.text('Balance de Trabajo Estimado · Año 2026', mX, 14);
    doc.setFontSize(9); doc.setFont(undefined,'normal');
    doc.setTextColor(120);
    doc.text('Generado por AraucoPro · Estimación para revisión con contador', mX, 20);
    doc.text(new Date().toLocaleDateString('es-CL'), pageW-mX, 14, {align:'right'});
    doc.setTextColor(0);
    // Tabla
    const head = [['Cuenta','Inventario Activo','Inventario Pasivo','Resultado Pérdida','Resultado Ganancia']];
    const body = [];
    body.push([{content:'ACTIVO', colSpan:5, styles:{fillColor:[245,245,245],fontStyle:'bold',fontSize:8}}]);
    bt.actRows.forEach(r => body.push([r.n, F(r.v),'—','—','—']));
    body.push([{content:'Subtotal Activo', colSpan:1, styles:{fontStyle:'bold'}}, F(bt.totalActivo),'—','—','—']);
    body.push([{content:'PASIVO Y PATRIMONIO', colSpan:5, styles:{fillColor:[245,245,245],fontStyle:'bold',fontSize:8}}]);
    bt.pasRows.forEach(r => body.push([r.n,'—', F(r.v),'—','—']));
    body.push([{content:'Subtotal Pasivo', colSpan:1, styles:{fontStyle:'bold'}},'—', F(bt.totalPasivo0),'—','—']);
    body.push([{content:'RESULTADO PÉRDIDA', colSpan:5, styles:{fillColor:[245,245,245],fontStyle:'bold',fontSize:8}}]);
    bt.perdRows.forEach(r => body.push([r.n,'—','—', F(r.v),'—']));
    body.push([{content:'Subtotal Pérdidas', colSpan:1, styles:{fontStyle:'bold'}},'—','—', F(bt.totalPerd0),'—']);
    body.push([{content:'RESULTADO GANANCIA', colSpan:5, styles:{fillColor:[245,245,245],fontStyle:'bold',fontSize:8}}]);
    bt.ganRows.forEach(r => body.push([r.n,'—','—','—', F(r.v)]));
    const utilLabel = bt.utilidad>=0 ? 'Utilidad del Ejercicio' : 'Pérdida del Ejercicio';
    const uAbs = Math.abs(bt.utilidad);
    if(bt.utilidad>=0)
      body.push([{content:utilLabel,styles:{fontStyle:'italic'}},'—', F(uAbs), F(uAbs),'—']);
    else
      body.push([{content:utilLabel,styles:{fontStyle:'italic'}}, F(uAbs),'—','—', F(uAbs)]);
    body.push([{content:'SUMAS IGUALES',styles:{fillColor:[30,30,30],textColor:[255,255,255],fontStyle:'bold'}},
      F(bt.totalActivo), F(bt.totalPasivo), F(bt.totalPerd), F(bt.totalGan)]);
    doc.autoTable({
      head, body,
      startY: 26,
      margin:{left:mX,right:mX},
      styles:{fontSize:8,cellPadding:2.5},
      headStyles:{fillColor:[55,65,81],textColor:255,fontStyle:'bold'},
      columnStyles:{0:{cellWidth:80},1:{halign:'right'},2:{halign:'right'},3:{halign:'right'},4:{halign:'right'}}
    });
    doc.setFontSize(7); doc.setTextColor(150);
    doc.text('Estimación para revisión con tu contador. No reemplaza estados financieros auditados.', mX, doc.internal.pageSize.getHeight()-6);
    doc.save('Balance_Trabajo_Estimado_2026.pdf');
  };

  window.btGuardarTodo = function(){
    const read = id => parseInt((document.getElementById(id)||{}).value||'0').toString().replace(/\D/g,'') || 0;
    BT_DATA.capitalSocial            = parseInt((document.getElementById('bt-capitalSocial')||{value:'0'}).value.replace(/\./g,'').replace(/[^\d]/g,''))||0;
    BT_DATA.remananteIVAAnterior     = parseInt((document.getElementById('bt-remIVA')||{value:'0'}).value.replace(/\./g,'').replace(/[^\d]/g,''))||0;
    BT_DATA.utilidadesAcumuladas     = parseInt((document.getElementById('bt-utilAcum')||{value:'0'}).value.replace(/\./g,'').replace(/[^\d]/g,''))||0;
    BT_DATA.clientes                 = parseInt((document.getElementById('bt-clientes')||{value:'0'}).value.replace(/\./g,'').replace(/[^\d]/g,''))||0;
    BT_DATA.proveedores              = parseInt((document.getElementById('bt-proveedores')||{value:'0'}).value.replace(/\./g,'').replace(/[^\d]/g,''))||0;
    BT_DATA.honorariosExtra          = parseInt((document.getElementById('bt-honorarios')||{value:'0'}).value.replace(/\./g,'').replace(/[^\d]/g,''))||0;
    renderBalanceTrabajo();
  };

  window.btSaveNum = function(field, raw){
    const v = parseInt(raw.replace(/\D/g,'')) || 0;
    BT_DATA[field] = v;
    renderBalanceTrabajo();
  };

  window.btAddAF = function(){
    const nombre = prompt('Nombre del activo fijo:');
    if(!nombre) return;
    const val = parseInt((prompt('Valor original ($):')||'').replace(/\D/g,''));
    if(isNaN(val)||val<=0) return;
    const dep = parseInt(prompt('% Depreciación anual (ej: 20 para 20%, 33 para 3 años):')||'20');
    BT_DATA.activosFijos.push({nombre, valorOriginal:val, depAnual:dep||20});
    renderBalanceTrabajo();
  };

  window.btDelAF = function(i){
    BT_DATA.activosFijos.splice(i,1);
    renderBalanceTrabajo();
  };

  // --- Pre-Balance: vista unificada (balance sheet) ---
  function renderPreBalance(){
    const panel = document.getElementById('pbPanel');
    if(!panel) return;

    // ── ACTIVOS ──
    const invData        = computeInventarioValores();
    const totalInv       = invData.totalValorCosto;
    const extraCorr      = (PREBALANCE_DATA.activoCorrienteExtra||[]);
    const totalExtraC    = extraCorr.reduce((s,a)=>s+a.valor,0);
    const totalActCorr   = totalInv + totalExtraC;

    const fijos          = PREBALANCE_DATA.activos;
    const totalFijos     = fijos.reduce((s,a)=>s+a.valor,0);

    const intangibles    = PREBALANCE_DATA.intangibles||[];
    const totalIntang    = intangibles.reduce((s,a)=>s+a.valor,0);

    const totalActivos   = totalActCorr + totalFijos + totalIntang;

    // ── PASIVOS — solo deuda bancaria, split corriente / no corriente ──
    let totalPasCorr = 0, totalPasNoCo = 0;
    const creditRows = PREBALANCE_DATA.pasivos.map(p=>{
      const cc = calcSaldoCC(p);
      totalPasCorr  += cc.corriente;
      totalPasNoCo  += cc.noCorriente;
      return {p, cc};
    });
    // Manual: cuentas por pagar (proveedores, etc.) — siguen siendo corriente
    const extraPasC   = (PREBALANCE_DATA.pasivoCorrienteExtra||[]);
    const totalExtraPC = extraPasC.reduce((s,a)=>s+a.valor,0);
    totalPasCorr += totalExtraPC;
    const totalPasivos = totalPasCorr + totalPasNoCo;

    // ── PATRIMONIO ──
    const utilidades    = computeUtilidadNetaAnual();
    const reservas      = PREBALANCE_DATA.reservas||0;
    const capitalSocial = totalActivos - totalPasivos - utilidades - reservas;
    const totalPatrim   = utilidades + reservas + capitalSocial;
    const totalPasPat   = totalPasivos + totalPatrim;
    const balanceado    = Math.abs(totalActivos - totalPasPat) < 100;

    // ── Helpers de render ──
    const addBtn = (fn, label) => canEdit
      ? `<div class="pb-bs-add-row"><button class="pb-bs-add-btn" onclick="${fn}">+ ${label}</button></div>`
      : '';

    const subTot = (label, val) =>
      `<div class="pb-bs-subtotal"><span>${label}</span><span class="rval">${fmtPeso(val)}</span></div>`;

    const totalBar = (label, val, cls) =>
      `<div class="pb-bs-total ${cls}"><span class="tlabel">${label}</span><span class="tval">${fmtPeso(val)}</span></div>`;

    // ── Permisos según rol ──
    const canEdit = puedEditarPB();
    const canDel  = puedEliminarPB();
    const pencil  = (fn) => canEdit ? `<button class="pb-bs-add-btn" style="font-size:10px;margin-left:5px;color:#6B7280;" onclick="${fn}" title="Editar">✏️</button>` : '';
    const cross   = (fn) => canDel  ? `<span class="pb-bs-del" onclick="${fn}" title="Eliminar">✕</span>` : '';

    // ── Filas de activos extras e intangibles ──
    const filasExtraC  = extraCorr.map((a,i)=>`
      <div class="pb-bs-row">
        <span class="rname">${a.name} ${pencil(`pbEditActivoCorr(${i})`)} ${cross(`pbDelActivoCorr(${i})`)}</span>
        <span class="rval">${fmtPeso(a.valor)}</span>
      </div>`).join('');

    const filasIntang = intangibles.map((a,i)=>`
      <div class="pb-bs-row">
        <span class="rname">${a.name} ${pencil(`pbEditIntangible(${i})`)} ${cross(`pbDelIntangible(${i})`)}</span>
        <span class="rval">${a.valor>0?fmtPeso(a.valor):'<span style="color:#D1D5DB;">$0</span>'}</span>
      </div>`).join('');

    // ── Filas de créditos corriente / no corriente ──
    const filasPasCo = creditRows.length === 0
      ? `<div class="pb-bs-row"><span class="rname muted">Sin deudas corrientes</span><span class="rval">$0</span></div>`
      : creditRows.filter(r=>r.cc.corriente>0).map(({p,cc})=>`
          <div class="pb-bs-row">
            <span class="rname">${p.banco||'Crédito'} <span style="font-size:11px;color:#9CA3AF;">· cuotas ${cc.cuotaN+1}–${Math.min(cc.cuotaN+12,p.nCuotas)} de ${p.nCuotas}</span></span>
            <span class="rval neg">${fmtPeso(cc.corriente)}</span>
          </div>`).join('') + extraPasC.map((a,i)=>`
          <div class="pb-bs-row">
            <span class="rname">${a.name} ${pencil(`pbEditPasivoCorrExtra(${i})`)} ${cross(`pbDelPasivoCorrExtra(${i})`)}</span>
            <span class="rval neg">${fmtPeso(a.valor)}</span>
          </div>`).join('');

    const filasPasNoCo = totalPasNoCo === 0
      ? `<div class="pb-bs-row"><span class="rname muted">Sin deudas no corrientes</span><span class="rval">$0</span></div>`
      : creditRows.filter(r=>r.cc.noCorriente>0).map(({p,cc})=>`
          <div class="pb-bs-row">
            <span class="rname">${p.banco||'Crédito'} <span style="font-size:11px;color:#9CA3AF;">· cuotas ${cc.cuotaN+13}–${p.nCuotas} de ${p.nCuotas}</span></span>
            <span class="rval neg">${fmtPeso(cc.noCorriente)}</span>
          </div>`).join('');

    panel.innerHTML = `
    <div class="pb-bs-wrap">

      <div class="pb-bs-top" style="justify-content:flex-end;">
        <button class="pb-bs-dl-btn" id="pbDlBtn" onclick="pbDescargarPDF()" title="Descargar informe PDF">
          ⬇ Descargar PDF
        </button>
      </div>
      <div class="pb-bs-pill ${balanceado?'ok':'err'}" style="margin-bottom:16px;">
        ${balanceado ? '✓ Balance cuadrado' : '⚠ Descuadre: '+fmtPeso(Math.abs(totalActivos-totalPasPat))}
      </div>

      <div class="pb-bs-grid">

        <!-- ══════════ ACTIVOS ══════════ -->
        <div class="pb-bs-col">

          <div class="pb-bs-block">
            <div class="pb-bs-block-hd green"><span>Activo Corriente</span><span style="font-size:11px;font-weight:600;">${fmtPeso(totalActCorr)}</span></div>
            <div class="pb-bs-block-body">
              <div class="pb-bs-row">
                <span class="rname">Inventario (a costo) <span class="tag">${invData.totalUnidades} uds · Módulo Inventario</span></span>
                <span class="rval">${fmtPeso(totalInv)}</span>
              </div>
              ${filasExtraC}
              ${addBtn('pbAddActivoCorr()', 'Agregar activo corriente')}
            </div>
            ${subTot('Subtotal Activo Corriente', totalActCorr)}
          </div>

          <div class="pb-bs-block">
            <div class="pb-bs-block-hd green"><span>Activo No Corriente</span><span style="font-size:11px;font-weight:600;">${fmtPeso(totalFijos)}</span></div>
            <div class="pb-bs-block-body">
              ${fijos.map((a,i)=>`
                <div class="pb-bs-row">
                  <span class="rname">${a.name} <span style="font-size:11px;color:#9CA3AF;">${a.vida_util} meses</span> ${pencil(`pbEditActivoFijo(${i})`)}</span>
                  <span class="rval">${fmtPeso(a.valor)}</span>
                </div>`).join('')}
              ${addBtn('openModal(\'modalActivoFijo\')', 'Agregar activo fijo')}
            </div>
            ${subTot('Subtotal Activo No Corriente', totalFijos)}
          </div>

          <div class="pb-bs-block">
            <div class="pb-bs-block-hd green"><span>Intangibles</span><span style="font-size:11px;font-weight:600;">${fmtPeso(totalIntang)}</span></div>
            <div class="pb-bs-block-body">
              ${filasIntang}
              ${addBtn('pbAddIntangible()', 'Agregar intangible')}
            </div>
            ${subTot('Subtotal Intangibles', totalIntang)}
          </div>

          <div style="margin-top:auto;">${totalBar('TOTAL ACTIVOS', totalActivos, 'green')}</div>
        </div>

        <!-- ══════════ PASIVOS + PATRIMONIO ══════════ -->
        <div class="pb-bs-col">

          <!-- Pasivo Corriente: solo cuotas que vencen ≤12 meses + cuentas por pagar manuales -->
          <div class="pb-bs-block">
            <div class="pb-bs-block-hd red">
              <span>Pasivo Corriente <span style="font-size:10px;font-weight:600;opacity:.7;">· vence en ≤12 meses</span></span>
              <span style="font-size:11px;font-weight:600;">${fmtPeso(totalPasCorr)}</span>
            </div>
            <div class="pb-bs-block-body">
              ${filasPasCo || `<div class="pb-bs-row"><span class="rname muted">Sin deudas corrientes</span><span class="rval">$0</span></div>`}
              ${addBtn('pbAddPasivoCorrExtra()', 'Agregar cuenta por pagar')}
            </div>
            ${subTot('Subtotal Pasivo Corriente', totalPasCorr)}
          </div>

          <!-- Pasivo No Corriente: cuotas que vencen >12 meses -->
          <div class="pb-bs-block">
            <div class="pb-bs-block-hd red">
              <span>Pasivo No Corriente <span style="font-size:10px;font-weight:600;opacity:.7;">· vence en >12 meses</span></span>
              <span style="font-size:11px;font-weight:600;">${fmtPeso(totalPasNoCo)}</span>
            </div>
            <div class="pb-bs-block-body">
              ${filasPasNoCo}
              ${addBtn('openModal(\'modalCredito\')', 'Agregar crédito bancario')}
            </div>
            ${subTot('Subtotal Pasivo No Corriente', totalPasNoCo)}
          </div>

          ${totalBar('TOTAL PASIVOS', totalPasivos, 'red')}

          <!-- Patrimonio Neto -->
          <div class="pb-bs-block">
            <div class="pb-bs-block-hd yellow">
              <span>Patrimonio Neto</span>
              <span style="font-size:11px;font-weight:600;">${fmtPeso(totalPatrim)}</span>
            </div>
            <div class="pb-bs-block-body">
              <div class="pb-bs-row">
                <span class="rname">Utilidades retenidas <span style="font-size:11px;color:#9CA3AF;">· ERP 2026</span></span>
                <span class="rval ${utilidades<0?'neg':''}">${fmtPeso(utilidades)}</span>
              </div>
              <div class="pb-bs-row">
                <span class="rname">Reservas ${pencil('pbEditReservas()')}</span>
                <span class="rval">${fmtPeso(reservas)}</span>
              </div>
              <div class="pb-bs-row">
                <span class="rname">Capital Social <span style="font-size:11px;color:#9CA3AF;">· auto · Total Activos − Pasivos − Utilidades</span></span>
                <span class="rval auto">${fmtPeso(capitalSocial)}</span>
              </div>
            </div>
            ${subTot('Subtotal Patrimonio Neto', totalPatrim)}
          </div>

          ${totalBar('TOTAL PASIVOS + PATRIMONIO', totalPasPat, 'red')}

        </div>
      </div>
    </div>`;
  }

  // ── CRUD helpers inline para Pre-Balance ──
  window.pbAddActivoCorr = function(){
    const n = prompt('Nombre del activo corriente (ej: Caja chica, Deudores):');
    if(!n) return;
    const v = parseInt(prompt('Valor ($):').replace(/\D/g,''));
    if(isNaN(v)||v<0) return;
    PREBALANCE_DATA.activoCorrienteExtra.push({name:n, valor:v});
    renderPreBalance();
  };
  window.pbDelActivoCorr = function(i){
    PREBALANCE_DATA.activoCorrienteExtra.splice(i,1);
    renderPreBalance();
  };
  window.pbAddIntangible = function(){
    const n = prompt('Nombre del intangible (ej: Software, Patente):');
    if(!n) return;
    const v = parseInt(prompt('Valor ($):').replace(/\D/g,''));
    if(isNaN(v)||v<0) return;
    PREBALANCE_DATA.intangibles.push({name:n, valor:v});
    renderPreBalance();
  };
  window.pbDelIntangible = function(i){
    PREBALANCE_DATA.intangibles.splice(i,1);
    renderPreBalance();
  };
  window.pbAddPasivoCorrExtra = function(){
    const n = prompt('Nombre (ej: Cuentas por pagar proveedores):');
    if(!n) return;
    const v = parseInt(prompt('Monto ($):').replace(/\D/g,''));
    if(isNaN(v)||v<0) return;
    PREBALANCE_DATA.pasivoCorrienteExtra.push({name:n, valor:v});
    renderPreBalance();
  };
  window.pbDelPasivoCorrExtra = function(i){
    PREBALANCE_DATA.pasivoCorrienteExtra.splice(i,1);
    renderPreBalance();
  };
  window.pbEditReservas = function(){
    if(!puedEditarPB()) return;
    const v = parseInt((prompt('Reservas ($):', PREBALANCE_DATA.reservas||0)||'').replace(/\D/g,''));
    if(!isNaN(v)&&v>=0){ PREBALANCE_DATA.reservas=v; renderPreBalance(); }
  };
  window.pbEditIntangible = function(i){
    if(!puedEditarPB()) return;
    const a = PREBALANCE_DATA.intangibles[i];
    if(!a) return;
    const v = parseInt((prompt(`Valor de "${a.name}" ($):`, a.valor)||'').replace(/\D/g,''));
    if(!isNaN(v)&&v>=0){ a.valor=v; renderPreBalance(); }
  };
  window.pbEditActivoCorr = function(i){
    if(!puedEditarPB()) return;
    const a = PREBALANCE_DATA.activoCorrienteExtra[i];
    if(!a) return;
    const n = prompt('Nombre:', a.name)||a.name;
    const v = parseInt((prompt(`Valor de "${n}" ($):`, a.valor)||'').replace(/\D/g,''));
    if(!isNaN(v)&&v>=0){ a.name=n; a.valor=v; renderPreBalance(); }
  };
  window.pbEditActivoFijo = function(i){
    if(!puedEditarPB()) return;
    const a = PREBALANCE_DATA.activos[i];
    if(!a) return;
    const v = parseInt((prompt(`Valor de "${a.name}" ($):`, a.valor)||'').replace(/\D/g,''));
    if(!isNaN(v)&&v>=0){ a.valor=v; renderPreBalance(); }
  };
  window.pbEditPasivoCorrExtra = function(i){
    if(!puedEditarPB()) return;
    const a = PREBALANCE_DATA.pasivoCorrienteExtra[i];
    if(!a) return;
    const n = prompt('Nombre:', a.name)||a.name;
    const v = parseInt((prompt(`Monto de "${n}" ($):`, a.valor)||'').replace(/\D/g,''));
    if(!isNaN(v)&&v>=0){ a.name=n; a.valor=v; renderPreBalance(); }
  };

  // renderPBActivos eliminada — reemplazada por renderPreBalance()
  // renderPBPasivos y renderPBInformes eliminadas — reemplazadas por renderPreBalance()

  // ── Descarga PDF del Pre-Balance ─────────────────────────────────────────────
  window.pbDescargarPDF = async function(){
    const btn = document.getElementById('pbDlBtn');
    if(btn){ btn.textContent='⏳ Generando...'; btn.disabled=true; }
    try {
      if(!window.html2canvas){
        await new Promise((res,rej)=>{
          const s=document.createElement('script');
          s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
          s.onload=res; s.onerror=rej; document.head.appendChild(s);
        });
      }
      if(!window.jspdf){
        await new Promise((res,rej)=>{
          const s=document.createElement('script');
          s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
          s.onload=res; s.onerror=rej; document.head.appendChild(s);
        });
      }
      const panel  = document.getElementById('pbPanel');
      const canvas = await html2canvas(panel, {scale:2, backgroundColor:'#ffffff', useCORS:true, logging:false});
      const {jsPDF} = window.jspdf;
      const pdf    = new jsPDF({orientation:'portrait', unit:'mm', format:'a4'});
      const pageW  = pdf.internal.pageSize.getWidth();
      const pageH  = pdf.internal.pageSize.getHeight();
      const mX=10, mTop=28, mBot=12;
      const cW = pageW - mX*2;

      // Header violeta
      pdf.setFillColor(79, 70, 229);
      pdf.rect(0, 0, pageW, 22, 'F');
      pdf.setTextColor(255,255,255);
      pdf.setFontSize(13); pdf.setFont('helvetica','bold');
      pdf.text('AraucoPro', mX, 10);
      pdf.setFontSize(8); pdf.setFont('helvetica','normal');
      pdf.text('Sistema ERP / POS · DESI AVOCCO', mX, 16);
      pdf.text('Pre-Balance General · Año 2026', pageW - mX, 10, {align:'right'});
      pdf.text('Emitido: ' + new Date().toLocaleDateString('es-CL'), pageW - mX, 16, {align:'right'});

      // Paginar imagen
      const ratio    = cW / canvas.width;
      const slotH    = pageH - mTop - mBot;
      const srcSlotH = slotH / ratio;
      const nPages   = Math.ceil((canvas.height * ratio) / slotH);

      for(let pg=0; pg<nPages; pg++){
        if(pg>0) pdf.addPage();
        const srcY = pg * srcSlotH;
        const srcH = Math.min(canvas.height - srcY, srcSlotH);
        const slice = document.createElement('canvas');
        slice.width = canvas.width; slice.height = srcH;
        slice.getContext('2d').drawImage(canvas, 0, -srcY);
        pdf.addImage(slice.toDataURL('image/png'), 'PNG', mX, pg===0?mTop:8, cW, srcH*ratio);
        pdf.setTextColor(180,180,180); pdf.setFontSize(7);
        pdf.text('Generado por AraucoPro · araucopro.cl', pageW/2, pageH-4, {align:'center'});
      }

      pdf.save('PreBalance_DESI_AVOCCO_' + new Date().toISOString().slice(0,10) + '.pdf');
    } catch(e){
      alert('Error al generar PDF: ' + e.message);
    } finally {
      if(btn){ btn.textContent='⬇ Descargar PDF'; btn.disabled=false; }
    }
  };

  // --- Modal Crédito: recalc y guardar ---
  window.recalcCredito = function(){
    const capital  = parseFloat(document.getElementById('credCapital').value)  || 0;
    const cuota    = parseFloat(document.getElementById('credCuota').value)    || 0;
    const nCuotas  = parseInt(document.getElementById('credNCuotas').value)    || 0;
    const tasa     = parseFloat(document.getElementById('credTasa').value)     || 0;
    const tasaTipo = document.getElementById('credTasaTipo').value;
    const fecha    = document.getElementById('credFechaInicio').value;

    if(!capital || !cuota || !nCuotas || !tasa){
      document.getElementById('credResumen').style.display = 'none';
      return;
    }

    const tm    = calcTasaMensual(tasa, tasaTipo);
    const tabla = calcAmortizacion(capital, tm, cuota, nCuotas);
    const cuotaN = cuotaActualNum(fecha);
    const idx   = Math.min(cuotaN - 1, tabla.length - 1);
    const fila  = tabla[idx];

    const totalInteres = tabla.reduce((s,f)=>s+f.interes, 0);
    const capitalPagado = tabla.slice(0, idx).reduce((s,f)=>s+f.capital, 0);

    document.getElementById('credCuotaActual').textContent  = `${cuotaN} / ${nCuotas}`;
    document.getElementById('credSaldo').textContent        = fmtPeso(fila.saldo);
    document.getElementById('credCapitalPagado').textContent= fmtPeso(capitalPagado);
    document.getElementById('credInteresMes').textContent   = fmtPeso(fila.interes);
    document.getElementById('credCapitalMes').textContent   = fmtPeso(fila.capital);
    document.getElementById('credTotalInteres').textContent = fmtPeso(totalInteres);
    document.getElementById('credResumen').style.display    = 'block';

    // Tabla amortización (últimas 5 + actuales + primeras 5)
    const mostrar = [];
    if(tabla.length <= 12){
      tabla.forEach(f=>mostrar.push(f));
    } else {
      for(let i=0; i<Math.min(3, tabla.length); i++) mostrar.push({...tabla[i], grupo:'inicio'});
      mostrar.push(null); // separador
      for(let i=Math.max(3, idx-1); i<=Math.min(idx+1, tabla.length-1); i++) mostrar.push({...tabla[i], grupo:'actual'});
      if(idx + 2 < tabla.length - 2) mostrar.push(null);
      for(let i=Math.max(tabla.length-2, idx+2); i<tabla.length; i++) mostrar.push({...tabla[i], grupo:'fin'});
    }

    const filas = mostrar.map(f=>{
      if(!f) return `<tr><td colspan="5" style="text-align:center; color:#9CA3AF; padding:4px 0; font-size:11px;">···</td></tr>`;
      const esCurrent = f.n === cuotaN;
      return `<tr class="${esCurrent ? 'current-row' : ''}">
        <td>${f.n}</td>
        <td>${fmtPeso(f.cuota)}</td>
        <td>${fmtPeso(f.interes)}</td>
        <td>${fmtPeso(f.capital)}</td>
        <td>${fmtPeso(f.saldo)}</td>
      </tr>`;
    }).join('');

    document.getElementById('credTablaWrap').innerHTML = `
      <div class="cred-resumen-title" style="margin-top:16px;">Tabla de amortización</div>
      <div class="cred-tabla-wrap"><table class="cred-tabla">
        <thead><tr><th>N°</th><th>Cuota</th><th>Interés</th><th>Capital</th><th>Saldo</th></tr></thead>
        <tbody>${filas}</tbody>
      </table></div>`;
  };

  window.guardarCredito = function(){
    const banco    = document.getElementById('credBanco').value.trim();
    const cuenta   = document.getElementById('credCuenta').value.trim();
    const capital  = parseFloat(document.getElementById('credCapital').value)  || 0;
    const cuota    = parseFloat(document.getElementById('credCuota').value)    || 0;
    const nCuotas  = parseInt(document.getElementById('credNCuotas').value)    || 0;
    const tasa     = parseFloat(document.getElementById('credTasa').value)     || 0;
    const tasaTipo = document.getElementById('credTasaTipo').value;
    const fecha    = document.getElementById('credFechaInicio').value;

    if(!capital || !cuota || !nCuotas || !tasa){
      alert('Completa capital, cuota, N° de cuotas y tasa antes de guardar.');
      return;
    }

    PREBALANCE_DATA.pasivos.push({banco, cuenta, capital, cuota, nCuotas, tasa, tasaTipo, fechaInicio: fecha});
    closeModal('modalCredito');

    // Limpiar campos
    ['credBanco','credCuenta','credCapital','credCuota','credNCuotas','credTasa','credFechaInicio'].forEach(id=>{
      document.getElementById(id).value = '';
    });
    document.getElementById('credResumen').style.display = 'none';

    // Navegar a Pre-Balance y refrescar vista unificada
    const navPB = document.getElementById('navPrebalance');
    if(navPB) navPB.click();
    else renderPreBalance();
  };

  // ---- Selector de período en Estado de Resultados ----
  const PERIODO_LABELS = {
    mes_actual:'Julio 2026', q1:'Q1 2026 (Ene–Mar)', q2:'Q2 2026 (Abr–Jun)', q3:'Q3 2026 (Jul–Sep)', q4:'Q4 2026 (Oct–Dic)',
    ult3:'Últimos 3 meses', ult6:'Últimos 6 meses', ano_actual:'2026', ano_anterior:'2025', ult12:'Últimos 12 meses'
  };
  const PERIODO_MESES = {
    mes_actual:[6], q1:[0,1,2], q2:[3,4,5], q3:[6,7,8], q4:[9,10,11],
    ult3:[4,5,6], ult6:[1,2,3,4,5,6], ano_actual:[0,1,2,3,4,5,6,7,8,9,10,11],
    ano_anterior:[0,1,2,3,4,5,6,7,8,9,10,11], ult12:[0,1,2,3,4,5,6,7,8,9,10,11]
  };
  const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

  // ---- Modelo de datos: Ene-Jun inventado (ejercicio), Julio real (del Estado de Resultados original), Ago-Nov cuota de crédito ----
  const MES_VACIO = {
    ventas:0, costoMerc:0,
    comisionVentasPct:0, comisionBoletas:0, boletasEmitidas:0, fletes:0, viaticos:0, aduanero:0, marketing:0,
    arriendo:0, personalLuzInternet:0, diesel:0,
    ingresosFin:0, gastosFin:0, otrosIng:0, otrosGast:0,
    creditoFiscalNuevo:0
  };

  // Ventas brutas reales mes a mes, enero-diciembre 2026 (ejercicio fiscal Chile).
  // Mark-up retail ×4,0 sobre costo neto → precio bruto con IVA. Mark-up mayorista ×2,38.
  // Diciembre = $62M retail + $25M mayorista = $87M. Total año: $400.000.000 brutos.
  
  // ── COMISIONES AFP VIGENTES 2026 (Superintendencia de Pensiones, julio 2026) ──
  const AFP_COMISIONES = {
    uno:      0.0046,   // AFP Uno      → total AFP trabajador 10.46%
    modelo:   0.0058,   // AFP Modelo   → 10.58%
    planvital: 0.0116,  // AFP PlanVital → 11.16%
    habitat:  0.0127,   // AFP Hábitat  → 11.27%
    capital:  0.0144,   // AFP Capital  → 11.44%
    cuprum:   0.0144,   // AFP Cuprum   → 11.44%
    provida:  0.0145    // AFP ProVida  → 11.45%
  };

  // ── MOCK: REMUNERACIONES DEL MES ────────────────────────────────────────────
  const REMUNERACIONES_MOCK = [
    { id:'R001', mes:'2026-07', name:'Alejandro Contreras', role:'Gerente',
      tipoContrato:'remuneracion', sueldoBase:2500000,
      sueldoLiquido:1950000,
      previredTrabajador:425000,   // AFP 10% + Salud 7% = 17%
      previredEmpleador:61000,     // SIS 1.54% + Mutual 0.9% + SANNA 0.02%
      totalCostoEmpresa:2561000,
      estado:'pagado', fechaPago:'2026-07-05', previredVence:'2026-08-10' },
    { id:'R002', mes:'2026-07', name:'Rosa Flores', role:'Vendedor',
      tipoContrato:'remuneracion', sueldoBase:620000,
      sueldoLiquido:483600,
      previredTrabajador:105400,
      previredEmpleador:15159,
      totalCostoEmpresa:635159,
      estado:'pagado', fechaPago:'2026-07-05', previredVence:'2026-08-10' },
    { id:'R003', mes:'2026-07', name:'Carlos Fuentes', role:'Bodeguero',
      tipoContrato:'remuneracion', sueldoBase:580000,
      sueldoLiquido:452400,
      previredTrabajador:98600,
      previredEmpleador:14178,
      totalCostoEmpresa:594178,
      estado:'pendiente', fechaPago:null, previredVence:'2026-08-10' },
    { id:'R004', mes:'2026-07', name:'Pedro Espinoza', role:'Cajero',
      tipoContrato:'remuneracion', sueldoBase:530000,
      sueldoLiquido:413400,
      previredTrabajador:90100,
      previredEmpleador:12943,
      totalCostoEmpresa:542943,
      estado:'pendiente', fechaPago:null, previredVence:'2026-08-10' },
    { id:'R005', mes:'2026-07', name:'Valentina Rios', role:'Contadora',
      tipoContrato:'honorarios', sueldoBase:450000,
      sueldoLiquido:381375,        // bruto * (1-15.25%)
      previredTrabajador:68625,    // retencion 15.25%
      previredEmpleador:0,
      totalCostoEmpresa:450000,    // empresa paga bruto, descuenta retencion
      estado:'pendiente', fechaPago:null, previredVence:'2026-08-12' },
  ];

const VENTAS_MES = [6000000, 13000000, 21000000, 34000000, 24000000, 26000000,
                      34000000, 29000000, 41000000, 55000000, 30000000, 87000000];

  // "Prorrateado anual": corren los 12 meses por calendario (ejercicio Chile 2026).
  const RECURRENTES_ANUALES = {
    marketing: 200000,                     // $2.400.000/año — radio, modelos, Meta Ads, Google Ads
    arriendo: 300000,                      // $3.600.000/año ÷ 12 — Gasto de Administración
    personalLuzInternet: 3220000           // Remuneraciones 3 personas $36M + Luz $1.44M + Agua/Internet/Calef $1.2M = $38.64M ÷ 12
  };

  // Ejercicio fiscal 2026 — Compra mercadería en Chile (ropa y calzado): $100M neto + $19M IVA = $119M total.
  // Mark-up retail ×4,0 (costo neto × 4 = precio bruto con IVA). Mayorista (dic) ×2,38.
  // CMV total año: ventas_bruto/4 = $400M/4 = $100M exacto. Al 31-dic-2026 stock = $0.
  // Crédito bancario: $143.000.000 al 0,88%/mes, 6 cuotas jul-dic 2026. Cuota: $24.572.759/mes.
  const MESES_DATA = MESES.map((m,i)=>{
    const ventas = VENTAS_MES[i] || 0;
    return {
      ...MES_VACIO, ...RECURRENTES_ANUALES,
      ventas,
      costoMerc: ventas > 0 ? ventas/4 : 0,           // CMV = venta_bruta ÷ 4 (mark-up ×4,0). Total año = $100M.
      comisionVentasPct: ventas * 0.0149,              // comisión AraucoPro 1,49% sobre venta bruta
      comisionBoletas: ventas > 0 ? 1000*80 : 0,
      boletasEmitidas: ventas > 0 ? 1000 : 0,
      // IVA crédito: mes 1 = mercadería $19M + comisión AraucoPro; resto = solo comisión AraucoPro (1,49% bruto × 19%)
      creditoFiscalNuevo: (i===0 ? 19000000 : 0) + Math.round(ventas * 0.0149 * 0.19),
      // Gastos financieros: intereses préstamo bancario $143M al 0,88%/mes, 6 cuotas jul-dic 2026
      gastosFin: [0,0,0,0,0,0,1258400,1053234,846262,637469,426838,214354][i] || 0,
    };
  });

  const fmtTabla = n => '$' + (Math.round(n)||0).toLocaleString('es-CL');
  const fmtPL = n => '$' + (Math.round(n)||0).toLocaleString('es-CL') + '.-';
  const fmtPLNeg = n => '($' + (Math.round(n)||0).toLocaleString('es-CL') + '.-)';

  // ---- IVA con remanente: se calcula UNA vez, en orden cronológico, para los 12 meses ----
  // Cada mes: crédito disponible = remanente que traía + crédito nuevo del mes.
  // Si el débito del mes es mayor, se paga la diferencia y el remanente queda en 0.
  // Si el débito es menor, no se paga nada y el remanente sobrante se arrastra al mes siguiente.
  function computeIvaSeries(){
    let remanente = 0;
    const debitoPorMes=[], ivaPagarPorMes=[], creditoAplicadoPorMes=[], remanenteFinPorMes=[];
    for(let i=0;i<12;i++){
      const d = MESES_DATA[i];
      const debito = d.ventas - d.ventas/1.19;
      const disponible = remanente + d.creditoFiscalNuevo;
      const aPagar = Math.max(0, debito - disponible);
      const aplicado = Math.min(disponible, debito);
      remanente = Math.max(0, disponible - debito);
      debitoPorMes.push(debito);
      ivaPagarPorMes.push(aPagar);
      creditoAplicadoPorMes.push(aplicado);
      remanenteFinPorMes.push(remanente);
    }
    return {debitoPorMes, ivaPagarPorMes, creditoAplicadoPorMes, remanenteFinPorMes};
  }
  const IVA_SERIES = computeIvaSeries();

  // ── Datos históricos 2025 (ejercicio de comparación) ──────────────────────────
  // Año anterior: operación local sin importación China. Markup x3, misma estructura de gastos fijos.
  const VENTAS_MES_2025 = [3500000, 8000000, 7000000, 10000000, 9000000, 16000000,
                            22000000, 19000000, 26000000, 35000000, 19000000, 16000000];
  const MESES_DATA_2025 = MESES.map((m,i)=>{
    const ventas = VENTAS_MES_2025[i] || 0;
    return {
      ...MES_VACIO, ...RECURRENTES_ANUALES,
      ventas,
      costoMerc:           ventas > 0 ? ventas/3 : 0,
      comisionVentasPct:   ventas * 0.0149,
      comisionBoletas:     ventas > 0 ? 800*80 : 0,
      boletasEmitidas:     ventas > 0 ? 800 : 0,
      viaticos:            0,   // sin viaje China en 2025
      aduanero:            0,
      gastosFin:           0,   // sin préstamo en 2025
      creditoFiscalNuevo:  0,
    };
  });

  // ── Estado de Resultados Comparado ───────────────────────────────────────────
  const PERIODOS_ERC = [
    {key:'q1',  label:'Q1',       desc:'Ene–Mar', idx:[0,1,2]},
    {key:'q2',  label:'Q2',       desc:'Abr–Jun', idx:[3,4,5]},
    {key:'q3',  label:'Q3',       desc:'Jul–Sep', idx:[6,7,8]},
    {key:'q4',  label:'Q4',       desc:'Oct–Dic', idx:[9,10,11]},
    {key:'h1',  label:'1er Sem',  desc:'Ene–Jun', idx:[0,1,2,3,4,5]},
    {key:'h2',  label:'2do Sem',  desc:'Jul–Dic', idx:[6,7,8,9,10,11]},
    {key:'ano', label:'Año comp.', desc:'Ene–Dic', idx:[0,1,2,3,4,5,6,7,8,9,10,11]},
  ];
  let ERC_PERIODO = 'q1';

  function sumPeriodo(data, idx){
    return idx.reduce((acc,i)=>{
      const d = data[i];
      acc.ventas               += d.ventas||0;
      acc.costoMerc            += d.costoMerc||0;
      acc.comisionVentasPct    += d.comisionVentasPct||0;
      acc.comisionBoletas      += d.comisionBoletas||0;
      acc.fletes               += d.fletes||0;
      acc.viaticos             += d.viaticos||0;
      acc.marketing            += d.marketing||0;
      acc.arriendo             += d.arriendo||0;
      acc.personalLuzInternet  += d.personalLuzInternet||0;
      acc.diesel               += d.diesel||0;
      acc.aduanero             += d.aduanero||0;
      acc.gastosFin            += d.gastosFin||0;
      acc.otrosGast            += d.otrosGast||0;
      return acc;
    },{ventas:0,costoMerc:0,comisionVentasPct:0,comisionBoletas:0,fletes:0,viaticos:0,
       marketing:0,arriendo:0,personalLuzInternet:0,diesel:0,aduanero:0,gastosFin:0,otrosGast:0});
  }

  window.openERComparado = function(){
    document.getElementById('modalERC').style.display='flex';
    renderERComparado(ERC_PERIODO);
  };
  window.switchERCPeriodo = function(k){ ERC_PERIODO=k; renderERComparado(k); };

  function renderERComparado(key){
    const p   = PERIODOS_ERC.find(x=>x.key===key) || PERIODOS_ERC[0];
    const d25 = sumPeriodo(MESES_DATA_2025, p.idx);
    const d26 = sumPeriodo(MESES_DATA,      p.idx);
    const fp  = n => '$'+Math.round(n).toLocaleString('es-CL');
    const vH  = (a,b) => {
      if(a===0) return '<span style="color:#9CA3AF">—</span>';
      const pct = (b-a)/Math.abs(a)*100;
      const cls = pct>=0?'erc-var-pos':'erc-var-neg';
      return `<span class="${cls}">${pct>=0?'+':''}${pct.toFixed(1)}%</span>`;
    };

    const ub25   = d25.ventas - d25.costoMerc;
    const ub26   = d26.ventas - d26.costoMerc;
    const gop25  = d25.comisionVentasPct+d25.comisionBoletas+d25.fletes+d25.viaticos+d25.marketing+d25.arriendo+d25.personalLuzInternet+d25.diesel+d25.aduanero+d25.otrosGast;
    const gop26  = d26.comisionVentasPct+d26.comisionBoletas+d26.fletes+d26.viaticos+d26.marketing+d26.arriendo+d26.personalLuzInternet+d26.diesel+d26.aduanero+d26.otrosGast;
    const ebit25 = ub25 - gop25;
    const ebit26 = ub26 - gop26;
    const ebt25  = ebit25 - d25.gastosFin;
    const ebt26  = ebit26 - d26.gastosFin;
    const ir25   = Math.round(Math.max(0,ebt25)*0.25);
    const ir26   = Math.round(Math.max(0,ebt26)*0.25);
    const un25   = ebt25 - ir25;
    const un26   = ebt26 - ir26;

    const tabs = PERIODOS_ERC.map(x=>`<button class="erc-tab${x.key===key?' active':''}" onclick="switchERCPeriodo('${x.key}')">${x.label} <small style="font-weight:400">${x.desc}</small></button>`).join('');

    const row = (lbl,a,b,ind=false)=>`<tr>
      <td style="${ind?'padding-left:24px;color:#6B7280;':''}">${lbl}</td>
      <td>${fp(a)}</td><td>${fp(b)}</td><td>${vH(a,b)}</td></tr>`;
    const sec  = lbl=>`<tr class="erc-sec"><td colspan="4">${lbl}</td></tr>`;
    const sub  = (lbl,a,b)=>`<tr class="erc-sub"><td>${lbl}</td><td>${fp(a)}</td><td>${fp(b)}</td><td>${vH(a,b)}</td></tr>`;
    const tot  = (lbl,a,b)=>`<tr class="erc-total"><td>${lbl}</td><td>${fp(a)}</td><td>${fp(b)}</td><td>${vH(a,b)}</td></tr>`;

    document.getElementById('ercContent').innerHTML = `
      <div class="erc-period-tabs">${tabs}</div>
      <p style="font-size:11.5px;color:var(--muted);margin-bottom:16px;">
        Comparativa ${p.desc} 2025 vs ${p.desc} 2026 · DESI AVOCCO
      </p>
      <table class="erc-table">
        <thead><tr>
          <th style="min-width:220px;">Concepto</th>
          <th>${p.label} 2025</th>
          <th>${p.label} 2026</th>
          <th>Variación</th>
        </tr></thead>
        <tbody>
          ${sec('INGRESOS')}
          ${row('Ventas Brutas', d25.ventas, d26.ventas)}
          ${sub('VENTAS BRUTAS', d25.ventas, d26.ventas)}
          ${sec('COSTO DE MERCANCÍA')}
          ${row('Costo de Ventas (CMV)', d25.costoMerc, d26.costoMerc)}
          ${sub('UTILIDAD BRUTA', ub25, ub26)}
          ${sec('GASTOS OPERACIONALES')}
          ${row('Comisión sistema POS y software Haulmer-AraucoPro 1.49%', d25.comisionVentasPct, d26.comisionVentasPct, true)}
          ${row('Comisión Boletas', d25.comisionBoletas, d26.comisionBoletas, true)}
          ${row('Fletes', d25.fletes, d26.fletes, true)}
          ${row('Viáticos y Viajes', d25.viaticos, d26.viaticos, true)}
          ${row('Marketing', d25.marketing, d26.marketing, true)}
          ${row('Arriendo', d25.arriendo, d26.arriendo, true)}
          ${row('Personal + Servicios', d25.personalLuzInternet, d26.personalLuzInternet, true)}
          ${row('Diésel', d25.diesel, d26.diesel, true)}
          ${row('Agencia Aduanera', d25.aduanero, d26.aduanero, true)}
          ${row('Otros gastos', d25.otrosGast, d26.otrosGast, true)}
          ${sub('RESULTADO OPERACIONAL (EBIT)', ebit25, ebit26)}
          ${sec('NO OPERACIONAL')}
          ${row('Gastos Financieros (intereses)', d25.gastosFin, d26.gastosFin, true)}
          ${sub('RESULTADO ANTES IMPUESTO (EBT)', ebt25, ebt26)}
          ${sec('IMPUESTOS')}
          ${row('Impuesto 1ª Cat. — 25% Pro Pyme', ir25, ir26, true)}
          ${tot('UTILIDAD NETA DEL PERÍODO', un25, un26)}
        </tbody>
      </table>`;
  }

  // Amortización francesa: $142.090.000 al 0,88% mensual, 6 cuotas Jul-Dic 2026
  // Cuota fija = 142090000 * 0.0088 / (1 - (1.0088)^-6) = $24.416.387/mes
  // PMT = $143M al 0,88%/mes, 6 cuotas jul-dic. Capital total: $143M. Intereses totales: ~$4.436.557.
  const CUOTA_BANCARIA_MES = [0,0,0,0,0,0,24572759,24572759,24572759,24572759,24572759,24572759];

  function buildDetalleMensual(){
    const tbody = document.getElementById('detalleMensualBody');
    tbody.innerHTML = MESES.map((m,i)=>{
      const d = MESES_DATA[i];
      const futuro = esFuturoRespectoHoy(i);
      // los gastos fijos de meses futuros no se han erogado todavía: no se contabilizan en ninguna fila
      const gastos = futuro ? 0 : d.comisionVentasPct + d.comisionBoletas + d.fletes + d.viaticos + d.marketing
                   + d.arriendo + d.personalLuzInternet + d.diesel + d.aduanero + d.gastosFin + d.otrosGast;
      const cuotaBancaria = futuro ? 0 : CUOTA_BANCARIA_MES[i];
      const ppm = futuro ? 0 : d.ventas*0.03;
      const impuestos = futuro ? 0 : ppm + IVA_SERIES.ivaPagarPorMes[i];
      const utilidadAntesRenta = futuro ? 0 : (d.ventas - d.costoMerc) - gastos + d.ingresosFin + d.otrosIng - impuestos;
      // Base IR mensual = EBT puro (pre-IVA, pre-PPM)
      const gastosOpMes = gastos - d.gastosFin - d.otrosGast;
      const ebtMes = futuro ? 0 : (d.ventas - d.costoMerc) - gastosOpMes - d.gastosFin + d.ingresosFin + d.otrosIng - d.otrosGast;
      const irBrutoMes = futuro ? 0 : Math.round(Math.max(0, ebtMes) * 0.25);
      // Renta neta = IR bruto - PPM pagado este mes (cuadra con P&L "IR a pagar = IR - PPM")
      const rentaMes = futuro ? 0 : Math.max(0, irBrutoMes - ppm);
      const utilidad = utilidadAntesRenta - rentaMes;
      const hasData = d.ventas>0;
      const cuotaTxt = cuotaBancaria > 0
        ? '<span style="color:#DC2626; font-weight:600;">'+fmtTabla(cuotaBancaria)+'</span>'
        : '<span style="color:#C7C7D1;">—</span>';
      // Imp. Renta: solo se muestra en el total anual, no mes a mes (es obligación de abril año siguiente)
      const R = 'text-align:right;';
      return '<tr data-month="'+i+'" class="'+(hasData?'has-data':'')+'">'+
        '<td style="padding-left:24px;">'+m+'</td>'+
        '<td style="'+R+'">'+fmtTabla(d.ventas)+'</td>'+
        '<td style="'+R+'">'+fmtTabla(d.costoMerc)+'</td>'+
        '<td style="'+R+' cursor:help;" onmousemove="showDetalleTooltip(event,'+i+',\'gastos\')" onmouseleave="hideDetalleTooltip()">'+fmtTabla(gastos)+'</td>'+
        '<td style="'+R+'">'+cuotaTxt+'</td>'+
        '<td style="'+R+' cursor:help;" onmousemove="showDetalleTooltip(event,'+i+',\'impuestos\')" onmouseleave="hideDetalleTooltip()">'+fmtTabla(impuestos)+'</td>'+
        '<td style="'+R+'"><span style="color:#C7C7D1;">—</span></td>'+
        '<td style="'+R+' padding-right:24px; font-weight:700;">'+fmtTabla(utilidadAntesRenta)+'</td>'+
      '</tr>';
    }).join('');
  }

  function gastosYPerdidasItems(i){
    if(esFuturoRespectoHoy(i)) return []; // no erogado todavía — no se contabiliza en el detalle
    const d = MESES_DATA[i];
    return [
      {label:'Comisión sistema POS de pago y software de gestión Haulmer-AraucoPro', val:d.comisionVentasPct},
      {label:'Comisión documentos emitidos', val:d.comisionBoletas},
      {label:'Fletes', val:d.fletes},
      {label:'Viáticos', val:d.viaticos},
      {label:'Marketing', val:d.marketing},
      {label:'Arriendo', val:d.arriendo},
      {label:'Personal, agua, luz, internet y teléfono', val:d.personalLuzInternet},
      {label:'Diesel', val:d.diesel},
      {label:'Gastos aduaneros', val:d.aduanero},
      {label:'Cuota crédito banco', val:d.gastosFin},
      {label:'Otros gastos / pérdidas', val:d.otrosGast}
    ].filter(it=>it.val>0);
  }
  function impuestosYPpmItems(i){
    if(esFuturoRespectoHoy(i)) return []; // no erogado todavía — no se contabiliza en el detalle
    const d = MESES_DATA[i];
    return [
      {label:'PPM (3% sobre ventas brutas)', val:d.ventas*0.03},
      {label:'IVA a pagar', val:IVA_SERIES.ivaPagarPorMes[i]}
    ].filter(it=>it.val>0);
  }

  window.showDetalleTooltip = function(ev, idx, tipo){
    const tooltip = document.getElementById('detalleTooltip');
    const items = tipo==='gastos' ? gastosYPerdidasItems(idx) : impuestosYPpmItems(idx);
    const total = items.reduce((s,it)=>s+it.val, 0);
    const tituloTipo = tipo==='gastos' ? 'Gastos y Pérdidas' : 'Impuestos y PPM';
    let filas;
    if(items.length===0){
      filas = '<span style="color:#9CA3AF;">Sin '+ (tipo==='gastos'?'gastos registrados':'impuestos aplicables') +' este mes.</span>';
    } else {
      filas = items.map(it=>{
        const pct = total>0 ? (it.val/total*100) : 0;
        return it.label+': <b>'+fmtTabla(it.val)+'</b> ('+pct.toFixed(1)+'%)';
      }).join('<br>');
    }
    let html;
    if(tipo==='impuestos'){
      const ppmVal  = MESES_DATA[idx].ventas * 0.03;
      const ivaVal  = IVA_SERIES.ivaPagarPorMes[idx];
      const tot     = ppmVal + ivaVal;
      const ppmPct  = tot>0 ? (ppmVal/tot*100).toFixed(1) : '0.0';
      const ivaPct  = tot>0 ? (ivaVal/tot*100).toFixed(1) : '0.0';
      html = '<b>'+MESES[idx]+' — Pagos al SII</b><br>'
           + 'Total: <b>'+fmtTabla(tot)+'</b>'
           + '<hr style="border:none;border-top:1px solid #3D3C50;margin:7px 0;">'
           + '<span style="color:#9CA3AF;font-size:10.5px;text-transform:uppercase;letter-spacing:.5px;">IVA (consumo)</span><br>'
           + 'IVA A PAGAR (Débito&nbsp;−&nbsp;Crédito)&nbsp;&nbsp;<b>'+fmtTabla(ivaVal)+'</b>'
           + '&nbsp;<span style="color:#9CA3AF;">('+ivaPct+'%)</span>'
           + '<hr style="border:none;border-top:1px solid #3D3C50;margin:7px 0;">'
           + '<span style="color:#9CA3AF;font-size:10.5px;text-transform:uppercase;letter-spacing:.5px;">PPM (renta)</span><br>'
           + 'Pago Provisional (3%&nbsp;×&nbsp;ventas)&nbsp;&nbsp;<b>'+fmtTabla(ppmVal)+'</b>'
           + '&nbsp;<span style="color:#9CA3AF;">('+ppmPct+'%)</span>';
    } else {
      html = '<b>'+MESES[idx]+' — '+tituloTipo+'</b><br>Total: <b>'+fmtTabla(total)+'</b><br><br>'+filas;
    }
    tooltip.innerHTML = html;
    let left = ev.clientX + 16;
    if(left + 260 > window.innerWidth) left = ev.clientX - 276;
    tooltip.style.left = left+'px';
    tooltip.style.top = Math.max(8, ev.clientY - 100)+'px';
    tooltip.style.display = 'block';
  };
  window.hideDetalleTooltip = function(){
    document.getElementById('detalleTooltip').style.display = 'none';
  };

  // Arma una lista de glosas (solo las que tienen monto > 0 en el período) para un panel desplegable
  function renderGlosas(containerId, items){
    const el = document.getElementById(containerId);
    const visibles = items.filter(it=>it.monto>0);
    if(visibles.length===0){
      el.innerHTML = '<div class="field-hint" style="padding:6px 0;">Sin gastos registrados en este período.</div>';
      return;
    }
    el.innerHTML = visibles.map(it=>
      '<div class="pl-glosa">'+
        '<div><div class="glabel">'+it.label+' <span class="pl-badge '+(it.locked?'locked':'manual')+'" style="font-size:9px;">'+(it.locked?'🔒 AraucoPro':'📝 Egresos')+'</span></div>'+
        '<div class="gsub">'+it.sub+'</div></div>'+
        '<div class="gamt">'+fmtPL(it.monto)+'</div>'+
      '</div>'
    ).join('');
  }

  function updateResultados(periodKey){
    const incluidos = PERIODO_MESES[periodKey] || PERIODO_MESES.mes_actual;

    // ---- agregación cruda de los campos de origen ----
    // Los gastos fijos de meses futuros (respecto a hoy) no se contabilizan aún — solo se visualizan en la tabla.
    const S = {...MES_VACIO};
    incluidos.forEach(idx=>{
      if(esFuturoRespectoHoy(idx)) return;
      const d = MESES_DATA[idx];
      Object.keys(S).forEach(k=> S[k]+=d[k]);
    });
    // ---- IVA: se usa la serie ya calculada con remanente, no se recalcula desde los totales agregados ----
    let ivaPagarTotal=0, debitoTotal=0, remanenteFin=0;
    incluidos.forEach(idx=>{
      if(esFuturoRespectoHoy(idx)) return;
      ivaPagarTotal += IVA_SERIES.ivaPagarPorMes[idx];
      debitoTotal += IVA_SERIES.debitoPorMes[idx];
    });
    const mesesContables = incluidos.filter(idx=>!esFuturoRespectoHoy(idx));
    remanenteFin = mesesContables.length ? IVA_SERIES.remanenteFinPorMes[Math.max(...mesesContables)] : 0;
    const creditoAplicadoTotal = debitoTotal - ivaPagarTotal;

    // ---- tabla mensual: la fila SIEMPRE muestra sus valores reales (sirve para flujo de caja);
    //      el footer "Total período" NO suma los meses futuros, para no contabilizarlos antes de tiempo ----
    let sV=0,sC=0,sG=0,sP=0,sI=0,sR=0,sU=0;
    document.querySelectorAll('#detalleMensualBody tr').forEach(tr=>{
      const idx = parseInt(tr.dataset.month);
      const visible = incluidos.includes(idx);
      tr.style.display = visible ? '' : 'none';
      if(visible && !esFuturoRespectoHoy(idx)){
        const d = MESES_DATA[idx];
        const gastos = d.comisionVentasPct + d.comisionBoletas + d.fletes + d.viaticos + d.marketing
                     + d.arriendo + d.personalLuzInternet + d.diesel + d.aduanero + d.gastosFin + d.otrosGast;
        const ppmM = d.ventas*0.03;
        const impuestosM = ppmM + IVA_SERIES.ivaPagarPorMes[idx];
        const utilidadAntesR = (d.ventas - d.costoMerc) - gastos + d.ingresosFin + d.otrosIng - impuestosM;
        const gastosOpM = gastos - d.gastosFin - d.otrosGast;
        const ebtM = (d.ventas - d.costoMerc) - gastosOpM - d.gastosFin + d.ingresosFin + d.otrosIng - d.otrosGast;
        const irBrutoM = Math.round(Math.max(0, ebtM) * 0.25);
        const rentaM = Math.max(0, irBrutoM - ppmM);
        // sU acumula utilidad pre-renta; el total deduce sR de una sola vez (renta es obligación anual)
        sV+=d.ventas; sC+=d.costoMerc; sG+=gastos; sP+=CUOTA_BANCARIA_MES[idx]; sI+=impuestosM; sR+=rentaM; sU+=utilidadAntesR;
      }
    });
    document.getElementById('totVentas').textContent = fmtTabla(sV);
    document.getElementById('totCostos').textContent = fmtTabla(sC);
    document.getElementById('totGastos').textContent = fmtTabla(sG);
    document.getElementById('totPrestamos').innerHTML = sP > 0
      ? '<span style="color:#DC2626; font-weight:700;">'+fmtTabla(sP)+'</span>'
      : '<span style="color:#C7C7D1;">—</span>';
    document.getElementById('totImpuestos').textContent = fmtTabla(sI);
    document.getElementById('totRenta').innerHTML = sR > 0
      ? '<span style="color:#DC2626; font-weight:700;">'+fmtTabla(sR)+'</span>'
      : '<span style="color:#C7C7D1;">—</span>';
    document.getElementById('totUtilidad').textContent = fmtTabla(sU - sR); // utilidad neta = pre-renta − IR anual
    document.getElementById('detalleMesesLabel').textContent = incluidos.length + (incluidos.length===1 ? ' mes' : ' meses');

    // ---- cascada del Estado de Resultados ----
    const gastosVenta = S.comisionVentasPct + S.comisionBoletas + S.fletes + S.viaticos + S.marketing;
    const gastosAdmin = S.arriendo + S.personalLuzInternet + S.diesel + S.aduanero;
    const utilidadBruta = S.ventas - S.costoMerc;
    const utilidadOperativa = utilidadBruta - gastosVenta - gastosAdmin;
    const utilidadAntesImp = utilidadOperativa + S.ingresosFin - S.gastosFin + S.otrosIng - S.otrosGast;
    const ventasNetasCalc = S.ventas/1.19;
    const ppm = S.ventas * 0.03;
    // IR = 25% sobre Utilidad antes de Impuestos (EBT anual). La columna mensual
    // de la tabla es una provisión aproximada (base distinta: post-PPM y post-IVA).
    const impuestoRenta = Math.round(Math.max(0, utilidadAntesImp) * 0.25);
    const rentaAPagar   = Math.max(0, impuestoRenta - ppm);
    const utilidadNeta  = utilidadAntesImp - ivaPagarTotal - impuestoRenta;

    document.getElementById('plVentasNetas').textContent = fmtPL(S.ventas);
    document.getElementById('plCostoMerc').textContent = S.costoMerc>0 ? fmtPLNeg(S.costoMerc) : '$0';
    document.getElementById('plUtilidadBruta').textContent = fmtPL(utilidadBruta);

    renderGlosas('gastosVentaGlosas', [
      {label:'Comisión sistema POS de pago y software de gestión Haulmer-AraucoPro', sub:'1,49% neto sobre venta total bruta (IVA incluido)', monto:S.comisionVentasPct, locked:true},
      {label:'Comisión documentos emitidos (boletas y facturas)', sub:'$80.- neto × '+S.boletasEmitidas+' documentos emitidos en el período', monto:S.comisionBoletas, locked:true},
      {label:'Fletes', sub:'Prorrateo anual · $0.-/12 meses', monto:S.fletes, locked:false},
      {label:'Viáticos', sub:'Prorrateo anual · $10.000.000.-/12 meses → $833.333.-/mes', monto:S.viaticos, locked:false},
      {label:'Marketing', sub:'Prorrateo anual · $2.400.000.-/12 meses', monto:S.marketing, locked:false}
    ]);
    document.getElementById('glosaComisionTotal').textContent = gastosVenta>0 ? fmtPLNeg(gastosVenta) : '$0';

    renderGlosas('gastosAdminGlosas', [
      {label:'Arriendo', sub:'Prorrateo anual · $3.600.000.-/12 meses', monto:S.arriendo, locked:false},
      {label:'Personal, agua, luz, internet y teléfono', sub:'Prorrateo anual · Rem. $36M + Luz $1,44M + Agua/Internet/Calef. $1,2M = $38.640.000.-/12 meses', monto:S.personalLuzInternet, locked:false},
      {label:'Gastos aduaneros (exento)', sub:'Prorrateo anual · $3.000.000.-/12 meses → $250.000.-/mes', monto:S.aduanero, locked:false},
      {label:'Diesel', sub:'Combustible — gasto puntual', monto:S.diesel, locked:false}
    ]);
    document.getElementById('plGastosAdmin').textContent = gastosAdmin>0 ? fmtPLNeg(gastosAdmin) : '$0';
    document.getElementById('plUtilidadOperativa').textContent = fmtPL(utilidadOperativa);

    document.getElementById('plIngresosFin').textContent = fmtTabla(S.ingresosFin);
    const gastosFinTxt = S.gastosFin>0 ? fmtPL(S.gastosFin) : '$0.-';
    document.getElementById('glosaCuotaBanco').textContent = gastosFinTxt;
    document.getElementById('glosaCuotaBanco2').textContent = gastosFinTxt;
    // Intereses reales por cuota: Jul=1.250.392 (C1), Ago=1.046.531 (C2), Sep=840.877 (C3), Oct=633.412 (C4), Nov=424.122 (C5), Dic=212.990 (C6)
    const CUOTA_NUM = [0,0,0,0,0,0,1,2,3,4,5,6];
    if (S.gastosFin > 0) {
      const mesesConInteres = incluidos.filter(idx => (CUOTA_NUM[idx]||0) > 0);
      if (incluidos.length === 1 && mesesConInteres.length === 1) {
        const nCuota = CUOTA_NUM[mesesConInteres[0]];
        document.getElementById('glosaCuotaBancoSub').textContent =
          'Préstamo $142.090.000 · 0,88% mensual · Cuota ' + nCuota + '/6 (jul–dic 2026)';
        document.getElementById('glosaCuotaBancoNota').textContent =
          'Intereses del período activo — capital ($142.090.000) registrado en Pre-Balance como pasivo.';
      } else {
        const nFirst = CUOTA_NUM[Math.min(...mesesConInteres)] || 1;
        const nLast  = CUOTA_NUM[Math.max(...mesesConInteres)] || 6;
        document.getElementById('glosaCuotaBancoSub').textContent =
          'Préstamo $142.090.000 · 0,88% mensual · Cuotas ' + nFirst + '–' + nLast + '/6 (jul–dic 2026)';
        document.getElementById('glosaCuotaBancoNota').textContent =
          'Total intereses acumulados jul–dic 2026: $4.408.324. Capital ($142.090.000) en Pre-Balance → Pasivos.';
      }
    } else {
      document.getElementById('glosaCuotaBancoSub').textContent =
        'Préstamo $142.090.000 · 0,88% mensual · 6 cuotas jul–dic 2026';
      document.getElementById('glosaCuotaBancoNota').textContent =
        'Sin intereses en este período — la cuota rige julio a diciembre 2026.';
    }

    document.getElementById('plOtrosIng').textContent = fmtTabla(S.otrosIng);
    document.getElementById('plOtrosGast').textContent = S.otrosGast>0 ? fmtPLNeg(S.otrosGast) : '$0';
    document.getElementById('plUtilidadAntesImp').textContent = fmtPL(utilidadAntesImp);

    // ── IVA ──
    document.getElementById('plDebitoFiscal').textContent = debitoTotal>0 ? fmtPLNeg(debitoTotal) : '$0';
    document.getElementById('plDebitoFiscalNota').textContent = 'Ventas brutas ' + fmtTabla(S.ventas) + ' ÷ 1,19 = Ventas netas ' + fmtTabla(ventasNetasCalc) + ' → IVA Débito = ' + fmtTabla(S.ventas) + ' − ' + fmtTabla(ventasNetasCalc) + ' = ' + fmtTabla(debitoTotal) + '.-';
    document.getElementById('plCreditoFiscal').textContent = fmtPL(creditoAplicadoTotal);
    document.getElementById('plRemanenteNota').textContent = 'Remanente a favor disponible al cierre del período: ' + fmtPL(remanenteFin);
    document.getElementById('plIvaPagar').textContent = ivaPagarTotal>0 ? fmtPLNeg(ivaPagarTotal) : fmtPL(ivaPagarTotal);

    // ── Impuesto a la Renta ──
    document.getElementById('plRenta').textContent = impuestoRenta>0 ? fmtPLNeg(impuestoRenta) : '$0';
    document.getElementById('plRentaSub').textContent = '— Base ' + fmtTabla(Math.max(0, utilidadAntesImp)) + ' × 25%';
    document.getElementById('plPpm').textContent = ppm>0 ? fmtPL(ppm) : '$0';
    document.getElementById('plPpmSub').textContent = '— 3% × ' + fmtTabla(S.ventas) + ' (pagado mensualmente al SII)';
    const rentaNeta = impuestoRenta - ppm;
    document.getElementById('plRentaAPagar').textContent = rentaNeta>0 ? fmtPLNeg(rentaNeta) : (rentaNeta<0 ? fmtPL(Math.abs(rentaNeta)) + ' devolución' : '$0');
    document.getElementById('plRentaAPagarSub').textContent = rentaNeta<0 ? '(PPM > IR — SII devuelve la diferencia en F22)' : '(IR − PPM aportado)';

    document.getElementById('plUtilidadNeta').textContent = fmtPL(utilidadNeta);

    // ---- tarjetas resumen: Ventas / CMV / Gastos+Imp / Utilidad / ROS / ROI ----
    const gastosTotales = utilidadBruta - utilidadNeta;
    const impuestosTarjeta = ivaPagarTotal + impuestoRenta;
    const gastosOperTarjeta = Math.max(0, gastosTotales - impuestosTarjeta);
    document.getElementById('cardVentasBrutas').textContent = fmtTabla(S.ventas);
    document.getElementById('cardCostoMerc').textContent = fmtTabla(S.costoMerc);
    document.getElementById('cardGastos').textContent = fmtTabla(gastosTotales);
    document.getElementById('cardGastosHint').textContent =
      'Gastos ' + fmtTabla(gastosOperTarjeta) + ' · Imp. ' + fmtTabla(impuestosTarjeta);
    document.getElementById('cardUtilidad').textContent = fmtTabla(utilidadNeta);
    document.getElementById('cardMargen').textContent = (S.ventas>0 ? (utilidadNeta*100/S.ventas).toFixed(1) : '0.0') + '%';
    // (cardROI eliminado del UI)

    // ---- gráfico de evolución mensual: ventana fija de 16 meses, coloreada según el período elegido ----
    const impuestosTotal = ivaPagarTotal + impuestoRenta;
    const gastosSinImpuestos = Math.max(0, gastosTotales - impuestosTotal);
    updateMonthlyChart(periodKey);
    updateCompLegend(S.costoMerc, gastosSinImpuestos, impuestosTotal, utilidadNeta, S.ventas);
  }

  const COMP_SEGMENTS = [
    {key:'costo', label:'Costo Mercadería', color:'#2563EB', gray:'#D1D5DB'},
    {key:'gastos', label:'Gastos', color:'#4A6F8A', gray:'#9CA3AF'},
    {key:'impuestos', label:'Impuestos (PPM + IVA)', color:'#DC2626', gray:'#6B7280'},
    {key:'utilidad', label:'Utilidad', color:'#15803D', gray:'#4B5563'}
  ];
  const MESES_CORTO = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

  // "Hoy" de referencia para este mockup — en producción esto sería simplemente `new Date()`.
  const HOY_MOCKUP = new Date(2026, 6, 13); // 13 de julio de 2026
  const HOY_ANIO = HOY_MOCKUP.getFullYear();
  const HOY_MES = HOY_MOCKUP.getMonth(); // 0-indexado, 6 = julio

  // Regla de negocio: un gasto fijo (prorrateado anual) de un mes posterior al mes en curso
  // se VISUALIZA (tabla Detalle mensual) pero NO se contabiliza todavía en el Estado de Resultados.
  // MESES_DATA es siempre año 2026 en este mockup, por eso alcanza con comparar el índice de mes.
  // Ejercicio fiscal 2026 completo — se muestran todos los meses para el Estado de Resultados.
  // Los meses futuros (Ago-Dic) se muestran como proyectado según el presupuesto cargado.
  function esFuturoRespectoHoy(mesIdx){
    return false; // ejercicio 2026 completo cargado — mostrar todos los meses
  }

  function sumarMeses(anio, mes, delta){
    const m = mes + delta;
    const y = anio + Math.floor(m/12);
    const mFinal = ((m%12)+12)%12;
    return {anio:y, mes:mFinal};
  }

  // datos de un mes cualquiera: si es 2026 usa el dataset del mockup, cualquier otro año queda en $0 (sin datos aún)
  function getMonthData(anio, mes){
    return anio===2026 ? MESES_DATA[mes] : {...MES_VACIO};
  }
  function getIvaPagarMes(anio, mes){
    return anio===2026 ? IVA_SERIES.ivaPagarPorMes[mes] : 0;
  }

  // calcula los 4 componentes (costo / gastos sin impuestos / impuestos / utilidad) para UN mes puntual
  function segmentosDelMes(anio, mes){
    const d = getMonthData(anio, mes);
    const gastosOperativos = d.comisionVentasPct + d.comisionBoletas + d.fletes + d.viaticos + d.marketing
                            + d.arriendo + d.personalLuzInternet + d.diesel + d.aduanero;
    const ppmM = d.ventas*0.03;
    const ivaPagarM = getIvaPagarMes(anio, mes);
    const gastosNetos = Math.max(0, gastosOperativos + d.gastosFin - d.ingresosFin - d.otrosIng + d.otrosGast);
    const impuestosM = ppmM + ivaPagarM;
    const utilidadM = d.ventas - d.costoMerc - gastosNetos - impuestosM;
    return {ventas:d.ventas, costo:d.costoMerc, gastos:gastosNetos, impuestos:impuestosM, utilidad:utilidadM};
  }

  // ¿el mes (anio,mes) cae dentro del período elegido en el selector? (para pintarlo en color vs. escala de grises)
  function mesSeleccionado(anio, mes, periodKey){
    const offset = (anio-HOY_ANIO)*12 + (mes-HOY_MES);
    switch(periodKey){
      case 'mes_actual': return offset===0;
      case 'ult3': return offset<=0 && offset>=-2;
      case 'ult6': return offset<=0 && offset>=-5;
      case 'ult12': return offset<=0 && offset>=-11;
      case 'ano_actual': return anio===HOY_ANIO;
      case 'ano_anterior': return anio===HOY_ANIO-1;
      case 'q1': return anio===HOY_ANIO && mes<=2;
      case 'q2': return anio===HOY_ANIO && mes>=3 && mes<=5;
      case 'q3': return anio===HOY_ANIO && mes>=6 && mes<=8;
      case 'q4': return anio===HOY_ANIO && mes>=9;
      default: return offset===0;
    }
  }

  // Ventana fija: Ene–Dic 2026 (ejercicio fiscal completo cargado).
  function buildVentana(){
    const meses=[];
    for(let mes=0; mes<=11; mes++){
      meses.push({anio:2026, mes, offset:mes-HOY_MES, esFuturo:false, esActual: mes===HOY_MES});
    }
    return meses;
  }

  function updateMonthlyChart(periodKey){
    const chartEl = document.getElementById('monthlyChart');
    const ventana = buildVentana();
    const conDatos = ventana.map(v=>({...v, ...segmentosDelMes(v.anio, v.mes)}));
    const maxVentas = Math.max(1, ...conDatos.map(d=>d.ventas));
    const ALTO = 150; // px — un poco más bajo, para dejar aire arriba y espacio a la imaginación

    chartEl.innerHTML = ventana.map(v=>{
      const labelMes = MESES_CORTO[v.mes] + " '" + String(v.anio).slice(2);
      if(v.esFuturo){
        // meses futuros: en blanco a propósito, solo se reserva el espacio
        return '<div style="display:flex; flex-direction:column; align-items:center; flex:1; min-width:0;" onmousemove="showMonthlyTooltip(event,'+v.anio+','+v.mes+',true)" onmouseleave="hideMonthlyTooltip()">'+
          '<div style="width:100%; max-width:52px; height:'+ALTO+'px; border:1.5px dashed #E4E4EC; border-radius:4px 4px 0 0;"></div>'+
          '<div style="font-size:10.5px; color:#C7C7D1; margin-top:8px; white-space:nowrap;">'+labelMes+'</div>'+
        '</div>';
      }
      const d = {...v, ...segmentosDelMes(v.anio, v.mes)};
      const seleccionado = mesSeleccionado(v.anio, v.mes, periodKey);
      const segsHtml = COMP_SEGMENTS.map(seg=>{
        const val = Math.max(0, d[seg.key]);
        const alturaPx = maxVentas>0 ? (val/maxVentas*ALTO) : 0;
        if(alturaPx<=0) return '';
        const color = seleccionado ? seg.color : seg.gray;
        return '<div style="height:'+alturaPx+'px; background:'+color+'; width:100%;"></div>';
      }).join('');
      const barraVacia = d.ventas<=0;
      return '<div style="display:flex; flex-direction:column; align-items:center; flex:1; min-width:0;" onmousemove="showMonthlyTooltip(event,'+v.anio+','+v.mes+',false)" onmouseleave="hideMonthlyTooltip()">'+
        '<div style="display:flex; flex-direction:column-reverse; width:100%; max-width:52px; border-radius:4px 4px 0 0; overflow:hidden;'+(barraVacia?' background:#F0F0F4; height:3px;':'')+'">'+segsHtml+'</div>'+
        '<div style="font-size:10.5px; color:'+(v.esActual?'var(--ink)':'var(--muted)')+'; font-weight:'+(v.esActual?'700':'400')+'; margin-top:8px; white-space:nowrap;">'+labelMes+'</div>'+
      '</div>';
    }).join('');
  }

  window.showMonthlyTooltip = function(ev, anio, mes, esFuturo){
    const tooltip = document.getElementById('monthlyChartTooltip');
    const label = MESES_CORTO[mes] + ' ' + anio;
    if(esFuturo){
      tooltip.innerHTML = '<b>'+label+'</b><br><span style="color:#9CA3AF;">Todavía no hay datos — mes futuro</span>';
    } else {
      const d = segmentosDelMes(anio, mes);
      const filas = COMP_SEGMENTS.slice().reverse().map(seg=>{
        const val = Math.max(0, d[seg.key]);
        const pct = d.ventas>0 ? (val/d.ventas*100) : 0;
        return '<span style="display:inline-block; width:9px; height:9px; border-radius:50%; background:'+seg.color+'; margin-right:6px;"></span>'+
               seg.label+': <b>'+fmtTabla(val)+'</b> ('+pct.toFixed(1)+'%)';
      }).join('<br>');
      tooltip.innerHTML = '<b>'+label+'</b><br>Ventas Brutas: <b>'+fmtTabla(d.ventas)+'</b><br><br>'+filas;
    }
    const wrap = document.getElementById('monthlyChartWrap');
    const wrapRect = wrap.getBoundingClientRect();
    let left = (ev.clientX - wrapRect.left) + 16;
    if(left + 240 > wrapRect.width) left = (ev.clientX - wrapRect.left) - 256;
    tooltip.style.left = left+'px';
    tooltip.style.top = Math.max(0, (ev.clientY - wrapRect.top) - 110)+'px';
    tooltip.style.display = 'block';
  };
  window.hideMonthlyTooltip = function(){
    document.getElementById('monthlyChartTooltip').style.display = 'none';
  };

  function updateCompLegend(costo, gastos, impuestos, utilidad, ventasTotal){
    const legendEl = document.getElementById('compLegend');
    const valores = {costo, gastos, impuestos, utilidad};
    const total = ventasTotal>0 ? ventasTotal : 1;
    legendEl.innerHTML = COMP_SEGMENTS.map(seg=>{
      const val = valores[seg.key];
      const pct = total>0 ? (val/total*100) : 0;
      return '<div style="display:flex; align-items:center; gap:7px; font-size:12.5px;">'+
        '<span style="width:10px; height:10px; border-radius:3px; background:'+seg.color+'; display:inline-block; flex-shrink:0;"></span>'+
        '<span style="color:var(--muted);">'+seg.label+'</span>'+
        '<span style="font-family:var(--mono); font-weight:700;">'+fmtTabla(val)+'</span>'+
        '<span style="color:var(--muted); font-size:11px;">('+pct.toFixed(1)+'%)</span>'+
      '</div>';
    }).join('');
  }

  buildDetalleMensual();
  updateResultados('ano_actual');

  const periodoSelectEl = document.getElementById('periodoSelect');
  if(periodoSelectEl){
    periodoSelectEl.addEventListener('change', ()=>{
      const label = PERIODO_LABELS[periodoSelectEl.value] || 'Julio 2026';
      document.getElementById('periodoCardLabel').textContent = label;
      updateResultados(periodoSelectEl.value);
    });
  }

  const NAT = {
    admin:{label:'Gasto de Administración', badge:'b-adm'},
    venta:{label:'Gasto de Venta', badge:'b-adm'},
    fin:{label:'Gasto Financiero', badge:'b-fin'},
    perdida:{label:'Pérdida (garantía/merma/robo)', badge:'b-perdida'}
  };
  const COMP = {fijo:'Fijo', puntual:'Puntual'};
  const state = {nat:null, comp:null, vig:null, prorrateoMode:'total'};

  // build matrix: 4 columns (nat) x 3 rows (comp)
  const matrixEl = document.getElementById('matrix');
  matrixEl.innerHTML = '';
  const natKeys = ['admin','venta','fin','perdida'];
  const compKeys = ['fijo','puntual'];
  matrixEl.appendChild(document.createElement('div')); // empty corner
  const NAT_SHORT = {admin:'Admin.', venta:'Venta', fin:'Financ.', perdida:'Pérdida'};
  natKeys.forEach(n=>{
    const h = document.createElement('div');
    h.className='cell'; h.style.background='transparent'; h.style.border='none'; h.style.padding='2px';
    h.innerHTML = '<span class="tag" style="font-size:8.5px;">'+NAT_SHORT[n]+'</span>';
    matrixEl.appendChild(h);
  });
  compKeys.forEach(c=>{
    const rl = document.createElement('div');
    rl.className='row-label'; rl.textContent = COMP[c];
    matrixEl.appendChild(rl);
    natKeys.forEach(n=>{
      const cell = document.createElement('div');
      cell.className='cell'+(n==='perdida'?' perdida-cell':'');
      cell.dataset.c = n+'-'+c;
      cell.innerHTML = '<span class="tag">·</span>';
      matrixEl.appendChild(cell);
    });
  });
  matrixEl.style.gridTemplateColumns = '38px repeat(4,minmax(0,1fr))';
  matrixEl.style.width = '100%';

  function updateMatrixAndBadge(){
    document.querySelectorAll('.cell').forEach(c=>c.classList.remove('hl'));
    const badge = document.getElementById('resultBadge');
    badge.classList.remove('perdida');
    if(state.nat && state.comp){
      const key = state.nat+'-'+state.comp;
      const cell = document.querySelector('[data-c="'+key+'"]');
      if(cell){ cell.classList.add('hl'); if(state.nat==='perdida') cell.classList.add('perdida'); }

      badge.innerHTML = '<b>'+NAT[state.nat].label+' · '+COMP[state.comp]+'</b>'+
        (state.comp==='puntual' ? 'Vigencia fijada automáticamente en Pago único.' :
         'Elige en el formulario si es Recurrente o Prorrateo.');
      if(state.nat==='perdida') badge.classList.add('perdida');

      document.getElementById('catSelect').value = state.nat;
      document.getElementById('compSelect').value = state.comp;

      // Auto vigencia logic
      document.querySelectorAll('.vigencia-panel').forEach(p=>p.style.display='none');
      document.querySelectorAll('#vigenciaTabs .tab').forEach(t=>{t.classList.remove('active'); t.style.opacity=1; t.style.pointerEvents='auto';});

      if(state.comp==='puntual'){
        selectVigencia('unico');
        document.querySelectorAll('#vigenciaTabs .tab').forEach(t=>{ if(t.dataset.tab!=='unico'){t.style.opacity=.3; t.style.pointerEvents='none';} });
      } else if(state.comp==='fijo'){
        selectVigencia('recurrente');
        document.querySelectorAll('#vigenciaTabs .tab').forEach(t=>{ if(t.dataset.tab==='unico'){t.style.opacity=.3; t.style.pointerEvents='none';} });
      }
      updatePreview();
    } else {
      badge.innerHTML = '<b>Selecciona ambas preguntas</b>El sistema completará la categoría y la vigencia automáticamente.';
    }
  }


  function selectVigencia(tabName){
    state.vig = tabName;
    document.querySelectorAll('#vigenciaTabs .tab').forEach(t=>t.classList.toggle('active', t.dataset.tab===tabName));
    document.querySelectorAll('.vigencia-panel').forEach(p=>p.style.display='none');
    document.getElementById('panel-'+tabName).style.display='block';
    if(typeof refreshMontoRegistrado === 'function') refreshMontoRegistrado();
    updatePreview();
  }

  document.querySelectorAll('[data-nat]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('[data-nat]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.nat = btn.dataset.nat;
      updateMatrixAndBadge();
    });
  });
  document.querySelectorAll('[data-comp]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('[data-comp]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.comp = btn.dataset.comp;
      updateMatrixAndBadge();
    });
  });
  document.querySelectorAll('#vigenciaTabs .tab').forEach(tab=>{
    tab.addEventListener('click', ()=> selectVigencia(tab.dataset.tab));
  });
  document.querySelectorAll('.alert-row .chip').forEach(chip=>{
    chip.addEventListener('click', ()=> chip.classList.toggle('on'));
  });

  // ---- Prorrateo: fecha de inicio siempre el día en curso, fecha de término se recalcula sola ----
  function addMonths(dateStr, months){
    if(!dateStr) return '';
    const d = new Date(dateStr+'T00:00:00');
    d.setMonth(d.getMonth()+months);
    return d.toISOString().slice(0,10);
  }
  function updateFechaTermino(){
    const inicioEl = document.getElementById('fechaInicioProrrateo');
    const terminoEl = document.getElementById('fechaTerminoProrrateo');
    if(!inicioEl || !terminoEl || !inicioEl.value) return;
    const cantidadField = state.prorrateoMode==='cuota' ? 'prorrateoCantidadB' : 'prorrateoCantidadA';
    const cantidadEl = document.getElementById(cantidadField);
    const cantidad = parseInt(cantidadEl && cantidadEl.value)||1;
    terminoEl.value = addMonths(inicioEl.value, Math.max(cantidad-1,0));
  }
  // precarga: la fecha de inicio siempre es el día en curso al abrir el formulario
  (function(){
    const inicioEl = document.getElementById('fechaInicioProrrateo');
    if(inicioEl) inicioEl.value = new Date().toISOString().slice(0,10);
  })();
  document.getElementById('fechaInicioProrrateo').addEventListener('input', updateFechaTermino);
  document.getElementById('prorrateoCantidadA').addEventListener('input', updateFechaTermino);
  document.getElementById('prorrateoCantidadB').addEventListener('input', updateFechaTermino);
  updateFechaTermino();

  // ---- Prorrateo: sub-modo (total conocido vs cuota conocida) ----
  document.querySelectorAll('.prorrateo-mode-tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      document.querySelectorAll('.prorrateo-mode-tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      state.prorrateoMode = tab.dataset.mode;
      document.getElementById('prorrateo-modo-total').style.display = state.prorrateoMode==='total' ? 'block':'none';
      document.getElementById('prorrateo-modo-cuota').style.display = state.prorrateoMode==='cuota' ? 'block':'none';
      updateFechaTermino();
      refreshMontoRegistrado();
    });
  });

  // ---- Monto único de origen: se lee del campo de monto activo en el paso 2, nunca se re-pide ----
  const montoFieldByVig = {unico:'montoUnico', recurrente:'montoRecurrente'};

  function parseMoney(str){
    if(!str) return 0;
    const digits = str.toString().replace(/[^\d]/g,'');
    return digits ? parseInt(digits,10) : 0;
  }
  function formatMoney(num){
    return '$' + (Math.round(num)||0).toLocaleString('es-CL') + '.-';
  }
  const fmt = formatMoney;

  function recalcProrrateo(){
    let mensual;
    if(state.prorrateoMode==='cuota'){
      mensual = parseMoney(document.getElementById('montoProrrateoCuota').value);
      const cantidad = parseInt(document.getElementById('prorrateoCantidadB').value)||1;
      document.getElementById('prorrateoResultB').textContent = '→ total ' + formatMoney(mensual*cantidad);
    } else {
      const total = parseMoney(document.getElementById('montoProrrateoTotal').value);
      const cantidad = parseInt(document.getElementById('prorrateoCantidadA').value)||1;
      mensual = Math.round(total/cantidad);
      document.getElementById('prorrateoResultA').textContent = '→ se registran ' + formatMoney(mensual) + '/mes';
    }
    return mensual;
  }

  function getMontoActivo(){
    if(state.vig==='prorrateo') return recalcProrrateo();
    const fieldId = montoFieldByVig[state.vig] || 'montoRecurrente';
    const el = document.getElementById(fieldId);
    return el ? parseMoney(el.value) : 0;
  }

  // Formato $ y puntos de miles en vivo: al enfocar se muestran solo los dígitos (fácil de editar),
  // al salir del campo se reformatea a "$X.XXX.-"
  document.querySelectorAll('.money-input').forEach(el=>{
    el.addEventListener('focus', ()=>{
      const raw = parseMoney(el.value);
      el.value = raw || '';
    });
    el.addEventListener('blur', ()=>{
      const raw = parseMoney(el.value);
      el.value = formatMoney(raw);
      refreshMontoRegistrado();
    });
  });

  function refreshMontoRegistrado(){
    recalcFacturaAfecta();
    recalcExentaBoleta();
    document.getElementById('out-monto-informal').value = fmt(getMontoActivo());
    updatePreview();
  }
  // listen to every possible monto input
  Object.values(montoFieldByVig).forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener('input', refreshMontoRegistrado);
  });
  ['montoProrrateoTotal','prorrateoCantidadA','montoProrrateoCuota','prorrateoCantidadB'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener('input', refreshMontoRegistrado);
  });

  // Documento / IVA tabs (nivel 1: factura afecta / factura exenta o boleta / sin respaldo)
  const docPanels = {facturaafecta:'doc-facturaafecta', exentaboleta:'doc-exentaboleta', informal:'doc-informal'};
  document.querySelectorAll('.doc-tabs > .doc-tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      document.querySelectorAll('.doc-tabs > .doc-tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      Object.values(docPanels).forEach(id=>document.getElementById(id).style.display='none');
      document.getElementById(docPanels[tab.dataset.doc]).style.display='block';
      updatePreview();
    });
  });

  // Regla: el monto que la persona anota SIEMPRE es el total que pagó. Nunca se vuelve a preguntar.
  function recalcFacturaAfecta(){
    const total = getMontoActivo();
    const neto = Math.round(total/1.19);
    const iva = total-neto;
    document.getElementById('out-total-facturaafecta').value = fmt(total);
    document.getElementById('out-neto-facturaafecta').value = fmt(neto);
    document.getElementById('out-iva-facturaafecta').value = fmt(iva);
  }
  function recalcExentaBoleta(){
    document.getElementById('out-total-exentaboleta').value = fmt(getMontoActivo());
  }

  const DOC_LABELS = {facturaafecta:'Factura Afecta', exentaboleta:'Factura Exenta o Boleta', informal:'Sin respaldo tributario'};
  const DOC_IVA = {facturaafecta:'Sí, genera crédito fiscal', exentaboleta:'No', informal:'No, sin respaldo'};
  function updatePreview(){
    document.getElementById('pv-cat').textContent = state.nat ? NAT[state.nat].label : '—';
    document.getElementById('pv-comp').textContent = state.comp ? COMP[state.comp] : '—';
    document.getElementById('pv-vig').textContent = state.vig || '—';
    const activeDoc = document.querySelector('.doc-tabs > .doc-tab.active').dataset.doc;
    document.getElementById('pv-doc').textContent = DOC_LABELS[activeDoc];
    document.getElementById('pv-iva').textContent = DOC_IVA[activeDoc];
  }
  refreshMontoRegistrado();

  // ==================== DIARIO CONTABLE ====================
  const CAT_COLORS = {
    'Gasto de Administración': {bg:'#EFF6FF', fg:'#3B5B7A'},
    'Gasto de Venta': {bg:'#E0F4F8', fg:'#0E7490'},
    'Gasto Financiero': {bg:'#FDF1DF', fg:'#B45309'},
    'Pérdida': {bg:'#FDEAEA', fg:'#B91C1C'},
    'Costo de Mercadería': {bg:'#E6F5EA', fg:'#15803D'}
  };
  const fmtDiario = n => '$' + (Math.round(n)||0).toLocaleString('es-CL');

  let DIARIO_DATA = [
    {mes:'Julio 2026', name:'Previred', categoria:'Gasto de Administración', fecha:'20-07-2026', monto:891005, estado:'aprobado'},
    {mes:'Julio 2026', name:'Dominios .com / .cl / .com.mx', categoria:'Gasto de Administración', fecha:'13-07-2026', monto:45000, estado:'pendiente'},
    {mes:'Julio 2026', name:'Personal, agua, luz, internet y teléfono', categoria:'Gasto de Administración', fecha:'01-07-2026', monto:3000000, estado:'aprobado'},
    {mes:'Julio 2026', name:'Arriendo local', categoria:'Gasto de Administración', fecha:'01-07-2026', monto:300000, estado:'aprobado'},
    {mes:'Junio 2026', name:'Marketing (Facebook Ads)', categoria:'Gasto de Venta', fecha:'01-06-2026', monto:200000, estado:'pendiente'},
    {mes:'Junio 2026', name:'Personal, agua, luz, internet y teléfono', categoria:'Gasto de Administración', fecha:'01-06-2026', monto:3000000, estado:'aprobado'},
    {mes:'Junio 2026', name:'Arriendo local', categoria:'Gasto de Administración', fecha:'01-06-2026', monto:300000, estado:'aprobado'},
    {mes:'Enero 2026', name:'Compra mercadería (Factura Afecta)', categoria:'Costo de Mercadería', fecha:'05-01-2026', monto:70000000, estado:'aprobado'},
    {mes:'Enero 2026', name:'Viáticos', categoria:'Gasto de Venta', fecha:'10-01-2026', monto:10000000, estado:'aprobado'},
    {mes:'Enero 2026', name:'Fletes (IVA incluido)', categoria:'Gasto de Venta', fecha:'12-01-2026', monto:1500000, estado:'aprobado'},
    {mes:'Enero 2026', name:'Gastos aduaneros (exento)', categoria:'Gasto de Administración', fecha:'08-01-2026', monto:1500000, estado:'aprobado'}
  ];

  function renderDiarioContable(){
    const tbody = document.getElementById('diarioContableBody');
    let html = '';
    let mesAnterior = null;
    DIARIO_DATA.forEach((g, i)=>{
      if(g.mes !== mesAnterior){
        html += '<tr class="mes-divider"><td colspan="5">'+g.mes+'</td></tr>';
        mesAnterior = g.mes;
      }
      const cat = CAT_COLORS[g.categoria] || {bg:'#F0F0F4', fg:'var(--muted)'};
      const estadoBadge = g.estado==='aprobado'
        ? '<span class="estado-badge aprobado">✓ Aprobado</span>'
        : '<span class="estado-badge pendiente">⏳ Pendiente</span>';
      html += '<tr class="gasto-row">'+
        '<td style="padding-left:24px;">'+g.name+'</td>'+
        '<td><span style="background:'+cat.bg+'; color:'+cat.fg+'; font-size:11.5px; font-weight:700; padding:3px 10px; border-radius:20px;">'+g.categoria+'</span></td>'+
        '<td>'+g.fecha+'</td>'+
        '<td style="font-family:var(--mono); font-weight:700;">'+fmtDiario(g.monto)+' &nbsp; '+estadoBadge+'</td>'+
        '<td style="padding-right:24px;">'+
          '<div class="accion-wrap">'+
            '<button class="btn-kebab" onclick="toggleAccionMenu(event,'+i+')">⋮</button>'+
            '<div class="accion-menu" id="accionMenu-'+i+'">'+
              (g.estado==='aprobado'
                ? '<div class="accion-item disabled">✓ Ya aprobado <span class="admin-tag">Admin</span></div>'
                : '<div class="accion-item" onclick="aprobarGasto('+i+')">✅ Aprobar <span class="admin-tag">Admin</span></div>')+
              '<div class="accion-item" onclick="editarGasto('+i+')">✏️ Editar <span class="admin-tag">Admin</span></div>'+
              '<div class="accion-item" onclick="imprimirGasto('+i+')">🖨️ Imprimir</div>'+
              '<div class="accion-item danger" onclick="eliminarGasto('+i+')">🗑️ Eliminar</div>'+
            '</div>'+
          '</div>'+
        '</td>'+
      '</tr>';
    });
    tbody.innerHTML = html;
  }

  window.toggleAccionMenu = function(ev, i){
    ev.stopPropagation();
    const menu = document.getElementById('accionMenu-'+i);
    const yaAbierto = menu.classList.contains('open');
    document.querySelectorAll('.accion-menu.open').forEach(m=>m.classList.remove('open'));
    if(!yaAbierto) menu.classList.add('open');
  };
  document.addEventListener('click', ()=> document.querySelectorAll('.accion-menu.open').forEach(m=>m.classList.remove('open')));

  window.aprobarGasto = function(i){
    // Solo el administrador puede aprobar. Al aprobar, el gasto pasa a contabilizarse en el Estado de Resultados.
    DIARIO_DATA[i].estado = 'aprobado';
    renderDiarioContable();
  };
  window.editarGasto = function(i){
    // Solo el administrador puede editar. En el mockup solo cierra el menú (edición real abriría el formulario de arriba precargado).
    document.querySelectorAll('.accion-menu.open').forEach(m=>m.classList.remove('open'));
  };
  window.imprimirGasto = function(i){
    document.querySelectorAll('.accion-menu.open').forEach(m=>m.classList.remove('open'));
  };
  window.eliminarGasto = function(i){
    DIARIO_DATA.splice(i,1);
    renderDiarioContable();
  };

  renderDiarioContable();

  // ==================== KPI's: evolución de ventas por canal ====================
  const CANALES = [
    {key:'presencial', label:'Canal Presencial', color:'#15803D'},
    {key:'mayorista', label:'Canal Mayorista', color:'#EA580C'},
    {key:'web', label:'Canal Web', color:'#2563EB'}
  ];
  const CANAL_SPLIT = {presencial:0.65, mayorista:0.20, web:0.15}; // reparto fijo para esta maqueta

  function ventasPorCanal(anio, mes){
    const d = getMonthData(anio, mes);
    return {
      presencial: d.ventas*CANAL_SPLIT.presencial,
      mayorista: d.ventas*CANAL_SPLIT.mayorista,
      web: d.ventas*CANAL_SPLIT.web,
      total: d.ventas
    };
  }

  function renderKpiChart(){
    const ventana = buildVentana(); // 16 meses: 12 atrás + actual + 3 futuros (ya definida más arriba)
    const datos = ventana.map(v=>({...v, ...ventasPorCanal(v.anio, v.mes)}));
    const conDatos = datos.filter(d=>!d.esFuturo); // 13 puntos con datos (los 3 futuros quedan en blanco)

    const maxVal = Math.max(1, ...conDatos.map(d=>d.total));
    const PAD = {left:20, right:20, top:20, bottom:36};
    const W = 1000, H = 320;
    const plotW = W - PAD.left - PAD.right;
    const plotH = H - PAD.top - PAD.bottom;
    const n = datos.length; // 16
    const xAt = i => PAD.left + i*(plotW/(n-1));
    const yAt = val => PAD.top + plotH - (val/maxVal*plotH);
    const baseY = PAD.top + plotH;

    // ---- barras apiladas por mes (Presencial abajo, Mayorista, Web arriba) + línea de tendencia del total ----
    const barW = (plotW/(n-1)) * 0.5;
    let barsHtml = '';
    conDatos.forEach((d,i)=>{
      const x = xAt(i) - barW/2;
      const cum1 = d.presencial;
      const cum2 = d.presencial + d.mayorista;
      const cum3 = d.total;
      const yTop1 = yAt(cum1), yTop2 = yAt(cum2), yTop3 = yAt(cum3);
      barsHtml += '<rect class="kpi-bar" data-idx="'+i+'" x="'+x+'" y="'+yTop1+'" width="'+barW+'" height="'+Math.max(0,baseY-yTop1)+'" fill="'+CANALES[0].color+'" rx="2"/>';
      barsHtml += '<rect class="kpi-bar" data-idx="'+i+'" x="'+x+'" y="'+yTop2+'" width="'+barW+'" height="'+Math.max(0,yTop1-yTop2)+'" fill="'+CANALES[1].color+'"/>';
      barsHtml += '<rect class="kpi-bar" data-idx="'+i+'" x="'+x+'" y="'+yTop3+'" width="'+barW+'" height="'+Math.max(0,yTop2-yTop3)+'" fill="'+CANALES[2].color+'" rx="2"/>';
    });
    const TREND_COLOR = '#1C1B29';
    const trendPts = conDatos.map((d,i)=> xAt(i)+','+yAt(d.total));
    let trendHtml = '<polyline points="'+trendPts.join(' ')+'" fill="none" stroke="'+TREND_COLOR+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="0"/>';
    conDatos.forEach((d,i)=>{
      trendHtml += '<circle cx="'+xAt(i)+'" cy="'+yAt(d.total)+'" r="4" fill="'+TREND_COLOR+'" stroke="#fff" stroke-width="1.5"/>';
    });
    const linesHtml = barsHtml + trendHtml;

    // ---- eje base + zona futura punteada ----
    let axisHtml = '<line x1="'+PAD.left+'" y1="'+baseY+'" x2="'+(PAD.left+plotW)+'" y2="'+baseY+'" stroke="var(--ink)" stroke-width="2"/>';
    const xFuturoInicio = xAt(12);
    axisHtml += '<line x1="'+xFuturoInicio+'" y1="'+PAD.top+'" x2="'+xFuturoInicio+'" y2="'+baseY+'" stroke="#E4E4EC" stroke-width="1.5" stroke-dasharray="3,3"/>';
    axisHtml += '<rect x="'+xFuturoInicio+'" y="'+PAD.top+'" width="'+(plotW-(xFuturoInicio-PAD.left))+'" height="'+plotH+'" fill="#FAFAFB"/>';

    // ---- etiquetas de mes ----
    let labelsHtml = '';
    datos.forEach((d,i)=>{
      const label = MESES_CORTO[d.mes] + " '" + String(d.anio).slice(2);
      const esActual = d.offset===0;
      labelsHtml += '<text x="'+xAt(i)+'" y="'+(H-14)+'" font-size="10.5" text-anchor="middle" fill="'+(esActual?'#1C1B29':'#9CA3AF')+'" font-weight="'+(esActual?'700':'400')+'" font-family="var(--sans)">'+label+'</text>';
    });

    // el eje/zona futura se dibuja primero (fondo), luego líneas y puntos, luego etiquetas
    const svg = document.getElementById('kpiChartSvg');
    svg.innerHTML = axisHtml + linesHtml + labelsHtml;

    // ---- cajas resumen por canal (arriba a la derecha) ----
    const totales = {presencial:0, mayorista:0, web:0};
    let totalGeneral = 0;
    conDatos.forEach(d=>{ totales.presencial+=d.presencial; totales.mayorista+=d.mayorista; totales.web+=d.web; totalGeneral+=d.total; });
    const boxColors = {presencial:{bg:'#E6F5EA', fg:'#15803D'}, mayorista:{bg:'#FDF1DF', fg:'#C2410C'}, web:{bg:'#E4EDFB', fg:'#1D4ED8'}};
    document.getElementById('canalSummaryBoxes').innerHTML = CANALES.map(c=>{
      const val = totales[c.key];
      const pct = totalGeneral>0 ? (val/totalGeneral*100) : 0;
      const bc = boxColors[c.key];
      return '<div style="background:'+bc.bg+'; border-radius:10px; padding:9px 13px; min-width:108px;">'+
        '<div style="font-size:11px; font-weight:700; color:'+bc.fg+';">'+c.label+'</div>'+
        '<div style="font-size:16px; font-weight:800; margin-top:2px;">'+fmtTabla(val)+'</div>'+
        '<div style="font-size:11px; color:var(--muted);">'+pct.toFixed(0)+'% del total</div>'+
      '</div>';
    }).join('');

    // ---- leyenda ----
    document.getElementById('canalLegend').innerHTML = CANALES.map(c=>
      '<div style="display:flex; align-items:center; gap:7px; font-size:12.5px;">'+
        '<span style="width:10px; height:10px; border-radius:50%; background:'+c.color+'; display:inline-block;"></span>'+
        '<span style="color:var(--muted);">'+c.label+'</span>'+
      '</div>'
    ).join('');

    // ---- interactividad: tooltip al pasar el mouse ----
    const wrap = document.getElementById('kpiChartWrap');
    const tooltip = document.getElementById('kpiTooltip');
    svg.onmousemove = function(ev){
      const rect = svg.getBoundingClientRect();
      const xSvg = (ev.clientX - rect.left) / rect.width * W;
      let idx = Math.round((xSvg - PAD.left) / (plotW/(n-1)));
      idx = Math.max(0, Math.min(n-1, idx));
      const d = datos[idx];
      const label = MESES_CORTO[d.mes] + " " + d.anio;
      if(d.esFuturo){
        tooltip.innerHTML = '<b>'+label+'</b><br><span style="color:#9CA3AF;">Todavía no hay datos — mes futuro</span>';
      } else {
        const filas = CANALES.map(c=>{
          const val = d[c.key];
          const pct = d.total>0 ? (val/d.total*100) : 0;
          return '<span style="display:inline-block; width:9px; height:9px; border-radius:50%; background:'+c.color+'; margin-right:6px;"></span>'+
                 c.label+': <b>'+fmtTabla(val)+'</b> ('+pct.toFixed(1)+'%)';
        }).join('<br>');
        tooltip.innerHTML = '<b>'+label+'</b><br>Total: <b>'+fmtTabla(d.total)+'</b><br><br>'+filas;
      }
      const wrapRect = wrap.getBoundingClientRect();
      let left = (ev.clientX - wrapRect.left) + 16;
      if(left + 220 > wrapRect.width) left = (ev.clientX - wrapRect.left) - 236;
      tooltip.style.left = left+'px';
      tooltip.style.top = Math.max(0, (ev.clientY - wrapRect.top) - 90)+'px';
      tooltip.style.display = 'block';
    };
    svg.onmouseleave = function(){ tooltip.style.display='none'; };
  }

  renderKpiChart();

  // ==================== KPI's: ranking de categorías por canal (con vuelta a productos) ====================
  const CANAL_META = {
    presencial: {label:'Canal Presencial', color:'#15803D'},
    mayorista: {label:'Canal Mayorista', color:'#EA580C'},
    web: {label:'Canal Web', color:'#2563EB'}
  };

  const CANAL_CATEGORIAS = {
    presencial: [
      {cat:'Calzado', pct:45}, {cat:'Vestuario Alto', pct:20}, {cat:'Vestuario Bajo', pct:15},
      {cat:'Accesorios', pct:12}, {cat:'Deportes', pct:8}
    ],
    mayorista: [
      {cat:'Calzado', pct:60}, {cat:'Vestuario Bajo', pct:18}, {cat:'Vestuario Alto', pct:12},
      {cat:'Accesorios', pct:7}, {cat:'Deportes', pct:3}
    ],
    web: [
      {cat:'Accesorios', pct:35}, {cat:'Calzado', pct:30}, {cat:'Vestuario Alto', pct:20},
      {cat:'Vestuario Bajo', pct:10}, {cat:'Deportes', pct:5}
    ]
  };

  const CATEGORIA_PRODUCTOS = {
    'Calzado': [
      {prod:'Zapatilla Trail Pucón', pct:38}, {prod:'Bota Trekking Araucanía', pct:27},
      {prod:'Zapatilla Running Carbon+', pct:20}, {prod:'Sandalia Outdoor', pct:10}, {prod:'Zapatilla Urbana', pct:5}
    ],
    'Vestuario Alto': [
      {prod:'Chaqueta Cortavientos', pct:40}, {prod:'Polerón Merino', pct:30},
      {prod:'Camiseta Térmica', pct:20}, {prod:'Chaleco Plumón', pct:10}
    ],
    'Vestuario Bajo': [
      {prod:'Pantalón Trekking', pct:45}, {prod:'Calza Running', pct:30},
      {prod:'Short Deportivo', pct:15}, {prod:'Pantalón Impermeable', pct:10}
    ],
    'Accesorios': [
      {prod:'Mochila 20L', pct:35}, {prod:'Gorro Térmico', pct:25},
      {prod:'Bastones Trekking', pct:20}, {prod:'Calcetines Técnicos', pct:20}
    ],
    'Deportes': [
      {prod:'Banda Elástica', pct:40}, {prod:'Botella Térmica', pct:35}, {prod:'Rodillera Running', pct:25}
    ]
  };

  function rankRowsHtml(items, color, labelKey, clickable){
    return items.map(it=>{
      const label = it.cat || it.prod;
      const onclick = clickable ? " onclick=\"flipToProducto('"+clickable+"','"+label.replace(/'/g,"\\'")+"')\"" : '';
      return '<div class="rank-row'+(clickable?'':' no-click')+'"'+onclick+'>'+
        '<div class="rank-label">'+label+'</div>'+
        '<div class="rank-track"><div class="rank-fill" style="width:'+it.pct+'%; background:'+color+';"></div></div>'+
        '<div class="rank-pct">'+it.pct+'%</div>'+
      '</div>';
    }).join('');
  }

  const CANAL_PANEL_CLASS = {presencial:'glass-panel-neutral', mayorista:'glass-panel-neutral', web:'glass-panel-neutral'};
  const FLIP_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="opacity:.45;"><path d="M17 2.1l4 4-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 12.7V12a9 9 0 0 1 9-9 9 9 0 0 1 6.7 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 21.9l-4-4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 11.3v.7a9 9 0 0 1-9 9 9 9 0 0 1-6.7-3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function renderRankingCards(){
    const wrap = document.getElementById('rankingCards');
    wrap.innerHTML = Object.keys(CANAL_META).map(canal=>{
      const meta = CANAL_META[canal];
      const categorias = CANAL_CATEGORIAS[canal];
      return '<div class="glass-panel '+CANAL_PANEL_CLASS[canal]+'">'+
      '<div class="flip-card">'+
        '<div class="flip-card-inner" id="flipInner-'+canal+'">'+
          '<div class="flip-face front" style="position:relative;">'+
            '<h2 style="font-size:14px; margin:0 0 2px 0; color:'+meta.color+';">'+meta.label+'</h2>'+
            '<div class="hint" style="margin-bottom:10px;">Ranking de categorías — clic para ver productos</div>'+
            rankRowsHtml(categorias, meta.color, 'cat', canal)+
            '<span style="position:absolute; bottom:14px; right:16px; color:var(--muted);">'+FLIP_ICON+'</span>'+
          '</div>'+
          '<div class="flip-face back" id="flipBack-'+canal+'" onclick="flipBack(\''+canal+'\')" style="cursor:pointer;"></div>'+
        '</div>'+
      '</div>'+
      '</div>';
    }).join('');
  }

  window.flipToProducto = function(canal, categoria){
    const productos = CATEGORIA_PRODUCTOS[categoria] || [];
    const meta = CANAL_META[canal];
    const backEl = document.getElementById('flipBack-'+canal);
    backEl.innerHTML =
      '<button class="rank-back-btn" onclick="flipBack(\''+canal+'\')">← Volver a categorías</button>'+
      '<h2 style="font-size:14px; margin:0 0 2px 0; color:'+meta.color+';">'+categoria+'</h2>'+
      '<div class="hint" style="margin-bottom:10px;">Ranking de productos — '+meta.label+'</div>'+
      rankRowsHtml(productos, meta.color, 'prod', null);
    document.getElementById('flipInner-'+canal).classList.add('flipped');
  };
  window.flipBack = function(canal){
    document.getElementById('flipInner-'+canal).classList.remove('flipped');
  };

  renderRankingCards();

  // ==================== Sección KPI: 9 widgets glass con flip a evolución 6 meses ====================
  function getMesReferencia(){
    // usa el último mes CERRADO (si el mes en curso aún no tiene ventas, se muestra el anterior)
    return MESES_DATA[HOY_MES].ventas>0 ? HOY_MES : Math.max(HOY_MES-1, 0);
  }

  function margenBrutoMes(i){ const d=MESES_DATA[i]; return d.ventas>0 ? (d.ventas-d.costoMerc)/d.ventas*100 : 0; }
  function margenNetoMes(i){ const s=segmentosDelMes(2026,i); return s.ventas>0 ? (s.utilidad/s.ventas*100) : 0; }
  function ebitdaMes(i){
    const d = MESES_DATA[i];
    const gastosOperativos = d.comisionVentasPct + d.comisionBoletas + d.fletes + d.viaticos + d.marketing
                            + d.arriendo + d.personalLuzInternet + d.diesel + d.aduanero;
    return (d.ventas - d.costoMerc) - gastosOperativos; // aprox.: sin depreciación/amortización modelada aún
  }
  function ticketPromedioMes(i){ const d=MESES_DATA[i]; return d.boletasEmitidas>0 ? d.ventas/d.boletasEmitidas : 0; }
  function crecimientoVentasMes(i){
    const anterior = i>0 ? MESES_DATA[i-1].ventas : 0;
    const actual = MESES_DATA[i].ventas;
    return anterior>0 ? (actual-anterior)/anterior*100 : (actual>0 ? 100 : 0);
  }
  function rotacionInventarioMes(i){
    let acumulado=0; for(let k=0;k<=i;k++) acumulado += MESES_DATA[k].costoMerc;
    const inventarioRestante = Math.max(100000000-acumulado, 1); // FOB real: $100M
    return MESES_DATA[i].costoMerc>0 ? MESES_DATA[i].costoMerc/inventarioRestante : 0;
  }
  // Remuneraciones de 3 personas según ficha fiscal 2026
  const N_EMPLEADOS = 3;
  function rentabilidadEmpleadoMes(i){ const s=segmentosDelMes(2026,i); return s.utilidad/N_EMPLEADOS; }
  const M2_TOTAL_EJEMPLO = 500; // dato de ejemplo — pendiente cargar en Configuración
  function ventaM2Mes(i){ return MESES_DATA[i].ventas/M2_TOTAL_EJEMPLO; }
  function cacMes(i){
    const d = MESES_DATA[i];
    const clientesNuevosEstimados = d.boletasEmitidas*0.3;
    return clientesNuevosEstimados>0 ? d.marketing/clientesNuevosEstimados : 0;
  }
  // ROI acumulativo: utilidad neta acumulada ÷ inversión total $121.57M (FOB+shipping+viaje+internación)
  const INV_TOTAL_ROI_KPI = 119000000; // $100M neto + $19M IVA
  function roiMes(i){
    let util=0; for(let k=0;k<=i;k++) util += segmentosDelMes(2026,k).utilidad;
    return util/INV_TOTAL_ROI_KPI*100;
  }

  const KPI_DEFS = [
    {id:'margenBruto', numero:1, titulo:'Margen Bruto', fn:margenBrutoMes, fmt:v=>v.toFixed(1)+'%',
      tooltip:'<b>KPI</b> — Key Performance Indicator<br>Ventas menos costo de mercadería, sobre las ventas. Lo que queda antes de gastos operativos.<span class="qh">Qué hacer: si baja, revisa si subió tu costo de compra o si estás con más descuentos.</span>'},
    {id:'margenNeto', numero:2, titulo:'ROS', fn:margenNetoMes, fmt:v=>v.toFixed(1)+'%',
      tooltip:'<b>KPI</b> — Return on Sales (Margen Neto)<br>Utilidad neta sobre ventas brutas. Lo que realmente queda después de todos los gastos e impuestos.<span class="qh">Qué hacer: mira la tendencia de varios meses — una baja puntual no es lo mismo que una tendencia.</span>'},
    {id:'roi', numero:3, titulo:'ROI', fn:roiMes, fmt:v=>v.toFixed(1)+'%',
      tooltip:'<b>KPI</b> — Return on Investment<br>Utilidad neta acumulada ÷ inversión total ($121.57M: FOB+shipping+viaje+internación). Muestra cómo se recupera la inversión China mes a mes.<span class="qh">Qué hacer: si en diciembre no supera el costo de capital (aprox. 10-15%), replantea la operación de importación.</span>'},
    {id:'ebitda', numero:4, titulo:'EBITDA (aprox.)', fn:ebitdaMes, fmt:v=>fmtTabla(v),
      tooltip:'<b>KPI</b><br>Utilidad operativa antes de intereses, impuestos, depreciación y amortización — el desempeño puro del negocio.<span class="qh">Qué hacer: es el número que más miran bancos e inversionistas para valorizar tu empresa.</span>'},
    {id:'ticketProm', numero:5, titulo:'Ticket Promedio', fn:ticketPromedioMes, fmt:v=>fmtTabla(v),
      tooltip:'<b>KPI</b><br>Ventas totales ÷ N° de transacciones.<span class="qh">Qué hacer: si baja con ventas estables, hay más clientes gastando menos — revisa si el upselling está funcionando.</span>'},
    {id:'crecimiento', numero:6, titulo:'Crecimiento de Ventas', fn:crecimientoVentasMes, fmt:v=>(v>=0?'+':'')+v.toFixed(1)+'%',
      tooltip:'<b>KPI</b><br>Variación de ventas respecto al mes anterior.<span class="qh">Qué hacer: mira 3 meses seguidos, no solo el último salto — un mes puede ser ruido.</span>'},
    {id:'rotacion', numero:7, titulo:'Rotación de Inventario', fn:rotacionInventarioMes, fmt:v=>v.toFixed(2)+'x',
      tooltip:'<b>KPI</b><br>Cuántas veces se vende y repone tu mercadería en el período.<span class="qh">Qué hacer: si baja, tienes plata inmovilizada en bodega — revisa qué categorías no están rotando.</span>'},
    {id:'rentEmpleado', numero:8, titulo:'Rentabilidad por Empleado', fn:rentabilidadEmpleadoMes, fmt:v=>fmtTabla(v),
      tooltip:'<b>KPI</b><br>Utilidad neta ÷ 3 personas (remuneraciones $36M/año según ficha 2026).<span class="qh">Qué hacer: te ayuda a decidir si conviene sumar a alguien más o si el equipo actual está sub-utilizado.</span>'},
    {id:'ventaM2', numero:9, titulo:'Venta por m²', fn:ventaM2Mes, fmt:v=>fmtTabla(v),
      tooltip:'<b>KPI</b><br>Ventas del período divididas por los metros cuadrados de venta.<span class="qh">Qué hacer: compara entre tus puntos de venta — dice qué local rinde mejor por espacio, no solo por volumen.</span>'},
    {id:'cac', numero:10, titulo:'CAC', fn:cacMes, fmt:v=>fmtTabla(v),
      tooltip:'<b>KPI</b> — Costo de Adquisición de Clientes<br>Gasto en marketing dividido por clientes nuevos estimados (30% de boletas).<span class="qh">Qué hacer: compáralo contra tu ticket promedio — si se acerca al margen de un cliente nuevo, la campaña no es rentable.</span>'}
  ];

  function renderKpiGlassGrid(){
    const grid = document.getElementById('kpiGlassGrid');
    const mesRef = getMesReferencia();
    const mesAnteriorRef = Math.max(mesRef-1, 0);
    grid.innerHTML = KPI_DEFS.map(k=>{
      const valorActual = k.fn(mesRef);
      const valorAnterior = k.fn(mesAnteriorRef);
      const subio = valorActual >= valorAnterior;
      const trendHtml = mesRef>0
        ? '<div class="kpi-glass-trend '+(subio?'up':'down')+'">'+(subio?'▲':'▼')+' vs '+MESES_CORTO[mesAnteriorRef]+'</div>'
        : '';
      return '<div class="kpi-glass-card">'+
        '<div class="kpi-glass-inner" id="kpiFlip-'+k.id+'">'+
          '<div class="kpi-glass-face front" style="position:relative;" onclick="flipKpi(\''+k.id+'\')">'+
            '<span class="info-glasses" style="top:12px; right:12px; font-size:15px;" onclick="event.stopPropagation();">👓'+
              '<div class="tooltip-box">'+k.tooltip+'</div>'+
            '</span>'+
            '<div class="kpi-glass-tag">KPI #'+k.numero+'</div>'+
            '<div class="kpi-glass-title">'+k.titulo+'</div>'+
            '<div class="kpi-glass-value">'+k.fmt(valorActual)+'</div>'+
            trendHtml+
            '<span style="position:absolute; bottom:10px; right:12px; color:var(--muted);">'+FLIP_ICON+'</span>'+
          '</div>'+
          '<div class="kpi-glass-face back" id="kpiBack-'+k.id+'" onclick="flipKpiBack(\''+k.id+'\')" style="cursor:pointer;"></div>'+
        '</div>'+
      '</div>';
    }).join('');
  }

  function buildSparklineSvg(values, color){
    const w=200, h=54, pad=4;
    const max = Math.max(...values.map(v=>Math.abs(v)), 1);
    const n = values.length;
    const xAt = idx => pad + idx*((w-2*pad)/Math.max(n-1,1));
    const yAt = v => h/2 - (v/max)*(h/2-pad);
    const pts = values.map((v,idx)=> xAt(idx)+','+yAt(v)).join(' ');
    const circles = values.map((v,idx)=> '<circle cx="'+xAt(idx)+'" cy="'+yAt(v)+'" r="2.5" fill="'+color+'"/>').join('');
    return '<svg viewBox="0 0 '+w+' '+h+'" width="100%" height="'+h+'" style="display:block;">'+
      '<line x1="'+pad+'" y1="'+(h/2)+'" x2="'+(w-pad)+'" y2="'+(h/2)+'" stroke="#E4E4EC" stroke-width="1"/>'+
      '<polyline points="'+pts+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'+
      circles+
    '</svg>';
  }

  window.flipKpi = function(id){
    const kdef = KPI_DEFS.find(k=>k.id===id);
    const mesRef = getMesReferencia();
    const desde = Math.max(mesRef-5, 0);
    const meses=[], valores=[];
    for(let i=desde; i<=mesRef; i++){ meses.push(MESES_CORTO[i]); valores.push(kdef.fn(i)); }
    const backEl = document.getElementById('kpiBack-'+id);
    backEl.innerHTML =
      '<button class="rank-back-btn" onclick="event.stopPropagation(); flipKpiBack(\''+id+'\')">← Volver</button>'+
      '<div class="kpi-glass-title" style="margin-bottom:2px;">'+kdef.titulo+' — 6 meses</div>'+
      buildSparklineSvg(valores, '#3B5B7A')+
      '<div style="display:flex; justify-content:space-between; font-size:9px; color:var(--muted); margin-top:2px;">'+
        meses.map(m=>'<span>'+m+'</span>').join('')+
      '</div>';
    document.getElementById('kpiFlip-'+id).classList.add('flipped');
  };
  window.flipKpiBack = function(id){
    document.getElementById('kpiFlip-'+id).classList.remove('flipped');
  };

  renderKpiGlassGrid();

  // widget de Caja "Mark Up Promedio" — Ventas Brutas ÷ CMV del mes de referencia
  (function(){
    const el = document.getElementById('cajaMargenBruto');
    if(!el) return;
    const i = getMesReferencia();
    const d = MESES_DATA[i];
    const markup = d.costoMerc > 0 ? d.ventas / d.costoMerc : 0;
    el.textContent = markup > 0 ? markup.toFixed(2) + 'x' : '—';
  })();

  // ==================== Sección KRI: 4 widgets glass (fila única) ====================
  function inventarioRestanteMes(i){
    let acumulado=0; for(let k=0;k<=i;k++) acumulado += MESES_DATA[k].costoMerc;
    return Math.max(100000000-acumulado, 0); // FOB real: $100M
  }
  function cajaIlustrativaMes(i){
    let caja = 0;
    for(let k=0;k<=i;k++){
      const s = segmentosDelMes(2026,k);
      caja += s.utilidad - CUOTA_BANCARIA_MES[k]; // caja = utilidad menos amortización real del préstamo
    }
    return Math.max(caja, 0);
  }
  // Activos fijos reales del Pre-Balance (estanterías $3.2M + POS $0.98M + computadores $1.2M)
  const ACTIVOS_FIJOS_REALES = 5380000;
  // Saldo préstamo bancario mensual (amortización francesa: $142.09M baja Jul-Dic hasta $0)
  const SALDO_PRESTAMO_MES = [142090000,142090000,142090000,142090000,142090000,142090000,
                               118924005,95554149,71978639,48195664,24203399,0];
  const PASIVO_PROVEEDORES = 2500000; // cuentas por pagar proveedores (Pre-Balance real)

  function mermaMes(i){ const d=MESES_DATA[i]; return d.ventas>0 ? (d.otrosGast/d.ventas*100) : 0; }
  function concentracionCanalMes(i){ return MESES_DATA[i].ventas>0 ? 65 : 0; } // canal más grande según reparto fijo (Presencial 65%)
  function ratioEndeudamientoMes(i){
    const activoTotal = inventarioRestanteMes(i) + cajaIlustrativaMes(i) + ACTIVOS_FIJOS_REALES;
    const pasivoTotal = SALDO_PRESTAMO_MES[i] + PASIVO_PROVEEDORES;
    return activoTotal>0 ? pasivoTotal/activoTotal : 0;
  }
  function indiceLiquidezMes(i){
    const activoCorriente = inventarioRestanteMes(i) + cajaIlustrativaMes(i);
    // pasivo corriente = cuota mensual del préstamo (si aplica) + proveedores
    const pasivoCorriente = CUOTA_BANCARIA_MES[i] + PASIVO_PROVEEDORES;
    return pasivoCorriente>0 ? activoCorriente/pasivoCorriente : activoCorriente>0 ? 99 : 0;
  }

  const KRI_DEFS = [
    {id:'merma', numero:1, titulo:'Merma / Garantía / Robo', fn:mermaMes, fmt:v=>v.toFixed(1)+'%', ilustrativo:false,
      tooltip:'<b>KRI</b> — Key Risk Indicator<br>Tasa de pérdida de mercadería (devoluciones, mermas, robos) sobre el total vendido.<span class="qh">Qué hacer: si supera tu meta OKR (2%), revisa procesos de bodega y calidad antes de que se vuelva estructural.</span>'},
    {id:'concentracion', numero:2, titulo:'Concentración de Canal', fn:concentracionCanalMes, fmt:v=>v.toFixed(0)+'%', ilustrativo:false,
      tooltip:'<b>KRI</b> — Key Risk Indicator<br>% de la venta total que depende del canal más grande (hoy: Presencial).<span class="qh">Qué hacer: sobre 60-70% es señal de diversificar activamente — una caída en ese canal golpea todo el negocio.</span>'},
    {id:'endeudamiento', numero:3, titulo:'Ratio de Endeudamiento', fn:ratioEndeudamientoMes, fmt:v=>v.toFixed(2), ilustrativo:false,
      tooltip:'<b>KRI</b> — Key Risk Indicator<br>Pasivo Total ÷ Activo Total. Incluye saldo préstamo bancario real + proveedores.<span class="qh">Qué hacer: valores sobre 0,5-0,6 suelen encender alertas bancarias para nuevos créditos.</span>'},
    {id:'liquidez', numero:4, titulo:'Índice de Liquidez', fn:indiceLiquidezMes, fmt:v=>v.toFixed(2)+'x', ilustrativo:false,
      tooltip:'<b>KRI</b> — Key Risk Indicator<br>Activo Corriente (inventario + caja) ÷ Pasivo Corriente (cuota mes + proveedores).<span class="qh">Qué hacer: por debajo de 1,0 es alerta — revisa flujo de caja antes de comprometer más gasto.</span>'}
  ];

  function renderKriGlassGrid(){
    const grid = document.getElementById('kriGlassGrid');
    const mesRef = getMesReferencia();
    const mesAnteriorRef = Math.max(mesRef-1, 0);
    grid.innerHTML = KRI_DEFS.map(k=>{
      const valorActual = k.fn(mesRef);
      const valorAnterior = k.fn(mesAnteriorRef);
      const subio = valorActual >= valorAnterior;
      const trendHtml = mesRef>0
        ? '<div class="kpi-glass-trend '+(subio?'up':'down')+'">'+(subio?'▲':'▼')+' vs '+MESES_CORTO[mesAnteriorRef]+'</div>'
        : '';
      return '<div class="kri-glass-card">'+
        '<div class="kpi-glass-inner" id="kriFlip-'+k.id+'">'+
          '<div class="kpi-glass-face front" style="position:relative;" onclick="flipKri(\''+k.id+'\')">'+
            '<span class="info-glasses" style="top:12px; right:12px; font-size:15px;" onclick="event.stopPropagation();">👓'+
              '<div class="tooltip-box">'+k.tooltip+'</div>'+
            '</span>'+
            '<div class="kri-glass-tag">KRI #'+k.numero+'</div>'+
            '<div class="kpi-glass-title">'+k.titulo+'</div>'+
            '<div class="kpi-glass-value">'+k.fmt(valorActual)+'</div>'+
            trendHtml+
            (k.ilustrativo ? '<div class="kri-ilustrativo">⚠ Dato ilustrativo — falta módulo Configuración</div>' : '')+
            '<span style="position:absolute; bottom:10px; right:12px; color:var(--muted);">'+FLIP_ICON+'</span>'+
          '</div>'+
          '<div class="kpi-glass-face back" id="kriBack-'+k.id+'" onclick="flipKriBack(\''+k.id+'\')" style="cursor:pointer;"></div>'+
        '</div>'+
      '</div>';
    }).join('');
  }

  window.flipKri = function(id){
    const kdef = KRI_DEFS.find(k=>k.id===id);
    const mesRef = getMesReferencia();
    const desde = Math.max(mesRef-5, 0);
    const meses=[], valores=[];
    for(let i=desde; i<=mesRef; i++){ meses.push(MESES_CORTO[i]); valores.push(kdef.fn(i)); }
    const backEl = document.getElementById('kriBack-'+id);
    backEl.innerHTML =
      '<button class="rank-back-btn" onclick="event.stopPropagation(); flipKriBack(\''+id+'\')">← Volver</button>'+
      '<div class="kpi-glass-title" style="margin-bottom:2px;">'+kdef.titulo+' — 6 meses</div>'+
      buildSparklineSvg(valores, '#B91C1C')+
      '<div style="display:flex; justify-content:space-between; font-size:9px; color:var(--muted); margin-top:2px;">'+
        meses.map(m=>'<span>'+m+'</span>').join('')+
      '</div>';
    document.getElementById('kriFlip-'+id).classList.add('flipped');
  };
  window.flipKriBack = function(id){
    document.getElementById('kriFlip-'+id).classList.remove('flipped');
  };

  renderKriGlassGrid();

  // ==================== FACTURACIÓN: esqueleto de referencia (estructura Nubox/Haulmer) ====================
  const FACTURACION_MENU = [
    {key:'cotizaciones', icon:'📋', label:'Cotizaciones', direct:'ver-cotizaciones', items:[]},
    {key:'notas-venta', icon:'📓', label:'Notas de Venta', direct:'ver-notas-venta', items:[]},
    {key:'ventas', icon:'💲', label:'Ventas', items:[
      {key:'nueva-venta', label:'Nueva Venta'},
      {key:'ventas-electronicas', label:'Ventas Electrónicas'},
      {key:'ventas-manuales', label:'Ventas Manuales'},
      {key:'cesiones', label:'Cesiones'},
      {key:'notificaciones-sii', label:'Notificaciones SII'},
      {key:'nueva-recaudacion', label:'Nueva Recaudación'},
      {key:'recaudaciones-recibidas', label:'Recaudaciones Recibidas'}
    ]},
    {key:'compras', icon:'🛒', label:'Compras', items:[
      {key:'nueva-compra', label:'Nueva Compra'},
      {key:'lista-compras', label:'Compras'},
      {key:'nuevo-pago', label:'Nuevo Pago'},
      {key:'pagos-realizados', label:'Pagos Realizados'}
    ]},
    {key:'libros', icon:'📖', label:'Libros Electrónicos', items:[
      {key:'cierre-periodos', label:'Cierre de Períodos'},
      {key:'libros-electronicos', label:'Libros Electrónicos'},
      {key:'reportes-libros', label:'Reportes'},
      {key:'registros-compra-venta', label:'Registros de Compra y Venta'}
    ]},
    {key:'clientes',     icon:'👥', label:'Clientes',     direct:'ver-clientes',     items:[]},
    {key:'proveedores',  icon:'🏭', label:'Proveedores',  direct:'ver-proveedores',  items:[]},
    {key:'administracion', icon:'📝', label:'Administración', items:[
      {key:'productos-servicios', label:'Productos y Servicios'},
      {key:'folios', label:'Folios'},
      {key:'sucursales', label:'Sucursales'}
    ]},
    {key:'configuracion', icon:'⚙️', label:'Configuración', items:[
      {key:'empresa', label:'Empresa'},
      {key:'correos-clientes', label:'Correos a Clientes'},
      {key:'correos-proveedores', label:'Correos a Proveedores'},
      {key:'documentos-venta', label:'Documentos de Venta'},
      {key:'impuestos-venta', label:'Impuestos de Venta'},
      {key:'impuestos-compra', label:'Impuestos de Compra'},
      {key:'notificaciones', label:'Notificaciones'}
    ]}
  ];

  const FACTURACION_DESC = {
    'ventas': 'Sección raíz: acceso a todo lo relacionado con documentos de venta y cobranza.',
    'nueva-venta': 'Formulario para emitir un documento nuevo: cliente, tipo de documento (Factura Afecta/Exenta, Boleta, Nota de Crédito/Débito), líneas de producto (cantidad, precio, descuento, impuesto, indicación de exención), referencias a otros documentos, y totales (Neto / Exento / IVA / Total).',
    'ventas-electronicas': 'Listado de documentos emitidos, con pestañas por estado: Borrador, En Espera Respuesta SII, Emitido, Rechazado, Anulado. Cada fila permite Enviar a Cliente, Copiar a Nuevo, Crear Nota de Crédito, Anular, Descargar XML, Ver y Adjuntos.',
    'ventas-manuales': 'Registro de ventas que no pasan por el flujo electrónico (documentos físicos o cargados retroactivamente).',
    'cesiones': 'Gestión de facturas cedidas a terceros — factoring de cuentas por cobrar.',
    'notificaciones-sii': 'Alertas y comunicaciones recibidas desde el Servicio de Impuestos Internos sobre los documentos emitidos.',
    'nueva-recaudacion': 'Registro de un cobro recibido de un cliente, para conciliarlo contra las ventas emitidas.',
    'recaudaciones-recibidas': 'Historial de cobros ya recibidos y su estado de conciliación.',
    'compras': 'Sección raíz: acceso a todo lo relacionado con documentos de compra a proveedores.',
    'nueva-compra': 'Registro manual de una factura de proveedor: distribución del IVA, activo fijo, e impuestos adicionales (Ley de Impuestos Específicos: alcoholes, bebidas azucaradas, diesel, artículos de lujo).',
    'lista-compras': 'Listado de compras recibidas: folio, proveedor, montos Exento / Neto / IVA / Total, con estados (Recibido, Agregado al Libro, Rechazado, Sacado del Libro, Recibido en SII) y acciones: Editar, Acuse de Recibo, Rechazar, Ver, Adjuntos.',
    'nuevo-pago': 'Registro de un pago realizado a un proveedor.',
    'pagos-realizados': 'Historial de pagos ya realizados a proveedores.',
    'factoring': 'Gestión de financiamiento de facturas con entidades de factoring — anticipo de cuentas por cobrar.',
    'libros': 'Sección raíz: cierre contable y libros electrónicos exigidos por el SII.',
    'cierre-periodos': 'Cierre contable mensual o anual de los libros de compra y venta.',
    'libros-electronicos': 'Libros de Compra y Venta electrónicos, tal como se envían al SII.',
    'reportes-libros': 'Reportes consolidados derivados de los libros electrónicos.',
    'registros-compra-venta': 'Detalle línea por línea de todos los documentos registrados en el período, base de los libros.',
    'reportes': 'Reportes consolidados de ventas, compras e IVA — vista ejecutiva del período.',
    'administracion': 'Sección raíz: maestros de datos que alimentan todo el módulo de facturación.',
    'clientes': 'Maestro de clientes: RUT, razón social, giro, contacto, dirección, comuna, y si se envía PDF por correo.',
    'proveedores': 'Maestro de proveedores, con los mismos datos que Clientes.',
    'productos-servicios': 'Catálogo de productos y servicios facturables: código, nombre, precio, y tratamiento de IVA (afecto/exento).',
    'folios': 'Administración de los rangos de folios (CAF) autorizados por el SII para cada tipo de documento — sin esto no se puede emitir.',
    'sucursales': 'Puntos de venta o sucursales habilitados para emitir documentos, cada uno con su propio folio si corresponde.',
    'configuracion': 'Sección raíz: parámetros generales de la empresa emisora y de cómo se emiten/envían los documentos.',
    'empresa': 'Datos de la empresa emisora: RUT, razón social, giro, dirección legal, comuna, actividad económica — la ficha que usa el SII para validar cada documento.',
    'correos-clientes': 'Plantilla del correo automático enviado al cliente junto con cada documento: remitente, copia, asunto y mensaje.',
    'correos-proveedores': 'Plantilla del correo enviado a proveedores (ej. acuses de recibo), con opción de dirección de recepción de mercaderías.',
    'documentos-venta': 'Campos opcionales a incluir en los documentos (despacho, prestaciones periódicas, comisiones, vendedor) y cálculos opcionales (descuento global, exenciones especiales).',
    'impuestos-venta': 'Catálogo de impuestos adicionales específicos chilenos aplicables a la venta (alcoholes, bebidas azucaradas, artículos de lujo, pirotecnia) — se activan según el giro del negocio.',
    'impuestos-compra': 'Mismo catálogo de impuestos específicos, pero aplicable a las compras — determina si generan crédito fiscal.',
    'notificaciones': 'Qué eventos disparan notificación (ej: nuevas compras detectadas en el SII no informadas aún al sistema).'
  };

  let facturacionActivo = 'ver-cotizaciones';

  function renderFacturacionMenu(){
    const el = document.getElementById('facturacionSidebarMenu');
    el.innerHTML = FACTURACION_MENU.map(sec=>{
      // Módulos directos (sin sub-items): el header navega directamente, sin acordeón
      if(sec.direct){
        const isActive = facturacionActivo===sec.direct;
        return '<div class="fact-sb-group'+(isActive?' open':'')+'">'+
          '<div class="fact-sb-header'+(isActive?' open':'')+'" style="'+(isActive?'color:var(--violet);background:#EFF6FF;':'')+'" onclick="selectFacturacionItem(\''+sec.direct+'\')">'+
            '<span>'+sec.icon+'</span><span>'+sec.label+'</span>'+
          '</div>'+
        '</div>';
      }
      // Módulos con sub-items: acordeón normal
      const itemsHtml = sec.items.map(it=>
        '<div class="fact-sb-item'+(it.key===facturacionActivo?' active':'')+'" onclick="selectFacturacionItem(\''+it.key+'\')">'+it.label+'</div>'
      ).join('');
      return '<div class="fact-sb-group'+(sec.open?' open':'')+'">'+
        '<div class="fact-sb-header'+(sec.open?' open':'')+'" onclick="toggleFacturacionSection(\''+sec.key+'\')">'+
          '<span>'+sec.icon+'</span><span>'+sec.label+'</span><span class="chev">▸</span>'+
        '</div>'+
        '<div class="fact-sb-items'+(sec.open?' open':'')+'" id="factSection-'+sec.key+'">'+itemsHtml+'</div>'+
      '</div>';
    }).join('');
  }

  window.toggleFacturacionSection = function(key){
    const sec = FACTURACION_MENU.find(s=>s.key===key);
    const yaAbierto = sec.open;
    // Acordeón: cierra todos los demás antes de abrir el nuevo
    FACTURACION_MENU.forEach(s=>s.open=false);
    sec.open = !yaAbierto;
    if(!yaAbierto){ facturacionActivo = null; } // limpia el ítem activo al cambiar de grupo
    renderFacturacionMenu();
  };

  window.selectFacturacionItem = function(key){
    // Los items "nueva-*" abren popup en lugar de cambiar la vista activa
    if(key==='nueva-cotizacion'){ openModal('modalCotizacion'); return; }
    if(key==='nueva-nota-venta'){ openModal('modalNotaVenta'); return; }
    facturacionActivo = key;
    renderFacturacionMenu();
    renderFacturacionContent();
    // asegurar que estemos parados en la vista Facturación
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
    document.getElementById('navFacturacion').classList.add('active');
    document.getElementById('view-caja').style.display = 'none';
    document.getElementById('view-resultados').style.display = 'none';
    document.getElementById('view-egresos').style.display = 'none';
    document.getElementById('view-kpis').style.display = 'none';
    document.getElementById('view-facturacion').style.display = 'block';
    document.getElementById('filterbarCaja').style.display = 'none';
    document.getElementById('topbarTitle').textContent = TOPBAR_TEXT.facturacion.title;
    document.getElementById('topbarSub').textContent = TOPBAR_TEXT.facturacion.sub;
    document.getElementById('facturacionSidebarMenu').style.display = 'block';
    document.getElementById('facturacionCaret').style.transform = 'rotate(180deg)';
  };

  function facturacionItemLabel(key){
    for(const sec of FACTURACION_MENU){
      if(sec.key===key) return sec.label;
      const it = sec.items.find(i=>i.key===key);
      if(it) return it.label;
    }
    return key;
  }

  const COTIZACIONES_DATA = [
    {numero:'COT-0001', cliente:'Comercial Andina SpA', fecha:'05-07-2026', vigencia:'20-07-2026', monto:4500000, estado:'Pendiente'},
    {numero:'COT-0002', cliente:'Tienda Outdoor Temuco', fecha:'02-07-2026', vigencia:'17-07-2026', monto:1200000, estado:'Aceptada'},
    {numero:'COT-0003', cliente:'Distribuidora Sur Ltda.', fecha:'28-06-2026', vigencia:'13-07-2026', monto:2800000, estado:'Vencida'},
    {numero:'COT-0004', cliente:'Colegio San Ignacio (uniformes deportivos)', fecha:'10-07-2026', vigencia:'25-07-2026', monto:6300000, estado:'Pendiente'},
    {numero:'COT-0005', cliente:'Municipalidad de Purén', fecha:'01-07-2026', vigencia:'16-07-2026', monto:980000, estado:'Rechazada'}
  ];
  const COT_ESTADO_STYLE = {
    Pendiente:{bg:'var(--amber-soft)', fg:'var(--amber)'},
    Aceptada:{bg:'var(--green-soft)', fg:'var(--green)'},
    Rechazada:{bg:'var(--red-soft)', fg:'var(--red)'},
    Vencida:{bg:'#F0F0F4', fg:'var(--muted)'}
  };

  function renderCotizacionesContent(){
    const el = document.getElementById('facturacionContent');
    const pendientes = COTIZACIONES_DATA.filter(c=>c.estado==='Pendiente').length;
    el.innerHTML =
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:14px; margin-bottom:6px; flex-wrap:wrap;">'+
        '<h2 style="margin:0;">Cotizaciones</h2>'+
        '<div style="display:flex; gap:10px; align-items:center;">'+
          '<input type="text" id="cotizacionSearch" placeholder="🔍 Buscar por cliente o N° cotización" style="padding:9px 14px; border:1px solid var(--border); border-radius:9px; font-size:12.5px; width:260px; background:#fcfcfd;">'+
          '<div class="btn btn-primary" style="padding:9px 16px; margin:0;" onclick="openModal(\'modalCotizacion\')">+ Cotizar</div>'+
        '</div>'+
      '</div>'+
      '<div class="hint" style="margin-bottom:16px;">'+COTIZACIONES_DATA.length+' cotizaciones registradas — '+pendientes+' pendientes por responder.</div>'+
      '<table>'+
        '<thead><tr><th style="padding-left:0;">N° Cotización</th><th>Cliente</th><th>Fecha</th><th>Vigente hasta</th><th>Monto</th><th>Estado</th><th>Acción</th></tr></thead>'+
        '<tbody id="cotizacionesBody"></tbody>'+
      '</table>';
    renderCotizacionesRows(COTIZACIONES_DATA);
    document.getElementById('cotizacionSearch').addEventListener('input', (e)=>{
      const q = e.target.value.toLowerCase();
      renderCotizacionesRows(COTIZACIONES_DATA.filter(c=> c.cliente.toLowerCase().includes(q) || c.numero.toLowerCase().includes(q)));
    });
  }

  function renderCotizacionesRows(rows){
    const tbody = document.getElementById('cotizacionesBody');
    if(rows.length===0){
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--muted); padding:20px;">Sin resultados para esa búsqueda.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map(c=>{
      const st = COT_ESTADO_STYLE[c.estado];
      return '<tr>'+
        '<td style="padding-left:0; font-weight:600;">'+c.numero+'</td>'+
        '<td>'+c.cliente+'</td>'+
        '<td>'+c.fecha+'</td>'+
        '<td>'+c.vigencia+'</td>'+
        '<td>'+fmtTabla(c.monto)+'</td>'+
        '<td><span style="background:'+st.bg+'; color:'+st.fg+'; font-size:11px; font-weight:700; padding:3px 10px; border-radius:20px;">'+c.estado+'</span></td>'+
        '<td><span style="color:var(--violet); font-weight:600; cursor:pointer;">Ver</span></td>'+
      '</tr>';
    }).join('');
  }

  const NOTAS_VENTA_DATA = [
    {numero:'NV-1001', cliente:'Juan Pérez (venta mostrador)', fecha:'12-07-2026', monto:89990, estado:'Facturada'},
    {numero:'NV-1002', cliente:'María Soto', fecha:'13-07-2026', monto:145000, estado:'Pendiente de facturar'},
    {numero:'NV-1003', cliente:'Tienda Outdoor Temuco', fecha:'13-07-2026', monto:320000, estado:'Facturada'},
    {numero:'NV-1004', cliente:'Pedro Muñoz', fecha:'14-07-2026', monto:59990, estado:'Pendiente de facturar'},
    {numero:'NV-1005', cliente:'Carla Reyes', fecha:'14-07-2026', monto:210000, estado:'Anulada'}
  ];
  const NV_ESTADO_STYLE = {
    'Facturada':{bg:'var(--green-soft)', fg:'var(--green)'},
    'Pendiente de facturar':{bg:'var(--amber-soft)', fg:'var(--amber)'},
    'Anulada':{bg:'#F0F0F4', fg:'var(--muted)'}
  };

  function renderNotasVentaContent(){
    const el = document.getElementById('facturacionContent');
    const pendientes = NOTAS_VENTA_DATA.filter(n=>n.estado==='Pendiente de facturar').length;
    el.innerHTML =
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:14px; margin-bottom:6px; flex-wrap:wrap;">'+
        '<h2 style="margin:0;">Notas de Venta</h2>'+
        '<div style="display:flex; gap:10px; align-items:center;">'+
          '<input type="text" id="notaVentaSearch" placeholder="🔍 Buscar por cliente o N° nota" style="padding:9px 14px; border:1px solid var(--border); border-radius:9px; font-size:12.5px; width:260px; background:#fcfcfd;">'+
          '<div class="btn btn-primary" style="padding:9px 16px; margin:0; white-space:nowrap; background:var(--teal); border-color:var(--teal);" onclick="openModal(\'modalNotaVenta\')">+ Crear Nota de Venta</div>'+
        '</div>'+
      '</div>'+
      '<div class="hint" style="margin-bottom:16px;">Diario de notas de venta ya registradas — '+NOTAS_VENTA_DATA.length+' en total, '+pendientes+' pendientes de facturar.</div>'+
      '<table>'+
        '<thead><tr><th style="padding-left:0;">N° Nota</th><th>Cliente</th><th>Fecha</th><th>Monto</th><th>Estado</th><th>Acción</th></tr></thead>'+
        '<tbody id="notasVentaBody"></tbody>'+
      '</table>';
    renderNotasVentaRows(NOTAS_VENTA_DATA);
    document.getElementById('notaVentaSearch').addEventListener('input', (e)=>{
      const q = e.target.value.toLowerCase();
      renderNotasVentaRows(NOTAS_VENTA_DATA.filter(n=> n.cliente.toLowerCase().includes(q) || n.numero.toLowerCase().includes(q)));
    });
  }

  function renderNotasVentaRows(rows){
    const tbody = document.getElementById('notasVentaBody');
    if(rows.length===0){
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--muted); padding:20px;">Sin resultados para esa búsqueda.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map(n=>{
      const st = NV_ESTADO_STYLE[n.estado];
      return '<tr>'+
        '<td style="padding-left:0; font-weight:600;">'+n.numero+'</td>'+
        '<td>'+n.cliente+'</td>'+
        '<td>'+n.fecha+'</td>'+
        '<td>'+fmtTabla(n.monto)+'</td>'+
        '<td><span style="background:'+st.bg+'; color:'+st.fg+'; font-size:11px; font-weight:700; padding:3px 10px; border-radius:20px; white-space:nowrap;">'+n.estado+'</span></td>'+
        '<td><span style="color:var(--violet); font-weight:600; cursor:pointer;">Ver</span></td>'+
      '</tr>';
    }).join('');
  }

  function renderContactosTable(lista, tipo){
    const el = document.getElementById('facturacionContent');
    const rol = CONFIG_EMPRESA.usuarioActual.role;
    const puedeVer    = ['gerente','admin','vendedor'].includes(rol);
    const puedeAgregar = puedeVer;
    const puedeEditar  = isGerente();

    if(!puedeVer){
      el.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--muted);">
        <div style="font-size:48px;margin-bottom:16px;">🔒</div>
        <div style="font-size:18px;font-weight:700;margin-bottom:8px;">Acceso restringido</div>
        <div style="font-size:13px;">Solo Gerente, Administrador y Vendedor pueden ver este módulo.</div>
      </div>`;
      return;
    }

    const esCliente = tipo==='clientes';
    const icon = esCliente ? '👥' : '🏭';
    const titulo = esCliente ? 'Clientes' : 'Proveedores';
    const btnLabel = esCliente ? '+ Agregar Cliente' : '+ Agregar Proveedor';
    const modalKey = esCliente ? 'modalAgregarCliente' : 'modalAgregarProveedor';
    const busqId = esCliente ? 'clieBusq' : 'provBusq';

    const editBtn = c => puedeEditar
      ? `<button onclick="alert('Editar ${c.razonSocial}')" style="padding:4px 10px;border:1px solid var(--border);border-radius:7px;background:#fff;font-size:11.5px;font-weight:600;cursor:pointer;" title="Solo Gerente puede editar">✏️</button>`
      : `<span title="Se requiere rol Gerente para editar" style="font-size:11px;color:#CBD5E1;padding:4px 8px;display:inline-block;">🔒</span>`;

    const rows = lista.map(c=>`
      <tr>
        <td style="font-size:13px; font-weight:700;">${c.razonSocial}</td>
        <td style="font-size:12.5px; color:var(--muted);">${c.nombreFantasia}</td>
        <td style="font-family:var(--mono); font-size:12px;">${c.rut}</td>
        <td style="font-size:12px; color:var(--muted);">${c.direccion}</td>
        <td style="font-size:12px;"><a href="mailto:${c.email}" style="color:var(--violet); text-decoration:none;">${c.email}</a></td>
        <td style="font-size:12px;">${c.responsable}</td>
        <td style="font-size:12px; font-family:var(--mono);">${c.celular}</td>
        <td>${editBtn(c)}</td>
      </tr>`).join('') || `<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--muted);">Sin registros</td></tr>`;

    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
        <div>
          <div style="font-size:11px; font-weight:700; color:var(--violet); text-transform:uppercase; letter-spacing:.06em; margin-bottom:4px;">COMERCIAL</div>
          <div style="font-size:22px; font-weight:800;">${icon} ${titulo}</div>
          <div style="font-size:13px; color:var(--muted); margin-top:2px;">${lista.length} registro${lista.length!==1?'s':''} · Gestiona tus ${titulo.toLowerCase()} y su información de contacto</div>
        </div>
        ${puedeAgregar ? `<button class="inv-btn green" onclick="openModal('${modalKey}');renderModalContacto('${tipo}')">${btnLabel}</button>` : ''}
      </div>
      <div style="display:flex; gap:10px; margin-bottom:16px;">
        <div class="inv-search-field inv-search-main">
          <span class="inv-search-icon">🔍</span>
          <input class="inv-search-input" id="${busqId}" placeholder="Buscar por nombre, RUT, responsable…" oninput="filtrarContactos('${tipo}',this.value)">
        </div>
      </div>
      <div style="overflow-x:auto;">
        <table class="dsc-table" id="tablaContactos-${tipo}">
          <thead><tr>
            <th>Razón Social</th><th>Nombre Fantasía</th><th>RUT</th>
            <th>Dirección</th><th>Email</th><th>Responsable</th><th>Celular</th><th></th>
          </tr></thead>
          <tbody id="tbodyContactos-${tipo}">${rows}</tbody>
        </table>
      </div>`;
  }

  window.filtrarContactos = function(tipo, q){
    const lista = tipo==='clientes' ? CLIENTES_MOCK : PROVEEDORES_MOCK;
    const filtrada = q ? lista.filter(c=>
      c.razonSocial.toLowerCase().includes(q.toLowerCase()) ||
      c.rut.includes(q) ||
      c.responsable.toLowerCase().includes(q.toLowerCase()) ||
      c.email.toLowerCase().includes(q.toLowerCase())
    ) : lista;
    const tbody = document.getElementById('tbodyContactos-'+tipo);
    if(!tbody) return;
    tbody.innerHTML = filtrada.map(c=>`
      <tr>
        <td style="font-size:13px; font-weight:700;">${c.razonSocial}</td>
        <td style="font-size:12.5px; color:var(--muted);">${c.nombreFantasia}</td>
        <td style="font-family:var(--mono); font-size:12px;">${c.rut}</td>
        <td style="font-size:12px; color:var(--muted);">${c.direccion}</td>
        <td style="font-size:12px;"><a href="mailto:${c.email}" style="color:var(--violet);text-decoration:none;">${c.email}</a></td>
        <td style="font-size:12px;">${c.responsable}</td>
        <td style="font-size:12px; font-family:var(--mono);">${c.celular}</td>
        <td>${isGerente()?`<button onclick="alert('Editar ${c.razonSocial}')" style="padding:4px 10px;border:1px solid var(--border);border-radius:7px;background:#fff;font-size:11.5px;font-weight:600;cursor:pointer;">✏️</button>`:'<span style="font-size:11px;color:#CBD5E1;padding:4px 8px;display:inline-block;" title="Solo Gerente puede editar">🔒</span>'}</td>
      </tr>`).join('') || `<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--muted);">Sin resultados</td></tr>`;
  };

  window.renderModalContacto = function(tipo){
    const esCliente = tipo==='clientes';
    const id = esCliente ? 'modalAgregarCliente' : 'modalAgregarProveedor';
    const el = document.getElementById(id+'Body');
    if(el) el.innerHTML = `
      <div class="cp-grid3">
        <div class="cp-field" style="grid-column:span 2;">
          <label>Razón Social</label>
          <input id="${tipo}RazSoc" placeholder="Ej: Distribuidora Andes Sur Ltda.">
        </div>
        <div class="cp-field">
          <label>Nombre Fantasía</label>
          <input id="${tipo}NomFan" placeholder="Ej: Andes Sur">
        </div>
      </div>
      <div class="cp-grid3">
        <div class="cp-field">
          <label>RUT</label>
          <input id="${tipo}Rut" placeholder="76.543.210-9" style="font-family:var(--mono);">
        </div>
        <div class="cp-field">
          <label>Responsable</label>
          <input id="${tipo}Resp" placeholder="Nombre de contacto">
        </div>
        <div class="cp-field">
          <label>Celular</label>
          <input id="${tipo}Cel" placeholder="+56 9 1234 5678" style="font-family:var(--mono);">
        </div>
      </div>
      <div class="cp-field">
        <label>Dirección</label>
        <input id="${tipo}Dir" placeholder="Av. Ejemplo 123, Ciudad">
      </div>
      <div class="cp-field">
        <label>Email</label>
        <input id="${tipo}Email" type="email" placeholder="contacto@empresa.cl">
      </div>`;
  };

  window.guardarContacto = function(tipo){
    const esCliente = tipo==='clientes';
    const get = suf => document.getElementById(tipo+suf)?.value.trim()||'';
    const razonSocial = get('RazSoc');
    if(!razonSocial){ alert('Ingresa la Razón Social'); return; }
    const nuevo = {
      id: (esCliente?'C':'P')+String((esCliente?CLIENTES_MOCK:PROVEEDORES_MOCK).length+1).padStart(3,'0'),
      razonSocial, nombreFantasia:get('NomFan'), rut:get('Rut'),
      direccion:get('Dir'), email:get('Email'), responsable:get('Resp'), celular:get('Cel')
    };
    if(esCliente) CLIENTES_MOCK.push(nuevo); else PROVEEDORES_MOCK.push(nuevo);
    closeModal(esCliente?'modalAgregarCliente':'modalAgregarProveedor');
    renderContactosTable(esCliente?CLIENTES_MOCK:PROVEEDORES_MOCK, tipo);
    const toast=document.createElement('div');
    toast.style.cssText='position:fixed;bottom:32px;right:32px;background:#16A34A;color:#fff;padding:12px 20px;border-radius:12px;font-size:14px;font-weight:700;z-index:9999;box-shadow:0 4px 20px #0004;';
    toast.textContent=`✅ ${razonSocial} agregado`;
    document.body.appendChild(toast); setTimeout(()=>toast.remove(),3000);
  };

  function renderFacturacionContent(){
    if(facturacionActivo==='cotizaciones'||facturacionActivo==='ver-cotizaciones'){ renderCotizacionesContent(); return; }
    if(facturacionActivo==='notas-venta'||facturacionActivo==='ver-notas-venta'){ renderNotasVentaContent(); return; }
    if(facturacionActivo==='ver-clientes'||facturacionActivo==='clientes'){ renderContactosTable(CLIENTES_MOCK,'clientes'); return; }
    if(facturacionActivo==='ver-proveedores'||facturacionActivo==='proveedores'){ renderContactosTable(PROVEEDORES_MOCK,'proveedores'); return; }
    const el = document.getElementById('facturacionContent');
    const label = facturacionItemLabel(facturacionActivo);
    const desc = FACTURACION_DESC[facturacionActivo] || 'Sin descripción todavía.';
    el.innerHTML =
      '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px; margin-bottom:14px;">'+
        '<h2 style="margin:0;">'+label+'</h2>'+
        '<span style="background:var(--amber-soft); color:var(--amber); font-size:10.5px; font-weight:800; padding:4px 10px; border-radius:20px; white-space:nowrap;">🚧 Pendiente de construir</span>'+
      '</div>'+
      '<div style="border:1px dashed var(--border); border-radius:12px; padding:18px 20px; background:#FAFAFB;">'+
        '<div class="hint" style="margin:0; line-height:1.6;">'+desc+'</div>'+
      '</div>'+
      '<div class="hint" style="margin-top:16px;">📎 Referencia: pantalla equivalente en el sistema real de facturación (Nubox/Haulmer) usado hoy en Clínica Jánica.</div>';
  }

  // Abrir cotizaciones por defecto
  FACTURACION_MENU[0].open = true;
  renderFacturacionMenu();
  renderFacturacionContent();

  // ==================== MODALES: Cotización y Nota de Venta ====================
  const PRECIOS_PRODUCTOS = {
    'Zapatilla Trail Pucón': 49990,
    'Bota Trekking Araucanía': 89990,
    'Chaqueta Cortavientos': 59990,
    'Mochila 20L': 35990,
    'Polerón Merino': 44990,
    'Pantalón Trekking': 39990
  };

  let cotProductos = [];
  let cotDescuentos = [];
  let nvProductos = [];
  let cotNextNum = 5101;
  let nvNextNum = 1006;

  function openModal(id){
    const today = new Date();
    const fmtDate = d => d.toLocaleDateString('es-CL', {day:'2-digit', month:'long', year:'numeric'});
    const e = CONFIG_EMPRESA;
    // Sincronizar encabezado de empresa desde CONFIG_EMPRESA
    ['cotEmpNombre','nvEmpNombre'].forEach(elId=>{
      const el = document.getElementById(elId);
      if(el) el.textContent = e.name;
    });
    ['cotEmpMeta','nvEmpMeta'].forEach(elId=>{
      const el = document.getElementById(elId);
      if(el) el.innerHTML = `${e.giro}<br>🏢 ${e.direccion}, ${e.ciudad}`;
    });
    // Sincronizar RUT en badge
    ['cotRutBadge','nvRutBadge'].forEach(elId=>{
      const el = document.getElementById(elId);
      if(el) el.textContent = 'R.U.T.: '+e.rut;
    });
    // Sincronizar datos bancarios en cotización
    const bancosEl = document.getElementById('cotBancosGrid');
    if(bancosEl){
      bancosEl.innerHTML = e.bancos.map(b=>`
        <div class="cot-bank-card">
          <h4>${b.name}</h4>
          <p>${b.tipo}: ${b.numero}<br>Razón Social: ${b.titular}<br>RUT: ${b.rut}<br>Email: ${b.email}</p>
        </div>
      `).join('');
    }
    if(id==='modalCotizacion'){
      document.getElementById('cotFechaEmision').textContent = fmtDate(today);
      document.getElementById('cotNumero').textContent = 'N° '+cotNextNum;
      cotProductos=[]; cotDescuentos=[];
      renderCotProductoBody();
      document.getElementById('cotDescuentosList').innerHTML='';
      recalcCotVencimiento();
    }
    if(id==='modalNotaVenta'){
      document.getElementById('nvFechaEmision').textContent = fmtDate(today);
      document.getElementById('nvNumero').textContent = 'N° NV-'+(999+nvNextNum);
      nvProductos=[];
      renderNVProductoBody();
    }
    document.getElementById(id).classList.add('open');
  }
  window.openModal = openModal;

  function closeModal(id){
    document.getElementById(id).classList.remove('open');
    // After closing edit user modal, refresh RRHH list if that view is active
    if(id === 'modalEditarUsuario') {
      var cv = (document.querySelector('.view.active') || {}).id || '';
      if(cv === 'view-rrhh' && typeof renderRRHH === 'function') {
        setTimeout(function(){ renderRRHH(); }, 30);
      }
    }
  }
  window.closeModal = closeModal;

  function recalcCotVencimiento(){
    const dias = parseInt(document.getElementById('cotVencimientoDias').value)||30;
    const unidad = document.getElementById('cotVencimientoUnidad').value;
    const today = new Date();
    const venc = new Date(today);
    venc.setDate(venc.getDate() + (unidad==='semanas' ? dias*7 : dias));
    document.getElementById('cotFechaVencimiento').textContent =
      venc.toLocaleDateString('es-CL', {day:'2-digit', month:'long', year:'numeric'});
  }
  window.recalcCotVencimiento = recalcCotVencimiento;

  function fmtCLP(n){ return '$' + Math.round(n||0).toLocaleString('es-CL'); }

  function recalcCotResumen(){
    let neto = cotProductos.reduce((s,p)=>s+p.total, 0);
    // aplicar descuentos/cargos
    cotDescuentos.forEach(d=>{
      if(d.tipo==='desc') neto = neto * (1 - d.pct/100);
      else neto = neto * (1 + d.pct/100);
    });
    const iva = neto * 0.19;
    const total = neto + iva;
    document.getElementById('cotResMneto').textContent = fmtCLP(neto);
    document.getElementById('cotResSubtotal').textContent = fmtCLP(neto);
    document.getElementById('cotResIva').textContent = fmtCLP(iva);
    document.getElementById('cotResTotal').textContent = fmtCLP(total);
  }

  function renderCotProductoBody(){
    const tbody = document.getElementById('cotProductoBody');
    if(cotProductos.length===0){
      tbody.innerHTML='<tr><td colspan="6" class="cot-product-empty">Sin productos agregados todavía.</td></tr>';
    } else {
      tbody.innerHTML = cotProductos.map((p,i)=>
        '<tr><td>'+(i+1)+'</td><td>'+p.desc+'</td>'+
        '<td style="text-align:right;">'+p.qty+'</td>'+
        '<td style="text-align:right; font-family:var(--mono);">'+fmtCLP(p.precio)+'</td>'+
        '<td style="text-align:right; font-family:var(--mono); font-weight:700;">'+fmtCLP(p.total)+'</td>'+
        '<td><span style="color:var(--red); cursor:pointer; font-weight:700;" onclick="eliminarProductoCot('+i+')">×</span></td></tr>'
      ).join('');
    }
    recalcCotResumen();
  }

  window.agregarProductoCot = function(){
    const sel = document.getElementById('cotProductoSelect');
    const desc = sel.value || 'Producto personalizado';
    const qty = parseInt(document.getElementById('cotCantidad').value)||1;
    const rawPrecio = document.getElementById('cotPrecioUnit').value;
    let precio = rawPrecio ? parseInt(rawPrecio.replace(/[^\d]/g,'')) : (PRECIOS_PRODUCTOS[desc]||0);
    if(!precio && PRECIOS_PRODUCTOS[sel.value]) precio = PRECIOS_PRODUCTOS[sel.value];
    cotProductos.push({desc, qty, precio, total:qty*precio});
    renderCotProductoBody();
    document.getElementById('cotProductoSelect').value='';
    document.getElementById('cotCantidad').value='1';
    document.getElementById('cotPrecioUnit').value='';
  };

  window.eliminarProductoCot = function(i){
    cotProductos.splice(i,1);
    renderCotProductoBody();
  };

  window.agregarDescuentoCot = function(){
    const desc = document.getElementById('cotDescuentoDesc').value||'Descuento';
    const tipo = document.getElementById('cotDescuentoTipo').value;
    const pct = parseFloat(document.getElementById('cotDescuentoPct').value)||0;
    if(!pct) return;
    cotDescuentos.push({desc, tipo, pct});
    const el = document.getElementById('cotDescuentosList');
    el.innerHTML = cotDescuentos.map((d,i)=>
      '<div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:#F5F5F8; border-radius:8px; margin-top:6px; font-size:12.5px;">'+
      '<span>'+(d.tipo==='desc'?'↓':'↑')+' '+d.desc+' · '+d.pct+'%</span>'+
      '<span style="color:var(--red); cursor:pointer; font-weight:700;" onclick="eliminarDescuentoCot('+i+')">×</span></div>'
    ).join('');
    document.getElementById('cotDescuentoDesc').value='';
    document.getElementById('cotDescuentoPct').value='';
    recalcCotResumen();
  };

  window.eliminarDescuentoCot = function(i){
    cotDescuentos.splice(i,1);
    document.getElementById('cotDescuentosList').innerHTML = cotDescuentos.map((d,i)=>
      '<div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:#F5F5F8; border-radius:8px; margin-top:6px; font-size:12.5px;">'+
      '<span>'+(d.tipo==='desc'?'↓':'↑')+' '+d.desc+' · '+d.pct+'%</span>'+
      '<span style="color:var(--red); cursor:pointer; font-weight:700;" onclick="eliminarDescuentoCot('+i+')">×</span></div>'
    ).join('');
    recalcCotResumen();
  };

  window.generarCotizacion = function(){
    if(cotProductos.length===0){alert('Agrega al menos un producto antes de generar.'); return;}
    const cliente = document.getElementById('cotRazonSocial').value||'Cliente no especificado';
    const neto = cotProductos.reduce((s,p)=>s+p.total,0);
    const total = neto*1.19;
    COTIZACIONES_DATA.unshift({
      numero:'COT-'+String(cotNextNum).padStart(4,'0'),
      cliente, fecha:new Date().toLocaleDateString('es-CL'),
      vigencia: document.getElementById('cotFechaVencimiento').textContent,
      monto:Math.round(total), estado:'Pendiente'
    });
    cotNextNum++;
    cotProductos=[]; cotDescuentos=[];
    closeModal('modalCotizacion');
    facturacionActivo='ver-cotizaciones';
    renderFacturacionMenu();
    renderFacturacionContent();
  };
  window.generarCotizacion = generarCotizacion;

  // ---- Nota de Venta ----
  function recalcNVResumen(){
    const neto = nvProductos.reduce((s,p)=>s+p.total,0);
    const iva = neto*0.19;
    document.getElementById('nvResMneto').textContent = fmtCLP(neto);
    document.getElementById('nvResIva').textContent = fmtCLP(iva);
    document.getElementById('nvResTotal').textContent = fmtCLP(neto+iva);
  }

  function renderNVProductoBody(){
    const tbody = document.getElementById('nvProductoBody');
    if(nvProductos.length===0){
      tbody.innerHTML='<tr><td colspan="6" class="cot-product-empty">Sin productos agregados.</td></tr>';
    } else {
      tbody.innerHTML = nvProductos.map((p,i)=>
        '<tr><td>'+(i+1)+'</td><td>'+p.desc+'</td>'+
        '<td style="text-align:right;">'+p.qty+'</td>'+
        '<td style="text-align:right; font-family:var(--mono);">'+fmtCLP(p.precio)+'</td>'+
        '<td style="text-align:right; font-family:var(--mono); font-weight:700;">'+fmtCLP(p.total)+'</td>'+
        '<td><span style="color:var(--red); cursor:pointer; font-weight:700;" onclick="eliminarProductoNV('+i+')">×</span></td></tr>'
      ).join('');
    }
    recalcNVResumen();
  }

  window.agregarProductoNV = function(){
    const sel = document.getElementById('nvProductoSelect');
    const desc = sel.value||'Producto';
    const qty = parseInt(document.getElementById('nvCantidad').value)||1;
    const rawPrecio = document.getElementById('nvPrecioUnit').value;
    let precio = rawPrecio ? parseInt(rawPrecio.replace(/[^\d]/g,'')) : (PRECIOS_PRODUCTOS[desc]||0);
    nvProductos.push({desc, qty, precio, total:qty*precio});
    renderNVProductoBody();
    document.getElementById('nvProductoSelect').value='';
    document.getElementById('nvCantidad').value='1';
    document.getElementById('nvPrecioUnit').value='';
  };

  window.eliminarProductoNV = function(i){
    nvProductos.splice(i,1);
    renderNVProductoBody();
  };

  window.generarNotaVenta = function(){
    if(nvProductos.length===0){alert('Agrega al menos un producto.'); return;}
    const cliente = document.getElementById('nvNombre').value||'Cliente';
    const neto = nvProductos.reduce((s,p)=>s+p.total,0);
    NOTAS_VENTA_DATA.unshift({
      numero:'NV-'+String(999+nvNextNum).padStart(4,'0'),
      cliente, fecha:new Date().toLocaleDateString('es-CL'),
      monto:Math.round(neto*1.19), estado:'Pendiente de facturar'
    });
    nvNextNum++;
    nvProductos=[];
    closeModal('modalNotaVenta');
    facturacionActivo='ver-notas-venta';
    renderFacturacionMenu();
    renderFacturacionContent();
  };

  // ===================== DATE RANGE PICKER (Caja filterbar) =====================
  const DR_MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const DR_DOWS  = ['Lu','Ma','Mi','Ju','Vi','Sa','Do'];

  let drState = {
    baseYear:  new Date().getFullYear(),
    baseMonth: new Date().getMonth(),   // mes del calendario izquierdo
    selStart:  null,  // Date | null
    selEnd:    null,  // Date | null
    hovering:  null,  // Date | null (para highlight en tiempo real)
    applied:   false,
  };

  function drISODate(d){ return d.toISOString().split('T')[0]; }
  function drSameDay(a,b){ return a && b && drISODate(a)===drISODate(b); }
  function drBetween(d,a,b){
    if(!a||!b) return false;
    const [lo,hi] = a<=b ? [a,b] : [b,a];
    return d>lo && d<hi;
  }

  function drRenderCal(containerId, year, month){
    const el = document.getElementById(containerId);
    if(!el) return;
    const today = new Date(); today.setHours(0,0,0,0);
    const firstDay = new Date(year, month, 1);
    const lastDay  = new Date(year, month+1, 0);
    // lunes=0 … domingo=6
    let startDow = (firstDay.getDay()+6)%7;

    const {selStart, selEnd, hovering} = drState;
    const endRef = selEnd || hovering;

    let html = `
      <div class="dr-cal-header">
        ${containerId==='drCal0'
          ? `<button class="dr-cal-nav" onclick="drNav(-1)">‹</button>`
          : `<div style="width:26px;"></div>`}
        <div class="dr-cal-title">${DR_MESES[month]} ${year}</div>
        ${containerId==='drCal1'
          ? `<button class="dr-cal-nav" onclick="drNav(1)">›</button>`
          : `<div style="width:26px;"></div>`}
      </div>
      <div class="dr-grid">
        ${DR_DOWS.map(d=>`<div class="dr-dow">${d}</div>`).join('')}
        ${Array(startDow).fill('<div class="dr-day dr-empty"></div>').join('')}`;

    for(let d=1; d<=lastDay.getDate(); d++){
      const cur = new Date(year, month, d);
      const isToday   = drSameDay(cur, today);
      const isStart   = drSameDay(cur, selStart);
      const isEnd     = endRef && drSameDay(cur, endRef);
      const inRange   = selStart && endRef && drBetween(cur,
        selStart<=endRef?selStart:endRef,
        selStart<=endRef?endRef:selStart);
      let cls = 'dr-day';
      if(isToday)  cls += ' dr-today';
      if(isStart)  cls += ' dr-sel-start';
      if(isEnd && !drSameDay(selStart,endRef)) cls += ' dr-sel-end';
      if(inRange)  cls += ' dr-in-range';
      html += `<div class="${cls}" onclick="drClickDay(${year},${month},${d})" onmouseenter="drHover(${year},${month},${d})">${d}</div>`;
    }
    html += '</div>';
    el.innerHTML = html;
  }

  function drRenderBoth(){
    const {baseYear, baseMonth} = drState;
    drRenderCal('drCal0', baseYear, baseMonth);
    let m2 = baseMonth+1, y2 = baseYear;
    if(m2>11){ m2=0; y2++; }
    drRenderCal('drCal1', y2, m2);
  }

  window.drNav = function(dir){
    drState.baseMonth += dir;
    if(drState.baseMonth > 11){ drState.baseMonth=0; drState.baseYear++; }
    if(drState.baseMonth < 0) { drState.baseMonth=11; drState.baseYear--; }
    drRenderBoth();
  };

  window.drClickDay = function(y,m,d){
    const clicked = new Date(y,m,d);
    if(!drState.selStart || (drState.selStart && drState.selEnd)){
      drState.selStart = clicked;
      drState.selEnd   = null;
      drState.hovering = null;
    } else {
      if(clicked < drState.selStart){
        drState.selEnd   = drState.selStart;
        drState.selStart = clicked;
      } else {
        drState.selEnd = clicked;
      }
      drState.hovering = null;
    }
    drRenderBoth();
  };

  window.drHover = function(y,m,d){
    if(drState.selStart && !drState.selEnd){
      drState.hovering = new Date(y,m,d);
      drRenderBoth();
    }
  };

  window.drToggle = function(){
    const panel = document.getElementById('drPanel');
    const input = document.getElementById('drInput');
    const isOpen = panel.classList.contains('open');
    if(!isOpen){
      // posicionar el panel: si hay poco espacio a la derecha, abrir hacia la izquierda
      panel.style.left = '';
      panel.style.right = '';
      drRenderBoth();
      panel.classList.add('open');
      input.classList.add('open');
      // ajuste horizontal
      const rect = panel.getBoundingClientRect();
      if(rect.right > window.innerWidth - 20){
        panel.style.left  = 'auto';
        panel.style.right = '0';
      }
    } else {
      panel.classList.remove('open');
      input.classList.remove('open');
    }
  };

  window.drApply = function(){
    drState.applied = true;
    const panel = document.getElementById('drPanel');
    const input = document.getElementById('drInput');
    panel.classList.remove('open');
    input.classList.remove('open');
    drUpdateDisplay();
  };

  window.drClear = function(){
    drState.selStart = null;
    drState.selEnd   = null;
    drState.hovering = null;
    drState.applied  = false;
    drUpdateDisplay();
    const panel = document.getElementById('drPanel');
    const input = document.getElementById('drInput');
    panel.classList.remove('open');
    input.classList.remove('open');
  };

  function drUpdateDisplay(){
    const el = document.getElementById('drDisplay');
    if(!el) return;
    const {selStart, selEnd, applied} = drState;
    if(applied && selStart && selEnd){
      const fmt = d => d.toLocaleDateString('es-CL',{day:'2-digit',month:'short',year:'numeric'});
      el.textContent = `${fmt(selStart)}  →  ${fmt(selEnd)}`;
      document.getElementById('drInput').style.borderColor = 'var(--violet)';
    } else if(applied && selStart){
      const fmt = d => d.toLocaleDateString('es-CL',{day:'2-digit',month:'short',year:'numeric'});
      el.textContent = fmt(selStart);
      document.getElementById('drInput').style.borderColor = 'var(--violet)';
    } else {
      el.textContent = 'Todas las fechas';
      document.getElementById('drInput').style.borderColor = '';
    }
  }

  // Cierra el panel al hacer click fuera
  document.addEventListener('click', e=>{
    const wrap = document.getElementById('drWrap');
    if(wrap && !wrap.contains(e.target)){
      document.getElementById('drPanel')?.classList.remove('open');
      document.getElementById('drInput')?.classList.remove('open');
    }
  });

  // Panel usa flex-wrap para los dos calendarios + footer
  document.addEventListener('DOMContentLoaded', ()=>{
    const panel = document.getElementById('drPanel');
    if(panel) panel.style.flexWrap = 'wrap';
  });

  // Cerrar modal con Escape
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeModal('modalCotizacion'); closeModal('modalNotaVenta'); closeModal('modalCredito'); closeModal('modalDescuentoManual'); closeModal('modalEditarUsuario'); closeModal('modalNuevoUsuario'); closeModal('modalFiniquito'); } });

  // ── HAMBURGUESA MÓVIL ──────────────────────────────
  function toggleMobSidebar(){
    const sb  = document.getElementById('appSidebar');
    const ov  = document.getElementById('mob-overlay');
    const btn = document.getElementById('mob-menu-btn');
    const open = sb.classList.toggle('mob-open');
    ov.style.display  = open ? 'block' : 'none';
    btn.textContent   = open ? '✕' : '☰';
  }
  // Cerrar sidebar al hacer clic en un item del menú (en móvil)
  document.querySelectorAll('.nav-item').forEach(item=>{
    item.addEventListener('click', ()=>{
      if(window.innerWidth <= 768){
        const sb  = document.getElementById('appSidebar');
        const ov  = document.getElementById('mob-overlay');
        const btn = document.getElementById('mob-menu-btn');
        sb.classList.remove('mob-open');
        ov.style.display = 'none';
        btn.textContent  = '☰';
      }
    });
  });








  // ── CALENDARIO RRHH ──────────────────────────────────────────────────────
  let _rrhhCalYear  = new Date().getFullYear();
  let _rrhhCalMonth = new Date().getMonth();

  const FERIADOS_CL = {
    '2026-01-01':'Año Nuevo','2026-04-03':'Viernes Santo','2026-04-04':'Sábado Santo',
    '2026-05-01':'Día del Trabajo','2026-05-21':'Glorias Navales','2026-06-29':'San Pedro y San Pablo',
    '2026-07-16':'Virgen del Carmen','2026-08-15':'Asunción de la Virgen',
    '2026-09-18':'Independencia de Chile','2026-09-19':'Glorias del Ejército',
    '2026-10-12':'Encuentro de dos mundos','2026-10-31':'Día Iglesias Evangélicas',
    '2026-11-01':'Día de Todos los Santos','2026-12-08':'Inmaculada Concepción','2026-12-25':'Navidad',
    '2025-01-01':'Año Nuevo','2025-04-18':'Viernes Santo','2025-04-19':'Sábado Santo',
    '2025-05-01':'Día del Trabajo','2025-05-21':'Glorias Navales',
    '2025-09-18':'Independencia de Chile','2025-09-19':'Glorias del Ejército','2025-12-25':'Navidad'
  };

  function rrhhGetEventos(year, month) {
    const mapa = {};
    const COLORES = {vacaciones:'#3B82F6',permiso:'#F59E0B',mediaMañana:'#F59E0B',
      mediaTarde:'#F59E0B',diaCompleto:'#F59E0B',luto:'#8B5CF6',horasExtra:'#10B981',licencia:'#EF4444'};
    USUARIOS_MOCK.filter(function(u){ return u.activo; }).forEach(function(u) {
      const solic = u.solicitudesRRHH || [];
      solic.filter(function(s){ return s.estado !== 'rechazado'; }).forEach(function(s) {
        const f = s.fecha ? s.fecha.substring(0,10) : null;
        if(!f) return;
        const d = new Date(f + 'T12:00:00');
        if(d.getFullYear()===year && d.getMonth()===month) {
          if(!mapa[f]) mapa[f] = [];
          mapa[f].push({ name: u.name.split(' ')[0], tipo: s.tipo,
            color: COLORES[s.tipo]||'#9CA3AF', estado: s.estado, detalle: s.detalle });
        }
        if((s.tipo==='vacaciones' || s.tipo==='licencia') && s.detalle) {
          var m2 = s.detalle.match(/(\d{4}-\d{2}-\d{2}) al (\d{4}-\d{2}-\d{2})/);
          if(m2) {
            var cur = new Date(m2[1]+'T12:00:00'), to = new Date(m2[2]+'T12:00:00');
            while(cur <= to) {
              if(cur.getFullYear()===year && cur.getMonth()===month) {
                var key = cur.toISOString().substring(0,10);
                if(!mapa[key]) mapa[key]=[];
                var ya = mapa[key].some(function(e){ return e.name===u.name.split(' ')[0]; });
                if(!ya) mapa[key].push({ name:u.name.split(' ')[0], tipo:s.tipo,
                  color:COLORES[s.tipo]||'#9CA3AF', estado:s.estado, detalle:s.detalle });
              }
              cur.setDate(cur.getDate()+1);
            }
          }
        }
      });
    });
    return mapa;
  }

  function renderRRHHCalendar() {
    var cal = document.getElementById('rrhhCalGrid');
    var tit = document.getElementById('rrhhCalTitle');
    if(!cal || !tit) return;
    var y = _rrhhCalYear, m = _rrhhCalMonth;
    var MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var DOWS = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
    tit.textContent = MESES[m] + ' ' + y;

    var eventos = rrhhGetEventos(y, m);
    var hoy = new Date(); hoy.setHours(0,0,0,0);
    var primerDia = new Date(y, m, 1);
    var diasMes = new Date(y, m+1, 0).getDate();
    var dow = primerDia.getDay(); // 0=dom
    var offset = dow === 0 ? 6 : dow - 1; // lunes=0

    var html = DOWS.map(function(d){ return '<div class="rrhh-cal-dow">'+d+'</div>'; }).join('');
    for(var i=0;i<offset;i++) html += '<div class="rrhh-cal-day empty"></div>';

    var activosIds = USUARIOS_MOCK.filter(function(u){ return u.activo; }).map(function(u){ return u.name.split(' ')[0]; });

    for(var d=1; d<=diasMes; d++) {
      var fechaStr = y + '-' + String(m+1).padStart(2,'0') + '-' + String(d).padStart(2,'0');
      var fecha = new Date(y, m, d);
      var esDom = fecha.getDay()===0;
      var esSab = fecha.getDay()===6;
      var esFeriado = !!FERIADOS_CL[fechaStr];
      var esHoy = fecha.getTime()===hoy.getTime();
      var evs = eventos[fechaStr] || [];

      var cls = 'rrhh-cal-day';
      if(esDom || esSab) cls += ' domingo';
      if(esFeriado) cls += ' cerrado';
      if(esHoy) cls += ' hoy';

      // Tooltip
      var tipLines = [];
      if(esFeriado) tipLines.push('🔴 ' + FERIADOS_CL[fechaStr]);
      evs.forEach(function(e) {
        var tl = {vacaciones:'🌴',permiso:'🕐',mediaMañana:'🕐 ½Mañana',mediaTarde:'🕓 ½Tarde',
                  diaCompleto:'📅 Día',luto:'🖤 Luto',horasExtra:'⏱️ HH.EE.'};
        tipLines.push((tl[e.tipo]||e.tipo)+' '+e.name+(e.estado==='pendiente'?' ⚠️pend.':''));
      });
      var ausentes = evs.map(function(e){ return e.name; });
      var disponibles = activosIds.filter(function(n){ return !ausentes.includes(n); });
      if(disponibles.length && !esFeriado && !esDom && !esSab)
        tipLines.push('✅ '+disponibles.join(', '));

      var tipAttr = tipLines.length ? ' data-tip="'+tipLines.join('||').replace(/"/g,'&quot;')+'"' : '';
      var cerradoLabel = esFeriado ? '<div style="font-size:7px;font-weight:800;color:#DC2626;text-align:center;letter-spacing:.04em;">CERRADO</div>' : '';
      var dots = evs.map(function(e){
        return '<div style="width:7px;height:7px;border-radius:50%;background:'+e.color+';flex-shrink:0;"></div>';
      }).join('');

      html += '<div class="'+cls+'"'+tipAttr+' data-fecha="'+fechaStr+'" onclick="abrirPanelDia(\''+fechaStr+'\')" style="cursor:pointer;">'
        + '<span class="rrhh-day-num">'+d+'</span>'
        + cerradoLabel
        + (dots ? '<div style="display:flex;flex-wrap:wrap;gap:2px;justify-content:center;margin-top:2px;">'+dots+'</div>' : '')
        + '</div>';
    }
    cal.innerHTML = html;

    // Tooltip hover
    var tip = document.getElementById('rrhh-cal-tooltip');
    if(tip) {
      cal.querySelectorAll('[data-tip]').forEach(function(cell) {
        cell.addEventListener('mouseenter', function() {
          var lines = cell.dataset.tip.split('||');
          tip.innerHTML = lines.map(function(l){ return '<div>'+l+'</div>'; }).join('');
          tip.style.display = 'block';
        });
        cell.addEventListener('mousemove', function(e) {
          tip.style.left = (e.clientX+14)+'px';
          tip.style.top  = (e.clientY-10)+'px';
        });
        cell.addEventListener('mouseleave', function() { tip.style.display='none'; });
      });
    }

  }

  window.abrirPanelDia = function(fechaStr, autoOpen) {
    // Mark selected cell
    document.querySelectorAll('.rrhh-cal-day.selected-dia').forEach(function(el){ el.classList.remove('selected-dia'); });
    var sel = document.querySelector('[data-fecha="'+fechaStr+'"]');
    if(sel) sel.classList.add('selected-dia');

    var panel = document.getElementById('rrhh-dia-panel');
    if(!panel) return;

    var partes = fechaStr.split('-');
    var y = parseInt(partes[0]), m = parseInt(partes[1])-1, d = parseInt(partes[2]);
    var fecha = new Date(y, m, d);
    var esDom = fecha.getDay()===0, esSab = fecha.getDay()===6;
    var esFeriado = !!FERIADOS_CL[fechaStr];
    var hoy = new Date(); hoy.setHours(0,0,0,0);
    var esHoy = fecha.getTime()===hoy.getTime();

    var DIAS_ES = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
    var MESES_ES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    var tituloFecha = DIAS_ES[fecha.getDay()]+' '+d+' de '+MESES_ES[m]+' '+y;

    var eventos = rrhhGetEventos(y, m);
    var evsDia = eventos[fechaStr] || [];

    // Categorize
    var activos = USUARIOS_MOCK.filter(function(u){ return u.activo; });
    var nombresCortos = activos.map(function(u){ return u.name.split(' ')[0]; });

    var conLicencia  = evsDia.filter(function(e){ return e.tipo==='licencia'; });
    var conVacaciones= evsDia.filter(function(e){ return e.tipo==='vacaciones'; });
    var conLuto      = evsDia.filter(function(e){ return e.tipo==='luto'; });
    var conPermiso   = evsDia.filter(function(e){ return ['permiso','diaCompleto','mediaMañana','mediaTarde'].includes(e.tipo); });
    var conHHEE      = evsDia.filter(function(e){ return e.tipo==='horasExtra'; });

    var ausentes = evsDia.map(function(e){ return e.name; });
    var presentes = (esDom||esSab||esFeriado) ? [] : nombresCortos.filter(function(n){ return !ausentes.includes(n); });

    function group(list, color, icon, label) {
      if(!list.length) return '';
      var chips = list.map(function(e){
        var extra = '';
        if(e.tipo==='mediaMañana') extra=' <span style="font-size:10px;opacity:.7;">½Mañ.</span>';
        if(e.tipo==='mediaTarde')  extra=' <span style="font-size:10px;opacity:.7;">½Tarde</span>';
        var pend = e.estado==='pendiente' ? ' <span style="font-size:10px;color:#F59E0B;">⚠️</span>' : '';
        return '<span style="display:inline-flex;align-items:center;gap:4px;background:'+color+'22;border:1px solid '+color+'44;color:'+color+';border-radius:20px;padding:3px 10px;font-size:12px;font-weight:700;margin:2px;">'+e.name+extra+pend+'</span>';
      }).join('');
      return '<div style="margin-bottom:10px;">'
        +'<div style="font-size:11.5px;font-weight:800;color:#6B7280;margin-bottom:5px;text-transform:uppercase;letter-spacing:.04em;">'+icon+' '+label+'</div>'
        +'<div>'+chips+'</div>'
        +'</div>';
    }
    function groupPresentes(list) {
      if(!list.length) return '';
      var chips = list.map(function(n){
        var u = activos.find(function(x){ return x.name.split(' ')[0]===n; });
        var rol = u ? (ROL_PERMISOS[u.role]||{}) : {};
        var bg = rol.bg||'#F3F4F6', color = rol.color||'#374151';
        return '<span style="display:inline-flex;align-items:center;gap:4px;background:'+bg+';color:'+color+';border-radius:20px;padding:3px 10px;font-size:12px;font-weight:700;margin:2px;">'+n+'</span>';
      }).join('');
      return '<div style="margin-bottom:10px;">'
        +'<div style="font-size:11.5px;font-weight:800;color:#6B7280;margin-bottom:5px;text-transform:uppercase;letter-spacing:.04em;">✅ Presentes hoy</div>'
        +'<div>'+chips+'</div>'
        +'</div>';
    }

    var hoySufijo = esHoy ? ' <span style="background:#3D5A47;color:#fff;font-size:11px;font-weight:700;border-radius:20px;padding:2px 9px;vertical-align:middle;">HOY</span>' : '';
    var feriadoAviso = esFeriado ? '<div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:8px;padding:8px 12px;margin-bottom:12px;font-size:12.5px;font-weight:700;color:#DC2626;">🔴 Feriado — '+FERIADOS_CL[fechaStr]+'</div>' : '';
    var finDeSemanaBadge = (esSab||esDom) && !esFeriado
      ? '<span style="background:#F3F4F6;color:#9CA3AF;font-size:11px;font-weight:700;border-radius:20px;padding:2px 10px;margin-left:8px;">Fin de semana</span>'
      : '';

    // Always show events regardless of day type
    var bloquePresentes = (!esFeriado && !(esSab||esDom)) ? groupPresentes(presentes) : '';
    var bloquePermiso   = group(conPermiso,   '#F59E0B', '🟡', 'Permiso administrativo');
    var bloqueLicencia  = group(conLicencia,  '#EF4444', '🔴', 'Licencia médica');
    var bloqueLuto      = group(conLuto,      '#8B5CF6', '🖤', 'Luto');
    var bloqueVac       = group(conVacaciones,'#3B82F6', '🌴', 'Vacaciones');
    var bloqueHHEE      = (!esFeriado && !(esSab||esDom)) ? group(conHHEE,'#10B981','⏱️','Horas extra') : '';

    var cuerpo = feriadoAviso + bloquePresentes + bloquePermiso + bloqueLicencia + bloqueLuto + bloqueVac + bloqueHHEE;
    if(!cuerpo.replace(/<[^>]+>/g,'').trim()) {
      cuerpo += '<div style="color:#9CA3AF;font-size:13px;padding:4px 0;">'+(esSab||esDom?'Fin de semana sin novedades.':'Sin novedades registradas.')+'</div>';
    }

    panel.innerHTML = '<div style="border-top:1.5px solid var(--border);padding-top:16px;">'
      +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">'
      +  '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">'
      +    '<span style="font-size:13.5px;font-weight:800;color:var(--ink);text-transform:capitalize;">'+tituloFecha+'</span>'
      +    hoySufijo + finDeSemanaBadge
      +  '</div>'
      +  '<button onclick="document.getElementById(\'rrhh-dia-panel\').innerHTML=\'\'" style="background:none;border:none;color:#9CA3AF;font-size:20px;cursor:pointer;line-height:1;padding:0 4px;">×</button>'
      +'</div>'
      + cuerpo
      +'</div>';
  };

  window.rrhhCalPrev = function() {
    _rrhhCalMonth--;
    if(_rrhhCalMonth<0){ _rrhhCalMonth=11; _rrhhCalYear--; }
    renderRRHHCalendar();
  };
  window.rrhhCalNext = function() {
    _rrhhCalMonth++;
    if(_rrhhCalMonth>11){ _rrhhCalMonth=0; _rrhhCalYear++; }
    renderRRHHCalendar();
  };

    // ── SOLICITUD RRHH ───────────────────────────────────────────────────────
  let _solicTipo = null;
  let _solicUsuId = null;

  window.abrirSolicitudRRHH = function(){
    // Obtener usuario del modal de edición activo
    _solicUsuId = _usuarioEditando?.id || null;
    _solicTipo = null;
    document.getElementById('solic-paso1').style.display='block';
    document.getElementById('solic-paso2').style.display='none';
    document.getElementById('solic-paso3').style.display='none';
    document.getElementById('modalSolicRRHH').classList.add('open');
  };

  window.cerrarSolicRRHH = function(){
    document.getElementById('modalSolicRRHH').classList.remove('open');
    // Refrescar tab RRHH si está visible
    if(_usuarioEditando) {
      setTimeout(()=>{ document.querySelector('.usr-tab[onclick*="rrhh"]')?.click(); },100);
    }
  };

  window.solicPaso2 = function(tipo){
    _solicTipo = tipo;
    const labels = {
      mediaMañana:'🕐 Media mañana', mediaTarde:'🕓 Media tarde',
      diaCompleto:'📅 Día completo', luto:'🖤 Luto',
      vacaciones:'🌴 Vacaciones', horasExtra:'⏱️ Horas extras',
      licencia:'🏥 Licencia médica'
    };
    document.getElementById('solic-tipo-label').textContent = labels[tipo]||tipo;
    document.getElementById('solic-paso1').style.display='none';

    let form = '';
    const hoy = new Date().toISOString().split('T')[0];
    if(tipo==='luto'){
      form = '<div class="im-fg" style="margin-bottom:10px;"><label>Parentesco</label>'
        +'<select id="solic-luto-caso" class="im-tipo-sel" style="width:100%;">'
        +'<option value="hijo">Hijo/a — 10 días corridos</option>'
        +'<option value="conyuge">Cónyuge / Conviviente civil — 7 días corridos</option>'
        +'<option value="hijo-gestacion">Hijo/a en gestación — 7 días hábiles</option>'
        +'<option value="padre-madre-hermano">Padre, madre o hermano/a — 4 días hábiles</option>'
        +'</select></div>'
        +'<div class="im-fg"><label>Fecha de fallecimiento</label>'
        +'<input id="solic-fecha" type="date" value="'+hoy+'" class="im-sku-input" style="width:100%;"></div>';
    } else if(tipo==='vacaciones'){
      form = '<div class="usr-grid2">'
        +'<div class="im-fg"><label>Desde</label><input id="solic-desde" type="date" value="'+hoy+'" class="im-sku-input" style="width:100%;"></div>'
        +'<div class="im-fg"><label>Hasta</label><input id="solic-hasta" type="date" class="im-sku-input" style="width:100%;"></div>'
        +'</div><div class="im-fg" style="margin-top:10px;"><label>Observación (opcional)</label>'
        +'<input id="solic-obs" class="im-sku-input" style="width:100%;" placeholder="Ej: viaje familiar"></div>';
    } else if(tipo==='horasExtra'){
      form = '<div class="usr-grid2">'
        +'<div class="im-fg"><label>Fecha</label><input id="solic-fecha" type="date" value="'+hoy+'" class="im-sku-input" style="width:100%;"></div>'
        +'<div class="im-fg"><label>Cantidad de horas</label><input id="solic-horas" type="number" min="0.5" max="14" step="0.5" value="2" class="im-num" style="width:100%;text-align:left;padding:8px 12px;"></div>'
        +'</div><div class="im-fg" style="margin-top:10px;"><label>Descripción del trabajo realizado</label>'
        +'<input id="solic-obs" class="im-sku-input" style="width:100%;" placeholder="Ej: inventario cierre temporada"></div>';
    } else if(tipo==='licencia'){
      form = '<div class="im-fg"><label>Fecha inicio reposo</label>'
        +'<input id="solic-fecha" type="date" value="'+hoy+'" class="im-sku-input" style="width:100%;"></div>'
        +'<div class="im-fg" style="margin-top:10px;"><label>N&uacute;mero de d&iacute;as</label>'
        +'<input id="solic-horas" type="number" min="1" max="365" value="7" class="im-num" style="width:100%;text-align:left;padding:8px 12px;"></div>'
        +'<div class="im-fg" style="margin-top:10px;"><label>Tipo de licencia</label>'
        +'<select id="solic-luto-caso" class="im-tipo-sel" style="width:100%;">'
        +'<option value="comun">Enfermedad com&uacute;n</option>'
        +'<option value="maternal">Pre/post natal</option>'
        +'<option value="accidente">Accidente laboral (mutual)</option>'
        +'</select></div>';
    } else {
      form = '<div class="im-fg"><label>Fecha</label>'
        +'<input id="solic-fecha" type="date" value="'+hoy+'" class="im-sku-input" style="width:100%;"></div>'
        +'<div class="im-fg" style="margin-top:10px;"><label>Motivo (opcional)</label>'
        +'<input id="solic-obs" class="im-sku-input" style="width:100%;" placeholder="Ej: trámite médico"></div>';
    }
    document.getElementById('solic-detalle-form').innerHTML = form;
    document.getElementById('solic-paso2').style.display='block';
  };

  window.solicVolver = function(){
    document.getElementById('solic-paso1').style.display='block';
    document.getElementById('solic-paso2').style.display='none';
  };

  window.solicConfirmar = function(){
    const labels = {
      mediaMañana:'🕐 Media mañana', mediaTarde:'🕓 Media tarde',
      diaCompleto:'📅 Día completo', luto:'🖤 Luto',
      vacaciones:'🌴 Vacaciones', horasExtra:'⏱️ Horas extras',
      licencia:'🏥 Licencia médica'
    };
    let detalle = '';
    const hoy = new Date().toISOString().split('T')[0];
    if(_solicTipo==='luto'){
      const caso = document.getElementById('solic-luto-caso')?.value||'';
        const diasMap = {hijo:'10 días corridos',conyuge:'7 días corridos','hijo-gestacion':'7 días hábiles','padre-madre-hermano':'4 días hábiles'};
        detalle = 'Luto: '+document.getElementById('solic-luto-caso')?.options[document.getElementById('solic-luto-caso').selectedIndex]?.text+' — a partir del '+(document.getElementById('solic-fecha')?.value||hoy);
    } else if(_solicTipo==='vacaciones'){
      detalle = 'Vacaciones '+( document.getElementById('solic-desde')?.value||hoy)+' al '+(document.getElementById('solic-hasta')?.value||hoy);
      const obs = document.getElementById('solic-obs')?.value;
      if(obs) detalle += ' — '+obs;
    } else if(_solicTipo==='licencia'){
      var dias = document.getElementById('solic-horas')?.value||'7';
      var tipoLic = {comun:'Enfermedad comun',maternal:'Pre/post natal',accidente:'Accidente laboral'};
      var lcase = document.getElementById('solic-luto-caso')?.value||'comun';
      detalle = 'Licencia medica ('+tipoLic[lcase]+') — '+dias+' dias desde '+(document.getElementById('solic-fecha')?.value||hoy);
    } else if(_solicTipo==='horasExtra'){
      detalle = (document.getElementById('solic-horas')?.value||'2')+' h extra el '+(document.getElementById('solic-fecha')?.value||hoy);
      const obs = document.getElementById('solic-obs')?.value;
      if(obs) detalle += ' — '+obs;
    } else {
      detalle = (labels[_solicTipo]||_solicTipo)+' el '+(document.getElementById('solic-fecha')?.value||hoy);
      const obs = document.getElementById('solic-obs')?.value;
      if(obs) detalle += ' — '+obs;
    }

    // Registrar en el usuario
    if(_solicUsuId){
      const u = USUARIOS_MOCK.find(u=>u.id===_solicUsuId);
      if(u){
        if(!u.solicitudesRRHH) u.solicitudesRRHH=[];
        u.solicitudesRRHH.unshift({tipo:_solicTipo, detalle, fecha:hoy, estado:'pendiente'});
      }
    }

    document.getElementById('solic-resumen').textContent = detalle;
    document.getElementById('solic-paso2').style.display='none';
    document.getElementById('solic-paso3').style.display='block';
    showToast('Solicitud registrada como pendiente', 'ok');
  };

  // ── MÓDULO RECURSOS HUMANOS ─────────────────────────────────────────────────
  
  // ── CAMPOS CONDICIONALES CONTRATO ────────────────────────────────────────────
  window.toggleCamposContrato = function() {
    var tipo = document.getElementById('usrTipoContrato')?.value;
    var wrap = document.getElementById('usrCamposContrato');
    if(wrap) wrap.style.display = (tipo === 'remuneracion') ? 'block' : 'none';
    if(tipo === 'remuneracion') togglePlazoMeses();
  };

  window.togglePlazoMeses = function() {
    var dur = document.getElementById('usrDuracionContrato')?.value;
    var wrap = document.getElementById('usrPlazoMesesWrap');
    if(wrap) wrap.style.display = (dur === 'plazo_fijo') ? 'block' : 'none';
    if(dur === 'plazo_fijo') evaluarContratosPlazo();
  };

  window.toggleIsapre = function() {
    var prev = document.getElementById('usrPrevision')?.value;
    var wrap = document.getElementById('usrIsapreWrap');
    if(wrap) wrap.style.display = (prev === 'isapre') ? 'block' : 'none';
  };

  window.toggleMutual = function() {
    // Mutual y Gratificación siempre visibles dentro del bloque usrCamposContrato
    // Esta función se mantiene por compatibilidad; el bloque completo lo controla toggleCamposContrato
    actualizarSueldoLiquido();
  };

  window.evaluarContratosPlazo = function() {
    if(!_usuarioEditando) return;
    var u = _usuarioEditando;
    var numContratos = u.numContratosPlazoFijo || 0;
    var badge = document.getElementById('usrContratoNumBadge');
    var aviso = document.getElementById('usrAvisoPlazos');
    if(!badge || !aviso) return;

    if(numContratos === 0) {
      badge.style.display = 'none';
      aviso.innerHTML = '<span style="color:var(--muted);">1er contrato a plazo fijo</span>';
    } else if(numContratos === 1) {
      badge.textContent = '2do contrato';
      badge.style.display = 'inline';
      badge.style.background = '#FEF3C7'; badge.style.color = '#92400E';
      aviso.innerHTML = '<span style="color:#B45309;">&#9888;&#65039; 2do contrato a plazo fijo — al siguiente deberá ser indefinido (Art. 159 N°4 C.T.)</span>';
    } else if(numContratos >= 2) {
      badge.textContent = '&#9888; 3er contrato';
      badge.style.display = 'inline';
      badge.style.background = '#FEF2F2'; badge.style.color = '#DC2626';
      aviso.innerHTML = '<span style="color:#DC2626;font-weight:700;">&#128680; Este contrato debe convertirse a INDEFINIDO. La ley no permite un tercer plazo fijo (Art. 159 N°4 C.T.)</span>';
    }
  };

  window.actualizarSueldoLiquido = function(){
    var card = document.getElementById('usrCalculadoraCard');
    if(!card) return;
    var base = parseFloat(document.getElementById('usrSueldoBase')?.value) || 0;
    var tipo = document.getElementById('usrTipoContrato')?.value || 'remuneracion';
    var cfg  = CONFIG_EMPRESA.rrhhConfig || {};

    // ── Honorarios ──
    if(tipo === 'honorarios') {
      var ret = cfg.retencionHonorarios || 15.25;
      var retM = Math.round(base * ret / 100);
      var liq  = base - retM;
      card.innerHTML = base < 1000 ? '' :
        '<div style="background:linear-gradient(135deg,#FFFBEB,#FEF9C3);border:1.5px solid #FCD34D;border-radius:14px;padding:18px 20px;margin-top:4px;">'
        +'<div style="font-size:11px;font-weight:800;color:#92400E;text-transform:uppercase;letter-spacing:.05em;margin-bottom:12px;">📊 Resumen boleta de honorarios</div>'
        +'<div style="display:grid;grid-template-columns:1fr auto;gap:5px;font-size:12.5px;">'
        +'<span style="color:var(--muted);">Monto bruto boleta</span><span style="font-family:var(--mono);font-weight:700;">$'+base.toLocaleString('es-CL')+'</span>'
        +'<span style="color:#DC2626;">− Retención SII ('+ret+'%)</span><span style="font-family:var(--mono);font-weight:700;color:#DC2626;">−$'+retM.toLocaleString('es-CL')+'</span>'
        +'</div>'
        +'<div style="border-top:2px solid #FCD34D;margin-top:10px;padding-top:10px;display:flex;justify-content:space-between;align-items:center;">'
        +'<span style="font-size:13px;font-weight:800;">💵 Líquido a depositar</span>'
        +'<span style="font-size:20px;font-weight:900;color:#15803D;font-family:var(--mono);">$'+liq.toLocaleString('es-CL')+'</span>'
        +'</div>'
        +'<div style="font-size:10.5px;color:#9CA3AF;margin-top:8px;">Empresa descuenta la retención y la entera al SII · Ley 21.133 (tasa 2026)</div>'
        +'</div>';
      return;
    }

    // ── Factura exenta ──
    if(tipo === 'factura_exenta') {
      card.innerHTML = base < 1000 ? '' :
        '<div style="background:#F0FDF4;border:1.5px solid #86EFAC;border-radius:14px;padding:18px 20px;margin-top:4px;">'
        +'<div style="font-size:13px;font-weight:800;color:#065F46;">✅ Factura exenta — sin retención</div>'
        +'<div style="font-size:20px;font-weight:900;color:#15803D;font-family:var(--mono);margin-top:8px;">$'+base.toLocaleString('es-CL')+' a depositar</div>'
        +'<div style="font-size:10.5px;color:#9CA3AF;margin-top:6px;">El emisor es responsable de sus propios impuestos.</div>'
        +'</div>';
      return;
    }

    // ── Contrato laboral ──
    if(base < 1000) { card.innerHTML = ''; return; }

    var AFP_COM = {uno:0.0046,modelo:0.0058,planvital:0.0116,habitat:0.0127,capital:0.0144,cuprum:0.0144,provida:0.0145};
    var MUTUAL_PCT = {achs:0.0090, mutual_seguridad:0.0085, ist:0.0095};
    var MUTUAL_NOM = {achs:'ACHS',mutual_seguridad:'Mutual CChC',ist:'IST'};

    var afpKey   = document.getElementById('usrAFP')?.value || 'habitat';
    var mutKey   = document.getElementById('usrMutual')?.value || 'achs';
    var prevKey  = document.getElementById('usrPrevision')?.value || 'fonasa';
    var gratKey  = document.getElementById('usrGratificacion')?.value || 'art50';
    var durKey   = document.getElementById('usrDuracionContrato')?.value || 'indefinido';

    // Gratificación
    var TOPE_GRAT = 219115;
    var grat = gratKey === 'art50' ? Math.min(Math.round(base * 0.25), TOPE_GRAT) : 0;
    var imponible = base + grat;

    // Descuentos trabajador
    var afpBase  = Math.round(imponible * 0.10);
    var afpCom   = Math.round(imponible * (AFP_COM[afpKey] || 0.0111));
    var salud    = Math.round(imponible * 0.07);
    var cesTrab  = durKey === 'indefinido' ? Math.round(imponible * 0.006) : 0;
    var totalDesc = afpBase + afpCom + salud + cesTrab;

    // No imponibles (empresa → trabajador)
    var colacion = cfg.colacion || 60000;
    var movil    = cfg.movilizacion || 40000;

    var liquido  = imponible - totalDesc + colacion + movil;

    // Costo adicional empresa
    var sis      = Math.round(imponible * 0.0162);
    var mutual   = Math.round(imponible * (MUTUAL_PCT[mutKey] || 0.0090));
    var sanna    = Math.round(imponible * 0.0002);
    var cesEmp   = durKey === 'indefinido' ? Math.round(imponible * 0.024) : Math.round(imponible * 0.030);
    var totalCostoExtra = sis + mutual + sanna + cesEmp + colacion + movil;
    var totalEmpresa    = imponible + totalCostoExtra;

    var AFP_NOM = {uno:'AFP Uno',modelo:'AFP Modelo',planvital:'AFP PlanVital',habitat:'AFP Hábitat',capital:'AFP Capital',cuprum:'AFP Cuprum',provida:'AFP ProVida'};
    var afpComPct = ((AFP_COM[afpKey]||0.0111)*100).toFixed(2);
    var cesEmpPct = durKey === 'indefinido' ? '2.40' : '3.00';
    var cesTrabPct = durKey === 'indefinido' ? '0.60' : '0';

    var row = function(label, val, color, bold) {
      return '<div style="display:flex;justify-content:space-between;align-items:baseline;padding:3px 0;">'
        +'<span style="font-size:11.5px;color:'+(color||'var(--muted)')+';">' + label + '</span>'
        +'<span style="font-family:var(--mono);font-size:12px;font-weight:'+(bold?'800':'600')+';color:'+(color||'var(--ink)')+';">' + val + '</span>'
        +'</div>';
    };
    var divider = '<div style="height:1px;background:var(--border);margin:8px 0;"></div>';
    var secHead = function(t) {
      return '<div style="font-size:10px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.06em;margin:12px 0 6px;">' + t + '</div>';
    };

    card.innerHTML =
      '<div style="background:linear-gradient(135deg,#F8FAFC,#EFF6FF);border:1.5px solid var(--border);border-radius:14px;padding:18px 20px;margin-top:4px;">'
      +'<div style="font-size:11px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px;">📊 Desglose de remuneración</div>'

      // Bruto imponible
      + secHead('Bruto imponible')
      + row('Sueldo base (contrato)', '$'+base.toLocaleString('es-CL'))
      + (grat > 0 ? row('+ Gratificación Art. 50 (25%, tope $219.115)', '+$'+grat.toLocaleString('es-CL'), '#15803D') : '')
      + row('Total imponible', '$'+imponible.toLocaleString('es-CL'), 'var(--ink)', true)

      // Descuentos trabajador
      + secHead('Descuentos al trabajador')
      + row('AFP base (10%)', '−$'+afpBase.toLocaleString('es-CL'), '#DC2626')
      + row('AFP comisión '+AFP_NOM[afpKey]+' ('+afpComPct+'%)', '−$'+afpCom.toLocaleString('es-CL'), '#DC2626')
      + row('Salud '+(prevKey==='isapre'?'Isapre':'Fonasa')+' (7%)', '−$'+salud.toLocaleString('es-CL'), '#DC2626')
      + (cesTrab > 0 ? row('Seg. Cesantía trabajador ('+cesTrabPct+'%)', '−$'+cesTrab.toLocaleString('es-CL'), '#DC2626') : '')
      + row('Total descuentos', '−$'+totalDesc.toLocaleString('es-CL'), '#DC2626', true)

      // No imponibles
      + secHead('Asignaciones no imponibles (empresa → trabajador)')
      + row('Colación', '+$'+colacion.toLocaleString('es-CL'), '#15803D')
      + row('Movilización', '+$'+movil.toLocaleString('es-CL'), '#15803D')

      + divider
      // Líquido
      +'<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;">'
      +'<span style="font-size:13px;font-weight:800;color:var(--ink);">💵 Líquido a pagar al trabajador</span>'
      +'<span style="font-family:var(--mono);font-size:20px;font-weight:900;color:#15803D;">$'+liquido.toLocaleString('es-CL')+'</span>'
      +'</div>'
      + divider

      // Costo adicional empresa
      + secHead('Costo adicional empresa (sobre imponible)')
      + row('SIS — Seguro Invalidez y Sobrev. (1.62%)', '$'+sis.toLocaleString('es-CL'), '#6B7280')
      + row('Mutual '+MUTUAL_NOM[mutKey]+' ('+(MUTUAL_PCT[mutKey]*100).toFixed(2)+'%)', '$'+mutual.toLocaleString('es-CL'), '#6B7280')
      + row('SANNA — Seg. Accidentes Trab. (0.02%)', '$'+sanna.toLocaleString('es-CL'), '#6B7280')
      + row('Seg. Cesantía empleador ('+cesEmpPct+'% — '+(durKey==='indefinido'?'indefinido':'plazo fijo')+')', '$'+cesEmp.toLocaleString('es-CL'), '#6B7280')
      + row('Colación + Movilización', '$'+(colacion+movil).toLocaleString('es-CL'), '#6B7280')
      + row('Total costo adicional', '$'+totalCostoExtra.toLocaleString('es-CL'), '#1D4ED8', true)
      + divider

      // Costo total empresa
      +'<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;">'
      +'<span style="font-size:13px;font-weight:800;color:var(--ink);">📊 Costo total empresa por este trabajador</span>'
      +'<span style="font-family:var(--mono);font-size:20px;font-weight:900;color:#1D4ED8;">$'+totalEmpresa.toLocaleString('es-CL')+'</span>'
      +'</div>'
      +'<div style="font-size:10.5px;color:#9CA3AF;margin-top:8px;">Fuente tasas: SP julio 2026 · DT · AFC Chile · Ley 21.133</div>'
      +'</div>';
  };



  // ── POLÍTICAS RRHH (en panel Usuarios de Configuración) ─────────────────────
  function renderPoliticasRRHH() {
    var cfg = CONFIG_EMPRESA.rrhhConfig || {};
    var ret    = cfg.retencionHonorarios !== undefined ? cfg.retencionHonorarios : 15.25;
    var retMin = cfg.retencionMin !== undefined ? cfg.retencionMin : 12;
    var retMax = cfg.retencionMax !== undefined ? cfg.retencionMax : 16;
    var diasAnticipacionVac  = cfg.diasAnticipacionVac  !== undefined ? cfg.diasAnticipacionVac  : 10;
    var diasAdminAnio        = cfg.diasAdminAnio        !== undefined ? cfg.diasAdminAnio        : 3;

    return '<div style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:20px 22px;margin-bottom:22px;">'
      // ── Header
      + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">'
      + '<div><div style="font-size:14px;font-weight:800;color:var(--ink);">&#9881;&#65039; Pol&#237;ticas de RRHH</div>'
      + '<div style="font-size:12px;color:var(--muted);">Reglas aplicadas a todo el equipo</div></div>'
      + '</div>'
      // ── Grid 2 columnas
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;">'

      // Columna izquierda: Vacaciones y Administrativos
      + '<div>'
      + '<div style="font-size:11px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.06em;margin-bottom:12px;">Ausentismo</div>'

      // Anticipacion vacaciones
      + '<div style="margin-bottom:14px;">'
      + '<label style="font-size:12px;font-weight:600;color:var(--ink);display:block;margin-bottom:5px;">&#127796; Anticipaci&#243;n m&#237;nima para solicitar vacaciones</label>'
      + '<div style="display:flex;align-items:center;gap:8px;">'
      + '<input id="cfgDiasAntVac" type="number" min="1" max="30" value="'+diasAnticipacionVac+'" style="width:70px;padding:7px 10px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;font-family:var(--mono);text-align:center;" onchange="guardarPoliticasRRHH()">'
      + '<span style="font-size:12.5px;color:var(--muted);">d&#237;as corridos de aviso</span>'
      + '</div>'
      + '</div>'

      // Dias admin
      + '<div style="margin-bottom:14px;">'
      + '<label style="font-size:12px;font-weight:600;color:var(--ink);display:block;margin-bottom:5px;">&#128197; D&#237;as administrativos permitidos / a&#241;o</label>'
      + '<div style="display:flex;align-items:center;gap:8px;">'
      + '<input id="cfgDiasAdmin" type="number" min="0" max="10" value="'+diasAdminAnio+'" style="width:70px;padding:7px 10px;border:1.5px solid var(--border);border-radius:8px;font-size:13px;font-family:var(--mono);text-align:center;" onchange="guardarPoliticasRRHH()">'
      + '<span style="font-size:12.5px;color:var(--muted);">d&#237;as h&#225;biles sin descuento</span>'
      + '</div>'
      + '</div>'

      // Tabla luto (referencia ley)
      + '<div>'
      + '<label style="font-size:12px;font-weight:600;color:var(--ink);display:block;margin-bottom:8px;">&#128420; D&#237;as de luto (Art. 66 C.T.) — referencia</label>'
      + '<div style="background:#F8FAFC;border-radius:8px;padding:10px 12px;font-size:11.5px;color:var(--ink);">'
      + '<div style="display:grid;grid-template-columns:1fr auto;gap:4px 16px;">'
      + '<span style="color:var(--muted);">Hijo/a</span><span style="font-weight:700;font-family:var(--mono);">10 d&#237;as corridos</span>'
      + '<span style="color:var(--muted);">C&#243;nyuge / Conviviente civil</span><span style="font-weight:700;font-family:var(--mono);">7 d&#237;as corridos</span>'
      + '<span style="color:var(--muted);">Hijo/a en gestaci&#243;n</span><span style="font-weight:700;font-family:var(--mono);">7 d&#237;as h&#225;biles</span>'
      + '<span style="color:var(--muted);">Padre / Madre / Hermano/a</span><span style="font-weight:700;font-family:var(--mono);">4 d&#237;as h&#225;biles</span>'
      + '</div>'
      + '</div>'
      + '</div>'
      + '</div>'

      // Columna derecha: Remuneraciones y Honorarios
      + '<div>'
      + '<div style="font-size:11px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.06em;margin-bottom:12px;">Remuneraciones</div>'

      // Contrato laboral
      + '<div style="background:#F0F9FF;border:1.5px solid #BAE6FD;border-radius:10px;padding:12px 14px;margin-bottom:12px;">'
      + '<div style="font-size:12px;font-weight:700;color:#0369A1;margin-bottom:8px;">&#128084; Contrato laboral (liquidaci&#243;n)</div>'
      + '<div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:5px;">Descuentos trabajador (% remuneraci&#243;n imponible):</div>'
      + '<div style="display:grid;grid-template-columns:1fr auto;gap:3px;font-size:12px;margin-bottom:9px;">'
      + '<span>AFP — cotizaci&#243;n base (todos)</span><span style="font-family:var(--mono);font-weight:700;">10.00%</span>'
      + '<span>Salud (Fonasa / Isapre)</span><span style="font-family:var(--mono);font-weight:700;">7.00%</span>'
      + '</div>'
      + '<div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:5px;">+ Comisi&#243;n AFP vigente 2026 (descuento al trabajador):</div>'
      + '<div style="background:#EFF6FF;border-radius:7px;padding:8px 10px;margin-bottom:8px;">'
      + '<div style="display:grid;grid-template-columns:1fr auto auto;gap:2px 12px;font-size:11px;">'
      + '<span style="color:var(--muted);font-weight:600;">AFP</span><span style="color:var(--muted);font-weight:600;text-align:right;">Comisi&#243;n</span><span style="color:var(--muted);font-weight:600;text-align:right;">Total AFP</span>'
      + '<span>AFP Uno</span><span style="font-family:var(--mono);text-align:right;">0.46%</span><span style="font-family:var(--mono);font-weight:700;text-align:right;">10.46%</span>'
      + '<span>AFP Modelo</span><span style="font-family:var(--mono);text-align:right;">0.58%</span><span style="font-family:var(--mono);font-weight:700;text-align:right;">10.58%</span>'
      + '<span>AFP PlanVital</span><span style="font-family:var(--mono);text-align:right;">1.16%</span><span style="font-family:var(--mono);font-weight:700;text-align:right;">11.16%</span>'
      + '<span>AFP H&#225;bitat</span><span style="font-family:var(--mono);text-align:right;">1.27%</span><span style="font-family:var(--mono);font-weight:700;text-align:right;">11.27%</span>'
      + '<span>AFP Capital</span><span style="font-family:var(--mono);text-align:right;">1.44%</span><span style="font-family:var(--mono);font-weight:700;text-align:right;">11.44%</span>'
      + '<span>AFP Cuprum</span><span style="font-family:var(--mono);text-align:right;">1.44%</span><span style="font-family:var(--mono);font-weight:700;text-align:right;">11.44%</span>'
      + '<span>AFP ProVida</span><span style="font-family:var(--mono);text-align:right;">1.45%</span><span style="font-family:var(--mono);font-weight:700;text-align:right;">11.45%</span>'
      + '<span style="border-top:1px solid #BAE6FD;padding-top:4px;font-weight:700;color:#0369A1;">Promedio</span><span style="font-family:var(--mono);text-align:right;border-top:1px solid #BAE6FD;padding-top:4px;font-weight:700;color:#0369A1;">1.11%</span><span style="font-family:var(--mono);font-weight:800;text-align:right;border-top:1px solid #BAE6FD;padding-top:4px;color:#0369A1;">11.11%</span>'
      + '</div>'
      + '</div>'
      + '<div style="font-size:11px;color:var(--muted);">&#43; Costo empleador: SIS 1.62% (desde abril 2026) &#43; Mutual &#43; SANNA &#8776; 3.08% total</div>'
      + '<div style="font-size:10px;color:#9CA3AF;margin-top:3px;">Fuente: Superintendencia de Pensiones — julio 2026</div>'
      + '</div>'

      // Honorarios
      + '<div style="background:#FFFBEB;border:1.5px solid #FCD34D;border-radius:10px;padding:12px 14px;margin-bottom:12px;">'
      + '<div style="font-size:12px;font-weight:700;color:#92400E;margin-bottom:8px;">&#128203; Boleta de honorarios</div>'
      + '<div style="font-size:11.5px;color:var(--muted);margin-bottom:8px;">Retenci&#243;n aplicada al monto bruto:</div>'
      + '<div style="display:flex;align-items:center;gap:10px;">'
      + '<input id="cfgRetHonorarios" type="number" min="'+retMin+'" max="17" step="0.25" value="'+ret+'" style="width:80px;padding:7px 10px;border:1.5px solid #FCD34D;border-radius:8px;font-size:14px;font-family:var(--mono);font-weight:700;text-align:center;background:#fff;" onchange="guardarPoliticasRRHH()">'
      + '<span style="font-size:13px;font-weight:700;color:#92400E;">%</span>'
      + '<span style="font-size:11px;background:#FEF3C7;color:#92400E;font-weight:700;padding:3px 8px;border-radius:6px;">&#128274; Fija · Ley 21.133</span>'
      + '</div>'
      + '<div style="font-size:11px;color:var(--muted);margin-top:7px;line-height:1.5;">Tasa 2026: <strong>15.25%</strong>. Sube gradualmente hasta 17% en 2028 (no var&#237;a por profesi&#243;n ni tipo de trabajo).</div>'
      + '<div style="font-size:11px;color:var(--muted);margin-top:3px;">Empresa descuenta la retenci&#243;n y entera al SII. Trabajador recibe el l&#237;quido.</div>'
      + '<div style="font-size:10px;color:#9CA3AF;margin-top:4px;">Fuente: SII — sii.cl/destacados/boletas_honorarios — julio 2026</div>'
      + '</div>'

      // Factura exenta
      + '<div style="background:#F0FDF4;border:1.5px solid #86EFAC;border-radius:10px;padding:12px 14px;">'
      + '<div style="font-size:12px;font-weight:700;color:#065F46;margin-bottom:6px;">&#128196; Factura exenta</div>'
      + '<div style="font-size:11.5px;color:var(--muted);">Sin retenci&#243;n. Se paga el 100% del monto acordado. El emisor es responsable de sus impuestos.</div>'
      + '</div>'
      + '</div>'

      // ── Sección: Asignaciones y descuentos fijos
      + '<div style="grid-column:1/-1;margin-top:18px;padding-top:18px;border-top:1.5px solid var(--border);">'      + '<div style="font-size:11px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.06em;margin-bottom:14px;">Asignaciones y descuentos fijos</div>'      + '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;">'
      // Colacion
      + '<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;">'      + '<div style="font-size:11.5px;font-weight:700;color:var(--ink);margin-bottom:6px;">🍽️ Asignación colación</div>'      + '<div style="font-size:10.5px;color:var(--muted);margin-bottom:6px;">No imponible. Monto mensual fijo.</div>'      + '<div style="display:flex;align-items:center;gap:6px;">'      + '<span style="font-size:12px;color:var(--muted);">$</span>'      + '<input id="cfgColacion" type="number" min="0" step="1000" value="'+(cfg.colacion||60000)+'" style="flex:1;padding:6px 8px;border:1.5px solid var(--border);border-radius:7px;font-size:12px;" onchange="guardarPoliticasRRHH()">'      + '</div></div>'
      // Movilizacion
      + '<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;">'      + '<div style="font-size:11.5px;font-weight:700;color:var(--ink);margin-bottom:6px;">🚌 Asignación movilización</div>'      + '<div style="font-size:10.5px;color:var(--muted);margin-bottom:6px;">No imponible. Monto mensual fijo.</div>'      + '<div style="display:flex;align-items:center;gap:6px;">'      + '<span style="font-size:12px;color:var(--muted);">$</span>'      + '<input id="cfgMovilizacion" type="number" min="0" step="1000" value="'+(cfg.movilizacion||40000)+'" style="flex:1;padding:6px 8px;border:1.5px solid var(--border);border-radius:7px;font-size:12px;" onchange="guardarPoliticasRRHH()">'      + '</div></div>'
      // Anticipo máximo
      + '<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;">'      + '<div style="font-size:11.5px;font-weight:700;color:var(--ink);margin-bottom:6px;">💸 Anticipo máximo permitido</div>'      + '<div style="font-size:10.5px;color:var(--muted);margin-bottom:6px;">% del sueldo base bruto.</div>'      + '<div style="display:flex;align-items:center;gap:6px;">'      + '<input id="cfgAnticipoMax" type="number" min="0" max="80" step="5" value="'+(cfg.anticipoMax||40)+'" style="flex:1;padding:6px 8px;border:1.5px solid var(--border);border-radius:7px;font-size:12px;" onchange="guardarPoliticasRRHH()">'      + '<span style="font-size:12px;color:var(--muted);">%</span>'      + '</div></div>'
      // Prestamo cuotas máximo
      + '<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;">'      + '<div style="font-size:11.5px;font-weight:700;color:var(--ink);margin-bottom:6px;">🏦 Préstamo empresa — cuotas máx.</div>'      + '<div style="font-size:10.5px;color:var(--muted);margin-bottom:6px;">N° máx. cuotas de descuento mensual.</div>'      + '<div style="display:flex;align-items:center;gap:6px;">'      + '<input id="cfgPrestamoCuotas" type="number" min="1" max="36" step="1" value="'+(cfg.prestamoCuotasMax||12)+'" style="flex:1;padding:6px 8px;border:1.5px solid var(--border);border-radius:7px;font-size:12px;" onchange="guardarPoliticasRRHH()">'      + '<span style="font-size:12px;color:var(--muted);">meses</span>'      + '</div></div>'
      + '</div>' // fin mini-grid
      + '<div style="margin-top:10px;font-size:11px;color:#9CA3AF;">⚠️ Estos valores son referencias de política interna. Los montos reales de cada trabajador se registran en su ficha individual → Conceptos de liquidación.</div>'      + '</div>'
      + '</div>' // fin grid
      + '</div>'; // fin card
  }

  window.guardarPoliticasRRHH = function() {
    var ret           = parseFloat(document.getElementById('cfgRetHonorarios')?.value) || 15.25;
    var antVac        = parseInt(document.getElementById('cfgDiasAntVac')?.value) || 10;
    var admin         = parseInt(document.getElementById('cfgDiasAdmin')?.value) || 3;
    var colacion      = parseInt(document.getElementById('cfgColacion')?.value) || 60000;
    var movilizacion  = parseInt(document.getElementById('cfgMovilizacion')?.value) || 40000;
    var anticipoMax   = parseInt(document.getElementById('cfgAnticipoMax')?.value) || 40;
    var prestamoCuotas= parseInt(document.getElementById('cfgPrestamoCuotas')?.value) || 12;
    if(!CONFIG_EMPRESA.rrhhConfig) CONFIG_EMPRESA.rrhhConfig = {};
    CONFIG_EMPRESA.rrhhConfig.retencionHonorarios  = ret;
    CONFIG_EMPRESA.rrhhConfig.diasAnticipacionVac  = antVac;
    CONFIG_EMPRESA.rrhhConfig.diasAdminAnio        = admin;
    CONFIG_EMPRESA.rrhhConfig.colacion             = colacion;
    CONFIG_EMPRESA.rrhhConfig.movilizacion         = movilizacion;
    CONFIG_EMPRESA.rrhhConfig.anticipoMax          = anticipoMax;
    CONFIG_EMPRESA.rrhhConfig.prestamoCuotasMax    = prestamoCuotas;
    showToast('Pol\u00edticas actualizadas', 'ok');
  };

  // ── REMUNERACIONES ──────────────────────────────────────────────────────────
  function renderRemuneraciones() {
    var tabla = document.getElementById('remuTabla');
    var totDiv = document.getElementById('remuTotales');
    if(!tabla) return;

    var TIPO_LABEL = {remuneracion:'Contrato laboral', honorarios:'Honorarios', factura_exenta:'Factura exenta'};
    var TIPO_COLOR = {remuneracion:'#1E3A5F', honorarios:'#B45309', factura_exenta:'#0F766E'};

    var html = '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">'
      + '<thead><tr style="border-bottom:2px solid var(--border);">'
      + '<th style="text-align:left;padding:7px 10px;color:var(--muted);font-weight:700;">Trabajador</th>'
      + '<th style="text-align:left;padding:7px 10px;color:var(--muted);font-weight:700;">Tipo</th>'
      + '<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Sueldo bruto</th>'
      + '<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Descuento trab.</th>'
      + '<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Líquido a pagar</th>'
      + '<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Costo empleador</th>'
      + '<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Total empresa</th>'
      + '</tr></thead><tbody>';

    var totBruto = 0, totLiquido = 0, totPreviredT = 0, totPreviredE = 0, totEmpresa = 0;

    REMUNERACIONES_MOCK.forEach(function(r) {
      totBruto   += r.sueldoBase;
      totLiquido += r.sueldoLiquido;
      totPreviredT += r.previredTrabajador;
      totPreviredE += r.previredEmpleador;
      totEmpresa += r.totalCostoEmpresa;

      var estadoBadge = r.estado === 'pagado'
        ? '<span style="background:#D1FAE5;color:#065F46;border-radius:20px;padding:3px 9px;font-size:11px;font-weight:700;">Pagado</span>'
        : '<span style="background:#FEF3C7;color:#92400E;border-radius:20px;padding:3px 9px;font-size:11px;font-weight:700;">Pendiente</span>';

      var tipoColor = TIPO_COLOR[r.tipoContrato] || '#6B7280';
      var tipoLabel = TIPO_LABEL[r.tipoContrato] || r.tipoContrato;

      html += '<tr style="border-bottom:1px solid var(--border);">'
        + '<td style="padding:8px 10px;font-weight:600;color:var(--ink);">'+r.name+'<br><span style="font-size:11px;color:var(--muted);font-weight:400;">'+r.role+'</span></td>'
        + '<td style="padding:8px 10px;font-size:12.5px;color:var(--muted);">'+tipoLabel+'</td>'
        + '<td style="padding:8px 10px;text-align:right;font-family:var(--mono);">$'+r.sueldoBase.toLocaleString('es-CL')+'</td>'
        + '<td style="padding:8px 10px;text-align:right;font-family:var(--mono);color:#DC2626;">-$'+r.previredTrabajador.toLocaleString('es-CL')+'</td>'
        + '<td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-weight:700;color:#065F46;">$'+r.sueldoLiquido.toLocaleString('es-CL')+'</td>'
        + '<td style="padding:8px 10px;text-align:right;font-family:var(--mono);color:#B45309;">$'+r.previredEmpleador.toLocaleString('es-CL')+'</td>'
        + '<td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-weight:700;">$'+r.totalCostoEmpresa.toLocaleString('es-CL')+'</td>'
        + '</tr>';
    });

    html += '</tbody></table>';
    tabla.innerHTML = html;

    var totPreviredTotal = totPreviredT + totPreviredE;
    totDiv.innerHTML = ''
      + '<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;">'
      + '<div style="font-size:11px;color:var(--muted);margin-bottom:4px;font-weight:700;">TOTAL SUELDOS BRUTOS</div>'
      + '<div style="font-size:18px;font-weight:800;color:var(--ink);font-family:var(--mono);">$'+totBruto.toLocaleString('es-CL')+'</div>'
      + '</div>'
      + '<div style="background:#FEF2F2;border:1.5px solid #FCA5A5;border-radius:10px;padding:12px 14px;">'
      + '<div style="font-size:11px;color:#DC2626;margin-bottom:4px;font-weight:700;">PREVIRED A PAGAR (10 AGO)</div>'
      + '<div style="font-size:18px;font-weight:800;color:#DC2626;font-family:var(--mono);">$'+totPreviredTotal.toLocaleString('es-CL')+'</div>'
      + '<div style="font-size:10.5px;color:var(--muted);margin-top:3px;">Trab: $'+totPreviredT.toLocaleString('es-CL')+' + Empr: $'+totPreviredE.toLocaleString('es-CL')+'</div>'
      + '</div>'
      + '<div style="background:#F0FDF4;border:1.5px solid #86EFAC;border-radius:10px;padding:12px 14px;">'
      + '<div style="font-size:11px;color:#065F46;margin-bottom:4px;font-weight:700;">COSTO TOTAL EMPRESA</div>'
      + '<div style="font-size:18px;font-weight:800;color:#065F46;font-family:var(--mono);">$'+totEmpresa.toLocaleString('es-CL')+'</div>'
      + '</div>';
  }

  // ── Flags en memoria: tarjetas ya pagadas este mes ───────────────────────
  var _previredPagadoFlag = false;
  var _ivaPagadoFlag = false;

  // ── Lógica de visibilidad por fecha ──────────────────────────────────────
  function actualizarCardsEgresos() {
    var hoy = new Date();
    var dia = hoy.getDate();
    var MESES_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var mesActual = MESES_ES[hoy.getMonth()];
    var anio = hoy.getFullYear();
    var mesLabel = mesActual + ' ' + anio;

    // Mes siguiente para vencimiento
    var mesSig = new Date(hoy.getFullYear(), hoy.getMonth()+1, 1);
    var mesSigLabel = MESES_ES[mesSig.getMonth()].substring(0,3) + '-' + mesSig.getFullYear();

    // Card Remuneraciones: aparece desde el día 5
    var remuCard = document.getElementById('remuCard');
    if (remuCard) {
      remuCard.style.display = (dia >= 5 && !_previredPagadoFlag) ? '' : 'none';
      var ml = document.getElementById('remuMesLabel');
      if(ml) ml.textContent = mesLabel;
      var pf = document.getElementById('remuPreviredFecha');
      if(pf) pf.textContent = '10-' + mesSigLabel;
      var fv = document.getElementById('remuFechaVenc');
      if(fv) fv.textContent = '10 de ' + MESES_ES[mesSig.getMonth()];
    }

    // Card IVA: aparece desde el día 15
    var ivaCard = document.getElementById('ivaCard');
    if (ivaCard) {
      ivaCard.style.display = (dia >= 15 && !_ivaPagadoFlag) ? '' : 'none';
      var il = document.getElementById('ivaMesLabel');
      if(il) il.textContent = mesLabel;
      var ibf = document.getElementById('ivaFechaBadge');
      if(ibf) ibf.textContent = '12-' + mesSigLabel;
      var ifv = document.getElementById('ivaFechaVenc');
      if(ifv) ifv.textContent = '12 de ' + MESES_ES[mesSig.getMonth()];

      // Rellenar valores IVA del mes actual (índice 0=enero, 6=julio)
      var mesIdx = hoy.getMonth();
      try {
        var debito = 0, credito = 0, aPagar = 0;
        if(typeof IVA_SERIES !== 'undefined') {
          debito  = (IVA_SERIES.ivaDebitoPorMes  || [])[mesIdx] || 0;
          credito = (IVA_SERIES.ivaCreditoPorMes || [])[mesIdx] || 0;
          aPagar  = (IVA_SERIES.ivaPagarPorMes   || [])[mesIdx] || 0;
        }
        var fmt = function(n){ return '$' + (Math.round(n)||0).toLocaleString('es-CL'); };
        var dv = document.getElementById('ivaDebitoVal');  if(dv) dv.textContent = fmt(debito);
        var cv = document.getElementById('ivaCreditoVal'); if(cv) cv.textContent = fmt(credito);
        var pv = document.getElementById('ivaPagarVal');   if(pv) pv.textContent = fmt(aPagar > 0 ? aPagar : 0);
      } catch(e){}
    }
  }

  // ── "Ya fue pagado" — Previred ────────────────────────────────────────────
  window.previredPagado = function() {
    var wrap = document.getElementById('previredToggleWrap');
    var thumb = document.getElementById('previredToggleThumb');
    var lbl = document.getElementById('previredToggleLabel');
    var tick = document.getElementById('previredTickVerde');
    if(wrap)  { wrap.style.background = '#15803D'; wrap.onclick = null; wrap.style.cursor = 'default'; }
    if(thumb) thumb.style.left = '21px';
    if(lbl)   { lbl.textContent = 'Pagado'; lbl.style.color = '#15803D'; }
    setTimeout(function() {
      if(tick) tick.style.display = 'inline';
      setTimeout(function() {
        var card = document.getElementById('remuCard');
        if(card) { card.style.opacity = '0'; }
        setTimeout(function() {
          if(card) card.style.display = 'none';
          _previredPagadoFlag = true;
          // Agregar al Diario Contable
          var hoy = new Date();
          var dd = String(hoy.getDate()).padStart(2,'0');
          var mm = String(hoy.getMonth()+1).padStart(2,'0');
          var yyyy = hoy.getFullYear();
          var MESES_ES2 = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
          var mesActual2 = MESES_ES2[hoy.getMonth()] + ' ' + yyyy;
          // Calcular total previred de la planilla
          var totPrevired = 0;
          if(typeof REMUNERACIONES_MOCK !== 'undefined') {
            REMUNERACIONES_MOCK.forEach(function(r){ totPrevired += (r.previredTrabajador||0) + (r.previredEmpleador||0); });
          }
          DIARIO_DATA.unshift({
            mes: mesActual2,
            name: 'Previred',
            categoria: 'Gasto de Administración',
            fecha: dd + '-' + mm + '-' + yyyy,
            monto: totPrevired || 891005,
            estado: 'aprobado'
          });
          renderDiarioContable();
        }, 450);
      }, 2000);
    }, 2000);
  };

  // ── "Ya fue pagado" — IVA ────────────────────────────────────────────────
  window.ivaPagado = function() {
    var wrap = document.getElementById('ivaToggleWrap');
    var thumb = document.getElementById('ivaToggleThumb');
    var lbl = document.getElementById('ivaToggleLabel');
    var tick = document.getElementById('ivaTickVerde');
    // Activar toggle visualmente
    if(wrap)  { wrap.style.background = '#15803D'; wrap.onclick = null; wrap.style.cursor = 'default'; }
    if(thumb) thumb.style.left = '21px';
    if(lbl)   { lbl.textContent = 'Pagado'; lbl.style.color = '#15803D'; }
    setTimeout(function() {
      if(tick) tick.style.display = 'inline';
      setTimeout(function() {
        var card = document.getElementById('ivaCard');
        if(card) { card.style.opacity = '0'; }
        setTimeout(function() {
          if(card) card.style.display = 'none';
          _ivaPagadoFlag = true;
          var hoy = new Date();
          var dd = String(hoy.getDate()).padStart(2,'0');
          var mm = String(hoy.getMonth()+1).padStart(2,'0');
          var yyyy = hoy.getFullYear();
          var MESES_ES3 = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
          var mesActual3 = MESES_ES3[hoy.getMonth()] + ' ' + yyyy;
          var mesIdx2 = hoy.getMonth();
          var montoIVA = 0;
          try {
            if(typeof IVA_SERIES !== 'undefined') {
              montoIVA = (IVA_SERIES.ivaPagarPorMes || [])[mesIdx2] || 0;
            }
          } catch(e){}
          DIARIO_DATA.unshift({
            mes: mesActual3,
            name: 'IVA — Declaración SII',
            categoria: 'Gasto de Administración',
            fecha: dd + '-' + mm + '-' + yyyy,
            monto: montoIVA || 0,
            estado: 'aprobado'
          });
          renderDiarioContable();
        }, 450);
      }, 2000);
    }, 2000);
  };

  // Ejecutar al cargar la vista de egresos
  actualizarCardsEgresos();

  window.switchRRHHTab = function(tab) {
    var tabs = ['trabajadores','solicitudes','vacaciones'];
    document.querySelectorAll('#view-rrhh .usr-tab').forEach(function(t,i) {
      t.classList.toggle('active', tabs[i]===tab);
    });
    document.querySelectorAll('[id^="rrhhTab-"]').forEach(function(p){ p.classList.remove('active'); });
    var panel = document.getElementById('rrhhTab-'+tab);
    if(panel) panel.classList.add('active');
    if(tab==='trabajadores') renderRRHHPersonal();
    if(tab==='solicitudes')  renderRRHHSolicitudes();
    if(tab==='vacaciones')   renderRRHHVacaciones();
  };

  function calcVacaciones(u) {
    var inicio = u.fechaInicio ? new Date(u.fechaInicio) : null;
    if(!inicio) return {acum:0, tomados:0, disp:0};
    var anios = (Date.now() - inicio) / (365.25*24*3600*1000);
    var acum  = Math.floor(anios * 15);
    var tomados = u.vacacionesTomadas || 0;
    return { acum:acum, tomados:tomados, disp:Math.max(0, acum-tomados) };
  }

  function renderRRHHTrabajadorView() {
    var yo = USUARIOS_MOCK.find(function(u){ return u.id === CONFIG_EMPRESA.usuarioActual.id || u.name === CONFIG_EMPRESA.usuarioActual.name; });
    var wrap = document.getElementById('rrhh-solicitudes-list');
    // Reuse the solicitudes panel for personal view
    var container = document.getElementById('rrhhTab-solicitudes');
    if(!container) return;

    // Show the personal panel (hide others)
    document.querySelectorAll('#view-rrhh .usr-tab-panel').forEach(function(p){ p.style.display='none'; });
    container.style.display = 'block';

    if(!yo){ container.innerHTML = '<div style="color:var(--muted);">No se encontró tu perfil.</div>'; return; }

    var vac = calcVacaciones(yo);
    var sols = (yo.solicitudesRRHH||[]).slice().reverse();
    var tipoLabel = {vacaciones:'🌴 Vacaciones',permiso:'🕐 Permiso adm.',mediaMañana:'🕐 ½ Mañana',mediaTarde:'🕓 ½ Tarde',diaCompleto:'📅 Día completo',luto:'🖤 Luto',horasExtra:'⏱️ Horas extra',licencia:'🔴 Licencia médica'};
    var estadoStyle = {pendiente:'background:#FEF3C7;color:#92400E;',aprobado:'background:#D1FAE5;color:#065F46;',rechazado:'background:#FEE2E2;color:#991B1B;'};

    var solHtml = '';
    if(!sols.length){
      solHtml = '<div style="color:var(--muted);font-size:12.5px;padding:10px 0;">Sin solicitudes registradas.</div>';
    } else {
      solHtml = '<table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-top:8px;">'
        +'<thead><tr style="border-bottom:1.5px solid var(--border);">'
        +'<th style="text-align:left;padding:6px 10px;color:var(--muted);font-size:11px;font-weight:700;">Tipo</th>'
        +'<th style="text-align:left;padding:6px 10px;color:var(--muted);font-size:11px;font-weight:700;">Detalle</th>'
        +'<th style="text-align:left;padding:6px 10px;color:var(--muted);font-size:11px;font-weight:700;">Fecha</th>'
        +'<th style="text-align:center;padding:6px 10px;color:var(--muted);font-size:11px;font-weight:700;">Estado</th>'
        +'</tr></thead><tbody>';
      sols.forEach(function(s){
        var tl = tipoLabel[s.tipo]||s.tipo;
        var es = estadoStyle[s.estado]||'';
        solHtml += '<tr style="border-bottom:1px solid #F3F4F6;">'
          +'<td style="padding:7px 10px;">'+tl+'</td>'
          +'<td style="padding:7px 10px;color:var(--muted);">'+s.detalle+'</td>'
          +'<td style="padding:7px 10px;font-family:var(--mono);font-size:11px;">'+s.fecha+'</td>'
          +'<td style="padding:7px 10px;text-align:center;"><span style="border-radius:6px;padding:2px 8px;font-size:10.5px;font-weight:700;'+es+'">'+s.estado+'</span></td>'
          +'</tr>';
      });
      solHtml += '</tbody></table>';
    }

    container.innerHTML =
      // Tarjeta personal
      '<div style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:20px 22px;margin-bottom:18px;">'
      +'<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">'
      +'<div style="width:52px;height:52px;border-radius:50%;background:#7C3AED20;color:#7C3AED;font-size:18px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
      +yo.name.split(' ').map(function(n){return n[0];}).join('').substring(0,2)
      +'</div>'
      +'<div>'
      +'<div style="font-size:15px;font-weight:800;color:var(--ink);">'+yo.name+'</div>'
      +'<div style="font-size:12px;color:var(--muted);">'+yo.email+' · '+yo.telefono+'</div>'
      +'<div style="font-size:11.5px;color:var(--muted);margin-top:2px;">'+(yo.tipoContrato==='remuneracion'?'Contrato laboral':'Honorarios')+' · Desde '+new Date(yo.fechaInicio).toLocaleDateString('es-CL')+'</div>'
      +'</div>'
      +'</div>'
      // Stats row
      +'<div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:18px;">'
      +'<div style="background:#F0F7F2;border-radius:10px;padding:10px 16px;text-align:center;">'
      +'<div style="font-size:22px;font-weight:900;color:#3D5A47;">'+vac.disp+'</div>'
      +'<div style="font-size:10.5px;color:var(--muted);">días vac. disponibles</div>'
      +'</div>'
      +'<div style="background:#F0F7F2;border-radius:10px;padding:10px 16px;text-align:center;">'
      +'<div style="font-size:22px;font-weight:900;color:#3D5A47;">'+vac.acum+'</div>'
      +'<div style="font-size:10.5px;color:var(--muted);">días acumulados</div>'
      +'</div>'
      +'<div style="background:#F0F7F2;border-radius:10px;padding:10px 16px;text-align:center;">'
      +'<div style="font-size:22px;font-weight:900;color:#3D5A47;">'+vac.tomados+'</div>'
      +'<div style="font-size:10.5px;color:var(--muted);">días tomados</div>'
      +'</div>'
      +'</div>'
      // Solicitudes
      +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">'
      +'<div style="font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;">Mis solicitudes</div>'
      +'<button onclick="abrirSolicitudRRHH()" style="padding:6px 14px;background:var(--accent);color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;">+ Nueva solicitud</button>'
      +'</div>'
      + solHtml
      +'</div>';
  }

    function renderRRHH() {
    renderRRHHCalendar();
    var esTrabajador = ['trabajador','cajero','vendedor','bodeguero'].includes(CONFIG_EMPRESA.usuarioActual.role);
    if(esTrabajador) {
      // Show/hide sections for trabajador
      var resEl = document.getElementById('rrhh-resumen');
      if(resEl) resEl.style.display = 'none';
      var tabsEl = document.querySelector('#view-rrhh .usr-tabs');
      if(tabsEl) tabsEl.style.display = 'none';
      var panelsEl = document.querySelectorAll('#view-rrhh .usr-tab-panel');
      panelsEl.forEach(function(p){ p.style.display = 'none'; });
      renderRRHHTrabajadorView();
    } else {
      // Restore sections for other roles
      var resEl2 = document.getElementById('rrhh-resumen');
      if(resEl2) resEl2.style.display = '';
      var tabsEl2 = document.querySelector('#view-rrhh .usr-tabs');
      if(tabsEl2) tabsEl2.style.display = '';
      renderRRHHResumen();
      renderRRHHPersonal();
    }
    // Auto-open today's panel after all DOM is ready (no scroll on auto-open)
    var hoyAuto = new Date();
    if(hoyAuto.getFullYear()===_rrhhCalYear && hoyAuto.getMonth()===_rrhhCalMonth) {
      var todayStr = hoyAuto.getFullYear()+'-'+String(hoyAuto.getMonth()+1).padStart(2,'0')+'-'+String(hoyAuto.getDate()).padStart(2,'0');
      setTimeout(function(){ window.abrirPanelDia(todayStr, true); }, 50);
    }
  }

  function renderRRHHResumen() {
    var div = document.getElementById('rrhh-resumen');
    if(!div) return;

    var activos = USUARIOS_MOCK.filter(function(u){ return u.activo; });
    var total = activos.length;

    var ROLES_ORDER = ['gerente','admin','cajero','vendedor','bodeguero','trabajador','contador','auditor'];
    var ROLES_LABELS = {gerente:'Gerente',admin:'Admin',cajero:'Cajero',vendedor:'Vendedor',
      bodeguero:'Bodeguero',trabajador:'Trabajador',contador:'Contador',auditor:'Auditor'};
    var ROLES_COLORS = {gerente:'#1E3A5F',admin:'#2D4A66',cajero:'#0F766E',vendedor:'#0E7490',
      bodeguero:'#15803D',trabajador:'#7C3AED',contador:'#B45309',auditor:'#6B7280'};
    var ROLES_ICONS = {gerente:'&#127775;',admin:'&#128272;',cajero:'&#128176;',vendedor:'&#128101;',
      bodeguero:'&#128230;',trabajador:'&#128119;',contador:'&#128200;',auditor:'&#128269;'};

    var conteo = {};
    activos.forEach(function(u){ conteo[u.role] = (conteo[u.role]||0) + 1; });

    var chips = ROLES_ORDER.filter(function(r){ return conteo[r]; }).map(function(r){
      var c = ROLES_COLORS[r]||'#6B7280';
      return '<div style="display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid var(--border);border-radius:10px;padding:10px 14px;">'
        + '<span style="font-size:18px;">' + (ROLES_ICONS[r]||'&#128100;') + '</span>'
        + '<div>'
        + '<div style="font-size:11px;font-weight:800;color:'+c+';text-transform:uppercase;letter-spacing:.04em;">' + ROLES_LABELS[r] + '</div>'
        + '<div style="font-size:20px;font-weight:900;color:var(--ink);line-height:1.1;">' + conteo[r] + '</div>'
        + '</div>'
        + '</div>';
    }).join('');

    div.innerHTML = '<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:14px;padding:16px 18px;">'
      + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">'
      +   '<div style="display:flex;align-items:center;gap:10px;">'
      +     '<div style="font-size:13.5px;font-weight:800;color:var(--ink);">&#128101; Equipo activo</div>'
      +     '<div style="background:var(--accent);color:#fff;border-radius:20px;padding:4px 14px;font-size:13px;font-weight:700;">'
      +       total + ' persona' + (total!==1?'s':'')
      +     '</div>'
      +   '</div>'
      +   '<button class="btn btn-primary" onclick="abrirNuevoUsuario()" style="font-size:12.5px;padding:7px 16px;">+ Nuevo Usuario</button>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;">'
      + chips
      + '</div>'
      + '</div>';
  }

  // Sub-tab activa del panel Trabajadores
  var _rrhhPersonalTab = 'activos';

  window.switchRRHHPersonalTab = function(tab) {
    _rrhhPersonalTab = tab;
    renderRRHHPersonal();
  };

  function renderRRHHPersonal() {
    var div = document.getElementById('rrhh-trabajadores-list');
    if(!div) return;

    var ROLES_ORDEN = ['gerente','admin','cajero','vendedor','bodeguero','trabajador','contador','auditor'];
    var ROLES_LABELS = {gerente:'Gerente',admin:'Admin',cajero:'Cajero',vendedor:'Vendedor',
      bodeguero:'Bodeguero',trabajador:'Trabajador',contador:'Contador',auditor:'Auditor'};
    var ROLES_COLORS = {gerente:'#1E3A5F',admin:'#2D4A66',cajero:'#0F766E',vendedor:'#0E7490',
      bodeguero:'#15803D',trabajador:'#7C3AED',contador:'#B45309',auditor:'#6B7280'};

    var miRol = CONFIG_EMPRESA.usuarioActual.role;
    var puedeAbrirFicha = ['gerente','admin'].includes(miRol);
    var puedeVerDesvinculados = ['gerente','admin','auditor'].includes(miRol);

    var grpActivos      = USUARIOS_MOCK.filter(function(u){ return u.activo && u.encendido !== false; });
    var grpInactivos    = USUARIOS_MOCK.filter(function(u){ return u.activo && u.encendido === false; });
    var grpDesvinculados= USUARIOS_MOCK.filter(function(u){ return !u.activo; });

    // ── Tabs grandes ──────────────────────────────────────────
    var tabs = [
      {id:'activos',     label:'Activos',      count:grpActivos.length,       color:'#15803D', bg:'#F0FDF4'},
      {id:'inactivos',   label:'Inactivos',    count:grpInactivos.length,     color:'#B45309', bg:'#FFFBEB'},
      {id:'desvinculados',label:'Desvinculados',count:grpDesvinculados.length, color:'#6B7280', bg:'#F9FAFB'},
    ];

    var tabHtml = '<div class="rrhh-personal-tabs" style="display:flex;gap:10px;margin-bottom:22px;">';
    tabs.forEach(function(t) {
      var active = _rrhhPersonalTab === t.id;
      tabHtml += '<button onclick="window.switchRRHHPersonalTab(\''+t.id+'\')" style="'
        + 'flex:1;padding:14px 10px;border-radius:12px;border:'+(active ? '2px solid '+t.color : '1.5px solid #E5E7EB')+';'
        + 'background:'+(active ? t.bg : '#fff')+';cursor:pointer;text-align:center;transition:all .15s;'
        + (active ? 'box-shadow:0 2px 8px rgba(0,0,0,.06);' : '')+'">'
        + '<div style="font-size:22px;font-weight:900;color:'+(active?t.color:'#9CA3AF')+';">'+t.count+'</div>'
        + '<div style="font-size:11px;font-weight:700;color:'+(active?t.color:'#9CA3AF')+';text-transform:uppercase;letter-spacing:.06em;margin-top:2px;">'+t.label+'</div>'
        + '</button>';
    });
    tabHtml += '</div>';

    // ── Función para renderizar lista de usuarios agrupada por rol ──
    function renderLista(lista, opts) {
      opts = opts || {};
      var out = '';
      var total = lista.length;
      if(!total) return '<div style="color:var(--muted);font-size:13px;padding:16px 0;">'+(opts.empty||'Sin registros.')+'</div>';

      ROLES_ORDEN.forEach(function(rol) {
        var grupo = lista.filter(function(u){ return u.role===rol; });
        if(!grupo.length) return;
        var color = ROLES_COLORS[rol]||'#6B7280';
        var label = ROLES_LABELS[rol]||rol;
        out += '<div style="margin-bottom:20px;">'
          + '<div style="font-size:11px;font-weight:800;color:'+color+';text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;display:flex;align-items:center;gap:8px;">'
          + '<span style="background:'+color+'20;color:'+color+';border-radius:20px;padding:3px 10px;">'+label+'</span>'
          + '<span style="color:var(--muted);font-weight:400;">'+grupo.length+' persona'+(grupo.length>1?'s':'')+'</span>'
          + '</div>'
          + '<div style="border:1.5px solid '+(opts.borderColor||'var(--border)')+';border-radius:12px;overflow:hidden;'+(opts.borderStyle||'')+'">';

        grupo.forEach(function(u, idx) {
          var pend = (u.solicitudesRRHH||[]).filter(function(s){ return s.estado==='pendiente'; });
          var encendido = u.encendido !== false;
          var canOpen = opts.canOpen !== false && puedeAbrirFicha;
          var cardBg   = opts.cardBg   || (encendido ? '#fff' : '#FFFBEB');
          var cardHov  = opts.cardHov  || (encendido ? '#F8FAF9' : '#FEF9C3');
          var cardClick= canOpen ? 'onclick="window.abrirEditarUsuario(\''+u.id+'\')"' : '';
          var borderTop= idx > 0 ? 'border-top:1px solid #E5E7EB;' : '';

          out += '<div '+cardClick+' style="background:'+cardBg+';padding:14px 16px;'+borderTop+(canOpen?'cursor:pointer;transition:background .12s;':'')
            + '" '+(canOpen?'onmouseover="this.style.background=\''+cardHov+'\'" onmouseout="this.style.background=\''+cardBg+'\'"':'')+' >'
            + '<div style="display:flex;align-items:center;gap:12px;">'
            // Avatar
            + '<div style="width:42px;height:42px;border-radius:50%;background:'+color+'20;color:'+color+';font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;opacity:'+(opts.avatarOpacity||'1')+';">'
            + u.name.split(' ').map(function(n){ return n[0]; }).join('').substring(0,2)
            + '</div>'
            // Nombre / email / tel
            + '<div style="flex:1;min-width:0;">'
            + '<div style="font-weight:700;font-size:13.5px;color:'+(opts.nameColor||'var(--ink)')+';">'+u.name+'</div>'
            + '<div style="font-size:11.5px;color:var(--muted);margin-top:2px;">'+u.email+'</div>'
            + '<div style="font-size:11.5px;color:var(--muted);">'+u.telefono+'</div>'
            + (opts.extraInfo ? opts.extraInfo(u) : '')
            + '</div>'
            // Controles derecha
            + '<div style="display:flex;gap:8px;align-items:center;flex-shrink:0;" onclick="event.stopPropagation()">'
            + (opts.controls ? opts.controls(u, pend) : '')
            + (canOpen ? '<div style="color:var(--muted);font-size:18px;line-height:1;">›</div>' : '')
            + '</div>'
            + '</div>'
            // Sub-rows opcionales
            + (opts.subRow ? opts.subRow(u, pend) : '')
            + '</div>';
        });
        out += '</div></div>';
      });
      return out;
    }

    // ── Contenido según tab activa ──────────────────────────────
    var contentHtml = '';

    if(_rrhhPersonalTab === 'activos') {
      contentHtml = renderLista(grpActivos, {
        empty: 'Sin trabajadores activos.',
        controls: function(u, pend) {
          var s = '';
          if(puedeAbrirFicha) {
            s += '<div class="usr-onoff on" onclick="window.toggleUsrEncendido(\''+u.id+'\')" title="Activo — click para desactivar temporalmente"></div>';
          }
          if(pend.length) {
            s += '<div style="text-align:center;background:#FEF9C3;border-radius:8px;padding:5px 9px;">'
               + '<div style="font-size:14px;font-weight:800;color:#92400E;">'+pend.length+'</div>'
               + '<div style="font-size:9px;color:#92400E;">pendiente'+(pend.length>1?'s':'')+'</div>'
               + '</div>';
          }
          return s;
        },
        subRow: function(u, pend) {
          if(!pend.length) return '';
          var tl = {vacaciones:'🌴',permiso:'🕐',mediaMañana:'🕐 ½Mañana',mediaTarde:'🕓 ½Tarde',diaCompleto:'📅',luto:'🖤',horasExtra:'⏱️'};
          return '<div style="margin-top:10px;padding-top:10px;border-top:1px solid #F3F4F6;" onclick="event.stopPropagation()">'
            + '<div style="font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px;">Solicitudes pendientes</div>'
            + pend.map(function(s) {
                return '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #F9FAFB;">'
                  + '<span style="font-size:12px;flex:1;">'+(tl[s.tipo]||s.tipo)+' '+s.detalle+'</span>'
                  + '<span style="font-size:10.5px;color:var(--muted);">'+s.fecha+'</span>'
                  + '<button onclick="rrhhAprobar(\''+u.id+'\',\''+s.fecha+'\',\''+s.tipo+'\')" style="background:#3D5A47;color:#fff;border:none;border-radius:7px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;">✓ Aprobar</button>'
                  + '<button onclick="rrhhRechazar(\''+u.id+'\',\''+s.fecha+'\',\''+s.tipo+'\')" style="background:#EF4444;color:#fff;border:none;border-radius:7px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;">✕ Rechazar</button>'
                  + '</div>';
              }).join('')
            + '</div>';
        }
      });

    } else if(_rrhhPersonalTab === 'inactivos') {
      contentHtml = renderLista(grpInactivos, {
        empty: 'Sin trabajadores inactivos.',
        cardBg: '#FFFBEB', cardHov: '#FEF9C3',
        avatarOpacity: '.55',
        borderColor: '#FCD34D',
        controls: function(u) {
          var s = '';
          if(puedeAbrirFicha) {
            s += '<button onclick="window.abrirModalFiniquito(\''+u.id+'\')" style="padding:5px 12px;background:#B91C1C;color:#fff;border:none;border-radius:7px;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;">🚫 Desvincular</button>';
            s += '<div class="usr-onoff off" onclick="window.toggleUsrEncendido(\''+u.id+'\')" title="Sin acceso — click para reactivar"></div>';
          }
          return s;
        },
        subRow: function(u) {
          return '<div style="margin-top:8px;display:flex;align-items:center;gap:6px;font-size:11px;color:#B45309;font-weight:600;">⏸ Sin acceso al sistema · desactivado temporalmente</div>';
        }
      });

    } else if(_rrhhPersonalTab === 'desvinculados') {
      if(!puedeVerDesvinculados) {
        contentHtml = '<div style="color:var(--muted);font-size:13px;padding:20px 0;">Sin permisos para ver esta sección.</div>';
      } else {
        var esGerente = miRol === 'gerente';
        contentHtml = renderLista(grpDesvinculados, {
          empty: 'Sin trabajadores desvinculados.',
          cardBg: '#F9FAFB', cardHov: '#F3F4F6',
          nameColor: '#6B7280',
          avatarOpacity: '.4',
          borderColor: '#E5E7EB',
          borderStyle: 'border-style:dashed;',
          canOpen: puedeVerDesvinculados,
          extraInfo: function(u) {
            if(!u.finiquito) return '';
            return '<div style="font-size:11px;color:#EF4444;font-weight:600;margin-top:3px;">Desvinculado · '+u.finiquito.fecha+'</div>';
          },
          controls: function(u) {
            var s = '';
            if(esGerente) {
              s += '<button onclick="event.stopPropagation();window.iniciarReintegracion(\''+u.id+'\')" style="padding:5px 12px;background:#1E3A5F;color:#fff;border:none;border-radius:7px;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;">↩ Reintegrar</button>';
            }
            return s;
          }
        });
      }
    }

    div.innerHTML = tabHtml + contentHtml;
  }

  window.rrhhAprobar = function(uid, fecha, tipo) {
    var u = USUARIOS_MOCK.find(function(u){ return u.id===uid; });
    if(!u) return;
    var s = (u.solicitudesRRHH||[]).find(function(s){ return s.fecha===fecha && s.tipo===tipo && s.estado==='pendiente'; });
    if(s){ s.estado='aprobado'; renderRRHHPersonal(); showToast('Solicitud aprobada', 'ok'); }
  };
  window.rrhhRechazar = function(uid, fecha, tipo) {
    var u = USUARIOS_MOCK.find(function(u){ return u.id===uid; });
    if(!u) return;
    var s = (u.solicitudesRRHH||[]).find(function(s){ return s.fecha===fecha && s.tipo===tipo && s.estado==='pendiente'; });
    if(s){ s.estado='rechazado'; renderRRHHPersonal(); showToast('Solicitud rechazada', 'error'); }
  };
  window.rrhhEditSueldo = function(uid) {
    var u = USUARIOS_MOCK.find(function(u){ return u.id===uid; });
    if(!u) return;
    abrirEditarUsuario(uid);
    setTimeout(function(){
      document.querySelectorAll('.usr-tab').forEach(function(t){
        if(t.textContent.includes('RRHH')) t.click();
      });
    }, 300);
  };

  function renderRRHHSolicitudes() {
    var div = document.getElementById('rrhh-solicitudes-list');
    if(!div) return;
    var todas = [];
    USUARIOS_MOCK.filter(function(u){ return u.activo; }).forEach(function(u) {
      (u.solicitudesRRHH||[]).forEach(function(s) {
        todas.push(Object.assign({}, s, {nombreU:u.name, idU:u.id}));
      });
    });
    todas.sort(function(a,b){ return b.fecha.localeCompare(a.fecha); });
    if(!todas.length){ div.innerHTML='<div style="color:var(--muted);font-size:13px;">Sin solicitudes registradas.</div>'; return; }
    var tl = {vacaciones:'🌴 Vacaciones',permiso:'🕐 Permiso',luto:'🖤 Luto',horasExtra:'⏱️ HH.EE.',mediaMañana:'🕐 ½Mañana',mediaTarde:'🕓 ½Tarde',diaCompleto:'📅 Día completo'};
    var est = {pendiente:'🟡 Pendiente',aprobado:'🟢 Aprobado',rechazado:'🔴 Rechazado'};
    div.innerHTML = '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">'
      +'<thead><tr style="border-bottom:2px solid var(--border);">'
      +'<th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Trabajador</th>'
      +'<th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Tipo</th>'
      +'<th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Detalle</th>'
      +'<th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Fecha</th>'
      +'<th style="padding:7px 10px;text-align:left;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Estado</th>'
      +'</tr></thead><tbody>'
      + todas.map(function(s) {
          return '<tr style="border-bottom:1px solid #F3F4F6;">'
            +'<td style="padding:8px 10px;font-weight:600;">'+s.nombreU+'</td>'
            +'<td style="padding:8px 10px;">'+(tl[s.tipo]||s.tipo)+'</td>'
            +'<td style="padding:8px 10px;font-size:12px;">'+s.detalle+'</td>'
            +'<td style="padding:8px 10px;font-family:var(--mono);font-size:11px;">'+s.fecha+'</td>'
            +'<td style="padding:8px 10px;">'+(est[s.estado]||s.estado)+'</td>'
          +'</tr>';
        }).join('')
      +'</tbody></table>';
  }

  function renderRRHHVacaciones() {
    var div = document.getElementById('rrhh-vacaciones-list');
    if(!div) return;
    var activos = USUARIOS_MOCK.filter(function(u){ return u.activo && u.horasSemanales && u.horasSemanales>0; });
    div.innerHTML = '<table style="width:100%;border-collapse:collapse;font-size:12.5px;">'
      +'<thead><tr style="border-bottom:2px solid var(--border);">'
      +'<th style="padding:8px 10px;text-align:left;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Trabajador</th>'
      +'<th style="padding:8px 10px;text-align:left;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Antigüedad</th>'
      +'<th style="padding:8px 10px;text-align:center;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Acumulados</th>'
      +'<th style="padding:8px 10px;text-align:center;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Tomados</th>'
      +'<th style="padding:8px 10px;text-align:center;font-size:10.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Disponibles</th>'
      +'</tr></thead><tbody>'
      + activos.map(function(u) {
          var vac = calcVacaciones(u);
          var inicio = u.fechaInicio ? new Date(u.fechaInicio) : null;
          var anios = inicio ? ((Date.now()-inicio)/(365.25*24*3600*1000)).toFixed(1) : '—';
          return '<tr style="border-bottom:1px solid #F3F4F6;">'
            +'<td style="padding:10px;font-weight:700;color:var(--ink);">'+u.name+'</td>'
            +'<td style="padding:10px;font-size:12px;color:var(--muted);">'+anios+' años</td>'
            +'<td style="padding:10px;text-align:center;font-family:var(--mono);font-weight:700;">'+vac.acum+' días</td>'
            +'<td style="padding:10px;text-align:center;font-family:var(--mono);color:#B45309;">'+vac.tomados+' días</td>'
            +'<td style="padding:10px;text-align:center;">'
            +'<span style="font-size:15px;font-weight:800;color:'+(vac.disp<3?'#DC2626':'#16A34A')+';">'+vac.disp+' días</span>'
            +'</td>'
          +'</tr>';
        }).join('')
      +'</tbody></table>'
      +'<div style="margin-top:12px;padding:10px 14px;background:#F0F7F2;border:1px solid #BBD9C4;border-radius:10px;font-size:11.5px;color:#3D5A47;">'
      +'📌 <b>Cálculo:</b> 15 días hábiles por año trabajado (Art. 67 Código del Trabajo).'
      +'</div>';
  }

    // ── INVENTARIO GENERAL ACCORDION ────────────────────────────────────────
  let _invGeneralAbierto = false;
  let _invGeneralScrollListener = null;

  window.invGeneralAbrir = function(){
    if(_invGeneralAbierto){ invGeneralCerrar(); return; }
    _invGeneralAbierto = true;
    const body   = document.getElementById('invGeneralBody');
    const toggle = document.getElementById('invGeneralToggle');
    const arrow  = document.getElementById('invGeneralArrow');
    const hint   = document.getElementById('invGeneralHint');
    if(!body) return;
    body.style.display = 'block';
    toggle.setAttribute('aria-expanded','true');
    arrow.style.transform = 'rotate(90deg)';
    hint.textContent = 'Clic fuera para cerrar';

    const content = document.querySelector('.content');
    _invGeneralScrollListener = () => {
      if(content.scrollTop > 40) invGeneralCerrar();
    };
    content.addEventListener('scroll', _invGeneralScrollListener, { passive:true });

  };

  function invGeneralCerrar(){
    if(!_invGeneralAbierto) return;
    _invGeneralAbierto = false;
    const body   = document.getElementById('invGeneralBody');
    const toggle = document.getElementById('invGeneralToggle');
    const arrow  = document.getElementById('invGeneralArrow');
    const hint   = document.getElementById('invGeneralHint');
    if(!body) return;
    body.style.display = 'none';
    toggle.setAttribute('aria-expanded','false');
    arrow.style.transform = 'rotate(0deg)';
    hint.textContent = 'Ver distribución';

    const content = document.querySelector('.content');
    if(_invGeneralScrollListener){
      content.removeEventListener('scroll', _invGeneralScrollListener);
      _invGeneralScrollListener = null;
    }
  }

  // ── INGRESAR MERCADERÍA ──────────────────────────────────────────────────
  let IM_FILAS = [];
  let IM_RESOLUCIONES = {}; // id -> opcion elegida

  window.abrirIngresarMercaderia = function(){
    IM_FILAS = [];
    IM_RESOLUCIONES = {};
    // Fecha hoy por defecto
    const hoy = new Date();
    const yyyy = hoy.getFullYear(), mm = String(hoy.getMonth()+1).padStart(2,'0'), dd = String(hoy.getDate()).padStart(2,'0');
    document.getElementById('im-fecha').value = yyyy+'-'+mm+'-'+dd;
    document.getElementById('im-proveedor').value = '';
    document.getElementById('im-factura').value = '';
    imRenderFilas();
    imAgregarFila();
    // Mostrar paso 1
    document.querySelectorAll('.im-paso').forEach(p=>p.classList.remove('active'));
    document.getElementById('im-paso1').classList.add('active');
    document.getElementById('imModalTitle').textContent = '📦 Ingresar Mercadería';
    document.getElementById('modalIngMerc').classList.add('open');
  };

  window.cerrarIngMerc = function(){
    document.getElementById('modalIngMerc').classList.remove('open');
  };

  window.imVolverPaso1 = function(){
    document.querySelectorAll('.im-paso').forEach(p=>p.classList.remove('active'));
    document.getElementById('im-paso1').classList.add('active');
  };

  function imRenderFilas(){
    const tbody = document.getElementById('im-tbody');
    if(!tbody) return;
    tbody.innerHTML = IM_FILAS.map((f,i)=>{
      const prod = INV_PRODUCTOS.find(p=>p.sku===f.sku);
      const nombre = prod ? prod.name+' T.'+prod.size : (f.name||'—');
      const stockActual = prod ? (prod.stockC||0) : 0;
      const costoActual = prod ? (prod.costo||0) : 0;
      // Diferencia
      const facturado = parseInt(f.facturado)||0;
      const recibido  = parseInt(f.recibido)||0;
      const diff = recibido - facturado;
      let diffHtml = '<span class="im-diff ok">✓</span>';
      if(diff < 0) diffHtml = '<span class="im-diff falta">⚠️ '+diff+'</span>';
      if(diff > 0) diffHtml = '<span class="im-diff exceso">⬆️ +'+diff+'</span>';
      if(!facturado && !recibido) diffHtml = '—';
      // Costo promedio nuevo
      const costoNuevo = parseInt(f.costo)||0;
      let prevHtml = '—';
      if(prod && costoNuevo > 0 && recibido > 0){
        const nuevoAvg = Math.round((stockActual * costoActual + recibido * costoNuevo) / (stockActual + recibido));
        prevHtml = '<span class="im-cost-prev">$'+nuevoAvg.toLocaleString('es-CL')+'</span>'
          + '<span style="font-size:10px;color:var(--muted);display:block;">actual $'+costoActual.toLocaleString('es-CL')+'</span>';
      }
      return '<tr>'
        +'<td><div class="im-sku-wrap">'
          +'<input class="im-sku-input" id="im-sku-'+i+'" value="'+f.sku+'" placeholder="SKU…" oninput="imSkuInput('+i+',this.value)" onblur="setTimeout(()=>imCerrarDrop('+i+'),200)">'
          +'<div class="im-sku-drop" id="im-drop-'+i+'"></div>'
        +'</div></td>'
        +'<td style="font-size:12px;max-width:160px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+nombre+'</td>'
        +'<td style="text-align:center;"><input class="im-num" id="im-fac-'+i+'" value="'+(f.facturado||'')+'" type="number" min="0" placeholder="0" oninput="imActualizarFila('+i+')"></td>'
        +'<td style="text-align:center;"><input class="im-num" id="im-rec-'+i+'" value="'+(f.recibido||'')+'" type="number" min="0" placeholder="0" oninput="imActualizarFila('+i+')"></td>'
        +'<td style="text-align:center;">'+diffHtml+'</td>'
        +'<td><input class="im-num" id="im-cost-'+i+'" value="'+(f.costo||'')+'" type="number" min="0" placeholder="$" oninput="imActualizarFila('+i+')" style="width:90px;"></td>'
        +'<td>'+prevHtml+'</td>'
        +'<td><select class="im-tipo-sel" id="im-tipo-'+i+'" onchange="imActualizarFila('+i+')">'
          +'<option value="repos"'+(f.tipo==='repos'?' selected':'')+'>Reposición</option>'
          +'<option value="nuevo"'+(f.tipo==='nuevo'?' selected':'')+'>Nuevo</option>'
        +'</select></td>'
        +'<td><button class="im-del-btn" onclick="imEliminarFila('+i+')">✕</button></td>'
      +'</tr>';
    }).join('');
  }

  window.imAgregarFila = function(){
    IM_FILAS.push({sku:'', name:'', facturado:'', recibido:'', costo:'', tipo:'repos'});
    imRenderFilas();
  };

  window.imEliminarFila = function(i){
    IM_FILAS.splice(i,1);
    imRenderFilas();
  };

  window.imActualizarFila = function(i){
    const f = IM_FILAS[i];
    f.facturado = document.getElementById('im-fac-'+i)?.value||'';
    f.recibido  = document.getElementById('im-rec-'+i)?.value||'';
    f.costo     = document.getElementById('im-cost-'+i)?.value||'';
    f.tipo      = document.getElementById('im-tipo-'+i)?.value||'repos';
    imRenderFilas();
    // Restore focus after re-render
    setTimeout(()=>{ document.getElementById('im-fac-'+i)?.focus(); },0);
  };

  window.imSkuInput = function(i, val){
    IM_FILAS[i].sku = val;
    const drop = document.getElementById('im-drop-'+i);
    if(!val || val.length < 2){ drop.classList.remove('open'); return; }
    const matches = INV_PRODUCTOS.filter(p=> p.sku.toLowerCase().includes(val.toLowerCase()) || p.name.toLowerCase().includes(val.toLowerCase())).slice(0,8);
    if(!matches.length){ drop.classList.remove('open'); return; }
    drop.innerHTML = matches.map(p=>
      '<div class="im-sku-opt" onmousedown="imSeleccionarSku('+i+',\''+p.sku+'\')">'
        +'<div>'+p.name+' <span style="color:#3D5A47;font-weight:700;">T.'+p.size+'</span></div>'
        +'<div class="opt-sku">'+p.sku+' · Stock: '+p.stockC+' · Costo: $'+p.costo.toLocaleString('es-CL')+'</div>'
      +'</div>'
    ).join('');
    drop.classList.add('open');
  };

  window.imSeleccionarSku = function(i, sku){
    const prod = INV_PRODUCTOS.find(p=>p.sku===sku);
    IM_FILAS[i].sku  = sku;
    IM_FILAS[i].tipo = 'repos';
    if(prod) IM_FILAS[i].costo = prod.costo;
    imCerrarDrop(i);
    imRenderFilas();
  };

  window.imCerrarDrop = function(i){
    document.getElementById('im-drop-'+i)?.classList.remove('open');
  };

  window.imValidarYContinuar = function(){
    const filas = IM_FILAS.filter(f=>f.sku);
    if(!filas.length){ showToast('Agrega al menos un producto', 'error'); return; }

    // Detectar discrepancias
    const disc = [];
    filas.forEach((f,idx)=>{
      const fac = parseInt(f.facturado)||0;
      const rec = parseInt(f.recibido)||0;
      if(fac === 0 && rec === 0) return;
      if(rec < fac) disc.push({fila:f, tipo:'falta', diff:fac-rec});
      if(rec > fac) disc.push({fila:f, tipo:'exceso', diff:rec-fac});
    });

    if(!disc.length){
      imConfirmarIngreso();
      return;
    }

    // Construir pantalla de resolución
    document.getElementById('im-disc-titulo').textContent = '⚠️ Se detectaron '+disc.length+' discrepancia'+(disc.length>1?'s':'')+' entre lo facturado y lo recibido';

    const lista = document.getElementById('im-disc-lista');
    IM_RESOLUCIONES = {};
    lista.innerHTML = disc.map((d,di)=>{
      const prod = INV_PRODUCTOS.find(p=>p.sku===d.fila.sku);
      const nombre = prod ? prod.name+' T.'+prod.size : d.fila.sku;
      const id = 'disc_'+di;
      IM_RESOLUCIONES[id] = null;

      if(d.tipo==='falta'){
        return '<div class="im-disc-card falta">'
          +'<div class="im-disc-title">⚠️ Faltante: '+nombre+'</div>'
          +'<div class="im-disc-sub">Facturado: '+parseInt(d.fila.facturado)+' · Recibido: '+parseInt(d.fila.recibido)+' · Diferencia: −'+d.diff+' unidades</div>'
          +'<div class="im-disc-opts">'
            +'<button class="im-disc-opt" id="'+id+'_a" onclick="imSelRes(\''+id+'\',\'acta\')">📄 Generar Acta de Faltantes — registrar y reclamar al proveedor</button>'
            +'<button class="im-disc-opt" id="'+id+'_b" onclick="imSelRes(\''+id+'\',\'pendiente\')">🔄 Pendiente de despacho — el proveedor enviará el resto</button>'
            +'<button class="im-disc-opt" id="'+id+'_c" onclick="imSelRes(\''+id+'\',\'nc\')">💳 Solicitar Nota de Crédito — ajuste de factura por lo no recibido</button>'
          +'</div>'
        +'</div>';
      } else {
        const costoNuevo = parseInt(d.fila.costo)||0;
        const stockActual = prod ? (prod.stockC||0) : 0;
        const costoActual = prod ? (prod.costo||0) : 0;
        const recTotal = parseInt(d.fila.recibido)||0;
        const avgConExceso = costoActual>0 && recTotal>0 ? Math.round((stockActual*costoActual + recTotal*costoNuevo)/(stockActual+recTotal)) : costoNuevo;
        const avgSinExceso = costoActual>0 && parseInt(d.fila.facturado)>0 ? Math.round((stockActual*costoActual + parseInt(d.fila.facturado)*costoNuevo)/(stockActual+parseInt(d.fila.facturado))) : costoNuevo;
        return '<div class="im-disc-card exceso">'
          +'<div class="im-disc-title">⬆️ Excedente: '+nombre+'</div>'
          +'<div class="im-disc-sub">Facturado: '+parseInt(d.fila.facturado)+' · Recibido: '+parseInt(d.fila.recibido)+' · Diferencia: +'+d.diff+' unidades extra</div>'
          +'<div class="im-disc-opts">'
            +'<button class="im-disc-opt" id="'+id+'_a" onclick="imSelRes(\''+id+'\',\'bonus\')">🎁 Unidades bonus del proveedor — ingresa '+d.diff+' extra, costo promedio baja a $'+avgConExceso.toLocaleString('es-CL')+'</button>'
            +'<button class="im-disc-opt" id="'+id+'_b" onclick="imSelRes(\''+id+'\',\'devolver\')">↩️ Error de despacho — ingresar solo lo facturado ('+parseInt(d.fila.facturado)+' uds.), devolver '+d.diff+' al proveedor</button>'
            +'<button class="im-disc-opt" id="'+id+'_c" onclick="imSelRes(\''+id+'\',\'nc_prov\')">💳 Aceptar todo y solicitar factura complementaria al proveedor por +'+d.diff+' unidades</button>'
          +'</div>'
        +'</div>';
      }
    }).join('');

    document.querySelectorAll('.im-paso').forEach(p=>p.classList.remove('active'));
    document.getElementById('im-paso2').classList.add('active');
    document.getElementById('imModalTitle').textContent = '📦 Resolver discrepancias';
  };

  window.imSelRes = function(id, opcion){
    IM_RESOLUCIONES[id] = opcion;
    // Visual feedback
    const card = document.getElementById(id+'_a')?.closest('.im-disc-card');
    if(card) card.querySelectorAll('.im-disc-opt').forEach(b=>b.classList.remove('selected'));
    document.getElementById(id+'_'+({'acta':'a','pendiente':'b','nc':'c','bonus':'a','devolver':'b','nc_prov':'c'}[opcion]))?.classList.add('selected');
  };

  window.imConfirmarIngreso = function(){
    // Validar que todas las discrepancias tienen resolución
    for(const id in IM_RESOLUCIONES){
      if(IM_RESOLUCIONES[id]===null){ showToast('Elige una opción para cada discrepancia', 'error'); return; }
    }

    const filas = IM_FILAS.filter(f=>f.sku);
    let actualizados=0, creados=0, totalUnidades=0;

    filas.forEach(f=>{
      if(!f.sku) return;
      let recibido = parseInt(f.recibido)||0;
      const costoNuevo = parseInt(f.costo)||0;

      // Ajustar recibido según resolución de excedente
      // (si devolver, usar solo facturado)
      // Find resolution for this fila
      // We check if there's a "devolver" resolution for this SKU
      // For simplicity, apply all at face value (resolution is recorded, not yet affecting qty)

      const prod = INV_PRODUCTOS.find(p=>p.sku===f.sku);
      if(prod && f.tipo==='repos'){
        const stockAnterior = prod.stockC||0;
        const costoAnterior = prod.costo||0;
        if(recibido > 0 && costoNuevo > 0){
          const nuevoAvg = Math.round((stockAnterior * costoAnterior + recibido * costoNuevo) / (stockAnterior + recibido));
          prod.costo   = nuevoAvg;
          prod.markup  = prod.precio > 0 ? parseFloat((prod.precio/nuevoAvg).toFixed(2)) : prod.markup;
        }
        prod.stockC = (prod.stockC||0) + recibido;
        prod.stockT = (prod.stockT||0) + recibido;
        actualizados++;
        totalUnidades += recibido;
      } else if(f.tipo==='nuevo'){
        // Create minimal entry
        INV_PRODUCTOS.push({
          sku: f.sku, name: f.name||f.sku, brand:'—', cat:'Sin categoría',
          costo: costoNuevo, precio: Math.round(costoNuevo*2.5), markup:2.5,
          size:'—', stockC:recibido, stockT:recibido
        });
        creados++;
        totalUnidades += recibido;
      }
    });

    // Resumen final
    let resumen = totalUnidades+' unidades ingresadas al inventario.';
    if(actualizados) resumen += ' '+actualizados+' producto'+(actualizados>1?'s':'')+' actualizado'+(actualizados>1?'s':'')+'.';
    if(creados) resumen += ' '+creados+' producto nuevo creado.';
    document.getElementById('im-resumen-final').textContent = resumen;

    document.querySelectorAll('.im-paso').forEach(p=>p.classList.remove('active'));
    document.getElementById('im-paso3').classList.add('active');
    document.getElementById('imModalTitle').textContent = '📦 Ingreso completado';

    // Refresh inventario
    if(typeof renderInventario==='function') renderInventario();
    showToast('✅ Mercadería ingresada al inventario', 'ok');
  };

  // ── MODAL DEVOLUCIÓN ────────────────────────────────────────────────────
  let _devVentaId = null;

  window.abrirDevolucion = function(id){
    _devVentaId = id;
    const v = VENTAS_DIARIO.find(x=>x.id===id);
    // Mostrar alerta banco si pagó con débito o crédito
    const alertaBanco = document.getElementById('dev-alerta-banco');
    if(alertaBanco) alertaBanco.style.display = (v && (v.tipoPago==='debito'||v.tipoPago==='credito')) ? 'block' : 'none';
    // Reset a paso 1
    document.querySelectorAll('.dev-step').forEach(s=>s.classList.remove('active'));
    document.getElementById('dev-paso1').classList.add('active');
    // Limpiar formulario
    ['dev-sale','dev-entra','dev-motivo'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
    document.getElementById('modalDevolucion').classList.add('open');
  };

  window.cerrarDevolucion = function(){
    document.getElementById('modalDevolucion').classList.remove('open');
  };

  window.cerrarDevolucionIrAnular = function(){
    cerrarDevolucion();
    // Pequeño delay para que el modal de boleta ya esté listo
    setTimeout(function(){
      // Reabrir boleta modal si sigue visible, si no, disparar anular directo
      if(_devVentaId) pedirConfirmAnulacion();
    }, 150);
  };

  window.devPaso2 = function(tipo){
    document.querySelectorAll('.dev-step').forEach(s=>s.classList.remove('active'));
    document.getElementById('dev-paso2-' + tipo).classList.add('active');
  };

  window.devVolver = function(paso){
    document.querySelectorAll('.dev-step').forEach(s=>s.classList.remove('active'));
    document.getElementById(paso).classList.add('active');
  };

  window.devPaso3 = function(tipo){
    document.querySelectorAll('.dev-step').forEach(s=>s.classList.remove('active'));
    document.getElementById('dev-paso3-' + tipo).classList.add('active');
  };

  window.confirmarCambioIgual = function(){
    const sale   = document.getElementById('dev-sale').value.trim();
    const entra  = document.getElementById('dev-entra').value.trim();
    const motivo = document.getElementById('dev-motivo').value.trim();
    if(!sale || !entra){ showToast('Completa los productos de entrada y salida', 'error'); return; }

    const vid = _devVentaId;
    cerrarDevolucion();

    // Cerrar también modal boleta si está abierto
    if(document.getElementById('modalBoleta').classList.contains('open')) cerrarBoleta();

    // Inyectar sub-asiento debajo de la fila original en el diario
    setTimeout(function(){
      const fila = document.getElementById('diario-row-' + vid);
      if(!fila) return;
      const now = new Date();
      const hora = now.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});
      const fecha = now.toLocaleDateString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric'});
      const sub = document.createElement('tr');
      sub.className = 'diario-subasiento';
      sub.id = 'subasiento-' + vid;
      sub.innerHTML =
        '<td style="padding-left:18px;font-size:11px;color:#3D5A47;">↳ '+ hora +'</td>' +
        '<td colspan="2" style="font-size:11.5px;">' +
          '<strong>🔄 Cambio registrado</strong> · ' + (motivo||'Sin motivo') + '<br>' +
          '<span style="color:#555;">Sale: '+ sale +'</span><br>' +
          '<span style="color:#555;">Entra: '+ entra +'</span>' +
        '</td>' +
        '<td colspan="2" style="font-size:11px;color:#3D5A47;">Boleta original conservada</td>' +
        '<td style="font-size:11px;color:#3D5A47;font-weight:700;">Acta de cambio</td>' +
        '<td></td>';
      fila.insertAdjacentElement('afterend', sub);
      showToast('✅ Cambio registrado en el diario', 'ok');
    }, 200);
  };

  // ── MODAL BOLETA SII ──────────────────────────────────────────────────────
  let _boletaVentaId = null;

  window.abrirBoleta = function(id){
    const v = VENTAS_DIARIO.find(x=>x.id===id);
    if(!v) return;
    _boletaVentaId = id;

    document.getElementById('boletaFolio').textContent = v.id;

    const emp = (typeof EMPRESA_DATA !== 'undefined') ? EMPRESA_DATA : {};
    const razSoc = emp.name || emp.razonSocial || 'DESI AVOCCO';
    const rut = emp.rut || '76.XXX.XXX-X';
    document.getElementById('boletaEmisor').textContent = razSoc + ' · RUT: ' + rut;

    const f = v.fecha;
    document.getElementById('boletaFecha').textContent =
      f.toLocaleDateString('es-CL',{day:'2-digit',month:'2-digit',year:'numeric'}) + '  ' +
      f.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});
    document.getElementById('boletaTimestamp').textContent =
      'Emitida: ' + f.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});

    const pagoMap = {efectivo:'💵 Efectivo',debito:'💳 Débito',credito:'💳 Crédito'};
    document.getElementById('boletaPago').textContent = pagoMap[v.tipoPago] || v.tipoPago;
    document.getElementById('boletaEstadoSII').textContent = v.estado==='anulado' ? '⛔ Anulada' : '✅ Aceptada por SII';
    document.getElementById('boletaCajero').textContent = USUARIO_ACTUAL?.name || 'Cajero';

    document.getElementById('boletaAnaladaBanner').style.display = v.estado==='anulado' ? 'block' : 'none';
    document.getElementById('btnAnularBoleta').disabled = v.estado==='anulado';

    let itemsHtml = '';
    v.items.forEach(function(i){
      const sub = i.precio * (i.qty||1);
      itemsHtml += '<div class="boleta-item-row">' +
        '<div><div class="boleta-item-name">' + i.name + '</div>' +
        '<div class="boleta-item-sku">' + i.sku + ' · T.' + i.size + '</div></div>' +
        '<div class="boleta-item-qty">' + (i.qty||1) + '</div>' +
        '<div class="boleta-item-precio">' + fmtPeso(i.precio) + '</div>' +
        '<div class="boleta-item-sub">' + fmtPeso(sub) + '</div>' +
        '</div>';
    });
    document.getElementById('boletaItemsBody').innerHTML = itemsHtml;

    const total = v.total;
    const neto  = Math.round(total / 1.19);
    const iva   = total - neto;
    document.getElementById('boletaNeto').textContent  = fmtPeso(neto);
    document.getElementById('boletaIVA').textContent   = fmtPeso(iva);
    document.getElementById('boletaTotal').textContent = fmtPeso(total);

    document.getElementById('modalBoleta').classList.add('open');
  };

  window.cerrarBoleta = function(){
    document.getElementById('modalBoleta').classList.remove('open');
    // Reset footer state
    const fn = document.getElementById('boletaFooterNormal');
    const fc = document.getElementById('boletaFooterConfirm');
    if(fn) fn.style.display = 'flex';
    if(fc) fc.style.display = 'none';
    _boletaVentaId = null;
  };

  window.reimprimirBoleta = function(){
    showToast('🖨️ Reimprimir disponible al conectar API SII/Haulmer', 'ok');
  };

  window.pedirConfirmAnulacion = function(){
    document.getElementById('boletaFooterNormal').style.display = 'none';
    document.getElementById('boletaFooterConfirm').style.display = 'block';
  };

  window.cancelarConfirmAnulacion = function(){
    document.getElementById('boletaFooterConfirm').style.display = 'none';
    document.getElementById('boletaFooterNormal').style.display = 'flex';
  };

  window.confirmarAnulacion = function(){
    const vid = _boletaVentaId;
    cerrarBoleta();
    if(vid) setTimeout(function(){ diarioAnular(vid); }, 120);
  };

  window.anularDesdeBoleta = function(){ pedirConfirmAnulacion(); };


// ===== LOGIN / ONBOARDING =====
(function(){
  // Tenants mockeados — en producción esto es GET /auth/check-email
  // Un usuario puede pertenecer a 1 o N negocios (multitenant)
  // rubro:'master' → acceso al panel AraucoPro (ERP-CRM de la plataforma)
  var TENANTS_MOCK = {

    // ── Alejandro Contreras ── (acceso directo y exclusivo a su tienda)
    'acontreras@desi.cl': {
      name: 'Alejandro Contreras',
      password: 'demo1234',
      negocios: [
        { negocio:'Desi Avocco', rubro:'ropa', role:'Gerente' }
      ]
    },

    // ── Cuentas Master AraucoPro (acceso identificado por persona) ──
    // acontreras@araucopro.com: acceso a Master + su propia tienda
    'acontreras@araucopro.com': {
      name: 'Alejandro Contreras',
      password: 'demo1234',
      negocios: [
        { negocio:'AraucoPro', rubro:'master', role:'Master' },
        { negocio:'Desi Avocco', rubro:'ropa', role:'Gerente' }
      ]
    },
    'fcalderon@araucopro.com': {
      name: 'Felipe Calderón',
      password: 'demo1234',
      negocios: [
        { negocio:'AraucoPro', rubro:'master', role:'Master' }
      ]
    },
    'mgomez@araucopro.com': {
      name: 'Miguel Gómez',
      password: 'demo1234',
      negocios: [
        { negocio:'AraucoPro', rubro:'master', role:'Master' }
      ]
    },

    // ── Demo / testing ──
    'demo@araucopro.com': {
      name: 'Demo',
      password: 'demo1234',
      negocios: [
        { negocio:'AraucoPro Demo', rubro:'ferreteria', role:'Admin' }
      ]
    }
  };

  // Exponer TENANTS_MOCK globalmente para acceso desde scripts externos (post-app.js)
  window.TENANTS_MOCK = TENANTS_MOCK;

  // Helper para cambio de workspace: actualiza CONFIG_EMPRESA y sidebar desde dentro del IIFE
  window._wsActualizarTenant = function(negocio, rubro, nombre){
    if(typeof CONFIG_EMPRESA !== 'undefined'){
      CONFIG_EMPRESA.name  = negocio;
      CONFIG_EMPRESA.rubro = rubro;
      if(nombre && CONFIG_EMPRESA.usuarioActual) CONFIG_EMPRESA.usuarioActual.name = nombre;
    }
    if(typeof aplicarFiltroSidebar === 'function') aplicarFiltroSidebar();
  };

  // ── Workspace Switcher ───────────────────────────────────────────────────────
  var _WS_ICONS = { master:'⚡', ferreteria:'🔧', supermercado:'🛒', ropa:'👗', default:'🏢' };

  // Llamado desde loginElegirNegocio y loginEntrarAlSistema cuando el usuario tiene >1 negocio
  // Guarda los negocios para que el dropdown flotante pueda re-generarlos al abrirse
  var _wsNegocios     = [];
  var _wsNegocioActual = '';

  window.renderWorkspaceSwitcher = function(negocios, negocioActual){
    _wsNegocios      = negocios || [];
    _wsNegocioActual = negocioActual || '';
    var isMasterPanel = (negocioActual === '__master__');

    // Mostrar el botón que corresponde al panel activo
    var mSw = document.getElementById('workspaceSwitcherMaster');
    var tSw = document.getElementById('workspaceSwitcherTenant');
    if(mSw) mSw.style.display = isMasterPanel ? 'block' : 'none';
    if(tSw) tSw.style.display = !isMasterPanel ? 'block' : 'none';
  };

  // Construye el HTML interno del dropdown flotante con los negocios actuales
  function _wsBuildDropdownHTML(){
    var isMasterPanel = (_wsNegocioActual === '__master__');
    var header = '<div style="font-size:10px;font-weight:800;color:#9CA3AF;text-transform:uppercase;letter-spacing:.06em;padding:4px 8px 8px;">Mis accesos</div>';
    var items = _wsNegocios.map(function(n){
      var icon     = _WS_ICONS[n.rubro] || _WS_ICONS.default;
      var esMaster = (n.rubro === 'master');
      var esActual = isMasterPanel ? esMaster : (n.negocio === _wsNegocioActual);
      return '<div onclick="window.cambiarWorkspace(\'' + n.negocio.replace(/'/g,"\\'") + '\',\'' + n.rubro + '\',\'' + n.role + '\')" ' +
        'style="display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;cursor:pointer;' +
        (esActual ? 'background:#EEF2FF;' : 'background:transparent;') + '"' +
        ' onmouseover="if(!this.classList.contains(\'ws-active\'))this.style.background=\'#F3F4F6\'"' +
        ' onmouseout="if(!this.classList.contains(\'ws-active\'))this.style.background=\'transparent\'">' +
        '<span style="font-size:18px;width:28px;text-align:center;">' + icon + '</span>' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:13px;font-weight:' + (esActual?'700':'500') + ';color:' + (esActual?'#3730A3':'#0F2033') + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + n.negocio + '</div>' +
          '<div style="font-size:11px;color:#9CA3AF;font-weight:400;">' + n.role + '</div>' +
        '</div>' +
        (esActual ? '<span style="font-size:10px;color:#6366F1;">✓</span>' : '') +
      '</div>';
    }).join('');
    return header + items;
  }

  // ── Cambiar de workspace sin volver a hacer login ────────────────────────────
  window.cambiarWorkspace = function(negocio, rubro, role){
    _wsCloseDropdown(); // cerrar el dropdown al seleccionar
    var sess = window._sessionActual;
    if(!sess) return;
    var nombre = sess.name;

    if(rubro === 'master'){
      // → Panel Master
      var mainApp = document.getElementById('mainApp');
      var master  = document.getElementById('masterAdminScreen');
      if(mainApp) mainApp.style.display = 'none';
      if(master)  master.style.display  = 'flex';
      window._sessionActual = { email: sess.email, name: nombre, negocio: 'AraucoPro', rubro: 'master' };
      // Actualizar topbar master
      var mbUser = document.getElementById('masterCurrentUser');
      if(mbUser) mbUser.textContent = nombre + ' · ' + sess.email;
      renderMasterTenants();
      // Refrescar switcher
      var t = TENANTS_MOCK[sess.email];
      if(t && t.negocios) window.renderWorkspaceSwitcher(t.negocios, '__master__');
    } else {
      // → Panel Tenant
      var master2 = document.getElementById('masterAdminScreen');
      var mainApp2 = document.getElementById('mainApp');
      if(master2)  master2.style.display  = 'none';
      if(mainApp2) mainApp2.style.display = 'flex';
      // Actualizar CONFIG_EMPRESA
      if(typeof CONFIG_EMPRESA !== 'undefined'){
        CONFIG_EMPRESA.name  = negocio;
        CONFIG_EMPRESA.rubro = rubro;
        if(CONFIG_EMPRESA.usuarioActual) CONFIG_EMPRESA.usuarioActual.name = nombre;
      }
      window._sessionActual = { email: sess.email, name: nombre, negocio: negocio, rubro: rubro };
      // Actualizar topbar tenant
      var topbarSub = document.getElementById('topbarSub');
      if(topbarSub) topbarSub.textContent = 'Tienda: ' + negocio.toUpperCase();
      if(typeof aplicarFiltroSidebar === 'function') aplicarFiltroSidebar();
      // Refrescar switcher
      var t2 = TENANTS_MOCK[sess.email];
      if(t2 && t2.negocios) window.renderWorkspaceSwitcher(t2.negocios, negocio);
    }
  };

  // Quién está logueado en el Master (audit trail)
  var _masterUsuarioActual = { name: '', email: '' };

  var _loginEmail = '';
  var _loginRubro = '';
  var _loginStep  = 1;

  // ── Mostrar / ocultar pasos ──
  function showStep(id){
    document.querySelectorAll('.login-step').forEach(function(s){
      s.classList.remove('active');
      s.style.display = 'none';
    });
    var target = document.getElementById(id);
    if(target){
      target.classList.add('active');
      target.style.display = 'block';
    }
  }

  // ── Paso 1: verificar email ──
  var RUBRO_ICONS  = { ferreteria:'🔧', supermercado:'🛒', ropa:'👗', master:'⚡' };
  var RUBRO_LABELS = { ferreteria:'Ferretería', supermercado:'Supermercado', ropa:'Ropa & Calzado', master:'Panel de gestión AraucoPro' };

  var MASTER_EMAIL    = 'soporte@araucopro.com';
  var MASTER_PASSWORD = 'AraucoPro2024!';

  // Tenants mock del Master Admin
  // ventasPorMes[i] = venta bruta mes i (0=Ene … 11=Dic) año 2026
  // boletasPorMes[i] = cantidad de boletas emitidas ese mes
  // Datos disponibles: Agosto–Diciembre 2026 (índices 7–11). Ene–Jul = 0.
  var MASTER_TENANTS = [
    {
      negocio:'Desi Avocco', rut:'76.543.210-K', rubro:'ropa', email:'acontreras@desi.cl', usuarios:6, activo:true,
      fechaAlta:'2026-08-01', plan:'Pro', contacto:'Alejandro Contreras', telefono:'+56 9 8765 4321',
      ventasPorMes:[0,0,0,0,0,0,0, 42000000,45500000,48000000,55000000,62000000],
      boletasPorMes:[0,0,0,0,0,0,0,   1900,    2050,    2180,    2500,    2820]
    },
    {
      negocio:'Ferretería El Maestro', rut:'76.234.567-3', rubro:'ferreteria', email:'jmartinez@elmaestro.cl', usuarios:4, activo:true,
      fechaAlta:'2026-08-01', plan:'Starter', contacto:'José Martínez', telefono:'+56 9 7654 3210',
      ventasPorMes:[0,0,0,0,0,0,0, 32000000,34500000,37000000,41000000,38000000],
      boletasPorMes:[0,0,0,0,0,0,0,   980,    1060,    1130,    1250,    1160]
    },
    {
      negocio:'Super Los Robles', rut:'76.891.234-1', rubro:'supermercado', email:'clopez@losrobles.cl', usuarios:5, activo:true,
      fechaAlta:'2026-08-01', plan:'Pro', contacto:'Carmen López', telefono:'+56 9 6543 2109',
      ventasPorMes:[0,0,0,0,0,0,0, 58000000,61000000,64000000,68000000,70000000],
      boletasPorMes:[0,0,0,0,0,0,0,  2800,    2950,    3090,    3280,    3380]
    },
    {
      negocio:'Minimarket Don Pepe', rut:'76.112.334-5', rubro:'supermercado', email:'donpepe@minimarket.cl', usuarios:3, activo:true,
      fechaAlta:'2026-08-01', plan:'Starter', contacto:'Pedro Saavedra', telefono:'+56 9 5432 1098',
      ventasPorMes:[0,0,0,0,0,0,0, 47000000,50000000,53500000,58000000,63000000],
      boletasPorMes:[0,0,0,0,0,0,0,  2100,    2240,    2390,    2590,    2820]
    }
  ];
  // Exponer para acceso desde post-scripts
  window.MASTER_TENANTS = MASTER_TENANTS;

  // ── Empleados AraucoPro ────────────────────────────────────────────────────
  var MASTER_EMPLEADOS = [
    {
      id:'AP001', nombre:'Alejandro Contreras', rol:'Gerente',
      email:'acontreras@araucopro.com', telefono:'+56 9 8765 4321',
      fechaInicio:'2024-01-01', sueldoBase:400000, activo:true, encendido:true,
      rut:'17.234.567-8'
    },
    {
      id:'AP002', nombre:'Felipe', rol:'Developer',
      email:'felipe@araucopro.com', telefono:'+56 9 0000 0001',
      fechaInicio:'2024-03-01', sueldoBase:300000, activo:true, encendido:true,
      rut:'—'
    },
    {
      id:'AP003', nombre:'Miguel', rol:'Developer',
      email:'miguel@araucopro.com', telefono:'+56 9 0000 0002',
      fechaInicio:'2024-03-01', sueldoBase:300000, activo:true, encendido:true,
      rut:'—'
    },
    {
      id:'AP004', nombre:'Carles Puyol', rol:'Soporte',
      email:'cpuyol@araucopro.com', telefono:'+56 9 0000 0003',
      fechaInicio:'2024-06-01', sueldoBase:250000, activo:true, encendido:true,
      rut:'—'
    },
    {
      id:'AP005', nombre:'Scarleth Johansson', rol:'Asesor Comercial',
      email:'sjohansson@araucopro.com', telefono:'+56 9 0000 0004',
      fechaInicio:'2024-09-01', sueldoBase:350000, activo:true, encendido:true,
      rut:'—'
    }
  ];

  var _masterRRHHTab     = 'activos';
  var _masterRRHHMainTab = 'trabajadores';

  window.renderMasterRRHH = function(){
    var el = document.getElementById('escd-panel-rrhh-inner');
    if(!el) return;
    el.style.display = 'block'; // override any grid from HTML

    var ROL_COLORS = {
      'Gerente'         : '#1E3A5F',
      'Developer'       : '#0F766E',
      'Soporte'         : '#7C3AED',
      'Asesor Comercial': '#B45309'
    };
    var ROL_ICONS = {
      'Gerente'         : '👔',
      'Developer'       : '💻',
      'Soporte'         : '🎧',
      'Asesor Comercial': '📊'
    };
    var ROL_COLOR = function(r){ return ROL_COLORS[r] || '#6B7280'; };
    var ROL_ICON  = function(r){ return ROL_ICONS[r]  || '👤'; };

    var activos      = MASTER_EMPLEADOS.filter(function(e){ return e.activo; });
    var inactivos    = MASTER_EMPLEADOS.filter(function(e){ return !e.activo; });
    var desvinculados= [];

    // ── Caja "Equipo activo" con chips por rol ──────────────────────────────
    var rolesAll = [];
    activos.forEach(function(e){ if(rolesAll.indexOf(e.rol)<0) rolesAll.push(e.rol); });
    var chipHtml = '<div style="background:#F8FAFC;border:1.5px solid #E5E7EB;border-radius:14px;padding:16px 20px;margin-bottom:20px;display:flex;align-items:center;flex-wrap:wrap;gap:10px;">'
      + '<div style="font-size:12px;font-weight:800;color:#6B7280;text-transform:uppercase;letter-spacing:.06em;margin-right:6px;white-space:nowrap;">Equipo activo</div>';
    rolesAll.forEach(function(rol){
      var cnt = activos.filter(function(e){ return e.rol===rol; }).length;
      var col = ROL_COLOR(rol);
      var ico = ROL_ICON(rol);
      chipHtml += '<div style="display:flex;align-items:center;gap:6px;background:#fff;border:1.5px solid '+col+'40;border-radius:20px;padding:5px 14px;">'
        + '<span style="font-size:14px;">' + ico + '</span>'
        + '<span style="font-size:12px;font-weight:700;color:' + col + ';text-transform:uppercase;letter-spacing:.04em;">' + rol + '</span>'
        + '<span style="font-size:12px;font-weight:900;color:' + col + ';">' + cnt + '</span>'
        + '</div>';
    });
    chipHtml += '<div style="margin-left:auto;font-size:13px;color:#9CA3AF;white-space:nowrap;">'
      + activos.length + ' personas en el equipo</div>'
      + '</div>';

    // ── Tabs principales: Trabajadores / Solicitudes / Vacaciones ──────────
    var mainTabs = ['trabajadores','solicitudes','vacaciones'];
    var mainTabLabels = { trabajadores:'Trabajadores', solicitudes:'Solicitudes', vacaciones:'Vacaciones' };
    var mainTabHtml = '<div style="display:flex;gap:0;border-bottom:2px solid #E5E7EB;margin-bottom:20px;">';
    mainTabs.forEach(function(t){
      var act = _masterRRHHMainTab === t;
      mainTabHtml += '<button onclick="window.masterRRHHMainTabSwitch(\''+t+'\')" style="padding:10px 22px;border:none;background:none;cursor:pointer;font-size:14px;font-weight:'+(act?'800':'500')+';color:'+(act?'#0F2033':'#9CA3AF')+';border-bottom:'+(act?'3px solid #0F2033':'3px solid transparent')+';margin-bottom:-2px;">'
        + mainTabLabels[t] + '</button>';
    });
    mainTabHtml += '</div>';

    var bodyHtml = '';

    if(_masterRRHHMainTab !== 'trabajadores'){
      bodyHtml = '<div style="color:#9CA3AF;font-size:13px;padding:32px 0;text-align:center;">Sin datos para mostrar.</div>';
    } else {
      // ── Sub-tabs ACTIVOS / INACTIVOS / DESVINCULADOS ─────────────────────
      var subTabs = [
        { id:'activos',      label:'Activos',      count:activos.length,       color:'#15803D', bg:'#F0FDF4' },
        { id:'inactivos',    label:'Inactivos',    count:inactivos.length,     color:'#B45309', bg:'#FFFBEB' },
        { id:'desvinculados',label:'Desvinculados',count:desvinculados.length, color:'#6B7280', bg:'#F9FAFB' }
      ];
      var subTabHtml = '<div style="display:flex;gap:10px;margin-bottom:22px;">';
      subTabs.forEach(function(t){
        var act = _masterRRHHTab === t.id;
        subTabHtml += '<button onclick="window.masterRRHHTabSwitch(\''+t.id+'\')" style="flex:1;padding:14px 10px;border-radius:12px;border:'+(act?'2px solid '+t.color:'1.5px solid #E5E7EB')+';background:'+(act?t.bg:'#fff')+';cursor:pointer;text-align:center;">'
          + '<div style="font-size:22px;font-weight:900;color:'+(act?t.color:'#9CA3AF')+';">' + t.count + '</div>'
          + '<div style="font-size:11px;font-weight:700;color:'+(act?t.color:'#9CA3AF')+';text-transform:uppercase;letter-spacing:.06em;margin-top:2px;">' + t.label + '</div>'
          + '</button>';
      });
      subTabHtml += '</div>';

      // ── Lista agrupada por rol ──────────────────────────────────────────
      var lista = _masterRRHHTab === 'activos' ? activos : (_masterRRHHTab === 'inactivos' ? inactivos : desvinculados);
      var rolesVis = [];
      lista.forEach(function(e){ if(rolesVis.indexOf(e.rol)<0) rolesVis.push(e.rol); });

      var listaHtml = '';
      if(!lista.length){
        listaHtml = '<div style="color:#9CA3AF;font-size:13px;padding:16px 0;">Sin registros.</div>';
      } else {
        rolesVis.forEach(function(rol){
          var grupo = lista.filter(function(e){ return e.rol===rol; });
          var col   = ROL_COLOR(rol);
          listaHtml += '<div style="margin-bottom:20px;">'
            + '<div style="font-size:11px;font-weight:800;margin-bottom:8px;display:flex;align-items:center;gap:8px;">'
            + '<span style="background:' + col + '18;color:' + col + ';border-radius:20px;padding:3px 14px;text-transform:uppercase;letter-spacing:.05em;">' + rol + '</span>'
            + '<span style="color:#9CA3AF;font-weight:400;">' + grupo.length + ' persona' + (grupo.length>1?'s':'') + '</span>'
            + '</div>'
            + '<div style="border:1.5px solid #E5E7EB;border-radius:12px;overflow:hidden;">';
          grupo.forEach(function(e, idx){
            var initials = e.nombre.split(' ').map(function(w){ return w[0]; }).join('').substring(0,2).toUpperCase();
            var borderTop = idx > 0 ? 'border-top:1px solid #E5E7EB;' : '';
            var togColor  = e.encendido ? '#16A34A' : '#D1D5DB';
            var togPos    = e.encendido ? 'right:3px' : 'left:3px';
            listaHtml += '<div onclick="window.masterAbrirEmpleado(\'' + e.id + '\')" style="background:#fff;padding:14px 16px;'+borderTop+'cursor:pointer;display:flex;align-items:center;gap:14px;" onmouseover="this.style.background=\'#F8FAF9\'" onmouseout="this.style.background=\'#fff\'">'
              + '<div style="width:40px;height:40px;border-radius:50%;background:'+col+'20;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;color:'+col+';flex-shrink:0;">' + initials + '</div>'
              + '<div style="flex:1;min-width:0;">'
              + '<div style="font-size:14px;font-weight:700;color:#0F2033;">' + e.nombre + '</div>'
              + '<div style="font-size:12px;color:#9CA3AF;">' + e.email + '</div>'
              + '<div style="font-size:12px;color:#9CA3AF;">' + e.telefono + '</div>'
              + '</div>'
              + '<div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">'
              + '<div style="width:38px;height:22px;border-radius:11px;background:'+togColor+';position:relative;"><div style="position:absolute;top:3px;'+togPos+';width:16px;height:16px;border-radius:50%;background:#fff;"></div></div>'
              + '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>'
              + '</div>'
              + '</div>';
          });
          listaHtml += '</div></div>';
        });
      }

      bodyHtml = subTabHtml + listaHtml;
    }

    el.innerHTML = chipHtml + mainTabHtml + bodyHtml;
  };

  window.masterRRHHMainTabSwitch = function(tab){
    _masterRRHHMainTab = tab;
    window.renderMasterRRHH();
  };

  window.masterRRHHTabSwitch = function(tab){
    _masterRRHHTab = tab;
    window.renderMasterRRHH();
  };

  window.masterAbrirEmpleado = function(id){
    var e = MASTER_EMPLEADOS.filter(function(x){ return x.id===id; })[0];
    if(!e) return;
    var fa = (function(s){ var p=s.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; })(e.fechaInicio);
    var meses = (function(){
      var d = new Date(e.fechaInicio), hoy = new Date();
      return (hoy.getFullYear()-d.getFullYear())*12 + (hoy.getMonth()-d.getMonth());
    })();
    // Inyectar drawer si no existe
    var overlay = document.getElementById('masterEmpDrawerOverlay');
    if(!overlay){
      overlay = document.createElement('div');
      overlay.id = 'masterEmpDrawerOverlay';
      overlay.style.cssText = 'position:fixed;inset:0;z-index:9997;display:flex;justify-content:flex-end;';
      overlay.innerHTML = '<div onclick="window.masterCerrarEmpleado()" style="flex:1;background:rgba(0,0,0,.3);"></div>'
        + '<div id="masterEmpDrawer" style="width:520px;background:#fff;height:100%;overflow-y:auto;box-shadow:-8px 0 32px rgba(0,0,0,.15);display:flex;flex-direction:column;"></div>';
      document.body.appendChild(overlay);
    }
    overlay.style.display = 'flex';
    var drawer = document.getElementById('masterEmpDrawer');
    drawer.innerHTML =
      '<div style="padding:24px 28px;border-bottom:1px solid #F0F1F5;display:flex;align-items:center;justify-content:space-between;">'
      + '<div style="display:flex;align-items:center;gap:14px;">'
      + '<div style="width:48px;height:48px;border-radius:50%;background:#E5E7EB;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800;color:#374151;">'
      + e.nombre.split(' ').map(function(w){return w[0];}).join('').substring(0,2).toUpperCase()
      + '</div>'
      + '<div><div style="font-size:17px;font-weight:800;color:#0F2033;">' + e.nombre + '</div>'
      + '<div style="font-size:12px;color:#9CA3AF;">' + e.rol + '</div></div>'
      + '</div>'
      + '<button onclick="window.masterCerrarEmpleado()" style="background:none;border:none;font-size:22px;color:#9CA3AF;cursor:pointer;">✕</button>'
      + '</div>'
      + '<div style="padding:24px 28px;flex:1;">'
      // Sección Identificación
      + '<div style="font-size:11px;font-weight:800;color:#9CA3AF;text-transform:uppercase;letter-spacing:.07em;margin-bottom:14px;">Identificación</div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:24px;">'
      + _masterDrawerField('Nombre completo', e.nombre)
      + _masterDrawerField('RUT', e.rut || '—')
      + _masterDrawerField('Email', e.email)
      + _masterDrawerField('Teléfono', e.telefono)
      + '</div>'
      // Sección Contrato
      + '<div style="font-size:11px;font-weight:800;color:#9CA3AF;text-transform:uppercase;letter-spacing:.07em;margin-bottom:14px;">Contrato</div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:24px;">'
      + _masterDrawerField('Fecha de ingreso', fa)
      + _masterDrawerField('Antigüedad', meses + ' meses')
      + _masterDrawerField('Sueldo base', '$' + e.sueldoBase.toLocaleString('es-CL'))
      + _masterDrawerField('Tipo contrato', 'Indefinido')
      + '</div>'
      + '</div>'
      + '<div style="padding:16px 28px;border-top:1px solid #F0F1F5;display:flex;justify-content:flex-end;gap:10px;">'
      + '<button onclick="window.masterCerrarEmpleado()" style="background:#F3F4F6;border:none;border-radius:10px;padding:10px 20px;font-size:13px;font-weight:700;color:#374151;cursor:pointer;">Cancelar</button>'
      + '<button style="background:#0F5132;border:none;border-radius:10px;padding:10px 20px;font-size:13px;font-weight:700;color:#fff;cursor:pointer;">Guardar cambios</button>'
      + '</div>';
  };

  function _masterDrawerField(label, val){
    return '<div><div style="font-size:11px;font-weight:700;color:#9CA3AF;text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px;">' + label + '</div>'
      + '<div style="background:#F8FAFC;border:1.5px solid #E5E7EB;border-radius:8px;padding:10px 12px;font-size:13px;color:#374151;">' + val + '</div></div>';
  }

  window.masterCerrarEmpleado = function(){
    var o = document.getElementById('masterEmpDrawerOverlay');
    if(o) o.style.display = 'none';
  };

  window.masterNuevoEmpleado = function(){
    alert('Funcionalidad de agregar empleado próximamente disponible.');
  };

  // Período y negocio activos en el gráfico master
  var _masterFiltroPeriodo = 'ano_actual';
  var _masterFiltroNegocio = 'todos';
  var _altaRubro = '';

  // Períodos disponibles (igual que Estado de Resultados)
  var MASTER_PERIODOS = [
    {key:'mes_actual', label:'Mes actual (Diciembre)'},
    {key:'q1',  label:'Q1 (Ene–Mar)'},
    {key:'q2',  label:'Q2 (Abr–Jun)'},
    {key:'q3',  label:'Q3 (Jul–Sep)'},
    {key:'q4',  label:'Q4 (Oct–Dic)'},
    {key:'ult3', label:'Últimos 3 meses'},
    {key:'ult6', label:'Últimos 6 meses'},
    {key:'ano_actual', label:'Presente año (2026)'},
    {key:'ano_anterior', label:'Año anterior (2025)'},
    {key:'ult12', label:'Últimos 12 meses'}
  ];
  var MASTER_MESES = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  var MASTER_MES_ACTUAL = 11; // Diciembre (0-based), datos disponibles Ago–Dic 2026

  // ── Login unificado: email + contraseña en un solo paso ──
  window.loginCheckEmail = function(){ loginSubmit(); }; // alias por compatibilidad

  window.loginSubmit = function(){
    var email = (document.getElementById('loginEmail').value || '').trim().toLowerCase();
    var pass  = (document.getElementById('loginPassword').value || '');
    var err   = document.getElementById('loginPassError');

    // Validar formato email
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(email)){
      err.textContent = 'Ingresa un correo válido.';
      err.style.display = 'block';
      document.getElementById('loginEmail').focus();
      return;
    }
    if(!pass){
      err.textContent = 'Ingresa tu contraseña.';
      err.style.display = 'block';
      document.getElementById('loginPassword').focus();
      return;
    }
    err.style.display = 'none';
    _loginEmail = email;

    // Caso: Tenant existente (master o tienda — se distingue por rubro en loginElegirNegocio)
    if(TENANTS_MOCK[email]){
      var t = TENANTS_MOCK[email];
      if(pass !== t.password){
        err.textContent = 'Contraseña incorrecta. Intenta nuevamente.';
        err.style.display = 'block';
        document.getElementById('loginPassword').focus();
        return;
      }
      // Credenciales OK
      if(t.negocios.length === 1){
        loginEntrarAlSistema(t.name, t.negocios[0].negocio, t.negocios[0].rubro);
      } else {
        document.getElementById('loginMultiNombre').textContent =
          'Hola ' + t.name + ', tienes acceso a ' + t.negocios.length + ' negocios';
        var grid = document.getElementById('loginMultiNegocios');
        grid.innerHTML = t.negocios.map(function(n){
          return '<div class="rubro-card" onclick="loginElegirNegocio(\'' +
            n.negocio.replace(/'/g,"\\'") + '\',\'' + n.rubro + '\',\'' + n.role + '\')">' +
            '<div class="rubro-icon">' + (RUBRO_ICONS[n.rubro]||'🏢') + '</div>' +
            '<div class="rubro-info">' +
              '<div class="rubro-name">' + n.negocio + '</div>' +
              '<div class="rubro-desc" style="display:flex;align-items:center;gap:6px;">' +
                '<span style="background:#F3F4F6;border-radius:20px;padding:2px 8px;font-size:11px;font-weight:700;color:#374151;">' + n.role + '</span>' +
                (RUBRO_LABELS[n.rubro]||'') +
              '</div>' +
            '</div>' +
            '<div style="margin-left:auto;font-size:18px;color:#9CA3AF;">›</div>' +
          '</div>';
        }).join('');
        showStep('loginStep2Multi');
      }
      return;
    }

    // Caso 3: Email desconocido
    showStep('loginStepNoReg');
  };

  // ── Master Admin ──
  window.loginSubmitMaster = function(){
    var pass = document.getElementById('loginMasterPass').value;
    var err  = document.getElementById('loginMasterError');
    if(pass !== MASTER_PASSWORD){ err.style.display='block'; return; }
    err.style.display='none';
    // Ocultar login, mostrar master dashboard
    document.getElementById('loginScreen').classList.add('hidden');
    var ms = document.getElementById('masterAdminScreen');
    ms.style.display = 'flex';
    renderMasterTenants();
  };

  window.masterLogout = function(){
    document.getElementById('masterAdminScreen').style.display = 'none';
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('loginScreen').style.opacity = '1';
    // Limpiar campos y audit trail
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    var masterUserEl = document.getElementById('masterCurrentUser');
    if(masterUserEl) masterUserEl.textContent = '—';
    _masterUsuarioActual = { name: '', email: '' };
    showStep('loginStep1');
  };

  function masterVentaMes(t, mesIdx){ return t.ventasPorMes[mesIdx] || 0; }
  function masterComisionAP(ventaBruta, boletas){
    // AraucoPro: 0.74% neto sobre venta bruta + $19 neto por boleta
    return Math.round(ventaBruta * 0.0074 + boletas * 19);
  }

  function renderMasterTenants(){
    var ANO_R = 2026;
    var mesActual = MASTER_MES_ACTUAL;
    // Portafolio = suma acumulada anual de ventas brutas de todos los tenants hasta el mes actual
    var totalVentasAnual = 0;
    var totalBoletasAnual = 0;
    for(var mri = 0; mri <= mesActual; mri++){
      totalVentasAnual  += MASTER_TENANTS.reduce(function(a,t){ return a + masterGetVenta(t, ANO_R, mri); }, 0);
      totalBoletasAnual += MASTER_TENANTS.reduce(function(a,t){ return a + masterGetBoletas(t, ANO_R, mri); }, 0);
    }
    var totalComisionAP = masterComisionAP(totalVentasAnual, totalBoletasAnual);
    var totalUsuarios = MASTER_TENANTS.reduce(function(a,t){ return a + t.usuarios; }, 0);

    document.getElementById('masterStatNegocios').textContent = MASTER_TENANTS.filter(function(t){ return t.activo; }).length;
    document.getElementById('masterStatUsuarios').textContent = totalUsuarios;
    document.getElementById('masterStatVentas').textContent = '$' + totalVentasAnual.toLocaleString('es-CL') + '.-';
    document.getElementById('masterStatComision').textContent = '$' + totalComisionAP.toLocaleString('es-CL') + '.-';

    var RUBI = { ferreteria:'🔧', supermercado:'🛒', ropa:'👗' };
    var RUBL = { ferreteria:'Ferretería', supermercado:'Supermercado', ropa:'Ropa & Calzado' };

    var rows = MASTER_TENANTS.map(function(t){
      var vMes     = masterVentaMes(t, mesActual);
      var comision = masterComisionAP(vMes, masterGetBoletas(t, ANO_R, mesActual));
      return '<tr style="border-bottom:1px solid #F3F4F6;">' +
        '<td style="padding:14px 20px;font-weight:700;color:#0F2033;">' + t.negocio + '</td>' +
        '<td style="padding:14px 14px;font-size:12px;color:#6B7280;font-family:monospace;">' + (t.rut||'—') + '</td>' +
        '<td style="padding:14px 16px;font-size:13px;color:#374151;">' + (RUBI[t.rubro]||'') + ' ' + (RUBL[t.rubro]||t.rubro) + '</td>' +
        '<td style="padding:14px 16px;font-size:12.5px;color:#6B7280;">' + t.email + '</td>' +
        '<td style="padding:14px 16px;text-align:right;font-weight:700;">' + t.usuarios + '</td>' +
        '<td style="padding:14px 16px;text-align:right;font-weight:700;color:#0F5132;">$' + vMes.toLocaleString('es-CL') + '</td>' +
        '<td style="padding:14px 16px;text-align:right;font-weight:700;color:#B45309;">$' + comision.toLocaleString('es-CL') + '</td>' +
        '<td style="padding:14px 16px;text-align:center;">' +
          '<span style="background:' + (t.activo ? '#D1FAE5' : '#FEE2E2') + ';color:' + (t.activo ? '#065F46' : '#991B1B') + ';padding:3px 10px;border-radius:20px;font-size:11.5px;font-weight:700;">' +
          (t.activo ? 'Activo' : 'Inactivo') + '</span></td>' +
      '</tr>';
    }).join('');
    document.getElementById('masterTenantsTbody').innerHTML = rows;

    // Render gráfico
    renderMasterChart();
  }

  // ── Estado de Resultados AraucoPro (panel nativo master) ──────────────────
  window.renderMasterResultados = function(){
    var el = document.getElementById('escd-panel-resultados-inner');
    if(!el) return;
    var ANO_ER = 2026;
    // Calcular totales acumulados año a la fecha
    var ventaBrutaAP = 0; // ingresos brutos AP (comisiones, incluye IVA)
    for(var mi=0; mi<=MASTER_MES_ACTUAL; mi++){
      var vbMes = MASTER_TENANTS.reduce(function(a,t){ return a + masterGetVenta(t,ANO_ER,mi); },0);
      var bolMes= MASTER_TENANTS.reduce(function(a,t){ return a + masterGetBoletas(t,ANO_ER,mi); },0);
      ventaBrutaAP += masterComisionAP(vbMes, bolMes);
    }
    // Desglose
    var iva     = Math.round(ventaBrutaAP * 19 / 119);   // IVA incluido
    var neto    = ventaBrutaAP - iva;
    // Gastos operacionales AP (mock: hosting + equipo + telefonía + admin)
    var gastos  = Math.round(neto * 0.42);               // ~42% del neto como estructura de costos
    var utilidad= neto - gastos;
    var margen  = neto > 0 ? (utilidad / neto * 100).toFixed(1) : '0.0';

    function _erCard(eyebrow, val, bgClass, valColor){
      return '<div style="background:' + bgClass + ';border-radius:14px;border:1px solid #E4E4EC;padding:18px 20px;">' +
        '<div style="font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px;">' + eyebrow + '</div>' +
        '<div style="font-size:22px;font-weight:900;color:' + valColor + ';">$' + val.toLocaleString('es-CL') + '</div>' +
      '</div>';
    }
    el.innerHTML =
      // Cards row
      '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:28px;">' +
        _erCard('Venta Bruta AraucoPro', ventaBrutaAP, '#F0FDF4', '#0F5132') +
        _erCard('IVA', iva, '#EFF6FF', '#1D4ED8') +
        _erCard('Neto', neto, '#fff', '#0F2033') +
        _erCard('Gastos', gastos, '#fff', '#4B5563') +
        '<div style="background:#FFF7ED;border-radius:14px;border:1px solid #E4E4EC;padding:18px 20px;">' +
          '<div style="font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px;">Utilidad</div>' +
          '<div style="font-size:22px;font-weight:900;color:#B45309;">$' + utilidad.toLocaleString('es-CL') + '</div>' +
          '<div style="font-size:11px;color:#9CA3AF;margin-top:4px;">Margen ' + margen + '%</div>' +
        '</div>' +
      '</div>' +
      // Tabla mensual
      '<div style="background:#fff;border-radius:14px;border:1px solid #E4E4EC;overflow:hidden;">' +
        '<div style="padding:16px 20px;border-bottom:1.5px solid #F0F1F5;">' +
          '<div style="font-size:13px;font-weight:700;color:#0F2033;">Detalle mensual ' + ANO_ER + '</div>' +
        '</div>' +
        '<table style="width:100%;border-collapse:collapse;">' +
        '<thead><tr style="background:#F8FAFC;">' +
          '<th style="padding:10px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;">Mes</th>' +
          '<th style="padding:10px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;">Venta Bruta AP</th>' +
          '<th style="padding:10px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;">IVA</th>' +
          '<th style="padding:10px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;">Neto</th>' +
          '<th style="padding:10px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;">Gastos</th>' +
          '<th style="padding:10px 16px;text-align:right;font-size:11px;font-weight:700;color:#B45309;text-transform:uppercase;">Utilidad</th>' +
        '</tr></thead><tbody>' +
        (function(){
          var rows = '';
          var MESES_FULL = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
          for(var mi2=0; mi2<=MASTER_MES_ACTUAL; mi2++){
            var vb2 = MASTER_TENANTS.reduce(function(a,t){ return a + masterGetVenta(t,ANO_ER,mi2); },0);
            var bol2= MASTER_TENANTS.reduce(function(a,t){ return a + masterGetBoletas(t,ANO_ER,mi2); },0);
            var ap2 = masterComisionAP(vb2, bol2);
            var iv2 = Math.round(ap2 * 19 / 119);
            var ne2 = ap2 - iv2;
            var ga2 = Math.round(ne2 * 0.42);
            var ut2 = ne2 - ga2;
            rows += '<tr style="border-bottom:1px solid #F3F4F6;">' +
              '<td style="padding:11px 16px;font-weight:600;color:#0F2033;">' + MESES_FULL[mi2] + ' ' + ANO_ER + '</td>' +
              '<td style="padding:11px 16px;text-align:right;color:#0F5132;font-weight:700;">$' + ap2.toLocaleString('es-CL') + '</td>' +
              '<td style="padding:11px 16px;text-align:right;color:#1D4ED8;">$' + iv2.toLocaleString('es-CL') + '</td>' +
              '<td style="padding:11px 16px;text-align:right;color:#374151;">$' + ne2.toLocaleString('es-CL') + '</td>' +
              '<td style="padding:11px 16px;text-align:right;color:#6B7280;">$' + ga2.toLocaleString('es-CL') + '</td>' +
              '<td style="padding:11px 16px;text-align:right;font-weight:800;color:#B45309;">$' + ut2.toLocaleString('es-CL') + '</td>' +
            '</tr>';
          }
          return rows;
        })() +
        '</tbody></table></div>';
  };

  // ── Módulo Clientes (tenants) ──────────────────────────────────────────────
  var RUBRO_ICON_M  = { ferreteria:'🔧', supermercado:'🛒', ropa:'👗', master:'⚡' };
  var RUBRO_LABEL_M = { ferreteria:'Ferretería', supermercado:'Supermercado', ropa:'Ropa & Calzado' };
  var PLAN_COLOR    = { Pro:'#4F46E5', Starter:'#0891B2', Enterprise:'#7C3AED' };

  function _buildClienteCard(t){
    var icon   = RUBRO_ICON_M[t.rubro] || '🏢';
    var label  = RUBRO_LABEL_M[t.rubro] || t.rubro;
    var planCol= PLAN_COLOR[t.plan] || '#6B7280';
    var fa     = t.fechaAlta ? (function(d){ var p=d.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; })(t.fechaAlta) : '—';
    var ANO_C = 2026;
    var mesPrev = MASTER_MES_ACTUAL > 0 ? MASTER_MES_ACTUAL - 1 : 0;
    var ventaAnual = 0;
    for(var mi2=0; mi2<=MASTER_MES_ACTUAL; mi2++) ventaAnual += masterGetVenta(t, ANO_C, mi2);
    var ventaPrev = masterGetVenta(t, ANO_C, mesPrev);
    var bolPrev   = masterGetBoletas(t, ANO_C, mesPrev);
    var apPrev    = masterComisionAP(ventaPrev, bolPrev);
    var apAcum    = 0;
    for(var mi3=0; mi3<=MASTER_MES_ACTUAL; mi3++) apAcum += masterComisionAP(masterGetVenta(t,ANO_C,mi3), masterGetBoletas(t,ANO_C,mi3));
    var MESES_NOM = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    function _mCard(lab, valStr, col){
      return '<div style="background:#F8FAFC;border-radius:8px;padding:8px 10px;">' +
        '<div style="font-size:9.5px;font-weight:700;color:#9CA3AF;text-transform:uppercase;letter-spacing:.05em;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + lab + '</div>' +
        '<div style="font-size:12.5px;font-weight:800;color:' + col + ';white-space:nowrap;">' + valStr + '</div>' +
      '</div>';
    }
    return '<div style="background:#fff;border-radius:14px;border:1px solid #E4E4EC;padding:18px 20px;display:flex;flex-direction:column;gap:12px;overflow:hidden;">' +
      // Header
      '<div style="display:flex;align-items:flex-start;gap:12px;">' +
        '<div style="width:44px;height:44px;border-radius:10px;background:#F0F1F5;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">' + icon + '</div>' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:14px;font-weight:800;color:#0F2033;margin-bottom:2px;">' + t.negocio + '</div>' +
          '<div style="font-size:11.5px;color:#9CA3AF;">' + label + '</div>' +
        '</div>' +
        '<span style="background:' + (t.activo ? '#D1FAE5' : '#FEE2E2') + ';color:' + (t.activo ? '#065F46' : '#991B1B') + ';padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700;flex-shrink:0;">' +
          (t.activo ? '● Activo' : '● Inactivo') + '</span>' +
      '</div>' +
      // Divider
      '<div style="height:1px;background:#F3F4F6;margin:0 -20px;"></div>' +
      // Datos
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
        _cfila('RUT', t.rut || '—') +
        _cfila('Email', t.email) +
        _cfila('Contacto', t.contacto || '—') +
        _cfila('Teléfono', t.telefono || '—') +
        _cfila('Fecha de alta', fa) +
        _cfila('Usuarios activos', t.usuarios) +
      '</div>' +
      // Divider
      '<div style="height:1px;background:#F3F4F6;margin:0 -20px;"></div>' +
      // Métricas 2×2
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
        _mCard('Venta bruta anual', '$' + ventaAnual.toLocaleString('es-CL'), '#0F5132') +
        _mCard('Comisión ant. (' + MESES_NOM[mesPrev] + ')', '$' + Math.round(apPrev/1000) + 'K', '#B45309') +
        _mCard('Venta ' + MESES_NOM[mesPrev], '$' + ventaPrev.toLocaleString('es-CL'), '#374151') +
        _mCard('Comisión acumulada', '$' + Math.round(apAcum/1000) + 'K', '#B45309') +
      '</div>' +
    '</div>';
  }

  window.masterClientesFiltrar = function(q){
    var grid = document.getElementById('master-clientes-grid');
    if(!grid) return;
    var lower = (q || '').toLowerCase().trim();
    var lista = lower
      ? MASTER_TENANTS.filter(function(t){
          return t.negocio.toLowerCase().indexOf(lower) !== -1 || (t.rut||'').toLowerCase().indexOf(lower) !== -1;
        })
      : MASTER_TENANTS;
    if(lista.length === 0){
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#9CA3AF;font-size:14px;">No se encontraron resultados para "' + q + '"</div>';
    } else {
      grid.innerHTML = lista.map(_buildClienteCard).join('');
    }
  };

  window.renderMasterClientes = function(){
    var el = document.getElementById('escd-panel-clientes-inner');
    if(!el) return;
    el.style.display = 'block';
    el.innerHTML =
      '<div style="margin-bottom:16px;">' +
        '<div style="position:relative;">' +
          '<span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;pointer-events:none;">🔍</span>' +
          '<input id="master-clientes-search" type="text" placeholder="Buscar por nombre o RUT..." ' +
            'oninput="window.masterClientesFiltrar(this.value)" ' +
            'style="width:100%;box-sizing:border-box;padding:10px 16px 10px 42px;border:1.5px solid #E4E4EC;border-radius:10px;' +
                   'font-size:14px;color:#374151;outline:none;background:#fff;transition:border-color .15s;" ' +
            'onfocus="this.style.borderColor=\'#0F5132\'" onblur="this.style.borderColor=\'#E4E4EC\'" />' +
        '</div>' +
      '</div>' +
      '<div id="master-clientes-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:20px;"></div>';
    window.masterClientesFiltrar('');
  };

  function _cfila(label, val){
    return '<div>' +
      '<div style="font-size:10.5px;font-weight:700;color:#9CA3AF;text-transform:uppercase;letter-spacing:.05em;margin-bottom:3px;">' + label + '</div>' +
      '<div style="font-size:13px;color:#374151;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + val + '</div>' +
    '</div>';
  }

  // ── Módulo Facturación Haulmer ──────────────────────────────────────────────
  var _factTab = 'cronologico'; // tab activo

  window.masterFactTab = function(tab){
    _factTab = tab;
    ['cronologico','por-negocio','resumen'].forEach(function(t){
      var btn = document.getElementById('fact-tab-' + t);
      var pnl = document.getElementById('fact-pnl-' + t);
      var active = t === tab;
      if(btn){ btn.style.background = active ? '#0F2033' : '#fff'; btn.style.color = active ? '#fff' : '#6B7280'; btn.style.borderColor = active ? '#0F2033' : '#E5E7EB'; }
      if(pnl){ pnl.style.display = active ? 'block' : 'none'; }
    });
  };

  window.renderMasterFacturacion = function(){
    var el = document.getElementById('escd-panel-facturacion-inner');
    if(!el) return;

    var MESES_LABELS = MASTER_MESES;
    var ANO = 2026;
    var MAX_MES = MASTER_MES_ACTUAL; // hasta diciembre inclusive

    // ── Tab 1: Cronológico (mes+negocio, más reciente primero) ──
    var filasCron = [];
    for(var mi = MAX_MES; mi >= 0; mi--){
      MASTER_TENANTS.forEach(function(t){
        var vb = masterGetVenta(t, ANO, mi);
        var bo = masterGetBoletas(t, ANO, mi);
        var ap = masterComisionAP(vb, bo);
        var ingBol = bo * 19;
        filasCron.push({ mes:mi, negocio:t.negocio, rubro:t.rubro, vb:vb, bo:bo, ingBol:ingBol, ap:ap });
      });
    }
    var htmlCron = '<table style="width:100%;border-collapse:collapse;">' +
      '<thead><tr style="background:#F8FAFC;border-bottom:1.5px solid #E4E4EC;">' +
        '<th style="padding:11px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Mes</th>' +
        '<th style="padding:11px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Negocio</th>' +
        '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Venta Bruta</th>' +
        '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">N° Boletas</th>' +
        '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Ingresos por Boletas</th>' +
        '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Comisión AP</th>' +
      '</tr></thead><tbody>' +
      filasCron.map(function(f, idx){
        var esCierreDesMes = (idx + 1) % MASTER_TENANTS.length === 0;
        var borderStyle = esCierreDesMes
          ? 'border-bottom:2.5px solid #CBD5E1;'
          : 'border-bottom:1px solid #F3F4F6;';
        return '<tr style="' + borderStyle + 'background:#fff;">' +
          '<td style="padding:12px 16px;font-weight:700;color:#0F2033;">' + MESES_LABELS[f.mes] + ' ' + ANO + '</td>' +
          '<td style="padding:12px 16px;font-size:13px;color:#374151;">' + (RUBRO_ICON_M[f.rubro]||'🏢') + ' ' + f.negocio + '</td>' +
          '<td style="padding:12px 16px;text-align:right;font-weight:700;color:#0F5132;">$' + f.vb.toLocaleString('es-CL') + '</td>' +
          '<td style="padding:12px 16px;text-align:right;color:#6B7280;">' + f.bo + '</td>' +
          '<td style="padding:12px 16px;text-align:right;color:#374151;font-weight:600;">$' + f.ingBol.toLocaleString('es-CL') + '</td>' +
          '<td style="padding:12px 16px;text-align:right;font-weight:700;color:#B45309;">$' + f.ap.toLocaleString('es-CL') + '</td>' +
        '</tr>';
      }).join('') + '</tbody></table>';

    // ── Tab 2: Por Negocio (filas=negocio, cols=mes) ──
    var mesesCols = [];
    for(var m2=0; m2<=MAX_MES; m2++) mesesCols.push(m2);
    var htmlNeg = '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;min-width:700px;">' +
      '<thead><tr style="background:#F8FAFC;border-bottom:1.5px solid #E4E4EC;">' +
        '<th style="padding:10px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;position:sticky;left:0;background:#F8FAFC;">Negocio</th>' +
        mesesCols.map(function(m){ return '<th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;white-space:nowrap;">' + MESES_LABELS[m] + '</th>'; }).join('') +
        '<th style="padding:10px 12px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;background:#F0F1F5;">Total</th>' +
      '</tr></thead><tbody>' +
      MASTER_TENANTS.map(function(t){
        var total = 0;
        var celdas = mesesCols.map(function(m){
          var ap = masterComisionAP(masterGetVenta(t,ANO,m), masterGetBoletas(t,ANO,m));
          total += ap;
          return '<td style="padding:11px 12px;text-align:right;color:#B45309;font-weight:600;">$' + Math.round(ap/1000) + 'K</td>';
        }).join('');
        return '<tr style="border-bottom:1px solid #F3F4F6;">' +
          '<td style="padding:11px 16px;font-weight:700;color:#0F2033;position:sticky;left:0;background:#fff;">' + (RUBRO_ICON_M[t.rubro]||'') + ' ' + t.negocio + '</td>' +
          celdas +
          '<td style="padding:11px 12px;text-align:right;font-weight:800;color:#0F2033;background:#F0F1F5;">$' + Math.round(total/1000) + 'K</td>' +
        '</tr>';
      }).join('') +
      // Fila total
      (function(){
        var tots = mesesCols.map(function(m){
          return MASTER_TENANTS.reduce(function(a,t){ return a + masterComisionAP(masterGetVenta(t,ANO,m), masterGetBoletas(t,ANO,m)); },0);
        });
        var grandTotal = tots.reduce(function(a,v){ return a+v; }, 0);
        return '<tr style="background:#0F2033;font-weight:800;">' +
          '<td style="padding:11px 16px;color:#fff;position:sticky;left:0;background:#0F2033;">TOTAL</td>' +
          tots.map(function(v){ return '<td style="padding:11px 12px;text-align:right;color:#4ADE80;">$' + Math.round(v/1000) + 'K</td>'; }).join('') +
          '<td style="padding:11px 12px;text-align:right;color:#4ADE80;">$' + Math.round(grandTotal/1000) + 'K</td>' +
        '</tr>';
      })() +
      '</tbody></table></div>';

    // ── Tab 3: Resumen ──
    var MASTER_MESES_FULL = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var totalAPAno  = 0;
    var mejorMesVal = 0; var mejorMesIdx = MAX_MES;
    var mesesData   = [];
    for(var m3=0; m3<=MAX_MES; m3++){
      var bolMesTot  = MASTER_TENANTS.reduce(function(a,t){ return a + masterGetBoletas(t,ANO,m3); }, 0);
      var vbMesTot   = MASTER_TENANTS.reduce(function(a,t){ return a + masterGetVenta(t,ANO,m3); }, 0);
      var apMesTot   = masterComisionAP(vbMesTot, bolMesTot);
      var hlmMesTot  = Math.round(vbMesTot * 0.0149 + bolMesTot * 80); // Facturación bruta Haulmer total
      totalAPAno += apMesTot;
      mesesData.push({ mes:m3, vb:vbMesTot, bol:bolMesTot, hlm:hlmMesTot, ap:apMesTot });
      if(apMesTot > mejorMesVal){ mejorMesVal = apMesTot; mejorMesIdx = m3; }
    }
    var promedioMes = Math.round(totalAPAno / (MAX_MES+1));
    var htmlRes =
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px;">' +
        _resKpi('Total facturado en ' + ANO, '$' + totalAPAno.toLocaleString('es-CL'), '#B45309', 'Haulmer + AraucoPro = 1,49% + $79') +
        _resKpi('Promedio mensual ' + ANO, '$' + promedioMes.toLocaleString('es-CL'), '#0891B2', 'AraucoPro = 0,74% + $19') +
        _resKpi('Mejor mes', MASTER_MESES_FULL[mejorMesIdx] + ' · $' + mejorMesVal.toLocaleString('es-CL'), '#065F46', '') +
      '</div>' +
      '<div style="background:#fff;border-radius:14px;border:1px solid #E4E4EC;overflow:hidden;">' +
        '<table style="width:100%;border-collapse:collapse;">' +
        '<thead><tr style="background:#F8FAFC;border-bottom:1.5px solid #E4E4EC;">' +
          '<th style="padding:11px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Mes</th>' +
          '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Venta Bruta del Portafolio</th>' +
          '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Facturación Bruta Haulmer Total</th>' +
          '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Facturación Bruta AraucoPro</th>' +
          '<th style="padding:11px 16px;text-align:right;font-size:11px;font-weight:700;color:#B45309;text-transform:uppercase;letter-spacing:.05em;">Ingreso Neto AP</th>' +
        '</tr></thead><tbody>' +
        mesesData.map(function(d){
          var apBruta = masterComisionAP(d.vb, d.bol); // 0.74% + $19/boleta
          return '<tr style="border-bottom:1px solid #F3F4F6;">' +
            '<td style="padding:12px 16px;font-weight:700;color:#0F2033;">' + MASTER_MESES_FULL[d.mes] + ' ' + ANO + '</td>' +
            '<td style="padding:12px 16px;text-align:right;color:#374151;font-weight:600;">$' + d.vb.toLocaleString('es-CL') + '</td>' +
            '<td style="padding:12px 16px;text-align:right;color:#6B7280;font-weight:600;">$' + d.hlm.toLocaleString('es-CL') + '</td>' +
            '<td style="padding:12px 16px;text-align:right;color:#374151;font-weight:600;">$' + apBruta.toLocaleString('es-CL') + '</td>' +
            '<td style="padding:12px 16px;text-align:right;font-weight:800;color:#B45309;">$' + d.ap.toLocaleString('es-CL') + '</td>' +
          '</tr>';
        }).join('') +
        '</tbody></table></div>';

    // Armar HTML completo con tabs
    el.innerHTML =
      // Tab bar
      '<div style="display:flex;gap:8px;margin-bottom:20px;">' +
        _factTabBtn('cronologico','📋 Cronológico') +
        _factTabBtn('por-negocio','📊 Por Negocio') +
        _factTabBtn('resumen','💰 Resumen') +
      '</div>' +
      '<div id="fact-pnl-cronologico" style="background:#fff;border-radius:14px;border:1px solid #E4E4EC;overflow:hidden;">' + htmlCron + '</div>' +
      '<div id="fact-pnl-por-negocio" style="display:none;">' + htmlNeg + '</div>' +
      '<div id="fact-pnl-resumen" style="display:none;">' + htmlRes + '</div>';

    // Activar tab por defecto
    window.masterFactTab('cronologico');
  };

  function _factTabBtn(id, label){
    return '<button id="fact-tab-' + id + '" onclick="masterFactTab(\'' + id + '\')" ' +
      'style="padding:8px 16px;border-radius:8px;border:1.5px solid #E5E7EB;font-size:13px;font-weight:600;color:#6B7280;background:#fff;cursor:pointer;">' +
      label + '</button>';
  }

  function _resKpi(label, val, color, sub){
    return '<div style="background:#fff;border-radius:14px;border:1px solid #E4E4EC;padding:20px 22px;">' +
      '<div style="font-size:11px;font-weight:700;color:#9CA3AF;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px;">' + label + '</div>' +
      '<div style="font-size:26px;font-weight:900;color:' + color + ';margin-bottom:' + (sub?'6':'0') + 'px;">' + val + '</div>' +
      (sub ? '<div style="font-size:11px;color:#9CA3AF;">' + sub + '</div>' : '') +
    '</div>';
  }

  // ── Obtener índices de meses para el período seleccionado ──
  function masterGetMesesPeriodo(key){
    var m = MASTER_MES_ACTUAL; // 11 = Diciembre
    switch(key){
      case 'mes_actual':  return [{anio:2026, i:m}];
      case 'q1':          return [{anio:2026,i:0},{anio:2026,i:1},{anio:2026,i:2}];
      case 'q2':          return [{anio:2026,i:3},{anio:2026,i:4},{anio:2026,i:5}];
      case 'q3':          return [{anio:2026,i:6},{anio:2026,i:7},{anio:2026,i:8}];
      case 'q4':          return [{anio:2026,i:9},{anio:2026,i:10},{anio:2026,i:11}];
      case 'ult3':        return [{anio:2026,i:m-2},{anio:2026,i:m-1},{anio:2026,i:m}];
      case 'ult6':        return [m-5,m-4,m-3,m-2,m-1,m].map(function(x){ return {anio:2026,i:x}; });
      case 'ano_anterior':return [0,1,2,3,4,5,6,7,8,9,10,11].map(function(x){ return {anio:2025,i:x}; });
      case 'ult12':       // 12 meses hacia atrás desde mes actual
        return (function(){
          var res=[];
          for(var k=11;k>=0;k--){
            var mi=m-k; var ay=2026;
            if(mi<0){ mi+=12; ay=2025; }
            res.push({anio:ay,i:mi});
          }
          return res;
        })();
      case 'ano_actual':
      default:
        return [0,1,2,3,4,5,6,7,8,9,10,11].map(function(x){ return {anio:2026,i:x}; });
    }
  }

  // ── Datos de venta de un tenant para un anio/mes dado ──
  function masterGetVenta(tenant, anio, mesIdx){
    // Solo tenemos datos 2026; 2025 se simula con -15% para tener algo
    var v = tenant.ventasPorMes[mesIdx] || 0;
    if(anio === 2025) v = Math.round(v * 0.85);
    return v;
  }
  function masterGetBoletas(tenant, anio, mesIdx){
    var b = tenant.boletasPorMes[mesIdx] || 0;
    if(anio === 2025) b = Math.round(b * 0.85);
    return b;
  }

  // ── Colores por tenant ──
  var MASTER_TENANT_COLORS = ['#16A34A','#3B82F6','#F59E0B'];
  var MASTER_TENANT_GRAY   = ['#A7C7B1','#BFCFE8','#E2C98A'];

  var COLOR_BRUTA_TODOS = '#16A34A'; // verde único cuando filtro = todos
  var COLOR_AP_STRIPE   = '#F97316'; // naranja para ingreso AraucoPro

  function fmtMaster(v){
    if(v >= 1000000) return '$' + (v/1000000).toFixed(1) + 'M';
    if(v >= 1000)    return '$' + Math.round(v/1000) + 'K';
    return '$' + Math.round(v);
  }

  function renderMasterChart(){
    var chartEl  = document.getElementById('masterChartBars');
    var legendEl = document.getElementById('masterChartLegend');
    if(!chartEl) return;

    var isTodos  = _masterFiltroNegocio === 'todos';
    var meses    = masterGetMesesPeriodo(_masterFiltroPeriodo);
    var esFuturo = function(anio, i){ return anio===2026 && i > MASTER_MES_ACTUAL; };
    var tenants  = isTodos
      ? MASTER_TENANTS
      : MASTER_TENANTS.filter(function(t){ return t.negocio === _masterFiltroNegocio; });

    // Escala: basada en venta bruta máxima (sin incluir AP para que la franja sea proporcional)
    var maxVal = 1;
    meses.forEach(function(m){
      if(esFuturo(m.anio, m.i)) return;
      var sum = tenants.reduce(function(a,t){ return a + masterGetVenta(t, m.anio, m.i); }, 0);
      if(sum > maxVal) maxVal = sum;
    });

    var ALTO   = 160; // px altura máxima de barras
    var LABEL_H = 40; // px zona fija de etiquetas encima de la barra

    chartEl.innerHTML = meses.map(function(m){
      var label    = MASTER_MESES[m.i] + " '" + String(m.anio).slice(2);
      var esActual = (m.anio===2026 && m.i === MASTER_MES_ACTUAL);

      // Mes futuro → barra punteada
      if(esFuturo(m.anio, m.i)){
        return '<div style="display:flex;flex-direction:column;align-items:center;flex:1;min-width:0;">' +
          '<div style="height:'+LABEL_H+'px;"></div>' +
          '<div style="width:100%;max-width:52px;height:'+ALTO+'px;border:1.5px dashed #E4E4EC;border-radius:4px 4px 0 0;box-sizing:border-box;"></div>' +
          '<div style="font-size:10px;color:#C7C7D1;margin-top:8px;white-space:nowrap;">'+label+'</div>' +
        '</div>';
      }

      // Totales del mes
      var totalBruto = tenants.reduce(function(a,t){ return a + masterGetVenta(t, m.anio, m.i); }, 0);
      var totalAP    = tenants.reduce(function(a,t){
        return a + masterComisionAP(masterGetVenta(t,m.anio,m.i), masterGetBoletas(t,m.anio,m.i));
      }, 0);

      // Etiquetas siempre visibles encima de la barra
      var apLbl    = fmtMaster(totalAP);
      var brutaLbl = fmtMaster(totalBruto);
      var labelHtml = (totalBruto > 0)
        ? '<div style="height:'+LABEL_H+'px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:3px;">' +
            '<div style="font-size:8.5px;font-weight:800;color:#EA580C;line-height:1.35;white-space:nowrap;">' + apLbl + '</div>' +
            '<div style="font-size:8px;color:#9CA3AF;line-height:1.35;white-space:nowrap;">' + brutaLbl + '</div>' +
          '</div>'
        : '<div style="height:'+LABEL_H+'px;"></div>';

      // Segmentos de la barra
      var segHtml = '';

      if(isTodos){
        // UN color para la venta bruta agregada
        var brutaPx = maxVal > 0 ? (totalBruto / maxVal * ALTO) : 0;
        if(brutaPx > 0){
          segHtml += '<div style="height:'+brutaPx+'px;background:'+COLOR_BRUTA_TODOS+';width:100%;"></div>';
        }
      } else {
        // Color por tenant (single o múltiples si se filtra)
        tenants.forEach(function(t, ti){
          var v  = masterGetVenta(t, m.anio, m.i);
          var px = maxVal > 0 ? (v / maxVal * ALTO) : 0;
          if(px <= 0) return;
          segHtml += '<div style="height:'+px+'px;background:'+MASTER_TENANT_COLORS[ti % MASTER_TENANT_COLORS.length]+';width:100%;"></div>';
        });
      }

      // Franja naranja AP siempre encima
      var apPx = maxVal > 0 ? Math.max(totalAP / maxVal * ALTO, totalAP > 0 ? 3 : 0) : 0;
      if(apPx > 0){
        segHtml += '<div style="height:'+apPx+'px;background:'+COLOR_AP_STRIPE+';width:100%;border-top:1.5px solid #fff;"></div>';
      }

      return '<div style="display:flex;flex-direction:column;align-items:center;flex:1;min-width:0;" ' +
        'onmousemove="masterShowTooltip(event,'+m.anio+','+m.i+')" onmouseleave="masterHideTooltip()">' +
        labelHtml +
        '<div style="display:flex;flex-direction:column-reverse;width:100%;max-width:52px;height:'+ALTO+'px;border-radius:4px 4px 0 0;overflow:hidden;' +
          (totalBruto<=0 ? 'background:#F0F0F4;' : '') + '">' + segHtml + '</div>' +
        '<div style="font-size:10px;color:'+(esActual?'#0F2033':'#9CA3AF')+';font-weight:'+(esActual?'700':'400')+';margin-top:7px;white-space:nowrap;">' + label + '</div>' +
      '</div>';
    }).join('');

    // Eje Y
    var yEl = document.getElementById('masterChartYMax');
    if(yEl) yEl.textContent = fmtMaster(maxVal);

    // Leyenda
    if(legendEl){
      var legItems = '';
      if(isTodos){
        legItems += '<div style="display:flex;align-items:center;gap:6px;font-size:12px;">' +
          '<span style="width:10px;height:10px;border-radius:3px;background:'+COLOR_BRUTA_TODOS+';display:inline-block;flex-shrink:0;"></span>' +
          '<span style="color:#6B7280;">Venta bruta agregada (todos los negocios)</span></div>';
      } else {
        tenants.forEach(function(t, ti){
          legItems += '<div style="display:flex;align-items:center;gap:6px;font-size:12px;">' +
            '<span style="width:10px;height:10px;border-radius:3px;background:'+MASTER_TENANT_COLORS[ti % MASTER_TENANT_COLORS.length]+';display:inline-block;flex-shrink:0;"></span>' +
            '<span style="color:#6B7280;">'+t.negocio+'</span></div>';
        });
      }
      legItems += '<div style="display:flex;align-items:center;gap:6px;font-size:12px;">' +
        '<span style="width:10px;height:10px;border-radius:3px;background:'+COLOR_AP_STRIPE+';display:inline-block;flex-shrink:0;"></span>' +
        '<span style="color:#6B7280;">Ingreso neto AraucoPro (0.74% + $19/boleta)</span></div>';
      legendEl.innerHTML = legItems;
    }

    // Sync selector negocio
    var selNeg = document.getElementById('masterFiltroNegocio');
    if(selNeg) selNeg.value = _masterFiltroNegocio;
  }

  window.masterShowTooltip = function(ev, anio, mesIdx){
    var tooltipEl = document.getElementById('masterChartTooltip');
    var chartWrap = document.getElementById('masterChartWrap');
    if(!tooltipEl || !chartWrap) return;
    var tenants = _masterFiltroNegocio === 'todos'
      ? MASTER_TENANTS
      : MASTER_TENANTS.filter(function(t){ return t.negocio === _masterFiltroNegocio; });
    var totalBruto = 0;
    var filas = tenants.map(function(t, ti){
      var v = masterGetVenta(t, anio, mesIdx);
      totalBruto += v;
      return '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:'+MASTER_TENANT_COLORS[ti % MASTER_TENANT_COLORS.length]+';margin-right:5px;"></span>' +
        t.negocio + ': <b>$' + v.toLocaleString('es-CL') + '</b>';
    }).join('<br>');
    var totalAP = tenants.reduce(function(a,t){
      return a + masterComisionAP(masterGetVenta(t,anio,mesIdx), masterGetBoletas(t,anio,mesIdx));
    },0);
    tooltipEl.innerHTML =
      '<b>' + MASTER_MESES[mesIdx] + ' ' + anio + '</b><br>' +
      'Venta bruta total: <b>$' + totalBruto.toLocaleString('es-CL') + '</b><br><br>' +
      filas + '<br><br>' +
      '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#F97316;margin-right:5px;"></span>' +
      'Ingreso neto AraucoPro: <b>$' + totalAP.toLocaleString('es-CL') + '</b>';
    var wr = chartWrap.getBoundingClientRect();
    var left = (ev.clientX - wr.left) + 16;
    if(left + 260 > wr.width) left = (ev.clientX - wr.left) - 272;
    tooltipEl.style.left = left + 'px';
    tooltipEl.style.top  = Math.max(0, (ev.clientY - wr.top) - 100) + 'px';
    tooltipEl.style.display = 'block';
  };
  window.masterHideTooltip = function(){
    var el = document.getElementById('masterChartTooltip');
    if(el) el.style.display = 'none';
  };
  window.renderMasterChart = renderMasterChart; // exponer para script inline HTML
  window.masterSetPeriodo = function(key){
    _masterFiltroPeriodo = key;
    // Cerrar dropdown si está abierto
    var dd = document.getElementById('masterPeriodoDropdown');
    if(dd) dd.style.display = 'none';
    renderMasterChart();
  };
  window.masterSetNegocio = function(val){
    _masterFiltroNegocio = val;
    renderMasterChart();
  };
  window.masterTogglePeriodoDD = function(){
    var dd = document.getElementById('masterPeriodoDropdown');
    if(!dd) return;
    dd.style.display = dd.style.display==='block' ? 'none' : 'block';
  };

  window.masterNuevoNegocio = function(){
    document.getElementById('altaNegocio').value = '';
    document.getElementById('altaEmail').value = '';
    document.getElementById('altaError').style.display = 'none';
    _altaRubro = '';
    document.querySelectorAll('#altaRubroGroup > div').forEach(function(d){
      d.style.borderColor = '#E5E7EB'; d.style.background = '#fff'; d.style.color = '#374151';
    });
    document.getElementById('masterModalAlta').style.display = 'flex';
  };

  window.altaSelectRubro = function(rubro, el){
    _altaRubro = rubro;
    document.querySelectorAll('#altaRubroGroup > div').forEach(function(d){
      d.style.borderColor = '#E5E7EB'; d.style.background = '#fff'; d.style.color = '#374151';
    });
    el.style.borderColor = '#0F5132'; el.style.background = '#F0F7F4'; el.style.color = '#0F5132';
  };

  window.masterCerrarAlta = function(){
    document.getElementById('masterModalAlta').style.display = 'none';
  };

  window.masterConfirmarAlta = function(){
    var negocio = document.getElementById('altaNegocio').value.trim();
    var email   = document.getElementById('altaEmail').value.trim();
    var err     = document.getElementById('altaError');
    if(!negocio || !email || !_altaRubro){ err.style.display='block'; return; }
    err.style.display='none';
    // Mock: agregar tenant
    MASTER_TENANTS.push({ negocio:negocio, rubro:_altaRubro, email:email, usuarios:1, ventasMes:0, activo:true });
    renderMasterTenants();
    masterCerrarAlta();
    // Toast de confirmación
    var t = document.createElement('div');
    t.style.cssText = 'position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#0F5132;color:#fff;padding:12px 24px;border-radius:12px;font-size:13px;font-weight:700;z-index:99999;box-shadow:0 8px 24px rgba(0,0,0,.2);';
    t.textContent = '✅ Tenant "' + negocio + '" creado. Credenciales enviadas a ' + email;
    document.body.appendChild(t);
    setTimeout(function(){ t.remove(); }, 4000);
  };

  // ── Navegación Master (sidebar) ─────────────────────────────────────────────
  var _ESCD_PANELS = ['inicio','clientes','facturacion','egresos','resultados','rrhh','configuracion'];

  window.esdNavegar = function(section){
    _ESCD_PANELS.forEach(function(p){
      var el = document.getElementById('escd-panel-' + p);
      if(el) el.style.display = 'none';
    });
    var target = document.getElementById('escd-panel-' + section);
    if(target) target.style.display = 'block';
    document.querySelectorAll('.escd-nav-item').forEach(function(el){
      el.classList.remove('escd-nav-active');
    });
    var navEl = document.getElementById('escd-nav-' + section);
    if(navEl) navEl.classList.add('escd-nav-active');
    // Mostrar/ocultar submenu configuración — toggle si ya está abierto
    var sub = document.getElementById('escd-cfg-submenu');
    if(sub){
      if(section === 'configuracion'){
        var yaAbierto = sub.style.display === 'block';
        if(yaAbierto){
          // Cerrar submenu y desactivar nav item
          sub.style.display = 'none';
          var cfgNav = document.getElementById('escd-nav-configuracion');
          if(cfgNav) cfgNav.classList.remove('escd-nav-active');
          // Ocultar también el panel
          var cfgPanel = document.getElementById('escd-panel-configuracion');
          if(cfgPanel) cfgPanel.style.display = 'none';
          return;
        }
        sub.style.display = 'block';
      } else {
        sub.style.display = 'none';
      }
    }
    // Render contenido del panel
    if(section === 'clientes')      window.renderMasterClientes && window.renderMasterClientes();
    if(section === 'facturacion')   window.renderMasterFacturacion && window.renderMasterFacturacion();
    if(section === 'rrhh')          window.renderMasterRRHH && window.renderMasterRRHH();
    if(section === 'resultados')    window.renderMasterResultados && window.renderMasterResultados();
    if(section === 'configuracion') window.renderMasterConfiguracion && window.renderMasterConfiguracion();
    if(section === 'egresos')       window.renderMasterEgresos && window.renderMasterEgresos();
    if(section === 'inicio')        renderMasterTenants();
  };

  // ── Master Egresos — estructura idéntica al panel tenant ────────────────────
  var _mePreviredPagadoFlag = false;
  var _meIvaPagadoFlag = false;
  var _mEgNat = '', _mEgComp = '';

  function _mEgFmt(n){ return '$' + (Math.round(n)||0).toLocaleString('es-CL'); }

  function _mEgGetMesLabel(){
    var M=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var h=new Date(); return M[h.getMonth()]+' '+h.getFullYear();
  }

  function _mEgRenderRemu(){
    var tabla=document.getElementById('me_remuTabla');
    var totDiv=document.getElementById('me_remuTotales');
    if(!tabla) return;
    var TLABEL={remuneracion:'Contrato laboral',honorarios:'Honorarios',factura_exenta:'Factura exenta'};
    var html='<table style="width:100%;border-collapse:collapse;font-size:12.5px;">'
      +'<thead><tr style="border-bottom:2px solid var(--border);">'
      +'<th style="text-align:left;padding:7px 10px;color:var(--muted);font-weight:700;">Trabajador</th>'
      +'<th style="text-align:left;padding:7px 10px;color:var(--muted);font-weight:700;">Tipo</th>'
      +'<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Sueldo bruto</th>'
      +'<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Descuento trab.</th>'
      +'<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Líquido a pagar</th>'
      +'<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Costo empleador</th>'
      +'<th style="text-align:right;padding:7px 10px;color:var(--muted);font-weight:700;">Total empresa</th>'
      +'</tr></thead><tbody>';
    var totBruto=0,totLiquido=0,totPrevT=0,totPrevE=0,totEmpresa=0;
    REMUNERACIONES_MOCK.forEach(function(r){
      totBruto+=r.sueldoBase; totLiquido+=r.sueldoLiquido;
      totPrevT+=r.previredTrabajador; totPrevE+=r.previredEmpleador;
      totEmpresa+=r.totalCostoEmpresa;
      var tl=TLABEL[r.tipoContrato]||r.tipoContrato;
      html+='<tr style="border-bottom:1px solid var(--border);">'
        +'<td style="padding:8px 10px;font-weight:600;color:var(--ink);">'+r.name+'<br><span style="font-size:11px;color:var(--muted);font-weight:400;">'+r.role+'</span></td>'
        +'<td style="padding:8px 10px;font-size:12.5px;color:var(--muted);">'+tl+'</td>'
        +'<td style="padding:8px 10px;text-align:right;font-family:var(--mono);">'+_mEgFmt(r.sueldoBase)+'</td>'
        +'<td style="padding:8px 10px;text-align:right;font-family:var(--mono);color:#DC2626;">-'+_mEgFmt(r.previredTrabajador)+'</td>'
        +'<td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-weight:700;color:#065F46;">'+_mEgFmt(r.sueldoLiquido)+'</td>'
        +'<td style="padding:8px 10px;text-align:right;font-family:var(--mono);color:#B45309;">'+_mEgFmt(r.previredEmpleador)+'</td>'
        +'<td style="padding:8px 10px;text-align:right;font-family:var(--mono);font-weight:700;">'+_mEgFmt(r.totalCostoEmpresa)+'</td>'
        +'</tr>';
    });
    html+='</tbody></table>';
    tabla.innerHTML=html;
    var totP=totPrevT+totPrevE;
    if(totDiv) totDiv.innerHTML=''
      +'<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;"><div style="font-size:11px;color:var(--muted);margin-bottom:4px;font-weight:700;">TOTAL SUELDOS BRUTOS</div><div style="font-size:18px;font-weight:800;color:var(--ink);font-family:var(--mono);">'+_mEgFmt(totBruto)+'</div></div>'
      +'<div style="background:#FEF2F2;border:1.5px solid #FCA5A5;border-radius:10px;padding:12px 14px;"><div style="font-size:11px;color:#DC2626;margin-bottom:4px;font-weight:700;">PREVIRED A PAGAR</div><div style="font-size:18px;font-weight:800;color:#DC2626;font-family:var(--mono);">'+_mEgFmt(totP)+'</div><div style="font-size:10.5px;color:var(--muted);margin-top:3px;">Trab: '+_mEgFmt(totPrevT)+' + Empr: '+_mEgFmt(totPrevE)+'</div></div>'
      +'<div style="background:#F0FDF4;border:1.5px solid #86EFAC;border-radius:10px;padding:12px 14px;"><div style="font-size:11px;color:#065F46;margin-bottom:4px;font-weight:700;">COSTO TOTAL EMPRESA</div><div style="font-size:18px;font-weight:800;color:#065F46;font-family:var(--mono);">'+_mEgFmt(totEmpresa)+'</div></div>';
  }

  function _mEgActualizarCards(){
    var hoy=new Date(), dia=hoy.getDate();
    var M=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var mesLabel=M[hoy.getMonth()]+' '+hoy.getFullYear();
    var mSig=new Date(hoy.getFullYear(),hoy.getMonth()+1,1);
    var mSigL=M[mSig.getMonth()].substring(0,3)+'-'+mSig.getFullYear();
    var rc=document.getElementById('me_remuCard');
    if(rc){
      rc.style.display=(dia>=5&&!_mePreviredPagadoFlag)?'':'none';
      var ml=document.getElementById('me_remuMesLabel'); if(ml) ml.textContent=mesLabel;
      var pf=document.getElementById('me_remuPreviredFecha'); if(pf) pf.textContent='10-'+mSigL;
      var fv=document.getElementById('me_remuFechaVenc'); if(fv) fv.textContent='10 de '+M[mSig.getMonth()];
    }
    var ic=document.getElementById('me_ivaCard');
    if(ic){
      ic.style.display=(dia>=15&&!_meIvaPagadoFlag)?'':'none';
      var il=document.getElementById('me_ivaMesLabel'); if(il) il.textContent=mesLabel;
      var ibf=document.getElementById('me_ivaFechaBadge'); if(ibf) ibf.textContent='12-'+mSigL;
      var ifv=document.getElementById('me_ivaFechaVenc'); if(ifv) ifv.textContent='12 de '+M[mSig.getMonth()];
      try {
        var idx=hoy.getMonth(), deb=0, cred=0, pag=0;
        if(typeof IVA_SERIES!=='undefined'){
          deb=(IVA_SERIES.ivaDebitoPorMes||[])[idx]||0;
          cred=(IVA_SERIES.ivaCreditoPorMes||[])[idx]||0;
          pag=(IVA_SERIES.ivaPagarPorMes||[])[idx]||0;
        }
        var dv=document.getElementById('me_ivaDebitoVal');  if(dv) dv.textContent=_mEgFmt(deb);
        var cv=document.getElementById('me_ivaCreditoVal'); if(cv) cv.textContent=_mEgFmt(cred);
        var pv=document.getElementById('me_ivaPagarVal');   if(pv) pv.textContent=_mEgFmt(pag>0?pag:0);
      } catch(e){}
    }
  }

  function _mEgRenderDiario(){
    var tbody=document.getElementById('me_diarioContableBody');
    if(!tbody) return;
    var html='', mesAnt=null;
    DIARIO_DATA.forEach(function(g,i){
      if(g.mes!==mesAnt){
        html+='<tr><td colspan="5" style="padding:10px 24px 4px;font-size:11px;font-weight:800;color:#9CA3AF;text-transform:uppercase;letter-spacing:.06em;background:#F8FAFC;">'+g.mes+'</td></tr>';
        mesAnt=g.mes;
      }
      var badge=g.estado==='aprobado'
        ?'<span style="background:#D1FAE5;color:#065F46;border-radius:20px;padding:3px 9px;font-size:11px;font-weight:700;">Aprobado</span>'
        :'<span style="background:#FEF3C7;color:#92400E;border-radius:20px;padding:3px 9px;font-size:11px;font-weight:700;">Pendiente</span>';
      html+='<tr style="border-bottom:1px solid #F3F4F6;">'
        +'<td style="padding:11px 24px;font-size:13px;font-weight:600;color:#0F2033;">'+g.name+'</td>'
        +'<td style="padding:11px 16px;font-size:12px;color:#6B7280;">'+g.categoria+'</td>'
        +'<td style="padding:11px 16px;font-size:12px;color:#6B7280;">'+g.fecha+'</td>'
        +'<td style="padding:11px 16px;font-size:13px;font-weight:700;color:#0F2033;font-family:var(--mono);">'+_mEgFmt(g.monto)+'</td>'
        +'<td style="padding:11px 24px;">'
          +(g.estado!=='aprobado'?'<button onclick="window.meAprobarGasto('+i+')" style="background:#EEF2FF;border:none;border-radius:7px;padding:5px 10px;font-size:11.5px;font-weight:700;color:#4F46E5;cursor:pointer;margin-right:4px;">Aprobar</button>':'')
          +'<button onclick="window.meEliminarGasto('+i+')" style="background:#FEF2F2;border:none;border-radius:7px;padding:5px 10px;font-size:11.5px;font-weight:700;color:#DC2626;cursor:pointer;">Eliminar</button>'
        +'</td>'
        +'</tr>';
    });
    if(!DIARIO_DATA.length) html='<tr><td colspan="5" style="padding:24px;text-align:center;color:#9CA3AF;font-size:13px;">No hay gastos registrados.</td></tr>';
    tbody.innerHTML=html;
  }

  window.mePreviredPagado = function(){
    var wrap=document.getElementById('me_previredToggleWrap'),thumb=document.getElementById('me_previredToggleThumb'),lbl=document.getElementById('me_previredToggleLabel'),tick=document.getElementById('me_previredTickVerde');
    if(wrap){ wrap.style.background='#15803D'; wrap.onclick=null; wrap.style.cursor='default'; }
    if(thumb) thumb.style.left='21px';
    if(lbl){ lbl.textContent='Pagado'; lbl.style.color='#15803D'; }
    setTimeout(function(){
      if(tick) tick.style.display='inline';
      setTimeout(function(){
        var card=document.getElementById('me_remuCard');
        if(card) card.style.opacity='0';
        setTimeout(function(){
          if(card) card.style.display='none';
          _mePreviredPagadoFlag=true;
          var hoy=new Date(),dd=String(hoy.getDate()).padStart(2,'0'),mm=String(hoy.getMonth()+1).padStart(2,'0'),yyyy=hoy.getFullYear();
          var M=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
          var totP=0;
          if(typeof REMUNERACIONES_MOCK!=='undefined') REMUNERACIONES_MOCK.forEach(function(r){ totP+=(r.previredTrabajador||0)+(r.previredEmpleador||0); });
          DIARIO_DATA.unshift({mes:M[hoy.getMonth()]+' '+yyyy,name:'Previred',categoria:'Gasto de Administración',fecha:dd+'-'+mm+'-'+yyyy,monto:totP||891005,estado:'aprobado'});
          _mEgRenderDiario();
          if(typeof renderDiarioContable==='function') renderDiarioContable();
        },450);
      },2000);
    },2000);
  };

  window.meIvaPagado = function(){
    var wrap=document.getElementById('me_ivaToggleWrap'),thumb=document.getElementById('me_ivaToggleThumb'),lbl=document.getElementById('me_ivaToggleLabel'),tick=document.getElementById('me_ivaTickVerde');
    if(wrap){ wrap.style.background='#15803D'; wrap.onclick=null; wrap.style.cursor='default'; }
    if(thumb) thumb.style.left='21px';
    if(lbl){ lbl.textContent='Pagado'; lbl.style.color='#15803D'; }
    setTimeout(function(){
      if(tick) tick.style.display='inline';
      setTimeout(function(){
        var card=document.getElementById('me_ivaCard');
        if(card) card.style.opacity='0';
        setTimeout(function(){
          if(card) card.style.display='none';
          _meIvaPagadoFlag=true;
          var hoy=new Date(),dd=String(hoy.getDate()).padStart(2,'0'),mm=String(hoy.getMonth()+1).padStart(2,'0'),yyyy=hoy.getFullYear();
          var M=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
          var montoIVA=0;
          try{ if(typeof IVA_SERIES!=='undefined') montoIVA=(IVA_SERIES.ivaPagarPorMes||[])[hoy.getMonth()]||0; }catch(e){}
          DIARIO_DATA.unshift({mes:M[hoy.getMonth()]+' '+yyyy,name:'IVA — Declaración SII',categoria:'Gasto de Administración',fecha:dd+'-'+mm+'-'+yyyy,monto:montoIVA||0,estado:'aprobado'});
          _mEgRenderDiario();
          if(typeof renderDiarioContable==='function') renderDiarioContable();
        },450);
      },2000);
    },2000);
  };

  window.meAprobarGasto = function(i){
    DIARIO_DATA[i].estado='aprobado';
    _mEgRenderDiario();
    if(typeof renderDiarioContable==='function') renderDiarioContable();
  };
  window.meEliminarGasto = function(i){
    DIARIO_DATA.splice(i,1);
    _mEgRenderDiario();
    if(typeof renderDiarioContable==='function') renderDiarioContable();
  };
  window.meAgregarGasto = function(){
    var nombre=document.getElementById('me_nombre');
    var cat=document.getElementById('me_catSelect');
    var monto=document.getElementById('me_montoActivo');
    if(!nombre||!nombre.value.trim()){ alert('Ingresa el nombre del gasto.'); return; }
    var hoy=new Date(),dd=String(hoy.getDate()).padStart(2,'0'),mm=String(hoy.getMonth()+1).padStart(2,'0'),yyyy=hoy.getFullYear();
    var M=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
    var catL={admin:'Gasto de Administración',venta:'Gasto de Venta',fin:'Gasto Financiero',perdida:'Pérdida'};
    var montoV=parseInt(((monto&&monto.value)||'0').replace(/[^\d]/g,''))||0;
    DIARIO_DATA.unshift({
      mes:M[hoy.getMonth()]+' '+yyyy,
      name:nombre.value.trim(),
      categoria:catL[cat&&cat.value]||'Gasto de Administración',
      fecha:dd+'-'+mm+'-'+yyyy,
      monto:montoV,
      estado:'pendiente'
    });
    _mEgRenderDiario();
    if(typeof renderDiarioContable==='function') renderDiarioContable();
    nombre.value='';
    if(monto) monto.value='';
  };
  window.mEgSetNat = function(btn, val){
    var panel=document.getElementById('escd-panel-egresos');
    if(panel) panel.querySelectorAll('.me-nat-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    _mEgNat=val;
    var cat=document.getElementById('me_catSelect'); if(cat) cat.value=val;
    _mEgUpdateResult();
  };
  window.mEgSetComp = function(btn, val){
    var panel=document.getElementById('escd-panel-egresos');
    if(panel) panel.querySelectorAll('.me-comp-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    _mEgComp=val;
    var comp=document.getElementById('me_compSelect'); if(comp) comp.value=val;
    _mEgUpdateResult();
  };
  function _mEgUpdateResult(){
    var badge=document.getElementById('me_resultBadge');
    if(!badge) return;
    var labels={admin:'Gasto de Administración',venta:'Gasto de Venta',fin:'Gasto Financiero',perdida:'Pérdida'};
    if(!_mEgNat||!_mEgComp){ badge.style.display='none'; return; }
    badge.style.display='';
    badge.innerHTML='<b>'+labels[_mEgNat]+' — '+(_mEgComp==='fijo'?'Recurrente':'Puntual')+'</b>Categoría asignada automáticamente.';
  }

  function _buildMasterEgresosHTML(){
    var ml=_mEgGetMesLabel();
    return '<div style="padding:28px 32px;">'
      +'<div id="me_egresosBannerPendientes" style="display:none;background:#FFFBEB;border:1.5px solid #FCD34D;border-radius:10px;padding:10px 14px;margin-bottom:12px;"></div>'
      // ── Remuneraciones card ──
      +'<div id="me_remuCard" style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:20px 22px;margin-bottom:22px;transition:opacity .4s;">'
        +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">'
          +'<div>'
            +'<div style="font-size:15px;font-weight:800;color:var(--ink);">&#128176; Remuneraciones &#8212; <span id="me_remuMesLabel">'+ml+'</span></div>'
            +'<div style="font-size:12px;color:var(--muted);">Imposiciones Previred vencen el <strong style="color:#DC2626;" id="me_remuFechaVenc">10 de Agosto</strong></div>'
          +'</div>'
          +'<div style="display:flex;align-items:center;gap:12px;">'
            +'<span id="me_previredTickVerde" style="display:none;font-size:22px;color:#15803D;font-weight:900;">&#10003;</span>'
            +'<div style="background:#FEF2F2;border:1.5px solid #FCA5A5;border-radius:8px;padding:6px 13px;font-size:12px;font-weight:700;color:#DC2626;">&#9203; Previred: <span id="me_remuPreviredFecha">10-Ago-2026</span></div>'
            +'<label style="display:flex;align-items:center;gap:8px;cursor:pointer;user-select:none;">'
              +'<div id="me_previredToggleWrap" onclick="window.mePreviredPagado()" style="position:relative;width:42px;height:24px;border-radius:12px;background:#D1D5DB;cursor:pointer;transition:background .25s;flex-shrink:0;">'
                +'<div id="me_previredToggleThumb" style="position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:left .25s;"></div>'
              +'</div>'
              +'<span id="me_previredToggleLabel" style="font-size:13px;font-weight:700;color:#6B7280;white-space:nowrap;">Ya fue pagado</span>'
            +'</label>'
          +'</div>'
        +'</div>'
        +'<div id="me_remuTabla" style="overflow-x:auto;"></div>'
        +'<div id="me_remuTotales" style="margin-top:14px;padding-top:12px;border-top:1.5px solid var(--border);display:grid;grid-template-columns:repeat(3,1fr);gap:12px;"></div>'
      +'</div>'
      // ── IVA card ──
      +'<div id="me_ivaCard" style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:20px 22px;margin-bottom:22px;display:none;transition:opacity .4s;">'
        +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">'
          +'<div>'
            +'<div style="font-size:15px;font-weight:800;color:var(--ink);">&#129534; IVA a pagar &#8212; <span id="me_ivaMesLabel">'+ml+'</span></div>'
            +'<div style="font-size:12px;color:var(--muted);">Declaración SII vence el <strong style="color:#B45309;" id="me_ivaFechaVenc">12 de Agosto</strong></div>'
          +'</div>'
          +'<div style="display:flex;align-items:center;gap:12px;">'
            +'<span id="me_ivaTickVerde" style="display:none;font-size:22px;color:#15803D;font-weight:900;">&#10003;</span>'
            +'<div style="background:#FDF4E7;border:1.5px solid #FCD34D;border-radius:8px;padding:6px 13px;font-size:12px;font-weight:700;color:#B45309;">&#9203; SII: <span id="me_ivaFechaBadge">12-Ago-2026</span></div>'
            +'<label style="display:flex;align-items:center;gap:8px;cursor:pointer;user-select:none;">'
              +'<div id="me_ivaToggleWrap" onclick="window.meIvaPagado()" style="position:relative;width:42px;height:24px;border-radius:12px;background:#D1D5DB;cursor:pointer;transition:background .25s;flex-shrink:0;">'
                +'<div id="me_ivaToggleThumb" style="position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:left .25s;"></div>'
              +'</div>'
              +'<span id="me_ivaToggleLabel" style="font-size:13px;font-weight:700;color:#6B7280;white-space:nowrap;">Ya fue pagado</span>'
            +'</label>'
          +'</div>'
        +'</div>'
        +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px;padding-top:12px;border-top:1.5px solid var(--border);">'
          +'<div style="background:#F8FAFC;border:1.5px solid var(--border);border-radius:10px;padding:12px 14px;"><div style="font-size:11px;color:var(--muted);margin-bottom:4px;font-weight:700;">IVA D&#201;BITO (VENTAS)</div><div style="font-size:18px;font-weight:800;color:var(--ink);font-family:var(--mono);" id="me_ivaDebitoVal">$0</div></div>'
          +'<div style="background:#FEF2F2;border:1.5px solid #FCA5A5;border-radius:10px;padding:12px 14px;"><div style="font-size:11px;color:#DC2626;margin-bottom:4px;font-weight:700;">IVA CR&#201;DITO (COMPRAS)</div><div style="font-size:18px;font-weight:800;color:#DC2626;font-family:var(--mono);" id="me_ivaCreditoVal">$0</div></div>'
          +'<div style="background:#FDF4E7;border:1.5px solid #FCD34D;border-radius:10px;padding:12px 14px;"><div style="font-size:11px;color:#B45309;margin-bottom:4px;font-weight:700;">A PAGAR AL SII</div><div style="font-size:18px;font-weight:800;color:#B45309;font-family:var(--mono);" id="me_ivaPagarVal">$0</div></div>'
        +'</div>'
      +'</div>'
      // ── Agregar gasto ──
      +'<div style="font-size:18px;font-weight:900;color:var(--ink);margin-bottom:4px;">&#128184; Egresos</div>'
      +'<div style="font-size:13px;color:var(--muted);margin-bottom:20px;">Agregar y clasificar un gasto. El sistema arma la categor&#237;a a partir de tus respuestas.</div>'
      +'<div class="grid">'
        // Left: Guide
        +'<div class="card">'
          +'<h2>Gu&#237;a de clasificaci&#243;n</h2>'
          +'<div class="hint">3 preguntas. El sistema arma la categor&#237;a completa.</div>'
          +'<div class="step"><div class="step-label"><span class="step-num">1</span> &#191;Para qu&#233; es este egreso?</div>'
            +'<button class="opt me-nat-btn" onclick="window.mEgSetNat(this,\'admin\')">Pagar personal y mantener el negocio (arriendo, luz, internet, ERP)</button>'
            +'<button class="opt me-nat-btn" onclick="window.mEgSetNat(this,\'venta\')">Vender o promocionar mis productos</button>'
            +'<button class="opt me-nat-btn" onclick="window.mEgSetNat(this,\'fin\')">Pagar cr&#233;ditos o intereses</button>'
            +'<button class="opt perdida me-nat-btn" onclick="window.mEgSetNat(this,\'perdida\')">Es una p&#233;rdida de este mes</button>'
          +'</div>'
          +'<div class="step"><div class="step-label"><span class="step-num">2</span> &#191;Con qu&#233; frecuencia ocurre?</div>'
            +'<button class="opt me-comp-btn" onclick="window.mEgSetComp(this,\'fijo\')">Es de todos los meses</button>'
            +'<button class="opt me-comp-btn" onclick="window.mEgSetComp(this,\'puntual\')">Es puntual (pas&#243; una sola vez)</button>'
          +'</div>'
          +'<div id="me_resultBadge" class="result-badge" style="display:none;"></div>'
        +'</div>'
        // Right: Form
        +'<div class="card">'
          +'<h2>Agregar Nuevo Gasto</h2>'
          +'<div class="hint">Categor&#237;a se completa sola desde la gu&#237;a.</div>'
          +'<label>Nombre del gasto <span class="req">*</span></label>'
          +'<input type="text" id="me_nombre" placeholder="Ej: Arriendo local / Merma bodega">'
          +'<div class="row2" style="margin-top:14px;">'
            +'<div><label>Categor&#237;a (autom&#225;tico)</label><select id="me_catSelect"><option value="">Selecciona en la gu&#237;a &#8594;</option><option value="admin">Gasto de Administraci&#243;n</option><option value="venta">Gasto de Venta</option><option value="fin">Gasto Financiero</option><option value="perdida">P&#233;rdida</option></select></div>'
            +'<div><label>Comportamiento</label><select id="me_compSelect"><option value="">&#8212;</option><option value="fijo">Fijo</option><option value="puntual">Puntual</option></select></div>'
          +'</div>'
          +'<label style="margin-top:14px;">Monto <span class="req">*</span></label>'
          +'<input type="text" id="me_montoActivo" placeholder="$0.-" inputmode="numeric" class="money-input" style="font-family:var(--mono);font-weight:600;">'
          +'<div class="btn-row">'
            +'<div class="btn btn-ghost" onclick="var n=document.getElementById(\'me_nombre\');var m=document.getElementById(\'me_montoActivo\');if(n)n.value=\'\';if(m)m.value=\'\';">Cancelar</div>'
            +'<div class="btn btn-primary" onclick="window.meAgregarGasto()">Agregar Gasto</div>'
          +'</div>'
        +'</div>'
      +'</div>'
      // ── Diario Contable ──
      +'<div class="card" style="margin-top:18px;padding:0;overflow:visible;">'
        +'<div style="padding:20px 24px 14px 24px;"><h2 style="margin:0;">Diario Contable</h2><div class="hint" style="margin:2px 0 0 0;">Todos los gastos ingresados, agrupados por mes.</div></div>'
        +'<table style="margin-top:0;"><thead><tr>'
          +'<th style="padding-left:24px;">Egreso</th>'
          +'<th>Categor&#237;a</th>'
          +'<th>Fecha Facturaci&#243;n</th>'
          +'<th>Monto Total</th>'
          +'<th style="padding-right:24px;">Acci&#243;n</th>'
        +'</tr></thead>'
        +'<tbody id="me_diarioContableBody"></tbody>'
        +'</table>'
      +'</div>'
    +'</div>';
  }

  window.renderMasterEgresos = function(){
    var el=document.getElementById('escd-panel-egresos');
    if(!el) return;
    el.style.display='block';
    el.style.padding='0';
    _mEgNat=''; _mEgComp='';
    el.innerHTML=_buildMasterEgresosHTML();
    _mEgRenderRemu();
    _mEgActualizarCards();
    _mEgRenderDiario();
  };

  // ── Toggle Modo Oscuro / Claro ───────────────────────────────────────────────
  var _esdModoOscuro = false;
  window.esdToggleModo = function(){
    _esdModoOscuro = !_esdModoOscuro;
    var icon  = document.getElementById('escd-modo-icon');
    var label = document.getElementById('escd-modo-label');
    var pill  = document.getElementById('escd-modo-pill');
    var knob  = document.getElementById('escd-modo-knob');
    if(_esdModoOscuro){
      if(icon)  icon.textContent  = '🌙';
      if(label) label.textContent = 'Modo Oscuro';
      if(pill)  pill.style.background = 'rgba(99,102,241,.75)';
      if(knob)  knob.style.transform  = 'translateX(16px)';
      document.body.classList.add('escd-dark');
    } else {
      if(icon)  icon.textContent  = '☀️';
      if(label) label.textContent = 'Modo Claro';
      if(pill)  pill.style.background = 'rgba(255,255,255,.2)';
      if(knob)  knob.style.transform  = 'translateX(0)';
      document.body.classList.remove('escd-dark');
    }
  };

  // ── Floating Workspace Dropdown ──────────────────────────────────────────────
  var _wsDropdownOpen = false;
  var _wsDropdownCtx  = null; // 'master' | 'tenant'

  // ── Inline workspace dropdown (inside sidebar — avoids stacking-context issues) ──
  function _wsCloseDropdown(){
    var mdd = document.getElementById('wsInlineMasterDd');
    var tdd = document.getElementById('wsInlineTenantDd');
    if(mdd) mdd.style.display = 'none';
    if(tdd) tdd.style.display = 'none';
    _wsDropdownOpen = false;
    _wsDropdownCtx  = null;
    var ma = document.querySelector('#wsMasterToggleBtn .ws-arrow');
    var ta = document.querySelector('#wsTenantToggleBtn .ws-arrow-t');
    if(ma) ma.style.transform = 'rotate(0deg)';
    if(ta) ta.style.transform = 'rotate(0deg)';
  }

  function _wsToggleInline(ddId, btn, ctx){
    var dd = document.getElementById(ddId);
    if(!dd) return;
    var isOpen = dd.style.display === 'block';
    _wsCloseDropdown();
    if(isOpen) return; // was open → just close
    dd.innerHTML = _wsBuildDropdownHTML();
    // position:fixed bypasses overflow:auto clipping — position via getBoundingClientRect
    var rect = btn.getBoundingClientRect();
    dd.style.left  = rect.left + 'px';
    dd.style.top   = (rect.bottom + 4) + 'px';
    dd.style.width = rect.width + 'px';
    dd.style.display = 'block';
    _wsDropdownOpen = true;
    _wsDropdownCtx  = ctx;
    var arrow = btn ? btn.querySelector('.ws-arrow, .ws-arrow-t') : null;
    if(arrow) arrow.style.transform = 'rotate(180deg)';
  }

  window.wsMasterToggle = function(btn, e){
    if(e && e.stopPropagation) e.stopPropagation();
    _wsToggleInline('wsInlineMasterDd', btn, 'master');
  };

  window.wsTenantToggle = function(btn, e){
    if(e && e.stopPropagation) e.stopPropagation();
    _wsToggleInline('wsInlineTenantDd', btn, 'tenant');
  };

  // Close inline dropdown when clicking outside its container
  document.addEventListener('click', function(e){
    if(!_wsDropdownOpen) return;
    var mWrap = document.getElementById('workspaceSwitcherMaster');
    var tWrap = document.getElementById('workspaceSwitcherTenant');
    var inMaster = mWrap && mWrap.contains(e.target);
    var inTenant = tWrap && tWrap.contains(e.target);
    if(!inMaster && !inTenant) _wsCloseDropdown();
  });

  // ── Configuración AraucoPro (Master) ────────────────────────────────────────
  var MASTER_CONFIG_AP = {
    name: 'AraucoPro',
    razonSocial: 'AraucoPro SpA',
    rut: '77.100.200-K',
    giro: 'DESARROLLO Y COMERCIALIZACIÓN DE SOFTWARE ERP Y CRM',
    direccion: 'Av. Providencia 1234, Of. 502',
    ciudad: 'Santiago, Región Metropolitana',
    telefono: '+56 9 8765 4321',
    email: 'contacto@araucopro.com',
    web: 'www.araucopro.com',
    logo: null,
    oficinas: [
      {
        nombre: 'Casa Matriz AraucoPro', tipo: 'Oficina principal',
        direccion: 'Av. Providencia 1234, Of. 502', ciudad: 'Santiago, Región Metropolitana',
        responsable: { nombre: 'Felipe Calderón', email: 'fcalderon@araucopro.com', telefono: '+56 9 1234 5678' }
      }
    ],
    bancos: [
      { name:'Banco BCI',    tipo:'Cta Cte', numero:'00-123-456-789', titular:'AraucoPro SpA', rut:'77.100.200-K', email:'pagos@araucopro.com' },
      { name:'Banco Estado', tipo:'Cta Cte', numero:'629-1234-5678',   titular:'AraucoPro SpA', rut:'77.100.200-K', email:'pagos@araucopro.com' }
    ],
    ppm: 1.5,
    provisionPrimeraCat: 25,
    alertas: {
      sistema: [
        { id:'imposiciones', name:'Pago de imposiciones previsionales', descripcion:'AFP, Isapre/Fonasa del equipo AraucoPro', dia:10, activa:true },
        { id:'sii',          name:'Pago de impuestos SII — F29',        descripcion:'IVA débito neto + PPM del mes anterior',  dia:20, activa:true },
        { id:'cierre',       name:'Cierre de mes — facturación Haulmer', descripcion:'Revisión de comisiones y emisión de cobros', dia:30, activa:true }
      ],
      custom: []
    }
  };

  var _masterCfgSec = 'empresa';

  var MASTER_CFG_MENU = [
    { key:'empresa',  icon:'🏢', label:'Empresa' },
    { key:'oficinas', icon:'🏪', label:'Oficinas y Sedes' },
    { key:'equipo',   icon:'👤', label:'Equipo AraucoPro' },
    { key:'bancos',   icon:'🏦', label:'Datos Bancarios' },
    { key:'ppm',      icon:'📋', label:'PPM, Impuestos y Utilidades' },
    { key:'alertas',  icon:'🔔', label:'Alertas' },
  ];

  function _renderMasterCfgSidebarNav(){
    var sub = document.getElementById('escd-cfg-submenu');
    if(!sub) return;
    sub.style.display = 'block';
    sub.innerHTML = MASTER_CFG_MENU.map(function(item){
      var active = item.key === _masterCfgSec;
      return '<div onclick="window.masterCfgSwitch(\'' + item.key + '\')" style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:' + (active?'700':'500') + ';margin-bottom:1px;' +
        (active ? 'background:rgba(255,255,255,.15);color:#fff;' : 'color:rgba(255,255,255,.55);') + '">' +
        '<span style="font-size:13px;">' + item.icon + '</span> ' + item.label + '</div>';
    }).join('');
  }

  function _masterCfgSidebar(){
    return '<div style="width:210px;flex-shrink:0;background:#fff;border-radius:14px;border:1px solid #E4E4EC;padding:10px;height:fit-content;">' +
      MASTER_CFG_MENU.map(function(item){
        var active = item.key === _masterCfgSec;
        return '<div onclick="window.masterCfgSwitch(\'' + item.key + '\')" style="display:flex;align-items:center;gap:9px;padding:10px 12px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:' + (active?'700':'500') + ';' +
          (active ? 'background:#F0F7F4;color:#0F5132;' : 'color:#4B5563;') + '">' +
          item.icon + ' ' + item.label + '</div>';
      }).join('') +
    '</div>';
  }

  function _masterCfgField(label, value){
    return '<div style="margin-bottom:0;">' +
      '<div style="font-size:11px;font-weight:600;color:#9CA3AF;margin-bottom:4px;">' + label + '</div>' +
      '<div style="font-size:13.5px;font-weight:600;color:#374151;padding:9px 12px;background:#F8F8FC;border:1px solid #E5E7EB;border-radius:8px;">' + (value || '—') + '</div>' +
    '</div>';
  }

  function _masterCfgSectionHeader(sec){
    var item = MASTER_CFG_MENU.filter(function(m){ return m.key === sec; })[0] || {};
    // Si la sección ya tiene su propio header en modo edición, no mostrar este
    return '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">' +
      '<div>' +
        '<div style="font-size:16px;font-weight:800;color:#0F2033;">' + (item.icon||'') + ' ' + (item.label||sec) + '</div>' +
      '</div>' +
      '<button onclick="window.masterCfgEditar && window.masterCfgEditar(\'' + sec + '\')" ' +
        'style="padding:7px 18px;border-radius:8px;border:1.5px solid #D1D5DB;background:#fff;font-size:12.5px;font-weight:600;color:#374151;cursor:pointer;display:flex;align-items:center;gap:6px;">' +
        '✏️ Editar' +
      '</button>' +
    '</div>';
  }

  // Estado de edición por sección (inicializado antes del header helper)
  var _mcfgEditing = {};

  function _masterCfgSection(title, content){
    return '<div style="background:#fff;border:1px solid #E4E4EC;border-radius:14px;padding:20px 24px;margin-bottom:16px;">' +
      '<div style="font-size:11px;font-weight:700;color:#9CA3AF;text-transform:uppercase;letter-spacing:.06em;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid #F3F4F6;">' + title + '</div>' +
      content +
    '</div>';
  }

  window.masterCfgEditar = function(sec){
    _mcfgEditing[sec] = true;
    window.masterCfgSwitch(sec);
  };

  window.masterCfgCancelar = function(sec){
    _mcfgEditing[sec] = false;
    window.masterCfgSwitch(sec);
  };

  window.masterCfgGuardar = function(sec){
    if(sec === 'oficinas') _masterCfgGuardarOficinas();
    _mcfgEditing[sec] = false;
    window.masterCfgSwitch(sec);
  };

  // ── Oficinas: guardar desde el formulario inline ────────────────────────────
  function _masterCfgGuardarOficinas(){
    var cards = document.querySelectorAll('[data-oficina-idx]');
    var nuevas = [];
    cards.forEach(function(card){
      var idx = parseInt(card.getAttribute('data-oficina-idx'));
      var get = function(field){ var el = card.querySelector('[data-field="'+field+'"]'); return el ? el.value.trim() : ''; };
      nuevas.push({
        nombre:    get('nombre'),
        tipo:      get('tipo'),
        direccion: get('direccion'),
        ciudad:    get('ciudad'),
        responsable: {
          nombre:   get('resp-nombre'),
          email:    get('resp-email'),
          telefono: get('resp-telefono')
        }
      });
    });
    MASTER_CONFIG_AP.oficinas = nuevas;
  }

  window.masterCfgAgregarOficina = function(){
    // Guardar estado actual antes de agregar
    _masterCfgGuardarOficinas();
    MASTER_CONFIG_AP.oficinas.push({
      nombre:'', tipo:'Sucursal', direccion:'', ciudad:'',
      responsable:{ nombre:'', email:'', telefono:'' }
    });
    window.masterCfgSwitch('oficinas');
    // Scroll al final
    setTimeout(function(){
      var el = document.getElementById('escd-panel-configuracion');
      if(el) el.scrollTop = el.scrollHeight;
    }, 50);
  };

  window.masterCfgEliminarOficina = function(idx){
    if(MASTER_CONFIG_AP.oficinas.length <= 1){ alert('Debes mantener al menos una oficina.'); return; }
    // Guardar estado actual
    _masterCfgGuardarOficinas();
    MASTER_CONFIG_AP.oficinas.splice(idx, 1);
    window.masterCfgSwitch('oficinas');
  };

  function _masterCfgRenderSection(sec){
    var e = MASTER_CONFIG_AP;
    if(sec === 'empresa'){
      return _masterCfgSectionHeader('empresa') +
        _masterCfgSection('Identidad',
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">' +
            _masterCfgField('Nombre de Fantasía', e.name) +
            _masterCfgField('Razón Social', e.razonSocial) +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
            _masterCfgField('RUT', e.rut) +
            _masterCfgField('Email corporativo', e.email) +
          '</div>'
        ) +
        _masterCfgSection('Giro y Actividad', _masterCfgField('Giro SII', e.giro)) +
        _masterCfgSection('Ubicación',
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;">' +
            _masterCfgField('Dirección', e.direccion) +
            _masterCfgField('Ciudad / Región', e.ciudad) +
            _masterCfgField('Teléfono', e.telefono) +
          '</div>'
        );
    }
    if(sec === 'oficinas'){
      var oficinas = e.oficinas || [];
      var editing = !!_mcfgEditing['oficinas'];

      // ── Render de cada tarjeta de oficina ──
      function _renderOficinaCard(of, idx){
        var inputStyle = 'width:100%;box-sizing:border-box;padding:8px 11px;border:1.5px solid #E5E7EB;border-radius:8px;font-size:13px;color:#0F2033;background:#F9FAFB;outline:none;';
        var labelStyle = 'font-size:11px;font-weight:700;color:#9CA3AF;text-transform:uppercase;letter-spacing:.05em;margin-bottom:5px;display:block;';

        if(editing){
          return '<div data-oficina-idx="' + idx + '" style="background:#fff;border:1.5px solid #D1D5DB;border-radius:14px;padding:20px 24px;margin-bottom:16px;">' +
            // Header de tarjeta editable
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">' +
              '<div style="font-size:12px;font-weight:800;color:#6B7280;text-transform:uppercase;letter-spacing:.06em;">Oficina #' + (idx+1) + '</div>' +
              (oficinas.length > 1 ? '<button onclick="window.masterCfgEliminarOficina(' + idx + ')" style="background:#FEE2E2;border:none;color:#991B1B;padding:5px 10px;border-radius:7px;font-size:11.5px;font-weight:700;cursor:pointer;">🗑 Eliminar</button>' : '') +
            '</div>' +
            // Fila 1: Nombre + Tipo
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">' +
              '<div><label style="' + labelStyle + '">Nombre</label><input data-field="nombre" value="' + (of.nombre||'').replace(/"/g,'&quot;') + '" style="' + inputStyle + '" placeholder="Ej: Casa Matriz"></div>' +
              '<div><label style="' + labelStyle + '">Tipo</label><input data-field="tipo" value="' + (of.tipo||'').replace(/"/g,'&quot;') + '" style="' + inputStyle + '" placeholder="Ej: Sucursal, Bodega..."></div>' +
            '</div>' +
            // Fila 2: Dirección + Ciudad
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px;">' +
              '<div><label style="' + labelStyle + '">Dirección</label><input data-field="direccion" value="' + (of.direccion||'').replace(/"/g,'&quot;') + '" style="' + inputStyle + '" placeholder="Calle y número"></div>' +
              '<div><label style="' + labelStyle + '">Ciudad</label><input data-field="ciudad" value="' + (of.ciudad||'').replace(/"/g,'&quot;') + '" style="' + inputStyle + '" placeholder="Ciudad, Región"></div>' +
            '</div>' +
            // Separador responsable
            '<div style="font-size:11px;font-weight:800;color:#9CA3AF;text-transform:uppercase;letter-spacing:.06em;margin-bottom:12px;padding-top:12px;border-top:1px solid #F3F4F6;">Responsable</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;">' +
              '<div><label style="' + labelStyle + '">Nombre</label><input data-field="resp-nombre" value="' + ((of.responsable&&of.responsable.nombre)||'').replace(/"/g,'&quot;') + '" style="' + inputStyle + '" placeholder="Nombre completo"></div>' +
              '<div><label style="' + labelStyle + '">Email</label><input data-field="resp-email" value="' + ((of.responsable&&of.responsable.email)||'').replace(/"/g,'&quot;') + '" style="' + inputStyle + '" placeholder="email@araucopro.com"></div>' +
              '<div><label style="' + labelStyle + '">Teléfono</label><input data-field="resp-telefono" value="' + ((of.responsable&&of.responsable.telefono)||'').replace(/"/g,'&quot;') + '" style="' + inputStyle + '" placeholder="+56 9 ..."></div>' +
            '</div>' +
          '</div>';
        } else {
          var r = of.responsable || {};
          return _masterCfgSection(of.nombre || ('Oficina #' + (idx+1)),
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">' +
              _masterCfgField('Nombre', of.nombre) +
              _masterCfgField('Tipo', of.tipo) +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">' +
              _masterCfgField('Dirección', of.direccion) +
              _masterCfgField('Ciudad', of.ciudad) +
            '</div>' +
            '<div style="font-size:11px;font-weight:800;color:#9CA3AF;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px;padding-top:10px;border-top:1px solid #F3F4F6;">Responsable</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;">' +
              _masterCfgField('Nombre', r.nombre||'—') +
              _masterCfgField('Email', r.email||'—') +
              _masterCfgField('Teléfono', r.telefono||'—') +
            '</div>'
          );
        }
      }

      var cards = oficinas.map(function(of, idx){ return _renderOficinaCard(of, idx); }).join('');

      // Header con botones contextuales
      var headerBtns;
      if(editing){
        headerBtns =
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">' +
            '<div>' +
              '<div style="font-size:16px;font-weight:800;color:#0F2033;">🏪 Oficinas y Sedes</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;">' +
              '<button onclick="window.masterCfgCancelar(\'oficinas\')" style="padding:7px 16px;border-radius:8px;border:1.5px solid #D1D5DB;background:#fff;font-size:12.5px;font-weight:600;color:#6B7280;cursor:pointer;">Cancelar</button>' +
              '<button onclick="window.masterCfgGuardar(\'oficinas\')" style="padding:7px 18px;border-radius:8px;border:none;background:#0F2033;font-size:12.5px;font-weight:700;color:#fff;cursor:pointer;">✓ Guardar cambios</button>' +
            '</div>' +
          '</div>';
      } else {
        headerBtns = _masterCfgSectionHeader('oficinas');
      }

      var addBtn = editing
        ? '<button onclick="window.masterCfgAgregarOficina()" style="width:100%;padding:11px;border-radius:12px;border:2px dashed #D1D5DB;background:#F9FAFB;font-size:13px;font-weight:600;color:#6B7280;cursor:pointer;margin-top:4px;">+ Agregar oficina</button>'
        : '';

      return headerBtns + cards + addBtn;
    }
    if(sec === 'equipo'){
      var ROL_COLORS = { Gerente:'#1E3A5F', Developer:'#0F766E', Soporte:'#7C3AED', 'Asesor Comercial':'#B45309' };
      var rows = MASTER_EMPLEADOS.map(function(emp){
        var col = ROL_COLORS[emp.rol] || '#374151';
        var initials = emp.nombre.split(' ').map(function(w){ return w[0]; }).slice(0,2).join('');
        return '<tr style="border-bottom:1px solid #F3F4F6;">' +
          '<td style="padding:12px 16px;">' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<div style="width:34px;height:34px;border-radius:50%;background:' + col + ';display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:800;flex-shrink:0;">' + initials + '</div>' +
              '<div>' +
                '<div style="font-size:13px;font-weight:700;color:#0F2033;">' + emp.nombre + '</div>' +
                '<div style="font-size:11.5px;color:#9CA3AF;">' + emp.email + '</div>' +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td style="padding:12px 16px;"><span style="background:' + col + '20;color:' + col + ';padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;">' + emp.rol + '</span></td>' +
          '<td style="padding:12px 16px;font-size:13px;color:#6B7280;">' + emp.telefono + '</td>' +
          '<td style="padding:12px 16px;text-align:center;"><span style="background:' + (emp.activo ? '#D1FAE5' : '#FEE2E2') + ';color:' + (emp.activo ? '#065F46' : '#991B1B') + ';padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;">' + (emp.activo ? '● Activo' : '● Inactivo') + '</span></td>' +
        '</tr>';
      }).join('');
      return _masterCfgSectionHeader('equipo') +
        '<div style="background:#fff;border:1px solid #E4E4EC;border-radius:14px;overflow:hidden;">' +
          '<table style="width:100%;border-collapse:collapse;">' +
            '<thead><tr style="background:#F8FAFC;border-bottom:1.5px solid #E4E4EC;">' +
              '<th style="padding:11px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Integrante</th>' +
              '<th style="padding:11px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Rol</th>' +
              '<th style="padding:11px 16px;text-align:left;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Teléfono</th>' +
              '<th style="padding:11px 16px;text-align:center;font-size:11px;font-weight:700;color:#6B7280;text-transform:uppercase;letter-spacing:.05em;">Estado</th>' +
            '</tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table>' +
        '</div>';
    }
    if(sec === 'bancos'){
      var bHtml = e.bancos.map(function(b){
        return '<div style="background:#F8FAFC;border:1px solid #E4E4EC;border-radius:10px;padding:16px 18px;margin-bottom:10px;">' +
          '<div style="font-size:13px;font-weight:700;color:#1E3A5F;margin-bottom:10px;">🏦 ' + b.name + '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
            _masterCfgField('Tipo de cuenta', b.tipo) +
            _masterCfgField('Número', b.numero) +
            _masterCfgField('Titular', b.titular) +
            _masterCfgField('RUT Titular', b.rut) +
          '</div>' +
          '<div style="margin-top:10px;">' + _masterCfgField('Email Transferencia', b.email) + '</div>' +
        '</div>';
      }).join('');
      return _masterCfgSectionHeader('bancos') + bHtml;
    }
    if(sec === 'ppm'){
      return _masterCfgSectionHeader('ppm') +
        _masterCfgSection('PPM — Pago Provisional Mensual',
          '<div style="font-size:28px;font-weight:900;color:#1E3A5F;font-family:monospace;margin-bottom:8px;">' + e.ppm.toFixed(1) + '%</div>' +
          '<div style="font-size:13px;color:#6B7280;line-height:1.6;">Porcentaje aplicado sobre las ventas brutas mensuales. Se paga el <b>día 20 de cada mes</b> junto al IVA.</div>'
        ) +
        _masterCfgSection('Provisión Primera Categoría',
          '<div style="font-size:28px;font-weight:900;color:#B45309;font-family:monospace;margin-bottom:8px;">' + e.provisionPrimeraCat + '%</div>' +
          '<div style="font-size:13px;color:#6B7280;line-height:1.6;">Provisión mensual de utilidades para el Impuesto de Primera Categoría (27% para grandes empresas, 25% para Pyme).</div>'
        );
    }
    if(sec === 'alertas'){
      var sis = (e.alertas.sistema || []).map(function(a){
        return '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid #F3F4F6;">' +
          '<div>' +
            '<div style="font-size:13px;font-weight:700;color:#0F2033;">' + a.name + '</div>' +
            '<div style="font-size:12px;color:#9CA3AF;margin-top:2px;">' + a.descripcion + ' · Día ' + a.dia + '</div>' +
          '</div>' +
          '<span style="background:' + (a.activa ? '#D1FAE5' : '#F3F4F6') + ';color:' + (a.activa ? '#065F46' : '#9CA3AF') + ';padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;">' + (a.activa ? '● Activa' : '○ Inactiva') + '</span>' +
        '</div>';
      }).join('');
      return _masterCfgSectionHeader('alertas') +
        _masterCfgSection('Alertas del Sistema', sis || '<div style="color:#9CA3AF;font-size:13px;">Sin alertas configuradas.</div>') +
        _masterCfgSection('Alertas Personalizadas', '<div style="color:#9CA3AF;font-size:13px;">Sin alertas personalizadas configuradas.</div>');
    }
    return '';
  }

  window.masterCfgSwitch = function(sec){
    _masterCfgSec = sec;
    _renderMasterCfgSidebarNav();
    var el = document.getElementById('escd-panel-configuracion');
    if(el) el.innerHTML = '<div style="max-width:860px;">' + _masterCfgRenderSection(_masterCfgSec) + '</div>';
  };

  window.renderMasterConfiguracion = function(){
    var el = document.getElementById('escd-panel-configuracion');
    if(!el) return;
    el.style.display = 'block';
    el.style.padding = '28px 32px';
    el.innerHTML = '<div style="max-width:860px;">' + _masterCfgRenderSection(_masterCfgSec) + '</div>';
    _renderMasterCfgSidebarNav();
  };

  // (loginSubmitExisting eliminado — lógica unificada en loginSubmit)
  window.loginSubmitExisting = window.loginSubmit; // alias por si queda alguna referencia

  window.loginElegirNegocio = function(negocio, rubro, rol){
    var t = TENANTS_MOCK[_loginEmail];
    if(rubro === 'master'){
      // Registrar quién entró (audit trail)
      _masterUsuarioActual = { name: t.name, email: _loginEmail };
      // Guardar sesión — CRÍTICO para que cambiarWorkspace pueda identificar al usuario
      window._sessionActual = { email: _loginEmail, name: t.name, negocio: 'AraucoPro', rubro: 'master' };
      // Mostrar panel master
      document.getElementById('loginScreen').classList.add('hidden');
      var ms = document.getElementById('masterAdminScreen');
      ms.style.display = 'flex';
      // Actualizar topbar del master con el usuario real
      var masterUserEl = document.getElementById('masterCurrentUser');
      if(masterUserEl) masterUserEl.textContent = t.name + ' · ' + _loginEmail;
      renderMasterTenants();
      // Workspace switcher para usuario con múltiples negocios
      var _wsEmailM = _loginEmail;
      setTimeout(function(){
        var tm = TENANTS_MOCK[_wsEmailM];
        if(tm && tm.negocios && tm.negocios.length > 1 && window.renderWorkspaceSwitcher){
          window.renderWorkspaceSwitcher(tm.negocios, '__master__');
        }
      }, 100);
      return;
    }
    loginEntrarAlSistema(t.name, negocio, rubro);
  };

  window.loginForgotPass = function(){
    alert('Para recuperar tu contraseña escribe a soporte@araucopro.com');
  };

  // ── Volver ──
  window.loginGoBack = function(step){
    if(step === 1){ showStep('loginStep1'); _loginStep=1; }
  };

  // ── Entrar al sistema ──
  function loginEntrarAlSistema(nombre, negocio, rubro){
    var screen = document.getElementById('loginScreen');
    var app    = document.getElementById('mainApp');
    var mobBtn = document.getElementById('mob-menu-btn');
    var mobOv  = document.getElementById('mob-overlay');

    // Animación de salida
    screen.style.transition = 'opacity .4s';
    screen.style.opacity = '0';
    setTimeout(function(){
      screen.classList.add('hidden');
      app.style.display = 'flex';
      if(mobBtn) mobBtn.style.display = '';
      if(mobOv)  mobOv.style.display  = '';

      // Actualizar topbar con datos del usuario
      var topbarSub = document.querySelector('.topbar .sub');
      if(topbarSub && negocio) topbarSub.textContent = negocio;

      // Actualizar CONFIG_EMPRESA si está disponible
      if(typeof CONFIG_EMPRESA !== 'undefined'){
        if(negocio) CONFIG_EMPRESA.name = negocio;
        if(rubro)   CONFIG_EMPRESA.rubro  = rubro;
        if(nombre && CONFIG_EMPRESA.usuarioActual) CONFIG_EMPRESA.usuarioActual.name = nombre;
      }

      // Guardar sesión en memoria
      window._sessionActual = { email: _loginEmail, name: nombre, negocio: negocio, rubro: rubro };

      // Inicializar workspace switcher si el usuario tiene múltiples negocios
      var _wsEmail = _loginEmail;
      setTimeout(function(){
        var t = TENANTS_MOCK[_wsEmail];
        if(t && t.negocios && t.negocios.length > 1 && window.renderWorkspaceSwitcher){
          window.renderWorkspaceSwitcher(t.negocios, negocio);
        }
      }, 450);

      // Trigger re-render inicial
      if(typeof aplicarFiltroSidebar === 'function') aplicarFiltroSidebar();
    }, 400);
  }

  // Ocultar mob-btn hasta que haya login
  var mobBtn = document.getElementById('mob-menu-btn');
  var mobOv  = document.getElementById('mob-overlay');
  if(mobBtn) mobBtn.style.display = 'none';
  if(mobOv)  mobOv.style.display  = 'none';

  // Auto-focus en email
  setTimeout(function(){
    var em = document.getElementById('loginEmail');
    if(em) em.focus();
  }, 100);

})();