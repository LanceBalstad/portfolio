const shapes = [
  {
    d: "M38 49.5A47 16 0 0 1 97 65A47 16 0 0 1 38 80.5Z",
    gradient: "sql-server-lower-lid",
  },
  {
    d: "M3 77C3 73 6 72 9 73.5C20 78 34 81 50 81C76 81 97 73.8 97 65V96C97 104.8 76 112 50 112C24 112 3 104.8 3 96Z",
    gradient: "sql-server-wall",
  },
  {
    d: "M3 18V52C3 60.8 24 68 50 68C53.5 68 57 67.9 60 67.6C62 67.4 63 66 63 64V39C63 36 61.5 34.5 58.5 34.2C55.7 34 52.9 34 50 34C24 34 3 26.8 3 18Z",
    gradient: "sql-server-wall",
  },
  {
    d: "M3 18A47 16 0 0 1 97 18A47 16 0 0 1 3 18Z",
    gradient: "sql-server-lid",
  },
  {
    d: "M97 18C97 24 88 29.5 74 32.2V34C74 36.5 76 38 79 37.6C90 36 97 32 97 26V18Z",
    gradient: "sql-server-lid",
  },
];

const SqlServerIcon = () => {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 100 114"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sql-server-lid" x1="10" y1="30" x2="90" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3a2a9c" />
          <stop offset="0.5" stopColor="#1a6fe0" />
          <stop offset="1" stopColor="#12b0fa" />
        </linearGradient>
        <linearGradient id="sql-server-lower-lid" x1="40" y1="75" x2="97" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2e2aa0" />
          <stop offset="0.6" stopColor="#1a72e0" />
          <stop offset="1" stopColor="#0e8ff0" />
        </linearGradient>
        <linearGradient id="sql-server-wall" x1="3" y1="0" x2="97" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0f7ee0" />
          <stop offset="0.45" stopColor="#5fb4f2" />
          <stop offset="1" stopColor="#cdd2fd" />
        </linearGradient>
        <mask id="sql-server-gaps" maskUnits="userSpaceOnUse">
          {shapes.map(({ d }) => (
            <g key={d}>
              <path d={d} stroke="black" strokeWidth="7" strokeLinejoin="round" />
              <path d={d} fill="white" />
            </g>
          ))}
        </mask>
      </defs>
      <g mask="url(#sql-server-gaps)">
        {shapes.map(({ d, gradient }) => (
          <path
            key={d}
            d={d}
            style={{ fill: `var(--logo-tint, url(#${gradient}))` }}
          />
        ))}
      </g>
    </svg>
  );
};

export default SqlServerIcon;
