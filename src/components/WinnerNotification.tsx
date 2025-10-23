
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const names = [
  'Aline P.', 'Marcos R.', 'Juliana S.', 'Fernando C.', 'Beatriz M.', 'Lucas G.',
  'Carla F.', 'Ricardo T.', 'Patrícia A.', 'Eduardo B.', 'Sandra L.', 'Roberto M.'
];
const prizes = [
  'R$ 3.000', 'R$ 1.000', 'um IPHONE 17', 'R$ 5.000', 'R$ 500', 'o dobro de cotas'
];

const getRandomItem = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

export function WinnerNotification() {
  const [isVisible, setIsVisible] = useState(false);
  const [winner, setWinner] = useState({ name: '', prize: '' });

  useEffect(() => {
    const showNotification = () => {
      setWinner({
        name: getRandomItem(names),
        prize: getRandomItem(prizes)
      });
      setIsVisible(true);

      setTimeout(() => {
        setIsVisible(false);
      }, 4000); // A notificação fica visível por 4 segundos
    };

    // Mostra a primeira notificação após um pequeno atraso
    const initialTimeout = setTimeout(showNotification, 3000);
    
    // Configura o intervalo para as notificações subsequentes
    const interval = setInterval(showNotification, 13000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-4 left-4 z-50 w-full max-w-xs rounded-lg bg-white p-4 shadow-2xl transition-all duration-500 ease-in-out",
        "transform",
        isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
      )}
    >
      <div className="flex items-center gap-3">
        <Image 
            src="https://s3.typebot.io/public/workspaces/cm8gbxl5b000ba3ncy4y16grd/typebots/cmgf6qv060007i604f4na2kac/blocks/bbj49dlhgax2t4ozvtn3w8x4?v=1761194583044"
            alt="Ícone de prêmio"
            width={40}
            height={40}
            className="rounded-full"
        />
        <div>
          <p className="text-sm font-semibold text-gray-900">
            {winner.name} ganhou {winner.prize} na roleta!
          </p>
          <p className="text-xs text-gray-500">Há poucos segundos</p>
        </div>
      </div>
    </div>
  );
}
