import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/app/Layout/Layout.tsx';
import { ConferencePage } from '@/pages/ConferencePage/ConferencePage.tsx';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/conference" replace />} />
          <Route path="conference" element={<ConferencePage />} />
          <Route path="gallery" element={<div>Задание 2: Фотогалерея</div>} />
          <Route path="auth" element={<div>Задание 3: Вход / Регистрация</div>} />
          <Route path="twitter" element={<div>Задание 4: Минитвиттер</div>} />
          <Route path="quiz" element={<div>Задание 5: Веб-тест</div>} />
        </Route>
        <Route path="/template" element={<div>Задание 7: Вёрстка по шаблону</div>} />
      </Routes>
    </BrowserRouter>
  );
}

