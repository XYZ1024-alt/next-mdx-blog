import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement, ReactNode } from "react";
import { cloneElement, isValidElement } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: false;
  variant?: ButtonVariant;
};

type ButtonAsChildProps = {
  asChild: true;
  children: ReactElement<AnchorHTMLAttributes<HTMLAnchorElement>>;
  variant?: ButtonVariant;
};

function getButtonClassName(variant: ButtonVariant, className?: string) {
  return ["button", `button-${variant}`, className].filter(Boolean).join(" ");
}

export function Button(props: ButtonProps | ButtonAsChildProps) {
  const variant = props.variant ?? "primary";

  if (props.asChild) {
    const child = props.children;

    if (!isValidElement(child)) {
      return null;
    }

    return cloneElement(child, {
      className: getButtonClassName(variant, child.props.className)
    });
  }

  const { asChild, className, ...buttonProps } = props;

  return (
    <button className={getButtonClassName(variant, className)} {...buttonProps}>
      {buttonProps.children as ReactNode}
    </button>
  );
}
