"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { llToVec3, ryOf, rxOf } from "@/lib/globe/coordinates";
import { studioLocations, studioConnections, globeTour } from "@/content/studioLocations";

const EARTH_TEXTURE = "https://unpkg.com/three-globe/example/img/earth-night.jpg";
const R = 1.6;
const LINGER = 3000;
const FOCUS_ZOOM = 0.7;
const ZOOM_FAR = 6.2;
const ZOOM_NEAR = 3.8;

export default function InteractiveGlobe() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const overlay = overlayRef.current;
    const loaderEl = loaderRef.current;
    const hintEl = hintRef.current;
    const zoomEl = zoomRef.current;
    if (!canvas || !wrap || !overlay || !zoomEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      wrap.setAttribute("data-webgl", "failed");
      if (loaderEl) loaderEl.textContent = "Globe indisponible sur cet appareil.";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.35, 5.2);
    scene.add(new THREE.AmbientLight(0x8899bb, 0.95));
    const dir = new THREE.DirectionalLight(0x88ccff, 1.05);
    dir.position.set(3, 2, 4);
    scene.add(dir);

    const globe = new THREE.Group();
    scene.add(globe);

    // --- parcours (waypoints) recentrage longitude + latitude + zoom ---
    const byId = (id: string) => studioLocations.find((l) => l.id === id)!;
    const legs = globeTour.map((w) => {
      const loc = byId(w.id);
      return { toY: ryOf(loc.longitude), toX: rxOf(loc.latitude), dwell: w.dwell, focus: w.focus };
    });
    globe.rotation.x = legs[0].toX;
    globe.rotation.y = legs[0].toY;

    // atmosphère
    const atmGeo = new THREE.SphereGeometry(R * 1.16, 48, 48);
    const atmMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: { c: { value: new THREE.Color(0x00b6ff) } },
      vertexShader: "varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader: "varying vec3 vN;uniform vec3 c;void main(){float i=pow(0.7-dot(vN,vec3(0,0,1.0)),2.2);gl_FragColor=vec4(c,i*0.9);}",
    });
    scene.add(new THREE.Mesh(atmGeo, atmMat));

    // terre
    const earthGeo = new THREE.SphereGeometry(R, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({ color: 0x0a1626, emissive: 0x0a1a2e, emissiveIntensity: 0.6, shininess: 6, specular: 0x0f2035 });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    globe.add(earth);
    const texLoader = new THREE.TextureLoader();
    texLoader.crossOrigin = "anonymous";
    texLoader.load(
      EARTH_TEXTURE,
      (tex) => {
        earthMat.map = tex;
        earthMat.emissiveMap = tex;
        earthMat.emissive = new THREE.Color(0x99bbff);
        earthMat.emissiveIntensity = 1.15;
        earthMat.color = new THREE.Color(0x33415a);
        earthMat.needsUpdate = true;
        if (loaderEl) loaderEl.style.display = "none";
      },
      undefined,
      () => {
        if (loaderEl) {
          loaderEl.textContent = "Texture indisponible — mode sombre";
          window.setTimeout(() => { if (loaderEl) loaderEl.style.display = "none"; }, 1200);
        }
      }
    );

    // marqueurs + fiches DOM
    type MarkerData = { loc: (typeof studioLocations)[number]; open: boolean; hideAt: number; halo: THREE.Mesh; card: HTMLDivElement };
    const markerGroup = new THREE.Group();
    globe.add(markerGroup);
    const markers: THREE.Mesh[] = [];
    studioLocations.forEach((loc) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 16), new THREE.MeshBasicMaterial({ color: 0x00e5ff }));
      m.position.copy(llToVec3(loc.latitude, loc.longitude, R * 1.01));
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), new THREE.MeshBasicMaterial({ color: 0x00b6ff, transparent: true, opacity: 0.28 }));
      m.add(halo);
      const card = document.createElement("div");
      card.className = "globe-loc-card";
      card.innerHTML =
        '<div style="display:flex;align-items:center;gap:10px"><span style="width:32px;height:32px;border-radius:8px;border:1px solid rgba(0,229,255,.4);display:flex;align-items:center;justify-content:center;color:#00E5FF;font-size:.95rem;background:rgba(0,182,255,.08);flex:none">◉</span>' +
        '<h4 style="font-family:var(--font-orbitron);font-size:.76rem;letter-spacing:.05em;display:flex;align-items:center;gap:7px;color:#F5F7FA"><span style="width:6px;height:6px;border-radius:50%;background:#00E5FF;box-shadow:0 0 8px #00E5FF"></span>' + loc.region + "</h4></div>" +
        '<div style="color:#AEB7C4;font-size:.8rem;margin-top:9px">' + loc.cities + "</div>" +
        '<div style="margin-top:7px;font-size:.72rem;color:#00E5FF;font-family:var(--font-orbitron);letter-spacing:.05em">' + loc.role + "</div>";
      overlay.appendChild(card);
      m.userData = { loc, open: false, hideAt: 0, halo, card } as MarkerData;
      markerGroup.add(m);
      markers.push(m);
    });

    // arcs
    const arcGroup = new THREE.Group();
    globe.add(arcGroup);
    const arcs: THREE.Line[] = [];
    studioConnections.forEach(([a, b]) => {
      const la = byId(a), lb = byId(b);
      const va = llToVec3(la.latitude, la.longitude, R), vb = llToVec3(lb.latitude, lb.longitude, R);
      const mid = va.clone().add(vb).multiplyScalar(0.5);
      const lift = 1 + va.distanceTo(vb) * 0.35;
      mid.normalize().multiplyScalar(R * lift);
      const curve = new THREE.QuadraticBezierCurve3(va, mid, vb);
      const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.3 }));
      line.userData = { a, b } as { a: string; b: string; dot?: THREE.Mesh };
      arcGroup.add(line);
      arcs.push(line);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.9 }));
      dot.userData = { curve, t: Math.random() };
      arcGroup.add(dot);
      (line.userData as { dot?: THREE.Mesh }).dot = dot;
    });

    // --- interaction ---
    const ray = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    let dragging = false, hovered: THREE.Mesh | null = null, isGlobeHover = false;
    let last = { x: 0, y: 0 };
    let userZ = 5.2;
    let legIndex = 0, legFromY = legs[0].toY, legFromX = legs[0].toX, legStart = performance.now(), legDur = 1, dwellUntil = 0, dwellDone = false;
    const legDuration = (from: number, to: number) => Math.max(500, (Math.abs(to - from) / 0.22) * 1000);
    legDur = legDuration(legFromY, legs[0].toY);

    const setPtr = (e: MouseEvent | Touch) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    };
    const hideHint = () => { if (hintEl) hintEl.style.opacity = "0"; };
    const onDown = (e: MouseEvent | TouchEvent) => {
      dragging = true; canvas.classList.add("dragging");
      const p = "touches" in e ? e.touches[0] : e;
      last = { x: p.clientX, y: p.clientY }; hideHint();
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      const p = "touches" in e ? e.touches[0] : e;
      setPtr(p);
      if (dragging) {
        const dx = p.clientX - last.x, dy = p.clientY - last.y;
        last = { x: p.clientX, y: p.clientY };
        globe.rotation.y += dx * 0.005;
        globe.rotation.x = Math.max(-0.55, Math.min(0.9, globe.rotation.x + dy * 0.005));
      }
    };
    const onUp = () => { dragging = false; canvas.classList.remove("dragging"); };
    const applyZoom = () => { userZ = ZOOM_FAR - (Number(zoomEl.value) / 100) * (ZOOM_FAR - ZOOM_NEAR); };

    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    canvas.addEventListener("touchstart", onDown, { passive: true });
    canvas.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
    wrap.addEventListener("mouseenter", () => { isGlobeHover = true; });
    wrap.addEventListener("mouseleave", () => { isGlobeHover = false; });
    zoomEl.addEventListener("input", applyZoom);
    applyZoom();

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", resize);
    resize();

    const updateCards = (now: number) => {
      markers.forEach((m) => {
        const d = m.userData as MarkerData;
        if (d.open && d.hideAt && now > d.hideAt) d.open = false;
        if (!d.open) { d.card.classList.remove("show"); return; }
        const world = m.getWorldPosition(new THREE.Vector3());
        const camDir = world.clone().sub(camera.position).normalize();
        const facing = world.clone().normalize().dot(camDir);
        if (facing > 0.12) { d.card.classList.remove("show"); return; }
        const proj = world.clone().project(camera);
        const r = canvas.getBoundingClientRect();
        let x = (proj.x * 0.5 + 0.5) * r.width + 14;
        let y = (-proj.y * 0.5 + 0.5) * r.height - 12;
        x = Math.max(6, Math.min(r.width - 218, x));
        y = Math.max(6, Math.min(r.height - 118, y));
        d.card.style.left = x + "px";
        d.card.style.top = y + "px";
        d.card.classList.add("show");
      });
    };

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const now = performance.now();

      if (!reduce) {
        const leg = legs[legIndex];
        if (dragging) {
          legFromY = globe.rotation.y; legFromX = globe.rotation.x; legStart = now; legDur = legDuration(legFromY, leg.toY);
        } else if (dwellUntil > now) {
          // pause à l'arrêt
        } else {
          const t = Math.min(1, (now - legStart) / legDur);
          const e = 0.5 - 0.5 * Math.cos(Math.PI * t);
          globe.rotation.y = legFromY + (leg.toY - legFromY) * e;
          globe.rotation.x = legFromX + (leg.toX - legFromX) * e;
          if (t >= 1) {
            if (leg.dwell > 0 && !dwellDone) { dwellUntil = now + leg.dwell; dwellDone = true; }
            else { legIndex = (legIndex + 1) % legs.length; legFromY = globe.rotation.y; legFromX = globe.rotation.x; legStart = now; legDur = legDuration(legFromY, legs[legIndex].toY); dwellUntil = 0; dwellDone = false; }
          }
        }
        const focusing = leg.focus && (dwellUntil > now || (now - legStart) / legDur > 0.55);
        const targetZ = userZ - (focusing ? FOCUS_ZOOM : 0);
        camera.position.z += (targetZ - camera.position.z) * 0.05;
      } else {
        camera.position.z += (userZ - camera.position.z) * 0.1;
      }

      if (markers.length) {
        ray.setFromCamera(ptr, camera);
        const hits = ray.intersectObjects(markers, false);
        let hit: THREE.Mesh | null = null;
        for (const h of hits) {
          const w = (h.object as THREE.Mesh).getWorldPosition(new THREE.Vector3());
          if (w.clone().normalize().dot(w.clone().sub(camera.position).normalize()) < 0.12) { hit = h.object as THREE.Mesh; break; }
        }
        if (hit !== hovered) {
          if (hovered) (hovered.userData as MarkerData).hideAt = now + LINGER;
          hovered = hit;
          if (hovered) { const d = hovered.userData as MarkerData; d.open = true; d.hideAt = 0; hideHint(); }
          canvas.style.cursor = hovered ? "pointer" : dragging ? "grabbing" : "grab";
        }
      }

      markers.forEach((m) => {
        const d = m.userData as MarkerData;
        m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, d.open ? 1.55 : 1, 0.2));
        (d.halo.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp((d.halo.material as THREE.MeshBasicMaterial).opacity, d.open ? 0.5 : 0.26, 0.15);
      });

      const base = isGlobeHover || hovered ? 0.6 : 0.3;
      arcs.forEach((line) => {
        const ud = line.userData as { a: string; b: string; dot?: THREE.Mesh };
        const lit = hovered && [ud.a, ud.b].includes((hovered.userData as MarkerData).loc.id);
        const mat = line.material as THREE.LineBasicMaterial;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, lit ? 0.85 : base, 0.08);
        const dot = ud.dot;
        if (dot) {
          const du = dot.userData as { curve: THREE.QuadraticBezierCurve3; t: number };
          if (!reduce) du.t = (du.t + dt * 0.12) % 1;
          dot.position.copy(du.curve.getPoint(du.t));
          (dot.material as THREE.MeshBasicMaterial).opacity = mat.opacity + 0.1;
        }
      });

      updateCards(now);
      renderer.render(scene, camera);
    };
    animate();
    const hintTimer = window.setTimeout(hideHint, 7000);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hintTimer);
      canvas.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      canvas.removeEventListener("touchstart", onDown);
      canvas.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
      zoomEl.removeEventListener("input", applyZoom);
      window.removeEventListener("resize", resize);
      overlay.innerHTML = "";
      renderer.dispose();
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((mm) => mm.dispose());
        else if (mat) mat.dispose();
      });
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative h-[min(62vw,600px)] min-h-[420px] w-full">
      <canvas ref={canvasRef} className="globe-canvas absolute inset-0 h-full w-full" aria-label="Globe interactif du réseau international de WASLE" />
      <div ref={overlayRef} className="pointer-events-none absolute inset-0 overflow-hidden" />
      <div ref={loaderRef} className="absolute inset-0 flex flex-col items-center justify-center gap-3 font-display text-xs tracking-widest text-mist">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-neon-cyan/20 border-t-neon-cyan" />
        Initialisation du globe…
      </div>
      <div ref={hintRef} className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 rounded-pill border border-titanium/70 bg-midnight/60 px-3.5 py-1.5 text-xs text-mist backdrop-blur transition-opacity duration-500">
        Faites tourner le globe pour explorer notre réseau
      </div>
      <div className="globe-zoom absolute bottom-3.5 left-3.5 z-10 flex items-center gap-2.5 rounded-pill border border-titanium/80 bg-midnight/70 px-3.5 py-2 backdrop-blur">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-neon-cyan" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.5" y2="16.5" />
        </svg>
        <input ref={zoomRef} type="range" min="0" max="100" defaultValue="42" aria-label="Niveau de zoom du globe" />
      </div>
    </div>
  );
}
