#!/bin/sh
cd /Volumes/KINGSTON/Workspace/game
E=tools/imagegen/run_edit.sh; P=art/generated/portraits/reginald.png; O=art/sprites
B="Anime chibi game sprite, super-deformed 2.5 heads tall: huge head, tiny body, short legs, clean thick dark outline, flat cel shading with soft highlights, bright readable colors, strict side view facing right, full body, flat solid pure magenta #FF00FF background, no shadow."
C="Character: weary old gatehouse captain, grey moustache, deadpan half-lidded eyes, dented steel helmet, dented armor, round shield painted with a crossed broom, chipped sword."
$E $P $O/chibi_idle_raw.png "$B $C Pose: standing relaxed, sword held low." 41 768 768
R=$O/chibi_idle_raw.png
S="Same exact chibi character, outfit, proportions and art style, same size and framing, strict side view facing right, flat solid pure magenta #FF00FF background, no shadow."
$E $R $O/chibi_wind_raw.png "$S Pose: winding up, both hands holding the sword raised high behind his head, leaning back, knees bent." 42 768 768
$E $R $O/chibi_strike_raw.png "$S Pose: lunging forward, sword swung forward and down at arm's length ahead of him, front leg stepped forward, leaning forward, shield on his back arm." 43 768 768
$E $R $O/chibi_hurt_raw.png "$S Pose: flinching from a hit, head thrown back, eyes squeezed shut, mouth open, body recoiling backward." 44 768 768
echo done > $O/chibi.done
