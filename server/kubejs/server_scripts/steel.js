// Server balance: Hazenn's Stuff crude metal (4 iron + 5 coal) stays as the early, expensive steel route, but needs a blast
// furnace; the plain-furnace recipe is removed.
ServerEvents.recipes(event => {
	event.remove({ id: 'minecraft:steel_ingot_from_smelting_crude_metal' })
})
