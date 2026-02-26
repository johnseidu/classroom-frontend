import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description:
      "Foundations of computer science including algorithms, data structures, and programming principles.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: "MATH201",
    name: "Linear Algebra",
    department: "Mathematics",
    description:
      "Vectors, matrices, linear transformations, eigenvalues, and applications to engineering and data science.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: "PHYS150",
    name: "Classical Mechanics",
    department: "Physics",
    description:
      "Newtonian mechanics, conservation laws, oscillations, and rotational dynamics.",
    createdAt: new Date().toISOString(),
  },
];
