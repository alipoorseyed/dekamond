import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import styles from "./dashboard.module.scss";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) {
    redirect("/auth");
  }

  return (
    <main className="container">
      <div className="card">
        <h1 className="h1">خوش آمدید به داشبورد</h1>
        <p className="text-muted">
          شما با موفقیت وارد شده‌اید. (توکن در کوکی ذخیره شده است.)
        </p>
        <div className={styles.actions}>
          <a className={styles.link} href="/auth">بازگشت به صفحه ورود</a>
        </div>
      </div>
    </main>
  );
}
