// Server balance: Oblecat Field Systems' Portable Force Field Generator (energyfield:shield_amulet) blocks every hit while it has
// charge, so it replaces its 3x3 iron/gold/comparator recipe with a 5x7 Mechanical Crafter build, a solid upright block like the
// device itself: naquadah side rails (Stargate Journey) and sturdy corners (Create); a Tesla Coil projector (Immersive
// Engineering) over a miniaturised Energy Field Generator at the top; the front lens in the middle, a High Energy Fluid cell ringed
// by four Field Emitter Cores with Advanced Energy Crystals and IE electronics; AE2 processors to modulate the field; Flux Cores
// for the charging stand link, a Nether Star, and an AE2 Dense Energy Cell in the base. The High Energy Fluid "bucket" is a
// battery item (nothing comes back).
ServerEvents.recipes(event => {
	event.remove({ id: 'energyfield:shield_amulet' })

	event.recipes.create.mechanical_crafting('energyfield:shield_amulet', [
		'SMTMS',
		'APGPA',
		'ACECA',
		'AEHEA',
		'AKEKA',
		'AXZXA',
		'SLDLS'
	], {
		S: 'create:sturdy_sheet',
		M: 'create:precision_mechanism',
		T: 'immersiveengineering:tesla_coil',
		A: 'sgjourney:naquadah_iron_alloy',
		P: 'ae2:engineering_processor',
		G: 'energyfield:energy_field_generator',
		C: 'sgjourney:advanced_energy_crystal',
		E: 'energyfield:field_emitter_core',
		H: 'energyfield:energy_fluid_high_bucket',
		K: 'immersiveengineering:component_electronic_adv',
		X: 'fluxnetworks:flux_core',
		Z: 'minecraft:nether_star',
		L: 'ae2:calculation_processor',
		D: 'ae2:dense_energy_cell'
	}).id('foreverworld:oblecat/shield_amulet')
})
