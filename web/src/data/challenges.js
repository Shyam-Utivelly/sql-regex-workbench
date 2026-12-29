export const challenges = [
  {
    id: "sql-001", track: "SQL", difficulty: "BEGINNER", title: "Select all employees",
    tags: ["SELECT", "Basics"], time: "10 min",
    prompt: "Write a query to return every column from the employees table.",
    setupScript: "CREATE TABLE employees (id INTEGER, name TEXT, department TEXT, salary INTEGER); INSERT INTO employees VALUES (1,'Ava','Engineering',72000),(2,'Noah','Sales',54000),(3,'Mia','Engineering',81000),(4,'Liam','HR',49000),(5,'Zoe','Sales',61000);",
    starterCode: "SELECT *\\nFROM employees;",
    expected: [{"id":1,"name":"Ava","department":"Engineering","salary":72000},{"id":2,"name":"Noah","department":"Sales","salary":54000},{"id":3,"name":"Mia","department":"Engineering","salary":81000},{"id":4,"name":"Liam","department":"HR","salary":49000},{"id":5,"name":"Zoe","department":"Sales","salary":61000}]
  },
  {
    id: "sql-002", track: "SQL", difficulty: "BEGINNER", title: "Filter by department",
    tags: ["WHERE", "Filtering"], time: "12 min",
    prompt: "Return the name and salary of employees in the Engineering department.",
    setupScript: "CREATE TABLE employees (id INTEGER, name TEXT, department TEXT, salary INTEGER); INSERT INTO employees VALUES (1,'Ava','Engineering',72000),(2,'Noah','Sales',54000),(3,'Mia','Engineering',81000),(4,'Liam','HR',49000),(5,'Zoe','Sales',61000);",
    starterCode: "SELECT name, salary\\nFROM employees\\nWHERE department = 'Engineering';",
    expected: [{"name":"Ava","salary":72000},{"name":"Mia","salary":81000}]
  },
  {
    id: "sql-003", track: "SQL", difficulty: "INTERMEDIATE", title: "Department salary totals",
    tags: ["GROUP BY", "Aggregation"], time: "20 min",
    prompt: "Return each department and its average salary. Sort by department name.",
    setupScript: "CREATE TABLE employees (id INTEGER, name TEXT, department TEXT, salary INTEGER); INSERT INTO employees VALUES (1,'Ava','Engineering',72000),(2,'Noah','Sales',54000),(3,'Mia','Engineering',81000),(4,'Liam','HR',49000),(5,'Zoe','Sales',61000);",
    starterCode: "SELECT department, AVG(salary) AS average_salary\\nFROM employees\\nGROUP BY department\\nORDER BY department;",
    expected: [{"department":"Engineering","average_salary":76500},{"department":"HR","average_salary":49000},{"department":"Sales","average_salary":57500}]
  },
  {
    id: "regex-001", track: "REGEX", difficulty: "BEGINNER", title: "Find email addresses",
    tags: ["Character classes", "Capture groups"], time: "10 min",
    prompt: "Match email-like addresses in the sample text. Capture the username in group 1 and domain in group 2.",
    sampleText: "Contact ava@example.com or team@querylab.dev for help.",
    starterCode: "([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\\\.[a-zA-Z]{2,})",
    flags: "g",
    expectedMatches: ["ava@example.com", "team@querylab.dev"]
  },
  {
    id: "regex-002", track: "REGEX", difficulty: "INTERMEDIATE", title: "Find US-style phone numbers",
    tags: ["Groups", "Quantifiers"], time: "15 min",
    prompt: "Find phone numbers in the format 555-123-4567. Capture the three-digit area code and the remaining number separately.",
    sampleText: "Call 555-123-4567 or 212-555-0198. Invalid: 55-123-4567.",
    starterCode: "(\\\\d{3})-(\\\\d{3}-\\\\d{4})",
    flags: "g",
    expectedMatches: ["555-123-4567", "212-555-0198"]
  },
  {
    id: "regex-003", track: "REGEX", difficulty: "ADVANCED", title: "Extract ISO dates",
    tags: ["Anchors", "Groups"], time: "20 min",
    prompt: "Find dates formatted YYYY-MM-DD and capture year, month, and day.",
    sampleText: "Release: 2026-12-29; invalid: 2026-13-40; archived: 2025-03-08.",
    starterCode: "\\\\b(\\\\d{4})-(0[1-9]|1[0-2])-([0-2]\\\\d|3[01])\\\\b",
    flags: "g",
    expectedMatches: ["2026-12-29", "2025-03-08"]
  }
];
