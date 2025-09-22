import { useState } from "react";

function Searchbar({ onSearch }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input);
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full">
      <input
        type="text"
        placeholder="Search movies, shows..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-grow p-2 rounded-l bg-gray-700 text-white outline-none"
      />
      <button className="bg-blue-600 px-4 rounded-r">Search</button>
    </form>
  );
}

export default Searchbar;
