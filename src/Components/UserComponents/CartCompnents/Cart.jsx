import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router";
import { CartContext } from "../../../Context/UserContexts/CartContext";
import "./Cart.css";

// MUI Icons
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export default function CartPage() {
  const { cartItems, removeCartItem, clearCart } = useContext(CartContext);
  const [quantities, setQuantities] = useState(() => {
    const saved = localStorage.getItem("cartQuantities");
    if (saved) return JSON.parse(saved);
    const init = {};
    cartItems.forEach((item) => (init[item.id] = 1));
    return init;
  });

  useEffect(() => {
    localStorage.setItem("cartQuantities", JSON.stringify(quantities));
  }, [quantities]);

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  const VALID_COUPON = "خصم10";
  const COUPON_DISCOUNT = 0.1;

  const getQty = (id) => quantities[id] || 1;

  const handleRemove = (id) => {
    removeCartItem(id);
    setQuantities((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const increaseQty = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) - 1),
    }));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * getQty(item.id),
    0,
  );

  const shipping = subtotal > 200 ? 0 : 25;
  const discount = couponApplied ? subtotal * COUPON_DISCOUNT : 0;
  const total = subtotal + shipping - discount;

  const handleCoupon = () => {
    if (coupon.trim() === VALID_COUPON) {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponApplied(false);
      setCouponError("كود الخصم غير صحيح");
    }
  };

  const handleClearCart = () => {
    clearCart();
    setQuantities({});
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty-wrapper">
        <div className="cart-empty">
          <div className="cart-empty-icon">
            <ShoppingCartOutlinedIcon style={{ fontSize: 80 }} />
          </div>
          <h2>سلة التسوق فارغة</h2>
          <p>لم تقم بإضافة أي منتجات بعد. ابدأ التسوق الآن!</p>
          <Link to="/" className="cart-empty-btn">
            العودة للتسوق
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-wrapper">
      <div className="container">
        {/* Header */}
        <div className="top-slide">
          <h2>سلة التسوق</h2>
          <span className="cart-count-badge">{cartItems.length} منتجات</span>
        </div>

        <div className="cart-layout">
          {/* Items List */}
          <div className="cart-items-section">
            {/* Table header */}
            <div className="cart-table-head">
              <span>المنتج</span>
              <span>السعر</span>
              <span>الكمية</span>
              <span>الإجمالي</span>
              <span></span>
            </div>

            <div className="cart-items-list">
              {cartItems.map((item) => {
                const qty = getQty(item.id);
                const itemTotal = (item.price * qty).toFixed(2);

                return (
                  <div className="cart-item" key={item.id}>
                    {/* Product info */}
                    <div className="cart-item-product">
                      <Link
                        to={`/product/${item.id}`}
                        className="cart-item-img-link"
                      >
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="cart-item-img"
                        />
                      </Link>
                      <div className="cart-item-details">
                        <Link
                          to={`/product/${item.id}`}
                          className="cart-item-title"
                        >
                          {item.title}
                        </Link>
                        {item.discountPercentage > 0 && (
                          <span className="cart-item-discount">
                            <LocalOfferOutlinedIcon style={{ fontSize: 13 }} />
                            خصم {item.discountPercentage}%
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="cart-item-price" data-label="السعر">
                      <span className="price-value">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity */}
                    <div className="cart-item-qty" data-label="الكمية">
                      <div className="qty-control">
                        <button
                          className="qty-btn"
                          onClick={() => decreaseQty(item.id)}
                          disabled={qty <= 1}
                        >
                          −
                        </button>
                        <span className="qty-value">{qty}</span>
                        <button
                          className="qty-btn"
                          onClick={() => increaseQty(item.id)}
                          disabled={qty === item.stock}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="cart-item-total" data-label="الإجمالي">
                      <span className="total-value">${itemTotal}</span>
                    </div>

                    {/* Remove */}
                    <div className="cart-item-remove">
                      <button
                        className="remove-btn"
                        onClick={() => handleRemove(item.id)}
                        title="حذف المنتج"
                      >
                        <DeleteOutlineIcon style={{ fontSize: 20 }} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Back link */}
            <div className="cart-continue">
              <Link to="/" className="continue-shopping-link">
                <ArrowBackIosNewIcon style={{ fontSize: 18 }} />
                متابعة التسوق
              </Link>
              <button
                className="clear-all-btn"
                onClick={() => {
                  handleClearCart();
                }}
              >
                حذف السلة
              </button>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h3 className="summary-title">ملخص الطلب</h3>

            <div className="summary-row">
              <span>مجموع المنتجات </span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>رسوم الشحن</span>
              <span className={shipping === 0 ? "free-shipping" : ""}>
                {shipping === 0 ? "مجاني 🎉" : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            {shipping > 0 && (
              <div className="free-shipping-note">
                أضف منتجات بقيمة ${(200 - subtotal).toFixed(2)} للحصول على شحن
                مجاني
              </div>
            )}

            {couponApplied && (
              <div className="summary-row discount-row">
                <span>
                  <CheckCircleOutlineIcon
                    style={{
                      fontSize: 15,
                      verticalAlign: "middle",
                      marginLeft: 4,
                    }}
                  />
                  كود الخصم ({VALID_COUPON})
                </span>
                <span>- ${discount.toFixed(2)}</span>
              </div>
            )}

            <div className="summary-divider" />

            <div className="summary-row summary-total">
              <span>الإجمالي</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {/* Coupon */}
            <div className="coupon-section">
              <p className="coupon-label">كود الخصم</p>
              <div className="coupon-input-row">
                <input
                  type="text"
                  placeholder="أدخل كود الخصم هنا"
                  value={coupon}
                  onChange={(e) => {
                    setCoupon(e.target.value);
                    setCouponError("");
                  }}
                  className={`coupon-input ${couponApplied ? "coupon-success" : ""} ${couponError ? "coupon-error-input" : ""}`}
                  disabled={couponApplied}
                />
                <button
                  className={`coupon-btn ${couponApplied ? "coupon-applied" : ""}`}
                  onClick={handleCoupon}
                  disabled={couponApplied || !coupon.trim()}
                >
                  {couponApplied ? "✓ مطبّق" : "تطبيق"}
                </button>
              </div>
              {couponError && <p className="coupon-error-msg">{couponError}</p>}
              {couponApplied && (
                <p className="coupon-success-msg">
                  <CheckCircleOutlineIcon
                    style={{
                      fontSize: 14,
                      verticalAlign: "middle",
                      marginLeft: 3,
                    }}
                  />
                  تم تطبيق الخصم بنجاح!
                </p>
              )}
            </div>
            <Link to={"orders"}>
              <button className="checkout-btn">إتمام الشراء</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
