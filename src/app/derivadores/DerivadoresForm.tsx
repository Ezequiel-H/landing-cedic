"use client";

import type { FormEvent } from "react";

export function DerivadoresForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const medicoDerivador = String(formData.get("medicoDerivador") ?? "");
    const paciente = String(formData.get("paciente") ?? "");
    const email = String(formData.get("email") ?? "");
    const tipoDerivacion = String(formData.get("tipoDerivacion") ?? "");
    const telefono = String(formData.get("telefono") ?? "");
    const detalles = String(formData.get("detalles") ?? "");

    const subject = `Nueva derivacion de ${medicoDerivador || "profesional"}`;
    const body = [
      "Se recibio una nueva solicitud de derivacion.",
      "",
      `Medico derivador: ${medicoDerivador}`,
      `Paciente: ${paciente}`,
      `Email de contacto: ${email}`,
      `Tipo de derivacion: ${tipoDerivacion}`,
      `Telefono de contacto: ${telefono || "-"}`,
      "",
      "Detalles de la derivacion:",
      detalles || "-",
    ].join("\n");

    const mailtoHref = `mailto:elizabeth.g@cedic-argentina.com.ar?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent("elizabeth.g@cedic-argentina.com.ar")}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const gmailWindow = window.open(gmailHref, "_blank", "noopener,noreferrer");
    if (!gmailWindow) {
      window.location.href = mailtoHref;
    }
  };

  return (
    <div className="w-full bg-[#efefef] pb-12">
      <div className="flex min-h-[72px] items-center justify-center bg-[#d7d7d7] px-4 py-3">
        <h1 className="text-center text-3xl font-normal leading-tight tracking-[-0.01em] text-[#213f69] sm:text-4xl md:text-[56px] md:leading-none">
          Derivadores
        </h1>
      </div>

      <section className="mx-auto max-w-[420px] px-4 pt-8 md:max-w-[460px] md:px-0">
        <h2 className="text-[18px] font-normal text-[#282828]">¿Cómo derivar un paciente?</h2>
        <p className="mt-3 text-[12px] leading-[1.55] text-[#7f7f7f]">
          Si usted es un profesional de la salud y desea derivar a un paciente para su evaluación
          asistencial o para eventual participación en estudio clínico complete el formulario.
        </p>

        <form className="mt-9 space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-3">
            <label className="block">
              <span className="text-[11px] text-[#4f4f4f]">Médico derivador *</span>
              <input
                type="text"
                name="medicoDerivador"
                placeholder="Nombre Completo"
                required
                className="mt-1 block w-full border-b border-[#9a9a9a] pb-[6px] text-[12px] text-[#595959] placeholder:text-[#6b6b6b] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-[11px] text-[#4f4f4f]">Paciente *</span>
              <input
                type="text"
                name="paciente"
                placeholder="Nombre Completo"
                required
                className="mt-1 block w-full border-b border-[#9a9a9a] pb-[6px] text-[12px] text-[#595959] placeholder:text-[#6b6b6b] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-3">
            <label className="block">
              <span className="text-[11px] text-[#4f4f4f]">Email de contacto *</span>
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="mt-1 block w-full border-b border-[#9a9a9a] pb-[6px] text-[12px] text-[#595959] placeholder:text-[#6b6b6b] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-[11px] text-[#4f4f4f]">Tipo de derivación *</span>
              <select
                name="tipoDerivacion"
                required
                className="mt-1 block w-full border-b border-[#9a9a9a] bg-transparent pb-[6px] text-[12px] text-[#6b6b6b] focus:outline-none"
              >
                <option value="">Seleccionar</option>
                <option value="Asistencial">Asistencial</option>
                <option value="Ensayo clinico">Ensayo clinico</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-[11px] text-[#4f4f4f]">Teléfono de contacto</span>
            <input
              type="tel"
              name="telefono"
              className="mt-1 block w-full border-b border-[#9a9a9a] pb-[6px] text-[12px] text-[#595959] focus:outline-none"
            />
          </label>

          <label className="block pt-2">
            <span className="text-[11px] text-[#4f4f4f]">Detalles de la derivación</span>
            <textarea
              rows={4}
              name="detalles"
              placeholder="Contanos un poco acerca del paciente"
              className="mt-1 block w-full resize-none border-b border-[#9a9a9a] bg-transparent pb-[6px] text-[12px] text-[#595959] placeholder:text-[#6b6b6b] focus:outline-none"
            />
          </label>

          <div className="pt-2 text-center">
            <button
              type="submit"
              className="inline-flex h-[36px] min-w-[92px] items-center justify-center bg-[#222222] px-7 text-[11px] text-white"
            >
              Enviar
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
