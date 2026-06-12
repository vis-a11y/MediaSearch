import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos, fetchGIF } from "../api/mediaApi";
import {
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
import { useEffect } from "react";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  useEffect(
    function () {
      if (!query) return;
      const getData = async () => {
        try {
          dispatch(setLoading());
          let data = [];
          if (activeTab == "photos") {
            let response = await fetchPhotos(query);
            data = response.results.map((item) => ({
              id: item.id,
              type: "photo",
              title: item.alt_description,
              thumbnail: item.urls.small,
              src: item.urls.full,
              url: item.links.html,
            }));
          }
          if (activeTab == "videos") {
            let response = await fetchVideos(query);

            data = response.videos.map((item) => ({
              id: item.id,
              type: "video",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files[0].link,
              url: item.url,
            }));
          }
          if (activeTab == "gif") {
            let response = await fetchGIF(query);

            data = response.data.results.map((item) => ({
              id: item.id,
              title: item.title || "GIF",
              type: "gif",
              thumbnail: item.media_formats.tinygif.url,
              src: item.media_formats.gif.url,
              url: item.url,
            }));
          }
          dispatch(setResults(data));
        } catch (err) {
          dispatch(setError(err.message));
        }
      };
      getData();
    },
    [query, activeTab, dispatch],
  );

  if (error)
    return (
      <div className="w-full h-[60vh] flex items-center justify-center animate-fadeIn px-4">
        <div className="text-center p-8 glass dark:glass-dark rounded-3xl max-w-md shadow-2xl relative overflow-hidden border border-red-500/30">
          <div className="absolute top-[-50px] right-[-50px] w-[100px] h-[100px] bg-red-500/20 blur-3xl rounded-full pointer-events-none" />
          <h1 className="heading-2 text-red-500 dark:text-red-400 mb-4 drop-shadow-sm">Oops! Something went wrong</h1>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 font-medium">{error}</p>
        </div>
      </div>
    );
  if (loading)
    return (
      <div className="w-full h-[60vh] flex items-center justify-center animate-fadeIn px-4">
        <div className="text-center p-10 glass dark:glass-dark rounded-3xl min-w-[300px] shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 via-transparent to-accent-500/10 animate-pulse pointer-events-none" />
          <div className="inline-block relative">
            <div className="w-16 h-16 border-4 border-secondary-200 dark:border-secondary-700 rounded-full mb-6 mx-auto"></div>
            <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
            <div className="w-16 h-16 border-4 border-accent-500 border-b-transparent rounded-full animate-[spin_1.5s_linear_infinite_reverse] absolute top-0 left-0 opacity-70"></div>
          </div>
          <h1 className="heading-2 mb-2 text-gradient drop-shadow-sm">Searching...</h1>
          <p className="text-lg text-secondary-600 dark:text-secondary-300 font-medium animate-pulse">
            Discovering awesome content
          </p>
        </div>
      </div>
    );

  return (
    <div className="w-full px-4 md:px-10 py-8 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 auto-rows-max">
        {results.map((item, idx) => {
          return (
            <div
              key={idx}
              className="animate-slideUp"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <ResultCard item={item} />
            </div>
          );
        })}
      </div>
      {results.length === 0 && (
        <div className="flex items-center justify-center h-[50vh] animate-fadeIn mt-8">
          <div className="text-center p-10 glass dark:glass-dark rounded-3xl max-w-md shadow-2xl relative overflow-hidden">
            <div className="absolute top-[-50px] right-[-50px] w-[100px] h-[100px] bg-primary-500/20 blur-3xl rounded-full pointer-events-none" />
            <h2 className="heading-2 mb-4 text-gradient drop-shadow-sm">
              No Results Found
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 font-medium">
              We couldn't find anything matching your search. Try different keywords!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultGrid;
