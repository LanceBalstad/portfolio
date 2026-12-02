import type { ReactNode } from "react";
import "./card.css";

type CardProps = {
  title: string;
  color: string;
  className?: string;
  linkLabel?: string;
  onClick?: () => void;
  children?: ReactNode;
};

const Card = ({
  title,
  color,
  className,
  linkLabel,
  onClick,
  children,
}: CardProps) => {
  const classes = className ? `card ${className}` : "card";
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
      onClick={onClick}
    >
      {content}
    </button>
  );
};

export default Card;
