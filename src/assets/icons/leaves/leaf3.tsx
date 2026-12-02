type Leaf3Props = {
  fill: string;
};

const Leaf3 = ({ fill }: Leaf3Props) => {
  return (
    <svg
      width="17"
      height="5"
      viewBox="0 0 17 5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.03284 4.40655C3.61456 4.40655 0.24931 2.41871 0.24931 1.47282C0.24931 0.526921 3.81713 0.367785 8.2354 0.367785C12.6537 0.367785 16.127 -0.104258 16.127 0.841637C16.127 1.78753 12.4511 4.40655 8.03284 4.40655Z"
        fill={fill}
        strokeWidth="0.5"
        stroke="black"
        shapeRendering="geometricPrecision"
      />
    </svg>
  );
};

export default Leaf3;
