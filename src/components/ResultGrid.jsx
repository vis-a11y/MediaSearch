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

  useEffect(() => {
    if (!query) return;

    const getData = async () => {
      try {
        dispatch(setLoading());
        let data = [];

        if (activeTab === "photos") {
          const response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description || "Photo",
            src: item.urls.full,
            url: item.links.html,
          }));
        }

        if (activeTab === "videos") {
          const response = await fetchVideos(query);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user.name || "Video",
            src: item.video_files[0].link,
            url: item.url,
          }));
        }

        if (activeTab === "gif") {
          const response = await fetchGIF(query);
          data = response.data.results.map((item) => ({
            id: item.id,
            type: "gif",
            title: item.title || "GIF",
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
  }, [query, activeTab, dispatch]);

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-8">
        <div className="max-w-md rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-800 dark:bg-slate-900">
          <h1 className="mb-4 text-2xl font-semibold text-rose-600 dark:text-rose-400">
            Oops! Something went wrong
          </h1>
          <p className="text-slate-600 dark:text-slate-300">{error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-8">
        <div className="max-w-md rounded-3xl bg-white p-8 text-center shadow-sm dark:bg-slate-900">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-200 dark:border-slate-700">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-900 border-t-transparent dark:border-slate-100"></div>
          </div>
          <h1 className="mb-2 text-2xl font-semibold">Searching...</h1>
          <p className="text-slate-600 dark:text-slate-300">
            Discovering awesome content.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-8 md:px-10">
      {results.length === 0 ? (
        <div className="flex min-h-[50vh] items-center justify-center px-4">
          <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-sm dark:bg-slate-900">
            <h2 className="mb-4 text-2xl font-semibold">No Results Found</h2>
            <p className="text-slate-600 dark:text-slate-300">
              We couldn't find anything matching your search. Try different
              keywords.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((item) => (
            <ResultCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ResultGrid;
