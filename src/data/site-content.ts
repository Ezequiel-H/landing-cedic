export type NavItem = {
  href: string;
  label: string;
};

export type SimpleSection = {
  title: string;
  body: string;
};

export type BulletSection = {
  title: string;
  items: string[];
};

export type InstitucionalContent = {
  mission: string[];
  vision: string;
  values: {
    title: string;
    body: string;
  }[];
};

export const navItems: NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/institucional", label: "Institucional" },
  { href: "/especialidades", label: "Especialidades" },
  { href: "/alianzas", label: "Alianzas" },
  { href: "/derivadores", label: "Derivadores" },
  { href: "/contactanos", label: "Contactanos" },
];

export const homeHighlights = [
  "Medical Team",
  "Centro Medico",
  "Salud",
  "Estudios Clinicos",
];

export const homeServices: BulletSection = {
  title: "Inicio: Our Services",
  items: [
    "Chart & Stethoscope",
    "Home Nurse Examining Patient",
    "Pharmacist",
    "Centro Medico",
    "Centro Médico",
    "Doctor",
    "Diabetes",
    "Salud",
    "Nutricion",
    "Estudios Clinicos",
  ],
};

export const aboutSections: SimpleSection[] = [
  {
    title: "Quienes somos",
    body: "CEDIC es un centro medico orientado a la atencion integral de personas, combinando practica asistencial, prevencion e investigacion clinica.",
  },
  {
    title: "Nuestro enfoque",
    body: "Trabajamos con equipos interdisciplinarios para brindar una experiencia cercana, profesional y basada en evidencia.",
  },
];

export const institucionalContent: InstitucionalContent = {
  mission: [
    "Colaborar con nuestro aporte al avance en investigación clínica y para el desarrollo de nuevos tratamientos.",
    "Mejorar la calidad de vida de las personas.",
    "Acompañar a los pacientes y familias en forma cercana, humana y profesional.",
  ],
  vision:
    "Ser un centro de referencia en eficacia operativa, alto reclutamiento en los estudios y los más elevados estándares de calidad.",
  values: [
    {
      title: "Confiabilidad",
      body: "Proveemos datos confiables a la Industria Farmacéutica a través de un trabajo operativo cuidadoso y de excelencia en el proceso y en la documentación.",
    },
    {
      title: "Trabajo en equipo",
      body: "Logramos gran eficiencia y armonía, respetando el trabajo y valorando los aportes de cada miembro de nuestro equipo.",
    },
  ],
};

export const especialidades = [
  "Diabetes",
  "Obesidad",
  "Dislipemia",
  "Cardiología",
  "Neumonología",
  "Dermatología",
];

export const alianzas = {
  heading: "Colaboramos con",
  highlight: "Nuevos Proyectos",
  contactName: "Dra. Elizabeth Gelersztein",
  contactRole: "Directora médica",
  contactEmail: "elizabeth.g@cedic-argentina.com.ar",
};

export const derivadores = {
  title: "¿Cómo derivar un paciente?",
  description:
    "Si usted es un profesional de la salud y desea derivar a un paciente para su evaluación asistencial o para eventual participación en estudio clínico complete el formulario.",
  fields: [
    "Médico derivador",
    "Email de contacto",
    "Paciente",
    "Tipo de derivación",
    "Teléfono de contacto",
    "Detalles de la derivación",
  ],
};

export const contactInfo = {
  title: "Contactanos",
  scheduleTitle: "Nuestros Horarios",
  schedule: "Lunes a Viernes, 8:00 a 16:00 hs",
  phone: "(+54) 11 6079-3282",
  whatsapp: "(+54) 9 11 2170-7326",
  email: "info@cedic-argentina.com.ar",
  address: "Av. Santa Fe 1480 1°, C1060 ABN, Buenos Aires",
  googleMapsPlaceUrl:
    "https://www.google.com/maps/place/CEDIC/@-34.5958897,-58.3907205,17z/data=!3m1!4b1!4m6!3m5!1s0x95bccbfaee0b4c83:0x53d94a8b16e18be8!8m2!3d-34.5958941!4d-58.3881456!16s%2Fg%2F11q42b3wxy",
};
