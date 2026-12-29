import "dotenv/config";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const seed = [
  {
    slug: "select-all-employees", title: "Select all employees", track: "SQL", difficulty: "BEGINNER",
    prompt: "Write a query to return every column from the employees table.",
    setupScript: "CREATE TABLE employees (id INTEGER, name TEXT, department TEXT, salary INTEGER); INSERT INTO employees VALUES (1,'Ava','Engineering',72000),(2,'Noah','Sales',54000),(3,'Mia','Engineering',81000);",
    solutionKey: "SELECT * FROM employees;",
    tests: [{ inputData: "employees fixture", expectedOut: '[{"id":1,"name":"Ava","department":"Engineering","salary":72000},{"id":2,"name":"Noah","department":"Sales","salary":54000},{"id":3,"name":"Mia","department":"Engineering","salary":81000}]' }]
  },
  {
    slug: "find-email-addresses", title: "Find email addresses", track: "REGEX", difficulty: "BEGINNER",
    prompt: "Match email-like addresses and capture the username and domain.",
    sampleText: "Contact ava@example.com or team@querylab.dev for help.",
    solutionKey: "([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\\\.[a-zA-Z]{2,})",
    tests: [{ inputData: "Contact ava@example.com or team@querylab.dev for help.", expectedOut: '["ava@example.com","team@querylab.dev"]' }]
  }
];

try {
  for (const item of seed) {
    const { tests, ...challenge } = item;
    await prisma.challenge.upsert({
      where: { slug: challenge.slug },
      update: challenge,
      create: { ...challenge, testCases: { create: tests } }
    });
  }
  console.log(`Seeded ${seed.length} challenges.`);
} finally {
  await prisma.$disconnect();
}
