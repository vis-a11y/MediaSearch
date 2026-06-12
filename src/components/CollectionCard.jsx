import { useDispatch } from "react-redux";
import {
  removeCollection,
  removeToast,
} from "../redux/features/collectionSlice";

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCollection = (item) => {
    dispatch(removeCollection(item.id));
    dispatch(removeToast());
  };
  return (
    <div className="w-full sm:w-80 relative h-72 sm:h-80 card-hover group animate-fadeIn rounded-2xl overflow-hidden p-[2px] transition-transform duration-500 hover:-translate-y-2">
      {/* Advanced Animated Gradient Border */}
      <div className="absolute inset-[-50%] z-0 bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(239,68,68,1)_360deg)] animate-[spin_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-[-50%] z-0 bg-[conic-gradient(from_180deg,transparent_0_340deg,rgba(139,92,246,1)_360deg)] animate-[spin_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Inner Card Container */}
      <div className="relative z-10 w-full h-full rounded-[14px] overflow-hidden bg-secondary-200 dark:bg-secondary-800 shadow-lg hover:shadow-glow-lg border border-white/10 dark:border-secondary-700/50">
        {/* Holographic shine effect */}
        <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-x-[-150%] skew-x-[-20deg] group-hover:animate-holographic-shine" />

        <a
          target="_blank"
          rel="noopener noreferrer"
          className="h-full block w-full"
          href={item.url}
        >
          {item.type == "photo" ? (
            <img
              className="h-full w-full object-cover object-center group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out"
              src={item.src}
              alt={item.title}
            />
          ) : (
            ""
          )}
          {item.type == "video" ? (
            <video
              className="h-full w-full object-cover object-center group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out"
              autoPlay
              loop
              muted
              src={item.src}
            ></video>
          ) : (
            ""
          )}
          {item.type == "gif" ? (
            <img
              className="h-full w-full object-cover object-center group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out"
              src={item.src}
              alt={item.title}
            />
          ) : (
            ""
          )}
        </a>
        <div
          id="bottom"
          className="flex justify-between gap-3 items-center w-full px-4 py-4 sm:py-6 absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10"
        >
          <h2 className="text-sm sm:text-lg font-semibold capitalize h-12 sm:h-14 overflow-hidden text-white line-clamp-2 drop-shadow-md">
            {item.title}
          </h2>
          <button
            onClick={() => {
              removeFromCollection(item);
            }}
            className="btn-accent px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold flex-shrink-0 hover:shadow-glow transform hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm bg-red-600/90 border border-red-400/30 hover:bg-red-500/90"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollectionCard;
