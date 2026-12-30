
const categories = [
  "الإلكترونيات",
  "الملابس والأزياء",
  "المنزل والمطبخ",
  "الموبايلات",
  "الجمال والعناية",
  "الأغذية",
];

export default function HomePage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f7f7f7" }}>
      <header
        style={{
          background: "#111111",
          color: "white",
          padding: "18px 5%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <h1 style={{ margin: 0, color: "#d5ad55", fontSize: 25 }}>
            أسيوط أونلاين
          </h1>
          <small style={{ color: "#cccccc" }}>تسوق أسهل.. اختيارات أكثر</small>
        </div>
        <div style={{ fontSize: 14 }}>حسابي　 |　 سلة التسوق 🛒</div>
      </header>

      <section
        style={{
          background: "linear-gradient(135deg, #171717, #393020)",
          color: "white",
          padding: "55px 6%",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#d5ad55", fontWeight: "bold" }}>
          مرحباً بك في أسيوط أونلاين
        </p>
        <h2 style={{ fontSize: 32, margin: "12px 0" }}>
          كل احتياجاتك.. في مكان واحد
        </h2>
        <p style={{ color: "#dddddd", lineHeight: 1.8 }}>
          اكتشف المنتجات وتسوق بسهولة من أي مكان في مصر
        </p>
        <a
          href="#categories"
          style={{
            display: "inline-block",
            background: "#d5ad55",
            color: "#111111",
            padding: "13px 28px",
            borderRadius: 7,
            textDecoration: "none",
            fontWeight: "bold",
            marginTop: 15,
          }}
        >
          ابدأ التسوق
        </a>
      </section>

      <section id="categories" style={{ padding: "30px 5%" }}>
        <h2 style={{ textAlign: "center", marginBottom: 25 }}>
          تسوق حسب القسم
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 14,
          }}
        >
          {categories.map((category) => (
            <div
              key={category}
              style={{
                background: "white",
                border: "1px solid #e5e5e5",
                borderRadius: 10,
                padding: "25px 10px",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              {category}
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "10px 5% 45px", textAlign: "center" }}>
        <h2>عروض ومنتجات مميزة</h2>
        <p style={{ color: "#777" }}>
          قريباً ستجد هنا أحدث المنتجات والأسعار والعروض.
        </p>
      </section>

      <footer
        style={{
          background: "#111111",
          color: "#cccccc",
          textAlign: "center",
          padding: 22,
          fontSize: 13,
        }}
      >
        © 2026 أسيوط أونلاين - جميع الحقوق محفوظة
      </footer>
    </main>
  );
}
