import React from "react";

type HeaderProps = {
  children?: React.ReactNode;
};

export function Header({ children }: HeaderProps) {
  return (
    <aside
      className="w-56 min-h-screen border-r border-primary bg-background flex flex-col items-center fixed left-0 top-0 py-8 px-4 box-border"
    >
      <div className="mb-8 font-bold text-xl text-primary tracking-widest">KEYPO</div>
      <nav className="flex flex-col gap-4 w-full">
        {children}
      </nav>
    </aside>
  );
} 