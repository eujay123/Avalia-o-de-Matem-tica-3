import { Question } from '../types';

export const mathQuestions: Question[] = [
  {
    id: 1,
    question: "Dados os conjuntos A = {1, 2, 3, 4} e B = {3, 4, 5, 6}, qual é o conjunto A ∪ B (União)?",
    options: { a: "{3, 4}", b: "{1, 2, 5, 6}", c: "{1, 2, 3, 4, 5, 6}", d: "{1, 2}" },
    correctAnswer: "c",
    points: 5,
    explanation: "A união (∪) de dois conjuntos contém todos os elementos que pertencem a pelo menos um dos conjuntos. Portanto, A ∪ B junta todos os elementos de A e B sem repetição."
  },
  {
    id: 2,
    question: "Sejam os conjuntos P = {a, b, c, d} e Q = {c, d, e, f}. Qual é o conjunto P ∩ Q (Intersecção)?",
    options: { a: "{a, b}", b: "{c, d}", c: "{e, f}", d: "{a, b, c, d, e, f}" },
    correctAnswer: "b",
    points: 5,
    explanation: "A intersecção (∩) de dois conjuntos é formada pelos elementos que são comuns a ambos os conjuntos. Neste caso, 'c' e 'd' estão tanto em P quanto em Q."
  },
  {
    id: 3,
    question: "Considere os conjuntos X = {10, 20, 30, 40} e Y = {30, 40, 50, 60}. Qual é o conjunto X - Y (Diferença)?",
    options: { a: "{50, 60}", b: "{30, 40}", c: "{10, 20, 50, 60}", d: "{10, 20}" },
    correctAnswer: "d",
    points: 5,
    explanation: "A diferença X - Y contém os elementos que estão em X mas não estão em Y. Removemos os elementos comuns (30 e 40) de X."
  },
  {
    id: 4,
    question: "Para que valor de 'k' a equação x² - 8x + k = 0 possui duas raízes reais e iguais (raiz dupla)?",
    options: { a: "k = 4", b: "k = 8", c: "k = 16", d: "k = -16" },
    correctAnswer: "c",
    points: 5,
    explanation: "Para ter uma raiz dupla, o discriminante (Δ) deve ser zero. Δ = b² - 4ac. Aqui, a=1, b=-8, c=k. Logo, (-8)² - 4(1)(k) = 0 => 64 - 4k = 0 => 4k = 64 => k = 16."
  },
  {
    id: 5,
    question: "Quais são as raízes da equação biquadrática x⁴ - 13x² + 36 = 0?",
    options: { a: "{-3, -2, 2, 3}", b: "{4, 9}", c: "{-9, -4, 4, 9}", d: "{2, 3}" },
    correctAnswer: "a",
    points: 5,
    explanation: "Fazendo y = x², temos y² - 13y + 36 = 0. As raízes para y são y=4 e y=9. Substituindo de volta: x²=4 nos dá x=±2, e x²=9 nos dá x=±3."
  },
  {
    id: 6,
    question: "Quantas raízes reais distintas possui a equação x⁴ + 5x² + 4 = 0?",
    options: { a: "Nenhuma", b: "Uma", c: "Duas", d: "Quatro" },
    correctAnswer: "a",
    points: 5,
    explanation: "Seja y = x². A equação torna-se y² + 5y + 4 = 0. As soluções para y são y=-1 e y=-4. Como x² não pode ser negativo no conjunto dos números reais, não há soluções reais."
  },
  {
    id: 7,
    question: "O produto da idade de dois irmãos é 96. Sabendo que o mais velho tem 4 anos a mais que o mais novo, qual a idade do mais novo?",
    options: { a: "6 anos", b: "8 anos", c: "10 anos", d: "12 anos" },
    correctAnswer: "b",
    points: 5,
    explanation: "Seja x a idade do mais novo. O mais velho tem x+4 anos. A equação é x(x+4) = 96, que se torna x² + 4x - 96 = 0. As raízes são 8 e -12. Como idade não pode ser negativa, a resposta é 8."
  },
  {
    id: 8,
    question: "A trajetória de uma bola arremessada é descrita pela função f(x) = -x² + 6x, onde f(x) é a altura. Qual a altura máxima atingida pela bola?",
    options: { a: "6 metros", b: "8 metros", c: "9 metros", d: "12 metros" },
    correctAnswer: "c",
    points: 5,
    explanation: "A altura máxima é o valor de y no vértice da parábola. O Yv é dado por -Δ / 4a. Δ = 6² - 4(-1)(0) = 36. Yv = -36 / (4 * -1) = 9."
  },
  {
    id: 9,
    question: "Qual é o ponto em que o gráfico da função exponencial f(x) = 3^x - 5 corta o eixo y?",
    options: { a: "(0, 1)", b: "(0, -2)", c: "(0, -4)", d: "(1, -2)" },
    correctAnswer: "c",
    points: 5,
    explanation: "O gráfico corta o eixo y quando x=0. Substituindo x=0 na função: f(0) = 3^0 - 5. Como 3^0 = 1, temos f(0) = 1 - 5 = -4. O ponto é (0, -4)."
  },
  {
    id: 10,
    question: "Qual é o conjunto imagem da função f(x) = 5^x + 2?",
    options: { a: "y > 0", b: "y < 2", c: "y > 2", d: "Todos os reais" },
    correctAnswer: "c",
    points: 5,
    explanation: "A função exponencial 5^x é sempre positiva (maior que zero). Somando 2, o resultado será sempre maior que 2. Portanto, a imagem é o conjunto de todos os y tais que y > 2."
  },
  {
    id: 11,
    question: "Qual é o valor de log₃ 81?",
    options: { a: "3", b: "4", c: "9", d: "27" },
    correctAnswer: "b",
    points: 5,
    explanation: "O logaritmo log₃ 81 pergunta: 'A que potência devemos elevar 3 para obter 81?'. Como 3⁴ = 81, o valor do logaritmo é 4."
  },
  {
    id: 12,
    question: "Resolva a equação log₂(x + 3) = 4.",
    options: { a: "x = 5", b: "x = 11", c: "x = 13", d: "x = 1" },
    correctAnswer: "c",
    points: 5,
    explanation: "Pela definição de logaritmo, se logₐ b = c, então a^c = b. Aplicando isso, temos 2⁴ = x + 3. Isso significa 16 = x + 3. Subtraindo 3, obtemos x = 13."
  },
  {
    id: 13,
    question: "Em uma turma de 25 alunos, as notas em um teste foram tabuladas. 5 alunos tiraram nota 8. Qual a frequência relativa percentual da nota 8?",
    options: { a: "5%", b: "15%", c: "20%", d: "25%" },
    correctAnswer: "c",
    points: 5,
    explanation: "A frequência relativa é a frequência absoluta (5) dividida pelo total de observações (25), que é 5/25 = 0.2. Para obter a frequência percentual, multiplicamos por 100: 0.2 * 100 = 20%."
  },
  {
    id: 14,
    question: "A tabela mostra a distribuição de idades em um grupo: Idade 10 (Freq: 5), Idade 11 (Freq: 9), Idade 12 (Freq: 6). Qual a frequência acumulada para a idade 11?",
    options: { a: "5", b: "9", c: "14", d: "20" },
    correctAnswer: "c",
    points: 5,
    explanation: "A frequência acumulada até um ponto é a soma das frequências absolutas até aquele ponto. Para a idade 11, somamos a frequência da idade 10 (5) com a da idade 11 (9), resultando em 5 + 9 = 14."
  },
  {
    id: 15,
    question: "Numa pesquisa sobre o número de irmãos, obteve-se os seguintes dados: 0, 1, 1, 1, 2, 2, 3. Qual é a frequência absoluta do valor 1?",
    options: { a: "1", b: "2", c: "3", d: "4" },
    correctAnswer: "c",
    points: 5,
    explanation: "A frequência absoluta de um valor é simplesmente a contagem de quantas vezes esse valor aparece no conjunto de dados. O número 1 aparece 3 vezes."
  },
  {
    id: 16,
    question: "Na equação paramétrica x² - (m-2)x + 9 = 0, a soma das raízes é 5. Qual o valor de 'm'?",
    options: { a: "m = 3", b: "m = 5", c: "m = 7", d: "m = 9" },
    correctAnswer: "c",
    points: 5,
    explanation: "A soma das raízes de uma equação ax² + bx + c = 0 é -b/a. Neste caso, a=1 e b=-(m-2). A soma é -(-(m-2))/1 = m-2. Se a soma é 5, então m-2 = 5, o que implica m = 7."
  },
  {
    id: 17,
    question: "Quais são os zeros da função f(x) = x² - 2x - 15?",
    options: { a: "x=-3 e x=5", b: "x=3 e x=-5", c: "x=3 e x=5", d: "x=-3 e x=-5" },
    correctAnswer: "a",
    points: 5,
    explanation: "Para encontrar os zeros, igualamos f(x) a 0: x² - 2x - 15 = 0. Usando a fórmula de Bhaskara, as raízes são x=5 e x=-3."
  },
  {
    id: 18,
    question: "Resolva a equação exponencial 5^(2x-1) = 125.",
    options: { a: "x = 1", b: "x = 2", c: "x = 3/2", d: "x = 4" },
    correctAnswer: "b",
    points: 5,
    explanation: "Podemos reescrever 125 como 5³. A equação se torna 5^(2x-1) = 5³. Igualando os expoentes: 2x - 1 = 3. 2x = 4. Portanto, x = 2."
  },
  {
    id: 19,
    question: "O domínio da função logarítmica f(x) = log(x - 4) é:",
    options: { a: "x > 0", b: "x < 4", c: "x > 4", d: "Todos os reais" },
    correctAnswer: "c",
    points: 5,
    explanation: "O logaritmando (o valor dentro do logaritmo) deve ser estritamente positivo. Portanto, x - 4 > 0, o que significa que x > 4."
  },
  {
    id: 20,
    question: "Um capital de R$1000 é aplicado a juros compostos com uma taxa de 10% ao ano. A função que descreve o montante M em função do tempo t (em anos) é M(t)=1000(1.1)^t. Qual será o montante após 2 anos?",
    options: { a: "R$1100", b: "R$1200", c: "R$1210", d: "R$2000" },
    correctAnswer: "c",
    points: 5,
    explanation: "Substituímos t=2 na função: M(2) = 1000 * (1.1)². Como (1.1)² = 1.21, o montante será 1000 * 1.21 = R$1210."
  }
];
