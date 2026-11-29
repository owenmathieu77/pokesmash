// ---------------------------------------------------------------- EXTENSION DU ROSTER : ~300 familles supplémentaires
// Format : stades séparés par ">" ; formes alternatives d'un même stade par "/" ; puis |Type|Taille du dernier stade|Style
const NEWDEX = [
 // --- Kanto
 '0010 Chenipan>0011 Chrysacier>0012 Papilusion|Insecte|M|fast', '0013 Aspicot>0014 Coconfort>0015 Dardargnan|Insecte|M|fast', '0016 Roucool>0017 Roucoups>0018 Roucarnage|Vol|M|fast',
 '0019 Rattata>0020 Rattatac|Normal|M|fast', '0021 Piafabec>0022 Rapasdepic|Vol|M|fast', '0023 Abo>0024 Arbok|Poison|L|reach', '0027 Sabelette>0028 Sablaireau|Sol|M|bal',
 '0029 Nidoran♀>0030 Nidorina>0031 Nidoqueen|Poison|L|heavy', '0032 Nidoran♂>0033 Nidorino>0034 Nidoking|Poison|L|heavy', '0173 Mélo>0035 Mélofée>0036 Mélodelfe|Fée|M|bal',
 '0041 Nosferapti>0042 Nosferalto>0169 Nostenfer|Poison|M|fast', '0043 Mystherbe>0044 Ortide>0045 Rafflesia/0182 Joliflor|Plante|M|bal', '0046 Paras>0047 Parasect|Insecte|M|bal',
 '0048 Mimitoss>0049 Aéromite|Insecte|M|fast', '0050 Taupiqueur>0051 Triopikeur|Sol|S|fast', '0052 Miaouss>0053 Persian|Normal|M|fast', '0054 Psykokwak>0055 Akwakwak|Eau|M|bal',
 '0056 Férosinge>0057 Colossinge|Combat|M|fast', '0060 Ptitard>0061 Têtarte>0062 Tartard/0186 Tarpaud|Eau|M|bal', '0069 Chétiflor>0070 Boustiflor>0071 Empiflor|Plante|M|reach',
 '0072 Tentacool>0073 Tentacruel|Eau|L|reach', '0074 Racaillou>0075 Gravalanch>0076 Grolem|Roche|L|heavy', '0077 Ponyta>0078 Galopa|Feu|L|fast',
 '0079 Ramoloss>0080 Flagadoss/0199 Roigada|Eau|L|heavy', '0081 Magnéti>0082 Magnéton>0462 Magnézone|Électrik|M|bal', '0083 Canarticho|Normal|M|reach', '0084 Doduo>0085 Dodrio|Normal|L|fast',
 '0086 Otaria>0087 Lamantine|Eau|L|bal', '0088 Tadmorv>0089 Grotadmorv|Poison|L|heavy', '0090 Kokiyas>0091 Crustabri|Eau|M|heavy', '0096 Soporifik>0097 Hypnomade|Psy|M|reach',
 '0098 Krabby>0099 Krabboss|Eau|M|heavy', '0100 Voltorbe>0101 Électrode|Électrik|S|fast', '0102 Noeunoeuf>0103 Noadkoko|Plante|L|heavy', '0104 Osselait>0105 Ossatueur|Sol|M|bal',
 '0236 Debugant>0106 Kicklee/0107 Tygnon/0237 Kapoera|Combat|M|fast', '0108 Excelangue>0463 Coudlangue|Normal|L|reach', '0109 Smogo>0110 Smogogo|Poison|M|bal',
 '0111 Rhinocorne>0112 Rhinoféros>0464 Rhinastoc|Sol|XL|heavy', '0440 Ptiravi>0113 Leveinard>0242 Leuphorie|Normal|M|bal', '0114 Saquedeneu>0465 Bouldeneu|Plante|M|bal',
 '0115 Kangourex|Normal|L|heavy', '0116 Hypotrempe>0117 Hypocéan>0230 Hyporoi|Eau|L|reach', '0118 Poissirène>0119 Poissoroy|Eau|M|bal', '0120 Stari>0121 Staross|Eau|M|fast',
 '0122 M._Mime|Psy|M|reach', '0238 Lippouti>0124 Lippoutou|Glace|M|reach', '0239 Élekid>0125 Élektek>0466 Élekable|Électrik|L|bal', '0240 Magby>0126 Magmar>0467 Maganon|Feu|L|bal',
 '0127 Scarabrute|Insecte|L|heavy', '0128 Tauros|Normal|L|heavy', '0132 Métamorph|Normal|S|bal', '0137 Porygon>0233 Porygon2>0474 Porygon-Z|Normal|M|reach',
 '0138 Amonita>0139 Amonistar|Roche|M|heavy', '0140 Kabuto>0141 Kabutops|Roche|M|fast', '0144 Artikodin|Glace|L|reach', '0145 Électhor|Électrik|L|fast', '0146 Sulfura|Feu|L|reach',
 // --- Johto
 '0161 Fouinette>0162 Fouinar|Normal|M|fast', '0163 Hoothoot>0164 Noarfang|Normal|M|bal', '0165 Coxy>0166 Coxyclaque|Insecte|M|bal', '0167 Mimigal>0168 Migalos|Insecte|M|reach',
 '0170 Loupio>0171 Lanturn|Eau|M|bal', '0177 Natu>0178 Xatu|Psy|S|bal', '0179 Wattouat>0180 Lainergie>0181 Pharamp|Électrik|L|bal', '0298 Azurill>0183 Marill>0184 Azumarill|Eau|M|bal',
 '0438 Manzaï>0185 Simularbre|Roche|M|heavy', '0187 Granivol>0188 Floravol>0189 Cotovol|Plante|S|fast', '0190 Capumain>0424 Capidextre|Normal|M|fast', '0191 Tournegrin>0192 Héliatronc|Plante|M|bal',
 '0193 Yanma>0469 Yanmega|Insecte|M|fast', '0198 Cornèbre>0430 Corboss|Ténèbres|M|fast', '0200 Feuforêve>0429 Magirêve|Spectre|S|fast', '0201 Zarbi|Psy|S|bal',
 '0360 Okéoké>0202 Qulbutoké|Psy|M|heavy', '0203 Girafarig>0981 Farigiraf|Normal|L|reach', '0204 Pomdepik>0205 Foretress|Insecte|M|heavy', '0206 Insolourdo>0982 Deusolourdo|Normal|L|heavy',
 '0207 Scorplane>0472 Scorvol|Sol|M|fast', '0209 Snubbull>0210 Granbull|Fée|M|heavy', '0211 Qwilfish|Eau|M|reach', '0213 Caratroc|Roche|S|heavy', '0214 Scarhino|Insecte|L|heavy',
 '0215 Farfuret>0461 Dimoret|Ténèbres|M|fast', '0216 Teddiursa>0217 Ursaring|Normal|L|heavy', '0218 Limagma>0219 Volcaropod|Feu|M|heavy', '0220 Marcacrin>0221 Cochignon>0473 Mammochon|Glace|L|heavy',
 '0222 Corayon|Eau|M|bal', '0223 Rémoraid>0224 Octillery|Eau|M|reach', '0225 Cadoizo|Glace|M|fast', '0458 Babimanta>0226 Démanta|Eau|L|fast', '0227 Airmure|Acier|L|fast',
 '0228 Malosse>0229 Démolosse|Ténèbres|M|fast', '0231 Phanpy>0232 Donphan|Sol|L|heavy', '0234 Cerfrousse|Normal|L|bal', '0235 Queulorior|Normal|S|fast', '0241 Écrémeuh|Normal|L|heavy',
 '0243 Raikou|Électrik|L|fast', '0244 Entei|Feu|L|heavy', '0245 Suicune|Eau|L|reach', '0251 Celebi|Plante|S|fast',
 // --- Hoenn
 '0263 Zigzaton>0264 Linéon|Normal|M|fast', '0265 Chenipotte>0266 Armulys/0268 Blindalys>0267 Charmillon/0269 Papinox|Insecte|M|bal', '0270 Nénupiot>0271 Lombre>0272 Ludicolo|Eau|L|bal',
 '0273 Grainipiot>0274 Pifeuil>0275 Tengalice|Plante|L|bal', '0276 Nirondelle>0277 Hélédelle|Vol|S|fast', '0278 Goélise>0279 Bekipan|Eau|M|reach', '0283 Arakdo>0284 Maskadra|Insecte|M|fast',
 '0285 Balignon>0286 Chapignon|Plante|M|bal', '0287 Parecool>0288 Vigoroth>0289 Monaflèmit|Normal|L|heavy', '0290 Ningale>0291 Ninjask/0292 Munja|Insecte|S|fast',
 '0293 Chuchmur>0294 Ramboum>0295 Brouhabam|Normal|L|bal', '0296 Makuhita>0297 Hariyama|Combat|L|heavy', '0299 Tarinor>0476 Tarinorme|Roche|M|heavy', '0300 Skitty>0301 Delcatty|Normal|M|fast',
 '0302 Ténéfix|Ténèbres|S|fast', '0303 Mysdibule|Acier|S|bal', '0304 Galekid>0305 Galegon>0306 Galeking|Acier|L|heavy', '0307 Méditikka>0308 Charmina|Combat|M|bal',
 '0309 Dynavolt>0310 Élecsprint|Électrik|M|fast', '0311 Posipi|Électrik|S|fast', '0312 Négapi|Électrik|S|fast', '0313 Muciole>0314 Lumivole|Insecte|M|fast',
 '0406 Rozbouton>0315 Rosélia>0407 Roserade|Plante|M|reach', '0316 Gloupti>0317 Avaltout|Poison|L|heavy', '0318 Carvanha>0319 Sharpedo|Eau|M|fast', '0320 Wailmer>0321 Wailord|Eau|XL|heavy',
 '0322 Chamallot>0323 Camérupt|Feu|L|heavy', '0324 Chartor|Feu|L|heavy', '0325 Spoink>0326 Groret|Psy|M|bal', '0327 Spinda|Normal|M|fast', '0328 Kraknoix>0329 Vibraninf>0330 Libégon|Sol|L|fast',
 '0331 Cacnea>0332 Cacturne|Plante|M|bal', '0333 Tylton>0334 Altaria|Dragon|M|reach', '0335 Mangriff|Normal|M|fast', '0336 Séviper|Poison|M|reach', '0337 Séléroc|Roche|M|bal', '0338 Solaroc|Roche|M|bal',
 '0339 Barloche>0340 Barbicha|Eau|M|bal', '0341 Écrapince>0342 Colhomard|Eau|M|heavy', '0343 Balbuto>0344 Kaorine|Sol|M|bal', '0345 Lilia>0346 Vacilys|Roche|M|reach', '0347 Anorith>0348 Armaldo|Roche|M|fast',
 '0349 Barpau>0350 Milobellus|Eau|L|reach', '0351 Morphéo|Normal|S|fast', '0352 Kecleon|Normal|M|fast', '0353 Polichombr>0354 Branette|Spectre|M|bal', '0355 Skelénox>0356 Téraclope>0477 Noctunoir|Spectre|M|bal',
 '0357 Tropius|Plante|L|bal', '0361 Stalgamin>0362 Oniglali>0478 Momartik|Glace|M|bal', '0363 Obalie>0364 Phogleur>0365 Kaimorse|Glace|L|heavy', '0366 Coquiperl>0367 Serpang/0368 Rosabyss|Eau|M|bal',
 '0369 Relicanth|Eau|M|heavy', '0370 Lovdisc|Eau|S|fast', '0377 Régirock|Roche|XL|heavy', '0378 Régice|Glace|XL|heavy', '0379 Registeel|Acier|XL|heavy', '0380 Latias|Dragon|M|fast',
 '0385 Jirachi|Acier|S|fast', '0386 Deoxys|Psy|M|fast',
 // --- Sinnoh
 '0396 Étourmi>0397 Étourvol>0398 Étouraptor|Normal|L|fast', '0399 Keunotor>0400 Castorno|Normal|M|heavy', '0401 Crikzik>0402 Mélokrik|Insecte|M|fast', '0403 Lixy>0404 Luxio>0405 Luxray|Électrik|L|bal',
 '0408 Kranidos>0409 Charkos|Roche|L|heavy', '0410 Dinoclier>0411 Bastiodon|Roche|L|heavy', '0412 Cheniti>0413 Cheniselle>0414 Papilord|Insecte|M|bal', '0415 Apitrini>0416 Apireine|Insecte|M|bal',
 '0417 Pachirisu|Électrik|S|fast', '0418 Mustébouée>0419 Mustéflott|Eau|M|bal', '0420 Ceribou>0421 Ceriflor|Plante|S|bal', '0422 Sancoki>0423 Tritosor|Eau|M|heavy', '0425 Baudrive>0426 Grodrive|Spectre|M|bal',
 '0427 Laporeille>0428 Lockpin|Normal|M|fast', '0431 Chaglam>0432 Chaffreux|Normal|M|fast', '0433 Korillon>0358 Éoko|Psy|S|fast', '0434 Moufouette>0435 Moufflair|Poison|M|bal',
 '0436 Archéomire>0437 Archéodong|Acier|M|heavy', '0442 Spiritomb|Spectre|M|reach', '0449 Hippopotas>0450 Hippodocus|Sol|L|heavy', '0451 Rapion>0452 Drascore|Poison|M|fast',
 '0453 Cradopaud>0454 Coatox|Poison|M|heavy', '0455 Vortente|Plante|M|bal', '0456 Écayon>0457 Luminéon|Eau|M|fast', '0459 Blizzi>0460 Blizzaroi|Plante|L|heavy', '0479 Motisma|Électrik|S|fast',
 '0480 Créhelf|Psy|S|fast', '0481 Créfollet|Psy|S|fast', '0482 Créfadet|Psy|S|fast', '0485 Heatran|Feu|L|heavy', '0486 Regigigas|Normal|XL|heavy', '0488 Cresselia|Psy|L|reach',
 '0490 Manaphy|Eau|S|fast', '0492 Shaymin|Plante|S|fast',
 // --- Unys
 '0494 Victini|Psy|S|fast', '0504 Ratentif>0505 Miradar|Normal|M|bal', '0506 Ponchiot>0507 Ponchien>0508 Mastouffe|Normal|L|heavy', '0509 Chacripan>0510 Léopardus|Ténèbres|M|fast',
 '0511 Feuillajou>0512 Feuiloutan|Plante|M|fast', '0513 Flamajou>0514 Flamoutan|Feu|M|fast', '0515 Flotajou>0516 Flotoutan|Eau|M|fast', '0519 Poichigeon>0520 Colombeau>0521 Déflaisan|Normal|M|fast',
 '0522 Zébibron>0523 Zéblitz|Électrik|M|fast', '0524 Nodulithe>0525 Géolithe>0526 Gigalithe|Roche|L|heavy', '0527 Chovsourir>0528 Rhinolove|Psy|S|fast', '0529 Rototaupe>0530 Minotaupe|Sol|M|fast',
 '0531 Nanméouïe|Normal|M|bal', '0532 Charpenti>0533 Ouvrifier>0534 Bétochef|Combat|L|heavy', '0535 Tritonde>0536 Batracné>0537 Crapustule|Eau|M|bal', '0538 Judokrak|Combat|M|bal', '0539 Karaclée|Combat|M|fast',
 '0540 Larveyette>0541 Couverdure>0542 Manternel|Insecte|M|bal', '0543 Venipatte>0544 Scobolide>0545 Brutapode|Insecte|L|fast', '0546 Doudouvet>0547 Farfaduvet|Plante|S|fast', '0548 Chlorobule>0549 Fragilady|Plante|M|bal',
 '0550 Bargantua|Eau|M|bal', '0551 Mascaïman>0552 Escroco>0553 Crocorible|Sol|L|heavy', '0554 Darumarond>0555 Darumacho|Feu|M|heavy', '0556 Maracachi|Plante|M|bal', '0557 Crabicoque>0558 Crabaraque|Insecte|M|heavy',
 '0559 Baggiguane>0560 Baggaïd|Ténèbres|M|bal', '0561 Cryptéro|Psy|M|fast', '0562 Tutafeh>0563 Tutankafer|Spectre|M|bal', '0564 Carapagos>0565 Mégapagos|Eau|M|heavy', '0566 Arkéapti>0567 Aéroptéryx|Roche|M|fast',
 '0568 Miamiasme>0569 Miasmax|Poison|L|heavy', '0572 Chinchidou>0573 Pashmilla|Normal|S|fast', '0574 Scrutella>0575 Mesmérella>0576 Sidérella|Psy|M|reach', '0577 Nucléos>0578 Méios>0579 Symbios|Psy|M|bal',
 '0580 Couaneton>0581 Lakmécygne|Eau|M|bal', '0582 Sorbébé>0583 Sorboul>0584 Sorbouboul|Glace|M|bal', '0585 Vivaldaim>0586 Haydaim|Normal|M|fast', '0587 Emolga|Électrik|S|fast', '0588 Carabing>0589 Lançargot|Insecte|M|fast',
 '0590 Trompignon>0591 Gaulet|Plante|M|bal', '0592 Viskuse>0593 Moyade|Eau|M|reach', '0594 Mamanbo|Eau|M|bal', '0595 Statitik>0596 Mygavolt|Insecte|S|fast', '0597 Grindur>0598 Noacier|Acier|M|bal',
 '0599 Tic>0600 Clic>0601 Cliticlic|Acier|M|bal', '0602 Anchwatt>0603 Lampéroie>0604 Ohmassacre|Électrik|L|reach', '0605 Lewsor>0606 Neitram|Psy|M|bal', '0607 Funécire>0608 Mélancolux>0609 Lugulabre|Spectre|M|reach',
 '0610 Coupenotte>0611 Incisache>0612 Tranchodon|Dragon|L|heavy', '0613 Polarhume>0614 Polagriffe|Glace|L|heavy', '0615 Hexagel|Glace|M|reach', '0616 Escargaume>0617 Limaspeed|Insecte|M|fast', '0618 Limonde|Sol|M|bal',
 '0619 Kungfouine>0620 Shaofouine|Combat|M|fast', '0621 Drakkarmin|Dragon|L|reach', '0622 Gringolem>0623 Golemastoc|Sol|L|heavy', '0624 Scalpion>0625 Scalproie|Ténèbres|M|bal', '0626 Frison|Normal|L|heavy',
 '0627 Furaiglon>0628 Gueriaigle|Normal|M|fast', '0629 Vostourno>0630 Vaututrice|Ténèbres|M|reach', '0631 Aflamanoir|Feu|M|bal', '0632 Fermite|Insecte|M|bal', '0633 Solochi>0634 Diamat>0635 Trioxhydre|Ténèbres|L|heavy',
 '0636 Pyronille>0637 Pyrax|Insecte|L|reach', '0638 Cobaltium|Acier|L|fast', '0639 Terrakium|Roche|L|heavy', '0640 Viridium|Plante|L|fast', '0641 Boréas|Vol|L|fast', '0642 Fulguris|Électrik|L|fast',
 '0643 Reshiram|Dragon|XL|heavy', '0644 Zekrom|Dragon|XL|heavy', '0645 Démétéros|Sol|L|heavy', '0646 Kyurem|Dragon|XL|heavy', '0647 Keldeo|Eau|M|fast', '0648 Meloetta|Normal|S|fast', '0649 Genesect|Insecte|L|fast',
 // --- Kalos
 '0664 Lépidonille>0665 Pérégrain>0666 Prismillon|Insecte|M|fast', '0667 Hélionceau>0668 Némélios|Normal|L|fast', '0669 Flabébé>0670 Floette>0671 Florges|Fée|M|reach', '0672 Cabriolaine>0673 Chevroum|Plante|L|bal',
 '0674 Pandespiègle>0675 Pandarbare|Combat|L|heavy', '0676 Couafarel|Normal|M|bal', '0677 Psystigri>0678 Mistigrix|Psy|M|fast', '0679 Monorpale>0680 Dimoclès>0681 Exagide|Acier|M|reach',
 '0682 Fluvetin>0683 Cocotine|Fée|M|bal', '0684 Sucroquin>0685 Cupcanaille|Fée|M|bal', '0686 Sepiatop>0687 Sepiatroce|Ténèbres|M|reach', '0688 Opermine>0689 Golgopathe|Roche|M|heavy',
 '0690 Venalgue>0691 Kravarech|Poison|M|reach', '0692 Flingouste>0693 Gamblast|Eau|L|reach', '0694 Galvaran>0695 Iguolta|Électrik|M|fast', '0696 Ptyranidur>0697 Rexillius|Roche|XL|heavy',
 '0698 Amagara>0699 Dragmara|Roche|XL|heavy', '0701 Brutalibré|Combat|L|fast', '0702 Dedenne|Électrik|S|fast', '0703 Strassie|Roche|S|bal', '0704 Mucuscule>0705 Colimucus>0706 Muplodocus|Dragon|L|heavy',
 '0707 Trousselin|Acier|S|bal', '0708 Brocélôme>0709 Desséliande|Spectre|M|bal', '0710 Pitrouille>0711 Banshitrouye|Spectre|M|bal', '0712 Grelaçon>0713 Séracrawl|Glace|L|heavy', '0714 Sonistrelle>0715 Bruyverne|Dragon|L|fast',
 '0716 Xerneas|Fée|XL|reach', '0717 Yveltal|Ténèbres|XL|reach', '0718 Zygarde|Dragon|XL|heavy', '0719 Diancie|Roche|S|fast', '0720 Hoopa|Psy|M|reach', '0721 Volcanion|Feu|L|heavy',
 // --- Alola
 '0731 Picassaut>0732 Piclairon>0733 Bazoucan|Normal|L|reach', '0734 Manglouton>0735 Argouste|Normal|M|bal', '0736 Larvibule>0737 Chrysapile>0738 Lucanon|Insecte|M|fast', '0739 Crabagarre>0740 Crabominable|Combat|L|heavy',
 '0741 Plumeline|Feu|S|fast', '0742 Bombydou>0743 Rubombelle|Insecte|S|fast', '0746 Froussardine|Eau|S|fast', '0747 Vorastérie>0748 Prédastérie|Poison|M|reach', '0749 Tiboudet>0750 Bourrinos|Sol|L|heavy',
 '0751 Araqua>0752 Tarenbulle|Eau|M|bal', '0753 Mimantis>0754 Floramantis|Plante|M|fast', '0755 Spododo>0756 Lampignon|Plante|M|bal', '0757 Tritox>0758 Malamandre|Poison|M|fast', '0759 Nounourson>0760 Chelours|Normal|L|heavy',
 '0761 Croquine>0762 Candine>0763 Sucreine|Plante|M|bal', '0764 Guérilande|Fée|M|fast', '0765 Gouroutan|Normal|M|bal', '0766 Quartermac|Combat|L|bal', '0767 Sovkipou>0768 Sarmuraï|Insecte|M|fast', '0773 Silvallié|Normal|L|fast',
 '0777 Togedemaru|Électrik|S|fast', '0779 Denticrisse|Eau|M|bal', '0782 Bébécaille>0783 Écaïd>0784 Ékaïser|Dragon|L|heavy', '0785 Tokorico|Électrik|M|fast', '0786 Tokopiyon|Psy|S|fast', '0787 Tokotoro|Plante|L|heavy',
 '0788 Tokopisco|Eau|M|reach', '0789 Cosmog>0790 Cosmovum>0791 Solgaleo/0792 Lunala|Psy|XL|heavy', '0800 Necrozma|Psy|XL|reach', '0801 Magearna|Acier|M|fast', '0802 Marshadow|Combat|M|fast', '0808 Meltan>0809 Melmetal|Acier|XL|heavy',
 // --- Galar
 '0819 Rongourmand>0820 Rongrigou|Normal|M|bal', '0824 Larvadar>0825 Coléodôme>0826 Astronelle|Insecte|M|reach', '0827 Goupilou>0828 Roublenard|Ténèbres|M|fast', '0831 Moumouton>0832 Moumouflon|Normal|M|heavy',
 '0833 Khélocrok>0834 Torgamord|Eau|L|heavy', '0835 Voltoutou>0836 Fulgudog|Électrik|M|fast', '0837 Charbi>0838 Wagomine>0839 Monthracite|Roche|L|heavy', '0840 Verpom>0841 Pomdrapi/0842 Dratatin|Plante|M|heavy',
 '0843 Dunaja>0844 Dunaconda|Sol|L|reach', '0846 Embrochet>0847 Hastacuda|Eau|M|fast', '0848 Toxizap>0849 Salarsen|Électrik|L|bal', '0850 Grillepattes>0851 Scolocendre|Feu|L|reach', '0852 Poulpaf>0853 Krakos|Combat|M|heavy',
 '0854 Théffroi>0855 Polthégeist|Spectre|M|bal', '0856 Bibichut>0857 Chapotus>0858 Sorcilence|Psy|L|reach', '0859 Grimalin>0860 Fourbelin>0861 Angoliath|Ténèbres|L|heavy', '0870 Hoplopop|Combat|L|reach',
 '0872 Frissonille>0873 Beldeneige|Glace|M|fast', '0875 Bekaglaçon|Glace|M|bal', '0877 Morpeko|Électrik|S|fast', '0884 Duralugon|Acier|XL|reach', '0885 Fantyrm>0886 Dispareptil>0887 Lanssorien|Dragon|L|fast',
 '0888 Zacian|Fée|L|fast', '0889 Zamazenta|Combat|L|heavy', '0890 Éthernatos|Dragon|XL|heavy', '0891 Wushours>0892 Shifours|Combat|L|bal', '0894 Regieleki|Électrik|M|fast', '0895 Regidrago|Dragon|L|heavy',
 '0896 Blizzeval|Glace|L|heavy', '0897 Spectreval|Spectre|L|fast', '0898 Calyrex|Psy|L|reach',
 // --- Paldea
 '0917 Tissenboule>0918 Filentrappe|Insecte|M|fast', '0921 Pohm>0922 Pohmotte>0923 Pohmarmotte|Électrik|M|fast', '0924 Compagnol>0925 Famignol|Normal|S|fast', '0926 Pâtachiot>0927 Briochien|Fée|M|bal',
 '0928 Olivini>0929 Olivado>0930 Arboliva|Plante|M|reach', '0931 Tapatoès|Normal|M|fast', '0932 Nacli>0933 Naclstack>0934 Garganacl|Roche|L|heavy', '0936 Carmadura|Feu|M|reach', '0937 Malvalame|Feu|M|reach',
 '0951 Pimito>0952 Scovilain|Plante|M|bal', '0957 Forgerette>0958 Forgella>0959 Forgelina|Fée|M|heavy', '0960 Taupikeau>0961 Triopikeau|Eau|M|fast', '0962 Lestombaile|Vol|M|fast', '0963 Dofin>0964 Superdofin|Eau|L|fast',
 '0965 Vrombi>0966 Vrombotor|Acier|M|fast', '0967 Motorizard|Dragon|M|fast', '0968 Ferdeter|Acier|L|heavy', '0971 Toutombe>0972 Tomberro|Spectre|M|bal', '0974 Balbalèze>0975 Délestin|Glace|XL|heavy',
 '0999 Mordudor>1000 Gromago|Acier|M|reach', '1007 Koraidon|Combat|XL|heavy', '1008 Miraidon|Électrik|XL|fast',
];
const NEW_TYPE_OF = {};
const TYPE_COL = { Normal:'#c8b89a', Feu:'#ff7a2b', Eau:'#4a90e2', Plante:'#5bbf5b', Électrik:'#ffd93b', Glace:'#7be3ff', Combat:'#d2553a', Poison:'#a550d0', Sol:'#c9a35a', Vol:'#9ab8ff', Psy:'#ff7ad9', Insecte:'#9ac43a', Roche:'#b8a86a', Spectre:'#7a5ab0', Dragon:'#6a5ae8', Ténèbres:'#6a5a70', Acier:'#a8b4c8', Fée:'#ffb0d8' };
const TYPE_KIT = {
  Normal:['straight', 'dash', 'flap', 'counter'], Feu:['fan', 'tackle', 'rocket', 'slam'], Eau:['wave', 'dash', 'spin', 'counter'], Plante:['spread', 'slash', 'glide', 'heal'], Électrik:['straight', 'blink', 'teleport', 'mine'],
  Glace:['spread', 'slash', 'glide', 'reflect'], Combat:['orb', 'dash', 'burst', 'counter'], Poison:['arc', 'pounce', 'flap', 'mine'], Sol:['wave', 'tackle', 'spin', 'quake'], Vol:['boomerang', 'dash', 'flap', 'reflect'],
  Psy:['orb', 'blink', 'warp', 'reflect'], Insecte:['fan', 'pounce', 'flap', 'mine'], Roche:['arc', 'tackle', 'spin', 'slam'], Spectre:['homing', 'pounce', 'teleport', 'mine'], Dragon:['beam', 'dash', 'glide', 'boost'],
  Ténèbres:['boomerang', 'blink', 'teleport', 'counter'], Acier:['beam', 'slash', 'rocket', 'reflect'], Fée:['spread', 'blink', 'flap', 'heal'],
};
let NEWDEX_SKIPPED = 0;
(function addNewDex() {
  const have = new Set(ROSTER.map(r => r[0])); FAMILIES.forEach(fam => fam.forEach(st => st.forEach(id => have.add(id))));
  const order = ['S', 'M', 'L', 'XL'];
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => clampN(Math.round(v + k), 0, 255); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); };
  for (const line of NEWDEX) {
    const [stg, type, size, style] = line.split('|');
    const stages = stg.split('>').map(s => s.split('/').map(t => { const sp = t.indexOf(' '); return { id:t.slice(0, sp), name:t.slice(sp + 1).replace(/_/g, ' ') }; }));
    const ids = [].concat(...stages).map(x => x.id);
    if (ids.some(id => have.has(id))) { NEWDEX_SKIPPED++; continue; }      // sécurité : jamais de doublon d'identifiant
    ids.forEach(id => have.add(id));
    const base = ids[0], col = shade(TYPE_COL[type] || '#cccccc', (hashStr(base) % 7 - 3) * 9), kit = TYPE_KIT[type] || TYPE_KIT.Normal;
    const kits = ['nb', 'sb', 'ub', 'db'].map((s, k) => hashStr(base + s) % 100 < 55 ? POOLS[s][hashStr(base + s + 'x') % POOLS[s].length] : kit[k]);
    const fi = order.indexOf(size), n = stages.length;
    stages.forEach((forms, si) => forms.forEach(f => {
      const rel = si - (n - 1), young = rel < 0;                          // 0 = dernier stade, < 0 = stades plus jeunes
      const row = [f.id, f.name, col, order[clampN(fi + rel, 0, 3)], young && style === 'heavy' ? 'bal' : style].concat(kits);
      if (young) row.push({ d:Math.max(.7, 1 + .1 * rel), wt:Math.max(.7, 1 + .12 * rel), sp:1 - .04 * rel });
      ROSTER.push(row); NEW_TYPE_OF[f.id] = type;
    }));
    FAMILIES.push(stages.map(s => s.map(x => x.id)));
  }
  FAMILIES.sort((a, b) => a[0][0] < b[0][0] ? -1 : 1);                    // menu de sélection dans l'ordre du Pokédex
})();
