import { useSelector } from "react-redux";
import ResultGrid from "../components/ResultGrid";
import SearchBar from "../components/searchBar";
import Tabs from "../components/Tabs";

const HomePage = () => {
  const { query } = useSelector((store) => store.search);
  return (
    <div className="min-h-screen w-full relative z-10 flex flex-col">
      <SearchBar />
      {query !== "" ? (
        <div className="animate-fadeIn flex-1">
          <Tabs />
          <ResultGrid />
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center min-h-[50vh] animate-fadeIn p-6">
          <div className="text-center p-10 glass dark:glass-dark rounded-3xl max-w-2xl shadow-2xl relative overflow-hidden group">
            {/* Ambient inner glows */}
            <div className="absolute top-[-100px] right-[-100px] w-[200px] h-[200px] bg-primary-500/20 blur-3xl rounded-full pointer-events-none group-hover:bg-primary-500/30 transition-colors duration-700" />
            <div className="absolute bottom-[-100px] left-[-100px] w-[200px] h-[200px] bg-accent-500/20 blur-3xl rounded-full pointer-events-none group-hover:bg-accent-500/30 transition-colors duration-700" />
            
            <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500 dark:from-primary-400 dark:to-accent-400 drop-shadow-sm tracking-tight">
                Welcome to MediaSearch
              </h1>
              <p className="text-xl md:text-2xl text-secondary-600 dark:text-secondary-300 mb-8 font-medium">
                Search for stunning photos, videos, and GIFs across the web
              </p>
              <div className="inline-block px-8 py-4 bg-white/50 dark:bg-secondary-800/50 backdrop-blur-md rounded-2xl border border-white/60 dark:border-white/10 shadow-lg group-hover:-translate-y-1 transition-transform duration-300">
                <p className="text-lg text-secondary-800 dark:text-secondary-200 font-semibold flex items-center gap-2">
                  <span className="text-2xl animate-bounce">👆</span> Start searching using the search bar above
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
