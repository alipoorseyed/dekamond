"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import Input from "../../../components/Input/Input";
import Button from "../../../components/Button/Button";
import { phoneSchema } from "../../../lib/validation";
import type { ApiResponse } from "../../../types/user";
import styles from "./auth.module.scss";

export default function AuthForm() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = phoneSchema.safeParse(phone);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "فرم نامعتبر است.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us", { cache: "no-store" });
      if (!res.ok) throw new Error("خطا در دریافت کاربر");

      const data = (await res.json()) as ApiResponse;
      console.log(data);
      
      const user = data.results?.[0];
      if (!user?.login?.uuid) throw new Error("توکن کاربر یافت نشد");

      Cookies.set("token", user.login.uuid, {
        expires: 1,
        sameSite: "Lax",
        path: "/",
      });

      toast.success("ورود موفقیت‌آمیز بود!");
      router.replace("/dashboard");
    } catch (err: any) {
      toast.error(err?.message ?? "خطایی رخ داد. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <Input
        label="شماره موبایل"
        placeholder="مثلاً 09123456789"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        inputMode="numeric"
        maxLength={11}
        hint="شماره باید با 09 شروع شود و دقیقاً 11 رقم باشد."
      />
      <Button type="submit" loading={loading}>ورود</Button>
    </form>
  );
}
