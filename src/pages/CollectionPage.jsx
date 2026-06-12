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
    <div className="w-full h-full overflow-auto px-4 md:px-10 py-8 relative z-10">
      {collection.length > 0 ? (
        <div className="animate-fadeIn">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 glass dark:glass-dark p-6 rounded-2xl">
            <div>
              <h2 className="heading-2 mb-2 text-gradient drop-shadow-sm">Your Collection</h2>
              <p className="text-lg text-secondary-600 dark:text-secondary-300 font-medium">
                {collection.length} item{collection.length !== 1 ? "s" : ""}{" "}
                saved
              </p>
            </div>
            <button
              onClick={() => {
                clearAll();
              }}
              className="w-full md:w-auto px-6 md:px-8 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold rounded-xl shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Clear Collection
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 auto-rows-max">
            {collection.map((item, idx) => {
              return (
                <div
                  key={idx}
                  className="animate-slideUp"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <CollectionCard item={item} />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[70vh] animate-fadeIn">
          <div className="text-center p-10 glass dark:glass-dark rounded-3xl max-w-md shadow-2xl relative overflow-hidden">
            {/* Decoration inside card */}
            <div className="absolute top-[-50px] right-[-50px] w-[100px] h-[100px] bg-primary-500/30 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-[-50px] left-[-50px] w-[100px] h-[100px] bg-accent-500/30 blur-3xl rounded-full pointer-events-none" />
            
            <div className="relative z-10">
              <h2 className="heading-2 mb-4 text-gradient drop-shadow-sm">
                📭 Collection Empty
              </h2>
              <p className="text-lg text-secondary-600 dark:text-secondary-300 mb-8 font-medium">
                Start saving your favorite photos, videos, and GIFs to see them here!
              </p>
              <a href="/" className="btn-primary inline-block shadow-glow px-8 py-3 rounded-xl hover:-translate-y-1">
                Start Searching
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectionPage;
