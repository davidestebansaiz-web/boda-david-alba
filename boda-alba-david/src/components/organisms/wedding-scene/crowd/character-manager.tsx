import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  AnimationAction,
  AnimationClip,
  AnimationMixer,
  Box3,
  Group,
  MathUtils,
  Mesh,
  Object3D,
  PropertyBinding,
  SkinnedMesh,
  Vector3,
} from "three";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

import { CharacterAgent } from "./character-agent";
import { addSkinnedOutlines } from "./character-outline";
import { NavigationArea } from "./navigation-area";
import type { LineArtSettings } from "../../three-scene/scene-types";

/**
 * Complementos que solo se ven con un idioma concreto (la malla se localiza por el prefijo de su
 * nombre en el .glb): gorro pirata con "pi" y barba con "dw" (enano).
 */
export const LANGUAGE_COSTUME_PARTS = [
  { prefix: "gorro-pirata", language: "pi" },
  { prefix: "barba-enano", language: "dw" },
] as const;
const MINIMUM_CHARACTER_HEIGHT = 0.1;
// Sin saltitos: el modelo ya trae su ciclo de caminar. Pon un valor (p. ej. 0.07) para añadirlos.
const HOP_HEIGHT_RATIO = 0;
const WALK_ANIMATION_SPEED = 0.7;
const WALK_ANIMATION_SMOOTHING = 10;
const OUTLINE_THICKNESS_RATIO = 0.009;

type CharacterManagerProps = LineArtSettings & {
  area: Mesh;
  /** Rigs (hueso raíz + malla con piel) usados como plantilla; los invitados los alternan. */
  characterTemplates: Object3D[];
  groundMeshes?: Mesh[];
  numberOfGuests: number;
  /** Idioma activo: decide qué complementos se muestran. */
  language: string;
  walkClip: AnimationClip | null;
};

type TemplateInfo = {
  /** Ciclo de caminar solo con las pistas de los huesos de este rig. */
  clip: AnimationClip | null;
  /** Altura del personaje en unidades del mundo. */
  height: number;
  /** Cuánto queda el origen del rig por encima de los pies, en unidades del mundo. */
  originAboveFeet: number;
  rig: Object3D;
};

type Guest = {
  action: AnimationAction | null;
  agent: CharacterAgent;
  clone: Object3D;
  mixer: AnimationMixer;
  originAboveFeet: number;
  timeScale: number;
  walkSpeedRatio: number;
};

function normalizeGuestCount(value: number): number {
  return Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
}

// El .glb trae una sola animación con las pistas de todos los rigs (los nombres repetidos se
// renombran, p. ej. `hueso_1`); cada rig solo debe recibir las suyas para no llenar la consola de avisos.
function clipForRig(clip: AnimationClip | null, rig: Object3D): AnimationClip | null {
  if (!clip) return null;
  const tracks = clip.tracks.filter((track) => {
    const { nodeName } = PropertyBinding.parseTrackName(track.name);
    return rig.getObjectByName(nodeName) !== undefined;
  });
  return tracks.length > 0 ? new AnimationClip(clip.name, clip.duration, tracks) : null;
}

const FOOT_SAMPLES = 16;

/** Caja de las mallas con piel visibles (los bocadillos ocultos no cuentan). */
function visibleBox(root: Object3D): Box3 {
  const box = new Box3();
  root.traverse((child) => {
    if (child instanceof SkinnedMesh && child.visible) box.expandByObject(child, true);
  });
  return box;
}

function lowestPoint(root: Object3D): number {
  root.updateMatrixWorld(true);
  return visibleBox(root).min.y;
}

/**
 * Mide la plantilla. La altura de los pies se toma recorriendo el ciclo de caminar (no la pose de
 * reposo): la animación sube y baja el cuerpo, y el punto más bajo del ciclo es el que debe
 * tocar el suelo. Todo se mide con el rig sin padre, en unidades locales del modelo.
 */
function measureTemplate(rig: Object3D, walkClip: AnimationClip | null, worldScale: number): TemplateInfo {
  const clip = clipForRig(walkClip, rig);
  const probe = SkeletonUtils.clone(rig);
  probe.visible = true;
  probe.removeFromParent();

  probe.updateMatrixWorld(true);
  const restBox = visibleBox(probe);
  const restHeight = restBox.max.y - restBox.min.y;

  let lowest = lowestPoint(probe);
  if (clip) {
    const mixer = new AnimationMixer(probe);
    mixer.clipAction(clip).play();
    for (let i = 0; i < FOOT_SAMPLES; i += 1) {
      mixer.setTime((clip.duration * i) / FOOT_SAMPLES);
      lowest = Math.min(lowest, lowestPoint(probe));
    }
    mixer.stopAllAction();
    mixer.uncacheRoot(probe);
  }

  return {
    clip,
    height: Math.max(restHeight * worldScale, MINIMUM_CHARACTER_HEIGHT),
    originAboveFeet: (probe.position.y - lowest) * worldScale,
    rig,
  };
}

export function CharacterManager({
  area,
  characterTemplates,
  groundMeshes,
  lineArt,
  lineColor,
  lineStrength,
  numberOfGuests,
  language,
  walkClip,
}: CharacterManagerProps) {
  const guestCount = normalizeGuestCount(numberOfGuests);
  const managerRef = useRef<Group>(null);
  const guestsRef = useRef<Guest[]>([]);
  const agentsRef = useRef<CharacterAgent[]>([]);
  const navigationArea = useMemo(() => new NavigationArea(area, groundMeshes), [area, groundMeshes]);
  const localPoint = useMemo(() => new Vector3(), []);
  const outlineThicknessRef = useRef(0);

  useLayoutEffect(() => {
    const manager = managerRef.current;
    if (!manager || characterTemplates.length === 0) return;

    manager.updateWorldMatrix(true, false);
    navigationArea.updateWorldData();
    const worldScale = manager.getWorldScale(new Vector3()).y || 1;
    const templates = characterTemplates.map((rig) => measureTemplate(rig, walkClip, worldScale));
    const characterHeight = Math.max(...templates.map((template) => template.height));
    const averageSpeed = characterHeight * 0.25;

    agentsRef.current = agentsRef.current.slice(0, guestCount);
    while (agentsRef.current.length < guestCount) {
      agentsRef.current.push(new CharacterAgent(navigationArea.samplePosition(new Vector3()), {
        minSpeed: characterHeight * 0.2,
        maxSpeed: characterHeight * 0.3,
        lookAheadDistance: characterHeight * 0.55,
        hopHeight: characterHeight * HOP_HEIGHT_RATIO,
      }));
    }

    const guests: Guest[] = agentsRef.current.map((agent, index) => {
      const template = templates[index % templates.length];
      // SkeletonUtils.clone (no .clone()) para que cada invitado tenga su propio esqueleto.
      const clone = SkeletonUtils.clone(template.rig);
      clone.visible = true;
      clone.traverse((child) => {
        child.frustumCulled = false;
      });
      manager.add(clone);

      const mixer = new AnimationMixer(clone);
      let action: AnimationAction | null = null;
      if (template.clip) {
        action = mixer.clipAction(template.clip);
        action.play();
        action.time = Math.random() * template.clip.duration;
      }
      return {
        action,
        agent,
        clone,
        mixer,
        originAboveFeet: template.originAboveFeet,
        timeScale: 0,
        walkSpeedRatio: agent.speed / averageSpeed,
      };
    });
    guestsRef.current = guests;
    outlineThicknessRef.current = (characterHeight / worldScale) * OUTLINE_THICKNESS_RATIO;

    return () => {
      guests.forEach(({ clone, mixer }) => {
        mixer.stopAllAction();
        mixer.uncacheRoot(clone);
        clone.removeFromParent();
      });
      guestsRef.current = [];
    };
  }, [characterTemplates, guestCount, navigationArea, walkClip]);

  // Complementos: se muestran u ocultan en los invitados ya creados (y en los que se reconstruyan).
  useLayoutEffect(() => {
    guestsRef.current.forEach(({ clone }) =>
      clone.traverse((child) => {
        if (!(child instanceof SkinnedMesh)) return;
        const part = LANGUAGE_COSTUME_PARTS.find(({ prefix }) => child.name.startsWith(prefix));
        if (part) child.visible = part.language === language;
      }),
    );
  }, [characterTemplates, guestCount, navigationArea, walkClip, language]);

  // Se ejecuta tras los anteriores, así que los invitados ya existen; se repite si se reconstruyen.
  useLayoutEffect(() => {
    const thickness = outlineThicknessRef.current;
    if (!lineArt || thickness === 0) return;
    const disposers = guestsRef.current.map(({ clone }) =>
      addSkinnedOutlines(clone, { color: lineColor, thickness: thickness * lineStrength }),
    );
    return () => disposers.forEach((dispose) => dispose());
  }, [characterTemplates, guestCount, navigationArea, walkClip, language, lineArt, lineColor, lineStrength]);

  useFrame((_, delta) => {
    const manager = managerRef.current;
    if (!manager) return;

    manager.updateWorldMatrix(true, false);
    const smoothing = 1 - Math.exp(-WALK_ANIMATION_SMOOTHING * Math.min(delta, 0.1));
    guestsRef.current.forEach((guest) => {
      const { agent, clone } = guest;
      agent.update(delta, navigationArea);

      localPoint.set(
        agent.position.x,
        agent.position.y + agent.hopOffset + guest.originAboveFeet,
        agent.position.z,
      );
      manager.worldToLocal(localPoint);
      clone.position.copy(localPoint);
      clone.rotation.set(0, agent.directionAngle, 0);

      // El ciclo de caminar solo avanza mientras se mueve, y se frena suavemente al parar.
      const targetTimeScale = agent.isMoving ? WALK_ANIMATION_SPEED * guest.walkSpeedRatio : 0;
      guest.timeScale = MathUtils.lerp(guest.timeScale, targetTimeScale, smoothing);
      if (guest.action) guest.action.timeScale = guest.timeScale;
      guest.mixer.update(delta);
    });
  });

  return <group ref={managerRef} />;
}
