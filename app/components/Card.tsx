"use client";

import * as React from 'react';
import Link from "next/link";
import pandaria from '@/public/images/box-art-classic.png';
import classic from '@/public/images/box-art-vanilla.png';
import cata from '@/public/images/wow-cataclysm-classic.png';

export default function Card() {
    const expansiones = [
    {
      id: 1,
      exp_key: 'mop',
      imgSrc: pandaria.src,
      description: 'Word of Warcraft Mists of Pandaria',
    },
    {
      id: 2,
      exp_key: 'classic',
      imgSrc: classic.src,
      description: 'World of Warcraft Classic',
    },
    {
      id: 3,
      exp_key: 'cata',
      imgSrc: cata.src,
      description: 'World of Warcraft Cataclysm',
    }
  ];
  return(
    <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expansiones.map((exp) => (
            <div
              key={exp.id}
              className="bg-gray-800 p-6 rounded-lg shadow-lg transition text-center hover:shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
            >
              <div className="mb-4 flex items-center justify-center h-48 rounded">
                <img
                  src={exp.imgSrc}
                  alt=""
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <p className="text-gray-300 mb-4">
                {exp.description}
              </p>
              <Link
              href={`/comp/${exp.exp_key}`} 
              className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded font-medium p-2">
                Crear composición
              </Link>
            </div>
          ))}
        </div>
      </section>
  );
}
