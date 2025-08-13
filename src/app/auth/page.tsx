import styles from "./auth.module.scss";
import AuthForm from "./AuthForm";

export const dynamic = "force-dynamic";

export default function AuthPage() {
  return (
    <main className="container">
      <div className="card">
        <h1 className="h1">ورود</h1>
        <p className="text-muted">شماره موبایل خود را وارد کنید و وارد داشبورد شوید.</p>
        <div className={styles.formWrap}>
          <AuthForm />
        </div>
      </div>
    </main>
  );
}
