export type User = {
  name: string;
  userName: string;
  password: string;
  role: "professor" | "aluno";
};

const userData: User[] = [
  {
    name: "Gui",
    userName: "guikominami",
    password: "teste",
    role: "professor",
  },
];
