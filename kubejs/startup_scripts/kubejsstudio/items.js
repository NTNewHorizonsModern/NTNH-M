// kubejsstudio registry additions; re-apply merges by id
StartupEvents.registry('item', event => {
    event.create('kubejs:flint_pickaxe', 'pickaxe').displayName('Flint Pickaxe').texture('minecraft:item/wooden_pickaxe').maxStackSize(1).maxDamage(200).tier('wood').attackDamageBaseline(1).speedBaseline(-2.8)
    event.create('kubejs:flint_hatchet', 'axe').displayName('Flint Hatchet').texture('minecraft:item/wooden_axe').maxStackSize(1).maxDamage(60).tier('wood').attackDamageBaseline(4).speedBaseline(-2.8)
    event.create('ntnhm:fluid_cell_component_1k').displayName('1k ME Fluid Storage Component').texture('ntnh:item/fluid_part.0')
    event.create('ntnhm:fluid_cell_component_4k').displayName('4k ME Fluid Storage Component').texture('ntnh:item/fluid_part.1')
    event.create('ntnhm:fluid_cell_component_16k').displayName('16k ME Fluid Storage Component').texture('ntnh:item/fluid_part.2')
    event.create('ntnhm:fluid_cell_component_64k').displayName('64k ME Fluid Storage Component').texture('ntnh:item/fluid_part.3')
    event.create('ntnhm:fluid_cell_component_256k').displayName('256k ME Fluid Component').texture('ntnh:item/fluid_part.4')
    event.create('ntnhm:fluid_cell_component_1m').displayName('1M ME Fluid Component').texture('ntnh:item/fluid_part.5')
    event.create('ntnhm:fluid_cell_component_4m').displayName('4M ME Fluid Component').texture('ntnh:item/fluid_part.6')
    event.create('ntnhm:fluid_cell_component_16m').displayName('16M ME Fluid Component').texture('ntnh:item/fluid_part.7')
})
