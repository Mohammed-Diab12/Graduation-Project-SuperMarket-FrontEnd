import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router";

import { useParams, Link } from "react-router";
import Product from "./Product";
import CategorySkeleton from "../CategoryComponents/CategorySkeleton";

// Style
import "../CategoryComponents/Category.css";

// MUI Icons
import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import TuneIcon from "@mui/icons-material/Tune";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import SearchIcon from "@mui/icons-material/Search";

const SORT_OPTIONS = [
  { value: "default", label: "الافتراضي" },
  { value: "price-asc", label: "السعر: الأقل أولاً" },
  { value: "price-desc", label: "السعر: الأعلى أولاً" },
  { value: "rating-desc", label: "الأعلى تقييماً" },
  { value: "discount-desc", label: "أعلى خصم" },
];

export default function SearchResult() {
  const [searachProducts, setSearchProducts] = useState([]);
  const query = new URLSearchParams(useLocation().search).get("query");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [maxPrice, setMaxPrice] = useState(Infinity);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    setSearchProducts(null);
    setSearch("");
    setSort("default");
    setMaxPrice(Infinity);
    if (query) {
      axios
        .get(`https://dummyjson.com/products/search?q=${query}`)
        .then((res) => {
          setSearchProducts(res.data || []);
        })
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    }
  }, [query]);

  const products = searachProducts?.products ?? [];

  const priceMax =
    products.length > 0
      ? Math.ceil(Math.max(...products.map((p) => p.price)))
      : 1000;

  const filtered = products
    .filter((p) => {
      const matchSearch =
        search.trim() === "" ||
        p.title.toLowerCase().includes(search.toLowerCase());
      const matchPrice = maxPrice === Infinity || p.price <= maxPrice;
      return matchSearch && matchPrice;
    })
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating-desc") return b.rating - a.rating;
      if (sort === "discount-desc")
        return b.discountPercentage - a.discountPercentage;
      return 0;
    });

  const SearchName = query
    ?.replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="category-page" dir="rtl">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="category-breadcrumb">
          <Link to="/">الرئيسية</Link>
          <ArrowBackIosNewIcon style={{ fontSize: 15 }} />
          <span>{SearchName}</span>
        </nav>

        {/* Header */}
        <div className="top-slide">
          <h2>{SearchName}</h2>
          {!loading && searachProducts && (
            <span className="category-total-badge">{filtered.length} منتج</span>
          )}
        </div>

        {/* ── Toolbar ── */}
        <div className="category-toolbar">
          {/* Search */}
          <div className="cat-search-box">
            <input
              type="text"
              placeholder="ابحث في هذا القسم..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="cat-search-input"
            />
            <span className="cat-search-icon">
              <SearchIcon />
            </span>
          </div>

          <div className="toolbar-left">
            {/* Filter toggle */}
            <button
              className={`filter-toggle-btn ${showFilters ? "active" : ""}`}
              onClick={() => setShowFilters((v) => !v)}
            >
              <TuneIcon style={{ fontSize: 18 }} />
              فلتر للسعر
            </button>

            {/* Sort */}
            <select
              className="cat-sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            {/* View toggle */}
            <div className="view-toggle">
              <button
                className={`view-btn ${view === "grid" ? "active" : ""}`}
                onClick={() => setView("grid")}
                title="عرض كجدول"
              >
                <GridViewIcon style={{ fontSize: 18 }} />
              </button>
              <button
                className={`view-btn ${view === "list" ? "active" : ""}`}
                onClick={() => setView("list")}
                title="عرض كقائمة"
              >
                <ViewListIcon style={{ fontSize: 18 }} />
              </button>
            </div>
          </div>
        </div>

        {/* Price filter bar */}
        {showFilters && (
          <div className="cat-filter-bar">
            <div className="filter-group">
              <label className="filter-label">
                الحد الأقصى للسعر:{" "}
                <strong>${maxPrice === Infinity ? priceMax : maxPrice}</strong>
              </label>

              <div className="price-inputs-wrapper">
                <input
                  type="range"
                  min={0}
                  max={priceMax}
                  value={maxPrice === Infinity ? priceMax : maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="price-range"
                />
              </div>

              <div className="range-labels">
                <span>$0</span>
                <span>${priceMax}</span>
              </div>
            </div>

            <input
              type="number"
              max={priceMax}
              min={0}
              step={1}
              value={maxPrice === Infinity ? priceMax : maxPrice}
              onChange={(e) => {
                let value = Number(e.target.value);
                value = Math.min(Math.max(0, value), priceMax);
                setMaxPrice(value);
              }}
              className="price-number"
            />
            <button
              className="reset-filters-btn"
              onClick={() => {
                setSearch("");
                setSort("default");
                setMaxPrice(Infinity);
              }}
              title="الوضع الافتراضي"
            >
              إعادة الضبط
            </button>
          </div>
        )}

        {/* ── Content ── */}
        {error ? (
          <div className="category-error">
            <span style={{ fontSize: 52 }}>😕</span>
            <h3>حدث خطأ أثناء تحميل المنتجات</h3>
            <p>تحقق من اتصالك بالإنترنت أو حاول مرة أخرى.</p>
          </div>
        ) : (
          <div
            className={`category-grid ${view === "list" ? "list-view" : ""}`}
          >
            {loading ? (
              <CategorySkeleton count={5} />
            ) : filtered.length === 0 ? (
              <div className="category-empty">
                <SearchOffIcon style={{ fontSize: 64, opacity: 0.2 }} />
                <h3> لا توجد منتجات مطابقة للبحث</h3>
                <p>جرّب تغيير كلمة البحث أو رفع الحد الأقصى للسعر.</p>
              </div>
            ) : (
              filtered.map((product) => (
                <Product key={product.id} data={product} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
