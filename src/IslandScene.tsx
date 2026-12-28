import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";

export default function IslandScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const cameraGoal = useRef({ position: new THREE.Vector3(7.5, 6.2, 9.5), target: new THREE.Vector3(0, 0.5, 0) });
  const [selectedView, setSelectedView] = useState("general");

  const focusCharacter = (name: string) => {
    const views: Record<string, { position: [number, number, number]; target: [number, number, number] }> = {
      general: { position: [7.5, 6.2, 9.5], target: [0, 0.5, 0] },
      criatura: { position: [1.15, 1.45, 3.15], target: [0.15, 0.55, 0.55] },
      princesa: { position: [-0.35, 1.9, 3.55], target: [-1.12, 0.95, 1.0] }
    };
    const view = views[name];
    cameraGoal.current.position.set(...view.position);
    cameraGoal.current.target.set(...view.target);
    setSelectedView(name);
  };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#a9c9d4");
    scene.fog = new THREE.Fog("#a9c9d4", 13, 30);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(7.5, 6.2, 9.5);
    camera.lookAt(0, 0.5, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight("#e8f6ff", "#52634c", 2.1));
    const sun = new THREE.DirectionalLight("#fff1ce", 3.2);
    sun.position.set(-5, 9, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    scene.add(sun);

    const island = new THREE.Group();
    scene.add(island);

    const rockMaterial = new THREE.MeshStandardMaterial({ color: "#786b69", roughness: 0.92 });
    const earth = new THREE.Mesh(new THREE.CylinderGeometry(2.12, 1.55, 1.05, 9, 1), rockMaterial);
    earth.position.y = -0.55;
    earth.castShadow = true;
    earth.receiveShadow = true;
    island.add(earth);

    const grass = new THREE.Mesh(
      new THREE.CylinderGeometry(2.16, 2.08, 0.2, 9, 1),
      new THREE.MeshStandardMaterial({ color: "#6f9c58", roughness: 1 })
    );
    grass.position.y = -0.02;
    grass.receiveShadow = true;
    island.add(grass);

    const mountain = new THREE.Mesh(
      new THREE.ConeGeometry(0.92, 2.05, 6),
      new THREE.MeshStandardMaterial({ color: "#8a9a91", roughness: 0.95 })
    );
    mountain.position.set(-0.65, 0.95, -0.62);
    mountain.rotation.y = 0.3;
    mountain.castShadow = true;
    island.add(mountain);

    const snow = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.62, 6),
      new THREE.MeshStandardMaterial({ color: "#e9f2e9", roughness: 0.8 })
    );
    snow.position.set(-0.65, 1.72, -0.62);
    snow.rotation.y = 0.3;
    island.add(snow);

    const treeMaterial = new THREE.MeshStandardMaterial({ color: "#315f4b", roughness: 0.9 });
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: "#70513d" });
    const addTree = (x: number, z: number, scale = 1) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.48, 6), trunkMaterial);
      trunk.position.y = 0.22;
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.95, 7), treeMaterial);
      crown.position.y = 0.82;
      crown.castShadow = true;
      tree.add(trunk, crown);
      tree.position.set(x, 0.08, z);
      tree.scale.setScalar(scale);
      island.add(tree);
    };
    addTree(1.12, 0.7, 1.05);
    addTree(1.42, -0.15, 0.78);
    addTree(-1.42, -0.82, 0.72);
    addTree(0.25, 1.35, 0.68);

    const crystalMaterial = new THREE.MeshStandardMaterial({
      color: "#72d7d0",
      emissive: "#1b777d",
      emissiveIntensity: 0.45,
      metalness: 0.18,
      roughness: 0.22
    });
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), crystalMaterial);
    crystal.position.set(0.58, 0.48, -0.72);
    crystal.scale.set(0.72, 1.65, 0.72);
    crystal.castShadow = true;
    island.add(crystal);

    const littleMon = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 24, 18),
      new THREE.MeshStandardMaterial({ color: "#e7a45e", roughness: 0.68 })
    );
    body.scale.set(1, 0.86, 0.9);
    body.position.y = 0.38;
    body.castShadow = true;
    littleMon.add(body);

    const belly = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 20, 16),
      new THREE.MeshStandardMaterial({ color: "#f6d59c", roughness: 0.8 })
    );
    belly.scale.set(1, 0.82, 0.35);
    belly.position.set(0, 0.34, 0.245);
    littleMon.add(belly);

    const eyeMaterial = new THREE.MeshStandardMaterial({ color: "#172537", roughness: 0.25 });
    for (const x of [-0.115, 0.115]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 12), eyeMaterial);
      eye.position.set(x, 0.46, 0.31);
      littleMon.add(eye);
    }
    const hornMaterial = new THREE.MeshStandardMaterial({ color: "#f0d59b", roughness: 0.65 });
    for (const x of [-0.2, 0.2]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 6), hornMaterial);
      horn.position.set(x, 0.69, 0);
      horn.rotation.z = x < 0 ? 0.32 : -0.32;
      littleMon.add(horn);
    }
    littleMon.position.set(0.15, 0.05, 0.55);
    island.add(littleMon);

    // Carga la princesa egipcia desde la carpeta pública de modelos 3D.
    let modelMixer: THREE.AnimationMixer | null = null;
    let princessRoot: THREE.Group | null = null;
    let disposed = false;
    const gltfLoader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
    gltfLoader.setDRACOLoader(dracoLoader);
    gltfLoader.load(
      "/MYTHORIA/models/personajes/egyptian_princess.glb",
      (gltf) => {
        if (disposed) {
          gltf.scene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose();
              const materials = Array.isArray(object.material) ? object.material : [object.material];
              materials.forEach((material) => {
                Object.values(material).forEach((value) => {
                  if (value instanceof THREE.Texture) value.dispose();
                });
                material.dispose();
              });
            }
          });
          return;
        }

        const modelRoot = new THREE.Group();
        princessRoot = modelRoot;
        const character = gltf.scene;
        const bounds = new THREE.Box3().setFromObject(character);
        const dimensions = bounds.getSize(new THREE.Vector3());
        const targetHeight = 1.7;
        const scale = dimensions.y > 0 ? targetHeight / dimensions.y : 1;
        character.scale.setScalar(scale);

        const scaledBounds = new THREE.Box3().setFromObject(character);
        const center = scaledBounds.getCenter(new THREE.Vector3());
        character.position.x -= center.x;
        character.position.z -= center.z;
        character.position.y -= scaledBounds.min.y;

        character.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = true;
            object.receiveShadow = true;
          }
        });

        modelRoot.add(character);
        modelRoot.position.set(-1.12, 0.08, 1.0);
        island.add(modelRoot);

        if (gltf.animations.length > 0) {
          modelMixer = new THREE.AnimationMixer(character);
          modelMixer.clipAction(gltf.animations[0]).play();
        }
      },
      undefined,
      (error) => {
        console.error("No se pudo cargar egyptian_princess.glb. Comprueba la ruta y el formato GLB:", error);
      }
    );

    const clouds = new THREE.Group();
    const cloudMaterial = new THREE.MeshStandardMaterial({ color: "#edf5f1", roughness: 1 });
    for (let i = 0; i < 5; i++) {
      const cloud = new THREE.Mesh(new THREE.SphereGeometry(0.48 + (i % 2) * 0.12, 16, 12), cloudMaterial);
      cloud.position.set((i - 2) * 1.15, 2.5 + (i % 2) * 0.42, -2.4 - (i % 3) * 0.6);
      cloud.scale.set(1.5, 0.55, 0.8);
      clouds.add(cloud);
    }
    scene.add(clouds);

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    resize();
    const observer = new ResizeObserver(resize);

    observer.observe(mount);

    const clock = new THREE.Clock();
    let frame = 0;
    let animationId = 0;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      frame += 0.008;
      island.rotation.y = Math.sin(frame * 0.35) * 0.055;
      camera.position.lerp(cameraGoal.current.position, 0.045);
      const currentTarget = new THREE.Vector3();
      camera.getWorldDirection(currentTarget);
      const desiredDirection = cameraGoal.current.target.clone().sub(camera.position).normalize();
      currentTarget.lerp(desiredDirection, 0.08);
      camera.lookAt(camera.position.clone().add(currentTarget));
      island.position.y = Math.sin(frame) * 0.055;
      littleMon.position.y = 0.05 + Math.abs(Math.sin(frame * 1.8)) * 0.08;
      // Movimiento orgánico suave de la criatura: balanceo y respiración.
      littleMon.rotation.y = Math.sin(frame * 0.72) * 0.13;
      littleMon.rotation.z = Math.sin(frame * 1.15) * 0.035;
      body.scale.y = 0.86 * (1 + Math.sin(frame * 2.1) * 0.025);
      // Movimiento de reposo de la princesa mientras se prepara su rig humano.
      if (princessRoot) {
        princessRoot.rotation.y = Math.sin(frame * 0.42) * 0.035;
        princessRoot.rotation.z = Math.sin(frame * 0.68) * 0.012;
        princessRoot.position.y = 0.08 + Math.sin(frame * 1.35) * 0.012;
      }
      modelMixer?.update(delta);
      crystal.rotation.y += 0.008;
      clouds.position.x = Math.sin(frame * 0.18) * 0.16;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      observer.disconnect();
      modelMixer?.stopAllAction();
      renderer.dispose();
      dracoLoader.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            Object.values(material).forEach((value) => {
              if (value instanceof THREE.Texture) value.dispose();
            });
            material.dispose();
          });
        }
      });
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="island-viewer">
      <div className="character-view-controls" aria-label="Controles para acercar personajes">
        <span>VER DE CERCA</span>
        <button className={selectedView === "general" ? "view-button selected" : "view-button"} onClick={() => focusCharacter("general")}>Isla completa</button>
        <button className={selectedView === "criatura" ? "view-button selected" : "view-button"} onClick={() => focusCharacter("criatura")}>Criatura naranja</button>
        <button className={selectedView === "princesa" ? "view-button selected" : "view-button"} onClick={() => focusCharacter("princesa")}>Princesa egipcia</button>
      </div>
      <div className="island-scene" ref={mountRef} aria-label="Isla flotante de MYTHORIA en 3D" />
    </div>
  );
}
