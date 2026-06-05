import { useState, useEffect, useContext, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

// MUI
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

import "./Navbar.css";
import logo from "../../../Images/Logo.png";
import { CartContext } from "../../../Context/UserContexts/CartContext";
import SearchBox from "./SerachBox";

export default function Navbar() {
  const { cartItems, favorites } = useContext(CartContext);
  const [categories, setCategories] = useState([]);
  const [catOpen, setCatOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const catRef = useRef(null);
  const loc = useLocation();

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/categories")
      .then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    setCatOpen(false);
    setDrawerOpen(false);
  }, [loc]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (catRef.current && !catRef.current.contains(e.target))
        setCatOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const cartCount = cartItems.length;
  const favCount = favorites.length;

  const NAV_LINKS = [
    {
      to: "/home",
      label: "الرئيسية",
      icon: <HomeOutlinedIcon fontSize="small" />,
    },
    {
      to: "/about",
      label: "من نحن",
      icon: <InfoOutlinedIcon fontSize="small" />,
    },
    {
      to: "/contact",
      label: "تواصل معنا",
      icon: <PhoneOutlinedIcon fontSize="small" />,
    },
    {
      to: "/cart",
      label: "السلة",
      icon: <ShoppingCartOutlinedIcon fontSize="small" />,
    },
  ];

  return (
    <>
      <header
        className={`nb-root ${scrolled ? "nb-root--shadow" : ""}`}
        dir="rtl"
      >
        {/* ── STRIP: announcement bar ── */}
        <div className="nb-strip">
          <span> شحن مجاني على الطلبات فوق $200</span>
          <span className="nb-strip-sep">·</span>
          <span>⚡ توصيل سريع خلال 24 ساعة</span>
        </div>

        {/*  MAIN ROW */}
        <div className="nb-main">
          {/* Logo */}
          <Link to="/home" className="nb-logo">
            <img src={logo} alt="الخيرات ماركت" />
          </Link>

          {/* Search */}
          <div className="nb-search-wrap">
            <SearchBox />
          </div>

          {/* Action icons */}
          <div className="nb-actions">
            <Link
              to="/favoritesProducts"
              className="nb-action-btn"
              title="المفضلة"
            >
              <FavoriteBorderIcon />
              {favCount > 0 && <span className="nb-dot">{favCount}</span>}
              <span className="nb-action-label">المفضلة</span>
            </Link>

            <Link
              to="/cart"
              className="nb-action-btn nb-action-cart"
              title="السلة"
            >
              <ShoppingCartOutlinedIcon />
              {cartCount > 0 && <span className="nb-dot">{cartCount}</span>}
              <span className="nb-action-label">السلة</span>
            </Link>

            <Link to="/account" className="nb-action-btn" title="حسابي">
              <PersonOutlineIcon />
              <span className="nb-action-label">حسابي</span>
            </Link>

            {/* Mobile menu trigger */}
            <button
              className="nb-burger"
              onClick={() => setDrawerOpen(true)}
              aria-label="القائمة"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* Navbar */}
        <nav className="nb-nav">
          <div className="nb-nav-inner">
            {/* Categories mega dropdown */}
            <div className="nb-cat-wrap" ref={catRef}>
              <button
                className={`nb-cat-trigger ${catOpen ? "is-open" : ""}`}
                onClick={() => setCatOpen((v) => !v)}
              >
                <MenuIcon />
                الأقسام
                <KeyboardArrowDownIcon className="nb-cat-chevron" />
              </button>

              <div className={`nb-cat-panel ${catOpen ? "is-open" : ""}`}>
                <div className="nb-cat-panel-header">
                  <LocalOfferOutlinedIcon style={{ fontSize: 16 }} />
                  جميع الأقسام
                </div>
                <div className="nb-cat-grid">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      className="nb-cat-link"
                    >
                      <span className="nb-cat-link-dot" />
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Divider */}
            <span className="nb-nav-divider" />

            {/* Page links */}
            <div className="nb-nav-links">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`nb-nav-link ${loc.pathname === l.to || (l.to === "/home" && loc.pathname === "/") ? "is-active" : ""}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Cat overlay */}
        {catOpen && (
          <div className="nb-overlay" onClick={() => setCatOpen(false)} />
        )}
      </header>

      {/* ── MOBILE DRAWER ── */}
      {drawerOpen && (
        <div
          className="nb-drawer-overlay"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <aside className={`nb-drawer ${drawerOpen ? "is-open" : ""}`} dir="rtl">
        <div className="nb-drawer-top">
          <img src={logo} alt="Logo" className="nb-drawer-logo" />
          <button
            className="nb-drawer-close"
            onClick={() => setDrawerOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Quick actions */}
        <div className="nb-drawer-quick">
          <Link to="/cart" className="nb-drawer-quick-btn">
            <ShoppingCartOutlinedIcon />
            <span>السلة</span>
            {cartCount > 0 && (
              <span className="nb-drawer-badge">{cartCount}</span>
            )}
          </Link>
          <Link to="/favoritesProducts" className="nb-drawer-quick-btn">
            <FavoriteBorderIcon />
            <span>المفضلة</span>
            {favCount > 0 && (
              <span className="nb-drawer-badge">{favCount}</span>
            )}
          </Link>
          <Link to="/account" className="nb-drawer-quick-btn">
            <PersonOutlineIcon />
            <span>حسابي</span>
          </Link>
        </div>

        {/* Nav links */}
        <div className="nb-drawer-section-title">التنقل</div>
        <div className="nb-drawer-links">
          {NAV_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="nb-drawer-link">
              {l.icon}
              {l.label}
            </Link>
          ))}
        </div>

        {/* Categories */}
        <div className="nb-drawer-section-title">الأقسام</div>
        <div className="nb-drawer-cats">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="nb-drawer-cat"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}
