import { useState } from "react";
import { Button, Input, Slider, Modal, Pagination, ThemeToggle } from "./components";

const ITEMS = Array.from({ length: 47 }, (_, i) => `Элемент №${i + 1}`);
const PER_PAGE = 5;

export default function App() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(40);
  const [price, setPrice] = useState(2500);
  const [email, setEmail] = useState("");
  const [page, setPage] = useState(1);

  const emailError = email && !/^\S+@\S+\.\S+$/.test(email) ? "Некорректный email" : "";
  const totalPages = Math.ceil(ITEMS.length / PER_PAGE);
  const visible = ITEMS.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const fakeRequest = () => { setLoading(true); setTimeout(() => setLoading(false), 1500); };

  return (
    <div className="page">
      <header className="page__header">
        <h1>React UI Kit</h1>
        <ThemeToggle />
      </header>

      <section className="card">
        <h2>Кнопки</h2>
        <div className="row">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
          <Button loading={loading} onClick={fakeRequest}>{loading ? "Загрузка" : "С загрузкой"}</Button>
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section className="card">
        <h2>Поля ввода</h2>
        <div className="stack">
          <Input label="Email" type="email" placeholder="you@example.com"
            value={email} onChange={(e) => setEmail(e.target.value)}
            error={emailError} hint="Мы не публикуем адрес" />
          <Input label="Пароль" type="password" placeholder="Минимум 8 символов" />
          <Input label="Отключено" disabled value="Нельзя изменить" readOnly />
        </div>
      </section>

      <section className="card">
        <h2>Ползунки</h2>
        <div className="stack">
          <Slider label="Громкость" value={volume} onChange={setVolume} unit="%" />
          <Slider label="Цена" value={price} onChange={setPrice} min={0} max={10000} step={100} unit=" ₽" />
          <Slider label="Отключён" value={30} onChange={() => {}} disabled />
        </div>
      </section>

      <section className="card">
        <h2>Модальное окно</h2>
        <Button onClick={() => setOpen(true)}>Открыть окно</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Подтверждение"
          footer={<>
            <Button variant="secondary" onClick={() => setOpen(false)}>Отмена</Button>
            <Button onClick={() => setOpen(false)}>Подтвердить</Button>
          </>}>
          <p>Закрыть можно крестиком, клавишей Esc или кликом по затемнению.</p>
          <Input label="Комментарий" placeholder="Необязательно" />
        </Modal>
      </section>

      <section className="card">
        <h2>Пагинация</h2>
        <ul className="list">{visible.map((v) => <li key={v}>{v}</li>)}</ul>
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </section>
    </div>
  );
}
