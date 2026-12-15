// src/app/Layout.tsx
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/Header/Header.tsx';
import styles from './Layout.module.css';

export function Layout() {
    return (
        <div className={styles.wrapper}>
            <Header />
            <main className={styles.main}>
                <Outlet />
            </main>
            <footer className={styles.footer}>
                2026
            </footer>
        </div>
    );
}
