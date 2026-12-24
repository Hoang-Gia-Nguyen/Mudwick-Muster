#!/bin/sh
cd /Volumes/KINGSTON/Workspace/game
E=tools/imagegen/run_edit.sh; O=art/sprites
B="Anime chibi game monster sprite: a living treasure chest creature (a mimic), NOT a person and no human face or hair. The whole body is an old wooden iron-banded chest with a gaping toothy mouth under the lid, a long pink tongue, two round cute angry eyes on the lid, a tiny bow tie, gold coins in the mouth, two short stubby chest-legs. Clean thick dark outline, flat cel shading, side view facing right, flat solid pure magenta #FF00FF background, no shadow."
S="Same exact chest creature (mimic), no human, same proportions and art style, same size and framing, side view facing right, flat solid pure magenta #FF00FF background, no shadow."
$E art/generated/portraits/chester.png $O/chester_chibi_idle_raw.png "$B Pose: standing, lid slightly open, tongue peeking out." 91 768 768
R=$O/chester_chibi_idle_raw.png
$E $R $O/chester_chibi_wind_raw.png "$S Pose: lid opened wide showing teeth, leaning back, ready to bite." 92 768 768
$E $R $O/chester_chibi_strike_raw.png "$S Pose: lunging forward, lid snapping wide open in a big bite, tongue out, leaning forward, coins flying." 93 768 768
$E $R $O/chester_chibi_hurt_raw.png "$S Pose: flinching from a hit, lid slammed shut, bow tie crooked, recoiling backward." 94 768 768
echo done > $O/chester.done
