import React from "react";

type HeaderProps = {
  children?: React.ReactNode;
  bottom?: React.ReactNode;
};

export function Header({ children, bottom }: HeaderProps) {
  return (
    <aside
      className="w-72 min-h-screen border-r border-primary bg-background flex flex-col items-center py-8 px-4 box-border"
    >
      <div className="mb-8 font-bold text-xl text-primary tracking-widest">KEYPO</div>
      <div className="mb-8 text-xs text-foreground/60 tracking-wide">Built by Keypo</div>
      <nav className="flex flex-col gap-4 w-full flex-1">
        {children}
      </nav>
      {bottom && <div className="mt-8 w-full flex justify-center">{bottom}</div>}
    </aside>
  );
} 