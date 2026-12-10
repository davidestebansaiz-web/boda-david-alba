import { BackSide, Material, MeshBasicMaterial, SkinnedMesh, type Object3D } from "three";

type OutlineOptions = {
  color: number;
  /** Grosor del contorno en unidades locales del modelo. */
  thickness: number;
};

/** Contorno por "casco invertido" para mallas con esqueleto (los `Outlines` de drei no valen con clones). */
export function addSkinnedOutlines(root: Object3D, { color, thickness }: OutlineOptions): () => void {
  const hullMaterial = new MeshBasicMaterial({ color, side: BackSide, toneMapped: false });
  hullMaterial.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\nconst float OUTLINE_THICKNESS = ${thickness.toFixed(6)};`)
      .replace(
        "#include <skinning_vertex>",
        "#include <skinning_vertex>\n  transformed += normalize(objectNormal) * OUTLINE_THICKNESS;",
      );
  };
  hullMaterial.customProgramCacheKey = () => `skinned-outline-${thickness.toFixed(6)}`;
  // Las caras (ojos, boca…) son planos pegados a la cabeza: no deben tener contorno propio.
  const hiddenMaterial = new MeshBasicMaterial({ visible: false });

  const sources: SkinnedMesh[] = [];
  root.traverse((child) => {
    if (child instanceof SkinnedMesh && child.visible && child.name !== "outline") sources.push(child);
  });

  const hulls = sources.map((source) => {
    const pick = (material: Material) => (material.name.startsWith("cara_") ? hiddenMaterial : hullMaterial);
    const hull = new SkinnedMesh(
      source.geometry,
      Array.isArray(source.material) ? source.material.map(pick) : pick(source.material),
    );
    hull.name = "outline";
    hull.position.copy(source.position);
    hull.quaternion.copy(source.quaternion);
    hull.scale.copy(source.scale);
    hull.bind(source.skeleton, source.bindMatrix);
    hull.frustumCulled = false;
    hull.castShadow = false;
    hull.receiveShadow = false;
    source.parent?.add(hull);
    return hull;
  });

  return () => {
    hulls.forEach((hull) => hull.removeFromParent());
    hullMaterial.dispose();
    hiddenMaterial.dispose();
  };
}
