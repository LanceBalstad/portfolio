type Leaf7Props = {
  fill: string;
};

const Leaf7 = ({ fill }: Leaf7Props) => {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.15275 5.30065C12.1719 5.5648 14.3144 9.26561 14.3144 9.26561C14.3144 9.26561 11.5618 12.5382 8.54266 12.274C5.52349 12.0099 3.21254 10.2347 3.38101 8.30906C3.54948 6.38342 6.13358 5.03651 9.15275 5.30065Z"
        fill={fill}
      />
      <path
        d="M9.15275 5.30065C12.1719 5.5648 14.3144 9.26561 14.3144 9.26561C14.3144 9.26561 11.5618 12.5382 8.54266 12.274C5.52349 12.0099 3.21254 10.2347 3.38101 8.30906C3.54948 6.38342 6.13358 5.03651 9.15275 5.30065Z"
        fill={fill}
        strokeWidth="0.5"
        stroke="black"
        shapeRendering="geometricPrecision"
      />
      <path
        d="M3.42521 8.47382C4.47678 8.6483 5.52835 8.82278 6.15951 8.91964C6.79066 9.0165 6.96954 9.03046 7.12844 9.03921C7.28734 9.04796 7.42086 9.05109 7.55841 9.05431"
        strokeWidth="0.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="black"
      />
    </svg>
  );
};

export default Leaf7;
