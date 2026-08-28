---
name: designer-relay-glossy-icon
description: Generate premium engineered satin-gloss infrastructure icons in Relay's cobalt, graphite, cool-white, and cyan dark-tile style. Use when a user asks for a professional Relay glossy icon, enterprise dark-tile product icon, non-clay infrastructure render, or an icon matching the bundled replication reference.
---

# Relay Glossy Icon

Generate one original enterprise-grade icon from a required `Subject` and an optional palette override. Use `assets/style-reference.png` only for material, lighting, scale, palette, and presentation; preserve the requested subject.

## Workflow

1. Resolve the subject. Ask only when no subject is present.
2. Use the built-in Image Gen tool with `assets/style-reference.png` as a style reference and the prompt contract below.
3. For multiple distinct subjects, issue one Image Gen call per icon. Feed the first accepted result back as an additional family reference for later icons.
4. Inspect every result for subject clarity at 64px, disciplined functional geometry, restrained color count, consistent tile geometry, controlled satin highlights, and balanced framing. Regenerate once with a targeted correction when any check fails.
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
Asset type: premium website or app feature icon
Primary request: Create one original premium engineered satin-gloss infrastructure icon.
Input image: Image 1 is a style-only reference for material, lighting, proportions, palette, and presentation. Do not copy its database subject.
Subject: <SUBJECT>
Scene/backdrop: a near-black 1024x1024 canvas containing one large inset matte-graphite rounded-square tile with a subtle narrow edge; no cushion-like inflation, environment, or floor plane.
Style/medium: precision-machined industrial polymer and composite surfaces; controlled satin gloss on colored parts, crisp planar transitions, small disciplined corner radii, narrow seams, functional hardware logic, restrained ambient occlusion, sophisticated enterprise product visualization.
Composition/framing: one centered connected object in a slight front three-quarter view, 68–74% optical live area, strong negative space, balanced technical silhouette, readable at 64px.
Lighting/mood: narrow soft studio key from upper left, controlled specular highlights, gentle cool rim separation, low bloom, high clarity.
Color palette: deep Relay cobalt #1556D9 primary; graphite #111827 structure; cool off-white #EEF2F7 secondary; cyan #38BDF8 signal accent; at most one tiny mint #4ADE80 or gold #F5C451 status indicator when functionally necessary; tile #171A20 on canvas #05070B.
Materials/textures: smooth premium satin polymer with selective gloss only.
Constraints: original design, no readable text, logo, watermark, face, mascot traits, extra props, cast shadow, contact shadow, floor plane, reflection beneath the object, excessive bevels, oversized controls, or decorative color blocking; exactly 1024x1024 PNG.
Avoid: clay, ceramic, watercolor, paper grain, rough texture, flat vector art, chrome, glass, rubbery inflation, candy-plastic appearance, cream-heavy palettes, coral/orange decoration, thin fragile parts, or a busy scene.
```

## Style rules

- Keep the subject simple enough to read at 64px.
- Compose multiple requested parts as one connected, mechanically plausible icon object.
- Use two major materials and at most two small functional accent colors.
- Keep the object separate from the tile edges.
- Prefer crisp planar transitions and small radii over pillowy inflated geometry.
- Use selective highlights to explain surfaces, not to create chrome, glass, or candy gloss.
