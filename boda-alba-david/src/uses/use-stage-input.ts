import { useEffect, type RefObject } from "react";

import { createWheelGesture } from "./wheel-gesture";
import { VIEW_LOCK_MS } from "./views";

export const SWIPE_THRESHOLD_PX = 50;

type StageInputHandlers = {
  next: () => unknown;
  prev: () => unknown;
};

const SCROLLABLE_SELECTOR = "[data-scrollable]";
const IGNORED_SELECTOR = ".lil-gui";

function canScroll(element: HTMLElement, direction: 1 | -1): boolean {
  if (direction > 0) return element.scrollTop + element.clientHeight < element.scrollHeight - 1;
  return element.scrollTop > 0;
}

function scrollableAncestor(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>(SCROLLABLE_SELECTOR) : null;
}

function isIgnored(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest(IGNORED_SELECTOR) !== null;
}

function isTypingTarget(target: EventTarget | null, includeButtons: boolean): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const selector = includeButtons
    ? "input, textarea, select, button, a, iframe, [contenteditable='true']"
    : "input, textarea, select, [contenteditable='true']";
  return target.closest(selector) !== null;
}

/**
 * Wheel, touch y teclado sobre el escenario. Un panel con `data-scrollable` consume el gesto
 * mientras pueda desplazarse en esa dirección; en sus extremos el gesto cambia de vista.
 */
export function useStageInput(
  stageRef: RefObject<HTMLElement | null>,
  { next, prev }: StageInputHandlers,
): void {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const go = (direction: 1 | -1) => (direction > 0 ? next() : prev());
    const wheel = createWheelGesture(VIEW_LOCK_MS);

    const handleWheel = (event: WheelEvent) => {
      if (isIgnored(event.target)) return;
      const direction: 1 | -1 = event.deltaY > 0 ? 1 : -1;
      const scrollable = scrollableAncestor(event.target);
      if (scrollable && event.deltaY !== 0 && canScroll(scrollable, direction)) return;

      event.preventDefault();
      if (event.deltaY === 0) return;
      const result = wheel.handle(event.deltaY, event.timeStamp);
      if (result !== 0) go(result);
    };

    let touchStartY: number | null = null;
    let touchScrollable: HTMLElement | null = null;
    let canScrollUpAtStart = false;
    let canScrollDownAtStart = false;

    const handleTouchStart = (event: TouchEvent) => {
      if (isIgnored(event.target) || event.touches.length !== 1) {
        touchStartY = null;
        return;
      }
      touchStartY = event.touches[0].clientY;
      touchScrollable = scrollableAncestor(event.target);
      canScrollUpAtStart = touchScrollable ? canScroll(touchScrollable, -1) : false;
      canScrollDownAtStart = touchScrollable ? canScroll(touchScrollable, 1) : false;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (touchStartY === null) return;
      const deltaY = touchStartY - event.changedTouches[0].clientY;
      touchStartY = null;
      if (Math.abs(deltaY) < SWIPE_THRESHOLD_PX) return;

      const direction: 1 | -1 = deltaY > 0 ? 1 : -1;
      if (touchScrollable) {
        const couldScroll = direction > 0 ? canScrollDownAtStart : canScrollUpAtStart;
        if (couldScroll) return;
      }
      go(direction);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.cancelable && !scrollableAncestor(event.target)) event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      let direction: 1 | -1 | 0 = 0;
      switch (event.key) {
        case "ArrowDown":
        case "PageDown":
          direction = 1;
          break;
        case "ArrowUp":
        case "PageUp":
          direction = -1;
          break;
        case " ":
        case "Spacebar":
          if (isTypingTarget(event.target, true)) return;
          direction = event.shiftKey ? -1 : 1;
          break;
        default:
          return;
      }
      if (isTypingTarget(event.target, false)) return;
      event.preventDefault();
      go(direction);
    };

    stage.addEventListener("wheel", handleWheel, { passive: false });
    stage.addEventListener("touchstart", handleTouchStart, { passive: true });
    stage.addEventListener("touchmove", handleTouchMove, { passive: false });
    stage.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      stage.removeEventListener("wheel", handleWheel);
      stage.removeEventListener("touchstart", handleTouchStart);
      stage.removeEventListener("touchmove", handleTouchMove);
      stage.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [stageRef, next, prev]);
}
