# v261 — native summon A / B / C
The owner chose SSR ancient temple A + UR celestial sanctum B. All-SR
10-pulls retain a complete cinematic, not a static instant list.

## Presentation
- One actual Three.js scene, with physical card thickness, alternating card
  arrivals, per-card grade-tinted illumination and existing card artwork.
  Mobile 3 columns × up to 4 rows; wide screens 5 × 2.
- SSR: ancient masonry, two independent bronze hinges and relief-textured
  leaves, camera approach, gate opening, real rig reveal, foreground short
  two-step planted-foot entrance, closer camera. Door/stone surface samples
  are from the approved A concept original; no concept character is used.
- UR: separate circular elevated sanctuary, annular paved stone, columns,
  cloud layers, light column and spiral, orbit and close-up.
- Ten existing approved companion GLBs and existing pose adapters are reused
  without replacing identities. Unsupported companions (or unavailable GLB)
  show the actual authored portrait explicitly identified as art, never an
  unrelated substitute model.
- Ordinary gear uses a physical hinged chest; exclusive gear uses a separate
  forge altar. Actual item art, ranks and outcomes remain authoritative.
- SR-only sample and SSR Elijah/UR Solomon free samples use the exact same
  renderer as a paid in-game draw (no grant or currency charge in samples).
- Nominal common 2.4s/3.7s, SSR 5.5s and UR 6.4s per earned high-tier result.
  Render time is capped per frame to avoid instantly skipping a scene if the
  device falls behind. A clearly accessible skip reveals settled results.
- Bounded render density, material-group static geometry merging, only one
  summon renderer, one active hero, one upcoming GLB fetch. Disposed on close,
  skip, context loss, reduced motion and visibility change. Existing
  authored background/sky art are distant mattes, not substitutes for the
  native geometry.

## Scope
No changes to the real roll, RNG, costs, rates, pity, inventory, equipment,
or backing data. No paid model creation. Real grants happen before the film;
no replay/skip path has access to a settlement callback. The browser bridge is
explicitly omitted from the synthetic battle worker's ambient I/O closure.
Previous rejected CSS/SVG cinema was not merged.

## Verification commands
- `scripts/test-summonStage261.py`: actual UI click with isolated test wallet
  and controlled draw samples (SR-only 10, SSR Elijah + UR Solomon actual
  mixed 10, normal/equipment and exclusive 1, replay, skip, no-WebGL,
  reduced motion). `SUMMON261_UR_ONLY=1` is a targeted final camera/free
  menu/fallback check. All sources are the actual hosted game entry.
- `node scripts/test-gearCore256.mjs`, `node scripts/test-exclusiveCore257.mjs`.
- Compare protected current v260 economic source byte-for-byte rather than the
  historical v243 snapshot, which was superseded by later equipment/UI work.
- Actual Chromium software WebGL screenshots are not measured physical iPhone
  FPS, temperature or speaker playback.
