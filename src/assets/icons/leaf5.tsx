type Leaf5Props = {
  fill: string;
};

const Leaf5 = ({ fill }: Leaf5Props) => {
  return (
    <svg
      width="15"
      height="14"
      viewBox="0 0 15 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.1696 6.85177C13.5016 6.61462 10.1563 9.25916 7.24098 9.0041C4.32561 8.74904 1.75895 6.61462 1.75895 6.61462C1.75895 6.61462 4.70481 4.41484 7.62017 4.6699C10.5355 4.92497 12.8377 7.08891 13.1696 6.85177Z"
        fill={fill}
        strokeWidth="0.5"
        stroke="black"
        shapeRendering="geometricPrecision"
      />
    </svg>
  );
};

export default Leaf5;
