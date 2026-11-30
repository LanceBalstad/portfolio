type Leaf4Props = {
  fill: string;
};

const Leaf4 = ({ fill }: Leaf4Props) => {
  return (
    <svg
      width="15"
      height="7"
      viewBox="0 0 15 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.46664 6.25C3.72029 6.25 -1.25482 3.25 0.683279 3.25C2.62138 3.25 3.72029 0.25 7.46664 0.25C11.213 0.25 14.25 1.59315 14.25 3.25C14.25 4.90685 11.213 6.25 7.46664 6.25Z"
        fill={fill}
        strokeWidth="0.5"
        stroke="black"
        shapeRendering="geometricPrecision"
      />
      <path
        d="M14.293 3.17969C12.9998 3.42997 12.146 3.57976 11.7469 3.61136C11.5354 3.62211 11.306 3.62211 11.1565 3.61168C11.0071 3.60125 10.9445 3.58039 10.88 3.5589"
        strokeWidth="0.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="black"
      />
    </svg>
  );
};

export default Leaf4;
