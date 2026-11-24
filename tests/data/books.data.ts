type Unit = {
  id: number;
  title: string;
  pages: number;
};

type Books = {
  title: string;
  units?: Unit[];
};

export const bookData: Books[] = [
  {
    title: "Teste 1",
    units: [
      {
        id: 1,
        title: "Introdução",
        pages: 20,
      },
      {
        id: 2,
        title: "Capítulo 1",
        pages: 20,
      },
    ],
  },
  {
    title: "Teste 2",
    units: [
      {
        id: 1,
        title: "Introdução",
        pages: 20,
      },
    ],
  },
  {
    title: "Teste 3 sem unidades",
  },
];
