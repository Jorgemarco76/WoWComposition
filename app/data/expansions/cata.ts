import { ExpansionData } from "../types";

export const cata: ExpansionData = {
  key: "cata",
  name: "World of Warcraft: Cataclysm",
  buffs: {
    StrAgi: {
      label: "Agility & Strength",
      description: "Group Str/Agi (Horn of Winter / Strength of Earth / Battle Shout / Cat pet).",
      spells: [
        { id: 6673,  name: "Battle Shout" },
        { id: 57330, name: "Horn of Winter" },
        { id: 93435, name: "Roar of Courage" },
        { id: 8076,  name: "Strength of Earth Totem" },
      ],
    },
    Armor: {
      label: "Armor",
      description: "Raid armor increase.",
      spells: [
        { id: 465,  name: "Devotion Aura" },
        { id: 8071, name: "Stoneskin Totem" },
      ],
    },
    AttackPower10: {
      label: "Attack Power +10%",
      description: "Raid attack power increase.",
      spells: [
        { id: 53138, name: "Abomination's Might" },
        { id: 19740, name: "Blessing of Might" },
        { id: 19506, name: "Trueshot Aura" },
        { id: 30809, name: "Unleashed Rage" },
      ],
    },
    Bloodlust: {
      label: "Bloodlust / Heroism",
      description: "Major haste: Shaman, Mage (Time Warp), Hunter pet (Ancient Hysteria).",
      spells: [
        { id: 80353, name: "Time Warp" },
        { id: 2825,  name: "Bloodlust" },
        { id: 32182, name: "Heroism" },
        { id: 90355, name: "Ancient Hysteria" },
      ],
    },
    Damage3: {
      label: "Damage Done +3%",
      description: "Flat damage increase.",
      spells: [
        { id: 82930, name: "Arcane Tactics" },
        { id: 31884, name: "Communion" },
        { id: 34460, name: "Ferocious Inspiration" },
      ],
    },
    Stamina10: {
      label: "Stamina +10%",
      description: "Raid stamina increase.",
      spells: [
        { id: 21562, name: "Power Word: Fortitude" },
        { id: 469,   name: "Commanding Shout" },
        { id: 6307,  name: "Blood Pact" },
        { id: 90364, name: "Qiraji Fortitude" },
      ],
    },
    Stats5: {
      label: "Stats +5%",
      description: "Kings / MotW / Shale Spider.",
      spells: [
        { id: 20217, name: "Blessing of Kings" },            
        { id: 1126,  name: "Mark of the Wild" },             
        { id: 90363, name: "Embrace of the Shale Spider" },  
      ],
    },
    SpellCrit5Taken: {
      label: "Spell Crit Chance Taken +5%",
      description: "Target takes +crit chance from spells.",
      spells: [
        { id: 22959, name: "Critical Mass" },                
        { id: 17800, name: "Shadow and Flame" },            
      ],
    },
    SpellDamage8: {
      label: "Magic Vulnerability +8%",
      description: "Target takes increased magic damage.",
      spells: [
        { id: 1490,  name: "Curse of the Elements" },       
        { id: 60433, name: "Earth and Moon" },              
        { id: 51735, name: "Ebon Plaguebringer" },          
        { id: 58410, name: "Master Poisoner" },             
        { id: 24844, name: "Lightning/Fire Breath (Pet)" },  
      ],
    },
    SpellHaste5: {
      label: "Spell Haste +5%",
      description: "Raid spell haste.",
      spells: [
        { id: 24907, name: "Moonkin Aura" },          
        { id: 49868, name: "Mind Quickening" },           
        { id: 3738,  name: "Wrath of Air Totem" },     
      ],
    },
    Crit5: {
      label: "Critical Strike +5%",
      description: "Melee/Ranged/Spell crit chance increase.",
      spells: [
        { id: 17007, name: "Leader of the Pack" },      
        { id: 51470, name: "Elemental Oath" },       
        { id: 51698, name: "Honor Among Thieves" },      
        { id: 29801, name: "Rampage" },    
        { id: 24604, name: "Furious Howl (Pet)" }, 
      ],
    },
    Replenishment: {
      label: "Replenishment",
      description: "Periodic % mana return.",
      spells: [
        { id: 57669, name: "Replenishment (generic)" },  
        { id: 81208, name: "Enduring Winter" },            
        { id: 53365, name: "Communion (Ret)" },       
        { id: 48160, name: "Vampiric Touch (effect)" },    
        { id: 70840, name: "Revitalize" },                 
        { id: 30294, name: "Soul Leech" },     
      ],
    },
    Mp5: {
      label: "Mana Regen (Mp5)",
      description: "Old-school Mp5 sources.",
      spells: [
        { id: 19740, name: "Blessing of Might (Mp5 component)" }, 
        { id: 5677,  name: "Mana Spring Totem" }, 
        { id: 53646, name: "Fel Intelligence" },    
      ],
    },
  },
  debuffs: {
    WeakenedArmor12: {
      label: "Armor Reduction (12%)",
      description: "Reduces target armor.",
      spells: [
        { id: 8647,  name: "Expose Armor" },            
        { id: 770,   name: "Faerie Fire" },             
        { id: 7386,  name: "Sunder Armor" },    
        { id: 50285, name: "Dust/Corrosive/Tear (Pet variants)" },
      ],
    },
    AttackSpeedSlow: {
      label: "Attack Speed Slow",
      description: "Reduces target melee/ranged attack speed.",
      spells: [
        { id: 45477, name: "Icy Touch" },               
        { id: 58180, name: "Infected Wounds" },          
        { id: 68055, name: "Judgements of the Just" },   
        { id: 6343,  name: "Thunder Clap" },  
        { id: 50285, name: "Dust Cloud (Pet)" },   
      ],
    },
    BleedDamage30: {
      label: "Bleed Damage +30%",
      description: "Increases bleed damage taken.",
      spells: [
        { id: 29836, name: "Blood Frenzy (Arms) – bleed part" },
        { id: 16511, name: "Hemorrhage (Subtlety)" }, 
        { id: 33876, name: "Mangle" }, 
        { id: 50271, name: "Stampede / Tendon Rip / Gore (Pets)" }, 
      ],
    },
    CastSpeedSlow30: {
      label: "Cast Speed Slow (≈30%)",
      description: "Increases enemy cast times.",
      spells: [
        { id: 1714,  name: "Curse of Tongues" }, 
        { id: 5761,  name: "Mind-numbing Poison" }, 
        { id: 31589, name: "Slow" }, 
      ],
    },
    HealingReduction: {
      label: "Healing Taken Reduction",
      description: "Reduces healing received (value changed over patches in Cata).",
      spells: [
        { id: 46917, name: "Furious Attacks" }, 
        { id: 87194, name: "Improved Mind Blast" }, 
        { id: 12294, name: "Mortal Strike" }, 
        { id: 12497, name: "Permafrost/Freeze effect" }, 
        { id: 8680,  name: "Wound Poison" }, 
        { id: 82654, name: "Widow Venom / Monstrous Bite" }
      ],
    },
    PhysicalVuln4: {
      label: "Physical Vulnerability (+4%)",
      description: "Target takes increased physical damage.",
      spells: [
        { id: 29859, name: "Blood Frenzy (Arms)" }, 
        { id: 81326, name: "Brittle Bones" }, 
        { id: 51632, name: "Savage Combat" },
        { id: 94528, name: "Acid/Ravage (Pet variants)" },
      ],
    },
    PhysDamageDoneDown: {
      label: "Physical Damage Done ↓",
      description: "Reduces target physical damage done (demoralizing effects, etc.).",
      spells: [
        { id: 99,    name: "Demoralizing Roar/Screech" },
        { id: 1160,  name: "Demoralizing Shout" },
        { id: 702,   name: "Curse of Weakness" }, 
        { id: 81130, name: "Scarlet Fever" }, 
        { id: 26017, name: "Vindication" }, 
      ],
    },
  },
  provides: {
    DeathKnight: {
      Blood:  ["AttackPower10"], 
      Frost:  ["StrAgi", "AttackSpeedSlow", "PhysicalVuln4"],
      Unholy: ["SpellDamage8"],
    },
    Druid: {
      Balance:    ["Stats5", "SpellHaste5", "SpellDamage8"],
      Feral:      ["StrAgi", "Crit5", "AttackSpeedSlow", "BleedDamage30"],
      Restoration:["Stats5", "Replenishment"],
    },
    Hunter: {
      "Beast Mastery": ["Damage3", "Crit5", "Bloodlust", "SpellDamage8", "StrAgi"],
      Marksmanship:    ["AttackPower10"],
      Survival:        ["StrAgi", "SpellHaste5"],
    },
    Mage: {
      Arcane: ["Damage3", "CastSpeedSlow30", "Bloodlust"],
      Fire:   ["SpellCrit5Taken"],
      Frost:  ["Replenishment", "Bloodlust"],
    },
    Paladin: {
      Holy:       ["Stats5", "Armor", "Mp5"],
      Protection: ["Stats5", "Armor", "Mp5", "AttackSpeedSlow", "PhysDamageDoneDown"],
      Retribution:["Stats5", "Mp5", "Damage3", "Replenishment"],
    },
    Priest: {
      Discipline: ["Stamina10"],
      Holy:       ["Stamina10"],
      Shadow:     ["Stamina10", "SpellHaste5", "HealingReduction", "Replenishment"],
    },
    Rogue: {
      Assassination: ["SpellDamage8", "CastSpeedSlow30", "HealingReduction"],
      Combat:        ["PhysicalVuln4"],
      Subtlety:      ["Crit5", "BleedDamage30", "CastSpeedSlow30"],
    },
    Shaman: {
      Elemental:   ["Armor", "Crit5", "SpellHaste5"],
      Enhancement: ["StrAgi", "AttackPower10", "Bloodlust"],
      Restoration: ["Armor", "Mp5"],
    },
    Warlock: {
      Affliction:  ["Stamina10", "SpellDamage8", "CastSpeedSlow30", "PhysDamageDoneDown"],
      Demonology:  ["Stamina10", "SpellDamage8", "Mp5"],
      Destruction: ["Stamina10", "SpellDamage8", "SpellCrit5Taken", "Replenishment"],
    },
    Warrior: {
      Arms:       ["StrAgi", "AttackPower10", "WeakenedArmor12", "PhysicalVuln4", "BleedDamage30"],
      Fury:       ["StrAgi", "Crit5", "HealingReduction"],
      Protection: ["StrAgi", "WeakenedArmor12", "AttackSpeedSlow", "PhysDamageDoneDown"],
    },
  },
  classes: {
    DeathKnight: { color: "#C41E3A", specs: [
      { name: "Blood",  iconId: "spell_deathknight_bloodpresence" },
      { name: "Frost",  iconId: "spell_deathknight_frostpresence" },
      { name: "Unholy", iconId: "spell_deathknight_unholypresence" },
    ]},
    Druid: { color: "#FF7C0A", specs: [
      { name: "Balance",      iconId: "spell_nature_starfall" },
      { name: "Feral",        iconId: "ability_druid_catform" },
      { name: "Restoration",  iconId: "spell_nature_healingtouch" },
    ]},
    Hunter: { color: "#AAD372", specs: [
      { name: "Beast Mastery", iconId: "ability_hunter_bestialdiscipline" },
      { name: "Marksmanship",  iconId: "ability_hunter_focusedaim" },
      { name: "Survival",      iconId: "ability_hunter_camouflage" },
    ]},
    Mage: { color: "#3FC7EB", specs: [
      { name: "Arcane", iconId: "spell_holy_magicalsentry" },
      { name: "Fire",   iconId: "spell_fire_firebolt02" },
      { name: "Frost",  iconId: "spell_frost_frostbolt02" },
    ]},
    Paladin: { color: "#F48CBA", specs: [
      { name: "Holy",       iconId: "spell_holy_holybolt" },
      { name: "Protection", iconId: "ability_paladin_shieldofthetemplar" },
      { name: "Retribution",iconId: "spell_holy_auraoflight" },
    ]},
    Priest: { color: "#FFFFFF", specs: [
      { name: "Discipline", iconId: "spell_holy_powerwordshield" },
      { name: "Holy",       iconId: "spell_holy_guardianspirit" },
      { name: "Shadow",     iconId: "spell_shadow_shadowwordpain" },
    ]},
    Rogue: { color: "#FFF468", specs: [
      { name: "Assassination", iconId: "ability_rogue_eviscerate" },
      { name: "Combat",        iconId: "ability_backstab" },
      { name: "Subtlety",      iconId: "ability_stealth" },
    ]},
    Shaman: { color: "#0070DD", specs: [
      { name: "Elemental",   iconId: "spell_nature_lightning" },
      { name: "Enhancement", iconId: "spell_shaman_improvedstormstrike" },
      { name: "Restoration", iconId: "spell_nature_magicimmunity" },
    ]},
    Warlock: { color: "#8788EE", specs: [
      { name: "Affliction",  iconId: "spell_shadow_deathcoil" },
      { name: "Demonology",  iconId: "spell_shadow_metamorphosis" },
      { name: "Destruction", iconId: "spell_shadow_rainoffire" },
    ]},
    Warrior: { color: "#C69B6D", specs: [
      { name: "Arms",       iconId: "ability_warrior_savageblow" },
      { name: "Fury",       iconId: "ability_warrior_innerrage" },
      { name: "Protection", iconId: "ability_warrior_defensivestance" },
    ]},
  },
};
