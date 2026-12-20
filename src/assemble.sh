#!/bin/bash
# Assemble le jeu en un seul fichier HTML : bash assemble.sh  (produit PokeBrawl2.html à côté des sources)
cd "$(dirname "$0")"
FILES="p1_data.js p1b_forms.js p2_core.js p3_ai.js p4a_render.js p4b1.js p4b2.js p4b3.js p5_ui.js p5b_settings.js p7_modes.js p9_audio.js p9b_extras.js p10_account.js p11_talents.js p12_menu.js p13_favs.js p14_fx.js p15_play.js p16_season.js p17_select.js p18_gfx2.js p19_ui2.js p4c_stages.js p6a_net.js p6b_game.js"
(cat p0_head.html; for f in $FILES; do cat $f; done; cat p8_tail.html) > PokeBrawl2.html
