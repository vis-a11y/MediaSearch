import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };

  return (
    <div className="animate-fadeIn relative z-30">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col md:flex-row gap-4 md:gap-6 py-12 md:py-16 px-6 md:px-20 justify-center items-center bg-transparent relative"
      >
        <div className="relative w-full max-w-3xl flex flex-col md:flex-row gap-4 group">
          {/* Subtle animated background glow for the search bar */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
          
          <div className="relative flex-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-secondary-400 dark:text-secondary-500 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            <input
              value={text}
              onChange={(e) => {
                setText(e.target.value);
              }}
              required
              className="w-full input-base pl-12 text-base md:text-xl placeholder-secondary-400 dark:placeholder-secondary-500 transition-all duration-500 focus:ring-2 focus:ring-primary-500 focus:shadow-[0_0_30px_rgba(59,130,246,0.4)] bg-white/70 dark:bg-secondary-800/70 backdrop-blur-xl border border-white/40 dark:border-secondary-600/50 rounded-2xl py-4 md:py-5"
              type="text"
              placeholder="Search for photos, videos, or GIFs..."
            />
          </div>

          <button
            type="submit"
            className="btn-primary whitespace-nowrap px-8 md:px-12 text-base md:text-xl font-bold shadow-lg hover:shadow-primary-500/50 active:scale-95 transition-all duration-300 rounded-2xl py-4 md:py-5 flex items-center justify-center gap-2"
          >
            <span>Search</span>
            <svg className="w-5 h-5 hidden md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
