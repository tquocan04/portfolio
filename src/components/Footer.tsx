import Link from "next/link";

export default function Footer(){
    return (
        <footer id="abyssal-global-footer" className="w-full py-12 bg-[#000c14] border-t border-white/5 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 md:px-16 lg:px-24 w-full max-w-7xl mx-auto text-[#6698b2] text-xs md:text-sm">
          <div className="text-center md:text-left mb-6 md:mb-0 space-y-1.5 font-sans">
            <span className="font-sans font-black tracking-widest text-[#9bcde9] text-sm block">
              TQA
            </span>
            <span className="opacity-70 text-xs block">
              &copy; 2026 Quoc An Tran.
            </span>
          </div>

          <div className="flex items-center gap-8">
            <Link
              // onClick={(e) => { e.preventDefault(); alert('Sub-surface Privacy protocols are managed under Station 4 guidelines.'); }}
              className="text-[#6598b2]/75 hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-wider font-mono"
              href="https://github.com/tquocan04"
            >
              GitHub
            </Link>
            <Link
              // onClick={(e) => { e.preventDefault(); alert('Navigation Terms remain bound to absolute physical depths.'); }}
              className="text-[#6598b2]/75 hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-wider font-mono"
              href="https://www.linkedin.com/in/quoc-an-tran/"
            >
              LinkedIn
            </Link>
            <span className="text-white/10 select-none hidden md:inline">|</span>
            <Link
              // onClick={(e) => { e.preventDefault(); alert('Synchronous matrix links: Twitter: @abyssal_studio | GitHub: @abyssal-depths'); }}
              className="text-[#6598b2]/75 hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-wider font-mono"
              href="https://www.instagram.com/tqan_20/"
            >
              Instagram
            </Link>
          </div>
        </div>
      </footer>
    )
}