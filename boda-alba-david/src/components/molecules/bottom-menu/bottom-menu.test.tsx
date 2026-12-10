import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BottomMenu } from ".";

afterEach(cleanup);

describe("BottomMenu", () => {
  it("muestra las cinco entradas como botones", () => {
    render(<BottomMenu activeIndex={0} onSelect={vi.fn()} />);
    const labels = screen.getAllByRole("button").map((button) => button.textContent);
    expect(labels).toEqual(["Mensajes", "Horarios", "Cómo llegar", "Asistencia", "Banda sonora"]);
  });

  it("no marca ninguna entrada en Inicio", () => {
    render(<BottomMenu activeIndex={0} onSelect={vi.fn()} />);
    screen.getAllByRole("button").forEach((button) => {
      expect(button).not.toHaveAttribute("aria-current");
    });
  });

  it("marca con aria-current la vista activa y salta al hacer clic", () => {
    const onSelect = vi.fn();
    render(<BottomMenu activeIndex={2} onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: "Horarios" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Mensajes" })).not.toHaveAttribute("aria-current");

    fireEvent.click(screen.getByRole("button", { name: "Banda sonora" }));
    expect(onSelect).toHaveBeenCalledWith("banda-sonora");
  });
});
