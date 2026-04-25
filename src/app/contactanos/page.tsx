import type { Metadata } from "next";
import { contactInfo } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contactanos | CEDIC",
  description: "Horarios y canales de contacto de CEDIC.",
};

export default function ContactanosPage() {
  return (
    <section className="w-full bg-[#d8d8d8] px-4 pb-16 pt-10 md:px-0 md:pb-20 md:pt-12">
      <div className="mx-auto max-w-[980px]">
        <div className="mx-auto flex max-w-[420px] flex-col items-center text-center">
          <span aria-hidden className="inline-flex text-[#2d3f61]">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="21" cy="21" r="14.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M21 13V21L25.8 24.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M29.8 10.5L31.8 8.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
          <h1 className="mt-2 text-3xl leading-[1.08] text-[#2d3f61] sm:text-4xl md:text-[42px]">
            {contactInfo.scheduleTitle}
          </h1>
          <p className="mt-4 text-2xl leading-tight text-[#3c3c3c] sm:text-3xl md:text-[39px]">
            Lunes a Viernes
          </p>
          <p className="mt-1 text-2xl leading-tight text-[#3c3c3c] sm:text-3xl md:text-[39px]">
            8:00 a 16:00hs
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[980px] gap-8 md:grid-cols-2 md:items-start md:gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-4xl leading-[1.02] text-[#2d3f61] sm:text-5xl md:text-[49px]">
              {contactInfo.title}
            </h2>
            <div className="mt-3 space-y-1 text-[17px] leading-[1.4] text-[#828282]">
              <p>Av Santa Fe 1480 1°, C1060 ABN, Buenos Aires</p>
              <p>{contactInfo.email}</p>
              <p>Teléfono: {contactInfo.phone}</p>
              <p>WhatsApp: {contactInfo.whatsapp}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <iframe
              title="Mapa CEDIC"
              src="https://www.google.com/maps?q=Av.+Santa+Fe+1480,+Buenos+Aires&output=embed"
              width={640}
              height={480}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[300px] w-full border-0 sm:h-[360px] md:h-[400px] lg:h-[440px]"
            />
            <a
              href={contactInfo.googleMapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-[#2d3f61] bg-[#2d3f61] px-4 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#243552] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d3f61]"
            >
              <svg
                aria-hidden
                className="size-5 shrink-0 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106-4.212 2.106a2 2 0 0 1-1.788 0L3 18.277V5.723a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106Z" />
                <path d="M15 5.764v15" />
                <path d="M9 3.236v15" />
              </svg>
              <span className="text-white">Cómo llego</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
