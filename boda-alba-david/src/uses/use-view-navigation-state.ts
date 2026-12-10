import { useCallback, useEffect, useRef, useState } from "react";

import {
  hashFromViewIndex,
  VIEW_LOCK_MS,
  viewIndexFromHash,
  viewIndexFromId,
  VIEWS,
  type ViewId,
} from "./views";

export type ViewDirection = 1 | -1;

type NavigationState = {
  index: number;
  previousIndex: number;
  direction: ViewDirection;
};

export type ViewNavigation = {
  activeIndex: number;
  activeView: (typeof VIEWS)[number];
  previousIndex: number;
  direction: ViewDirection;
  isAnimating: boolean;
  next: () => boolean;
  prev: () => boolean;
  goTo: (target: number | ViewId) => boolean;
};

/** `maxIndex` limita hasta qué vista se puede llegar (0 = solo Inicio, mientras la web está bloqueada). */
export function useViewNavigationState(
  lockMs: number = VIEW_LOCK_MS,
  maxIndex: number = VIEWS.length - 1,
): ViewNavigation {
  const maxIndexRef = useRef(maxIndex);
  maxIndexRef.current = maxIndex;
  const [state, setState] = useState<NavigationState>(() => ({
    index: Math.min(viewIndexFromHash(window.location.hash), maxIndex),
    previousIndex: -1,
    direction: 1,
  }));
  const [isAnimating, setIsAnimating] = useState(false);
  const indexRef = useRef(state.index);
  const lockedUntilRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const move = useCallback(
    (target: number, respectLock: boolean): boolean => {
      const clamped = Math.min(Math.max(target, 0), Math.min(VIEWS.length - 1, maxIndexRef.current));
      const current = indexRef.current;
      if (clamped === current) return false;
      if (respectLock && performance.now() < lockedUntilRef.current) return false;

      indexRef.current = clamped;
      setState({ index: clamped, previousIndex: current, direction: clamped > current ? 1 : -1 });
      lockedUntilRef.current = performance.now() + lockMs;
      setIsAnimating(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, lockMs);
      return true;
    },
    [lockMs],
  );

  const next = useCallback(() => move(indexRef.current + 1, true), [move]);
  const prev = useCallback(() => move(indexRef.current - 1, true), [move]);
  const goTo = useCallback(
    (target: number | ViewId) => move(typeof target === "number" ? target : viewIndexFromId(target), false),
    [move],
  );

  useEffect(() => {
    const hash = hashFromViewIndex(state.index);
    if (window.location.hash !== hash) {
      const { pathname, search } = window.location;
      window.history.replaceState(null, "", `${pathname}${search}${hash}`);
    }
  }, [state.index]);

  useEffect(() => {
    const handleHashChange = () => {
      move(viewIndexFromHash(window.location.hash), false);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [move]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return {
    activeIndex: state.index,
    activeView: VIEWS[state.index],
    previousIndex: state.previousIndex,
    direction: state.direction,
    isAnimating,
    next,
    prev,
    goTo,
  };
}
