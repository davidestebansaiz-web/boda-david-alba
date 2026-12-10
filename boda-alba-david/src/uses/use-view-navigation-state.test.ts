import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useViewNavigationState } from "./use-view-navigation-state";
import { VIEWS, viewIndexFromHash } from "./views";
import { createWheelGesture } from "./wheel-gesture";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance"] });
  window.history.replaceState(null, "", "/");
});

afterEach(() => {
  vi.useRealTimers();
});

describe("views", () => {
  it("define el orden de vistas y resuelve hashes", () => {
    expect(VIEWS.map((view) => view.id)).toEqual([
      "inicio",
      "mensajes",
      "horarios",
      "como-llegar",
      "asistencia",
      "banda-sonora",
    ]);
    expect(viewIndexFromHash("#horarios")).toBe(2);
    expect(viewIndexFromHash("#nada")).toBe(0);
    expect(viewIndexFromHash("")).toBe(0);
  });
});

describe("useViewNavigationState", () => {
  it("avanza y retrocede de una vista en una", () => {
    const { result } = renderHook(() => useViewNavigationState(700));
    expect(result.current.activeIndex).toBe(0);

    act(() => void result.current.next());
    expect(result.current.activeIndex).toBe(1);
    expect(result.current.direction).toBe(1);

    act(() => void vi.advanceTimersByTime(700));
    act(() => void result.current.prev());
    expect(result.current.activeIndex).toBe(0);
    expect(result.current.direction).toBe(-1);
  });

  it("ignora next/prev mientras dura el bloqueo", () => {
    const { result } = renderHook(() => useViewNavigationState(700));
    act(() => void result.current.next());
    expect(result.current.isAnimating).toBe(true);

    act(() => void result.current.next());
    expect(result.current.activeIndex).toBe(1);

    act(() => void vi.advanceTimersByTime(700));
    expect(result.current.isAnimating).toBe(false);
    act(() => void result.current.next());
    expect(result.current.activeIndex).toBe(2);
  });

  it("no sobrepasa los límites", () => {
    const { result } = renderHook(() => useViewNavigationState(10));
    expect(result.current.prev()).toBe(false);
    expect(result.current.activeIndex).toBe(0);

    act(() => void result.current.goTo(VIEWS.length - 1));
    act(() => void vi.advanceTimersByTime(10));
    expect(result.current.next()).toBe(false);
    expect(result.current.activeIndex).toBe(VIEWS.length - 1);
  });

  it("goTo salta directamente, incluso durante una animación", () => {
    const { result } = renderHook(() => useViewNavigationState(700));
    act(() => void result.current.next());
    act(() => void result.current.goTo("banda-sonora"));
    expect(result.current.activeIndex).toBe(5);
    expect(result.current.previousIndex).toBe(1);
  });

  it("sincroniza el hash con la vista activa", () => {
    const { result } = renderHook(() => useViewNavigationState(10));
    act(() => void result.current.goTo("horarios"));
    expect(window.location.hash).toBe("#horarios");

    act(() => void result.current.goTo("inicio"));
    expect(window.location.hash).toBe("");
  });

  it("arranca en la vista indicada por el hash y reacciona a hashchange", () => {
    window.history.replaceState(null, "", "/#asistencia");
    const { result } = renderHook(() => useViewNavigationState(10));
    expect(result.current.activeIndex).toBe(4);

    act(() => {
      window.history.replaceState(null, "", "/#mensajes");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(result.current.activeIndex).toBe(1);
  });
});

describe("createWheelGesture", () => {
  it("dispara al superar el umbral y bloquea durante la animación", () => {
    const wheel = createWheelGesture(700);
    expect(wheel.handle(20, 0)).toBe(0);
    expect(wheel.handle(60, 20)).toBe(1);
    expect(wheel.handle(100, 100)).toBe(0);
    expect(wheel.handle(100, 600)).toBe(0);
  });

  it("ignora la inercia y acepta un gesto nuevo tras una pausa", () => {
    const wheel = createWheelGesture(700);
    expect(wheel.handle(120, 0)).toBe(1);
    // inercia decreciente después del bloqueo
    let t = 100;
    let delta = 90;
    for (; t < 1000; t += 16) {
      expect(wheel.handle(delta, t)).toBe(0);
      delta = Math.max(1, delta * 0.97);
    }
    expect(wheel.handle(100, t + 400)).toBe(1);
  });

  it("distingue la dirección", () => {
    const wheel = createWheelGesture(100);
    expect(wheel.handle(-100, 0)).toBe(-1);
  });
});
