import Link from 'next/link';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <div>
        <Link href="/" className={styles.logo}>My app</Link>
      </div>
      
      <nav className={styles.nav}>
        <Link href="/">Главная</Link>
        <Link href="/profile">Профиль</Link>
        <Link href="/users">Пользователи</Link>
        <Link href="/about">О компании</Link>
      </nav>
    </header>
  );
}