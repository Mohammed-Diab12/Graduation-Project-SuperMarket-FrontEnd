// import React, { useEffect, useRef, useState } from "react";
// import SearchIcon from "@mui/icons-material/Search";
// import { useNavigate, Link, useLocation } from "react-router";
// import axios from "axios";

// import "./SearchBox.css";

// export default function SearchBox() {
//   const [search, setSearch] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const boxRef = useRef(null);

//   function handleSearchSubmit(e) {
//     e.preventDefault();
//     if (search.trim()) {
//       navigate(`/search?query=${encodeURIComponent(search.trim())}`);
//     }
//     setSuggestions([]);
//     setSearch("");
//   }

//   // Debounced fetch
//   useEffect(() => {
//     if (!search.trim()) {
//       setSuggestions([]);
//       return;
//     }
//     const debounce = setTimeout(() => {
//       axios
//         .get(`https://dummyjson.com/products/search?q=${search}`)
//         .then((res) => setSuggestions(res.data.products.slice(0, 5) || []))
//         .catch(() => setSuggestions([]));
//     }, 300);
//     return () => clearTimeout(debounce);
//   }, [search]);

//   useEffect(() => {
//     setSuggestions([]);
//     setSearch("");
//   }, [location]);

//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (boxRef.current && !boxRef.current.contains(e.target)) {
//         setSuggestions([]);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div className="search-box" ref={boxRef}>
//       <form onSubmit={handleSearchSubmit} className="search-form">
//         <input
//           type="text"
//           value={search}
//           placeholder="ابحث عن منتج..."
//           onChange={(e) => setSearch(e.target.value)}
//           autoComplete="off"
//         />
//         <button type="submit">
//           <SearchIcon />
//         </button>
//       </form>

//       {suggestions.length > 0 && (
//         <ul className="suggestions">
//           {suggestions.map((item) => (
//             <Link to={`/product/${item.id}`} key={item.id}>
//               <li>
//                 <img src={item.thumbnail} alt={item.title} />
//                 <div>
//                   <span>{item.title}</span>
//                   <span>{item.price}</span>
//                 </div>
//               </li>
//             </Link>
//           ))}

//           <Link
//             to={`/search?query=${encodeURIComponent(search.trim())}`}
//             className="view-all-btn"
//             onClick={() => {
//               setSuggestions([]);
//               setSearch(""); // Clears the search box after clicking
//             }}
//           >
//             عرض جميع المنتجات
//           </Link>
//         </ul>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useRef, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate, Link, useLocation } from "react-router";
import axios from "axios";

import "./SearchBox.css";

export default function SearchBox() {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const boxRef = useRef(null);

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?query=${encodeURIComponent(search.trim())}`);
    }
    setIsOpen(false);
    setSearch("");
  }

  // Debounced fetch
  useEffect(() => {
    if (!search.trim()) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setLoading(true);
    setIsOpen(true);

    const debounce = setTimeout(() => {
      axios
        .get(`https://dummyjson.com/products/search?q=${search.trim()}`)
        .then((res) => setSuggestions(res.data.products.slice(0, 5) || []))
        .catch(() => setSuggestions([]))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(debounce);
  }, [search]);

  useEffect(() => {
    setIsOpen(false);
    setSearch("");
  }, [location]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="search-box" ref={boxRef}>
      <form onSubmit={handleSearchSubmit} className="search-form">
        <input
          type="text"
          value={search}
          placeholder="ابحث عن منتج..."
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => {
            if (search.trim()) setIsOpen(true);
          }}
          autoComplete="off"
        />
        <button type="submit">
          <SearchIcon />
        </button>
      </form>

      {/* Dropdown Logic */}
      {isOpen && search.trim() && (
        <ul className="suggestions">
          {loading ? (
            <li className="search-msg">جاري البحث...</li>
          ) : suggestions.length > 0 ? (
            <>
              {suggestions.map((item) => (
                <Link
                  to={`/product/${item.id}`}
                  key={item.id}
                  className="suggestion-link"
                >
                  <li>
                    <img src={item.thumbnail} alt={item.title} />
                    <div>
                      <span>{item.title}</span>
                      <span>{item.price}</span>
                    </div>
                  </li>
                </Link>
              ))}
              <Link
                to={`/search?query=${encodeURIComponent(search.trim())}`}
                className="view-all-btn"
                onClick={() => {
                  setIsOpen(false);
                  setSearch("");
                }}
              >
                عرض جميع المنتجات
              </Link>
            </>
          ) : (
            <li className="search-msg no-results">
              لا توجد منتجات مطابقة للبحث
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
