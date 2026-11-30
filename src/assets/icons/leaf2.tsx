type Leaf2Props = {
  fill: string;
};

const Leaf2 = ({ fill }: Leaf2Props) => {
  return (
    <svg
      width="18"
      height="8"
      viewBox="0 0 18 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0.199219 2.26514C0.199219 1.43671 3.22866 0.265137 8.19922 0.265137C13.1992 -0.234863 17.6992 2.26514 17.6992 3.76514C17.6992 4.59356 15.1698 7.26514 10.1992 7.26514C5.22866 7.26514 0.199219 3.76514 0.199219 2.26514Z"
        fill={fill}
        strokeWidth="0.5"
        stroke="black"
        shapeRendering="geometricPrecision"
      />
    </svg>
  );
};

export default Leaf2;
