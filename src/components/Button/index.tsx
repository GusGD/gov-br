import * as React from "react";
import styles from "./styles.module.css";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "outline" | "secondary" | "destructive" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variantClass = styles[`variant${variant.charAt(0).toUpperCase() + variant.slice(1)}`];
    const sizeClass = styles[`size${size.charAt(0).toUpperCase() + size.slice(1)}`];
    
    return (
      <button
        className={`${styles.button} ${variantClass} ${sizeClass} ${className || ""}`}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
