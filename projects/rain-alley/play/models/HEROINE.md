# Alley heroine — heroine.glb

A rigged, animated, game-ready 3D heroine built with headless Blender 4.2.3. She replaces the protagonist in the rainy-alley Three.js game, who was built from primitives.
She is a tall, athletic adult woman with tan skin, visible abs, very long silver hair, an open oversized white long shirt over a white crop tank, black bike shorts, and bare feet.

## File
| | |
|---|---|
| File | `heroine.glb` (about 5.2 MB) |
| Units / axes | meters, Y-up (glTF). She faces **+Z** with her feet at y = 0 |
| Height | 1.75 m to the top of the skull (1.766 m including the hair) |
| Triangles | about 38.4k (body 25.1k, base hair 4.1k, hair cards 3.0k, shirt and sleeves 3.4k, tank 1.1k, shorts 0.9k, eyes, brows and lashes 0.7k) |
| Skeleton | 53 bones, UE-mannequin naming (`Root, pelvis, spine_01-03, neck_01, head, clavicle_l, upperarm_l, lowerarm_l, hand_l, fingers, thigh_l, calf_l, foot_l, ball_l` and the `_r` mirror), 4 influences per vertex, 1 skin |
| Textures | skin albedo 2k JPG (sRGB), baked muscle normal map 2k JPG (abs, quads, calves), hair 1k PNG and strand cards 512x2048 PNG (alpha MASK), eye, brow and lash textures, fabric weave normal 512 |
| Materials | `skin, eyes, brows, lashes, hair, hair_cards, shirt, tank, shorts` (metal-rough PBR). Hair, brows and lashes are `MASK` and double-sided. Shirt, tank and shorts are double-sided |

## Animation clips (24 fps source, in place)
| Clip | Loop | Duration | Source |
|---|---|---|---|
| `idle` | yes | 2.50 s | UAL Idle_Loop |
| `walk` | yes | 1.33 s | UAL Walk_Loop |
| `run` | yes | 0.92 s | UAL Jog_Fwd_Loop |
| `sprint` | yes | 0.67 s | UAL Sprint_Loop |
| `jump` | no | 2.96 s | UAL Jump_Start, a few airborne frames, then Jump_Land |
| `jump_start` / `jump_loop` / `jump_land` | no / yes / no | 1.33 / 2.50 / 1.25 s | UAL Jump_* |
| `roll` | no | 1.46 s | UAL Roll, used as the dodge (the hips travel; the root stays put) |
| `punch_jab` | no | 0.83 s | UAL Punch_Jab |
| `punch_cross` | no | 1.00 s | UAL Punch_Cross |
| `kick` | no | 1.08 s | Hand-keyed front snap kick on top of the fight stance (made in `build.py`) |
| `fight_idle` | no | 0.83 s | UAL Punch_Enter (goes into the guard stance) |
| `hit` | no | 0.33 s | UAL Hit_Chest |
| `death` | no | 2.38 s | UAL Death01 |

## Three.js loading
```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const gltf = await new GLTFLoader().loadAsync('assets/heroine.glb');
const hero = gltf.scene;                       // 1.75 m tall, faces +Z
hero.traverse(o => {
  if (!o.isMesh) return;
  o.castShadow = o.receiveShadow = true;
  o.frustumCulled = false;                    // skinned bounds don't follow the animation
  if (o.material.alphaTest > 0) o.material.alphaToCoverage = true;   // smoother hair-card edges with MSAA
});
scene.add(hero);

const mixer = new THREE.AnimationMixer(hero);
const clips = Object.fromEntries(gltf.animations.map(c => [c.name, c]));
const actions = Object.fromEntries(Object.entries(clips).map(([n, c]) => [n, mixer.clipAction(c)]));
for (const n of ['jump', 'jump_start', 'jump_land', 'roll', 'punch_jab', 'punch_cross', 'kick', 'hit', 'death', 'fight_idle']) {
  actions[n].setLoop(THREE.LoopOnce, 1); actions[n].clampWhenFinished = true;
}
let current = actions.idle.play();
function play(name, fade = 0.15) {
  const next = actions[name]; if (next === current) return;
  next.reset().fadeIn(fade).play(); current.fadeOut(fade); current = next;
}
// in the loop: mixer.update(dt);   e.g. play('run'), play('kick')
```
Renderer settings: `renderer.outputColorSpace = THREE.SRGBColorSpace`. Use AgX or ACES tone mapping and only one output pass, so the skin doesn't double-convert into orange.
GLTFLoader already marks the albedo textures as sRGB and the normal maps as linear.

## Rebuild
```bash
cd /workspace/alley-hero
./run_build.sh            # textures (prep_textures.py), then blender -b --factory-startup -P build.py -- cfg.json
BAKE=1 ./run_build.sh     # also re-bakes the muscle normal map (slow, about 10 min)
node shoot.mjs final      # Playwright + SwiftShader: plays every clip, checks console errors, saves screenshots
```
(`shoot.mjs` expects `python3 -m http.server 5391` running in this folder. `viewer/index.html` is the test page.)
- `build.py` does the following: MPFB2 human with the macros in the script, the game_engine rig, MakeHuman eyes, brows, lashes and `long01` hair, then the optional muscle normal bake.
  Next it builds the outfit: the tank and bike shorts are body-offset shells with relaxed, straight hems, and the open long shirt and sleeves are a procedural loft.
  Then it adds about 94 procedural hair cards, retargets the Quaternius UAL clips to the game_engine rig (world-space rotation deltas with rest-direction alignment), hand-keys the kick, and exports the GLB.
- `prep_textures.py` builds the tan skin re-tint, the silver hair recolour, the strand texture, the fabric normal and the normal-map cleanup.
- `cfg.json` can override parameters, for example `{"macro": {...}, "shirtHem": 0.5, "hairLen": [0.78, 1.0], "flare": 0.055}`.

## Asset licenses
| Asset | Source | License |
|---|---|---|
| Base human mesh (hm08), game_engine rig, eyes (low-poly), eyebrow005, eyelashes02, long01 hair, eye texture brownlight, skin `young_asian_female` (re-tinted to tan) | MakeHuman system assets via the MPFB2 Blender extension: https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip | **CC0 1.0**, MakeHuman Team (https://static.makehumancommunity.org/about/license.html) |
| Animations (Idle, Walk, Jog, Sprint, Jump, Roll, Punch, Hit, Death) | Quaternius **Universal Animation Library** (Standard, free). Official page: https://quaternius.com/packs/universalanimationlibrary.html. Downloaded with git from the mirror https://github.com/J-Ponzo/gltf-universal-animation-library (the itch.io archive of 2025-06-10) | **CC0 1.0**, Quaternius |
| Outfit meshes, hair cards, kick animation, strand, fabric and muscle-normal textures | Generated by `build.py` and `prep_textures.py` | Original work, free to use |
| Tools (not shipped): Blender 4.2.3 (GPL) and the MPFB2 extension (GPL code; its output meshes are CC0 per MakeHuman) | | |

No third-party trademarks or likenesses are used.

## Lighting (added after the first review)
**Cycles beauty renders** (Blender 4.2.3, CPU, 256 samples, OpenImageDenoise, AgX + Medium High Contrast look, 1080x1350 / 1350x1080):
`beauty_hero.png`, `beauty_portrait.png`, `beauty_action.png`.
Script: `beauty.py`, run with `blender -b heroine_build.blend -P beauty.py -- hero|portrait|action 1.0 256 ./`.
It uses the CC0 Poly Haven HDRI `shanghai_bund_2k` (https://polyhaven.com/a/shanghai_bund, by Greg Zaal, CC0) in two forms. The sharp copy lights the scene.
A disc-blurred bokeh copy is what the camera sees.
Skin has subsurface, sheen and a thin coat, the hair is anisotropic silver with a lavender tint, and the shirt has strong fabric sheen.

**Lit Three.js viewer**: `viewer/lit.html` (needs `python3 -m http.server 5391` in this folder), screenshots `lit_web_hero|portrait|action.png` from `node shoot_lit.mjs`.
The drop-in snippet is `viewer/lighting.js`:
```js
import { applyHeroineLook } from './lighting.js';
const look = applyHeroineLook({ renderer, scene, camera, hero: gltf.scene });   // ACES, PCFSoft shadows, key/rim/fill, bokeh backdrop, contact shadow, MeshPhysicalMaterial upgrade, bloom
// per frame:  look.update(camera); look.render();     // replaces renderer.render(scene, camera)
// on resize:  look.setSize(w, h);
```
HDRI credit: Poly Haven, CC0.

## Anime version (heroine_anime.glb)

- heroine_anime.glb: 3.6 MB, 39.1k tris, 15 clips (same rig and clips as heroine.glb; heroine.glb stays as the realistic backup)
- Built by build_anime.py (remodelled MPFB head with a separate planar-UV face mesh, ellipsoid custom normals, solid clump hair with a scalp cap, high-neck black crop top, open white coat with collar, flared hem, pink trims and embroidery, belt).
- Face painted procedurally by paint_face.py, using tex/face_layout.json. Textures in tex/: anime_skin, face_anime, hair_anime (silver to lavender gradient and angel ring), coat_anime. All are original and at most 1k/2k.
- Web: viewer/toon.html (?shot=hero|portrait|action|face). Drop-in viewer/toon.js:
  `import { applyToonLook } from './toon.js'; const look = applyToonLook(renderer, scene, camera, gltf.scene); // in the loop: look.render()`
  It provides MeshToonMaterial with a 3-tone ramp, coloured shadow tint, rim light, hair angel ring, inverted-hull SkinnedMesh outlines, golden bokeh background and UnrealBloom.
- Blender: toon_beauty.py renders Cycles with Toon BSDF, a Solidify inverted-hull outline and compositor bloom.
  `blender -b heroine_anime_build.blend -P toon_beauty.py -- hero|portrait 1.0 96 /out/dir/`
- Screenshots: anime_web_{hero,portrait,action}.png, anime_blender_{hero,portrait}.png
- Licenses: MakeHuman/MPFB base mesh CC0; Quaternius Universal Animation Library CC0; Poly Haven HDRI CC0; all anime meshes, textures and shaders are original to this project.
