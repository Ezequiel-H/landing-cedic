import type { Metadata } from "next";
import { institucionalContent } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Institucional | CEDIC",
  description: "Mision, vision y valores institucionales de CEDIC.",
};

export default function InstitucionalPage() {
  return (
    <div className="w-full pt-3 md:pt-5">
      <h1 className="text-center text-[40px] font-normal tracking-tight text-[#243650] md:text-[42px]">
        Institucional
      </h1>

      <section className="mt-8 w-full bg-[#d7d7da]">
        <div className="mx-auto max-w-[980px] px-6 py-14 md:px-10 md:py-16">
          <div className="grid gap-10 md:grid-cols-3 md:gap-10">
            <section className="space-y-4">
              <h2 className="text-[28px] leading-none font-normal tracking-tight text-[#243650]">
                Nuestra misión
              </h2>
              <p className="text-[20px] leading-[1.45] text-[#4f5560]">
                {institucionalContent.mission.join(" ")}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-[28px] leading-none font-normal tracking-tight text-[#243650]">
                Nuestra vision
              </h2>
              <p className="text-[20px] leading-[1.45] text-[#4f5560]">
                {institucionalContent.vision}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-[28px] leading-none font-normal tracking-tight text-[#243650]">
                Valores
              </h2>
              <div className="space-y-3 text-[20px] leading-[1.45] text-[#4f5560]">
                {institucionalContent.values.map((value) => (
                  <p key={value.title}>
                    <span className="italic">{value.title}</span>
                    <br />
                    {value.body}
                  </p>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
