"use client";

import { useState, useMemo } from "react";




export default function Header() {
  const [open, setOpen] = useState(false);


  return (
    <>
      <header className="flex flex-row-reverse justify-end items-center mb-20 gap-8">
        <div className="flex-1">
          <h1 className="font-instrument text-4xl font-normal text-zinc-900 dark:text-white mb-2 tracking-tighter">
            Om Yewale
          </h1>

          
        </div>

      <div
  onClick={() => setOpen(true)}
  className="w-20 h-20 rounded-full overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900 cursor-pointer group"
>
  <img
    src="https://github.com/OMEE-Y.png"
    alt="Om Yewale"
    className="w-full h-full object-cover transition-transform duration-500"
  />
</div>
      </header>

    
    </>
  );
}