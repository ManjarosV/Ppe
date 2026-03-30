export interface Task {
  id: string;
  title: string;
  completed: boolean;
  playlistUrl?: string;
  notes?: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  instructor?: string;
  tasks: Task[];
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  subjects: Subject[];
}

export const studyData: Phase[] = [
  {
    id: "phase-1",
    number: 1,
    title: "O Kernel de Exatas",
    description: "Foco no maior peso para Engenharia e estruturação da Redação.",
    startDate: "2026-03-01",
    endDate: "2026-05-31",
    subjects: [
      {
        id: "math",
        name: "Matemática",
        icon: "📐",
        color: "#8B5CF6",
        instructor: "Paulo Pereira",
        tasks: [
          {
            id: "math-1",
            title: "Matemática Básica (Razão, Proporção, Regra de 3)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLEfwqyY2ox84hkGu-sLmE7rTGvaqoJBXd",
          },
          {
            id: "math-2",
            title: "Geometria Plana (Áreas e Teoremas)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLEfwqyY2ox86GfOHvSgN5iJZKNN_AUlU_",
          },
          {
            id: "math-3",
            title: "Geometria Espacial (Volumes e Sólidos)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLEfwqyY2ox87GYPpLcP1kv2Nt9xu0oBTy",
          },
          {
            id: "math-4",
            title: "Logaritmos e Funções",
            completed: false,
          },
        ],
      },
      {
        id: "physics",
        name: "Física",
        icon: "⚡",
        color: "#0EA5E9",
        instructor: "Prof. Boaro",
        tasks: [
          {
            id: "phys-1",
            title: "Mecânica - Leis de Newton e Energia (Teoria)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLzjR7HXQnrcffVc6AkXMGKP9mCeFjh3Sz",
          },
          {
            id: "phys-2",
            title: "Mecânica - Exercícios (Prática intensiva)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLzjR7HXQnrce-lVOVZ2sfG_FFdvqE1MrY",
          },
          {
            id: "phys-3",
            title: "Termologia - Calorimetria e Gases (ENEM)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLzjR7HXQnrceom_tXp_iNXbQ_L7eeuO8w",
          },
          {
            id: "phys-4",
            title: "Termologia - Completo",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLzjR7HXQnrccNvQPKqmf5DIgHIB2gEtv8",
          },
          {
            id: "phys-5",
            title: "Dicas e Macetes",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLzjR7HXQnrcejt3AxOVtNdLExyWeFgmR5",
          },
        ],
      },
      {
        id: "essay",
        name: "Redação",
        icon: "✍️",
        color: "#F59E0B",
        instructor: "Poxalulu",
        tasks: [
          {
            id: "essay-1",
            title: "Curso de Redação (Framework)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLhFNxzLJLH3sNWmUqL1STpI3CSuYYk48U",
          },
          {
            id: "essay-2",
            title: "Redação do Zero (Estrutura Intro/D1/D2/Concl)",
            completed: false,
            playlistUrl: "https://www.youtube.com/watch?v=KlPpsdlefTI",
          },
          {
            id: "essay-3",
            title: "Checklist de Coesão (Criar lista de conectivos)",
            completed: false,
          },
        ],
      },
    ],
  },
  {
    id: "phase-2",
    number: 2,
    title: "Regionalismos e Especialidades",
    description: "Garantindo os pontos locais e refinando a escrita.",
    startDate: "2026-06-01",
    endDate: "2026-07-31",
    subjects: [
      {
        id: "chemistry",
        name: "Química",
        icon: "🧪",
        color: "#10B981",
        instructor: "Gabriel Cabral",
        tasks: [
          {
            id: "chem-1",
            title: "Estequiometria sem Medo (Cálculo de Massa/Mol)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLHg88ysHju9D7f7loT23WnAuYKnceyWU4U",
          },
          {
            id: "chem-2",
            title: "Separação de Misturas",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLHg8ysHju9D72HQAyWE7mxutLfKtXSImx",
          },
          {
            id: "chem-3",
            title: "Ligações Químicas",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLHg8ysHju9D55KF_3gd7Ybj_J-SkooiFS",
          },
          {
            id: "chem-4",
            title: "Tabela Periódica",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLHg8ysHju9D60ah-fK0unn_GidX9qzQo7",
          },
        ],
      },
      {
        id: "geohistory",
        name: "Geohistória de Goiás",
        icon: "🗺️",
        color: "#92400E",
        instructor: "Prof. Kennedy",
        tasks: [
          {
            id: "geo-1",
            title: "História de Goiás (Coronelismo e Pedro Ludovico)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLEd7DBnL8A0OXRTAuiZjSZXVilCTv_qGD",
          },
          {
            id: "geo-2",
            title: "Geografia de GO (Cerrado e Agronegócio)",
            completed: false,
          },
        ],
      },
      {
        id: "biology",
        name: "Biologia",
        icon: "🌿",
        color: "#EC4899",
        instructor: "Samuel Cunha",
        tasks: [
          {
            id: "bio-1",
            title: "Ecologia (Foco em Biomas e Impactos)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLj4yVuRqCKGEKDETE1k3KKUM9w7wphv3Q",
          },
          {
            id: "bio-2",
            title: "Genética (Leis de Mendel e Heredogramas)",
            completed: false,
            playlistUrl: "https://www.youtube.com/playlist?list=PLtAclSZ01ON5CuQvc5XX_vN4-ARdtGsum",
          },
        ],
      },
    ],
  },
  {
    id: "phase-3",
    number: 3,
    title: "Refino e Stress Test",
    description: "Velocidade de execução e modelo de prova real.",
    startDate: "2026-08-01",
    endDate: "2026-09-20",
    subjects: [
      {
        id: "essay-final",
        name: "Redação em Tempo Real",
        icon: "✍️",
        color: "#F59E0B",
        tasks: [
          {
            id: "essay-sim-1",
            title: "Simulado de Redação (Semana 1 - < 1h10)",
            completed: false,
          },
          {
            id: "essay-sim-2",
            title: "Simulado de Redação (Semana 2 - < 1h10)",
            completed: false,
          },
          {
            id: "essay-sim-3",
            title: "Simulado de Redação (Semana 3 - < 1h10)",
            completed: false,
          },
          {
            id: "essay-sim-4",
            title: "Simulado de Redação (Semana 4 - < 1h10)",
            completed: false,
          },
          {
            id: "essay-rep",
            title: "Repertório Coringa (Anki: Sociologia e Filosofia)",
            completed: false,
          },
        ],
      },
      {
        id: "simulations",
        name: "Maratona de Simulados",
        icon: "📝",
        color: "#3B82F6",
        tasks: [
          {
            id: "sim-debug",
            title: "Debugging: Resolver últimas 5 provas UFG",
            completed: false,
          },
          {
            id: "sim-review",
            title: "Revisão 08:30 (Anki: Fórmulas de Física e Datas de GO)",
            completed: false,
          },
          {
            id: "sim-time",
            title: "Ajuste de Tempo (Treinar blocos de 5h de prova)",
            completed: false,
          },
        ],
      },
    ],
  },
];

export const getPhaseProgress = (phase: Phase): { completed: number; total: number } => {
  const total = phase.subjects.reduce((acc, subject) => acc + subject.tasks.length, 0);
  const completed = phase.subjects.reduce(
    (acc, subject) => acc + subject.tasks.filter((task) => task.completed).length,
    0
  );
  return { completed, total };
};

export const getOverallProgress = (phases: Phase[]): { completed: number; total: number } => {
  const total = phases.reduce((acc, phase) => {
    const phaseTotal = phase.subjects.reduce((acc2, subject) => acc2 + subject.tasks.length, 0);
    return acc + phaseTotal;
  }, 0);

  const completed = phases.reduce((acc, phase) => {
    const phaseCompleted = phase.subjects.reduce(
      (acc2, subject) => acc2 + subject.tasks.filter((task) => task.completed).length,
      0
    );
    return acc + phaseCompleted;
  }, 0);

  return { completed, total };
};
