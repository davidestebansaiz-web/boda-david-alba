import { Outlines } from "@react-three/drei";
import { createPortal, useLoader } from "@react-three/fiber";
import { Fragment, useEffect, useMemo } from "react";
import { AnimationClip, Box3, DoubleSide, Mesh, Object3D, SkinnedMesh, Texture, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import sceneUrl from "../../../assets/models/escena.glb?url";
import { addLineArt, normalizeModel } from "../three-scene/model-utils";
import type { LineArtSettings } from "../three-scene/scene-types";
import { CharacterManager, LANGUAGE_COSTUME_PARTS } from "./crowd/character-manager";

// Mallas de personaje ocultas de partida: los bocadillos con corazón (nunca se muestran) y los
// complementos de idioma (los activa el gestor de personajes: gorro pirata, barba de enano).
const HIDDEN_CHARACTER_PART_PREFIXES = ["corazon", ...LANGUAGE_COSTUME_PARTS.map(({ prefix }) => prefix)];
// Elementos decorativos del campo (flores, piedras, arbustos y macetas) sin contorno.
// Se reconocen por el material ("det_*"): las flores y macetas son mallas de varios materiales
// cuyas partes no conservan el nombre del nodo.
const DECORATION_MATERIAL_PREFIX = "det_";
const MODEL_Y_POSITION = -1.45;
// GLTFLoader removes dots from node names to keep them compatible with animation paths.
const TREE_MESH_NAMES = new Set([
  "Cube012",
  "Cube013",
  "Cube014",
  "Cube015",
  "Cube016",
  "Cube017",
  "Cube018",
  "Cube019",
  "Cube020",
  "Cube021",
  "Cube022",
  "Cube023",
  "Cube024",
  "Cube025",
  "tronco",
  "tronco001",
  "tronco002",
]);
const GROUND_MESH_NAMES = new Set([
  "suelo",
  "sueloasfalto",
]);

type WeddingModelProps = LineArtSettings & {
  numberOfGuests: number;
  language: string;
  onLoaded: (houseCenter: Vector3) => void;
};

function getRequiredMesh(model: Object3D, name: string): Mesh {
  const object = model.getObjectByName(name);
  if (!(object instanceof Mesh)) {
    throw new Error(`No se encontró el mesh requerido "${name}" en escena.glb.`);
  }
  return object;
}

function getRequiredObject(model: Object3D, name: string): Object3D {
  const object = model.getObjectByName(name);
  if (!object) throw new Error(`No se encontró el objeto requerido "${name}" en escena.glb.`);
  return object;
}

function configureTransparentTextures(meshes: Mesh[]): void {
  meshes.forEach((mesh) => {
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    materials.forEach((material) => {
      if (!("map" in material) || !(material.map instanceof Texture)) return;
      material.alphaTest = 0.5;
      material.transparent = false;
      material.depthWrite = true;
      material.depthTest = true;
      material.needsUpdate = true;
    });
  });
}

function isHousePlantMesh(mesh: Mesh): boolean {
  return mesh.name.startsWith("hierbaBase");
}

function isDecorationMesh(mesh: Mesh): boolean {
  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  return materials.some((material) => material.name.startsWith(DECORATION_MATERIAL_PREFIX));
}

function isHouseExterior(mesh: Mesh): boolean {
  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  const belongsToHouse = materials.some(
    (material) => material.name === "casa" || material.name === "techo",
  );
  return mesh.name !== "ventana" && belongsToHouse;
}

export function WeddingModel({
  lineArt,
  lineAngle,
  lineColor,
  lineOpacity,
  linePolygonOffset,
  linePolygonOffsetFactor,
  lineRenderOrder,
  lineScreenspace,
  lineStrength,
  lineToneMapped,
  lineTransparent,
  lineThresholdAngle,
  numberOfGuests,
  language,
  onLoaded,
}: WeddingModelProps) {
  const gltf = useLoader(GLTFLoader, sceneUrl);
  const preparedModel = useMemo(() => {
    // Los personajes llevan esqueleto: se clona con SkeletonUtils y no cuentan para encuadrar la escena.
    const normalizedModel = normalizeModel(gltf.scene, undefined, {
      skeletonSafeClone: true,
      ignoreInBounds: (mesh) => mesh instanceof SkinnedMesh,
    });
    const navigationMesh = getRequiredMesh(normalizedModel.model, "area");
    // Plantillas de invitado (rig con su malla con piel): se clonan por invitado y no se ven.
    const characterTemplates = [
      getRequiredObject(normalizedModel.model, "rig-person"),
      getRequiredObject(normalizedModel.model, "rig-invitada"),
    ];
    const walkClip = AnimationClip.findByName(gltf.animations, "caminar") ?? gltf.animations[0] ?? null;
    const visibleSceneMeshes = normalizedModel.meshes.filter(
      (mesh) => mesh !== navigationMesh && !(mesh instanceof SkinnedMesh),
    );
    const lineArtMeshes = visibleSceneMeshes.filter(
      (mesh) => !GROUND_MESH_NAMES.has(mesh.name)
        && !TREE_MESH_NAMES.has(mesh.name)
        && !isHousePlantMesh(mesh)
        && !isDecorationMesh(mesh),
    );
    const groundMeshes = normalizedModel.meshes.filter((mesh) => GROUND_MESH_NAMES.has(mesh.name));
    const exteriorMeshes = visibleSceneMeshes.filter(isHouseExterior);

    navigationMesh.material = Array.isArray(navigationMesh.material)
      ? navigationMesh.material.map((material) => material.clone())
      : navigationMesh.material.clone();
    const navigationMaterials = Array.isArray(navigationMesh.material)
      ? navigationMesh.material
      : [navigationMesh.material];
    navigationMaterials.forEach((material) => {
      material.side = DoubleSide;
    });
    // Direct raycasting still works while the navigation-only mesh is invisible.
    navigationMesh.visible = false;
    characterTemplates.forEach((template) => {
      template.visible = false;
      // Las copias de cada invitado heredan este estado, así que los bocadillos no se ven en ninguna.
      template.traverse((child) => {
        if (child instanceof SkinnedMesh && HIDDEN_CHARACTER_PART_PREFIXES.some((prefix) => child.name.startsWith(prefix))) {
          child.visible = false;
        }
      });
    });

    configureTransparentTextures(normalizedModel.meshes);
    normalizedModel.model.updateMatrixWorld(true);
    const houseBounds = new Box3();
    exteriorMeshes.forEach((mesh) => houseBounds.expandByObject(mesh));
    const houseCenter = houseBounds
      .getCenter(new Vector3())
      .multiplyScalar(normalizedModel.scale)
      .add(new Vector3(0, MODEL_Y_POSITION, 0));

    return {
      ...normalizedModel,
      characterTemplates,
      groundMeshes,
      houseCenter,
      lineArtMeshes,
      navigationMesh,
      walkClip,
    };
  }, [gltf.animations, gltf.scene]);

  useEffect(() => onLoaded(preparedModel.houseCenter), [onLoaded, preparedModel.houseCenter]);
  useEffect(
    () => addLineArt({
      color: lineColor,
      lineStrength,
      meshes: preparedModel.lineArtMeshes,
      opacity: lineOpacity,
      polygonOffset: linePolygonOffset,
      polygonOffsetFactor: linePolygonOffsetFactor,
      renderOrder: lineRenderOrder,
      thresholdAngle: (mesh) => (mesh.name === "ventana" ? 20 : lineThresholdAngle),
      toneMapped: lineToneMapped,
      transparent: lineTransparent,
      visible: lineArt,
    }),
    [
      lineArt,
      lineColor,
      lineOpacity,
      linePolygonOffset,
      linePolygonOffsetFactor,
      lineRenderOrder,
      lineStrength,
      lineThresholdAngle,
      lineToneMapped,
      lineTransparent,
      preparedModel.lineArtMeshes,
    ],
  );

  return (
    <group position={[0, MODEL_Y_POSITION, 0]} scale={preparedModel.scale}>
      <primitive object={preparedModel.model} />
      {createPortal(
        <CharacterManager
          area={preparedModel.navigationMesh}
          characterTemplates={preparedModel.characterTemplates}
          groundMeshes={preparedModel.groundMeshes}
          lineArt={lineArt}
          lineAngle={lineAngle}
          lineColor={lineColor}
          lineOpacity={lineOpacity}
          linePolygonOffset={linePolygonOffset}
          linePolygonOffsetFactor={linePolygonOffsetFactor}
          lineRenderOrder={lineRenderOrder}
          lineScreenspace={lineScreenspace}
          lineStrength={lineStrength}
          lineToneMapped={lineToneMapped}
          lineTransparent={lineTransparent}
          lineThresholdAngle={lineThresholdAngle}
          numberOfGuests={numberOfGuests}
          language={language}
          walkClip={preparedModel.walkClip}
        />,
        preparedModel.model,
      )}
      {lineArt && preparedModel.lineArtMeshes.map((mesh) => (
        <Fragment key={mesh.uuid}>
          {createPortal(
            <Outlines
              angle={lineAngle}
              color={lineColor}
              opacity={lineOpacity}
              polygonOffset={linePolygonOffset}
              polygonOffsetFactor={linePolygonOffsetFactor}
              renderOrder={lineRenderOrder}
              screenspace={lineScreenspace}
              thickness={lineStrength}
              toneMapped={lineToneMapped}
              transparent={lineTransparent}
            />,
            mesh,
          )}
        </Fragment>
      ))}
    </group>
  );
}

useLoader.preload(GLTFLoader, sceneUrl);
