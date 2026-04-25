import type { Metadata } from "next";
import { AlianzasCarousel } from "@/components/alianzas-carousel";

export const metadata: Metadata = {
  title: "Alianzas | CEDIC",
  description: "Conoce nuestras alianzas y proyectos colaborativos.",
};

const alianzaImageUrls = [
  "https://static.wixstatic.com/media/747c40_6649694feb36440db769e3ac5259d7ac~mv2.png/v1/fill/w_420,h_272,al_c,lg_1,q_85,enc_avif,quality_auto/lilly_edited.png",
  "https://static.wixstatic.com/media/747c40_4b39939508814fad89c442a8ddcefe26~mv2.jpeg/v1/crop/x_358,y_296,w_967,h_369/fill/w_586,h_224,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/labcorp.jpeg",
  "https://static.wixstatic.com/media/747c40_23a7991ebb894131abbe26874232e1da~mv2.png/v1/fill/w_456,h_294,al_c,lg_1,q_85,enc_avif,quality_auto/novo.png",
  "https://static.wixstatic.com/media/747c40_c2f2a74a76ee40c0bbe65accd2e77c6e~mv2.png/v1/fill/w_596,h_385,al_c,lg_1,q_85,enc_avif,quality_auto/pfizer.png",
  "https://static.wixstatic.com/media/747c40_48cbae831ade4ea186bbfc1afdee1ed7~mv2.png/v1/fill/w_505,h_326,al_c,lg_1,q_85,enc_avif,quality_auto/sanofi.png",
  "https://static.wixstatic.com/media/747c40_42c60b9b84f14fe5a321246bfb51a5f9~mv2.png/v1/fill/w_508,h_328,al_c,lg_1,q_85,enc_avif,quality_auto/boeringer%202.png",
  "https://static.wixstatic.com/media/747c40_795d808e722f4440a8d66e49b3da9a34~mv2.png/v1/fill/w_511,h_330,al_c,lg_1,q_85,enc_avif,quality_auto/bayer.png",
  "https://static.wixstatic.com/media/747c40_65675a88b8034240bf52f8d16d875c26~mv2.png/v1/fill/w_510,h_329,al_c,lg_1,q_85,enc_avif,quality_auto/aastrazeneca.png",
  "https://static.wixstatic.com/media/747c40_b2353c7fae834deabd35a5ced3a3adfa~mv2.png/v1/fill/w_596,h_385,al_c,lg_1,q_85,enc_avif,quality_auto/ppd.png",
  "https://static.wixstatic.com/media/747c40_6cc41471358c430eb0128b52a27a74b5~mv2.png/v1/crop/x_57,y_55,w_309,h_153/fill/w_433,h_214,al_c,lg_1,q_85,enc_avif,quality_auto/icon.png",
  "https://static.wixstatic.com/media/747c40_dc88cf6fd59b4395b57eafd109f6d024~mv2.png/v1/fill/w_492,h_318,al_c,lg_1,q_85,enc_avif,quality_auto/iqvia.png",
  "https://static.wixstatic.com/media/747c40_562310fe895044719e419a4b90fca6ce~mv2.png/v1/fill/w_524,h_338,al_c,lg_1,q_85,enc_avif,quality_auto/janses.png",
  "https://static.wixstatic.com/media/747c40_dc03f371d089483e9d02eb4be6278d0f~mv2.png/v1/crop/x_0,y_86,w_426,h_97/fill/w_594,h_136,al_c,lg_1,q_85,enc_avif,quality_auto/bristol.png",
  "https://static.wixstatic.com/media/747c40_e98b99ec6c684b799f8c64ed416b67b9~mv2.png/v1/fill/w_576,h_372,al_c,lg_1,q_85,enc_avif,quality_auto/kkowa.png",
  "https://static.wixstatic.com/media/747c40_27421ea248ef4bc39c1232c60e0d1a79~mv2.png/v1/fill/w_492,h_318,al_c,lg_1,q_85,enc_avif,quality_auto/cdocs.png",
  "https://static.wixstatic.com/media/747c40_2552ca8b59aa4359bd00fa9e51086aa8~mv2.png/v1/fill/w_564,h_364,al_c,lg_1,q_85,enc_avif,quality_auto/esperion.png",
  "https://static.wixstatic.com/media/747c40_3bfbc44f5b67427c98fe8e6ea1b24976~mv2.png/v1/fill/w_586,h_378,al_c,lg_1,q_85,enc_avif,quality_auto/parexel.png",
  "https://static.wixstatic.com/media/747c40_0c516d8880f14bda8cea071a17c486aa~mv2.jpeg/v1/crop/x_0,y_279,w_900,h_341/fill/w_464,h_176,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/amgen.jpeg",
  "https://static.wixstatic.com/media/747c40_4b39939508814fad89c442a8ddcefe26~mv2.jpeg/v1/crop/x_358,y_296,w_967,h_369/fill/w_586,h_224,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/labcorp.jpeg",
  "https://static.wixstatic.com/media/747c40_23a7991ebb894131abbe26874232e1da~mv2.png/v1/fill/w_456,h_294,al_c,lg_1,q_85,enc_avif,quality_auto/novo.png",
  "https://static.wixstatic.com/media/747c40_c2f2a74a76ee40c0bbe65accd2e77c6e~mv2.png/v1/fill/w_596,h_385,al_c,lg_1,q_85,enc_avif,quality_auto/pfizer.png",
];

const uniqueAlianzasImages = Array.from(new Set(alianzaImageUrls)).map((src) => ({
  src,
  alt: src,
}));

export default function AlianzasPage() {
  return (
    <div className="w-full pt-5">
      <div className="mx-auto w-full max-w-[980px]">
        <h1 className="text-center text-3xl leading-none tracking-[-0.02em] text-[#1f3f69] sm:text-4xl md:text-[52px]">
          Colaboramos con
        </h1>

        <AlianzasCarousel items={uniqueAlianzasImages} />
      </div>

      <section className="w-full bg-[#e6e6e6] px-6 py-[32px] md:px-0">
        <div className="mx-auto flex min-h-[200px] max-w-[980px] flex-col gap-6 md:flex-row md:gap-0 md:px-[92px]">
          <div className="w-full md:w-[44%]">
            <h2 className="text-2xl leading-[1.1] tracking-[-0.02em] text-[#1f3f69] sm:text-3xl md:text-[40px]">
              Nuevos Proyectos
            </h2>
          </div>
          <div className="w-full text-base leading-[1.62] text-[#8c8c8c] md:w-[56%] md:pr-10 md:text-[18px]">
            <p>
              Cada evaluación de factibilidad es analizada cuidadosamente por un equipo
              multidisciplinario, que incluye experiencia médica y de buenas prácticas en
              investigación clínica. Si desea enviar un Cuestionario de Factibilidad no dude en
              contactarse con:
            </p>
            <p className="mt-4">Dra. Elizabeth Gelersztein</p>
            <p>Directora médica</p>
            <p>
              <a href="mailto:elizabeth.g@cedic-argentina.com.ar" className="underline">
                elizabeth.g@cedic-argentina.com.ar
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
