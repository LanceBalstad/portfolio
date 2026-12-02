type Leaf1Props = {
  fill: string;
};

const Leaf1 = ({ fill }: Leaf1Props) => {
  return (
    <svg
      width="19"
      height="9"
      viewBox="0 0 19 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M17.9621 4.58498C17.9621 7.62254 14.0724 8.69645 9.19099 8.69645C5.12109 8.51392 2.60473 6.43344 0.285156 4.58498C1.94033 2.61242 5.61224 0.569798 9.83874 0.200027C14.7201 0.200028 17.9621 1.54741 17.9621 4.58498Z"
        fill={fill}
        strokeWidth=".5"
        stroke="black"
        shapeRendering="geometricPrecision"
      />
      <path
        d="M17.9281 4.29595C17.2245 4.54963 16.521 4.8033 15.5982 4.93497C14.6755 5.06664 13.555 5.06861 12.8969 5.06069C12.2388 5.05277 12.0772 5.03489 11.8464 5.02209"
        strokeWidth="0.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="black"
      />
    </svg>
  );
};

export default Leaf1;
