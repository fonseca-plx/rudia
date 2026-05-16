import React from "react";

type ContainerRudiaProps = {
  children: React.ReactNode;
  className?: string;
};

export function ContainerRudia({ children, className }: ContainerRudiaProps) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 ${
        className ?? ""
      }`.trim()}
    >
      {children}
    </div>
  );
}
