import { useSelector } from "react-redux";
import ResultGrid from "../components/ResultGrid";
import SearchBar from "../components/searchBar";
import Tabs from "../components/Tabs";

const HomePage = () => {
  const { query } = useSelector((store) => store.search);

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <SearchBar />
      {query ? (
        <div className="flex flex-col gap-6 px-4 py-6 md:px-10">
          <Tabs />
          <ResultGrid />
        </div>
      ) : (
        <div className="flex min-h-[50vh] items-center justify-center px-4 py-12">
          <div className="max-w-2xl rounded-3xl bg-white p-10 shadow-md dark:bg-slate-900">
            <h1 className="mb-4 text-4xl font-bold">Welcome to MediaSearch</h1>
            <p className="mb-8 text-lg text-slate-600 dark:text-slate-300">
              Search for photos, videos, and GIFs with a simple, clean
              interface.
            </p>
            <div className="rounded-2xl bg-slate-100 p-6 text-slate-800 dark:bg-slate-800 dark:text-slate-100">
              <p>Use the search box above to find media quickly.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
