"use client";

import type { ReactNode } from "react";

export function Wordmark({ style = "serif" }: { style?: "serif" | "mono" | "stamp" }) {
  return (
    <div className={`wordmark ${style}`}>
      <span className="lat">Wasl</span>
      <span className="ar">وَصل</span>
    </div>
  );
}

export function Avatar({
  name,
  color = 1,
  size = "md",
}: {
  name: string;
  color?: number;
  size?: "sm" | "md" | "lg";
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  const sz = size === "lg" ? "lg" : size === "sm" ? "sm" : "";
  return <div className={`avatar av-${color} ${sz}`}>{initials}</div>;
}

export function Tag({
  children,
  variant = "",
}: {
  children: ReactNode;
  variant?: string;
}) {
  return <span className={`tag ${variant}`}>{children}</span>;
}

export function Btn({
  children,
  variant = "primary",
  size = "",
  onClick,
  arr = false,
  type = "button",
}: {
  children: ReactNode;
  variant?: "primary" | "ghost" | "accent";
  size?: "" | "sm";
  onClick?: () => void;
  arr?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button type={type} className={`btn ${variant} ${size}`} onClick={onClick}>
      {children}
      {arr && <span className="arr">→</span>}
    </button>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

export function Toast({ msg }: { msg: string }) {
  return msg ? <div className="toast">{msg}</div> : null;
}
