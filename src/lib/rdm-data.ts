// RDM Digital - Seed data and constants for Real del Monte

export const REAL_DEL_MONTE_COORDS = { lat: 20.138, lng: -98.671 };

export const CATEGORY_COLORS: Record<string, string> = {
  historia: "hsl(24 72% 50%)",
  cultura: "hsl(260 60% 55%)",
  gastronomia: "hsl(145 60% 45%)",
  aventura: "hsl(350 70% 50%)",
  hospedaje: "hsl(210 60% 50%)",
  general: "hsl(0 0% 60%)",
};

export const CATEGORY_ICONS: Record<string, string> = {
  historia: "⛏️",
  cultura: "🎨",
  gastronomia: "🥟",
  aventura: "🏔️",
  hospedaje: "🏨",
};

export const REAL_DEL_MONTE_SITES = [
  { id: "1", name: "Mina de Acosta", category: "historia", lat: 20.1385, lng: -98.6718, rating: 4.8, description: "Mina histórica del siglo XVIII" },
  { id: "2", name: "Museo de Medicina Laboral", category: "cultura", lat: 20.1392, lng: -98.6705, rating: 4.5, description: "Historia médica de los mineros" },
  { id: "3", name: "Pastes El Portal", category: "gastronomia", lat: 20.1400, lng: -98.6695, rating: 4.7, description: "Pastes auténticos cornish" },
  { id: "4", name: "Panteón Inglés", category: "historia", lat: 20.1345, lng: -98.6680, rating: 4.6, description: "Cementerio histórico británico" },
  { id: "5", name: "Mirador de la Cruz", category: "aventura", lat: 20.1420, lng: -98.6730, rating: 4.9, description: "Vista panorámica espectacular" },
  { id: "6", name: "Café La Bruma", category: "gastronomia", lat: 20.1395, lng: -98.6700, rating: 4.6, description: "Café artesanal de altura" },
  { id: "7", name: "Hotel Mina Real", category: "hospedaje", lat: 20.1388, lng: -98.6712, rating: 4.5, description: "Hotel boutique colonial" },
  { id: "8", name: "Peña del Cuervo", category: "aventura", lat: 20.1450, lng: -98.6750, rating: 4.7, description: "Escalada y senderismo" },
  { id: "9", name: "Platería del Monte", category: "cultura", lat: 20.1398, lng: -98.6692, rating: 4.4, description: "Taller artesanal de plata" },
  { id: "10", name: "Centro Cultural", category: "cultura", lat: 20.1390, lng: -98.6698, rating: 4.3, description: "Exposiciones y talleres" },
  { id: "11", name: "Tirolesa del Cerro", category: "aventura", lat: 20.1410, lng: -98.6745, rating: 4.8, description: "200m sobre el bosque" },
  { id: "12", name: "Pastes Kikos", category: "gastronomia", lat: 20.1402, lng: -98.6688, rating: 4.5, description: "Pastes gourmet y tradicionales" },
  { id: "13", name: "Templo de la Asunción", category: "historia", lat: 20.1393, lng: -98.6703, rating: 4.6, description: "Iglesia virreinal del s. XVI" },
  { id: "14", name: "Bosque de Oyamel", category: "aventura", lat: 20.1460, lng: -98.6760, rating: 4.7, description: "Senderos ecológicos" },
  { id: "15", name: "Artesanías Don Lorenzo", category: "cultura", lat: 20.1396, lng: -98.6697, rating: 4.3, description: "Artesanías y micheladas" },
];

export const RDM_ROUTES = [
  {
    id: "ruta-pastes",
    name: "Ruta del Paste Auténtico",
    description: "Recorre los mejores puestos de pastes, desde el clásico de papa con carne hasta los gourmet de mole.",
    category: "gastronomia",
    duration: 120,
    difficulty: "facil",
    stops: ["3", "12"],
  },
  {
    id: "ruta-minera",
    name: "Camino de la Mina y la Niebla",
    description: "Explora las minas históricas y el legado británico que transformó este pueblo.",
    category: "historia",
    duration: 180,
    difficulty: "moderado",
    stops: ["1", "4", "13"],
  },
  {
    id: "ruta-miradores",
    name: "Circuito de Miradores",
    description: "Senderismo por los puntos panorámicos más espectaculares de la sierra.",
    category: "aventura",
    duration: 240,
    difficulty: "moderado",
    stops: ["5", "8", "14"],
  },
  {
    id: "ruta-cultural",
    name: "Arte y Plata en la Sierra",
    description: "Talleres de plata, galerías y centros culturales del pueblo mágico.",
    category: "cultura",
    duration: 150,
    difficulty: "facil",
    stops: ["9", "10", "15"],
  },
];

export const RDM_BUSINESSES = [
  { id: "b1", name: "Pastes El Portal", type: "Restaurante", rating: 4.7, status: "Abierto", revenue: "+12%" },
  { id: "b2", name: "Hotel Mina Real", type: "Hospedaje", rating: 4.5, status: "Abierto", revenue: "+8%" },
  { id: "b3", name: "Artesanías del Monte", type: "Tienda", rating: 4.3, status: "Abierto", revenue: "+15%" },
  { id: "b4", name: "Café La Bruma", type: "Café", rating: 4.6, status: "Abierto", revenue: "+22%" },
  { id: "b5", name: "Tours Mineros RDM", type: "Turismo", rating: 4.8, status: "Abierto", revenue: "+18%" },
  { id: "b6", name: "Pulquería El Chato", type: "Bar", rating: 4.2, status: "Cerrado", revenue: "+5%" },
  { id: "b7", name: "Platería del Monte", type: "Joyería", rating: 4.4, status: "Abierto", revenue: "+10%" },
  { id: "b8", name: "Pastes Kikos", type: "Restaurante", rating: 4.5, status: "Abierto", revenue: "+9%" },
];
