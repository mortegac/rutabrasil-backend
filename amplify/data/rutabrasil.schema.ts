import { a, type ClientSchema } from "@aws-amplify/backend";

const schema = a.schema({
  // ─────────────────────────────────────────────
  // Enums
  // ─────────────────────────────────────────────

  OrgRole: a.enum(["ADMIN", "PARTNER", "CLIENT"]),

  Macroregion: a.enum([
    "NORTE",
    "NORDESTE",
    "CENTRO_OESTE",
    "SUDESTE",
    "SUL",
  ]),

  NivelPrecios: a.enum(["BARATO", "MEDIO", "CARO"]),

  EstiloViaje: a.enum([
    "NATURALEZA",
    "CULTURA",
    "GASTRONOMIA",
    "AVENTURA",
    "PLAYA",
    "CIUDAD",
    "ECOTURISMO",
    "HISTORIA",
    "FIESTA",
    "RELAX",
  ]),

  PerfilRuta: a.enum(["EXPRESS", "CLASICA", "EPICA"]),

  Temporada: a.enum(["BAJA", "ALTA"]),

  CategoriaLogistica: a.enum([
    "CLIMA",
    "DINERO",
    "DOCUMENTACION",
    "CONECTIVIDAD",
  ]),

  // ─────────────────────────────────────────────
  // Auth / Org models
  // ─────────────────────────────────────────────

  Organization: a
    .model({
      name: a.string().required(),
      slug: a.string().required(),
      description: a.string(),
      active: a.boolean().required(),
      userOrganizations: a.hasMany("UserOrganization", "organizationId"),
    })
    .authorization((allow) => [
      allow.groups(["ADMIN"]),
      allow.groups(["PARTNER"]).to(["read"]),
      allow.groups(["CLIENT"]).to(["read"]),
    ]),

  UserOrganization: a
    .model({
      userId: a.string().required(),
      organizationId: a.id().required(),
      organization: a.belongsTo("Organization", "organizationId"),
      role: a.enum(["ADMIN", "PARTNER", "CLIENT"]),
      active: a.boolean().required(),
    })
    .authorization((allow) => [
      allow.groups(["ADMIN"]),
      allow.groups(["PARTNER"]).to(["read"]),
      allow.groups(["CLIENT"]).to(["read"]),
    ]),

  // ─────────────────────────────────────────────
  // Contenido — Destinos
  // ─────────────────────────────────────────────

  Destination: a
    .model({
      slug: a.string().required(),
      nombre: a.string().required(),
      estado: a.string().required(),
      estadoSigla: a.string().required(),
      macroregion: a.enum([
        "NORTE",
        "NORDESTE",
        "CENTRO_OESTE",
        "SUDESTE",
        "SUL",
      ]),
      corredor: a.string(),
      lat: a.float(),
      lon: a.float(),
      aeropuerto: a.string(),
      diasIdeales: a.integer(),
      nivelPrecios: a.enum(["BARATO", "MEDIO", "CARO"]),
      // JSON array stored as string: ["NATURALEZA","CULTURA",…]
      estilosJson: a.string(),
      mejorEpoca: a.string(),
      resumen: a.string(),
      comoLlegar: a.string(),
      loQueNadieTeCuenta: a.string(),
      presupuestoItems: a.hasMany("PresupuestoItem", "destinoId"),
    })
    .authorization((allow) => [
      allow.groups(["ADMIN"]),
      allow.groups(["PARTNER"]).to(["create", "read", "update"]),
      allow.groups(["CLIENT"]).to(["read"]),
      allow.guest().to(["read"]),
    ]),

  // ─────────────────────────────────────────────
  // Contenido — Rutas
  // ─────────────────────────────────────────────

  Ruta: a
    .model({
      titulo: a.string().required(),
      dias: a.integer().required(),
      // JSON arrays stored as strings
      destinoSlugsJson: a.string(),
      macroregionesJson: a.string(),
      perfil: a.enum(["EXPRESS", "CLASICA", "EPICA"]),
      presupuestoBaseUSD: a.float(),
      descripcion: a.string(),
      // Itinerary stored as JSON string: [{dia:1, titulo:"...", actividades:[...]}]
      diaADiaJson: a.string(),
      tips: a.string(),
    })
    .authorization((allow) => [
      allow.groups(["ADMIN"]),
      allow.groups(["PARTNER"]).to(["create", "read", "update"]),
      allow.groups(["CLIENT"]).to(["read"]),
      allow.guest().to(["read"]),
    ]),

  // ─────────────────────────────────────────────
  // Contenido — Logística
  // ─────────────────────────────────────────────

  LogisticaItem: a
    .model({
      categoria: a.enum([
        "CLIMA",
        "DINERO",
        "DOCUMENTACION",
        "CONECTIVIDAD",
      ]),
      titulo: a.string().required(),
      contenido: a.string().required(),
      orden: a.integer(),
    })
    .authorization((allow) => [
      allow.groups(["ADMIN"]),
      allow.groups(["PARTNER"]).to(["create", "read", "update"]),
      allow.groups(["CLIENT"]).to(["read"]),
      allow.guest().to(["read"]),
    ]),

  // ─────────────────────────────────────────────
  // Contenido — Presupuestos
  // ─────────────────────────────────────────────

  PresupuestoItem: a
    .model({
      destinoId: a.id().required(),
      destino: a.belongsTo("Destination", "destinoId"),
      concepto: a.string().required(),
      perfil: a.enum(["EXPRESS", "CLASICA", "EPICA"]),
      temporada: a.enum(["BAJA", "ALTA"]),
      minBRL: a.float(),
      maxBRL: a.float(),
    })
    .authorization((allow) => [
      allow.groups(["ADMIN"]),
      allow.groups(["PARTNER"]).to(["create", "read", "update"]),
      allow.groups(["CLIENT"]).to(["read"]),
      allow.guest().to(["read"]),
    ]),
});

export { schema };
export type Schema = ClientSchema<typeof schema>;
