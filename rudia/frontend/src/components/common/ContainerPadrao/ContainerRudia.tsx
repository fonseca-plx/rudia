import React from "react";

type ContainerRudiaProps = {
  children: React.ReactNode;
  className?: string;
};

export function ContainerRudia({ children, className }: ContainerRudiaProps) {
  return (
    <div className={`mx-auto w-full px-12 ${className ?? ""}`.trim()}>
      {children}
    </div>
  );
}
