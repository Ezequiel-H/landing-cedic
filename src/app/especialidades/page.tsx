import type { Metadata } from "next";
import Image from "next/image";
import { especialidades } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Especialidades | CEDIC",
  description: "Especialidades médicas disponibles en CEDIC.",
};

export default function EspecialidadesPage() {
  return (
    <div className="min-h-screen w-full bg-[#d8d8d8] pb-14">
      <section className="relative h-[180px] w-full sm:h-[200px] md:h-[220px]">
        <Image
          src="/especialidades-hero.jpg"
          alt="Sala de espera CEDIC"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/28" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="px-4 text-center text-3xl font-normal tracking-[0.02em] text-white sm:text-4xl md:text-[49px]">
            ESPECIALIDADES
          </h1>
        </div>
      </section>

      <div className="px-4 pt-5 sm:px-6 md:px-9">
        <section className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {especialidades.map((specialty) => (
            <article
              key={specialty}
              className="flex min-h-[80px] items-center justify-center bg-[#e3e3e3] px-2 py-3 md:h-[80px] md:py-0"
            >
              <p className="text-center text-2xl font-normal leading-tight tracking-[-0.01em] text-[#1f3557] sm:text-3xl md:text-[38px]">
                {specialty}
              </p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
