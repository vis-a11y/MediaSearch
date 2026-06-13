import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addToCollection = () => {
    dispatch(addCollection(item));
    dispatch(addedToast());
  };

  return (
    <article className="w-full sm:w-80 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-950">
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={item.url}
        className="block h-72 overflow-hidden"
      >
        {item.type === "video" ? (
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            src={item.src}
          />
        ) : (
          <img
            className="h-full w-full object-cover"
            src={item.src}
            alt={item.title}
          />
        )}
      </a>
      <div className="space-y-3 p-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 overflow-hidden">
          {item.title}
        </h2>
        <button
          onClick={addToCollection}
          className="w-full rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Save
        </button>
      </div>
    </article>
  );
};

export default ResultCard;
