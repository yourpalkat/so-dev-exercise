import styles from "./Header.module.css";

export const Header = () => {
  return (
    <header className={`wrapper ${styles.header}`}>
      <a href="/" className={styles.logo}>neon</a>
      <label htmlFor="email" className="sr-only">Email me when Neon launches</label>
      <input type="email" id="email" name="email" placeholder="Email me when Neon launches..." className={styles.emailInput} />
    </header>
  );
};
