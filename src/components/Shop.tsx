import { useMemo, useState } from "react";
import { items } from "../data/content";

export function Shop() {
  const [cart, setCart] = useState<string[]>([]);
  const total = useMemo(() => cart.length * 390, [cart]);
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
      <p>Корзина: {cart.length} · {total} ₽</p>
    </section>
  );
}
