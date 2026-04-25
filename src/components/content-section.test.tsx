import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContentSection } from "./content-section";

describe("ContentSection", () => {
  it("renders title and children", () => {
    render(
      <ContentSection title="Sección">
        <p>Contenido hijo</p>
      </ContentSection>,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Sección" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Contenido hijo")).toBeInTheDocument();
  });
});
