import { ExpansionData } from "../types";
export const classic: ExpansionData = {
  key: "classic",
  name: "WoW Classic",
  buffs: {
    Stats5: {
    label: "Stats +5%",
    description: "Strength, Agility, and Intellect increased by 5%.",
    spells: [
      { id: 1126, name: "Mark of the Wild" },
      { id: 20217, name: "Blessing of Kings" }, 
      { id: 115921, name: "Legacy of the Emperor" },    
      { id: 90363, name: "Embrace of the Shale Spider" } 
    ]
  },

  Stamina10: {
    label: "Stamina +10%",
    description: "Increases Stamina by 10%.",
    spells: [
      { id: 21562, name: "Power Word: Fortitude" },     
      { id: 469,   name: "Commanding Shout" },         
      { id: 90364, name: "Qiraji Fortitude" },          
      { id: 109773, name: "Dark Intent (Stamina aura)*" } 
    ]
  },

  AttackPower10: {
    label: "Attack Power +10%",
    description: "Increases melee and ranged attack power by 10%.",
    spells: [
      { id: 6673,  name: "Battle Shout" },     
      { id: 57330, name: "Horn of Winter" },    
      { id: 19506, name: "Trueshot Aura" }      
    ]
  },

  PhysHaste10: {
    label: "Attack Speed +10%",
    description: "Increases melee & ranged attack speed by 10%.",
    spells: [
      { id: 55610, name: "Unholy Aura / Improved Icy Talons" }, 
      { id: 113742, name: "Swiftblade's Cunning" },             
      { id: 30809,  name: "Unleashed Rage" },                   
      { id: 128432, name: "Cackling Howl" },                    
      { id: 128433, name: "Serpent's Swiftness" }              
    ]
  },

  SpellHaste5: {
    label: "Spell Haste +5%",
    description: "Increases spell casting speed by 5%.",
    spells: [
      { id: 24907, name: "Moonkin Aura" },            
      { id: 49868, name: "Mind Quickening" },        
      { id: 51470, name: "Elemental Oath" },          
      { id: 135678, name: "Spore Cloud" }            
    ]
  },

  SpellPower10: {
    label: "Spell Power +10%",
    description: "Increases spell power by 10%.",
    spells: [
      { id: 1459,   name: "Arcane Brilliance" }, 
      { id: 77747,  name: "Burning Wrath" },     
      { id: 109773, name: "Dark Intent" },       
      { id: 126309, name: "Still Water" }      
    ]
  },

  Crit5: {
    label: "Critical Strike +5%",
    description: "Increases melee/ranged/spell crit chance by 5%.",
    spells: [
      { id: 17007,  name: "Leader of the Pack" },         
      { id: 116781, name: "Legacy of the White Tiger" }, 
      { id: 1459,   name: "Arcane Brilliance" },          
      { id: 90309,  name: "Terrifying Roar" },           
      { id: 126309, name: "Still Water" },               
      { id: 24604,  name: "Furious Howl" }                
    ]
  },

  Mastery5: {
    label: "Mastery +5%",
    description: "Increases Mastery by 5.",
    spells: [
      { id: 19740,  name: "Blessing of Might" },     
      { id: 116956, name: "Grace of Air" },          
      { id: 93435,  name: "Roar of Courage" },      
      { id: 90355,  name: "Spirit Beast Blessing" }  
    ]
  }
  },
  debuffs: {WeakenedArmor12: {
    label: "Weakened Armor (-12%)",
    description: "Target armor reduced by 12%.",
    spells: [
      { id: 113746, name: "Weakened Armor (from various)" },
      { id: 770,    name: "Faerie Fire" },                   
      { id: 8647,   name: "Expose Armor" },                  
      { id: 7386,   name: "Sunder Armor" },                  
      { id: 50498,  name: "Tear Armor" },                    
      { id: 50285,  name: "Dust Cloud" }                     
    ]
  },

  PhysicalVuln4: {
    label: "Physical Vulnerability (+4%)",
    description: "Target takes 4% more physical damage.",
    spells: [
      { id: 81326,  name: "Brittle Bones" },              
      { id: 58410,  name: "Ebon Plaguebringer" },         
      { id: 81328,  name: "Judgments of the Bold" },      
      { id: 86346,  name: "Colossus Smash" },             
      { id: 35290,  name: "Gore/Stampede/Acid Spit/Ravage (pet family)" } 
    ]
  },

  MagicVuln8: {
    label: "Magic Vulnerability (+8%)",
    description: "Target takes 8% more spell damage.",
    spells: [
      { id: 1490,   name: "Curse of the Elements" }, 
      { id: 113746, name: "Master Poisoner/other variants" }, 
      { id: 34889,  name: "Acid Spit / similar (pet)" }       
    ]
  },

  WeakenedBlows10: {
    label: "Weakened Blows (-10% Phys dmg done)",
    description: "Reduces target’s physical damage done by 10%.",
    spells: [
      { id: 81229,  name: "Scarlet Fever / Blood Plague trigger" },
      { id: 106830, name: "Thrash" },
      { id: 115181, name: "Keg Smash" },
      { id: 53595,  name: "Hammer of the Righteous" },
      { id: 6343,   name: "Thunder Clap" },
      { id: 24423,  name: "Demoralizing Roar/Screech (pet)" }
    ]
  },

  SlowCasting30: {
    label: "Slow Casting (-30%)",
    description: "Reduces target’s casting speed by 30%.",
    spells: [
      { id: 5761,  name: "Mind-numbing Poison" },
      { id: 116,   name: "Slow (Mage effect)" },
      { id: 73975, name: "Necrotic Strike" },
      { id: 109466, name: "Curse/Effects (Warlock variants)" },
      { id: 58604, name: "Lava Breath / Spore Cloud (pets)" }
    ]
  },

  MortalWounds25: {
    label: "Mortal Wounds (-25% healing)",
    description: "Reduces healing received by 25%.",
    spells: [
      { id: 12294, name: "Mortal Strike" },
      { id: 100130, name: "Wild Strike" },
      { id: 8680,  name: "Wound Poison" },
      { id: 82654, name: "Widow Venom" },
      { id: 115080, name: "Rising Sun Kick" }
    ]
  }},
  provides: {
    DeathKnight: {
    Blood:      ["AttackPower10", "WeakenedBlows10"],
    Frost:      ["AttackPower10", "PhysHaste10", "PhysicalVuln4"],
    Unholy:     ["AttackPower10", "PhysHaste10", "PhysicalVuln4"]
  },

  Druid: {
    Balance:    ["SpellHaste5", "Stats5"],
    Feral:      ["Crit5", "WeakenedBlows10"],
    Guardian:   ["Crit5", "WeakenedBlows10", "Stats5"],
    Restoration:["Stats5"]
  },

  Hunter: {
    BeastMastery: ["AttackPower10"],
    Marksmanship: ["AttackPower10"],
    Survival:     ["AttackPower10"]
  },

  Mage: {
    Arcane:   ["SpellPower10", "Crit5"],
    Fire:     ["SpellPower10", "Crit5"],
    Frost:    ["SpellPower10", "Crit5"]
  },

  Monk: {
    Brewmaster:  ["Stats5", "WeakenedBlows10"],
    Mistweaver:  ["Stats5"],
    Windwalker:  ["Stats5", "Crit5", "MortalWounds25"]
  },

  Paladin: {
    Holy:       ["Mastery5"],
    Protection: ["Mastery5", "WeakenedBlows10"],
    Retribution:["Mastery5", "PhysicalVuln4", "WeakenedBlows10"]
  },

  Priest: {
    Discipline: ["Stamina10"],
    Holy:       ["Stamina10"],
    Shadow:     ["SpellHaste5", "Stamina10"]
  },

  Rogue: {
    Assassination: ["PhysHaste10", "MagicVuln8", "SlowCasting30", "MortalWounds25", "WeakenedArmor12"],
    Combat:        ["PhysHaste10", "MortalWounds25", "WeakenedArmor12", "SlowCasting30"],
    Subtlety:      ["PhysHaste10", "MortalWounds25", "WeakenedArmor12", "SlowCasting30"]
  },

  Shaman: {
    Elemental:   ["SpellPower10", "SpellHaste5"],
    Enhancement: ["PhysHaste10", "Mastery5"],
    Restoration: ["Mastery5"]
  },

  Warlock: {
    Affliction:  ["SpellPower10", "Stamina10", "MagicVuln8"],
    Demonology:  ["SpellPower10", "Stamina10", "MagicVuln8"],
    Destruction: ["SpellPower10", "Stamina10", "MagicVuln8"]
  },

  Warrior: {
    Arms:       ["AttackPower10", "PhysicalVuln4", "MortalWounds25", "WeakenedArmor12"],
    Fury:       ["AttackPower10", "MortalWounds25"],
    Protection: ["AttackPower10", "WeakenedArmor12", "WeakenedBlows10"]
  }
},
    classes: {
        DeathKnight: {
            color: "#C41E3A",
            specs: [
                { name: "Blood", iconId: "spell_deathknight_bloodpresence" },
                { name: "Frost", iconId: "spell_deathknight_frostpresence" },
                { name: "Unholy", iconId: "spell_deathknight_unholypresence" },
            ],
        },
        Druid: {
            color: "#FF7C0A",
            specs: [
                { name: "Balance", iconId: "spell_nature_starfall" },
                { name: "Feral", iconId: "ability_druid_catform" },
                { name: "Guardian", iconId: "ability_racial_bearform" },
                { name: "Restoration", iconId: "spell_nature_healingtouch" },
            ],
        },
        Hunter: {
            color: "#AAD372",
            specs: [
                { name: "Beast Mastery", iconId: "ability_hunter_bestialdiscipline" },
                { name: "Marksmanship", iconId: "ability_hunter_focusedaim" },
                { name: "Survival", iconId: "ability_hunter_camouflage" },
            ],
        },
        Mage: {
            color: "#3FC7EB",
            specs: [
                { name: "Arcane", iconId: "spell_holy_magicalsentry" },
                { name: "Fire", iconId: "spell_fire_firebolt02" },
                { name: "Frost", iconId: "spell_frost_frostbolt02" },
            ],
        },
        Monk: {
            color: "#00FF96",
            specs: [
                { name: "Brewmaster", iconId: "spell_monk_brewmaster_spec" },
                { name: "Mistweaver", iconId: "spell_monk_mistweaver_spec" },
                { name: "Windwalker", iconId: "spell_monk_windwalker_spec" },
            ],
        },
        Paladin: {
            color: "#F48CBA",
            specs: [
                { name: "Holy", iconId: "spell_holy_holybolt" },
                { name: "Protection", iconId: "ability_paladin_shieldofthetemplar" },
                { name: "Retribution", iconId: "spell_holy_auraoflight" },
            ],
        },
        Priest: {
            color: "#FFFFFF",
            specs: [
                { name: "Discipline", iconId: "spell_holy_powerwordshield" },
                { name: "Holy", iconId: "spell_holy_guardianspirit" },
                { name: "Shadow", iconId: "spell_shadow_shadowwordpain" },
            ],
        },
        Rogue: {
            color: "#FFF468",
            specs: [
                { name: "Assassination", iconId: "ability_rogue_eviscerate" },
                { name: "Combat", iconId: "ability_backstab" },
                { name: "Subtlety", iconId: "ability_stealth" },
            ],
        },
        Shaman: {
            color: "#0070DD",
            specs: [
                { name: "Elemental", iconId: "spell_nature_lightning" },
                { name: "Enhancement", iconId: "spell_shaman_improvedstormstrike" },
                { name: "Restoration", iconId: "spell_nature_magicimmunity" },
            ],
        },
        Warlock: {
            color: "#8788EE",
            specs: [
                { name: "Affliction", iconId: "spell_shadow_deathcoil" },
                { name: "Demonology", iconId: "spell_shadow_metamorphosis" },
                { name: "Destruction", iconId: "spell_shadow_rainoffire" },
            ],
        },
        Warrior: {
            color: "#C69B6D",
            specs: [
                { name: "Arms", iconId: "ability_warrior_savageblow" },
                { name: "Fury", iconId: "ability_warrior_innerrage" },
                { name: "Protection", iconId: "ability_warrior_defensivestance" },
            ],
        },
    }
};