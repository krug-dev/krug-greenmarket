import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { items } from "../data/content";

export function Shop() {
  const [cart, setCart] = useState<string[]>(() => JSON.parse(sessionStorage.getItem("gm-cart") ?? "[]"));
  const total = useMemo(() => cart.length * 390, [cart]);
  useEffect(() => {
    sessionStorage.setItem("gm-cart", JSON.stringify(cart));
  }, [cart]);
  return (
    <section className="wrap">
      <h2>Каталог</h2>
      <div className="grid">
        {items.map((name) => (
          <article key={name} className="card">
            <h3>{name}</h3>
            <p>от 390 ₽</p>
            <button className="btn" type="button" onClick={() => setCart((c) => [...c, name])}>В корзину</button>
          </article>
        ))}
      </div>
      <p>
        Корзина: {cart.length} · {total} ₽ · <Link to="/checkout">Оформить</Link>
      </p>
    </section>
  );
}
