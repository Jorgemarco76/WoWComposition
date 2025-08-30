import { ExpansionData } from "../types";

export const cata: ExpansionData = {
  key: "cata",
  name: "World of Warcraft: Cataclysm",
  buffs: {
    StrAgi: {
      label: "Agility & Strength",
      description: "Group Str/Agi (Horn of Winter / Strength of Earth / Battle Shout / Cat pet).",
      spells: [
        { id: 6673,  name: "Battle Shout" },                 // Warrior
        { id: 57330, name: "Horn of Winter" },               // Death Knight
        { id: 93435, name: "Roar of Courage" },              // Hunter (Cat)
        { id: 8076,  name: "Strength of Earth Totem" },      // Shaman
      ],
    },
    Armor: {
      label: "Armor",
      description: "Raid armor increase.",
      spells: [
        { id: 465,  name: "Devotion Aura" },                 // Paladin
        { id: 8071, name: "Stoneskin Totem" },               // Shaman
      ],
    },
    AttackPower10: {
      label: "Attack Power +10%",
      description: "Raid attack power increase.",
      spells: [
        { id: 53138, name: "Abomination's Might" },          // DK (Blood talent)
        { id: 19740, name: "Blessing of Might" },            // Paladin
        { id: 19506, name: "Trueshot Aura" },                // Hunter (MM)
        { id: 30809, name: "Unleashed Rage" },               // Shaman (Enh)
      ],
    },
    Bloodlust: {
      label: "Bloodlust / Heroism",
      description: "Major haste: Shaman, Mage (Time Warp), Hunter pet (Ancient Hysteria).",
      spells: [
        { id: 80353, name: "Time Warp" },                    // Mage
        { id: 2825,  name: "Bloodlust" },                    // Shaman
        { id: 32182, name: "Heroism" },                      // Shaman
        { id: 90355, name: "Ancient Hysteria" },             // Hunter (Core Hound)
      ],
    },
    Damage3: {
      label: "Damage Done +3%",
      description: "Flat damage increase.",
      spells: [
        { id: 82930, name: "Arcane Tactics" },               // Mage (Arcane)
        { id: 31884, name: "Communion" },                    // Paladin (Ret) — passive aura component
        { id: 34460, name: "Ferocious Inspiration" },        // Hunter (BM)
      ],
    },
    Stamina10: {
      label: "Stamina +10%",
      description: "Raid stamina increase.",
      spells: [
        { id: 21562, name: "Power Word: Fortitude" },        // Priest
        { id: 469,   name: "Commanding Shout" },             // Warrior
        { id: 6307,  name: "Blood Pact" },                   // Warlock (Imp)
        { id: 90364, name: "Qiraji Fortitude" },             // Hunter (Silithid)
      ],
    },
    Stats5: {
      label: "Stats +5%",
      description: "Kings / MotW / Shale Spider.",
      spells: [
        { id: 20217, name: "Blessing of Kings" },            // Paladin
        { id: 1126,  name: "Mark of the Wild" },             // Druid
        { id: 90363, name: "Embrace of the Shale Spider" },  // Hunter (Shale Spider)
      ],
    },
    SpellCrit5Taken: {
      label: "Spell Crit Chance Taken +5%",
      description: "Target takes +crit chance from spells.",
      spells: [
        { id: 22959, name: "Critical Mass" },                // Mage (Fire)
        { id: 17800, name: "Shadow and Flame" },             // Warlock (Destro)
      ],
    },
    SpellDamage8: {
      label: "Magic Vulnerability +8%",
      description: "Target takes increased magic damage.",
      spells: [
        { id: 1490,  name: "Curse of the Elements" },        // Warlock
        { id: 60433, name: "Earth and Moon" },               // Druid (Balance)
        { id: 51735, name: "Ebon Plaguebringer" },           // DK (Unholy)
        { id: 58410, name: "Master Poisoner" },              // Rogue (Assassination)
        { id: 24844, name: "Lightning/Fire Breath (Pet)" },  // Hunter (Dragonhawk/Wind Serpent)
      ],
    },
    SpellHaste5: {
      label: "Spell Haste +5%",
      description: "Raid spell haste.",
      spells: [
        { id: 24907, name: "Moonkin Aura" },                 // Druid (Balance)
        { id: 49868, name: "Mind Quickening" },              // Priest (Shadow)
        { id: 3738,  name: "Wrath of Air Totem" },           // Shaman
      ],
    },
    Crit5: {
      label: "Critical Strike +5%",
      description: "Melee/Ranged/Spell crit chance increase.",
      spells: [
        { id: 17007, name: "Leader of the Pack" },           // Druid (Feral)
        { id: 51470, name: "Elemental Oath" },               // Shaman (Elemental)
        { id: 51698, name: "Honor Among Thieves" },          // Rogue (Subtlety)
        { id: 29801, name: "Rampage" },                      // Warrior (Fury)
        { id: 24604, name: "Furious Howl (Pet)" },           // Hunter (Wolf)
      ],
    },
    Replenishment: {
      label: "Replenishment",
      description: "Periodic % mana return.",
      spells: [
        { id: 57669, name: "Replenishment (generic)" },      // umbrella buff
        { id: 81208, name: "Enduring Winter" },              // Mage (Frost)
        { id: 53365, name: "Communion (Ret)" },              // Paladin (Ret)
        { id: 48160, name: "Vampiric Touch (effect)" },      // Priest (Shadow)
        { id: 70840, name: "Revitalize" },                   // Druid (Resto)
        { id: 30294, name: "Soul Leech" },                   // Warlock (Destruction)
      ],
    },
    Mp5: {
      label: "Mana Regen (Mp5)",
      description: "Old-school Mp5 sources.",
      spells: [
        { id: 19740, name: "Blessing of Might (Mp5 component)" }, // Paladin (Cata)
        { id: 5677,  name: "Mana Spring Totem" },                 // Shaman
        { id: 53646, name: "Fel Intelligence" },                  // Warlock (Felhunter)
      ],
    },
  },
  debuffs: {
    WeakenedArmor12: {
      label: "Armor Reduction (12%)",
      description: "Reduces target armor.",
      spells: [
        { id: 8647,  name: "Expose Armor" },                // Rogue
        { id: 770,   name: "Faerie Fire" },                 // Druid
        { id: 7386,  name: "Sunder Armor" },                // Warrior
        { id: 50285, name: "Dust/Corrosive/Tear (Pet variants)" }, // Hunter pet family
      ],
    },
    AttackSpeedSlow: {
      label: "Attack Speed Slow",
      description: "Reduces target melee/ranged attack speed.",
      spells: [
        { id: 45477, name: "Icy Touch" },                   // DK (Frost)
        { id: 58180, name: "Infected Wounds" },             // Druid (Feral)
        { id: 68055, name: "Judgements of the Just" },      // Paladin (Prot)
        { id: 6343,  name: "Thunder Clap" },                // Warrior
        { id: 50285, name: "Dust Cloud (Pet)" },            // Hunter pet
      ],
    },
    BleedDamage30: {
      label: "Bleed Damage +30%",
      description: "Increases bleed damage taken.",
      spells: [
        { id: 29836, name: "Blood Frenzy (Arms) – bleed part" }, // Arms
        { id: 16511, name: "Hemorrhage (Subtlety)" },            // Rogue
        { id: 33876, name: "Mangle" },                           // Druid (Feral)
        { id: 50271, name: "Stampede / Tendon Rip / Gore (Pets)" }, // Hunter pet
      ],
    },
    CastSpeedSlow30: {
      label: "Cast Speed Slow (≈30%)",
      description: "Increases enemy cast times.",
      spells: [
        { id: 1714,  name: "Curse of Tongues" },            // Warlock
        { id: 5761,  name: "Mind-numbing Poison" },         // Rogue
        { id: 31589, name: "Slow" },                        // Mage (Arcane)
      ],
    },
    HealingReduction: {
      label: "Healing Taken Reduction",
      description: "Reduces healing received (value changed over patches in Cata).",
      spells: [
        { id: 46917, name: "Furious Attacks" },             // Warrior (Fury)
        { id: 87194, name: "Improved Mind Blast" },         // Priest (Shadow)
        { id: 12294, name: "Mortal Strike" },               // Warrior (Arms)
        { id: 12497, name: "Permafrost/Freeze effect" },    // Mage (Frost, snare talent line)
        { id: 8680,  name: "Wound Poison" },                // Rogue
        { id: 82654, name: "Widow Venom / Monstrous Bite" } // Hunter
      ],
    },
    PhysicalVuln4: {
      label: "Physical Vulnerability (+4%)",
      description: "Target takes increased physical damage.",
      spells: [
        { id: 29859, name: "Blood Frenzy (Arms)" },         // Warrior
        { id: 81326, name: "Brittle Bones" },               // DK (Frost)
        { id: 51632, name: "Savage Combat" },               // Rogue (Combat)
        { id: 94528, name: "Acid/Ravage (Pet variants)" },  // Hunter pet
      ],
    },
    PhysDamageDoneDown: {
      label: "Physical Damage Done ↓",
      description: "Reduces target physical damage done (demoralizing effects, etc.).",
      spells: [
        { id: 99,    name: "Demoralizing Roar/Screech" },   // Druid / Pet
        { id: 1160,  name: "Demoralizing Shout" },          // Warrior
        { id: 702,   name: "Curse of Weakness" },           // Warlock
        { id: 81130, name: "Scarlet Fever" },               // DK (Blood)
        { id: 26017, name: "Vindication" },                 // Paladin (Prot)
      ],
    },
  },
  provides: {
    DeathKnight: {
      Blood:  ["AttackPower10"],                   // Abomination's Might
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
