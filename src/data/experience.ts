export type Job = {
  role: string;
  company: string;
  location: string;
  dates: string;
  highlights: string[];
  tech: string[];
};

export const jobs: Job[] = [
  {
    role: "Software Engineer",
    company: "RDO Equipment Co.",
    location: "Fargo, ND",
    dates: "June 2024 – Present",
    highlights: [
      "Built an automated data validation tool using third-party APIs that flagged thousands of invalid customer and deal records.",
      "Created a Canvas App that cut manual trucking requests by 25+ hours per week, plus a CI/CD pipeline to deploy all company Canvas Apps.",
      "Resolved recurring equipment record duplication, reducing duplicates by 99%.",
      "Replaced legacy email-to-SMS routing with a direct Twilio API integration.",
      "Established automated testing for backend and third-party APIs.",
    ],
    tech: [
      "C#",
      ".NET",
      "SQL Server",
      "Power Platform",
      "Azure",
      "Playwright",
    ],
  },
  {
    role: "Software Test Engineer Intern",
    company: "Bell Bank",
    location: "Fargo, ND",
    dates: "May 2023 – May 2024",
    highlights: [
      "Built and maintained automated tests for Service Bus workflows and backend integrations, increasing test coverage and reducing message-processing errors.",
      "Logged bugs and worked closely with developers to resolve them.",
    ],
    tech: ["C#", ".NET", "SQL Server", "Selenium", "Swagger"],
  },
];
