import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageHero } from "./page-hero";

describe("PageHero", () => {
  it("renders title, subtitle and default badge", () => {
    render(
      <PageHero title="Título de prueba" subtitle="Subtítulo visible" />,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Título de prueba",
    );
    expect(screen.getByText("Subtítulo visible")).toBeInTheDocument();
    expect(screen.getByText("Centro Medico")).toBeInTheDocument();
  });

  it("renders custom badge", () => {
    render(
      <PageHero
        title="X"
        subtitle="Y"
        badge="Badge personalizado"
      />,
    );

    expect(screen.getByText("Badge personalizado")).toBeInTheDocument();
  });
});
