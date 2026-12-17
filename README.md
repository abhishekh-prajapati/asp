# ASP — Interactive 3D Hero Website

Built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + Three.js (`@react-three/fiber` & `@react-three/drei`) + Framer Motion**.

## Run Locally

```bash
npm install
npm run dev
```

Build for production (outputs a MilesWeb-ready `dist/` folder):

```bash
npm run build
npm run preview
```

## 3D Hero Sculpture Structure

All colors, geometry dimensions, positions, rotations, and animation parameters live in one config file:

- `src/components/sculpture/config.ts` — Centralized palette (`#f0f1f3`, `#ecebe8`, `#14356a`), camera, transforms, and motion timings.
- `src/components/sculpture/SculptureCanvas.tsx` — Responsive `16:9` WebGL canvas (`dpr={[1, 2]}`, ACES Filmic tone mapping, sRGB, antialiasing, lazy-loaded scene).
- `src/components/sculpture/Scene.tsx` — Custom softbox `<Environment>`, `<ContactShadows>`, damped mouse parallax (max ~8°), 1.5s intro assembly, and `prefers-reduced-motion` support.
- `src/components/sculpture/GlassCube.tsx` — Frosted blue-tinted glass cube (`MeshPhysicalMaterial` transmission).
- `src/components/sculpture/Ring.tsx` — Interlocking beveled flat cylindrical bands (off-white matte & navy metallic).
- `src/components/sculpture/Block.tsx` — Matte ceramic `RoundedBox` blocks.
- `src/components/sculpture/Sphere.tsx` — Glossy metallic navy & matte off-white spheres.
- `src/components/sculpture/GlassPanel.tsx` — Thin rounded-corner frosted glass plates.

## Transparent Canvas Mode

To blend the 3D sculpture directly over any custom page background (e.g., `#f2f2f2` or a gradient):

```tsx
<SculptureCanvas transparent />
```

This enables WebGL alpha (`gl={{ alpha: true }}`) and omits the solid `#f0f1f3` scene background color.

## Exporting a Static High-Res PNG

`preserveDrawingBuffer: true` is already enabled in `SculptureCanvas.tsx`. To export a crisp PNG directly from the browser DevTools Console:

```js
const canvas = document.querySelector('canvas');
const link = document.createElement('a');
link.download = 'asp-hero-sculpture.png';
link.href = canvas.toDataURL('image/png');
link.click();
```

*(Combine with `<SculptureCanvas transparent />` to export a transparent-background PNG.)*
