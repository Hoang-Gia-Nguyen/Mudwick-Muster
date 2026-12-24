#!/bin/sh
cd /Volumes/KINGSTON/Workspace/game
B="Same exact character, same outfit and art style, same size and framing, strict side view facing right, full body, flat solid pure magenta #FF00FF background, no shadow."
R=art/sprites/reginald_a.png
tools/imagegen/run_edit.sh $R art/sprites/reginald_wind.png "$B Pose: winding up an attack, sword raised high behind his head with both hands, torso leaning back, knees bent." 31 768 1024
tools/imagegen/run_edit.sh $R art/sprites/reginald_strike.png "$B Pose: lunging forward mid-strike, sword swung down and forward at arm's length, front leg stepped far forward, torso leaning forward, round shield on the back arm." 32 768 1024
tools/imagegen/run_edit.sh $R art/sprites/reginald_hurt.png "$B Pose: flinching from being hit, head thrown back, body recoiling backward, eyes squeezed shut, shield half-lowered." 33 768 1024
