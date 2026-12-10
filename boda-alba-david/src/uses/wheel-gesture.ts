export const WHEEL_THRESHOLD = 70;
export const WHEEL_ACCUMULATION_RESET_MS = 200;
export const WHEEL_QUIET_MS = 150;

/**
 * Convierte eventos `wheel` en gestos discretos (-1, 0, 1).
 * Acumula |deltaY| hasta el umbral, bloquea durante la animación e ignora la inercia
 * del trackpad: tras disparar, exige una pausa o una nueva aceleración para otro gesto.
 */
export function createWheelGesture(lockMs: number) {
  let accumulated = 0;
  let lastTime = Number.NEGATIVE_INFINITY;
  let lastAbs = 0;
  let lockedUntil = 0;
  let awaitingQuiet = false;

  return {
    handle(deltaY: number, time: number): -1 | 0 | 1 {
      const abs = Math.abs(deltaY);
      const gap = time - lastTime;
      const previousAbs = lastAbs;
      lastTime = time;
      lastAbs = abs;

      if (time < lockedUntil) return 0;
      if (awaitingQuiet) {
        if (gap > WHEEL_QUIET_MS || abs > previousAbs * 1.5 + 10) {
          awaitingQuiet = false;
          accumulated = 0;
        } else {
          return 0;
        }
      }

      if (gap > WHEEL_ACCUMULATION_RESET_MS || Math.sign(deltaY) !== Math.sign(accumulated)) {
        accumulated = 0;
      }
      accumulated += deltaY;
      if (Math.abs(accumulated) < WHEEL_THRESHOLD) return 0;

      const direction = accumulated > 0 ? 1 : -1;
      accumulated = 0;
      lockedUntil = time + lockMs;
      awaitingQuiet = true;
      return direction;
    },
  };
}
