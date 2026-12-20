// Newest first. `tech` chips only repeat technologies named in that role's own highlights. `start` / `end` are YYYY-MM; the wording is kept exactly as published.
export const experience = [
  {
    id: "lyft",
    tech: ["Python", "DynamoDB"],
    start: "2022-10",
    end: "2025-02",
    title: "Software engineer at Lyft",
    highlights: [
      "Implemented new features in existing projects using Python and DynamoDB.",
      "Participating in projects that involved collaboration with other teams across the company.",
      "Took part of the oncall rotation, made incident reports and postmortems.",
      "Design solutions, create tech specs and make reviews to other ones.",
      "Conduct interviews to new candidates.",
    ],
  },
  {
    id: "gbm",
    tech: ["AWS", "C#", "Node.js", "PostgreSQL", "SQL Server", "SQS & SNS"],
    start: "2022-01",
    end: "2022-10",
    title: "Software engineer at GBM",
    highlights: [
      "Designed and created new features in the company by using AWS infrastructure.",
      "Programming and adding unit tests with C# and Nodejs.",
      "Working with databases like SQL Server and PostgreSQL and implementing event-driven solutions with SQS and SNS services.",
    ],
  },
  {
    id: "albo",
    tech: ["Microservices", "Event-driven"],
    start: "2020-09",
    end: "2022-01",
    title: "Software engineer and Solutions architect at the fitech Albo",
    highlights: [
      "Adding new features to current frontend projects",
      "Collaborate cross-functionally to design and implement a tool to improve microservices event driven architecture",
      "Designed architecture, create infrastructure, code and lead an onboarding project for the company.",
    ],
  },
  {
    id: "alio",
    tech: ["React", "Domain-Driven Design"],
    start: "2020-03",
    end: "2020-09",
    title: "Full stack developer at Alio IT solutions",
    highlights: [
      "Participating in an streaming web application development",
      "Creating Backend services using Domain Driven Design",
      "Contributing to a large React application",
    ],
  },
  {
    id: "government",
    tech: ["React", "GraphQL", "MongoDB", "MobX", "Redux", "Bit.dev"],
    start: "2018-12",
    end: "2019-09",
    title: "Full stack developer at the government innovation department",
    highlights: [
      "Creating Web applications using React js with redux and mobx",
      "Deploying react components with Bit.dev",
      "Creating Web Api's using Graphql and microservices patterns",
      "Taking part in architecture decisions in frontend and backend Working with mongod",
    ],
  },
  {
    id: "financial",
    tech: ["React", "NestJS", "Express", "Spring", "Docker", "MongoDB"],
    start: "2018-07",
    end: "2019-02",
    title: "Full stack developer at a financial findustry company",
    highlights: [
      "Creating Web applications using React js with redux.",
      "Creating web API's in multiple frameworks like Nest JS, Expres JS and Srping.",
      "Deploying applications using VM, Docker and docker Compose.",
      "Working with databases like mongo and Mysql.",
    ],
  },
  {
    id: "software-company",
    tech: ["Angular", "Express", "Django", "Rails", "AWS", "MongoDB"],
    start: "2017-05",
    end: "2018-07",
    title: "Full stack developer at a software company.",
    highlights: [
      "Creating web applications with Angularjs and Angular 4.",
      "Deploying applications using VM, GCP, AWS.",
      "Working with databases like mongo and postgress.",
      "Using multiple frameworks in back-end like Express, Django, Ruby on rails,",
    ],
  },
];

const monthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });
export const formatMonth = (ym) => monthYear.format(new Date(`${ym}-01T00:00:00Z`));

export const formatRange = ({ start, end }) => `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
