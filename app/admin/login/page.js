import { login } from "@/app/admin/actions";
import { SITE } from "@/lib/site";

export default async function LoginPage({ searchParams }) {
  const sp = await searchParams;
  const msg =
    sp?.error === "2"
      ? "Akun ini tidak punya akses admin."
      : sp?.error
        ? "Email atau password salah."
        : "";

  return (
    <div className="ad-login">
      <form action={login} className="ad-card ad-login-card ad-form">
        <div>
          <h1>♥ {SITE.brand}</h1>
          <p className="ad-muted" style={{ margin: 0 }}>Masuk ke dashboard admin</p>
        </div>
        {msg && <div className="ad-alert ad-alert-err" style={{ marginBottom: 0 }}>{msg}</div>}
        <label>
          Email
          <input className="ad-input" type="email" name="email" required autoComplete="email" />
        </label>
        <label>
          Password
          <input className="ad-input" type="password" name="password" required autoComplete="current-password" />
        </label>
        <button className="ad-btn ad-btn-primary" style={{ justifyContent: "center" }}>Masuk</button>
      </form>
    </div>
  );
}
