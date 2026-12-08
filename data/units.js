// Study topics ("units") and the vocabulary categories each one groups.
//
// units[].name        Full topic name, shown as a tooltip.
// units[].label       Short name for the topic tabs.
// units[].menuLabel   Optional shorter name for the phone menu (falls back to label).
// categories[].color  Color of the category in chips, progress trays and the glossary.
window.GEO = window.GEO || {};

GEO.categories = {
  m: { label: "Minerales", color: "#e0913a" },
  r: { label: "Rocas", color: "#3aa6a0" },
  s: { label: "Estructuras", color: "#d4604c" },
  gp: { label: "Geofísica", color: "#9a86e0" },
  gc: { label: "Geoquímica", color: "#e0913a" },
  mp: { label: "Cartografía", color: "#3aa6a0" },
  rs: { label: "Sensores remotos", color: "#5b9be0" },
  sp: { label: "Muestreo", color: "#d4604c" },
  db: { label: "Perforación y voladura", color: "#d4604c" },
  op: { label: "Carga y acarreo", color: "#f1ad65" },
  ug: { label: "Subterránea", color: "#9a86e0" },
  sf: { label: "Seguridad", color: "#5b9be0" },
  cm: { label: "Chancado y molienda", color: "#e0913a" },
  fl: { label: "Flotación", color: "#9a86e0" },
  hy: { label: "Hidrometalurgia", color: "#d4604c" },
  met: { label: "Control de planta", color: "#65c3c3" }
};

GEO.units = [
  {
    id: 1,
    name: "Minerales, rocas y estructuras geológicas",
    label: "Geología",
    categories: ["m", "r", "s"]
  },
  {
    id: 2,
    name: "Exploración mineral",
    label: "Exploración mineral",
    categories: ["gp", "gc", "mp", "rs", "sp"]
  },
  { id: 3, name: "Operación minera", label: "Operación minera", categories: ["db", "op", "ug", "sf"] },
  {
    id: 4,
    name: "Procesamiento y metalurgia",
    label: "Procesamiento y metalurgia",
    menuLabel: "Metalurgia",
    categories: ["cm", "fl", "hy", "met"]
  }
];
