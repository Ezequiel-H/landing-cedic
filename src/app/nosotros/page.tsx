import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros | CEDIC",
  description: "Conoce al equipo y el enfoque de trabajo de CEDIC.",
};

const aboutCards = [
  {
    title: "Protocolos y normas",
    body: "Aplicamos normas y procedimientos actualizados según los lineamientos nacionales e internacionales.",
  },
  {
    title: "Tecnología médica clínica",
    body: "Equipo de emergencias con equipo de cardiodesfibrilador, electrocardiógrafos, espirómetros y balanzas.",
  },
  {
    title: "Estudios complementarios y convenios",
    body: "Convenio con instituciones de excelencia para la realización de estudios complementarios e internaciones en clínicas de la zona. Área protegida para atención de urgencias y traslado de pacientes.",
  },
  {
    title: "Farmacia",
    body: "Con acceso restringido, cuenta con sensor de temperatura central, heladeras y freezer, equipado con grupo electrógeno de encendido automático como back up.",
  },
  {
    title: "Tratamiento de residuos",
    body: "Convenio para la disposición de residuos patogénicos.",
  },
];

export default function NosotrosPage() {
  return (
    <div className="w-full bg-[#d7d7d7]">
      <div className="bg-white py-3 md:py-4">
        <h1 className="text-center text-[40px] font-normal tracking-[-0.02em] text-[#1e3557] md:text-[42px]">
          Nosotros
        </h1>
      </div>

      <div className="mx-auto max-w-[920px] px-8 pb-16 pt-12 md:px-10">
        <div className="mx-auto max-w-[640px] space-y-7">
          <p className="text-[20px] leading-[1.45] text-[#6f6f6f]">
            Somos un equipo de profesionales con experiencia en la atención asistencial e
            investigación clínica. Realizamos nuestro trabajo con alta calidad científica y
            equipamiento de avanzada.
          </p>

          {aboutCards.map((section) => (
            <section key={section.title} className="space-y-1.5">
              <h2 className="text-[28px] leading-[1.1] font-normal tracking-[-0.02em] text-[#1e3557]">
                {section.title}
              </h2>
              <p className="text-[20px] leading-[1.45] text-[#757575]">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
