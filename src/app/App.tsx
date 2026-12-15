import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/app/Layout/Layout.tsx';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/conference" replace />} />
          <Route path="conference" element={<div>Задание 1: Конференция</div>} />
          <Route path="gallery" element={<div>Задание 2: Фотогалерея</div>} />
          <Route path="auth" element={<div>Задание 3: Вход / Регистрация</div>} />
          <Route path="twitter" element={<div>Задание 4: Минитвиттер</div>} />
          <Route path="quiz" element={<div>Задание 5: Веб-тест</div>} />
        </Route>

        {/* Задание 7 выносим отдельно, чтобы его шапка и футер не конфликтовали с основным меню */}
        <Route path="/template" element={<div>Задание 7: Вёрстка по шаблону</div>} />
      </Routes>
    </BrowserRouter>
  );
}

