export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  explanation?: string;
  source?: string; // "UFG" ou "Tópico"
  topic?: string;
}

export interface SubjectQuiz {
  id: string;
  subjectName: string;
  icon: string;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  subjectId: string;
  date: string;
  score: number;
  totalQuestions: number;
  answers: Record<string, string>;
}

export const quizzes: SubjectQuiz[] = [
  {
    id: "math-quiz",
    subjectName: "Matemática",
    icon: "📐",
    questions: [
      // Razão, Proporção, Regra de 3
      {
        id: "math-q1",
        question: "Uma receita de bolo usa 2 xícaras de farinha para 3 ovos. Se você quer fazer um bolo que use 5 ovos, quantas xícaras de farinha serão necessárias?",
        options: [
          { id: "opt1", text: "2,5 xícaras", isCorrect: false },
          { id: "opt2", text: "3,33 xícaras", isCorrect: true },
          { id: "opt3", text: "7,5 xícaras", isCorrect: false },
          { id: "opt4", text: "10 xícaras", isCorrect: false },
        ],
        explanation: "Usando proporção: 2/3 = x/5. Logo: x = (2 × 5) / 3 = 10/3 ≈ 3,33 xícaras.",
        source: "Tópico",
        topic: "Razão, Proporção, Regra de 3",
      },
      {
        id: "math-q2",
        question: "(UFG) Uma empresa tem 120 funcionários. A razão entre o número de homens e mulheres é 3:2. Quantas mulheres trabalham na empresa?",
        options: [
          { id: "opt1", text: "40 mulheres", isCorrect: false },
          { id: "opt2", text: "48 mulheres", isCorrect: true },
          { id: "opt3", text: "72 mulheres", isCorrect: false },
          { id: "opt4", text: "80 mulheres", isCorrect: false },
        ],
        explanation: "Se a razão é 3:2, temos 3 partes de homens e 2 partes de mulheres, totalizando 5 partes. Cada parte = 120/5 = 24. Logo: mulheres = 2 × 24 = 48.",
        source: "UFG",
        topic: "Razão e Proporção",
      },

      // Geometria Plana
      {
        id: "math-q3",
        question: "Um triângulo tem base 8 cm e altura 6 cm. Qual é sua área?",
        options: [
          { id: "opt1", text: "14 cm²", isCorrect: false },
          { id: "opt2", text: "24 cm²", isCorrect: true },
          { id: "opt3", text: "48 cm²", isCorrect: false },
          { id: "opt4", text: "12 cm²", isCorrect: false },
        ],
        explanation: "Área do triângulo = (base × altura) / 2 = (8 × 6) / 2 = 48 / 2 = 24 cm².",
        source: "Tópico",
        topic: "Geometria Plana - Áreas",
      },
      {
        id: "math-q4",
        question: "(UFG) Um quadrado tem lado de 5 cm. Qual é o comprimento de sua diagonal?",
        options: [
          { id: "opt1", text: "5 cm", isCorrect: false },
          { id: "opt2", text: "5√2 cm", isCorrect: true },
          { id: "opt3", text: "10 cm", isCorrect: false },
          { id: "opt4", text: "25 cm", isCorrect: false },
        ],
        explanation: "A diagonal de um quadrado com lado 'a' é a√2. Logo: diagonal = 5√2 cm.",
        source: "UFG",
        topic: "Geometria Plana - Teorema de Pitágoras",
      },

      // Geometria Espacial
      {
        id: "math-q5",
        question: "Um cubo tem aresta de 3 cm. Qual é seu volume?",
        options: [
          { id: "opt1", text: "9 cm³", isCorrect: false },
          { id: "opt2", text: "27 cm³", isCorrect: true },
          { id: "opt3", text: "81 cm³", isCorrect: false },
          { id: "opt4", text: "3 cm³", isCorrect: false },
        ],
        explanation: "Volume do cubo = aresta³ = 3³ = 27 cm³.",
        source: "Tópico",
        topic: "Geometria Espacial - Volumes",
      },
      {
        id: "math-q6",
        question: "(UFG) Um cilindro tem raio 2 cm e altura 5 cm. Qual é seu volume? (Use π ≈ 3,14)",
        options: [
          { id: "opt1", text: "20 cm³", isCorrect: false },
          { id: "opt2", text: "62,8 cm³", isCorrect: true },
          { id: "opt3", text: "31,4 cm³", isCorrect: false },
          { id: "opt4", text: "125,6 cm³", isCorrect: false },
        ],
        explanation: "Volume do cilindro = π × r² × h = 3,14 × 2² × 5 = 3,14 × 4 × 5 = 62,8 cm³.",
        source: "UFG",
        topic: "Geometria Espacial - Cilindro",
      },

      // Logaritmos e Funções
      {
        id: "math-q7",
        question: "Qual é o valor de log₁₀(1000)?",
        options: [
          { id: "opt1", text: "1", isCorrect: false },
          { id: "opt2", text: "2", isCorrect: false },
          { id: "opt3", text: "3", isCorrect: true },
          { id: "opt4", text: "10", isCorrect: false },
        ],
        explanation: "log₁₀(1000) pergunta: 10 elevado a qual potência resulta em 1000? Resposta: 10³ = 1000, então log₁₀(1000) = 3.",
        source: "Tópico",
        topic: "Logaritmos",
      },
      {
        id: "math-q8",
        question: "(UFG) Se f(x) = 2x + 3, qual é o valor de f(5)?",
        options: [
          { id: "opt1", text: "8", isCorrect: false },
          { id: "opt2", text: "13", isCorrect: true },
          { id: "opt3", text: "10", isCorrect: false },
          { id: "opt4", text: "15", isCorrect: false },
        ],
        explanation: "f(5) = 2(5) + 3 = 10 + 3 = 13.",
        source: "UFG",
        topic: "Funções",
      },
    ],
  },

  {
    id: "physics-quiz",
    subjectName: "Física",
    icon: "⚡",
    questions: [
      // Mecânica - Leis de Newton
      {
        id: "phys-q1",
        question: "Qual é a Segunda Lei de Newton?",
        options: [
          { id: "opt1", text: "F = m × a", isCorrect: true },
          { id: "opt2", text: "F = m × v", isCorrect: false },
          { id: "opt3", text: "F = m / a", isCorrect: false },
          { id: "opt4", text: "F = a / m", isCorrect: false },
        ],
        explanation: "A Segunda Lei de Newton afirma que a força resultante é igual à massa multiplicada pela aceleração: F = m × a.",
        source: "Tópico",
        topic: "Mecânica - Leis de Newton",
      },
      {
        id: "phys-q2",
        question: "(UFG) Um objeto de 10 kg está sujeito a uma força de 50 N. Qual é sua aceleração?",
        options: [
          { id: "opt1", text: "2 m/s²", isCorrect: false },
          { id: "opt2", text: "5 m/s²", isCorrect: true },
          { id: "opt3", text: "10 m/s²", isCorrect: false },
          { id: "opt4", text: "50 m/s²", isCorrect: false },
        ],
        explanation: "Usando F = m × a: 50 = 10 × a, logo a = 50/10 = 5 m/s².",
        source: "UFG",
        topic: "Mecânica - Leis de Newton",
      },

      // Energia
      {
        id: "phys-q3",
        question: "Um objeto de 2 kg está a uma altura de 5 m. Qual é sua energia potencial gravitacional? (g = 10 m/s²)",
        options: [
          { id: "opt1", text: "10 J", isCorrect: false },
          { id: "opt2", text: "20 J", isCorrect: false },
          { id: "opt3", text: "100 J", isCorrect: true },
          { id: "opt4", text: "50 J", isCorrect: false },
        ],
        explanation: "Energia potencial = m × g × h = 2 × 10 × 5 = 100 J.",
        source: "Tópico",
        topic: "Mecânica - Energia",
      },
      {
        id: "phys-q4",
        question: "(UFG) Um carro de 1000 kg se move a 20 m/s. Qual é sua energia cinética?",
        options: [
          { id: "opt1", text: "10.000 J", isCorrect: false },
          { id: "opt2", text: "20.000 J", isCorrect: false },
          { id: "opt3", text: "200.000 J", isCorrect: true },
          { id: "opt4", text: "400.000 J", isCorrect: false },
        ],
        explanation: "Energia cinética = (m × v²) / 2 = (1000 × 20²) / 2 = (1000 × 400) / 2 = 200.000 J.",
        source: "UFG",
        topic: "Mecânica - Energia",
      },

      // Termologia
      {
        id: "phys-q5",
        question: "Qual é a temperatura em Celsius equivalente a 32°F?",
        options: [
          { id: "opt1", text: "0°C", isCorrect: true },
          { id: "opt2", text: "32°C", isCorrect: false },
          { id: "opt3", text: "-32°C", isCorrect: false },
          { id: "opt4", text: "100°C", isCorrect: false },
        ],
        explanation: "Usando a fórmula C = (F - 32) × 5/9: C = (32 - 32) × 5/9 = 0°C.",
        source: "Tópico",
        topic: "Termologia - Calorimetria",
      },
      {
        id: "phys-q6",
        question: "(UFG) Um gás ideal ocupa 2 L a 300 K. Se a temperatura aumentar para 600 K (pressão constante), qual será o novo volume?",
        options: [
          { id: "opt1", text: "1 L", isCorrect: false },
          { id: "opt2", text: "2 L", isCorrect: false },
          { id: "opt3", text: "4 L", isCorrect: true },
          { id: "opt4", text: "6 L", isCorrect: false },
        ],
        explanation: "Lei de Charles (pressão constante): V₁/T₁ = V₂/T₂. Logo: 2/300 = V₂/600, então V₂ = 4 L.",
        source: "UFG",
        topic: "Termologia - Gases",
      },
    ],
  },

  {
    id: "chemistry-quiz",
    subjectName: "Química",
    icon: "🧪",
    questions: [
      // Estequiometria
      {
        id: "chem-q1",
        question: "Na reação: 2H₂ + O₂ → 2H₂O, quantos mols de H₂O são produzidos a partir de 4 mols de H₂?",
        options: [
          { id: "opt1", text: "2 mols", isCorrect: false },
          { id: "opt2", text: "4 mols", isCorrect: true },
          { id: "opt3", text: "8 mols", isCorrect: false },
          { id: "opt4", text: "1 mol", isCorrect: false },
        ],
        explanation: "A proporção é 2:2 (H₂:H₂O). Se temos 4 mols de H₂, produzimos 4 mols de H₂O.",
        source: "Tópico",
        topic: "Estequiometria",
      },
      {
        id: "chem-q2",
        question: "(UFG) Quantos gramas de NaCl (M = 58,5 g/mol) estão em 2 mols?",
        options: [
          { id: "opt1", text: "29,25 g", isCorrect: false },
          { id: "opt2", text: "58,5 g", isCorrect: false },
          { id: "opt3", text: "117 g", isCorrect: true },
          { id: "opt4", text: "234 g", isCorrect: false },
        ],
        explanation: "Massa = mols × massa molar = 2 × 58,5 = 117 g.",
        source: "UFG",
        topic: "Estequiometria - Cálculo de Massa",
      },

      // Ligações Químicas
      {
        id: "chem-q3",
        question: "Qual é a diferença entre uma ligação iônica e uma ligação covalente?",
        options: [
          { id: "opt1", text: "Iônica é entre metais; covalente é entre não-metais", isCorrect: false },
          { id: "opt2", text: "Iônica envolve transferência de elétrons; covalente envolve compartilhamento", isCorrect: true },
          { id: "opt3", text: "Iônica é mais fraca que covalente", isCorrect: false },
          { id: "opt4", text: "Não há diferença significativa", isCorrect: false },
        ],
        explanation: "Ligação iônica: transferência de elétrons (metal + não-metal). Ligação covalente: compartilhamento de elétrons (não-metal + não-metal).",
        source: "Tópico",
        topic: "Ligações Químicas",
      },
      {
        id: "chem-q4",
        question: "(UFG) O composto NaCl é formado por qual tipo de ligação?",
        options: [
          { id: "opt1", text: "Covalente", isCorrect: false },
          { id: "opt2", text: "Iônica", isCorrect: true },
          { id: "opt3", text: "Metálica", isCorrect: false },
          { id: "opt4", text: "Hidrogênio", isCorrect: false },
        ],
        explanation: "NaCl é formado por Na⁺ (metal) e Cl⁻ (não-metal), caracterizando uma ligação iônica.",
        source: "UFG",
        topic: "Ligações Químicas",
      },

      // Tabela Periódica
      {
        id: "chem-q5",
        question: "Qual é o número atômico do Carbono?",
        options: [
          { id: "opt1", text: "4", isCorrect: true },
          { id: "opt2", text: "6", isCorrect: false },
          { id: "opt3", text: "12", isCorrect: false },
          { id: "opt4", text: "8", isCorrect: false },
        ],
        explanation: "O número atômico é o número de prótons. O Carbono tem 6 prótons, mas sua massa atômica é aproximadamente 12.",
        source: "Tópico",
        topic: "Tabela Periódica",
      },
      {
        id: "chem-q6",
        question: "(UFG) Qual elemento tem a maior eletronegatividade?",
        options: [
          { id: "opt1", text: "Oxigênio", isCorrect: false },
          { id: "opt2", text: "Flúor", isCorrect: true },
          { id: "opt3", text: "Cloro", isCorrect: false },
          { id: "opt4", text: "Nitrogênio", isCorrect: false },
        ],
        explanation: "O Flúor tem a maior eletronegatividade entre todos os elementos, sendo o mais capaz de atrair elétrons.",
        source: "UFG",
        topic: "Tabela Periódica - Eletronegatividade",
      },
    ],
  },

  {
    id: "biology-quiz",
    subjectName: "Biologia",
    icon: "🌿",
    questions: [
      // Ecologia
      {
        id: "bio-q1",
        question: "O que é um bioma?",
        options: [
          { id: "opt1", text: "Um grupo de organismos da mesma espécie", isCorrect: false },
          { id: "opt2", text: "Uma comunidade de organismos e seu ambiente físico", isCorrect: true },
          { id: "opt3", text: "Um tipo de célula", isCorrect: false },
          { id: "opt4", text: "Uma molécula de DNA", isCorrect: false },
        ],
        explanation: "Um bioma é um grande ecossistema caracterizado por tipos específicos de plantas, animais e clima. Exemplos: floresta tropical, cerrado, deserto.",
        source: "Tópico",
        topic: "Ecologia - Biomas",
      },
      {
        id: "bio-q2",
        question: "(UFG) Qual é o principal bioma do estado de Goiás?",
        options: [
          { id: "opt1", text: "Floresta Amazônica", isCorrect: false },
          { id: "opt2", text: "Cerrado", isCorrect: true },
          { id: "opt3", text: "Mata Atlântica", isCorrect: false },
          { id: "opt4", text: "Caatinga", isCorrect: false },
        ],
        explanation: "O Cerrado é o principal bioma de Goiás, caracterizado por vegetação herbácea e arbustiva adaptada ao clima tropical semiárido.",
        source: "UFG",
        topic: "Ecologia - Biomas de Goiás",
      },

      // Genética
      {
        id: "bio-q3",
        question: "Qual é a Primeira Lei de Mendel?",
        options: [
          { id: "opt1", text: "Os alelos se separam durante a meiose", isCorrect: true },
          { id: "opt2", text: "Os genes dominam os recessivos", isCorrect: false },
          { id: "opt3", text: "Os cromossomos se duplicam", isCorrect: false },
          { id: "opt4", text: "Os alelos se combinam aleatoriamente", isCorrect: false },
        ],
        explanation: "A Primeira Lei de Mendel (Lei da Segregação) afirma que os dois alelos de um gene se separam durante a meiose, resultando em gametas com apenas um alelo.",
        source: "Tópico",
        topic: "Genética - Leis de Mendel",
      },
      {
        id: "bio-q4",
        question: "(UFG) Se um casal tem genótipo Aa (heterozigoto) para um traço, qual é a probabilidade de seu filho ser homozigoto (AA ou aa)?",
        options: [
          { id: "opt1", text: "25%", isCorrect: false },
          { id: "opt2", text: "50%", isCorrect: true },
          { id: "opt3", text: "75%", isCorrect: false },
          { id: "opt4", text: "100%", isCorrect: false },
        ],
        explanation: "Cruzamento Aa × Aa: AA (25%), Aa (50%), aa (25%). Homozigotos (AA + aa) = 50%.",
        source: "UFG",
        topic: "Genética - Heredogramas",
      },
    ],
  },

  {
    id: "essay-quiz",
    subjectName: "Redação",
    icon: "✍️",
    questions: [
      {
        id: "essay-q1",
        question: "Qual é a estrutura básica de uma redação dissertativa?",
        options: [
          { id: "opt1", text: "Introdução, Desenvolvimento 1, Desenvolvimento 2, Conclusão", isCorrect: true },
          { id: "opt2", text: "Apenas Introdução e Conclusão", isCorrect: false },
          { id: "opt3", text: "Desenvolvimento, Introdução, Conclusão", isCorrect: false },
          { id: "opt4", text: "Conclusão, Desenvolvimento, Introdução", isCorrect: false },
        ],
        explanation: "A estrutura padrão é: Introdução (apresenta o tema), Desenvolvimento 1 e 2 (argumentos), Conclusão (síntese e solução).",
        source: "Tópico",
        topic: "Redação - Framework",
      },
      {
        id: "essay-q2",
        question: "O que é coesão textual?",
        options: [
          { id: "opt1", text: "A capacidade de escrever rápido", isCorrect: false },
          { id: "opt2", text: "A conexão lógica entre as ideias do texto", isCorrect: true },
          { id: "opt3", text: "O uso de palavras difíceis", isCorrect: false },
          { id: "opt4", text: "A quantidade de parágrafos", isCorrect: false },
        ],
        explanation: "Coesão textual é a ligação entre as partes do texto através de conectivos, pronomes e outras estratégias que garantem continuidade lógica.",
        source: "Tópico",
        topic: "Redação - Coesão",
      },
      {
        id: "essay-q3",
        question: "Qual conectivo é apropriado para introduzir um argumento que contrasta com a ideia anterior?",
        options: [
          { id: "opt1", text: "Portanto", isCorrect: false },
          { id: "opt2", text: "Contudo", isCorrect: true },
          { id: "opt3", text: "Além disso", isCorrect: false },
          { id: "opt4", text: "Consequentemente", isCorrect: false },
        ],
        explanation: "Conectivos como 'contudo', 'porém', 'entretanto' e 'no entanto' introduzem ideias que se opõem ou limitam a anterior.",
        source: "Tópico",
        topic: "Redação - Conectivos",
      },
    ],
  },

  {
    id: "geohistory-quiz",
    subjectName: "Geohistória de Goiás",
    icon: "🗺️",
    questions: [
      {
        id: "geo-q1",
        question: "Quem foi Pedro Ludovico Teixeira?",
        options: [
          { id: "opt1", text: "Um coronel do século XIX", isCorrect: false },
          { id: "opt2", text: "Fundador de Goiânia e importante político goiano", isCorrect: true },
          { id: "opt3", text: "Um bandeirante do século XVII", isCorrect: false },
          { id: "opt4", text: "Um general da Guerra do Paraguai", isCorrect: false },
        ],
        explanation: "Pedro Ludovico Teixeira foi um importante político goiano que liderou a construção de Goiânia, a nova capital de Goiás, inaugurada em 1942.",
        source: "Tópico",
        topic: "História de Goiás - Pedro Ludovico",
      },
      {
        id: "geo-q2",
        question: "(UFG) Em que ano Goiânia foi inaugurada como capital de Goiás?",
        options: [
          { id: "opt1", text: "1930", isCorrect: false },
          { id: "opt2", text: "1942", isCorrect: true },
          { id: "opt3", text: "1950", isCorrect: false },
          { id: "opt4", text: "1960", isCorrect: false },
        ],
        explanation: "Goiânia foi inaugurada em 1942, substituindo a antiga capital Goiás (Cidade de Goiás).",
        source: "UFG",
        topic: "História de Goiás",
      },
      {
        id: "geo-q3",
        question: "Qual é a principal atividade econômica de Goiás atualmente?",
        options: [
          { id: "opt1", text: "Mineração", isCorrect: false },
          { id: "opt2", text: "Agronegócio (agricultura e pecuária)", isCorrect: true },
          { id: "opt3", text: "Turismo", isCorrect: false },
          { id: "opt4", text: "Indústria têxtil", isCorrect: false },
        ],
        explanation: "O agronegócio é a principal atividade econômica de Goiás, com destaque para a produção de grãos (soja, milho) e pecuária.",
        source: "Tópico",
        topic: "Geografia de Goiás - Agronegócio",
      },
      {
        id: "geo-q4",
        question: "(UFG) Qual é o bioma predominante em Goiás?",
        options: [
          { id: "opt1", text: "Floresta Amazônica", isCorrect: false },
          { id: "opt2", text: "Cerrado", isCorrect: true },
          { id: "opt3", text: "Mata Atlântica", isCorrect: false },
          { id: "opt4", text: "Pantanal", isCorrect: false },
        ],
        explanation: "O Cerrado é o bioma predominante em Goiás, caracterizado por vegetação herbácea e arbustiva.",
        source: "UFG",
        topic: "Geografia de Goiás - Cerrado",
      },
    ],
  },
];

export const getSubjectQuiz = (subjectId: string): SubjectQuiz | undefined => {
  return quizzes.find((q) => q.id === subjectId);
};

export const calculateScore = (
  questions: QuizQuestion[],
  answers: Record<string, string>
): number => {
  let correct = 0;
  questions.forEach((question) => {
    const selectedOptionId = answers[question.id];
    const selectedOption = question.options.find((opt) => opt.id === selectedOptionId);
    if (selectedOption?.isCorrect) {
      correct++;
    }
  });
  return Math.round((correct / questions.length) * 100);
};
