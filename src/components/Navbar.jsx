import React from 'react'

const Navbar = () => {
    return (
        <nav className="font-jetbrains fixed top-6 left-6 z-50 w-1/3 rounded-full bg-black/70 backdrop-blur-xl border border-white/30 shadow-2xl">
            <div className="flex h-16 items-center justify-between px-6">

                <a href='/' className="text-white font-semibold tracking-wide">
                    BLANK
                </a>

                <div className="flex gap-6 text-white/80">
                    <a href="#" className="hover:text-white transition uppercase">Home</a>
                    <a href="#" className="hover:text-white transition uppercase">philosophy</a>
                    <a href="#" className="hover:text-white transition uppercase">work</a>
                </div>

            </div>
        </nav>
    )
}

export default Navbar
