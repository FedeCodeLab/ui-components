import React from "react";
import "./LinkButton.css";

export type LinkButtonVariant = "solid" | "outline" | "ghost";

export interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: LinkButtonVariant;
  children: React.ReactNode;
}

export const LinkButton = ({
  href,
  variant = "solid",
  children,
  className = "",
  ...rest
}: LinkButtonProps) => {
  return (
    <a
      href={href}
      className={`link-button link-button--${variant} ${className}`.trim()}
      {...rest}
    >
      {children}
    </a>
  );
};
