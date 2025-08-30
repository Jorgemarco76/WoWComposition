import { ExpansionData } from "../types";

export const classic: ExpansionData = {
  key: "classic",
  name: "World of Warcraft (Vanilla)",
  buffs: {
    AllStats: {
      label: "All Stats",
      description: "Mark of the Wild / Blessing of Kings style stat increases.",
      spells: [
        { id: 1126, name: "Mark of the Wild" },          // Druid
        { id: 20217, name: "Blessing of Kings" },        // Paladin
      ],
    },
    Stamina: {
      label: "Stamina",
      description: "Increases Stamina (raid/party).",
      spells: [
        { id: 21562, name: "Power Word: Fortitude" },    // Priest
        { id: 6307, name: "Blood Pact" },                // Warlock (Imp)
      ],
    },
    Intellect: {
      label: "Intellect",
      description: "Increases Intellect.",
      spells: [{ id: 1459, name: "Arcane Intellect" }],  // Mage
    },
    Spirit: {
      label: "Spirit",
      description: "Increases Spirit.",
      spells: [{ id: 14752, name: "Divine Spirit" }],    // Priest (talent)
    },
    AttackPower: {
      label: "Attack Power",
      description: "Flat AP (party/raid).",
      spells: [
        { id: 19740, name: "Blessing of Might" },        // Paladin
        { id: 6673,  name: "Battle Shout" },             // Warrior
        { id: 19506, name: "Trueshot Aura" },            // Hunter (MM)
      ],
    },
    MeleeCrit: {
      label: "Melee/Ranged Crit",
      description: "Increases melee/ranged crit chance.",
      spells: [{ id: 17007, name: "Leader of the Pack" }], // Druid (Feral)
    },
    SpellCritAura: {
      label: "Spell Crit (Aura)",
      description: "Increases spell critical chance for the group.",
      spells: [{ id: 24907, name: "Moonkin Aura" }],       // Druid (Balance)
    },
    Strength: {
      label: "Strength",
      description: "Strength from Shaman totem.",
      spells: [{ id: 8076, name: "Strength of Earth Totem" }], // Shaman
    },
    Agility: {
      label: "Agility",
      description: "Agility from Shaman totem.",
      spells: [
        { id: 25359, name: "Grace of Air Totem" },        // Shaman (R3)
      ],
    },
    ManaRegen: {
      label: "Mana Regen",
      description: "Mana per 2–5 sec effects.",
      spells: [
        { id: 19742, name: "Blessing of Wisdom" },        // Paladin
        { id: 10497, name: "Mana Spring Totem" },         // Shaman
      ],
    },
    ThreatReduction: {
      label: "Threat Reduction (Raid/Party)",
      description: "Paladin blessing / Shaman totem that lowers threat generated.",
      spells: [
        { id: 1038,  name: "Blessing of Salvation" },     // Paladin
        { id: 25908, name: "Tranquil Air Totem" },        // Shaman
      ],
    },
    ArmorAura: {
      label: "Armor Aura",
      description: "Armor increase aura/totem.",
      spells: [
        { id: 465,   name: "Devotion Aura" },             // Paladin
        { id: 8071,  name: "Stoneskin Totem" },           // Shaman
      ],
    },
    Windfury: {
      label: "Windfury (Extra Attacks)",
      description: "Chance for extra melee attacks from Windfury Totem.",
      spells: [{ id: 8512, name: "Windfury Totem" }],     // Shaman
    },
  },
  debuffs: {
    ArmorReduction: {
      label: "Armor Reduction",
      description: "Reduces target armor.",
      spells: [
        { id: 7386,  name: "Sunder Armor" },              // Warrior
        { id: 8647,  name: "Expose Armor" },              // Rogue
        { id: 770,   name: "Faerie Fire" },               // Druid
      ],
    },
    FireVulnerability: {
      label: "Fire Vulnerability",
      description: "Increases Fire damage taken (stacks).",
      spells: [{ id: 12873, name: "Improved Scorch (Fire Vulnerability)" }], // Mage talent
    },
    FrostCritStack: {
      label: "Frost Crit Taken",
      description: "Increases chance spells will crit the target (stacks via Frost).",
      spells: [{ id: 11180, name: "Winter's Chill" }], // Mage talent
    },
    ShadowVuln: {
      label: "Shadow/Arcane Vulnerability",
      description: "CoS increases Shadow & Arcane damage taken.",
      spells: [{ id: 17937, name: "Curse of Shadow" }],   // Warlock
    },
    ElementsVuln: {
      label: "Fire/Frost Vulnerability",
      description: "CoE increases Fire & Frost damage taken.",
      spells: [{ id: 11722, name: "Curse of the Elements" }], // Warlock
    },
    APReduction: {
      label: "Attack Power Reduction",
      description: "Reduces target attack power.",
      spells: [
        { id: 1160,  name: "Demoralizing Shout" },        // Warrior
        { id: 99,    name: "Demoralizing Roar" },         // Druid
        { id: 702,   name: "Curse of Weakness" },         // Warlock
      ],
    },
    AttackSpeedSlow: {
      label: "Attack Speed Slow",
      description: "Reduces melee attack speed.",
      spells: [{ id: 6343, name: "Thunder Clap" }],       // Warrior
    },
    CastSpeedSlow: {
      label: "Cast Speed Slow",
      description: "Increases spell cast time.",
      spells: [
        { id: 1714,  name: "Curse of Tongues" },          // Warlock
        { id: 5761,  name: "Mind-numbing Poison" },       // Rogue
      ],
    },
    MortalWounds50: {
      label: "Healing Taken Reduction",
      description: "Reduces healing received (e.g., Mortal Strike/Aimed Shot).",
      spells: [
        { id: 12294, name: "Mortal Strike" },             // Warrior
        { id: 20910, name: "Aimed Shot" },                // Hunter
      ],
    },
    HitReduction: {
      label: "Hit Chance Reduction",
      description: "Reduces target chance to hit.",
      spells: [
        { id: 19434, name: "Scorpid Sting (talented/variant)" }, // Hunter (classic specifics vary)
        { id: 24974, name: "Insect Swarm" },              // Druid
      ],
    },
  },
  provides: {
    Druid: {
      Balance:    ["AllStats", "SpellCritAura", "ElementsVuln"],
      Feral:      ["AllStats", "MeleeCrit", "APReduction", "ArmorReduction"],
      Restoration:["AllStats"],
    },
    Hunter: {
      "Beast Mastery": ["AttackPower"],
      Marksmanship:    ["AttackPower"],
      Survival:        ["AttackPower"],
    },
    Mage: {
      Arcane: ["Intellect"],
      Fire:   ["Intellect", "FireVulnerability"],
      Frost:  ["Intellect", "FrostCritStack"],
    },
    Paladin: {
      Holy:       ["AllStats", "AttackPower", "ManaRegen", "ArmorAura", "ThreatReduction"],
      Protection: ["AllStats", "AttackPower", "ManaRegen", "ArmorAura", "ThreatReduction"],
      Retribution:["AllStats", "AttackPower", "ManaRegen", "ArmorAura", "ThreatReduction"],
    },
    Priest: {
      Discipline: ["Stamina", "Spirit"],
      Holy:       ["Stamina", "Spirit"],
      Shadow:     ["Stamina", "Spirit"],
    },
    Rogue: {
      Assassination: ["ArmorReduction", "CastSpeedSlow"],
      Combat:        ["ArmorReduction", "CastSpeedSlow"],
      Subtlety:      ["ArmorReduction", "CastSpeedSlow"],
    },
    Shaman: {
      Elemental:   ["Strength", "Agility", "ManaRegen", "ArmorAura", "Windfury"],
      Enhancement: ["Strength", "Agility", "ManaRegen", "ArmorAura", "Windfury"],
      Restoration: ["Strength", "Agility", "ManaRegen", "ArmorAura", "Windfury"],
    },
    Warlock: {
      Affliction:  ["Stamina", "APReduction", "CastSpeedSlow", "ShadowVuln", "ElementsVuln"],
      Demonology:  ["Stamina", "APReduction", "CastSpeedSlow", "ShadowVuln", "ElementsVuln"],
      Destruction: ["Stamina", "APReduction", "CastSpeedSlow", "ShadowVuln", "ElementsVuln"],
    },
    Warrior: {
      Arms:       ["AttackPower", "ArmorReduction", "APReduction", "AttackSpeedSlow", "MortalWounds50"],
      Fury:       ["AttackPower", "ArmorReduction", "APReduction", "AttackSpeedSlow"],
      Protection: ["AttackPower", "ArmorReduction", "APReduction", "AttackSpeedSlow"],
    },
  },
  classes: {
    Druid:   { color: "#FF7C0A", specs: [
      { name: "Balance", iconId: "spell_nature_starfall" },
      { name: "Feral",   iconId: "ability_druid_catform" },
      { name: "Restoration", iconId: "spell_nature_healingtouch" },
    ]},
    Hunter:  { color: "#AAD372", specs: [
      { name: "Beast Mastery", iconId: "ability_hunter_bestialdiscipline" },
      { name: "Marksmanship",  iconId: "ability_hunter_focusedaim" },
      { name: "Survival",      iconId: "ability_hunter_camouflage" },
    ]},
    Mage:    { color: "#3FC7EB", specs: [
      { name: "Arcane", iconId: "spell_holy_magicalsentry" },
      { name: "Fire",   iconId: "spell_fire_firebolt02" },
      { name: "Frost",  iconId: "spell_frost_frostbolt02" },
    ]},
    Paladin: { color: "#F48CBA", specs: [
      { name: "Holy",       iconId: "spell_holy_holybolt" },
      { name: "Protection", iconId: "ability_paladin_shieldofthetemplar" },
      { name: "Retribution",iconId: "spell_holy_auraoflight" },
    ]},
    Priest:  { color: "#FFFFFF", specs: [
      { name: "Discipline", iconId: "spell_holy_powerwordshield" },
      { name: "Holy",       iconId: "spell_holy_guardianspirit" },
      { name: "Shadow",     iconId: "spell_shadow_shadowwordpain" },
    ]},
    Rogue:   { color: "#FFF468", specs: [
      { name: "Assassination", iconId: "ability_rogue_eviscerate" },
      { name: "Combat",        iconId: "ability_backstab" },
      { name: "Subtlety",      iconId: "ability_stealth" },
    ]},
    Shaman:  { color: "#0070DD", specs: [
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
