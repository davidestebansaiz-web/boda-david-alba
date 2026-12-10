import { useEffect, type RefObject } from "react";

import {
  createStageNudge,
  NUDGE_RELEASE_MS,
  rubberBand,
  TOUCH_NUDGE_MAX_PX,
  WHEEL_NUDGE_MAX_PX,
} from "./stage-nudge";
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
    const nudge = createStageNudge(stage);

    // Respuesta visual al scroll: las vistas ceden unos píxeles y vuelven si el gesto no se completa.
    let wheelNudgeAcc = 0;
    let wheelNudgeLast = Number.NEGATIVE_INFINITY;
    let wheelNudgeLockedUntil = 0;
    let releaseTimer: ReturnType<typeof setTimeout> | undefined;

    const scheduleRelease = () => {
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        wheelNudgeAcc = 0;
        nudge.release();
      }, NUDGE_RELEASE_MS);
    };

    const handleWheel = (event: WheelEvent) => {
      if (isIgnored(event.target)) return;
      const direction: 1 | -1 = event.deltaY > 0 ? 1 : -1;
      const scrollable = scrollableAncestor(event.target);
      if (scrollable && event.deltaY !== 0 && canScroll(scrollable, direction)) return;

      event.preventDefault();
      if (event.deltaY === 0) return;
      const result = wheel.handle(event.deltaY, event.timeStamp);
      if (result !== 0) {
        clearTimeout(releaseTimer);
        wheelNudgeAcc = 0;
        wheelNudgeLockedUntil = event.timeStamp + VIEW_LOCK_MS;
        nudge.release();
        go(result);
        return;
      }
      // Durante la animación y la inercia posterior no se empuja nada.
      if (event.timeStamp < wheelNudgeLockedUntil) {
        wheelNudgeLockedUntil = Math.max(wheelNudgeLockedUntil, event.timeStamp + 150);
        return;
      }
      if (event.timeStamp - wheelNudgeLast > 200) wheelNudgeAcc = 0;
      wheelNudgeLast = event.timeStamp;
      wheelNudgeAcc += event.deltaY;
      nudge.set(-rubberBand(wheelNudgeAcc, WHEEL_NUDGE_MAX_PX, 60));
      scheduleRelease();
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
      nudge.release();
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
      if (touchStartY === null || event.touches.length !== 1) return;
      const deltaY = touchStartY - event.touches[0].clientY;
      if (touchScrollable && (deltaY > 0 ? canScrollDownAtStart : canScrollUpAtStart)) return;
      nudge.set(-rubberBand(deltaY, TOUCH_NUDGE_MAX_PX, 90));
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
    stage.addEventListener("touchcancel", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      stage.removeEventListener("wheel", handleWheel);
      stage.removeEventListener("touchstart", handleTouchStart);
      stage.removeEventListener("touchmove", handleTouchMove);
      stage.removeEventListener("touchend", handleTouchEnd);
      stage.removeEventListener("touchcancel", handleTouchEnd);
      clearTimeout(releaseTimer);
      nudge.release();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [stageRef, next, prev]);
}
