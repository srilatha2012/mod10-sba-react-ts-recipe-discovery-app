import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    if (!searchText.trim()) return;

    navigate(`/search?query=${searchText.trim()}`);
    setSearchText("");
  }

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        padding: "16px",
      }}
    >
      <Link to="/">Home</Link>

      <Link to="/favorites">Favorites</Link>

      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>
    </nav>
  );
}