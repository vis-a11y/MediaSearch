import { useDispatch, useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
import { clearCollection } from "../redux/features/collectionSlice";

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items);
  const dispatch = useDispatch();

  const clearAll = () => {
    dispatch(clearCollection());
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 px-4 py-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:px-10">
      {collection.length > 0 ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Your Collection</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {collection.length} item{collection.length !== 1 ? "s" : ""}{" "}
                saved
              </p>
            </div>
            <button
              onClick={clearAll}
              className="rounded-2xl bg-rose-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-500"
            >
              Clear Collection
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {collection.map((item) => (
              <CollectionCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex min-h-[70vh] items-center justify-center px-4">
          <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-sm dark:bg-slate-900">
            <h2 className="mb-4 text-2xl font-semibold">📭 Collection Empty</h2>
            <p className="mb-8 text-slate-600 dark:text-slate-400">
              Start saving your favorite photos, videos, and GIFs to see them
              here.
            </p>
            <a
              href="/"
              className="inline-block rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Start Searching
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectionPage;
