---
name: designer-relay-watercolor-icon
description: Generate hand-painted watercolor and gouache infrastructure icons in Relay's powder-blue, cobalt, warm-ivory, and golden-yellow palette on black. Use when a user asks for a Relay watercolor icon, editorial painted database symbol, blue-and-gold gouache infrastructure art, or an icon matching the bundled painted replication reference.
---

# Relay Watercolor Icon

Generate one original icon from a required `Subject` and an optional palette override. Use `assets/style-reference.png` only for medium, texture, scale, palette, and black-background presentation; preserve the requested subject.

## Workflow

1. Resolve the subject. Ask only when no subject is present.
2. Use the built-in Image Gen tool with `assets/style-reference.png` as a style reference and the prompt contract below.
3. For multiple distinct subjects, issue one Image Gen call per icon. Feed the first accepted result back as an additional family reference for later icons.
4. Inspect every result for subject clarity at 64px, consistent optical scale, genuine watercolor texture, a clean black backdrop, and no glossy or clay rendering. Regenerate once with a targeted correction when any check fails.
5. Export each accepted PNG:

```bash
bash "<THIS_SKILL_DIR>/scripts/export-icon.sh" \
  --subject "<SUBJECT>" \
  --source "<GENERATED_PNG_PATH>"
```

6. Finish only after the exporter confirms a 1024×1024 PNG in the active project's `./assets/` directory. Report the final path and prompt.

## Prompt contract

```text
Use case: stylized-concept
Asset type: editorial watercolor website or app feature icon
Primary request: Create one original hand-painted infrastructure icon.
Input image: Image 1 is a style-only reference for medium, pigment texture, proportions, palette, and presentation. Do not copy its database subject.
Subject: <SUBJECT>
Scene/backdrop: pure solid black #000000 extending to every edge; no painted tile, frame, environment, or floor plane.
Style/medium: hand-painted watercolor and gouache, soft pigment blooms, subtle cold-pressed paper texture inside the object, delicate darker-blue edge definition, controlled irregularity, professional editorial icon quality.
Composition/framing: one isolated centered object or coherent object group, front-facing or slight three-quarter view, compact silhouette, generous padding, same optical scale as the reference, readable at 64px.
Lighting/mood: soft painted value separation rather than rendered lighting; calm, crafted, technical.
Color palette: powder blue, cobalt blue, warm ivory, and small golden-yellow details. Add no other hue unless the user explicitly requests it.
Constraints: original design, no readable text, letters, numbers, logo, watermark, extra props, cast shadow, reflection, scenery, or visible paper rectangle; exactly 1024x1024 PNG.
Avoid: clay, plastic, enamel gloss, 3D rendering, vector-flat finish, photorealism, neon cyan, purple, red, green, busy scenes, and thin cables.
```

## Style rules

- Keep the silhouette simple enough to read at 64px.
- Use one subject or one tightly connected group, never a full scene.
- Preserve visible watercolor variation inside the object while keeping edges controlled.
- Keep blue dominant and gold functional, not decorative.
- Maintain generous black negative space around the object.
