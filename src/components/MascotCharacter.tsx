"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { cn } from "@/lib/cn";

export type MascotVariant = "angel" | "devil";

interface MascotCharacterProps {
  size?: "lg" | "sm";
  variant?: MascotVariant;
  className?: string;
}

export function MascotCharacter({ size = "lg", variant = "angel", className }: MascotCharacterProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const large = size === "lg";

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return;
    }

    const isAngel = variant === "angel";
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-2.15, 2.15, 2.35, -2.05, 0.1, 100);
    camera.position.set(0, 0.25, 7);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    mount.appendChild(renderer.domElement);

    const mascot = new THREE.Group();
    mascot.rotation.set(-0.08, -0.26, 0.03);
    scene.add(mascot);

    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: isAngel ? 0xfafcff : 0x151922,
      roughness: 0.62,
      metalness: 0.02,
      clearcoat: 0.42,
      clearcoatRoughness: 0.55
    });
    const secondaryMaterial = new THREE.MeshPhysicalMaterial({
      color: isAngel ? 0xeaf3ff : 0x202633,
      roughness: 0.72,
      metalness: 0.02,
      clearcoat: 0.24
    });
    const eyeMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.36,
      metalness: 0.02,
      clearcoat: 0.5
    });
    const pupilMaterial = new THREE.MeshStandardMaterial({
      color: isAngel ? 0x162033 : 0x080a10,
      roughness: 0.5
    });
    const blueMaterial = new THREE.MeshPhysicalMaterial({
      color: isAngel ? 0xdbeafe : 0xdcecff,
      roughness: 0.38,
      metalness: 0.02,
      clearcoat: 0.32
    });
    const accentMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x3182f6,
      roughness: 0.3,
      metalness: 0.03,
      clearcoat: 0.55
    });
    const haloMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf4c95d,
      roughness: 0.32,
      metalness: 0.08,
      clearcoat: 0.45
    });

    const body = makeEllipsoid(0.98, 1.03, 0.88, bodyMaterial);
    body.position.set(0, -0.4, 0);
    mascot.add(body);

    const head = makeEllipsoid(1.02, 0.92, 0.78, bodyMaterial);
    head.position.set(0, 0.34, 0.04);
    mascot.add(head);

    const leftEar = makeEar(bodyMaterial, blueMaterial);
    leftEar.position.set(-0.72, 1.0, -0.03);
    leftEar.rotation.set(0.24, 0.08, isAngel ? 0.42 : 0.52);
    mascot.add(leftEar);

    const rightEar = makeEar(bodyMaterial, blueMaterial);
    rightEar.position.set(0.72, 1.0, -0.03);
    rightEar.rotation.set(0.24, -0.08, isAngel ? -0.42 : -0.52);
    mascot.add(rightEar);

    const leftEye = makeEye(eyeMaterial, pupilMaterial);
    leftEye.position.set(-0.36, 0.36, 0.66);
    leftEye.rotation.z = -0.08;
    mascot.add(leftEye);

    const rightEye = makeEye(eyeMaterial, pupilMaterial);
    rightEye.position.set(0.36, 0.36, 0.66);
    rightEye.rotation.z = 0.08;
    mascot.add(rightEye);

    const leftFoot = makeEllipsoid(0.33, 0.24, 0.34, secondaryMaterial);
    leftFoot.position.set(-0.35, -1.2, 0.42);
    leftFoot.rotation.z = -0.18;
    mascot.add(leftFoot);

    const rightFoot = makeEllipsoid(0.33, 0.24, 0.34, secondaryMaterial);
    rightFoot.position.set(0.35, -1.2, 0.42);
    rightFoot.rotation.z = 0.18;
    mascot.add(rightFoot);

    if (isAngel) {
      const leftWing = makeWing(secondaryMaterial);
      leftWing.position.set(-0.86, -0.26, -0.12);
      leftWing.rotation.set(0.1, -0.12, 0.42);
      mascot.add(leftWing);

      const rightWing = makeWing(secondaryMaterial);
      rightWing.position.set(0.86, -0.26, -0.12);
      rightWing.rotation.set(0.1, 0.12, -0.42);
      mascot.add(rightWing);

      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.035, 18, 80), haloMaterial);
      halo.position.set(0, 1.42, 0.08);
      halo.rotation.set(1.25, 0, 0);
      mascot.add(halo);
    } else {
      const tail = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.1, 16, 64, Math.PI * 1.42), secondaryMaterial);
      tail.position.set(0.9, -0.92, -0.1);
      tail.rotation.set(0.14, -0.28, -0.9);
      mascot.add(tail);

      const leftHorn = makeHorn(accentMaterial);
      leftHorn.position.set(-0.43, 1.18, 0.2);
      leftHorn.rotation.set(0.1, 0.02, -0.18);
      mascot.add(leftHorn);

      const rightHorn = makeHorn(accentMaterial);
      rightHorn.position.set(0.43, 1.18, 0.2);
      rightHorn.rotation.set(0.1, -0.02, 0.18);
      mascot.add(rightHorn);
    }

    const sensor = new THREE.Mesh(new THREE.SphereGeometry(0.095, 32, 32), accentMaterial);
    sensor.position.set(0, 1.08, 0.48);
    mascot.add(sensor);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(1.35, 64),
      new THREE.MeshBasicMaterial({ color: isAngel ? 0x9bbcf0 : 0x1f2937, transparent: true, opacity: 0.1 })
    );
    ground.position.set(0.1, -1.45, -0.65);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xaecbff, 1.65));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(-2.2, 3.2, 4.4);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(isAngel ? 0xcfe4ff : 0x9dc9ff, 1.45);
    rimLight.position.set(2.5, 1.2, 3);
    scene.add(rimLight);

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    let frame = 0;
    let raf = 0;

    const render = () => {
      frame += 0.016;

      if (!reduceMotion) {
        mascot.position.y = Math.sin(frame * 1.7) * 0.045;
        mascot.rotation.y = -0.26 + Math.sin(frame * 1.15) * 0.08;
        mascot.rotation.z = 0.03 + Math.sin(frame * 1.45) * 0.025;
        sensor.scale.setScalar(1 + Math.sin(frame * 3.4) * 0.08);
      }

      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          disposeMaterial(object.material);
        }
      });
      renderer.dispose();
    };
  }, [reduceMotion, variant]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      data-testid="mascot-3d"
      data-variant={variant}
      className={cn(
        "pointer-events-none overflow-visible",
        large ? "h-[216px] w-[192px]" : "h-14 w-14",
        className
      )}
    />
  );
}

function makeEllipsoid(x: number, y: number, z: number, material: THREE.Material) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 48), material);
  mesh.scale.set(x, y, z);
  return mesh;
}

function makeEar(outerMaterial: THREE.Material, innerMaterial: THREE.Material) {
  const ear = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.ConeGeometry(0.39, 0.72, 4, 1, false), outerMaterial);
  outer.scale.set(0.88, 1, 0.72);
  outer.rotation.z = Math.PI / 4;
  ear.add(outer);

  const inner = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 4, 1, false), innerMaterial);
  inner.position.set(0, -0.03, 0.06);
  inner.scale.set(0.78, 0.78, 0.5);
  inner.rotation.z = Math.PI / 4;
  ear.add(inner);

  return ear;
}

function makeEye(eyeMaterial: THREE.Material, pupilMaterial: THREE.Material) {
  const eye = new THREE.Group();
  const white = makeEllipsoid(0.31, 0.42, 0.11, eyeMaterial);
  eye.add(white);

  const pupil = makeEllipsoid(0.18, 0.28, 0.045, pupilMaterial);
  pupil.position.set(0.02, -0.02, 0.085);
  eye.add(pupil);

  return eye;
}

function makeWing(material: THREE.Material) {
  const wing = new THREE.Group();
  const upper = makeEllipsoid(0.24, 0.52, 0.12, material);
  upper.position.set(0, 0.12, 0);
  upper.rotation.z = -0.18;
  wing.add(upper);

  const lower = makeEllipsoid(0.2, 0.42, 0.1, material);
  lower.position.set(0.12, -0.2, 0.02);
  lower.rotation.z = 0.28;
  wing.add(lower);

  return wing;
}

function makeHorn(material: THREE.Material) {
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 24), material);
  horn.rotation.x = Math.PI;
  return horn;
}

function disposeMaterial(material: THREE.Material | THREE.Material[]) {
  if (Array.isArray(material)) {
    material.forEach((item) => item.dispose());
    return;
  }

  material.dispose();
}
