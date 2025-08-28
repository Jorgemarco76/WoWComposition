"use client";
import React from "react";

interface WowheadIconProps {
  spellId: number;
  icon: string;
  size?: number;
}

const WowheadIcon: React.FC<WowheadIconProps> = ({ spellId, icon, size = 36 }) => {
  return (
    <span
      data-tooltip-href={`https://www.wowhead.com/spell=${spellId}`}
      className="inline-block"
    >
      <img
        src={`https://wow.zamimg.com/images/wow/icons/large/${icon}.jpg`}
        alt={`Spell ${spellId}`}
        width={size}
        height={size}
        className="rounded-md shadow-md hover:scale-110 transition-transform"
      />
    </span>
  );
};

export default WowheadIcon;
