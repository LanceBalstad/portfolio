export type Degree = {
  degree: string;
  date: string;
  gpa: string;
};

export const school = {
  name: "North Dakota State University",
  program: "Accelerated B.S./M.S. program",
};

export const degrees: Degree[] = [
  {
    degree: "M.S. in Computer Science",
    date: "May 2025",
    gpa: "4.0",
  },
  {
    degree: "B.S. in Computer Science",
    date: "May 2024",
    gpa: "3.6",
  },
];
