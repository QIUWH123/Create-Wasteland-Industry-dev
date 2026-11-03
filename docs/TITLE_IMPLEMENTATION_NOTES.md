# Title Implementation Notes

The native title preserves the legacy positions, dimensions, source artwork,
caption wording, text scale and introductory fades. The four static caption
tilts from the saved FancyMenu layout are preserved: Singleplayer
`-0.08079223` degrees, Multiplayer `-0.014985658` degrees, Option `0.14529571`
degrees and Quit Game `0.76231384` degrees. FancyMenu 3.9.14's
`AbstractElement.renderInternal` applies `horizontal_tilt_degrees` on the
positive Y axis around the element box center. The port uses the same signed
values with `Axis.YP.rotationDegrees`, before the text border and scale. The
pivot is `(x + 27, y + 10)` for Singleplayer's 54 by 20 box and
`(x + 27, y + 8)` for each remaining 54 by 16 box. These are static tilts.

Automatic keyboard focus waits for the main controls' first-entry visibility
delay to end. It then uses the native initial-focus hook. Any focus chosen
manually during the delay is retained.

`CwiTitleScreen.resourcesAvailable()` checks the logo and every normal/hover
button texture before root screen selection replaces the native title. The
Create action remains optional and uses reflection; a missing Create mod
leaves its utility disabled.
