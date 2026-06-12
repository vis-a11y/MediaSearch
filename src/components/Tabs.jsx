import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = [
    {
      id: "photos",
      label: "Photos",
      icon: <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
    },
    {
      id: "videos",
      label: "Videos",
      icon: <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
    },
    {
      id: "gif",
      label: "GIFs",
      icon: <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
    }
  ];

  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex justify-center md:justify-start sticky top-24 z-40 px-6 md:px-10 py-4 pointer-events-none">
      <div className="flex flex-wrap gap-2 p-2 bg-white/40 dark:bg-secondary-800/60 backdrop-blur-xl border border-white/40 dark:border-secondary-600 rounded-2xl shadow-xl shadow-black/5 pointer-events-auto">
        {tabs.map(function (tab, idx) {
          const isActive = activeTab === tab.id;
          return (
            <button
              className={`relative px-6 md:px-8 py-2 md:py-3 rounded-xl font-bold uppercase text-sm md:text-base transition-all duration-500 transform overflow-hidden group
                              ${
                                isActive
                                  ? "bg-gradient-to-r from-primary-500 to-accent-600 text-white shadow-md shadow-primary-500/40 scale-100"
                                  : "bg-transparent text-secondary-700 dark:text-secondary-300 hover:bg-white/50 dark:hover:bg-secondary-700/80 hover:text-primary-600 dark:hover:text-white"
                              }
                              active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-transparent
                          `}
              key={idx}
              onClick={() => {
                dispatch(setActiveTabs(tab.id));
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                {tab.icon}
                {tab.label}
                {isActive && (
                  <span className="inline-block w-2 h-2 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-pulse ml-1"></span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;
