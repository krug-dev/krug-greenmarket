import { Routes, Route, Link } from "react-router-dom";
import { items } from "./data/content";
import { Shop } from "./components/Shop";
import { Checkout } from "./components/Checkout";

function Home() {
  return (
    <>
      <header>
        <strong>GreenMarket</strong>
        <nav>
          <Link to="/">Главная</Link> · 
          <Link to="/more">Разделы</Link>
           · <Link to="/shop">Магазин</Link>
        </nav>
      </header>
      <main className="wrap">
        <h1>Свежие продукты с доставкой</h1>
        <p>Продакшен-вёрстка на React и TypeScript: семантика, сетки, адаптив.</p>
        <button className="btn" type="button">Обсудить проект</button>
        <h2 style={{ marginTop: "3rem" }}>Избранное</h2>
        <div className="grid">
          {items.map((title) => (
            <article className="card" key={title}><h3>{title}</h3><p>Кейс из портфолио</p></article>
          ))}
        </div>
      </main>
    </>
  );
}

function More() {
  return <section className="wrap"><h2>Разделы</h2><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></section>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/more" element={<More />} />
        <Route path="/shop" element={<Shop />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
}
