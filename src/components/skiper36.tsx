"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { TextLoop } from "../../components/motion-primitives/text-loop";
import FloatingActions from "./FloatingActions";
import { FaGithubAlt, FaLinkedinIn } from "react-icons/fa";
import { HiMail, HiOutlineDocumentDownload } from "react-icons/hi";
import { Loader2, Moon, Pause, Sun, Volume2, X } from "lucide-react";
import { useMediaQuery } from "@custom-react-hooks/use-media-query";
import { useTheme } from "next-themes";
import useVoiceIntro, { primeVoiceIntro } from "@/lib/useVoiceIntro";

interface InteractiveMeshCanvasProps {

  className?: string;
  // Canvas props
  backgroundColor?: string;
  textColor?: string;
  // Grid props
  gridSize?: number;
  gridDivisions?: number;
  gridOpacity?: number;
  // Cube props
  cubeSize?: number;
  cubeColor?: string;
  rollOverColor?: string;
  rollOverOpacity?: number;
  // Camera props
  cameraPosition?: { x: number; y: number; z: number };
  // Controls props
  enablePan?: boolean;
  enableZoom?: boolean;
  enableRotate?: boolean;
  // Initial cubes
  initialCubesCount?: number;
}

const InteractiveMeshCanvas = ({
  className = "h-full w-full",
  // Canvas props
  backgroundColor = "#1C1C22",
  textColor = "#7A200B",
  // Grid props
  gridSize = 1000,
  gridDivisions = 20,
  gridOpacity = 0.3,
  // Cube props
  cubeSize = 50,
  cubeColor = "#7A200B",
  rollOverColor = "#7A200B",
  rollOverOpacity = 0.1,
  // Camera props
  cameraPosition = { x: 500, y: 500, z: 800 },
  // Controls props
  enablePan = false,
  enableZoom = true,
  enableRotate = true,
  // Initial cubes
  initialCubesCount = 4,
}: InteractiveMeshCanvasProps) => {
  const containerRef = useRef < HTMLDivElement > (null);
  const rendererRef = useRef < THREE.WebGLRenderer | null > (null);
  const sceneRef = useRef < THREE.Scene | null > (null);
  const cameraRef = useRef < THREE.PerspectiveCamera | null > (null);
  const raycasterRef = useRef < THREE.Raycaster | null > (null);
  const pointerRef = useRef < THREE.Vector2 | null > (null);
  const rollOverMeshRef = useRef < THREE.Mesh | null > (null);
  const planeRef = useRef < THREE.Mesh | null > (null);
  const objectsRef = useRef < THREE.Object3D[] > ([]);
  const isShiftDownRef = useRef(false);
  const cubeGeoRef = useRef < THREE.BoxGeometry | null > (null);
  const cubeMaterialRef = useRef < THREE.MeshLambertMaterial | null > (null);
  const animationIdRef = useRef < number | null > (null);

  // Memoize props to prevent unnecessary re-renders
  const memoizedProps = useMemo(
    () => ({
      backgroundColor,
      textColor,
      gridSize,
      gridDivisions,
      gridOpacity,
      cubeSize,
      cubeColor,
      rollOverColor,
      rollOverOpacity,
      cameraPosition,
      enablePan,
      enableZoom,
      enableRotate,
      initialCubesCount,
    }),
    [
      backgroundColor,
      textColor,
      gridSize,
      gridDivisions,
      gridOpacity,
      cubeSize,
      cubeColor,
      rollOverColor,
      rollOverOpacity,
      cameraPosition,
      enablePan,
      enableZoom,
      enableRotate,
      initialCubesCount,
    ],
  );

  useEffect(() => {
    if (!containerRef.current) return;

    // Clean up any existing renderer elements
    const container = containerRef.current;
    const existingCanvas = container.querySelector("canvas");
    if (existingCanvas) {
      container.removeChild(existingCanvas);
    }

    // Initialize Three.js scene
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      1,
      10000,
    );
    camera.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
    camera.lookAt(0, 0, 0);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(backgroundColor);

    // Roll-over helpers
    const rollOverGeo = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
    const rollOverMaterial = new THREE.MeshBasicMaterial({
      color: rollOverColor,
      opacity: rollOverOpacity,
      transparent: true,
    });
    const rollOverMesh = new THREE.Mesh(rollOverGeo, rollOverMaterial);
    rollOverMesh.visible = false; // Initially invisible
    scene.add(rollOverMesh);

    // Cubes
    const cubeGeo = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
    const cubeMaterial = new THREE.MeshLambertMaterial({
      color: cubeColor,
    });

    // Grid
    const gridHelper = new THREE.GridHelper(
      gridSize,
      gridDivisions,
      "#000000", // center lines
      "#777777", // grid lines
    );
    gridHelper.material.opacity = gridOpacity;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Invisible plane for raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const geometry = new THREE.PlaneGeometry(gridSize, gridSize);
    geometry.rotateX(-Math.PI / 2);

    const plane = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({
        visible: false,
        transparent: true,
        opacity: 0,
      }),
    );
    scene.add(plane);

    const objects: THREE.Object3D[] = [plane];

    // Lights
    const ambientLight = new THREE.AmbientLight(0x606060, 3);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
    directionalLight.position.set(1, 0.75, 0.5).normalize();
    scene.add(directionalLight);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Get container dimensions
    const containerWidth = container.clientWidth || window.innerWidth;
    const containerHeight = container.clientHeight || window.innerHeight;

    renderer.setSize(containerWidth, containerHeight);

    container.appendChild(renderer.domElement);

    // render function for controls and interactions
    const render = () => {
      renderer.render(scene, camera);
    };

    // OrbitControls for click-and-drag rotation
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = enablePan;
    controls.enableZoom = enableZoom;
    controls.enableRotate = enableRotate;
    controls.addEventListener("change", render);

    // Store refs
    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    raycasterRef.current = raycaster;
    pointerRef.current = pointer;
    rollOverMeshRef.current = rollOverMesh;
    planeRef.current = plane;
    objectsRef.current = objects;
    cubeGeoRef.current = cubeGeo;
    cubeMaterialRef.current = cubeMaterial;

    // Event handlers
    const onPointerMove = (event: PointerEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(objects, false);

      if (intersects.length > 0) {
        const intersect = intersects[0];
        rollOverMesh.position.copy(intersect.point).add(intersect.face!.normal);
        rollOverMesh.position
          .divideScalar(cubeSize)
          .floor()
          .multiplyScalar(cubeSize)
          .addScalar(cubeSize / 2);

        rollOverMesh.visible = true; // Show when hovering over grid
        render();
      } else {
        rollOverMesh.visible = false; // Hide when not hovering over grid
        render();
      }
    };

    let downClientX = 0;
    let downClientY = 0;

    const onPointerDown = (event: PointerEvent) => {
      downClientX = event.clientX;
      downClientY = event.clientY;
    };

    // Clicks resolve on pointerup so orbit-dragging doesn't spawn cubes
    const onPointerUp = (event: PointerEvent) => {
      if (
        Math.hypot(
          event.clientX - downClientX,
          event.clientY - downClientY,
        ) > 6
      ) {
        return; // was an orbit drag, not a click
      }

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(objects, false);
      if (intersects.length === 0) return;

      const intersect = intersects[0];

      if (isShiftDownRef.current) {
        // Delete cube
        if (intersect.object !== plane) {
          scene.remove(intersect.object);
          objects.splice(objects.indexOf(intersect.object), 1);
        }
      } else {
        // Create cube
        const voxelPos = intersect.point
          .clone()
          .add(intersect.face!.normal);
        voxelPos
          .divideScalar(cubeSize)
          .floor()
          .multiplyScalar(cubeSize)
          .addScalar(cubeSize / 2);

        const voxel = new THREE.Mesh(cubeGeo, cubeMaterial);
        voxel.position.copy(voxelPos);
        scene.add(voxel);
        objects.push(voxel);
      }

      render();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.keyCode === 16) {
        isShiftDownRef.current = true;
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.keyCode === 16) {
        isShiftDownRef.current = false;
      }
    };

    const onWindowResize = () => {
      const container = containerRef.current;
      if (!container) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      camera.aspect = containerWidth / containerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerWidth, containerHeight);
      render();
    };

    // Add event listeners
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    window.addEventListener("resize", onWindowResize);

    // Add initial cubes at random positions
    for (let i = 0; i < initialCubesCount; i++) {
      const voxel = new THREE.Mesh(cubeGeo, cubeMaterial);
      const xIndex = Math.floor(Math.random() * 20) - 10;
      const zIndex = Math.floor(Math.random() * 20) - 10;
      voxel.position.set(
        xIndex * cubeSize + cubeSize / 2,
        cubeSize / 2,
        zIndex * cubeSize + cubeSize / 2,
      );
      scene.add(voxel);
      objects.push(voxel);
    }

    // Initial render
    render();

    // Cleanup function
    return () => {
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onWindowResize);

      // dispose OrbitControls
      controls.dispose();

      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }

      // Remove the renderer element from DOM
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }

      renderer.dispose();
      cubeGeo.dispose();
      cubeMaterial.dispose();
      rollOverGeo.dispose();
      rollOverMaterial.dispose();
      geometry.dispose();
    };
  }, [memoizedProps]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    />
  );
};

// Shared "front page" stack — identical on mobile layout and desktop reveal overlay
const ProfileStack = ({ large = false }: { large?: boolean }) => (
  <>
    <span className="font-mono text-sm text-[var(--p-text-secondary)] mb-1">
      Hello, I&apos;m
    </span>
    <h1
      className={`font-mono ${
        large ? "text-5xl" : "text-4xl"
      } font-bold text-[var(--p-text-primary)] leading-tight mb-5`}
    >
      Ahmad Ali <span className="text-red-600">Javed</span>
    </h1>

    {/* Profile photo — rounded square */}
    <div
      className={`mb-5 ${
        large ? "h-56 w-48" : "h-44 w-40"
      } rounded-2xl overflow-hidden border border-[var(--p-card-border)] shadow-[0_0_20px_rgba(220,38,38,0.15)]`}
    >
      <img
        src="/Ahmad_ali_profile.png"
        alt="Ahmad Ali Javed"
        className="h-full w-full object-cover object-top"
      />
    </div>

    {/* Red divider */}
    <div className="w-14 h-px bg-red-700 mb-3" />

    {/* I'm a [role] */}
    <p className="font-mono text-base text-[var(--p-text-secondary)] mb-1">
      I&apos;m a
    </p>
    <div
      className={`font-mono ${
        large ? "text-2xl" : "text-xl"
      } font-bold text-red-600 mb-5`}
    >
      <TextLoop>
        <span>Product Engineer</span>
        <span>Software Engineer</span>
        <span>ML Engineer</span>
      </TextLoop>
    </div>

    {/* Bio */}
    <p
      className={`${
        large ? "text-base max-w-sm" : "text-sm max-w-xs"
      } text-[var(--p-text-secondary)] leading-snug mb-8 px-2`}
    >
      Software &amp; product engineer and Data Science student at NUST SEECS,
      building AI products, computer vision systems and cloud deployments.
    </p>
  </>
);

const Skiper36 = () => {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = (resolvedTheme ?? "dark") !== "light";
  const [voiceState, toggleVoiceIntro] = useVoiceIntro();
  const [profileRevealed, setProfileRevealed] = useState(false);

  useEffect(() => {
    if (!profileRevealed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileRevealed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [profileRevealed]);

  // Auto-start voice intro (falls back to first user interaction if blocked)
  useEffect(() => {
    primeVoiceIntro();
  }, []);

  // Canvas colors adapt to theme
  const canvasBg = isDark ? "#141414" : "#e3ddd6";
  const canvasCubeColor = isDark ? "#666666" : "#9c9490";
  const canvasRollOver = isDark ? "#000000" : "#5c5650";

  // ── Mobile: compact centered layout ──────────────────────────────────────
  if (isMobile) {
    return (
      <div
        className="relative flex flex-col items-center justify-center min-h-full w-full px-6 py-8 text-center"
        style={{ backgroundColor: "var(--p-bg-primary)" }}
      >
        {/* Theme toggle — top-right */}
        <button
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Hello, I'm + Name + Photo + Role + Bio (shared stack) */}
        <ProfileStack />

        {/* Social icon row */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={toggleVoiceIntro}
            aria-label={voiceState === "playing" ? "Pause voice intro" : "Play voice intro"}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-red-600 text-red-600 bg-[var(--p-card-bg)] hover:bg-red-600 hover:text-white transition-colors"
          >
            {voiceState === "loading" ? (
              <Loader2 size={20} className="animate-spin" />
            ) : voiceState === "playing" ? (
              <Pause size={20} />
            ) : (
              <Volume2 size={20} />
            )}
          </button>
          <a
            href="https://github.com/Ahmad3752"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <FaGithubAlt size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/ahmad-ali-javed"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <FaLinkedinIn size={20} />
          </a>
          <a
            href="mailto:ajaved.bsds23seecs@seecs.edu.pk"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <HiMail size={20} />
          </a>
          <a
            href="/ahmad_ali_.pdf"
            download="Ahmad-Ali-Javed-CV.pdf"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)]"
          >
            <HiOutlineDocumentDownload size={20} />
          </a>
        </div>

        {/* CTA button */}
        <button
          onClick={() =>
            window.scrollBy({ top: window.innerHeight, behavior: "smooth" })
          }
          className="mb-8 px-7 py-2.5 border border-red-600 text-red-600 font-mono text-sm rounded-sm hover:bg-red-600 hover:text-white transition-colors"
        >
          Explore My Work
        </button>

        {/* Scroll Down indicator */}
        <motion.div
          className="flex flex-col items-center gap-1 opacity-40 pointer-events-none"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--p-text-muted)]">
            Scroll Down
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="text-[var(--p-text-muted)]"
          >
            <path
              d="M7 1v12M1 7l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    );
  }

  // ── Desktop: original layout (unchanged) ─────────────────────────────────
  return (
    <div
      className="relative flex h-full w-full flex-col justify-end overflow-hidden text-[var(--p-text-primary)]"
      style={{ backgroundColor: "var(--p-bg-wrapper)" }}
    >
      {/* Name card */}
      <div
        className="
          absolute left-4 md:left-8 top-20 z-10 pl-4 md:pl-6
          rounded-sm
          bg-black/10
          px-3 py-2
          font-mono text-2xl sm:text-4xl md:text-6xl text-[#FFF]
          backdrop-blur-sm
          border border-[var(--p-card-border)]
          border-l-[5px] border-l-red-700
          shadow-[0_0_20px_rgba(220,38,38,0.15)]
        "
      >
        <span className="block">Hello, I&apos;m</span>
        <span className="block">Ahmad Ali Javed</span>
      </div>

      {/* Role card */}
      <div
        className="
          absolute left-4 md:left-8 top-36 sm:top-48 md:top-60 z-10 pl-4 md:pl-6
          rounded-sm
          bg-black/10
          px-3 py-2
          font-mono text-xl sm:text-2xl md:text-4xl text-[#FFF]
          backdrop-blur-sm
          border border-[var(--p-card-border)]
          border-l-[5px] border-l-red-700
          shadow-[0_0_20px_rgba(220,38,38,0.15)]
        "
      >
        I&apos;m a <span className="mx-2 text-red-600 font-bold">|</span>
        <TextLoop className="font-mono text-xl sm:text-2xl md:text-4xl">
          <span>Product Engineer</span>
          <span>Software Engineer</span>
          <span>ML Engineer</span>
        </TextLoop>
      </div>

      {/* Desktop cube instructions */}
      <div className="hidden md:block absolute right-8 top-20 z-10 rounded-sm bg-black/10 px-3 py-2 font-mono text-sm text-[#FFD700] backdrop-blur-sm">
        <strong>Click</strong>: add cube <strong>Shift + Click</strong>: remove
        cube
      </div>

      {/* Background — canvas */}
      <div className="absolute top-0 h-full w-full">
        <InteractiveMeshCanvas
          backgroundColor={canvasBg}
          textColor="#ffffff/50"
          cubeColor={canvasCubeColor}
          rollOverColor={canvasRollOver}
          cubeSize={30}
          gridSize={800}
          initialCubesCount={8}
          enablePan={true}
          enableZoom={false}
          enableRotate={true}
        />

        {/* Meet Ahmad — opens the profile reveal */}
        <motion.button
          onClick={() => setProfileRevealed(true)}
          className="absolute right-6 top-1/2 z-10 flex -translate-y-1/2 cursor-pointer items-center gap-3 rounded-sm border border-[var(--p-card-border)] border-l-[3px] border-l-red-600 bg-black/10 px-5 py-3.5 font-mono text-base text-[#FFD700] backdrop-blur-sm shadow-[0_0_24px_rgba(220,38,38,0.2)]"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.96 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
          </span>
          Meet Ahmad
        </motion.button>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-2/3 w-full" />

      {/* Footer */}
      <div className="z-90 absolute bottom-6 flex w-full flex-col items-center justify-center gap-5 text-[var(--p-text-secondary)]">
        <div className="relative">
          <FloatingActions />
        </div>
        <p className="max-w-3xl text-center text-sm md:text-xl leading-snug bg-black/10 px-4 md:px-0 text-[#a4a4a4]">
          Software &amp; product engineer and Data Science student at NUST SEECS.
          I work on Imagine Computer, ImagineArt&apos;s AI app builder, and I&apos;m
          building AquaPense, a computer-vision fish feeder, as my final year project.
        </p>
        <p className="max-w-2xl text-center text-xs md:text-sm leading-relaxed px-4 md:px-0 text-[#a4a4a4]">
          I work across the stack: React and TypeScript front ends, Python and
          FastAPI back ends, computer vision models, and AWS deployments with
          Docker, Kubernetes and CI/CD.
        </p>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center gap-1 opacity-40 pointer-events-none"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest">
            scroll
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="text-[#a4a4a4]"
          >
            <path
              d="M7 1v12M1 7l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      {/* Profile reveal overlay (triggered by clicking the special cube) */}
      <AnimatePresence>
        {profileRevealed && (
          <motion.div
            key="profile-reveal"
            className="absolute inset-0 z-[200] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div
              className={`absolute inset-0 backdrop-blur-md ${
                isDark ? "bg-black/60" : "bg-white/70"
              }`}
            />

            <button
              onClick={() => setProfileRevealed(false)}
              aria-label="Close profile view"
              className="absolute right-6 top-6 z-20 flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--p-card-border)] bg-[var(--p-card-bg)] text-[var(--p-text-primary)] hover:border-red-600 hover:text-red-600 transition-colors"
            >
              <X size={18} />
            </button>

            <motion.div
              className="relative flex flex-col items-center text-center"
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 12, opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <ProfileStack large />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Skiper36 };
