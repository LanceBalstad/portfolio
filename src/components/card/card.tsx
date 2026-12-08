import { useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import "./card.css";

type CardProps = {
  title: string;
  color: string;
  className?: string;
  linkLabel?: string;
  isOpen?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
};

const Card = ({
  title,
  color,
  className,
  linkLabel,
  isOpen = false,
  onClick,
  children,
}: CardProps) => {
  const [clickedWithPointer, setClickedWithPointer] = useState(false);
  const classes = [
    "card",
    className,
    isOpen && "card-open",
    clickedWithPointer && "card-pointer-focus",
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setClickedWithPointer(event.detail > 0);
    onClick?.(event);
  };

  const handleBlur = () => {
    if (!isOpen) setClickedWithPointer(false);
  };
  const content = (
    <span className="card-content">
      <span className="card-title">{title}</span>
      <span className="card-body">{children}</span>
      {linkLabel && <span className="card-link">{linkLabel} →</span>}
    </span>
  );

  if (!onClick) {
    return (
      <div className={classes} style={{ backgroundColor: color }}>
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      style={{ backgroundColor: color }}
      onClick={handleClick}
      onBlur={handleBlur}
    >
      {content}
    </button>
  );
};

export default Card;
