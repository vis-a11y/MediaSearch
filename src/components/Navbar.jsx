import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 w-full flex justify-between items-center py-4 md:py-5 px-6 md:px-10 bg-white/70 dark:bg-secondary-900/70 backdrop-blur-2xl border-b border-secondary-200/50 dark:border-secondary-700/50 shadow-sm animate-slideDown">
      <Link
        to="/"
        className="flex items-center gap-2 group"
      >
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:rotate-12 transition-transform duration-500">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <span className="font-extrabold text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500 dark:from-primary-400 dark:to-accent-400 tracking-tight">
          MediaSearch
        </span>
      </Link>
      
      <div className="flex gap-3 md:gap-6 items-center">
        <Link to="/">
          <button className="btn-secondary px-4 md:px-6 py-2 md:py-2.5 text-sm md:text-base">
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
              Search
            </span>
          </button>
        </Link>
        <Link to="/collection">
          <button className="btn-primary px-4 md:px-6 py-2 md:py-2.5 text-sm md:text-base">
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>
              Collection
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
