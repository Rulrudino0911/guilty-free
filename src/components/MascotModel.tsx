"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { cn } from "@/lib/cn";

interface MascotModelProps {
  src: string;
  className?: string;
}

export function MascotModel({ src, className }: MascotModelProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-2.1, 2.1, 2.35, -2.0, 0.1, 100);
    camera.position.set(0, 0.18, 7);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.touchAction = "none";
    mount.appendChild(renderer.domElement);

    const modelRoot = new THREE.Group();
    modelRoot.rotation.set(-0.04, -0.18, 0.02);
    scene.add(modelRoot);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8d4ff, 1.7));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.45);
    keyLight.position.set(-2.4, 3.2, 4.8);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xd8ebff, 1.15);
    fillLight.position.set(2.2, 1.4, 3.4);
    scene.add(fillLight);

    let disposed = false;
    const loader = new GLTFLoader();
    loader.load(src, (gltf) => {
      if (disposed) {
        return;
      }

      const model = gltf.scene;
      normalizeModel(model);
      modelRoot.add(model);
    });

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    const interaction = {
      active: false,
      hover: false,
      dragged: false,
      startX: 0,
      startY: 0,
      targetX: 0,
      targetY: 0,
      targetRotX: -0.04,
      targetRotY: -0.18,
      targetRotZ: 0.02,
      targetScale: 1,
      pulse: 0
    };

    const onPointerEnter = () => {
      interaction.hover = true;
      interaction.targetScale = 1.035;
    };
    const onPointerLeave = () => {
      interaction.hover = false;
      if (!interaction.active) {
        interaction.targetScale = 1;
        interaction.targetX = 0;
        interaction.targetY = 0;
        interaction.targetRotX = -0.04;
        interaction.targetRotY = -0.18;
        interaction.targetRotZ = 0.02;
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      interaction.active = true;
      interaction.dragged = false;
      interaction.startX = event.clientX;
      interaction.startY = event.clientY;
      interaction.targetScale = 1.06;
      mount.setPointerCapture(event.pointerId);
      mount.style.cursor = "grabbing";
    };
    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
      const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

      interaction.targetRotY = -0.18 + THREE.MathUtils.clamp(offsetX * 0.34, -0.18, 0.18);
      interaction.targetRotX = -0.04 + THREE.MathUtils.clamp(offsetY * 0.16, -0.08, 0.08);
      interaction.targetRotZ = 0.02 + THREE.MathUtils.clamp(offsetX * 0.05, -0.025, 0.025);

      if (interaction.active) {
        const deltaX = event.clientX - interaction.startX;
        const deltaY = event.clientY - interaction.startY;
        const moved = Math.abs(deltaX) + Math.abs(deltaY);

        if (moved > 3) {
          interaction.dragged = true;
        }

        interaction.targetX = THREE.MathUtils.clamp(deltaX / 80, -0.32, 0.32);
        interaction.targetY = THREE.MathUtils.clamp(-deltaY / 95, -0.22, 0.18);
      }
    };
    const onPointerUp = (event: PointerEvent) => {
      interaction.active = false;
      interaction.targetScale = interaction.hover ? 1.035 : 1;
      interaction.targetX = 0;
      interaction.targetY = 0;
      interaction.targetRotX = -0.04;
      interaction.targetRotY = -0.18;
      interaction.targetRotZ = 0.02;
      interaction.pulse = interaction.dragged ? 0.08 : 0.18;
      if (mount.hasPointerCapture(event.pointerId)) {
        mount.releasePointerCapture(event.pointerId);
      }
      mount.style.cursor = "grab";
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        interaction.pulse = 0.18;
        interaction.targetScale = 1.06;
        window.setTimeout(() => {
          interaction.targetScale = interaction.hover ? 1.035 : 1;
        }, 160);
      }
    };

    mount.addEventListener("pointerenter", onPointerEnter);
    mount.addEventListener("pointerleave", onPointerLeave);
    mount.addEventListener("pointerdown", onPointerDown);
    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerup", onPointerUp);
    mount.addEventListener("pointercancel", onPointerUp);
    mount.addEventListener("keydown", onKeyDown);

    let frame = 0;
    let raf = 0;

    const render = () => {
      frame += 0.016;
      interaction.pulse = Math.max(0, interaction.pulse - 0.012);

      if (!reduceMotion) {
        const floatY = interaction.active ? 0.02 : Math.sin(frame * 1.6) * 0.04;
        const pulseScale = 1 + Math.sin(interaction.pulse * Math.PI * 5.5) * interaction.pulse;

        modelRoot.position.x = THREE.MathUtils.lerp(modelRoot.position.x, interaction.targetX, 0.14);
        modelRoot.position.y = THREE.MathUtils.lerp(modelRoot.position.y, interaction.targetY + floatY, 0.14);
        modelRoot.rotation.x = THREE.MathUtils.lerp(modelRoot.rotation.x, interaction.targetRotX, 0.12);
        modelRoot.rotation.y = THREE.MathUtils.lerp(
          modelRoot.rotation.y,
          interaction.targetRotY + (interaction.active ? 0 : Math.sin(frame * 1.1) * 0.02),
          0.12
        );
        modelRoot.rotation.z = THREE.MathUtils.lerp(
          modelRoot.rotation.z,
          interaction.targetRotZ + (interaction.active ? 0 : Math.sin(frame * 1.35) * 0.01),
          0.12
        );
        modelRoot.scale.setScalar(THREE.MathUtils.lerp(modelRoot.scale.x, interaction.targetScale * pulseScale, 0.16));
      }

      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      mount.removeEventListener("pointerenter", onPointerEnter);
      mount.removeEventListener("pointerleave", onPointerLeave);
      mount.removeEventListener("pointerdown", onPointerDown);
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerup", onPointerUp);
      mount.removeEventListener("pointercancel", onPointerUp);
      mount.removeEventListener("keydown", onKeyDown);
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          disposeMaterial(object.material);
        }
      });
      renderer.dispose();
    };
  }, [reduceMotion, src]);

  return (
    <div
      ref={mountRef}
      role="button"
      tabIndex={0}
      aria-label="마스코트와 상호작용"
      data-testid="mascot-model-slot"
      className={cn(
        "h-[238px] w-[212px] touch-none overflow-visible outline-none focus-visible:ring-2 focus-visible:ring-primary/25",
        className
      )}
      style={{ cursor: "grab" }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[33px] left-[52px] h-[15px] w-[112px] rounded-full bg-slate-900/12 blur-md"
      />
    </div>
  );
}

function normalizeModel(model: THREE.Object3D) {
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDimension = Math.max(size.x, size.y, size.z) || 1;
  const scale = 3.28 / maxDimension;

  model.position.set(-center.x, -center.y, -center.z);
  model.scale.setScalar(scale);
  model.position.y -= 0.02;

  model.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.frustumCulled = false;
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => {
          material.needsUpdate = true;
        });
      }
    }
  });
}

function disposeMaterial(material: THREE.Material | THREE.Material[]) {
  if (Array.isArray(material)) {
    material.forEach((item) => item.dispose());
    return;
  }

  material.dispose();
}
