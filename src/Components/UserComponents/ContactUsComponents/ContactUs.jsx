import React, { useState } from "react";
import "./ContactPage.css";

// MUI Icons
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";

const INFO_CARDS = [
  {
    icon: <PhoneOutlinedIcon />,
    title: "اتصل بنا",
    lines: ["+972 59-321-0122", "+972 59-321-0122"],
    accent: "#4caf50",
    bg: "#f0fff4",
  },
  {
    icon: <WhatsAppIcon />,
    title: "واتساب",
    lines: ["تواصل معنا مباشرة", "+972 59-321-0122"],
    accent: "#25d366",
    bg: "#f0fff9",
    link: "https://wa.me/97059123456",
  },
  {
    icon: <EmailOutlinedIcon />,
    title: "البريد الإلكتروني",
    lines: ["info@alkhairat.ps", "support@alkhairat.ps"],
    accent: "#2196f3",
    bg: "#f0f7ff",
  },
  {
    icon: <LocationOnOutlinedIcon />,
    title: "موقعنا",
    lines: [" طولكرم، شارع الجامعه", " خضوري "],
    accent: "#ff7043",
    bg: "#fff5f2",
  },
  {
    icon: <AccessTimeOutlinedIcon />,
    title: "ساعات العمل",
    lines: ["السبت – الخميس: 8ص – 10م", "الجمعة: عطلة "],
    accent: "#9c27b0",
    bg: "#fdf4ff",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "الاسم مطلوب";
    if (!form.email.trim()) e.email = "البريد مطلوب";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "بريد غير صحيح";
    if (!form.subject.trim()) e.subject = "الموضوع مطلوب";
    if (!form.message.trim()) e.message = "الرسالة مطلوبة";
    else if (form.message.trim().length < 10) e.message = "الرسالة قصيرة جداً";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1800);
  };

  return (
    <div className="contact-page" dir="rtl">
      {/* ── Hero ── */}
      <div className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="contact-hero-content">
          <span className="contact-hero-tag">نحن هنا لمساعدتك</span>
          <h1>تواصل معنا</h1>
          <p>لأي استفسار أو اقتراح، فريقنا جاهز للرد عليك في أقرب وقت</p>
        </div>
      </div>

      <div className="container">
        {/* ── Info cards ── */}
        <div className="contact-info-row">
          {INFO_CARDS.map((card, i) => (
            <div
              className="contact-info-card"
              key={i}
              style={{
                "--card-accent": card.accent,
                "--card-bg": card.bg,
                animationDelay: `${i * 0.08}s`,
              }}
            >
              <div className="cic-icon">{card.icon}</div>
              <div className="cic-body">
                <span className="cic-title">{card.title}</span>
                {card.lines.map((l, j) => (
                  <span className="cic-line" dir="ltr" key={j}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* form + map */}
        <div className="contact-main">
          {/* Form */}
          <div className="contact-form-card">
            <div className="contact-form-header">
              <h2>أرسل لنا رسالة</h2>
              <p>سنرد عليك خلال 24 ساعة كحد أقصى</p>
            </div>

            {sent ? (
              <div className="contact-success">
                <div className="contact-success-icon">
                  <CheckCircleIcon style={{ fontSize: 64 }} />
                </div>
                <h3>تم إرسال رسالتك بنجاح!</h3>
                <p>
                  شكراً <strong>{form.name}</strong>، سنتواصل معك قريباً على{" "}
                  <strong>{form.email}</strong>
                </p>
                <button
                  className="contact-reset-btn"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                >
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="cf-row-2">
                  <div className="cf-field">
                    <label>
                      الاسم الكامل <span className="cf-req">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder=" اسم  اسم العائلة"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={errors.name ? "cf-error" : ""}
                    />
                    {errors.name && (
                      <span className="cf-err-msg">{errors.name}</span>
                    )}
                  </div>
                  <div className="cf-field">
                    <label>
                      البريد الإلكتروني <span className="cf-req">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="example@email.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={errors.email ? "cf-error" : ""}
                      dir="ltr"
                    />
                    {errors.email && (
                      <span className="cf-err-msg">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="cf-field">
                  <label>
                    الموضوع <span className="cf-req">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="موضوع رسالتك..."
                    value={form.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className={errors.subject ? "cf-error" : ""}
                  />
                  {errors.subject && (
                    <span className="cf-err-msg">{errors.subject}</span>
                  )}
                </div>

                <div className="cf-field">
                  <label>
                    رسالتك <span className="cf-req">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="اكتب رسالتك هنا..."
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={errors.message ? "cf-error" : ""}
                  />
                  <div className="cf-char-count">
                    {form.message.length} / 500
                  </div>
                  {errors.message && (
                    <span className="cf-err-msg">{errors.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="cf-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="cf-spinner" />
                  ) : (
                    <>
                      <SendIcon style={{ fontSize: 18 }} />
                      إرسال الرسالة
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Map */}
          <div className="contact-side">
            {/* Fake map placeholder */}
            <div className="contact-map">
              <iframe
                title="موقعنا"
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3371.938981320752!2d35.0228!3d32.313493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDE4JzQ4LjYiTiAzNcKwMDEnMjIuMSJF!5e0!3m2!1sar!2s!4v1780699601665!5m2!1sar!2s"
                width="600"
                height="450"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* Social links */}
            <div className="contact-social-card">
              <h3>تابعنا على</h3>
              <div className="contact-socials">
                <a
                  href="#"
                  className="social-btn"
                  style={{ "--sc": "#1877f2" }}
                >
                  <FacebookIcon /> فيسبوك
                </a>
                <a
                  href="#"
                  className="social-btn"
                  style={{ "--sc": "#e1306c" }}
                >
                  <InstagramIcon /> إنستغرام
                </a>
                <a
                  href="#"
                  className="social-btn"
                  style={{ "--sc": "#25d366" }}
                >
                  <WhatsAppIcon style={{ fontSize: 18 }} /> واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
