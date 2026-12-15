import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

const NAV_ITEMS = [
    { to: '/conference', label: '1. Конференция' },
    { to: '/gallery', label: '2. Фотогалерея' },
    { to: '/auth', label: '3. Вход / Регистрация' },
    { to: '/twitter', label: '4. Минитвиттер' },
    { to: '/quiz', label: '5. Веб-тест' },
    { to: '/template', label: '7. Шаблон' },
];

export function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <NavLink to="/conference" className={styles.logo}>
                    UniDubna Web
                </NavLink>

                <nav className={styles.nav} aria-label="Навигация по заданиям">
                    <ul className={styles.list}>
                        {NAV_ITEMS.map((item) => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    className={({ isActive }) =>
                                        isActive ? `${styles.link} ${styles.active}` : styles.link
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                        <li>
                            <a
                                href="https://tilda.ws"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.link}
                            >
                                6. Tilda Задание 6
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
