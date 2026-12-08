export type ProjectType = "SAAS" | "A MEDIDA";

export type MockupKind = "terminal" | "ui" | "graph" | "code" | "mobile";

export type Project = {
  id: string;
  index: string;
  title: string;
  tag: string;
  type: ProjectType;
  status: string;
  description: string;
  mockup: MockupKind;
  href: string;
  /** Sitio del producto: si está, la tarjeta muestra "Visitar sitio". */
  url?: string;
};

export const projects: Project[] = [
  {
    id: "alpha",
    index: "01",
    title: "MOFI",
    tag: "App Mobile / Panel de Administracion",
    type: "SAAS",
    status: "TERMINADO",
    description:
      "Aplicacion Android/IOS para prestadores de servicios con un panel web de administracion.",
    mockup: "mobile",
    href: "#",
    url: "https://mofi.com.ar/",
  },
  {
    id: "beta",
    index: "02",
    title: "Radio FM",
    tag: "App Mobile / Panel de Administracion",
    type: "SAAS",
    status: "TERMINADO",
    description:
      "Aplicacion Android para escuchar la radio desde tu celular con un panel web de administracion.",
    mockup: "mobile",
    href: "#",
  },
  {
    id: "gamma",
    index: "03",
    title: "Sistema De Ventas",
    tag: "Sistema Web De Ventas",
    type: "A MEDIDA",
    status: "ENTREGADO",
    description:
      "Sistema Web de gestion de ventas, productos y stock a medida para una empresa de ventas de articulos de limpieza.",
    mockup: "graph",
    href: "#",
  },
  {
    id: "custom-1",
    index: "04",
    title: "AIPOS",
    tag: "Punto de Venta con IA",
    type: "SAAS",
    status: "TERMINADO",
    description:
      "Punto de venta para kioscos, almacenes, verdulerías y distribuidoras: venta rápida con lector y balanza, stock, caja y arqueo, fiado y un asistente con IA al que le preguntás por tus ventas. Versión offline (sin internet) u online.",
    mockup: "graph",
    href: "#",
    url: "https://aipos.com.ar/",
  },
  {
    id: "custom-2",
    index: "05",
    title: "Proyecto Gimnasio",
    tag: "Sistema de Gestion",
    type: "SAAS",
    status: "PROXIMAMENTE",
    description:
      "Sistema de gestión de rutinas, planes y asistencia para gimnasios.",
    mockup: "code",
    href: "#",
  },
  {
    id: "custom-3",
    index: "06",
    title: "ReservaPlus",
    tag: "Turnos Online y Gestion",
    type: "SAAS",
    status: "TERMINADO",
    description:
      "Turnos online para barberías, estética, canchas y más: tus clientes reservan desde un link sin registrarse y vos llevás la agenda, la caja y tus ganancias en un solo lugar.",
    mockup: "terminal",
    href: "#",
    url: "https://reservaplus.com.ar/",
  },
];
