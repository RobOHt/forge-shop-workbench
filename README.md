# Forge CAM & Shop-Brain Workbench

Live demo: **https://roboht.github.io/forge-shop-workbench/**

An interactive engineering prototype built in **SolidJS + TypeScript + Three.js + Tailwind CSS** (matching Forge Automation's production frontend stack) directly from hands-on testing of [`www.forgejobshop.com`](https://www.forgejobshop.com) with OpenCASCADE `.step` models.

![3D Tool-Library DFM & CAM Workbench](docs/uat/01-cam-dfm-deep-pocket.png)

## What It Does

1. **3D Tool-Library DFM & Manual CAM:** Evaluates B-Rep CAD features (4 built-in presets plus client-side ISO-10303-21 `.step` upload) against Forge Automation's published [Standard Tool Library](https://www.forgejobshop.com/docs/tool-library) (3xD / 5xD / 8xD flat endmills, bull-nose endmills, 0.5–10 mm drills at 8xD, 0.0585"–0.5000" reamers, and M1.6–M12 3xD thread mills). Highlights 3xD pass, 5xD/8xD reach penalties, and unmachinable violations directly in Three.js, provides 1-click geometry auto-fix, auto-suggests metric threads from tap-drill diameters with explicit mismatch errors (instead of silent deselection), and includes a Fusion 360-style manual CAM operation editor with animated 3D toolpaths and Fanuc/Haas G-code export.
2. **Order -> Part -> Unit Live-Sync Floor:** Split-screen Shop Scheduler and CNC Cell Kiosk (`MILL-03 / Reserved RM-2`) sharing a typed `/sync` + pessimistic `/locks` state bus (`acquireLock`, `releaseLock`, and server preemption calling `document.activeElement.blur()`), plus serialized unit-level scrap/rework auto-splitting (`U1–U3 -> ISO Anodizing`, `U4 -> Scrapped -> U4-R1 Op 1 Roughing`, `U5 -> CMM Inspection`).
3. **Shop Brain Multi-Timescale Agents:** Three inspectable agent loops running over live shop telemetry and order queues — Watchdog (seconds–minutes), Schedule & SLA Auditor (hours, with human-in-the-loop Approve/Reject reschedule diffs), and Process Drift Analyst (days–weeks, comparing quoted vs actual cycle times across materials and tool classes) — with interactive fault injection.
4. **Live `forgejobshop.com` Product Audit & Verified Fixes:** Interactive before/after reproducers and minimal patches for firsthand bugs reproduced live on `forgejobshop.com` on 2026-12-21/22:
   - **Draft RFQ reload drops Part-Marking pricing (`utils-CUdZtUuC.js`):** `$214.18 -> $216.18 USD` before reload silently reverts to `$214.18 USD` on reload while `[✓] Request Part Marking` stays checked (`baseMarking` stays `0` from `K()`).
   - **Acetal density 41% underestimate (`finishes-HBOaNcBp.js`):** `acetal: 83e-5` (`0.83 g/cm³`) vs real POM `1.41 g/cm³` causes Qty 800 of an `80.19 cm³` bracket to ship `FREE` (`117.4 lb` computed vs `199.4 lb` real) while lighter ABS (`155.6 lb`) correctly triggers `$500.00 USD` heavy freight.
   - **Tool-library DFM blind spot:** `deep_pocket_dfm_test.step` (30 mm sharp-corner pocket, 1.5 × 18 mm slot exceeding `1/16"` 8xD reach, and Ø2.5 × 20 mm hole exceeding M3 3xD depth) received an instant `$208.15 USD` `PASS` quote with zero warnings.
   - **Envelope contradiction & signup fixes:** `/about` (`24" x 12" x 4"`) vs `/submit` (`24" x 14" x 4"`), SolidJS `classlists` typo on `/signup`, `+` subaddress email rejection, and mixed-case name mangling (`McDonald` -> `Mcdonald`).

## Screenshots (Live GitHub Pages UAT)

| 3D DFM & Auto-Fix | Manual CAM & G-Code |
| --- | --- |
| ![3D DFM](docs/uat/02-cam-dfm-autofix-and-cam.png) | ![3D Thread Annotator](docs/uat/03-thread-mismatch-explicit.png) |

| Order -> Part -> Unit Live-Sync | Shop Brain Agents | Live Audit & 24/24 Checks |
| --- | --- | --- |
| ![Live-Sync](docs/uat/04-live-sync-floor.png) | ![Shop Brain](docs/uat/05-shop-brain-agents.png) | ![Live Audit](docs/uat/06-live-audit-reproducers.png) |

## How It Was Tested

- **Static & Unit Verification:** `npm run typecheck` (`tsc --noEmit`, 0 errors) and `npm test` (`vitest run`: **42/42 passing** across `camAndDfm.test.ts` and `liveSyncAndAudit.test.ts`), plus **24/24** deterministic in-browser verification checks on the Audit tab.
- **Production Build:** `npm run build` (`vite build`) deployed to GitHub Pages (`https://roboht.github.io/forge-shop-workbench/`).
- **Live Browser UAT:** Exercised every tab, 3D WebGL viewport, 1-click Auto-Fix, M12-on-Ø5.0mm thread mismatch error, Manual CAM override + G-code generation, `.step` upload, Live-Sync lock preemption & Unit U4 scrap-and-split, Shop Brain fault injection & plan approval, and Draft Marking / Acetal reproducers against the live GitHub Pages URL with zero console or page errors.

## Local Development

```bash
npm install
npm run typecheck
npm test
npm run dev
```
