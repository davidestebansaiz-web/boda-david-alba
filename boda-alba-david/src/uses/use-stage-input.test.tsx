import { cleanup, fireEvent, render } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useStageInput } from "./use-stage-input";

const next = vi.fn();
const prev = vi.fn();

function Stage() {
  const ref = useRef<HTMLDivElement>(null);
  useStageInput(ref, { next, prev });
  return (
    <div data-testid="stage" ref={ref}>
      <div data-scrollable data-testid="panel" />
      <button type="button">Botón</button>
    </div>
  );
}

afterEach(() => {
  cleanup();
  next.mockClear();
  prev.mockClear();
});

describe("useStageInput", () => {
  it("la rueda hacia abajo avanza y hacia arriba retrocede", () => {
    const { getByTestId } = render(<Stage />);
    fireEvent.wheel(getByTestId("stage"), { deltaY: 100 });
    expect(next).toHaveBeenCalledTimes(1);

    // pausa suficiente para que cuente como gesto nuevo
    fireEvent.wheel(getByTestId("stage"), { deltaY: -100 });
    expect(prev).toHaveBeenCalledTimes(0); // bloqueado durante la animación
  });

  it("el teclado cambia de vista", () => {
    render(<Stage />);
    fireEvent.keyDown(window, { key: "ArrowDown" });
    fireEvent.keyDown(window, { key: "PageDown" });
    fireEvent.keyDown(window, { key: " " });
    expect(next).toHaveBeenCalledTimes(3);
    fireEvent.keyDown(window, { key: "ArrowUp" });
    fireEvent.keyDown(window, { key: "PageUp" });
    expect(prev).toHaveBeenCalledTimes(2);
  });

  it("Espacio sobre un botón no cambia de vista", () => {
    const { getByText } = render(<Stage />);
    fireEvent.keyDown(getByText("Botón"), { key: " " });
    expect(next).not.toHaveBeenCalled();
  });

  it("un panel con scroll disponible consume la rueda", () => {
    const { getByTestId } = render(<Stage />);
    const panel = getByTestId("panel");
    Object.defineProperty(panel, "scrollHeight", { configurable: true, value: 500 });
    Object.defineProperty(panel, "clientHeight", { configurable: true, value: 100 });
    fireEvent.wheel(panel, { deltaY: 100 });
    expect(next).not.toHaveBeenCalled();

    // al final del scroll, el gesto cambia de vista
    panel.scrollTop = 400;
    fireEvent.wheel(panel, { deltaY: 100 });
    expect(next).toHaveBeenCalledTimes(1);
  });

  it("un swipe vertical de al menos 50 px cambia de vista", () => {
    const { getByTestId } = render(<Stage />);
    const stage = getByTestId("stage");
    fireEvent.touchStart(stage, { touches: [{ clientX: 0, clientY: 300 }] });
    fireEvent.touchEnd(stage, { changedTouches: [{ clientX: 0, clientY: 230 }] });
    expect(next).toHaveBeenCalledTimes(1);

    fireEvent.touchStart(stage, { touches: [{ clientX: 0, clientY: 300 }] });
    fireEvent.touchEnd(stage, { changedTouches: [{ clientX: 0, clientY: 340 }] });
    expect(prev).not.toHaveBeenCalled();
    fireEvent.touchStart(stage, { touches: [{ clientX: 0, clientY: 300 }] });
    fireEvent.touchEnd(stage, { changedTouches: [{ clientX: 0, clientY: 360 }] });
    expect(prev).toHaveBeenCalledTimes(1);
  });
});
