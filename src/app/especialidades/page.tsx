import type { Metadata } from "next";
import Image from "next/image";
import { especialidades } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Especialidades | CEDIC",
  description: "Especialidades medicas disponibles en CEDIC.",
};

export default function EspecialidadesPage() {
  return (
    <div className="min-h-screen w-full bg-[#d8d8d8] pb-14">
      <section className="relative h-[220px] w-full">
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
          <h1 className="text-[49px] font-normal tracking-[0.02em] text-white">
            ESPECIALIDADES
          </h1>
        </div>
      </section>

      <div className="px-9 pt-5">
        <section className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {especialidades.map((specialty) => (
            <article
              key={specialty}
              className="flex h-[80px] items-center justify-center bg-[#e3e3e3]"
            >
              <p className="text-center text-[38px] font-normal tracking-[-0.01em] text-[#1f3557]">
                {specialty}
              </p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
