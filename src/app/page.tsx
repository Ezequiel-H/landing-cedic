import type { Metadata } from "next";
import Image from "next/image";

const serviceTiles = [
  { label: "Chart & Stethoscope", src: "/wix-service-chart-stethoscope.jpg" },
  { label: "Home Nurse Examining Patient", src: "/wix-service-home-nurse.jpg" },
  { label: "Pharmacist", src: "/wix-service-pharmacist.jpg" },
];

export const metadata: Metadata = {
  title: "Inicio | CEDIC",
  description:
    "Bienvenidos a CEDIC Centro de Investigacion Clinica. Conoce nuestros servicios y especialidades.",
};

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[980px] space-y-0">
      <section className="relative">
        <Image
          src="/wix-hero-medical-team.jpeg"
          alt="Medical Team"
          width={980}
          height={480}
          className="h-[260px] w-full object-cover md:h-[480px]"
          priority
        />
        <div className="absolute inset-0 bg-slate-900/30" />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <h1 className="max-w-[740px] text-center text-3xl font-medium leading-tight text-white sm:text-4xl md:text-[54px]">
            Bienvenidos a CEDIC Centro de Investigación Clínica
          </h1>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-0 md:grid-cols-3">
        {serviceTiles.map((service) => (
          <article key={service.label}>
            <Image
              src={service.src}
              alt={service.label}
              width={327}
              height={380}
              className="h-[250px] w-full object-cover md:h-[380px]"
            />
          </article>
        ))}
      </section>
    </div>
  );
}
