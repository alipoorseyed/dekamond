"use client";

import Link from "next/link";
import { ButtonHTMLAttributes, PropsWithChildren } from "react";
import styles from "./Button.module.scss";

type Props = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    loading?: boolean;
    href?: string;
  }
>;

export default function Button({ children, loading, href, ...props }: Props) {
  if (href) {
    return (
      <Link href={href} className={styles.buttonLink} aria-disabled={props.disabled || loading}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles.button} disabled={props.disabled || loading} {...props}>
      {loading ? "در حال پردازش..." : children}
    </button>
  );
}
