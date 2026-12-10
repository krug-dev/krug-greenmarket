import { FormEvent, useMemo, useState } from "react";

export function Checkout() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [done, setDone] = useState(false);
  const cart: string[] = JSON.parse(sessionStorage.getItem("gm-cart") ?? "[]");
  const total = useMemo(() => cart.length * 390, [cart]);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name || !phone || !address) return;
    setDone(true);
    sessionStorage.removeItem("gm-cart");
  }

  if (done) {
    return (
      <section className="wrap">
        <h2>Заказ оформлен</h2>
        <p>Менеджер свяжется с вами для подтверждения доставки.</p>
      </section>
    );
  }

  return (
    <section className="wrap">
      <h2>Оформление</h2>
      <p>Позиций: {cart.length}, сумма: {total} ₽</p>
      <form onSubmit={submit} style={{ display: "grid", gap: "0.75rem", maxWidth: 420 }}>
        <input placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} required />
        <input placeholder="Телефон" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        <input placeholder="Адрес доставки" value={address} onChange={(e) => setAddress(e.target.value)} required />
        <button className="btn" type="submit">Подтвердить заказ</button>
      </form>
    </section>
  );
}