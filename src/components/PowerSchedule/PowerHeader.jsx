import styles from "./PowerHeader.module.css";

export function PowerHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.header__top}>
        <div className={styles.header__brand}>
          <span className={styles.header__logo}>DTEK</span>
          <span className={styles.header__company}>
            Київські регіональні<br />електромережі
          </span>
        </div>
      </div>
    </header>
  );
}
