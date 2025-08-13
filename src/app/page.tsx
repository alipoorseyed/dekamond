import styles from "./page.module.scss";
import Button from "../../components/Button/Button";

export default function HomePage() {
  return (
    <main className="container">
      <div className="card">
        <h1 className="h1">نمونه احراز هویت (Next.js + TS + SCSS)</h1>
        <p className="text-muted">
          برای شروع، روی دکمه زیر کلیک کنید تا به صفحه ورود بروید.
        </p>
        <div className={styles.actions}>
          <Button href="/auth">رفتن به صفحه ورود</Button>
        </div>
      </div>
    </main>
  );
}
