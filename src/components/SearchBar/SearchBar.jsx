import { useState } from "react";
import "./SearchBar.css";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="search-bar">
      <div className="search-input-container">
        <Search
          size={24}
          className="search-icon"
        />
        <input
          type="text"
          placeholder="Введите имя пользователя, id, телефон или почту"
          value={query}
          onChange={handleChange}
          className="search-input"
        />
      </div>
    </div>
  );
}
