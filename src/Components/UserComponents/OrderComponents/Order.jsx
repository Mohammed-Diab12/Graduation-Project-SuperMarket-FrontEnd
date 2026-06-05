import React, { useContext, useState } from "react";
import { Link } from "react-router";
import { CartContext } from "../../../Context/UserContexts/CartContext";

// Style
import "./Order.css";

// MUI Icons
import CheckIcon from "@mui/icons-material/Check";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PaymentOutlinedIcon from "@mui/icons-material/PaymentOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import MoneyOutlinedIcon from "@mui/icons-material/MoneyOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const CITIES = {
  فلسطين: [
    "القدس",
    "جنين",
    "رام الله",
    "نابلس",
    "الخليل",
    "طولكرم",
    "قلقيلية",
    "أريحا",
    "بيت لحم",
  ],
};

export default function CheckoutOrderPage() {
  const { cartItems, clearCart } = useContext(CartContext);
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [expandItems, setExpandItems] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    street: "",
    country: "فلسطين",
    city: "",
    region: "",
    phone: "",
    shipping: "delivery",
  });
  const [errors, setErrors] = useState({});

  const [payMethod, setPayMethod] = useState("cod");
  const [sameAddress, setSameAddress] = useState(true);

  // Coupon
  const VALID_COUPONS = { خصم10: 0.1, SAVE20: 0.2, طلب15: 0.15 };
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(null);
  const [couponError, setCouponError] = useState("");

  // Cart quantities from localStorage
  const savedQty = JSON.parse(localStorage.getItem("cartQuantities") || "{}");
  const getQty = (id) => savedQty[id] || 1;

  const subtotal = cartItems.reduce((s, i) => s + i.price * getQty(i.id), 0);
  const shipping = form.shipping === "delivery" ? (subtotal > 200 ? 0 : 25) : 0;
  const couponDiscount = couponApplied ? subtotal * couponApplied.rate : 0;
  const total = subtotal + shipping - couponDiscount;

  const handleApplyCoupon = () => {
    const code = couponInput.trim();
    if (VALID_COUPONS[code]) {
      setCouponApplied({ code, rate: VALID_COUPONS[code] });
      setCouponError("");
    } else {
      setCouponApplied(null);
      setCouponError("كود الخصم غير صحيح أو منتهي الصلاحية");
    }
  };

  const handleRemoveCoupon = () => {
    setCouponApplied(null);
    setCouponInput("");
    setCouponError("");
  };

  // Validation
  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "مطلوب";
    if (!form.lastName.trim()) e.lastName = "مطلوب";
    if (!form.street.trim()) e.street = "مطلوب";
    if (!form.country) e.country = "مطلوب";
    if (!form.city) e.city = "مطلوب";
    if (!form.region.trim()) e.region = "مطلوب";
    if (!form.phone.trim()) e.phone = "مطلوب";
    else if (!/^\+?[0-9]{7,15}$/.test(form.phone.trim()))
      e.phone = "رقم غير صحيح";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) setStep(2);
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
    localStorage.removeItem("cartQuantities");
  };

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: "" }));
    if (field === "country")
      setForm((p) => ({ ...p, country: value, city: "" }));
  };

  // Empty cart guard
  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-page" dir="rtl">
        <div className="co-empty">
          <span style={{ fontSize: 64 }}>🛒</span>
          <h2>سلة التسوق فارغة</h2>
          <p>أضف منتجات قبل إتمام الطلب</p>
          <Link to="/" className="co-empty-btn">
            تصفّح المنتجات
          </Link>
        </div>
      </div>
    );
  }

  // Order success
  if (orderPlaced) {
    return (
      <div className="checkout-page" dir="rtl">
        <div className="co-success">
          <div className="co-success-icon">
            <CheckCircleIcon style={{ fontSize: 80 }} />
          </div>
          <h2>تم إرسال طلبك بنجاح! 🎉</h2>
          <p>
            شكراً{" "}
            <strong>
              {form.firstName} {form.lastName}
            </strong>
            ، سيتم التواصل معك قريباً لتأكيد الطلب.
          </p>
          <div className="co-success-details">
            <div className="co-success-row">
              <span>طريقة الشحن</span>
              <span>
                {form.shipping === "delivery"
                  ? "توصيل للمنزل"
                  : "استلام من المتجر"}
              </span>
            </div>
            <div className="co-success-row">
              <span>طريقة الدفع</span>
              <span>
                {payMethod === "cod" ? "الدفع عند الاستلام" : "بطاقة ائتمان"}
              </span>
            </div>
            <div className="co-success-row total">
              <span>إجمالي الطلب</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <Link to="/" className="co-empty-btn">
            العودة للتسوق
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page" dir="rtl">
      <div className="co-container">
        {/* Stepper  */}
        <div className="co-stepper">
          <div
            className={`co-step ${step >= 1 ? "active" : ""} ${step > 1 ? "done" : ""}`}
          >
            <div className="co-step-circle">
              {step > 1 ? <CheckIcon style={{ fontSize: 16 }} /> : "1"}
            </div>
            <span>الشحن</span>
          </div>
          <div className={`co-step-line ${step > 1 ? "done" : ""}`} />
          <div className={`co-step ${step >= 2 ? "active" : ""}`}>
            <div className="co-step-circle">2</div>
            <span>مراجعة ودفع</span>
          </div>
        </div>

        <div className="co-layout">
          {/*  LEFT: Form */}
          <div className="co-form-section">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="co-card">
                <h3 className="co-section-title">
                  <LocalShippingOutlinedIcon style={{ fontSize: 20 }} />
                  عنوان الشحن
                </h3>

                <div className="co-row-2">
                  <div className="co-field">
                    <label>
                      الاسم الأول <span className="req">*</span>
                    </label>
                    <input
                      value={form.firstName}
                      onChange={(e) =>
                        handleChange("firstName", e.target.value)
                      }
                      className={errors.firstName ? "error" : ""}
                      placeholder="الاسم"
                    />
                    {errors.firstName && (
                      <span className="err-msg">{errors.firstName}</span>
                    )}
                  </div>
                  <div className="co-field">
                    <label>
                      اسم العائلة <span className="req">*</span>
                    </label>
                    <input
                      value={form.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      className={errors.lastName ? "error" : ""}
                      placeholder="اسم العائلة"
                    />
                    {errors.lastName && (
                      <span className="err-msg">{errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="co-field">
                  <label>
                    عنوان الشارع <span className="req">*</span>
                  </label>
                  <input
                    value={form.street}
                    onChange={(e) => handleChange("street", e.target.value)}
                    className={errors.street ? "error" : ""}
                    placeholder="اسم الشارع"
                  />
                  {errors.street && (
                    <span className="err-msg">{errors.street}</span>
                  )}
                </div>

                <div className="co-row-2">
                  <div className="co-field">
                    <label>
                      الدولة <span className="req">*</span>
                    </label>
                    <div className="co-select-wrap">
                      <select
                        value={form.country}
                        onChange={(e) =>
                          handleChange("country", e.target.value)
                        }
                        className={errors.country ? "error" : ""}
                      >
                        {Object.keys(CITIES).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <KeyboardArrowDownIcon className="co-select-icon" />
                    </div>
                  </div>
                  <div className="co-field">
                    <label>
                      المدينة <span className="req">*</span>
                    </label>
                    <div className="co-select-wrap">
                      <select
                        value={form.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                        className={errors.city ? "error" : ""}
                      >
                        <option value="">من فضلك اختر منطقة</option>
                        {(CITIES[form.country] || []).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <KeyboardArrowDownIcon className="co-select-icon" />
                    </div>
                    {errors.city && (
                      <span className="err-msg">{errors.city}</span>
                    )}
                  </div>
                </div>

                <div className="co-row-2">
                  <div className="co-field">
                    <label>
                      المنطقة <span className="req">*</span>
                    </label>
                    <input
                      value={form.region}
                      onChange={(e) => handleChange("region", e.target.value)}
                      className={errors.region ? "error" : ""}
                      placeholder="الحي، الرمز البريدي"
                    />
                    {errors.region && (
                      <span className="err-msg">{errors.region}</span>
                    )}
                  </div>
                  <div className="co-field">
                    <label>
                      رقم الهاتف <span className="req">*</span>
                    </label>
                    <input
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className={errors.phone ? "error" : ""}
                      placeholder="0590000000"
                      dir="ltr"
                    />
                    {errors.phone && (
                      <span className="err-msg">{errors.phone}</span>
                    )}
                  </div>
                </div>

                {/* Shipping method */}
                <h3 className="co-section-title" style={{ marginTop: 28 }}>
                  <LocalShippingOutlinedIcon style={{ fontSize: 20 }} />
                  طريقة الشحن
                </h3>

                <div className="co-shipping-options">
                  <label
                    className={`co-shipping-option ${form.shipping === "delivery" ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value="delivery"
                      checked={form.shipping === "delivery"}
                      onChange={() => handleChange("shipping", "delivery")}
                    />
                    <HomeOutlinedIcon style={{ fontSize: 22 }} />
                    <div>
                      <span className="opt-title">توصيل للمنزل</span>
                      <span className="opt-sub">
                        {subtotal > 200 ? "مجاني " : "$25.00"}
                      </span>
                    </div>
                  </label>
                  <label
                    className={`co-shipping-option ${form.shipping === "pickup" ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value="pickup"
                      checked={form.shipping === "pickup"}
                      onChange={() => handleChange("shipping", "pickup")}
                    />
                    <StorefrontOutlinedIcon style={{ fontSize: 22 }} />
                    <div>
                      <span className="opt-title">استلام من السوبرماركت</span>
                      <span className="opt-sub">مجاني</span>
                    </div>
                  </label>
                </div>

                <button className="co-next-btn" onClick={handleNext}>
                  التالي
                  <ArrowForwardIcon style={{ fontSize: 18 }} />
                </button>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="co-card">
                {/* Shipping summary */}
                <div className="co-summary-banner">
                  <CheckIcon
                    style={{ fontSize: 16, color: "var(--primary-color)" }}
                  />
                  <div>
                    <span className="banner-label">عنوان التوصيل</span>
                    <span className="banner-value">
                      {form.firstName} {form.lastName} — {form.street}،{" "}
                      {form.city}، {form.country}
                    </span>
                  </div>
                  <button className="banner-edit" onClick={() => setStep(1)}>
                    تعديل
                  </button>
                </div>

                <h3 className="co-section-title">
                  <LocalOfferOutlinedIcon style={{ fontSize: 20 }} />
                  كوبون الخصم
                </h3>

                {couponApplied ? (
                  <div className="co-coupon-applied">
                    <div className="co-coupon-applied-info">
                      <CheckCircleIcon
                        style={{ fontSize: 18, color: "#4caf50" }}
                      />
                      <span>
                        تم تطبيق كود <strong>{couponApplied.code}</strong> — خصم{" "}
                        {(couponApplied.rate * 100).toFixed(0)}%
                      </span>
                    </div>
                    <button
                      className="co-coupon-remove"
                      onClick={handleRemoveCoupon}
                    >
                      إزالة
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="co-coupon-row">
                      <input
                        className={`co-coupon-input ${couponError ? "error" : ""}`}
                        type="text"
                        placeholder="أدخل كود الخصم..."
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value);
                          setCouponError("");
                        }}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleApplyCoupon()
                        }
                      />
                      <button
                        className="co-coupon-btn"
                        onClick={handleApplyCoupon}
                        disabled={!couponInput.trim()}
                      >
                        تطبيق
                      </button>
                    </div>
                    {couponError && (
                      <span className="co-coupon-error">{couponError}</span>
                    )}
                    <p className="co-coupon-hint">
                      💡 جرّب:{" "}
                      <span
                        onClick={() => setCouponInput("خصم10")}
                        className="co-coupon-hint-code"
                      >
                        خصم10
                      </span>
                      {" · "}
                      <span
                        onClick={() => setCouponInput("SAVE20")}
                        className="co-coupon-hint-code"
                      >
                        SAVE20
                      </span>
                      {" · "}
                      <span
                        onClick={() => setCouponInput("طلب15")}
                        className="co-coupon-hint-code"
                      >
                        طلب15
                      </span>
                    </p>
                  </>
                )}

                <h3 className="co-section-title" style={{ marginTop: 24 }}>
                  <PaymentOutlinedIcon style={{ fontSize: 20 }} />
                  طريقة الدفع
                </h3>

                <div className="co-pay-options">
                  <label
                    className={`co-pay-option ${payMethod === "cod" ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="pay"
                      value="cod"
                      checked={payMethod === "cod"}
                      onChange={() => setPayMethod("cod")}
                    />
                    <MoneyOutlinedIcon style={{ fontSize: 22 }} />
                    <span>الدفع عند الاستلام</span>
                  </label>
                  <label
                    className={`co-pay-option ${payMethod === "card" ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="pay"
                      value="card"
                      checked={payMethod === "card"}
                      onChange={() => setPayMethod("card")}
                    />
                    <CreditCardOutlinedIcon style={{ fontSize: 22 }} />
                    <span>بطاقة ائتمان / مدى</span>
                  </label>
                </div>

                {payMethod === "card" && (
                  <div className="co-card-fields">
                    <div className="co-field">
                      <label>رقم البطاقة</label>
                      <input
                        placeholder="0000 0000 0000 0000"
                        dir="ltr"
                        maxLength={19}
                      />
                    </div>
                    <div className="co-row-2">
                      <div className="co-field">
                        <label>تاريخ الانتهاء</label>
                        <input placeholder="MM / YY" dir="ltr" maxLength={7} />
                      </div>
                      <div className="co-field">
                        <label>CVV</label>
                        <input
                          placeholder="•••"
                          dir="ltr"
                          maxLength={4}
                          type="password"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <label className="co-checkbox-row">
                  <input
                    type="checkbox"
                    checked={sameAddress}
                    onChange={(e) => setSameAddress(e.target.checked)}
                  />
                  <span>عنوان الدفع والاستلام هما عنوان واحد</span>
                </label>

                <div className="co-step2-btns">
                  <button className="co-back-btn" onClick={() => setStep(1)}>
                    رجوع
                  </button>
                  <button className="co-place-btn" onClick={handlePlaceOrder}>
                    إرسال الطلب <ShoppingCartIcon />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Order Summary */}
          <div className="co-summary-card">
            <h3 className="co-summary-title">ملخص الطلب</h3>

            {/* Items toggle */}
            <button
              className="co-items-toggle"
              onClick={() => setExpandItems((v) => !v)}
            >
              <span>{cartItems.length} منتجات في سلة التسوق</span>
              <KeyboardArrowDownIcon
                style={{
                  fontSize: 20,
                  transition: "transform 0.2s",
                  transform: expandItems ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>

            {/* Items list */}
            {expandItems && (
              <div className="co-items-list">
                {cartItems.map((item) => (
                  <div className="co-item" key={item.id}>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="co-item-img"
                    />
                    <div className="co-item-info">
                      <span className="co-item-title">{item.title}</span>
                      <span className="co-item-qty">
                        الكميّة: {getQty(item.id)}
                      </span>
                    </div>
                    <span className="co-item-price">
                      ${(item.price * getQty(item.id)).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="co-summary-divider" />

            <div className="co-summary-row">
              <span>المجموع الفرعي</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="co-summary-row">
              <span>رسوم التوصيل</span>
              <span className={shipping === 0 ? "free" : ""}>
                {shipping === 0 ? "مجاني" : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            {couponApplied && (
              <div className="co-summary-row coupon-discount-row">
                <span>🏷️ كوبون ({couponApplied.code})</span>
                <span>- ${couponDiscount.toFixed(2)}</span>
              </div>
            )}

            <div className="co-summary-divider" />

            <div className="co-summary-row grand-total">
              <span>إجمالي الطلب</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
