"use client";
import { useState } from "react";
import { ArrowLeft, LogOut, ReceiptText, UserPen } from "lucide-react";
import { supabase } from "./supabase";

const money = (n) => "Rs. " + n.toLocaleString("en-US");

export function makeAvatarDataUrl(name) {
  const initial = (name || "U").trim().charAt(0).toUpperCase() || "U";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" rx="64" fill="#171715"/><text x="64" y="78" text-anchor="middle" fill="#f3f2ef" font-family="Poppins, Assistant, Arial, sans-serif" font-size="54" font-weight="700">${initial}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.65z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.88-3c-1.07.72-2.44 1.15-4.05 1.15-3.12 0-5.76-2.11-6.7-4.94H1.3v3.09A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.61H1.3a12 12 0 0 0 0 10.78l4-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.3 6.61l4 3.09c.94-2.83 3.58-4.95 6.7-4.95z" />
    </svg>
  );
}

function resizeImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const size = 128;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

export function InvoiceView({ order, user, onBack }) {
  const subtotal = order.lines.reduce((sum, l) => sum + l.price * l.q, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;
  return (
    <div className="authBox invoiceBox">
      <button type="button" className="authBackLink invoiceBack" onClick={onBack}>
        ← Back to Order History
      </button>
      <div className="invoiceCard">
        <div className="invoiceBrand">
          <div>
            <h3>Nova Textile</h3>
            <p>Unstitched Menswear · Pakistan</p>
            <p>WhatsApp / Phone: +92 310 8289013</p>
          </div>
          <span className="invoiceStatus">Delivered ✓</span>
        </div>

        <div className="invoiceMeta">
          <div>
            <span>Invoice / Order</span>
            <b>{order.id}</b>
          </div>
          <div>
            <span>Date</span>
            <b>{order.date}</b>
          </div>
          <div>
            <span>Customer</span>
            <b>{order.customer || user?.name || "Nova Customer"}</b>
          </div>
          <div>
            <span>Payment</span>
            <b>{order.payment || "Cash on Delivery"}</b>
          </div>
        </div>

        <div className="invoiceTable">
          <div className="invoiceHead">
            <span>Item</span>
            <span>Qty</span>
            <span>Amount</span>
          </div>
          {order.lines.map((l, idx) => (
            <div className="invoiceRow" key={idx}>
              <div>
                <b>{l.name}</b>
                <small>{l.variant}</small>
              </div>
              <span>{l.q}</span>
              <b>{money(l.price * l.q)}</b>
            </div>
          ))}
        </div>

        <div className="invoiceTotals">
          <div>
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <div>
            <span>Delivery</span>
            <span>{shipping ? money(shipping) : "Free"}</span>
          </div>
          <div className="invoiceGrand">
            <b>Total Paid</b>
            <b>{money(total)}</b>
          </div>
        </div>
      </div>

      <button type="button" className="cart authSubmit" onClick={() => window.print()}>
        Print / Save Invoice (PDF)
      </button>
    </div>
  );
}

export default function AuthModal({
  user,
  onLogin,
  onLogout,
  onClose,
  historyOrders = [],
  initialView = "main",
}) {
  const [view, setView] = useState(initialView); // "main" | "edit" | "history" | "invoice"
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [tab, setTab] = useState("login"); // "login" | "signup" | "magic"
  const [name, setName] = useState("");
  const [editName, setEditName] = useState(user?.name || "");
  const [editPhoto, setEditPhoto] = useState(user?.photo || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photo, setPhoto] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function resetForm(nextTab) {
    setTab(nextTab);
    setError("");
    setNotice("");
  }

  async function handlePhotoUpload(e, forEdit = false) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      if (forEdit) setEditPhoto(dataUrl);
      else setPhoto(dataUrl);
      setError("");
    } catch {
      setError("Could not process that image. Please try another photo.");
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    if (!supabase || !user) return;
    const cleanName = editName.trim();
    if (cleanName.length < 2) return setError("Please enter your full name.");
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const nextPhoto = editPhoto || user.photo || makeAvatarDataUrl(cleanName);
      const { data, error: upErr } = await supabase.auth.updateUser({
        data: { full_name: cleanName, avatar_url: nextPhoto },
      });
      if (upErr) throw upErr;
      onLogin(
        {
          id: data?.user?.id || user.id,
          name: cleanName,
          email: data?.user?.email || user.email,
          photo: nextPhoto,
          provider: user.provider || "email",
        },
        false
      );
      setNotice("Profile updated successfully!");
      setTimeout(() => {
        setNotice("");
        setView("main");
      }, 700);
    } catch (err) {
      setError(err?.message || "Failed to update profile.");
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleLogin() {
    if (!supabase) return setError("Auth service is not configured.");
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
          queryParams: { prompt: "select_account" },
        },
      });
      if (oauthErr) throw oauthErr;
    } catch (err) {
      setError(
        err?.message?.includes("not enabled")
          ? "Google login is almost ready — please enable Google Provider in Supabase Auth settings first."
          : err?.message || "Could not start Google sign-in."
      );
      setBusy(false);
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    if (!supabase) return setError("Auth service is not configured.");
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const cleanEmail = email.trim().toLowerCase();
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (signInErr) throw signInErr;
      const u = data.user;
      const displayName =
        u.user_metadata?.full_name ||
        cleanEmail.split("@")[0].replace(/[._-]+/g, " ");
      onLogin({
        id: u.id,
        name: displayName,
        email: u.email,
        photo: u.user_metadata?.avatar_url || makeAvatarDataUrl(displayName),
        provider: u.app_metadata?.provider || "email",
      });
    } catch (err) {
      setError(err?.message || "Invalid email or password.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSignupSubmit(e) {
    e.preventDefault();
    if (!supabase) return setError("Auth service is not configured.");
    setError("");
    setNotice("");
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length < 2) return setError("Please enter your full name.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    setBusy(true);
    try {
      const { data, error: signUpErr } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: {
            full_name: cleanName,
            avatar_url: photo || "",
          },
        },
      });
      if (signUpErr) throw signUpErr;
      if (data.session && data.user) {
        onLogin({
          id: data.user.id,
          name: cleanName,
          email: data.user.email,
          photo: photo || makeAvatarDataUrl(cleanName),
          provider: "email",
        });
      } else {
        setNotice(
          "Account created! Check your email inbox (" +
            cleanEmail +
            ") and click the confirmation link to log in."
        );
      }
    } catch (err) {
      setError(err?.message || "Could not create account.");
    } finally {
      setBusy(false);
    }
  }

  async function handleMagicLinkSubmit(e) {
    e.preventDefault();
    if (!supabase) return setError("Auth service is not configured.");
    setError("");
    setNotice("");
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return setError("Please enter your email address.");
    setBusy(true);
    try {
      const { error: otpErr } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          emailRedirectTo: window.location.origin,
          data: name.trim() ? { full_name: name.trim() } : undefined,
        },
      });
      if (otpErr) throw otpErr;
      setNotice("Login link sent to " + cleanEmail + "! Check your inbox to sign in.");
    } catch (err) {
      setError(err?.message || "Could not send login link.");
    } finally {
      setBusy(false);
    }
  }

  if (view === "invoice" && selectedOrder) {
    return (
      <InvoiceView
        order={selectedOrder}
        user={user}
        onBack={() => setView("history")}
      />
    );
  }

  if (view === "history") {
    return (
      <div className="authBox">
        <button
          type="button"
          className="authBackLink invoiceBack"
          onClick={() => setView("main")}
        >
          ← Back to {user ? "Profile" : "Account"}
        </button>
        <h2>Order History</h2>
        <p className="authSub">
          Completed &amp; received orders with downloadable invoices.
        </p>
        {historyOrders.length === 0 ? (
          <p className="historyEmpty">
            No completed orders yet. Once an order is delivered, it will be saved here with its invoice.
          </p>
        ) : (
          <div className="historyList">
            {historyOrders.map((ord) => {
              const subtotal = ord.lines.reduce((s, l) => s + l.price * l.q, 0);
              const total = subtotal + (subtotal > 5000 ? 0 : 250);
              return (
                <div className="historyCard" key={ord.id}>
                  <div className="historyTop">
                    <div>
                      <b>{ord.id}</b>
                      <small>{ord.date} · {ord.payment || "Cash on Delivery"}</small>
                    </div>
                    <span className="invoiceStatus">Delivered ✓</span>
                  </div>
                  <div className="historyMid">
                    <span>
                      {ord.lines.map((l) => `${l.name} × ${l.q}`).join(", ")}
                    </span>
                    <b>{money(total)}</b>
                  </div>
                  <button
                    type="button"
                    className="viewInvoiceBtn"
                    onClick={() => {
                      setSelectedOrder(ord);
                      setView("invoice");
                    }}
                  >
                    View Invoice
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (view === "edit" && user) {
    return (
      <div className="authBox">
        <button
          type="button"
          className="authBackIconBtn"
          aria-label="Back"
          onClick={() => {
            setError("");
            setNotice("");
            if (initialView === "edit" && onClose) onClose();
            else setView("main");
          }}
        >
          <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
        </button>
        <h2>Edit Profile</h2>
        <div className="editAvatarRow">
          <img
            className="avatarImg avatarLg"
            src={editPhoto || user.photo || makeAvatarDataUrl(editName || user.name)}
            alt={editName || user.name}
          />
          <label className="uploadPillBtn">
            Change Photo
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => handlePhotoUpload(e, true)}
            />
          </label>
        </div>
        <form className="authForm" onSubmit={handleSaveProfile}>
          <label>
            Full Name
            <input
              type="text"
              required
              minLength={2}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Your full name"
            />
          </label>
          <label>
            Email
            <input type="email" value={user.email} readOnly className="readOnlyInput" />
          </label>
          {notice && <p className="authOk">{notice}</p>}
          {error && <p className="authErr" role="alert">{error}</p>}
          <button type="submit" className="cart authSubmit" disabled={busy}>
            {busy ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    );
  }

  if (user) {
    return (
      <div className="authBox profileBox">
        <h2 className="profileTitle">My Profile</h2>
        <div className="profileHead">
          <img
            className="avatarImg avatarLg"
            src={user.photo || makeAvatarDataUrl(user.name)}
            alt={user.name}
          />
          <div className="profileInfo">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        </div>

        <div className="profileMenu">
          <button
            type="button"
            onClick={() => {
              setEditName(user.name || "");
              setEditPhoto(user.photo || "");
              setError("");
              setNotice("");
              setView("edit");
            }}
          >
            <span className="profileMenuBtnLeft">
              <UserPen size={16} strokeWidth={2} aria-hidden="true" />
              <span>Edit Profile</span>
            </span>
          </button>
          <button type="button" onClick={() => setView("history")}>
            <span className="profileMenuBtnLeft">
              <ReceiptText size={16} strokeWidth={2} aria-hidden="true" />
              <span>Order History</span>
            </span>
            <span className="profileCountBadge">{historyOrders.length}</span>
          </button>
        </div>

        {confirmLogout ? (
          <div className="logoutConfirmBox" role="alertdialog" aria-label="Confirm logout">
            <p>Are you sure you want to logout?</p>
            <div className="logoutConfirmBtns">
              <button
                type="button"
                className="cancelLogoutBtn"
                disabled={busy}
                onClick={() => setConfirmLogout(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="sureLogoutBtn"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  await onLogout();
                  setConfirmLogout(false);
                  setBusy(false);
                }}
              >
                {busy ? "Logging out..." : "Yes, Logout"}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="logoutBtn"
            onClick={() => setConfirmLogout(true)}
          >
            <LogOut size={16} strokeWidth={2} aria-hidden="true" />
            <span>Logout</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="authBox">
      <h2>
        {tab === "magic"
          ? "Email Login Link"
          : tab === "login"
            ? "Welcome Back"
            : "Create Account"}
      </h2>
      <p className="authSub">
        {tab === "magic"
          ? "Get a 1-click sign-in link sent to your email"
          : tab === "login"
            ? "Sign in with Gmail or email to access profile & order history"
            : "Create your Nova Textile account"}
      </p>

      <div className="authTabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "login"}
          className={tab === "login" ? "active" : ""}
          onClick={() => resetForm("login")}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "signup"}
          className={tab === "signup" ? "active" : ""}
          onClick={() => resetForm("signup")}
        >
          Sign Up
        </button>
      </div>

      {tab === "magic" ? (
        <form className="authForm" onSubmit={handleMagicLinkSubmit}>
          <label>
            Email address
            <input
              type="email"
              required
              autoFocus
              placeholder="yourname@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {notice && <p className="authOk">{notice}</p>}
          {error && <p className="authErr" role="alert">{error}</p>}
          <button type="submit" className="cart authSubmit" disabled={busy}>
            {busy ? "Sending link..." : "Send Email Login Link"}
          </button>
          <button
            type="button"
            className="authBackLink"
            onClick={() => resetForm("login")}
          >
            ← Back to Login
          </button>
        </form>
      ) : (
        <>
          <button
            type="button"
            className="googleBtn"
            disabled={busy}
            onClick={handleGoogleLogin}
          >
            <GoogleIcon />
            <span>Continue with Google (Gmail)</span>
          </button>

          <div className="authDivider">
            <span>or</span>
          </div>

          <form
            className="authForm"
            autoComplete="off"
            onSubmit={tab === "login" ? handleLoginSubmit : handleSignupSubmit}
          >
            {tab === "signup" && (
              <label>
                Full name
                <input
                  type="text"
                  name="customer_full_name"
                  autoComplete="off"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
            )}
            <label>
              Email
              <input
                type="email"
                name="customer_email_field"
                autoComplete="off"
                readOnly
                onFocus={(e) => e.currentTarget.removeAttribute("readonly")}
                required
                placeholder="you@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="customer_pass_field"
                autoComplete="new-password"
                readOnly
                onFocus={(e) => e.currentTarget.removeAttribute("readonly")}
                required
                minLength={6}
                placeholder={
                  tab === "signup"
                    ? "At least 6 characters"
                    : "Enter your password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            {notice && <p className="authOk">{notice}</p>}
            {error && <p className="authErr" role="alert">{error}</p>}
            <button type="submit" className="cart authSubmit" disabled={busy}>
              {busy
                ? tab === "login"
                  ? "Signing in..."
                  : "Creating account..."
                : tab === "login"
                  ? "Login"
                  : "Sign Up"}
            </button>
          </form>

          <button
            type="button"
            className="authBackLink"
            onClick={() => resetForm("magic")}
          >
            Sign in with Email Link instead →
          </button>
        </>
      )}
    </div>
  );
}
