import React, { useContext, useState } from "react";
import { Link } from "react-router";
import { CartContext } from "../../../Context/UserContexts/CartContext";
import Product from "./ProductCard";
import "./FavoritesProduct.css";

// MUI Icons
import FavoriteIcon from "@mui/icons-material/Favorite";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import SearchIcon from "@mui/icons-material/Search";

export default function FavoritesProducts() {
  const { favorites, removeFavoriteItem } = useContext(CartContext);
  const [search, setSearch] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = favorites.filter((item) =>
    item.title.toLowerCase().trim().includes(search.toLowerCase().trim()),
  );

  const handleClearAll = () => {
    if (confirmClear) {
      favorites.forEach((item) => removeFavoriteItem(item.id));
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
    }
  };

  return (
    <div className="fav-page" dir="rtl">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="fav-breadcrumb" dir="ltr">
          <Link to="/">الرئيسية</Link>
          <ArrowBackIosNewIcon style={{ fontSize: 17 }} />
          <span>المفضلة</span>
        </nav>

        {/* Header */}
        <div className="top-slide">
          <div className="fav-header-row">
            <h2>
              <FavoriteIcon
                style={{ fontSize: 22, verticalAlign: "middle", marginLeft: 8 }}
              />
              المفضلة
            </h2>
            {favorites.length > 0 && (
              <span className="fav-count-badge">{favorites.length} منتج</span>
            )}
          </div>
        </div>

        {/* Empty state */}
        {favorites.length === 0 ? (
          <div className="fav-empty">
            <div className="fav-empty-heart">
              <FavoriteIcon style={{ fontSize: 72 }} />
            </div>
            <h3>قائمة المفضلة فارغة</h3>
            <p>لم تقم بإضافة أي منتجات إلى المفضلة بعد.</p>
            <Link to="/" className="fav-empty-btn">
              تصفّح المنتجات
            </Link>
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="fav-toolbar">
              <div className="fav-search-box">
                <input
                  type="text"
                  placeholder="ابحث في المفضلة..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="fav-search-input"
                />
                <span className="fav-search-icon">
                  <SearchIcon />
                </span>
              </div>

              <button
                className={`fav-clear-btn ${confirmClear ? "confirm" : ""}`}
                onClick={handleClearAll}
              >
                <DeleteSweepIcon style={{ fontSize: 18 }} />
                {confirmClear ? "تأكيد الحذف؟" : "حذف الكل"}
              </button>
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="fav-no-results">
                <SearchOffIcon style={{ fontSize: 56, opacity: 0.2 }} />
                <p>لا توجد منتجات مطابقة للبحث</p>
              </div>
            ) : (
              <div className="fav-grid">
                {filtered.map((item) => (
                  <div className="fav-card-wrapper" key={item.id}>
                    <Product data={item} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
