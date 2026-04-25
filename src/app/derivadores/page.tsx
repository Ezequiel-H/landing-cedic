import type { Metadata } from "next";
import { DerivadoresForm } from "./DerivadoresForm";

export const metadata: Metadata = {
  title: "Derivadores | CEDIC",
  description: "Informacion para profesionales que desean derivar pacientes.",
};

export default function DerivadoresPage() {
  return <DerivadoresForm />;
}
