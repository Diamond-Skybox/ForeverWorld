// Server balance: Advanced AE's Quantum armor is built on PneumaticCraft's Pneumatic armor instead of netherite armor.
// (Upgrades installed in the pneumatic piece are not carried over.)
ServerEvents.recipes(event => {
	const pieces = { helmet: 'quantum_helmet', chestplate: 'quantum_chest', leggings: 'quantum_leggings', boots: 'quantum_boots' }
	Object.keys(pieces).forEach(slot => {
		event.replaceInput({ id: `advanced_ae:${pieces[slot]}` }, `minecraft:netherite_${slot}`, `pneumaticcraft:pneumatic_${slot}`)
	})
})
