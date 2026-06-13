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
    <section className="bg-slate-100 py-10 dark:bg-slate-950">
      <form
        onSubmit={submitHandler}
        className="mx-auto flex max-w-4xl flex-col gap-4 px-6 sm:flex-row"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          type="text"
          placeholder="Search for photos, videos, or GIFs..."
          className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-base text-slate-900 shadow-sm outline-none transition hover:border-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-800"
        />
        <button
          type="submit"
          className="inline-flex justify-center rounded-2xl bg-slate-900 px-6 py-4 text-base font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
        >
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchBar;
