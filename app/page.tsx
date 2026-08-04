import Link from "next/link";
import { products, categories, faqs } from "@/lib/demo-data";
import { ProductCard } from "@/components/product-card";

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);
  const offers = products.filter((p) => p.compareAtPrice).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Autocuidado sin tabúes</span>
            <h1 className="display">Bienestar que se siente <em>propio.</em></h1>
            <p>Una selección cuidada para reconectar contigo, con asesoría cercana y envíos completamente discretos a todo Chile.</p>
            <div className="hero-actions"><Link className="btn btn-primary" href="/productos">Ver productos</Link><a className="btn btn-secondary" href="#categorias">Explorar categorías</a></div>
            <div className="trust-row"><span>✓ Compra segura</span><span>✓ Embalaje neutro</span><span>✓ Asesoría privada</span></div>
          </div>
          <div className="hero-art" aria-label="Composición abstracta de productos de autocuidado">
            <div className="halo"/><div className="bottle one"/><div className="bottle two"/><div className="leaf">✦</div>
            <div className="hero-note"><b>Selección consciente</b><span>Calidad, diseño y privacidad</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="categorias"><div className="container">
        <div className="section-head"><div><span className="eyebrow">Encuentra lo que buscas</span><h2 className="display">Explora a tu manera</h2></div><Link href="/productos">Ver todo →</Link></div>
        <div className="category-grid">{categories.map((c) => <Link key={c.slug} href={`/productos?categoria=${c.slug}`} className="category-card"><span>{c.icon}</span><div><b>{c.name}</b><small>{c.description}</small></div><i>→</i></Link>)}</div>
      </div></section>

      <ProductSection title="Favoritos de la comunidad" eyebrow="Elegidos para ti" products={featured} />
      <section className="privacy-band"><div className="container privacy-grid"><span className="privacy-icon">◌</span><div><span className="eyebrow">Tu privacidad importa</span><h2 className="display">Lo que compras es solo asunto tuyo.</h2><p>Cada pedido viaja en un embalaje neutro, sin logos ni referencias al contenido. El remitente también es discreto.</p></div><Link className="btn btn-secondary" href="/envios">Cómo enviamos</Link></div></section>
      <ProductSection title="Recién llegados" eyebrow="Novedades" products={newProducts} subtle />
      <ProductSection title="Pequeños placeres, mejores precios" eyebrow="Ofertas especiales" products={offers} />

      <section className="section benefits"><div className="container"><div className="section-head"><div><span className="eyebrow">Compra con tranquilidad</span><h2 className="display">Cuidamos cada detalle</h2></div></div><div className="benefit-grid">
        {[["◇","Despacho discreto","Caja neutra y remitente reservado."],["♧","Selección cuidada","Productos elegidos por calidad y diseño."],["♡","Atención cercana","Te orientamos con respeto y privacidad."],["⌁","Pago protegido","Flujo preparado para Webpay Plus."]].map(x=><article key={x[1]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}
      </div></div></section>

      <section className="section faq"><div className="container faq-grid"><div><span className="eyebrow">Estamos para ayudarte</span><h2 className="display">Preguntas frecuentes</h2><p>Respuestas claras, sin juicios y con total confidencialidad.</p><Link className="btn btn-ghost" href="/preguntas-frecuentes">Ver todas las preguntas</Link></div><div>{faqs.slice(0,4).map((f,i)=><details key={f.q} open={i===0}><summary>{f.q}<span>+</span></summary><p>{f.a}</p></details>)}</div></div></section>
      <section className="newsletter"><div className="container newsletter-inner"><div><span className="eyebrow">Un espacio solo para ti</span><h2 className="display">Novedades, consejos y sorpresas.</h2><p>Contenido de bienestar y beneficios exclusivos. Sin spam.</p></div><form><label className="sr-only" htmlFor="newsletter">Correo electrónico</label><input id="newsletter" className="field" type="email" placeholder="tu@email.cl" required/><button className="btn btn-primary">Quiero recibir novedades</button></form></div></section>
    </>
  );
}

function ProductSection({title, eyebrow, products: items, subtle=false}:{title:string;eyebrow:string;products:typeof products;subtle?:boolean}) {
  return <section className={`section ${subtle ? "subtle" : ""}`}><div className="container"><div className="section-head"><div><span className="eyebrow">{eyebrow}</span><h2 className="display">{title}</h2></div><Link href="/productos">Ver colección →</Link></div><div className="product-grid">{items.map(p=><ProductCard product={p} key={p.id}/>)}</div></div></section>
}
