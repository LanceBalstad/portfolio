type Leaf6Props = {
  fill: string;
};

const Leaf6 = ({ fill }: Leaf6Props) => {
  return (
    <svg
      width="14"
      height="7"
      viewBox="0 0 14 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.68044 0.200103C10.2599 0.200103 13.1617 3.07564 13.1617 3.07564C13.1617 3.07564 10.2599 5.95117 6.68044 5.95117C3.10096 5.95117 0.199219 4.66375 0.199219 3.07564C0.199219 1.48752 3.10096 0.200103 6.68044 0.200103Z"
        fill={fill}
        strokeWidth="0.5"
        stroke="black"
        shapeRendering="geometricPrecision"
      />
    </svg>
  );
};

export default Leaf6;
