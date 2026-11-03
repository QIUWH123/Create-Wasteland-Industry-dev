# CWI Native Menu Port

Status: implemented in the dedicated `cwi-menu-1.21.1` IntelliJ IDEA project;
Java 21 build and headless contracts pass. An isolated minimal client starts
and exits cleanly. Full-pack graphical acceptance remains pending.
This document describes the legacy Minecraft 1.20.1 menu and a native
Minecraft 1.21.1 replacement. See [verification in the IDEA project](../../../../../../IdeaProjects/cwi-menu-1.21.1/docs/VERIFICATION.md) for the
tested scope. The verified test JAR is installed in the target instance for
the author's full-pack testing; subsequent builds are not copied automatically.

## Scope And Verified Inputs

The source uses FancyMenu 3.9.14 and Drippy Loading Screen 3.1.5 on Forge
1.20.1. The target uses Minecraft 1.21.1, NeoForge 21.1.264 and Java 21.
FancyMenu and Drippy are absent from the target's active mods; residual
FancyMenu configuration and state remain. Konkrete 1.9.9, Melody 1.0.10
and FancyToasts 1.5.1 are separate installed mods.

The legacy has exactly two enabled layouts:

- `config/fancymenu/customization/title_screen.txt` customizes the title.
- `config/fancymenu/customization/drippy_loading_overlay_layout.txt`
  customizes the loading/resource-reload overlay.

The custom GUI override map is empty. Pause, options, world selection,
multiplayer selection and in-game interfaces have no pack FancyMenu layout.
Opening native destination screens is part of the existing menu behavior.

Configuration was checked against the installed FancyMenu and Drippy
bytecode where serialized values were ambiguous. The 1.21.1 integration
review uses matching Minecraft/NeoForge sources and installed mod bytecode.
Static reconstructed previews illustrate the settled legacy composition;
they are not screenshots or runtime validation.

## What The Legacy Menu Actually Does

### Background And Scaling

Both screens use the same cached slideshow named `slideshow`. Its two
images are `image_1.png` and `image_2.png`, each 2560 by 1664 pixels. The
first depicts the Stargate chamber; the second depicts the laboratory.
They stretch to the entire screen because `keepaspectratio=false`.
The saved slideshow dimensions of 1920 by 1080 do not control rendering.
The existing images already contain their dark lighting and edge treatment.

The first image is random. With only two images, avoiding the current
image causes subsequent images to alternate. The first switch is after 12
seconds, subsequent switches are 24 seconds apart, measured from transition
starts. `fadespeed=3` subtracts 0.015 from
the old image opacity on eligible rendered ticks more than 25 milliseconds
apart. The resulting crossfade is approximately 1.675 seconds at its fastest
update cadence and longer at lower frame rates; it is not three seconds.
The shared cache preserves the slide and clock between loading and title.

The title forces scale 3 and then autosizes against a 1280 by 799 reference.
Let W3 and H3 be the rounded-up GUI dimensions at scale 3. The effective
scale is `3 * min(W3 * 3 / 1280, H3 * 3 / 799)`, approximately
`3 * min(framebufferWidth / 1280, framebufferHeight / 799)`.
The logical minimum canvas is about 426.67 by 266.33, with extra space
along the other dimension on a different aspect ratio. Loading uses the
player's normal GUI scale. Per-element `auto_sizing_base_*` fields have no
effect because every element has `auto_sizing=false`.

### Title Composition

Let C be the integer center of the title's logical canvas. Coordinates
below locate the element's top-left relative to C. They do not center
the element itself.

| Element | Offset | Size | Behavior |
| --- | --- | --- | --- |
| Black band | x = 0, y = C.y + 28 | Full viewport width by 85 | Black at 50% opacity; no blur or rounded corners. |
| `title.png` | -100, -110 | 200 by 60 | Uses the supplied 584 by 148 logo, including the legacy nonuniform scaling. |
| Singleplayer | -120, 42 | 54 by 54 | Calls the original singleplayer button. |
| Multiplayer | -58, 42 | 54 by 54 | Calls the original multiplayer button. |
| Options | 4, 42 | 54 by 54 | Calls the original options button. |
| Quit | 66, 42 | 54 by 54 | Calls the original quit button. |
| Last session | -143, 42 | 16 by 16 | Joins the last local world or multiplayer server. |
| Create | -143, 61 | 16 by 16 | Mimics captured widget `376322`; the asset identifies its intended Create integration. |
| Reload resources | -143, 80 | 16 by 16 | Runs `reload_resource_packs`; this does not open resource-pack selection. |
| Mods | 127, 42 | 16 by 16 | Calls the original loader Mods button. |
| Accessibility | 127, 61 | 16 by 16 | Calls the original accessibility button. |
| Language | 127, 80 | 16 by 16 | Calls the original language button. |

The band stores x = -211 and width = 424, but `stretch_x=true` replaces
those values with x = 0 and the full screen width. A literal conversion
of only its stored rectangle would be wrong.

The four large buttons all use `steel_l.png` and `steel_l_hover.png`.
They have no individual icon or embedded label. Each utility uses its
named normal and hover image. The normal and hover sprites differ in
source dimensions, but both fill the same configured hitbox. Nine-slice
rendering is disabled.

Four separate noninteractive captions follow the corresponding large
button at offset 0, 55, making their final top y = C.y + 97. They have
width 54, scale 0.7, white text, shadow, a text border of 2 and line
spacing of 2. Singleplayer's text box is 20 high; the other three are 16.
The translations contain leading spaces to simulate alignment:

| Key | English | Simplified Chinese |
| --- | --- | --- |
| `menu.cwi.singleplayer` | `  Singleplayer` | `    单人游戏` |
| `menu.cwi.multiplayer` | `  Multiplayer` | `    多人游戏` |
| `menu.cwi.option` | `     Option` | `      选项` |
| `menu.cwi.quit` | `   Quit Game` | `    退出游戏` |

The original singular English “Option” is intentional source wording for
the initial port. The four saved horizontal tilts are preserved as static
positive-Y-axis rotations around each caption box center, matching
FancyMenu 3.9.14. Exact values are in [title notes](TITLE_IMPLEMENTATION_NOTES.md).
Keyboard navigation is enabled for the buttons. No custom tooltips or
custom click sounds are configured. Default Minecraft button sounds apply.

Minecraft logo, splash, Realms controls and original navigation buttons
are hidden. Their actions remain available to FancyMenu mimic calls.
Two footers remain: loader/Minecraft branding at bottom-left offset 2, -10
and the copyright/credits button at bottom-right offset -198, -11,
size 196 by 10. The credits action remains functional.

### Intro Timing

Fades run on first entry, with state retained across title-screen rebuilds.
Leaving the screen completes the first-entry state, so returning from
options or world selection does not replay the introduction. Resizing
does not restart it. There are no keyframes, slide motions or fade-outs.

`fade_in_speed` is a rate: opacity starts at 0.02 and grows by
`elapsedSeconds * 0.4 * speed` until the element's base opacity.

| Elements | Delay | Fade rate | Approximate fade duration |
| --- | --- | --- | --- |
| Band | None | 0.5 | 2.40 seconds to opacity 0.5 |
| Logo | None | 0.7 | 3.50 seconds |
| Four main buttons | 0.35 seconds | 0.7 | 3.50 seconds |
| Last session and Mods | 1.0 seconds | 0.7 | 3.50 seconds |
| Create and Accessibility | 1.1 seconds | 0.6 | 4.08 seconds |
| Reload and Language | 1.2 seconds | 0.5 | 4.90 seconds |
| Four captions | 0.1 seconds | 0.3 | 8.17 seconds |

Caption timing is independent of its parent button. The long caption fade
is real source behavior, not a 0.3-second animation.

### Audio, Window And Fonts

One looping track, `config/fancymenu/assets/menu.ogg`, plays at volume 1
on the MASTER sound category. It therefore follows the master volume but
bypasses the music slider. It stops when a destination screen without
that audio element opens and restarts on return to the title; a resize
preserves playback. Vanilla menu music is globally disabled by FancyMenu.
The window title is `Create Wasteland Industry`; no custom icon is enabled.

Despite its extension, `menu.ogg` contains MP3 audio: stereo, 44.1 kHz,
320 kbps, approximately 170.21 seconds. Minecraft's native Ogg pipeline
requires conversion to actual Vorbis before use. `click.ogg` is genuine
Vorbis but is not referenced by either layout. Do not introduce it as
a click effect merely because the file exists.

The legacy resource-pack reload logs show Angel's Font and the Mandala
dark GUI enabled, even though the saved options list alone does not list
all forced resource packs. The target also loads Angel's Font and newer
Mandala dark resources. Menu text should use Minecraft's resource-aware
font so those packs and the Chinese font fallback continue to work.

### Loading And Resource Reload

The legacy loading layout changes only the background to the shared
slideshow. It retains the normal Mojang Studios logo and white progress
bar. There is no CWI logo, percentage text, loading music or added widget.

Both loading widgets use `anchor_point=vanilla`. Their saved positions
and sizes are snapshots and do not override responsive runtime geometry.
For GUI dimensions W, H, let q = 0.25 * min(0.75W, H). The centered logo
is approximately `min(0.75W, H)` wide and one quarter as high. The bar
shares that width, is 10 high and is centered at y = floor(0.8325H).
The underlying overlay owns progress smoothing, completion and fading.
Drippy's options fade elements before the background and wait for textures.
Early-loading placeholder paths such as `some_image.png` do not correspond
to supplied custom artwork.

### Last Session State

FancyMenu's action supports both local worlds and servers. Missing local
worlds are a no-op; opening uses native world flows. The saved legacy state
contains an absolute path into the old instance, which is not portable.
The target also retains imported FancyMenu state. Neither is a valid
source of a target world to open automatically. State must be recorded
from successful sessions in the target, using a relative world-folder
identifier or server address. Rendering the menu must never create or
open a world.

### Unused Serialized Features

All browser, video, GLSL, buddy and seasonal decoration blocks are disabled.
Their presence does not mean the pack needs those systems. There are no
custom GUI screens, conditional layouts, external links, menu avatar,
downloaded content or custom scripting actions. `steel_s.png`, its hover
variant, `title_old.png`, `click.ogg`, stale audio-controller entries and
FancyMenu editor themes are not part of the active design.

## Proposed Native Architecture

### Recommended Approach And Alternatives

Create a separate `cwi-menu-1.21.1` source project with mod ID `cwi_menu`.
It is a client-only presentation mod whose runtime requirements are
Minecraft and NeoForge. Use an optional Create adapter for its utility
button. The existing Core project owns gameplay and requires Create;
the Optimization project has a separate performance scope. Keeping the
menu independent makes iteration, testing and removal straightforward.

Putting the menu inside CWI Core would reduce the number of artifacts but
couple UI iteration and releases to machines and gameplay. Building a
general JSON layout engine would make arbitrary future menus editable,
but would reintroduce much of the complexity the author wants to remove.
The recommended version contains only this pack's layout and behavior;
art and translations remain normal resource-pack overrides.

### Screen And Widget Lifecycle

Use a `TitleScreen` subclass and retain `super.init()` before installing
the custom widgets. Ixeris 4.6.11 injects required early-display cleanup
and GLFW callback validation into native title initialization. Replacing
the title with a plain `Screen` before that method runs would bypass it.
Preserve inherited lifecycle behavior; render the CWI composition instead
of invoking the vanilla panorama/logo rendering path.

Register a late `ScreenEvent.Opening` handler. Inspect `getNewScreen()`
and replace only an exact remaining native `TitleScreen`, not arbitrary
subclasses or the original event screen. KubeJS build.381 can replace the
title with a script-error screen; GuideME and Slate also have screen
replacement hooks. The menu must not hide diagnostic or explicitly
substituted screens.

Reuse native title actions and disabled-state reasons where possible,
including the multiplayer warning/account restrictions, world selection,
options, language, accessibility, Mods and credits. Resolve Create through
the current optional integration rather than the legacy numeric widget ID.
Remove/reposition automatic Create and Vintage title decorations during
the custom layout stage so they do not overlap it. Preserve useful focus
and narration labels on image buttons even though they draw no text.

Use one layout calculation for rendering, hit testing and focus bounds.
Apply the title's reference scale locally rather than altering the global
Window GUI scale or saved player option. Return to normal scale naturally
on destination screens. A session-level intro clock survives rebuilds and
matches the first-entry behavior. Keep the measured fade rates initially.
Small-window bounds must remain reachable; test conventional, wide and
portrait layouts and the target's configured resource fonts.

### Assets, Slideshow And Sound

Bundle the active originals under `assets/cwi_menu/`: logo, two background
images, normal/hover steel and utility sprites, and converted music.
Preserve image dimensions and nearest filtering for the pixel-art controls.
Do not resample or brighten the source art as part of the port.

A shared background controller owns the random initial slide and clock.
Use an elapsed-time transition with a documented approximately 1.675-second
crossfade, preserving the 12/24-second switch intervals and screen continuity. This
removes the original frame-rate dependence while retaining its intended
appearance. Title fades retain their observed elapsed-time rates.

Register one streaming Vorbis sound, using MASTER and title-only lifetime
for initial fidelity. Suppress vanilla menu music while no world is open;
preserve in-game music selection. Stop and restart the track when leaving
and returning to the title; avoid duplicate streams during resize/reload.
Resource reload must safely refresh textures/sound and retain the slide
clock. Missing optional art should fall back cleanly rather than prevent
access to the native menu.

### Loading Overlay Boundary

There are two relevant 1.21.1 implementations: normal `LoadingOverlay`
for later reloads and `NeoForgeLoadingOverlay` for startup. NeoForge's
implementation overrides the whole render method and additionally owns
its progress meter and early-display framebuffer/window lifecycle.
An injection into only vanilla render cannot cover startup.

Keep both native render/completion paths executing. Isolate visual
adaptation in narrow, non-cancelling client mixins for each implementation;
gate rendering on the overlay still being current. For complete visual
parity, read native progress/fade state and draw the legacy background,
Mojang logo and responsive bar in the final visual pass. NeoForge leaves
a framebuffer projection, so the adapter must explicitly establish and
restore the correct GUI projection/render state. Do not replace its
reload object, completion callbacks, exception handling, progress-meter
completion, overlay removal or display-window close operations.

The earliest FML window before normal mod initialization is a separate
SPI and has no valid custom source artwork in this pack. Keep it native.
If resources are not ready for a visual pass, keep the original overlay
visible and retry after resource availability; never stall startup while
waiting for custom textures.

### Last Session And Compatibility

Store only menu-owned state in a small file in the active game's directory.
Record successful local/server joins; validate a local identifier against
the current saves root and open through native `WorldOpenFlows`.
For a server, preserve the ordinary native connection path and account
restrictions. Disable the shortcut with an explanatory narration/tooltip
when no usable session exists. Handle FastQuit's pending save/lock through
native world access rather than scanning or reopening a world on render.

The mod does not depend on FancyMenu, Drippy, Konkrete or Melody. Before
removing any currently installed library, audit its other dependants;
FancyToasts is a separate feature. Slate's global screen hooks and the
target's title mixins require integrated validation. Keep a fallback to
the original title if CWI resources or an integration cannot initialize.

## Implementation And Acceptance Order

1. Create the independent Java 21/NeoForge project, bundle active assets
   and convert the music once. Add resource definitions and translations.
2. Implement layout, buttons, native actions, first-entry intro and title
   music. Test screen replacement and lifecycle before loading cosmetics.
3. Add successful-session tracking and optional Create integration.
4. Add the two loading visual adapters while preserving native startup
   and reload control flow.
5. Build the mod, verify resources and run focused layout/timing/state
   contracts. Use an isolated development instance for graphical checks.

Acceptance requires actual title rendering and mouse/keyboard navigation;
all ten actions; English and Chinese labels; initial and return timing;
resize/fullscreen/GUI-scale transitions; resource reload from the icon
and F3+T; no overlapping music; successful/missing/deleted local worlds;
last-server connection and failed connection; FastQuit return/rejoin;
KubeJS error screens; Ixeris startup transition; loading completion and
resource-reload errors. Verify both default resources and the configured
Angel/Mandala packs. Compilation or static previews alone do not establish
these behaviors.

## Source Map

Paths in this table refer to the legacy instance unless marked target.

| Source | Relevant evidence |
| --- | --- |
| `config/fancymenu/customization/title_screen.txt` | Lines 15–24 scale; 52–57 slideshow; 337–340 stretch; 356–1683 active elements; 1685–2870 original widgets. |
| `config/fancymenu/customization/drippy_loading_overlay_layout.txt` | Lines 41–46 slideshow; 333–336 stretch; 352–506 retained native widgets. |
| `config/fancymenu/slideshows/slideshow/properties.txt` | Duration, fade rate and randomization. |
| `config/fancymenu/options.txt` | Lines 5 menu music; 26–32 window title/icons; empty global customization values. |
| `config/drippyloadingscreen/options.txt` | Texture readiness and fade behavior; inactive placeholder artwork. |
| `kubejs/assets/cwi/lang/en_us.json`, `zh_cn.json` | Lines 137–140 exact caption strings. |
| FancyMenu installed bytecode | `ScreenCustomizationLayer`, `AbstractElement`, anchor classes, `ExternalTextureSlideshowRenderer`, `AudioElementBuilder`, `VanillaWidgetElement`, join-last-world action. |
| Drippy installed bytecode | `DrippyOverlayScreen` responsive logo/bar geometry. |
| Target Minecraft/NeoForge sources | `TitleScreen`, `ScreenEvent`, `WorldOpenFlows`, `LoadingOverlay`, `NeoForgeLoadingOverlay`. |
| Target installed integration bytecode | Ixeris, Slate Core, KubeJS build.381, Create 6.0.10, Vintage Improvements, GuideME and FastQuit. |

See [menu asset evidence](audit/CWI_MENU_ASSETS.json) for source fingerprints.
