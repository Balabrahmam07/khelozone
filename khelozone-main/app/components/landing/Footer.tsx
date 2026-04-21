import React from 'react'
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className='px-5 py-8 border-t border-gray-100 bg-white flex items-center justify-between flex-wrap gap-3.5'>
        {/* logo  */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-600 text-white text-[11px] font-black flex items-center justify-center">
            KZ
          </div>
          <div>
            <div className="text-sm font-black text-gray-900 leading-none">KheloZone</div>
            <div className="text-[8px] font-bold uppercase tracking-widest text-green-600 leading-none mt-0.5">
              Book Your Game
            </div>
          </div>
        </div>


        {/* Copyright */}
        <span className="text-[11px] text-gray-400">
            © 2026 KheloZone. All rights reserved.
        </span>

        {/* Links */}
        <div className="flex gap-4">
            {["Privacy", "Terms", "Contact"].map((label) => (
            <Link
                key={label}
                href="#"
                className="text-[11px] text-gray-500 hover:text-green-600 transition-colors"
            >
                {label}
            </Link>
            ))}
        </div>

    </footer>
  )
}

export default Footer
