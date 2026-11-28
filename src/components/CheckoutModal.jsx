// ============================================================
//  CheckoutModal.jsx — 3-Step Order Flow:
//  1) Take Away / Delivery
//  2) Customer Info
//  3) Payment: Card (Visa/Mastercard/RuPay + Number/Expiry/CVV + OTP) or Cash on Delivery
// ============================================================
import React, { useState, useMemo } from "react";
import { useStore } from "../context/StoreContext";
import * as Icons from "./Icons";
import "../styles/FlowModals.css";

const CARD_BRANDS = [
  { id: "visa",       label: "Visa" },
  { id: "mastercard", label: "Mastercard" },
  { id: "rupay",      label: "RuPay" },
];

export default function CheckoutModal({ onOrderPlaced }) {
  const { menu, cart, checkoutOpen, setCheckoutOpen, placeOrder, showToast } = useStore();

  const [step, setStep] = useState(1); // 1: Type, 2: Details, 3: Payment
  const [orderType, setOrderType] = useState("takeaway"); // "takeaway" | "delivery"
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pickupNote, setPickupNote] = useState("In 15 mins");

  // Step 3: Card or Cash on Delivery
  const [paymentMethod, setPaymentMethod] = useState("online"); // "online" (Card) | "cod"
  const [cardBrand, setCardBrand] = useState("visa");
  const [cardHolder, setCardHolder] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [otpStage, setOtpStage] = useState(false); // false = card form, true = OTP verify
  const [otp, setOtp] = useState("");

  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  const cartItems = useMemo(
    () => menu.filter((m) => cart[m.id] > 0).map((m) => ({ ...m, qty: cart[m.id] })),
    [menu, cart]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cartItems]
  );
  const deliveryFee = orderType === "delivery" ? 30 : 0;
  const grandTotal = subtotal + deliveryFee;

  if (!checkoutOpen) return null;

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const validateDetails = () => {
    const nextErr = {};
    if (!name.trim()) nextErr.name = "Please enter your name";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) nextErr.phone = "Enter a valid 10-digit phone number";
    if (orderType === "delivery" && address.trim().length < 8) {
      nextErr.address = "Please enter your full delivery address";
    }
    setErrors(nextErr);
    return Object.keys(nextErr).length === 0;
  };

  const validateCardForm = () => {
    const digits = cardNum.replace(/\D/g, "");
    if (digits.length < 12) {
      setErrors({ payment: "Enter a valid card number (12–16 digits)" });
      return false;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      setErrors({ payment: "Enter valid expiry date (MM/YY)" });
      return false;
    }
    if (cvv.replace(/\D/g, "").length < 3) {
      setErrors({ payment: "Enter valid 3 or 4 digit CVV" });
      return false;
    }
    setErrors({});
    return true;
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (validateDetails()) {
        if (!cardHolder.trim()) setCardHolder(name.trim());
        setStep(3);
      }
    }
  };

  const handleSendOtp = () => {
    if (!validateCardForm()) return;
    setOtp("");
    setOtpStage(true);
    showToast(`OTP sent to ${phone}`);
  };

  const handleConfirmOrder = () => {
    if (paymentMethod === "online") {
      if (!otpStage) {
        handleSendOtp();
        return;
      }
      if (otp.replace(/\D/g, "").length < 4) {
        setErrors({ otp: "Enter the 4–6 digit OTP sent to your phone" });
        return;
      }
    }

    setErrors({});
    setProcessing(true);

    setTimeout(() => {
      const order = placeOrder({
        orderType,
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          address: orderType === "delivery" ? address.trim() : "",
          pickupNote: orderType === "takeaway" ? pickupNote.trim() : "",
        },
        paymentMethod,
        paymentRef:
          paymentMethod === "online"
            ? `${cardBrand.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`
            : "COD",
      });
      setProcessing(false);
      setStep(1);
      setOtpStage(false);
      setOtp("");
      if (order && onOrderPlaced) onOrderPlaced(order);
    }, 650);
  };

  const maskedLast4 = cardNum.replace(/\D/g, "").slice(-4) || "••••";

  return (
    <div className="modal-backdrop" onClick={() => setCheckoutOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="heading-with-icon">
            <Icons.Cart size={20} color="var(--o)" /> Checkout Flow
          </h2>
          <button className="modal-close" onClick={() => setCheckoutOpen(false)} aria-label="Close">
            <Icons.X size={16} />
          </button>
        </div>

        {/* Stepper */}
        <div className="flow-steps">
          <div className={`flow-step ${step === 1 ? "active" : step > 1 ? "done" : ""}`}>
            1. Order Type
          </div>
          <div className={`flow-step ${step === 2 ? "active" : step > 2 ? "done" : ""}`}>
            2. Details
          </div>
          <div className={`flow-step ${step === 3 ? "active" : ""}`}>
            3. Payment
          </div>
        </div>

        {/* STEP 1: Take Away or Delivery */}
        {step === 1 && (
          <div>
            <p style={{ fontSize: 13, color: "var(--m)", marginBottom: 12 }}>
              Choose how you want to receive your fresh food:
            </p>
            <div className="option-grid">
              <button
                type="button"
                className={`option-card ${orderType === "takeaway" ? "selected" : ""}`}
                onClick={() => setOrderType("takeaway")}
              >
                <span className="opt-icon">
                  <Icons.TakeAway size={26} color="var(--o)" />
                </span>
                <b>Take Away</b>
                <small>Pick up hot from kitchen counter. Zero delivery fee.</small>
              </button>
              <button
                type="button"
                className={`option-card ${orderType === "delivery" ? "selected" : ""}`}
                onClick={() => setOrderType("delivery")}
              >
                <span className="opt-icon">
                  <Icons.Delivery size={26} color="var(--o)" />
                </span>
                <b>Home Delivery</b>
                <small>Delivered to your doorstep (+₹30 delivery).</small>
              </button>
            </div>

            <div className="pg-box" style={{ fontSize: 13 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span>Items ({cartItems.reduce((s, i) => s + i.qty, 0)})</span>
                <span>₹{subtotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span>Delivery Fee</span>
                <span>{deliveryFee ? `₹${deliveryFee}` : "Free"}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "var(--o)",
                  borderTop: "1px solid var(--line)",
                  paddingTop: 8,
                }}
              >
                <span>Payable Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => setCheckoutOpen(false)}>
                Cancel
              </button>
              <button type="button" className="btn-primary btn-with-icon" onClick={handleNext}>
                Continue to Details <Icons.Arrow size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Customer Name, Phone, Address */}
        {step === 2 && (
          <div>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                className="form-input"
                placeholder="e.g., Arjun Kumar"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <div className="form-error">{errors.name}</div>}
            </div>

            <div className="form-group">
              <label>Phone Number * (Used for OTP & COD call verify)</label>
              <input
                className="form-input"
                type="tel"
                placeholder="e.g., 9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              {errors.phone && <div className="form-error">{errors.phone}</div>}
            </div>

            {orderType === "delivery" ? (
              <div className="form-group">
                <label>Delivery Address *</label>
                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Door No, Street, Landmark, Area..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                {errors.address && <div className="form-error">{errors.address}</div>}
              </div>
            ) : (
              <div className="form-group">
                <label>Pickup Time / Note (Optional)</label>
                <input
                  className="form-input"
                  placeholder="e.g., In 15 mins"
                  value={pickupNote}
                  onChange={(e) => setPickupNote(e.target.value)}
                />
              </div>
            )}

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => setStep(1)}>
                ← Back
              </button>
              <button type="button" className="btn-primary btn-with-icon" onClick={handleNext}>
                Proceed to Payment <Icons.Arrow size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Card Payment (with OTP) or Cash on Delivery */}
        {step === 3 && (
          <div>
            <div className="option-grid">
              <button
                type="button"
                className={`option-card ${paymentMethod === "online" ? "selected" : ""}`}
                onClick={() => {
                  setPaymentMethod("online");
                  setErrors({});
                }}
              >
                <span className="opt-icon">
                  <Icons.Online size={26} color="var(--o)" />
                </span>
                <b>Card Payment</b>
                <small>Visa, Mastercard or RuPay with OTP verification.</small>
              </button>
              <button
                type="button"
                className={`option-card ${paymentMethod === "cod" ? "selected" : ""}`}
                onClick={() => {
                  setPaymentMethod("cod");
                  setOtpStage(false);
                  setErrors({});
                }}
              >
                <span className="opt-icon">
                  <Icons.Cash size={26} color="var(--o)" />
                </span>
                <b>Cash on Delivery</b>
                <small>Pay on {orderType === "delivery" ? "delivery" : "pickup"} after call verify.</small>
              </button>
            </div>

            {paymentMethod === "online" ? (
              !otpStage ? (
                <div className="pg-box">
                  <div className="inline-meta" style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
                    <Icons.CheckCircle size={15} color="#4ade80" />
                    <span>Card Gateway — Payable ₹{grandTotal}</span>
                  </div>

                  {/* Card Brand Selector */}
                  <div className="form-group">
                    <label>Select Card Type</label>
                    <div className="pg-methods">
                      {CARD_BRANDS.map((brand) => (
                        <button
                          key={brand.id}
                          type="button"
                          className={`pg-chip ${cardBrand === brand.id ? "active" : ""}`}
                          onClick={() => setCardBrand(brand.id)}
                        >
                          {brand.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Card Number *</label>
                    <input
                      className="form-input"
                      inputMode="numeric"
                      placeholder="4532 1234 5678 9012"
                      value={cardNum}
                      onChange={(e) => setCardNum(formatCardNumber(e.target.value))}
                    />
                  </div>

                  <div className="card-row-2">
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>Expiry Date *</label>
                      <input
                        className="form-input"
                        inputMode="numeric"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label>CVV / CVC *</label>
                      <input
                        className="form-input"
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="•••"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginTop: 10, marginBottom: 0 }}>
                    <label>Name on Card</label>
                    <input
                      className="form-input"
                      placeholder="e.g., ARJUN KUMAR"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                    />
                  </div>

                  {errors.payment && <div className="form-error">{errors.payment}</div>}
                </div>
              ) : (
                <div className="pg-box otp-box">
                  <div className="inline-meta" style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                    <Icons.CheckCircle size={15} color="#4ade80" />
                    <span>OTP Verification ({cardBrand.toUpperCase()} •••• {maskedLast4})</span>
                  </div>
                  <p style={{ fontSize: 12, color: "var(--m)", marginBottom: 10, lineHeight: 1.5 }}>
                    Enter the 6-digit OTP sent to <strong>{phone}</strong> to authorize{" "}
                    <strong>₹{grandTotal}</strong>.
                  </p>
                  <div className="form-group" style={{ marginBottom: 6 }}>
                    <label>Enter OTP * (Demo: 123456)</label>
                    <input
                      className="form-input otp-input"
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="• • • • • •"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    />
                    {errors.otp && <div className="form-error">{errors.otp}</div>}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginTop: 8 }}>
                    <button
                      type="button"
                      style={{ color: "var(--m)", textDecoration: "underline" }}
                      onClick={() => {
                        setOtpStage(false);
                        setErrors({});
                      }}
                    >
                      Change Card Details
                    </button>
                    <button
                      type="button"
                      style={{ color: "var(--o)", fontWeight: 600 }}
                      onClick={() => showToast(`OTP re-sent to ${phone}`)}
                    >
                      Resend OTP
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="cod-notice">
                <span className="inline-meta" style={{ marginBottom: 4, fontWeight: 700 }}>
                  <Icons.Phone size={15} color="#fde68a" /> Call Verification Required:
                </span>
                <div>
                  For Cash on Delivery, our kitchen team will call{" "}
                  <strong>{phone}</strong> to verify your order before accepting and starting preparation.
                </div>
              </div>
            )}

            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  if (paymentMethod === "online" && otpStage) {
                    setOtpStage(false);
                    setErrors({});
                  } else {
                    setStep(2);
                  }
                }}
              >
                ← Back
              </button>
              <button
                type="button"
                className="btn-primary btn-with-icon"
                disabled={processing}
                onClick={handleConfirmOrder}
              >
                {processing ? (
                  "Processing..."
                ) : paymentMethod === "online" ? (
                  otpStage ? (
                    <>
                      Verify OTP & Pay ₹{grandTotal} <Icons.Arrow size={16} />
                    </>
                  ) : (
                    <>
                      Send OTP & Continue <Icons.Arrow size={16} />
                    </>
                  )
                ) : (
                  <>
                    Place Cash Order (₹{grandTotal}) <Icons.Arrow size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
