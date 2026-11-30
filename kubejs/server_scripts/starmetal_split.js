// Fix: Astral Sorcery's starmetal and Discerning the Eldritch's starmetal are unrelated metals that only share a name, but both
// were in c:ingots/starmetal, so Discerning's ingot was accepted by Astral's altar recipes (the only users of that tag).
ServerEvents.tags('item', event => {
	event.remove('c:ingots/starmetal', 'discerning_the_eldritch:starmetal_ingot')
})
