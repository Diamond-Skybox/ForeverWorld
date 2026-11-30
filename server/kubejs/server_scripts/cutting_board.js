// Server balance: the Farmer's Delight cutting board (and Hands On Delight's board, which reads the same recipes) is for food.
// Removed: dyes, stripping (except Farmer's Delight's vanilla logs and wood, the only source of Tree Bark), salvaging
// (furniture, boats, armor, blocks -> materials) and other non-food cuts. Wild crops keep their crops but no longer give dye.
// The five Farmer's Cutting add-ons (modded woods) were dropped from the pack instead. Generated from the recipes in the
// 2026-11-29 pack; new mods' non-food cutting recipes are not caught automatically.
ServerEvents.recipes(event => {
	const removed = []
	// pure dye recipes (16)
	;[
		'aquaculturedelight:cutting/knife/leech',
		'farmersdelight:cutting/allium',
		'farmersdelight:cutting/azure_bluet',
		'farmersdelight:cutting/blue_orchid',
		'farmersdelight:cutting/cornflower',
		'farmersdelight:cutting/dandelion',
		'farmersdelight:cutting/ink_sac',
		'farmersdelight:cutting/lily_of_the_valley',
		'farmersdelight:cutting/orange_tulip',
		'farmersdelight:cutting/oxeye_daisy',
		'farmersdelight:cutting/pink_tulip',
		'farmersdelight:cutting/poppy',
		'farmersdelight:cutting/red_tulip',
		'farmersdelight:cutting/torchflower',
		'farmersdelight:cutting/white_tulip',
		'farmersdelight:cutting/wither_rose',
	].forEach(id => removed.push(id))
	// stripping: modded woods, bamboo (54)
	;[
		'aquaculturedelight:cutting/axe/driftwood',
		'arsdelight:cutting/archwood_log',
		'arsdelight:cutting/archwood_wood',
		'arsdelight:cutting/blue_archwood_log',
		'arsdelight:cutting/blue_archwood_wood',
		'arsdelight:cutting/green_archwood_log',
		'arsdelight:cutting/green_archwood_wood',
		'arsdelight:cutting/orange_archwood_log',
		'arsdelight:cutting/orange_archwood_wood',
		'arsdelight:cutting/purple_archwood_log',
		'arsdelight:cutting/purple_archwood_wood',
		'arsdelight:cutting/red_archwood_log',
		'arsdelight:cutting/red_archwood_wood',
		'arsdelight:cutting/white_archwood_log',
		'arsdelight:cutting/white_archwood_wood',
		'arsdelight:cutting/yellow_archwood',
		'arsdelight:cutting/yellow_archwood_log',
		'crabbersdelight:cutting/palm_log',
		'culturaldelights:cutting/avocado_log',
		'culturaldelights:cutting/avocado_wood',
		'culturaldelights:cutting/beanstalk',
		'culturaldelights:cutting/jungle_log_cinnamon',
		'culturaldelights:cutting/jungle_wood_cinnamon',
		'culturaldelights:cutting/lemon_log',
		'culturaldelights:cutting/lemon_wood',
		'farmersdelight:cutting/bamboo_block',
		'farmersdelight:cutting/palm_log',
		'farmersdelight:cutting/palm_wood',
		'farmersdelight:integration/silentgear/cutting/netherwood',
		'malum:farmersdelight/cutting/exposed_runewood_log',
		'malum:farmersdelight/cutting/exposed_soulwood_log',
		'malum:farmersdelight/cutting/runewood',
		'malum:farmersdelight/cutting/runewood_log',
		'malum:farmersdelight/cutting/soulwood',
		'malum:farmersdelight/cutting/soulwood_log',
		'trailandtales_delight:cutting/crystal_wood_log',
		'twilightdelight:stripping/stripped_canopy_log',
		'twilightdelight:stripping/stripped_canopy_wood',
		'twilightdelight:stripping/stripped_dark_log',
		'twilightdelight:stripping/stripped_dark_wood',
		'twilightdelight:stripping/stripped_mangrove_log',
		'twilightdelight:stripping/stripped_mangrove_wood',
		'twilightdelight:stripping/stripped_mining_log',
		'twilightdelight:stripping/stripped_mining_wood',
		'twilightdelight:stripping/stripped_sorting_log',
		'twilightdelight:stripping/stripped_sorting_wood',
		'twilightdelight:stripping/stripped_time_log',
		'twilightdelight:stripping/stripped_time_wood',
		'twilightdelight:stripping/stripped_transformation_log',
		'twilightdelight:stripping/stripped_transformation_wood',
		'twilightdelight:stripping/stripped_twilight_oak_log',
		'twilightdelight:stripping/stripped_twilight_oak_wood',
		'vampirism:cutting/cursed_spruce_log',
		'vampirism:cutting/dark_spruce_log',
	].forEach(id => removed.push(id))
	// salvaging (57)
	;[
		'crabbersdelight:cutting/palm_door',
		'crabbersdelight:cutting/palm_hanging_sign',
		'crabbersdelight:cutting/palm_sign',
		'crabbersdelight:cutting/palm_trapdoor_bottom',
		'culturaldelights:cutting/beanstalk_chest_raft',
		'culturaldelights:cutting/beanstalk_furniture',
		'farmersdelight:cutting/bamboo_basket',
		'farmersdelight:cutting/clay',
		'farmersdelight:cutting/gravel',
		'farmersdelight:cutting/palm_door',
		'farmersdelight:cutting/palm_hanging_sign',
		'farmersdelight:cutting/palm_sign',
		'farmersdelight:cutting/palm_trapdoor',
		'farmersdelight:cutting/wooden_basket',
		'farmersdelight:salvaging/acacia_chest_boat',
		'farmersdelight:salvaging/acacia_furniture',
		'farmersdelight:salvaging/amethyst_block',
		'farmersdelight:salvaging/bamboo_chest_raft',
		'farmersdelight:salvaging/bamboo_furniture',
		'farmersdelight:salvaging/birch_chest_boat',
		'farmersdelight:salvaging/birch_furniture',
		'farmersdelight:salvaging/bricks',
		'farmersdelight:salvaging/cherry_chest_boat',
		'farmersdelight:salvaging/cherry_furniture',
		'farmersdelight:salvaging/chest_minecart',
		'farmersdelight:salvaging/crimson_furniture',
		'farmersdelight:salvaging/dark_oak_chest_boat',
		'farmersdelight:salvaging/dark_oak_furniture',
		'farmersdelight:salvaging/deepslate',
		'farmersdelight:salvaging/furnace_minecart',
		'farmersdelight:salvaging/hopper_minecart',
		'farmersdelight:salvaging/jungle_chest_boat',
		'farmersdelight:salvaging/jungle_furniture',
		'farmersdelight:salvaging/leather_armor',
		'farmersdelight:salvaging/leather_horse_armor',
		'farmersdelight:salvaging/mangrove_chest_boat',
		'farmersdelight:salvaging/mangrove_furniture',
		'farmersdelight:salvaging/nether_bricks',
		'farmersdelight:salvaging/oak_chest_boat',
		'farmersdelight:salvaging/oak_furniture',
		'farmersdelight:salvaging/quartz_block',
		'farmersdelight:salvaging/saddle',
		'farmersdelight:salvaging/spruce_chest_boat',
		'farmersdelight:salvaging/spruce_furniture',
		'farmersdelight:salvaging/stone',
		'farmersdelight:salvaging/tnt_minecart',
		'farmersdelight:salvaging/warped_furniture',
		'rusticdelight:wool',
		'rusticdelight:wool_carpet',
		'twilightdelight:cutting/phantom_chestplate',
		'twilightdelight:cutting/phantom_helmet',
		'vampiresdelight:salvaging/armor_of_swiftness_enchanced',
		'vampiresdelight:salvaging/armor_of_swiftness_normal',
		'vampiresdelight:salvaging/armor_of_swiftness_ultimate',
		'vampiresdelight:salvaging/cursed_spruce_furniture',
		'vampiresdelight:salvaging/dark_spruce_furniture',
		'vampirism:salvaging/dark_stone',
	].forEach(id => removed.push(id))
	// other non-food cuts (7)
	;[
		'corn_delight:cutting/corncob',
		'delighto_flight:cutting/phantom_membrane',
		'farmers_spell:cutting/mithril_scrap',
		'minecraft:cutting/torchflower',
		'ramadandelight:cutting/cutting/calcite_from_mosaic_tiles',
		'twilightdelight:cutting/alpha_yeti_trophy',
		'vegandelight:cutting/feather',
	].forEach(id => removed.push(id))
	removed.forEach(id => event.remove({ id: id }))
	// wild crops: same recipe without the dye (24)
	event.remove({ id: 'aquaculturedelight:cutting/knife/algae' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "aquaculture:algae"}], "result": [{"chance": 0.25, "item": {"count": 1, "id": "minecraft:seagrass"}}, {"chance": 0.25, "item": {"count": 1, "id": "minecraft:kelp"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/aquaculturedelight/algae')
	event.remove({ id: 'culturaldelights:cutting/wild_cucumbers' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "culturaldelights:wild_cucumbers"}], "tool": {"tag": "c:tools/knife"}, "result": [{"item": {"count": 1, "id": "culturaldelights:cucumber"}}, {"item": {"count": 1, "id": "culturaldelights:cucumber_seeds"}}]}).id('foreverworld:cutting/culturaldelights/wild_cucumbers')
	event.remove({ id: 'culturaldelights:cutting/wild_eggplants' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "culturaldelights:wild_eggplants"}], "tool": {"tag": "c:tools/knife"}, "result": [{"item": {"count": 1, "id": "culturaldelights:white_eggplant"}}, {"item": {"count": 1, "id": "culturaldelights:eggplant_seeds"}}]}).id('foreverworld:cutting/culturaldelights/wild_eggplants')
	event.remove({ id: 'farmersdelight:cutting/wild_beetroots' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "farmersdelight:wild_beetroots"}], "result": [{"item": {"count": 1, "id": "minecraft:beetroot_seeds"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/farmersdelight/wild_beetroots')
	event.remove({ id: 'farmersdelight:cutting/wild_cabbages' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "farmersdelight:wild_cabbages"}], "result": [{"item": {"count": 1, "id": "farmersdelight:cabbage_seeds"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/farmersdelight/wild_cabbages')
	event.remove({ id: 'farmersdelight:cutting/wild_carrots' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "farmersdelight:wild_carrots"}], "result": [{"item": {"count": 1, "id": "minecraft:carrot"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/farmersdelight/wild_carrots')
	event.remove({ id: 'farmersdelight:cutting/wild_onions' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "farmersdelight:wild_onions"}], "result": [{"item": {"count": 1, "id": "farmersdelight:onion"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/farmersdelight/wild_onions')
	event.remove({ id: 'farmersdelight:cutting/wild_potatoes' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "farmersdelight:wild_potatoes"}], "result": [{"item": {"count": 1, "id": "minecraft:potato"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/farmersdelight/wild_potatoes')
	event.remove({ id: 'farmersdelight:cutting/wild_tomatoes' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "farmersdelight:wild_tomatoes"}], "result": [{"item": {"count": 1, "id": "farmersdelight:tomato_seeds"}}, {"chance": 0.2, "item": {"count": 1, "id": "farmersdelight:tomato"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/farmersdelight/wild_tomatoes')
	event.remove({ id: 'ramadandelight:cutting/cutting/wild_parsley' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "ramadandelight:wild_parsley"}], "result": [{"item": {"count": 1, "id": "ramadandelight:parsley"}}, {"item": {"count": 1, "id": "ramadandelight:parsley_seeds"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/ramadandelight/wild_parsley')
	event.remove({ id: 'rusticdelight:cutting/wild_bell_peppers' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "rusticdelight:wild_bell_peppers"}], "result": [{"item": {"count": 1, "id": "rusticdelight:bell_pepper_seeds"}}, {"chance": 0.3, "item": {"count": 1, "id": "rusticdelight:bell_pepper_red"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/rusticdelight/wild_bell_peppers')
	event.remove({ id: 'rusticdelight:cutting/wild_coffee' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "rusticdelight:wild_coffee"}], "result": [{"item": {"count": 1, "id": "rusticdelight:coffee_beans"}}, {"chance": 0.3, "item": {"count": 1, "id": "rusticdelight:coffee_beans"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/rusticdelight/wild_coffee')
	event.remove({ id: 'rusticdelight:cutting/wild_cotton' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "rusticdelight:wild_cotton"}], "result": [{"item": {"count": 1, "id": "rusticdelight:cotton_seeds"}}, {"chance": 0.3, "item": {"count": 1, "id": "rusticdelight:cotton_boll"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/rusticdelight/wild_cotton')
	event.remove({ id: 'rusticdelight:cutting/wild_dark_bell_peppers' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "rusticdelight:wild_dark_bell_peppers"}], "result": [{"item": {"count": 1, "id": "rusticdelight:dark_bell_pepper_seeds"}}, {"chance": 0.3, "item": {"count": 1, "id": "rusticdelight:bell_pepper_purple"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/rusticdelight/wild_dark_bell_peppers')
	event.remove({ id: 'rusticdelight:cutting/wild_pale_bell_peppers' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "rusticdelight:wild_pale_bell_peppers"}], "result": [{"item": {"count": 1, "id": "rusticdelight:pale_bell_pepper_seeds"}}, {"chance": 0.3, "item": {"count": 1, "id": "rusticdelight:bell_pepper_pink"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/rusticdelight/wild_pale_bell_peppers')
	event.remove({ id: 'sunflowerdelight:cutting/lilac' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "minecraft:lilac"}], "result": [{"chance": 0.3, "item": {"count": 2, "id": "sunflowerdelight:lilac_flower"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/sunflowerdelight/lilac')
	event.remove({ id: 'sunflowerdelight:cutting/peony' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "minecraft:peony"}], "result": [{"chance": 0.3, "item": {"count": 2, "id": "sunflowerdelight:peony_flower"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/sunflowerdelight/peony')
	event.remove({ id: 'sunflowerdelight:cutting/pitcher_plant' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "minecraft:pitcher_plant"}], "result": [{"chance": 0.3, "item": {"count": 2, "id": "sunflowerdelight:small_pitcher_plant_petal"}}, {"chance": 0.2, "item": {"count": 1, "id": "sunflowerdelight:big_pitcher_plant_petal"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/sunflowerdelight/pitcher_plant')
	event.remove({ id: 'sunflowerdelight:cutting/rose_bush' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "minecraft:rose_bush"}], "result": [{"chance": 0.3, "item": {"count": 2, "id": "sunflowerdelight:rosebud"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/sunflowerdelight/rose_bush')
	event.remove({ id: 'sunflowerdelight:cutting/spawn/sunflower_spawn' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "spawn:sunflower"}], "result": [{"chance": 0.3, "item": {"count": 2, "id": "sunflowerdelight:sunflower_seed"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/sunflowerdelight/sunflower_spawn')
	event.remove({ id: 'sunflowerdelight:cutting/sunflower' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "minecraft:sunflower"}], "result": [{"chance": 0.3, "item": {"count": 2, "id": "sunflowerdelight:sunflower_seed"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/sunflowerdelight/sunflower')
	event.remove({ id: 'ubesdelight:farmersdelight/cutting/lemongrass_from_wild_lemongrass' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "ubesdelight:wild_lemongrass"}], "result": [{"item": {"count": 1, "id": "ubesdelight:lemongrass"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/ubesdelight/lemongrass_from_wild_lemongrass')
	event.remove({ id: 'ubesdelight:farmersdelight/cutting/ube_from_wild_ube' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "ubesdelight:wild_ube"}], "result": [{"item": {"count": 1, "id": "ubesdelight:ube"}}], "tool": {"tag": "c:tools/knife"}}).id('foreverworld:cutting/ubesdelight/ube_from_wild_ube')
	event.remove({ id: 'vampiresdelight:cutting/wild_garlic' })
	event.custom({"type": "farmersdelight:cutting", "ingredients": [{"item": "vampiresdelight:wild_garlic"}], "result": [{"item": {"count": 1, "id": "vampirism:garlic"}}], "tool": [{"type": "farmersdelight:item_ability", "action": "knife_dig"}, {"tag": "c:tools/knife"}]}).id('foreverworld:cutting/vampiresdelight/wild_garlic')
})
