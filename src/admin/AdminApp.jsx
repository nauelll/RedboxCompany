import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";

const emptyForm = { name: "", slug: "", price: "", description: "", status: "draft", sku: "" };

export default function AdminApp() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [products, setProducts] = useState([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => listener.subscription.unsubscribe();
  }, []);

  async function loadProducts() {
    if (!supabase) return;
    const { data, error } = await supabase.from("products").select("id,name,slug,price,status,sku,created_at").order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setProducts(data || []);
  }

  useEffect(() => { if (session) loadProducts(); }, [session]);

  async function login(event) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(error ? error.message : "Login berhasil.");
    setBusy(false);
  }

  async function saveProduct(event) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    const payload = { name: form.name.trim(), slug: form.slug.trim().toLowerCase(), price: Number(form.price), description: form.description.trim(), status: form.status, sku: form.sku.trim() || null };
    const { error } = await supabase.from("products").insert(payload);
    if (error) setMessage(error.message);
    else { setMessage("Produk berhasil disimpan."); setForm(emptyForm); await loadProducts(); }
    setBusy(false);
  }

  async function signOut() { await supabase?.auth.signOut(); setProducts([]); }

  const pageStyle = { minHeight: "100vh", background: "#f4f4f2", color: "#171717", fontFamily: "Arial,sans-serif", padding: "24px", boxSizing: "border-box" };
  const panel = { background: "#fff", border: "1px solid #e5e5e5", borderRadius: 14, padding: 20, marginBottom: 18 };
  const field = { width: "100%", boxSizing: "border-box", padding: "12px 13px", border: "1px solid #d5d5d5", borderRadius: 8, font: "inherit", marginTop: 6 };
  const button = { background: "#e5232d", color: "#fff", border: 0, borderRadius: 8, padding: "12px 17px", fontWeight: 700, cursor: "pointer" };

  if (!supabase) return <main style={pageStyle}><section style={{ ...panel, maxWidth: 480, margin: "10vh auto" }}><h1>REDBOX ADMIN</h1><p>Koneksi Supabase belum tersedia. Periksa Build Variables di Cloudflare.</p></section></main>;

  if (!session) return <main style={pageStyle}><form onSubmit={login} style={{ ...panel, maxWidth: 420, margin: "10vh auto" }}><p style={{ color: "#e5232d", fontWeight: 700, letterSpacing: 2 }}>REDBOX OFFICIAL</p><h1 style={{ marginTop: 0 }}>Admin Login</h1><label>Email<input style={field} type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username" /></label><label style={{ display: "block", marginTop: 14 }}>Password<input style={field} type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" /></label><button style={{ ...button, width: "100%", marginTop: 18 }} disabled={busy}>{busy ? "Memproses..." : "Masuk"}</button>{message && <p role="status">{message}</p>}</form></main>;

  return <main style={pageStyle}><header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, maxWidth: 1100, margin: "0 auto 24px" }}><div><p style={{ color: "#e5232d", fontWeight: 700, letterSpacing: 2, marginBottom: 5 }}>REDBOX OFFICIAL</p><h1 style={{ margin: 0 }}>Dashboard Admin</h1></div><button style={button} onClick={signOut}>Keluar</button></header><div style={{ maxWidth: 1100, margin: "auto" }}><section style={panel}><h2>Tambah Produk</h2><form onSubmit={saveProduct} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 14 }}><label>Nama produk<input style={field} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></label><label>Slug URL<input style={field} value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder="kaos-redbox-hitam" required /></label><label>Harga (Rp)<input style={field} type="number" min="0" step="1" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></label><label>SKU (opsional)<input style={field} value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} /></label><label>Status<select style={field} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option value="draft">Draft</option><option value="active">Aktif</option></select></label><label style={{ gridColumn: "1 / -1" }}>Deskripsi<textarea style={{ ...field, minHeight: 90 }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label><div><button style={button} disabled={busy}>{busy ? "Menyimpan..." : "Simpan Produk"}</button></div></form>{message && <p role="status">{message}</p>}</section><section style={panel}><h2>Daftar Produk ({products.length})</h2>{products.length ? <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}><thead><tr>{["Nama","SKU","Harga","Status"].map(x => <th key={x} style={{ padding: 10, borderBottom: "1px solid #ddd" }}>{x}</th>)}</tr></thead><tbody>{products.map(p => <tr key={p.id}>{[p.name,p.sku || "—",new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(p.price),p.status].map((x,i)=><td key={i} style={{ padding: 10, borderBottom: "1px solid #eee" }}>{x}</td>)}</tr>)}</tbody></table></div> : <p>Belum ada produk. Tambahkan produk pertama melalui formulir di atas.</p>}</section></div></main>;
}
