import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';

export interface SecaoCapitulo {
  subtitulo: string;
  paragrafos: string[];
  exemplo?: string;
}

export interface AulaItem {
  id: number;
  cursoId: number;
  titulo: string;
  descricao: string;
  conteudo: SecaoCapitulo[];
  concluida: boolean;
  bloqueada: boolean;
}

interface ProgressoAula {
  id: number;
  concluida: boolean;
  bloqueada: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AulasService {

  private authService = inject(AuthService);

  // Nova chave para não recuperar o progresso antigo incorreto.
  private readonly chaveProgresso = 'brainexus_progresso_v2_';

  private emailAtual: string | null = null;

  private aulas: AulaItem[] = [

    {
      id: 1,
      cursoId: 1,
      titulo: 'Introdução à Matemática',
      descricao: 'Conheça os conceitos fundamentais da matemática e sua importância no cotidiano.',
      concluida: false,
      bloqueada: false,

      conteudo: [
        {
          subtitulo: '1. O que é Matemática?',
          paragrafos: [
            'A Matemática é uma ciência que estuda números, formas, estruturas, padrões e relações. Ela permite compreender situações, resolver problemas e desenvolver o raciocínio lógico.',
            'Está presente em diversas atividades do cotidiano, desde calcular preços em uma compra até desenvolver tecnologias complexas.'
          ]
        },
        {
          subtitulo: '2. A importância da Matemática',
          paragrafos: [
            'O conhecimento matemático é fundamental em áreas como engenharia, programação, economia, arquitetura e ciências.',
            'Além de suas aplicações práticas, estudar Matemática ajuda a desenvolver a capacidade de análise, organização e resolução de problemas.'
          ]
        },
        {
          subtitulo: '3. Principais áreas da Matemática',
          paragrafos: [
            'A Matemática possui diferentes áreas de estudo. Entre elas estão a aritmética, a álgebra, a geometria, a estatística e a matemática financeira.',
            'Cada uma dessas áreas apresenta ferramentas e conceitos utilizados para compreender diferentes tipos de problemas.'
          ]
        },
        {
          subtitulo: '4. Conclusão',
          paragrafos: [
            'Compreender os fundamentos da Matemática é o primeiro passo para avançar em conteúdos mais complexos. Nos próximos capítulos, estudaremos operações e conceitos que servirão de base para novos conhecimentos.'
          ]
        }
      ]
    },

    {
      id: 2,
      cursoId: 1,
      titulo: 'Operações fundamentais',
      descricao: 'Aprenda a trabalhar com adição, subtração, multiplicação e divisão.',
      concluida: false,
      bloqueada: true,

      conteudo: [
        {
          subtitulo: '1. Introdução às operações',
          paragrafos: [
            'As operações fundamentais são a base da aritmética. Elas permitem realizar cálculos e resolver problemas envolvendo quantidades.',
            'As quatro operações principais são adição, subtração, multiplicação e divisão.'
          ]
        },
        {
          subtitulo: '2. Adição',
          paragrafos: [
            'A adição é utilizada para juntar ou acrescentar quantidades. Seu símbolo é o sinal de mais (+).'
          ],
          exemplo: 'Exemplo: 5 + 3 = 8. Ao juntar cinco unidades com mais três unidades, obtemos oito unidades.'
        },
        {
          subtitulo: '3. Subtração',
          paragrafos: [
            'A subtração representa a retirada ou comparação de quantidades. Seu símbolo é o sinal de menos (-).'
          ],
          exemplo: 'Exemplo: 10 - 4 = 6. Ao retirar quatro unidades de dez, restam seis unidades.'
        },
        {
          subtitulo: '4. Multiplicação',
          paragrafos: [
            'A multiplicação pode ser entendida como uma adição repetida. Seu símbolo mais comum é o sinal de vezes (×).'
          ],
          exemplo: 'Exemplo: 4 × 3 = 12. Isso representa somar o número quatro três vezes: 4 + 4 + 4 = 12.'
        },
        {
          subtitulo: '5. Divisão',
          paragrafos: [
            'A divisão é utilizada para repartir uma quantidade em partes iguais. Seu símbolo é o sinal de divisão (÷).'
          ],
          exemplo: 'Exemplo: 12 ÷ 3 = 4. Ao dividir doze unidades em três grupos iguais, cada grupo terá quatro unidades.'
        },
        {
          subtitulo: '6. Conclusão',
          paragrafos: [
            'As quatro operações fundamentais são utilizadas em praticamente todos os cálculos matemáticos. Dominar esses conceitos é essencial para avançar nos estudos.'
          ]
        }
      ]
    },

    {
      id: 3,
      cursoId: 1,
      titulo: 'Introdução às frações',
      descricao: 'Entenda o conceito de frações e suas principais aplicações.',
      concluida: false,
      bloqueada: true,

      conteudo: [
        {
          subtitulo: '1. O que são frações?',
          paragrafos: [
            'Uma fração representa uma parte de um todo. Ela é utilizada quando uma quantidade é dividida em partes iguais.'
          ],
          exemplo: 'Exemplo: 1/2 representa uma parte de um total dividido em duas partes iguais.'
        },
        {
          subtitulo: '2. Elementos de uma fração',
          paragrafos: [
            'Uma fração possui dois elementos principais: numerador e denominador.',
            'O numerador indica quantas partes estão sendo consideradas. O denominador indica em quantas partes iguais o todo foi dividido.'
          ]
        },
        {
          subtitulo: '3. Aplicações',
          paragrafos: [
            'As frações aparecem em situações cotidianas, como dividir uma pizza, medir ingredientes em uma receita ou calcular partes de uma quantidade.'
          ]
        }
      ]
    },
    {
      id: 4, cursoId: 2,
      titulo: 'Introdução à arquitetura de computadores',
      descricao: 'Conheça os componentes e a organização básica de um computador.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é arquitetura de computadores?',
          paragrafos: [
            'A arquitetura de computadores estuda a estrutura e o funcionamento dos sistemas computacionais. Ela descreve como os componentes de hardware trabalham juntos para executar programas e processar informações.',
            'Essa organização envolve processador, memória, dispositivos de entrada e saída e os caminhos utilizados para transmitir dados.'
          ]
        },
        {
          subtitulo: '2. Principais componentes',
          paragrafos: [
            'O processador, também chamado de CPU, executa instruções e coordena operações. A memória RAM armazena temporariamente os dados e programas em uso, enquanto o armazenamento mantém arquivos mesmo após o computador ser desligado.',
            'Dispositivos de entrada, como teclado e mouse, permitem enviar informações ao computador. Já os dispositivos de saída, como monitores e impressoras, apresentam os resultados do processamento.'
          ]
        },
        {
          subtitulo: '3. Hardware e software',
          paragrafos: [
            'Hardware corresponde às partes físicas do computador, como placas, cabos, processadores e unidades de armazenamento. Software representa os programas e instruções que orientam o funcionamento desses componentes.',
            'Os dois elementos dependem um do outro: o hardware fornece os recursos físicos, enquanto o software determina quais tarefas serão executadas.'
          ]
        }
      ]
    },
    {
      id: 5, cursoId: 2,
      titulo: 'Sistemas digitais e representação de dados',
      descricao: 'Entenda como computadores representam números e informações.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Sistemas de numeração',
          paragrafos: [
            'Os computadores utilizam principalmente o sistema binário, que possui apenas dois símbolos: 0 e 1. Cada posição representa uma potência de dois, permitindo representar diferentes valores numéricos.',
            'Também são utilizados os sistemas decimal, hexadecimal e octal. O hexadecimal, por exemplo, facilita a representação compacta de valores binários.'
          ]
        },
        {
          subtitulo: '2. Bits e bytes',
          paragrafos: [
            'O bit é a menor unidade de informação digital e pode assumir o valor zero ou um. Um conjunto de oito bits forma um byte, unidade frequentemente utilizada para representar caracteres e medir dados.',
            'Arquivos, imagens, vídeos e programas são armazenados como sequências de bits. A quantidade de informação determina o espaço necessário no armazenamento.'
          ]
        },
        {
          subtitulo: '3. Representação de informações',
          paragrafos: [
            'Além de números, computadores precisam representar textos, imagens, sons e outros tipos de informação. Para isso, utilizam padrões de codificação que associam sequências binárias a símbolos e dados.',
            'Padrões como ASCII e Unicode permitem representar caracteres. Imagens e sons também são convertidos em dados digitais para que possam ser armazenados e processados.'
          ]
        }
      ]
    },
    {
      id: 6, cursoId: 2,
      titulo: 'Processadores e circuitos lógicos',
      descricao: 'Conheça o funcionamento da CPU e os fundamentos dos circuitos digitais.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Funcionamento do processador',
          paragrafos: [
            'A CPU é responsável por interpretar e executar instruções dos programas. Seu funcionamento envolve buscar instruções na memória, decodificá-las e realizar as operações solicitadas.',
            'Registradores armazenam temporariamente informações utilizadas durante o processamento. A unidade de controle coordena as operações, enquanto a unidade lógica e aritmética realiza cálculos e comparações.'
          ]
        },
        {
          subtitulo: '2. Portas lógicas',
          paragrafos: [
            'Portas lógicas são componentes fundamentais dos circuitos digitais. Elas recebem valores binários e produzem resultados de acordo com regras da lógica booleana.',
            'Entre as portas mais conhecidas estão AND, OR e NOT. Também existem NAND, NOR, XOR e XNOR, utilizadas na construção de circuitos mais complexos.'
          ]
        },
        {
          subtitulo: '3. Organização e desempenho',
          paragrafos: [
            'O desempenho de um processador depende de fatores como frequência de operação, quantidade de núcleos, arquitetura e eficiência na execução de instruções.',
            'A comunicação entre CPU, memória e outros componentes também influencia o desempenho geral. Por isso, a arquitetura precisa equilibrar processamento, armazenamento e transferência de dados.'
          ]
        }
      ]
    },

    // ==========================================
    // PROGRAMAÇÃO - CURSO 3
    // ==========================================

    {
      id: 7, cursoId: 3,
      titulo: 'Fundamentos da programação',
      descricao: 'Conheça os conceitos essenciais para começar a desenvolver programas.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é programação?',
          paragrafos: [
            'Programar é escrever instruções que orientam um computador a realizar determinadas tarefas. Essas instruções são organizadas por meio de linguagens de programação e transformadas em operações executáveis.',
            'A programação está presente em sites, aplicativos, sistemas empresariais, jogos, dispositivos inteligentes e diversas outras tecnologias.'
          ]
        },
        {
          subtitulo: '2. Algoritmos',
          paragrafos: [
            'Um algoritmo é uma sequência organizada de passos utilizada para resolver um problema ou executar uma tarefa. Ele deve apresentar uma lógica clara, com início, processamento e resultado esperado.',
            'Antes de escrever um programa, é comum planejar o algoritmo para compreender o problema e definir uma solução. Essa etapa ajuda a evitar erros e organizar o desenvolvimento.'
          ]
        },
        {
          subtitulo: '3. Linguagens de programação',
          paragrafos: [
            'As linguagens de programação fornecem regras e estruturas para escrever instruções. Python, Java, JavaScript e C são exemplos de linguagens utilizadas em diferentes contextos.',
            'Cada linguagem possui características próprias, mas muitas compartilham conceitos como variáveis, condições, repetições e funções.'
          ]
        }
      ]
    },
    {
      id: 8, cursoId: 3,
      titulo: 'Variáveis, condições e repetições',
      descricao: 'Aprenda como os programas armazenam dados e controlam sua execução.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Variáveis e tipos de dados',
          paragrafos: [
            'Uma variável é um espaço identificado utilizado para armazenar um valor durante a execução de um programa. Esse valor pode mudar conforme as operações realizadas.',
            'Os tipos de dados definem a natureza da informação armazenada. Entre os tipos comuns estão números inteiros, números decimais, textos e valores booleanos, que representam verdadeiro ou falso.'
          ]
        },
        {
          subtitulo: '2. Estruturas condicionais',
          paragrafos: [
            'Estruturas condicionais permitem que um programa escolha diferentes caminhos de execução de acordo com uma condição. A estrutura if e suas alternativas são exemplos desse recurso.',
            'Com condições, um sistema pode verificar informações, validar dados e executar ações diferentes conforme a situação encontrada.'
          ]
        },
        {
          subtitulo: '3. Estruturas de repetição',
          paragrafos: [
            'As estruturas de repetição permitem executar um conjunto de instruções várias vezes. Elas são úteis quando uma tarefa precisa ser realizada para diferentes elementos ou enquanto uma condição for verdadeira.',
            'Laços como for e while ajudam a reduzir a repetição de código e tornam os programas mais organizados.'
          ]
        }
      ]
    },
    {
      id: 9, cursoId: 3,
      titulo: 'Funções e organização de código',
      descricao: 'Entenda como dividir programas em partes menores e reutilizáveis.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que são funções?',
          paragrafos: [
            'Funções são blocos de código criados para executar tarefas específicas. Elas podem receber informações, realizar operações e retornar resultados.',
            'Ao utilizar funções, o programador evita repetir instruções e consegue dividir um problema grande em partes menores.'
          ]
        },
        {
          subtitulo: '2. Parâmetros e retornos',
          paragrafos: [
            'Parâmetros são informações recebidas por uma função para que ela possa realizar seu trabalho. Eles permitem utilizar a mesma função com diferentes valores.',
            'O retorno representa o resultado produzido pela função. Esse valor pode ser utilizado em outras partes do programa, permitindo combinar diferentes operações.'
          ]
        },
        {
          subtitulo: '3. Organização e manutenção',
          paragrafos: [
            'Organizar o código em funções e módulos facilita a leitura, a manutenção e a identificação de problemas. Cada parte pode ficar responsável por uma tarefa bem definida.',
            'Um código organizado também favorece o reaproveitamento de soluções e facilita o trabalho em equipe durante o desenvolvimento de sistemas.'
          ]
        }
      ]
    },

    // ==========================================
    // TEORIA DA COMPUTAÇÃO - CURSO 4
    // ==========================================

    {
      id: 10, cursoId: 4,
      titulo: 'Fundamentos da teoria da computação',
      descricao: 'Conheça os conceitos matemáticos que fundamentam a computação.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é teoria da computação?',
          paragrafos: [
            'A teoria da computação é uma área da ciência da computação que estuda os fundamentos matemáticos dos processos computacionais. Ela investiga quais problemas podem ser resolvidos por algoritmos e quais são os limites desses processos.',
            'Seus conceitos ajudam a compreender a capacidade dos computadores e a natureza dos problemas que podem ser automatizados.'
          ]
        },
        {
          subtitulo: '2. Problemas e algoritmos',
          paragrafos: [
            'Um problema computacional descreve uma tarefa que pode ser resolvida por meio de um procedimento definido. Um algoritmo apresenta uma sequência finita de instruções para encontrar uma solução.',
            'Nem todo problema possui uma solução algorítmica conhecida. A teoria da computação procura classificar esses problemas e compreender suas propriedades.'
          ]
        },
        {
          subtitulo: '3. Modelos computacionais',
          paragrafos: [
            'Modelos computacionais são representações abstratas utilizadas para estudar como a informação pode ser processada. Eles permitem analisar a execução de procedimentos sem depender de um computador físico específico.',
            'Autômatos finitos, máquinas de Turing e gramáticas formais são exemplos de modelos importantes nessa área.'
          ]
        }
      ]
    },
    {
      id: 11, cursoId: 4,
      titulo: 'Autômatos e linguagens formais',
      descricao: 'Estude máquinas abstratas e a representação formal de linguagens.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Linguagens formais',
          paragrafos: [
            'Uma linguagem formal é um conjunto de sequências formadas a partir de um alfabeto definido. Essas sequências seguem regras específicas que determinam quais combinações são válidas.',
            'Linguagens formais são utilizadas em compiladores, processamento de textos, validação de padrões e construção de linguagens de programação.'
          ]
        },
        {
          subtitulo: '2. Autômatos finitos',
          paragrafos: [
            'Um autômato finito é um modelo matemático que possui um conjunto limitado de estados e transições. Ele lê símbolos de uma entrada e muda de estado conforme regras estabelecidas.',
            'Esse modelo pode reconhecer padrões simples, como determinadas sequências de caracteres, e é utilizado em analisadores léxicos e sistemas de validação.'
          ]
        },
        {
          subtitulo: '3. Gramáticas e expressões regulares',
          paragrafos: [
            'Gramáticas formais descrevem como sequências válidas de uma linguagem podem ser construídas. Elas utilizam regras de produção para definir a estrutura das expressões.',
            'Expressões regulares são uma ferramenta prática para identificar padrões em textos, como formatos de e-mail, números e combinações específicas de caracteres.'
          ]
        }
      ]
    },
    {
      id: 12, cursoId: 4,
      titulo: 'Computabilidade e complexidade',
      descricao: 'Compreenda os limites dos algoritmos e o custo de resolver problemas.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Computabilidade',
          paragrafos: [
            'A computabilidade investiga quais problemas podem ser resolvidos por um algoritmo. Um problema é considerado computável quando existe um procedimento efetivo capaz de produzir uma resposta para todas as entradas válidas.',
            'Existem problemas que não podem ser resolvidos por algoritmos gerais. O estudo desses limites é fundamental para compreender o alcance da computação.'
          ]
        },
        {
          subtitulo: '2. Máquina de Turing',
          paragrafos: [
            'A máquina de Turing é um modelo abstrato utilizado para estudar a computação. Ela possui uma fita de armazenamento, um mecanismo de leitura e escrita e um conjunto de regras de transição.',
            'Mesmo sendo um modelo teórico, ela permite representar formalmente procedimentos computacionais e estudar o que pode ou não ser calculado.'
          ]
        },
        {
          subtitulo: '3. Complexidade computacional',
          paragrafos: [
            'A complexidade computacional estuda os recursos necessários para resolver problemas, principalmente tempo de processamento e espaço de memória.',
            'A análise de complexidade permite comparar algoritmos e compreender como o custo de execução cresce conforme aumenta o tamanho da entrada.'
          ]
        }
      ]
    },

    // ==========================================
    // INGLÊS - CURSO 5
    // ==========================================

    {
      id: 13, cursoId: 5,
      titulo: 'Fundamentos da língua inglesa',
      descricao: 'Aprenda estruturas básicas para compreender e formar frases em inglês.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O alfabeto e a pronúncia',
          paragrafos: [
            'O inglês utiliza o alfabeto latino com 26 letras. Apesar de muitas letras serem semelhantes às do português, sua pronúncia pode apresentar diferenças importantes.',
            'Conhecer os sons das letras e algumas combinações frequentes ajuda a desenvolver a leitura, a compreensão oral e a comunicação.'
          ]
        },
        {
          subtitulo: '2. Pronomes pessoais',
          paragrafos: [
            'Os pronomes pessoais substituem nomes de pessoas ou coisas. Em inglês, os principais são I, you, he, she, it, we e they.',
            'Esses pronomes normalmente aparecem antes do verbo e indicam quem realiza a ação. Seu uso correto é essencial para construir frases.'
          ]
        },
        {
          subtitulo: '3. Verbo to be',
          paragrafos: [
            'O verbo to be pode expressar ideias de ser ou estar. Suas formas principais no presente são am, is e are, utilizadas de acordo com o sujeito.',
            'Ele aparece em apresentações pessoais, descrições, informações sobre localização e diversas outras situações cotidianas.'
          ]
        }
      ]
    },
    {
      id: 14, cursoId: 5,
      titulo: 'Vocabulário e construção de frases',
      descricao: 'Amplie seu vocabulário e aprenda a organizar frases em inglês.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Substantivos e artigos',
          paragrafos: [
            'Substantivos nomeiam pessoas, lugares, objetos, animais e ideias. Em inglês, podem ser utilizados com artigos como a, an e the.',
            'Os artigos a e an geralmente acompanham substantivos contáveis no singular e correspondem à ideia de um ou uma. The é utilizado quando o referente é específico ou conhecido.'
          ]
        },
        {
          subtitulo: '2. Adjetivos e descrições',
          paragrafos: [
            'Adjetivos são palavras utilizadas para descrever características de pessoas, objetos e lugares. Em inglês, normalmente aparecem antes do substantivo.',
            'Palavras como beautiful, large, small e interesting permitem acrescentar detalhes e tornar a comunicação mais precisa.'
          ]
        },
        {
          subtitulo: '3. Formação de frases',
          paragrafos: [
            'A estrutura básica de muitas frases afirmativas em inglês segue a ordem sujeito, verbo e complemento. Essa organização é importante para transmitir informações com clareza.',
            'A posição das palavras pode ser diferente do português. Por isso, compreender a estrutura da frase ajuda a evitar traduções literais inadequadas.'
          ]
        }
      ]
    },
    {
      id: 15, cursoId: 5,
      titulo: 'Tempos verbais e comunicação',
      descricao: 'Conheça tempos verbais básicos e situações comuns de comunicação.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Simple Present',
          paragrafos: [
            'O Simple Present é utilizado para falar de hábitos, rotinas, fatos e situações consideradas permanentes. É um dos tempos verbais mais frequentes da língua inglesa.',
            'Na terceira pessoa do singular, o verbo geralmente recebe a terminação s ou es. Nas demais pessoas, utiliza-se normalmente sua forma básica.'
          ]
        },
        {
          subtitulo: '2. Present Continuous',
          paragrafos: [
            'O Present Continuous descreve ações que estão acontecendo no momento da fala ou situações temporárias. Sua formação utiliza o verbo to be acompanhado do verbo principal com terminação ing.',
            'Esse tempo verbal ajuda a diferenciar hábitos e rotinas de ações que estão ocorrendo atualmente.'
          ]
        },
        {
          subtitulo: '3. Comunicação cotidiana',
          paragrafos: [
            'A comunicação cotidiana envolve cumprimentos, apresentações, pedidos, agradecimentos e perguntas. Expressões como hello, good morning, please e thank you são muito utilizadas.',
            'Conhecer essas expressões e compreender perguntas comuns facilita interações em viagens, estudos, ambientes profissionais e conversas pela internet.'
          ]
        }
      ]
    },

    // ==========================================
    // INTELIGÊNCIA ARTIFICIAL - CURSO 6
    // ==========================================

    {
      id: 16, cursoId: 6,
      titulo: 'Introdução à inteligência artificial',
      descricao: 'Entenda o que é inteligência artificial e onde ela está presente.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é inteligência artificial?',
          paragrafos: [
            'Inteligência Artificial, ou IA, é uma área da computação dedicada ao desenvolvimento de sistemas capazes de realizar tarefas que normalmente exigem capacidades associadas à inteligência humana.',
            'Essas tarefas podem envolver reconhecimento de padrões, compreensão de linguagem, classificação de informações, planejamento e apoio à tomada de decisões.'
          ]
        },
        {
          subtitulo: '2. Aplicações da IA',
          paragrafos: [
            'A inteligência artificial está presente em assistentes virtuais, sistemas de recomendação, reconhecimento facial, tradução automática e ferramentas de análise de dados.',
            'Em diferentes setores, ela pode auxiliar profissionais, automatizar processos e identificar informações relevantes em grandes conjuntos de dados.'
          ]
        },
        {
          subtitulo: '3. Tipos de inteligência artificial',
          paragrafos: [
            'A maior parte das aplicações atuais é classificada como IA estreita, desenvolvida para executar tarefas específicas dentro de determinados limites.',
            'A ideia de uma inteligência artificial geral, capaz de realizar uma ampla variedade de tarefas intelectuais, permanece um objetivo de pesquisa e não corresponde às ferramentas comuns disponíveis atualmente.'
          ]
        }
      ]
    },
    {
      id: 17, cursoId: 6,
      titulo: 'Aprendizado de máquina',
      descricao: 'Conheça os fundamentos do Machine Learning e seus principais métodos.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é Machine Learning?',
          paragrafos: [
            'Machine Learning, ou aprendizado de máquina, é uma área da inteligência artificial em que sistemas identificam padrões em dados para realizar previsões ou tomar decisões.',
            'Em vez de depender exclusivamente de regras programadas manualmente, esses sistemas ajustam seus modelos a partir de exemplos e informações disponíveis.'
          ]
        },
        {
          subtitulo: '2. Aprendizado supervisionado e não supervisionado',
          paragrafos: [
            'No aprendizado supervisionado, o modelo recebe exemplos acompanhados das respostas esperadas. Ele aprende relações entre os dados de entrada e os resultados conhecidos.',
            'No aprendizado não supervisionado, os dados não possuem respostas previamente indicadas. O sistema procura estruturas, grupos e padrões presentes nas informações.'
          ]
        },
        {
          subtitulo: '3. Treinamento e avaliação',
          paragrafos: [
            'O treinamento é o processo no qual um modelo ajusta seus parâmetros utilizando dados. Depois dessa etapa, ele precisa ser avaliado com informações que permitam verificar sua capacidade de generalização.',
            'A avaliação ajuda a identificar problemas como erros frequentes, excesso de adaptação aos dados de treinamento e desempenho insuficiente em situações novas.'
          ]
        }
      ]
    },
    {
      id: 18, cursoId: 6,
      titulo: 'Redes neurais e IA generativa',
      descricao: 'Explore redes neurais, modelos de linguagem e geração de conteúdo.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Redes neurais artificiais',
          paragrafos: [
            'Redes neurais artificiais são modelos computacionais inspirados de forma simplificada no funcionamento de redes de neurônios biológicos. Elas são formadas por unidades conectadas que processam informações.',
            'Durante o treinamento, os parâmetros dessas conexões são ajustados para que a rede aprenda padrões presentes nos dados.'
          ]
        },
        {
          subtitulo: '2. Aprendizado profundo',
          paragrafos: [
            'Deep Learning, ou aprendizado profundo, utiliza redes neurais com várias camadas de processamento. Essas camadas permitem aprender representações cada vez mais complexas dos dados.',
            'Essa abordagem é utilizada em reconhecimento de imagens, processamento de áudio, tradução automática e diversas outras aplicações.'
          ]
        },
        {
          subtitulo: '3. Inteligência artificial generativa',
          paragrafos: [
            'A IA generativa utiliza modelos capazes de produzir novos conteúdos, como textos, imagens, áudios e códigos, a partir de padrões aprendidos durante o treinamento.',
            'Modelos de linguagem podem gerar respostas e auxiliar em tarefas de escrita e programação. Entretanto, suas respostas precisam ser verificadas, pois podem apresentar erros ou informações inventadas.'
          ]
        }
      ]
    },

    // ==========================================
    // ENGENHARIA DE SOFTWARE - CURSO 7
    // ==========================================

    {
      id: 19, cursoId: 7,
      titulo: 'Fundamentos da engenharia de software',
      descricao: 'Entenda como sistemas são planejados, desenvolvidos e mantidos.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é engenharia de software?',
          paragrafos: [
            'A engenharia de software aplica métodos, técnicas e processos ao desenvolvimento de sistemas. Seu objetivo é produzir soluções confiáveis, organizadas e adequadas às necessidades dos usuários.',
            'Ela envolve atividades que vão além da programação, incluindo planejamento, levantamento de requisitos, testes, documentação e manutenção.'
          ]
        },
        {
          subtitulo: '2. Ciclo de vida do software',
          paragrafos: [
            'O ciclo de vida do software representa as etapas envolvidas na criação e evolução de um sistema. Essas etapas podem incluir análise, projeto, implementação, testes, implantação e manutenção.',
            'A organização dessas atividades ajuda a controlar prazos, recursos e qualidade durante o desenvolvimento.'
          ]
        },
        {
          subtitulo: '3. Qualidade de software',
          paragrafos: [
            'A qualidade de software está relacionada a características como confiabilidade, segurança, desempenho, usabilidade e facilidade de manutenção.',
            'Um sistema de qualidade não deve apenas funcionar corretamente, mas também atender às necessidades dos usuários e apresentar comportamento consistente.'
          ]
        }
      ]
    },
    {
      id: 20, cursoId: 7,
      titulo: 'Requisitos, modelagem e UML',
      descricao: 'Aprenda a identificar necessidades e representar sistemas antes da implementação.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Levantamento de requisitos',
          paragrafos: [
            'Requisitos descrevem o que um sistema deve fazer e quais condições precisa atender. Eles são identificados a partir das necessidades dos usuários e das regras do negócio.',
            'Requisitos funcionais descrevem serviços e funcionalidades. Requisitos não funcionais especificam características como desempenho, segurança e disponibilidade.'
          ]
        },
        {
          subtitulo: '2. Modelagem de sistemas',
          paragrafos: [
            'A modelagem representa visualmente a estrutura e o comportamento de um sistema antes ou durante sua implementação. Ela facilita a comunicação entre desenvolvedores, clientes e demais envolvidos.',
            'Diagramas ajudam a organizar informações, identificar componentes e compreender como diferentes partes do sistema se relacionam.'
          ]
        },
        {
          subtitulo: '3. Introdução à UML',
          paragrafos: [
            'UML é a Linguagem de Modelagem Unificada, utilizada para representar sistemas por meio de diagramas padronizados.',
            'Entre seus diagramas estão o de casos de uso, que apresenta as interações dos usuários com o sistema, e o de classes, que representa estruturas e relacionamentos entre classes.'
          ]
        }
      ]
    },
    {
      id: 21, cursoId: 7,
      titulo: 'Testes, manutenção e metodologias',
      descricao: 'Conheça práticas para verificar, melhorar e evoluir sistemas.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Testes de software',
          paragrafos: [
            'Os testes de software verificam se um sistema apresenta o comportamento esperado. Eles ajudam a encontrar falhas antes que o produto seja disponibilizado aos usuários.',
            'Testes unitários verificam partes isoladas do código, enquanto testes de integração analisam a comunicação entre componentes. Testes de sistema avaliam o funcionamento da solução como um todo.'
          ]
        },
        {
          subtitulo: '2. Manutenção de software',
          paragrafos: [
            'A manutenção envolve alterações realizadas depois da entrega de um sistema. Ela pode corrigir defeitos, adaptar o software a novas condições ou adicionar funcionalidades.',
            'Um código organizado, documentado e testado facilita a manutenção e reduz os riscos de alterações futuras.'
          ]
        },
        {
          subtitulo: '3. Metodologias de desenvolvimento',
          paragrafos: [
            'Metodologias de desenvolvimento organizam o trabalho das equipes e definem como as atividades serão planejadas e executadas.',
            'Métodos ágeis, como Scrum e Kanban, valorizam a colaboração, a entrega contínua de resultados e a adaptação a mudanças durante o projeto.'
          ]
        }
      ]
    },

    // ==========================================
    // BANCO DE DADOS - CURSO 8
    // ==========================================

    {
      id: 22, cursoId: 8,
      titulo: 'Introdução a bancos de dados',
      descricao: 'Conheça os conceitos de armazenamento e organização de informações.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é um banco de dados?',
          paragrafos: [
            'Um banco de dados é uma coleção organizada de informações que permite armazenar, consultar e atualizar dados de maneira estruturada.',
            'Bancos de dados são utilizados em sistemas comerciais, plataformas educacionais, aplicativos, sites e praticamente qualquer aplicação que precise manter informações.'
          ]
        },
        {
          subtitulo: '2. SGBD',
          paragrafos: [
            'Um Sistema de Gerenciamento de Banco de Dados, ou SGBD, é um software responsável por administrar os dados armazenados. Ele oferece recursos para criação, consulta, atualização, segurança e controle de acesso.',
            'MySQL, PostgreSQL, SQL Server e Oracle Database são exemplos de sistemas de gerenciamento de bancos de dados.'
          ]
        },
        {
          subtitulo: '3. Organização de dados',
          paragrafos: [
            'Em bancos de dados relacionais, as informações são organizadas em tabelas formadas por linhas e colunas. Cada tabela representa uma estrutura de dados específica.',
            'Essa organização facilita a consulta e o relacionamento entre informações, reduzindo duplicações e melhorando a consistência dos dados.'
          ]
        }
      ]
    },
    {
      id: 23, cursoId: 8,
      titulo: 'Modelagem e relacionamentos',
      descricao: 'Aprenda a estruturar tabelas e estabelecer relações entre informações.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Entidades e atributos',
          paragrafos: [
            'Na modelagem de dados, uma entidade representa algo sobre o qual o sistema precisa armazenar informações, como aluno, curso ou produto.',
            'Atributos são as características dessas entidades. Uma entidade aluno, por exemplo, pode possuir nome, e-mail, data de nascimento e matrícula.'
          ]
        },
        {
          subtitulo: '2. Chaves primárias e estrangeiras',
          paragrafos: [
            'A chave primária identifica de maneira única cada registro de uma tabela. Ela impede que dois registros sejam identificados pelo mesmo valor de referência.',
            'A chave estrangeira estabelece uma ligação com a chave de outra tabela. Esse mecanismo permite representar relacionamentos e manter a integridade referencial.'
          ]
        },
        {
          subtitulo: '3. Relacionamentos e normalização',
          paragrafos: [
            'Relacionamentos descrevem como os registros de diferentes tabelas se conectam. Os mais comuns são um para um, um para muitos e muitos para muitos.',
            'A normalização organiza as estruturas para reduzir redundâncias e evitar inconsistências. Ela utiliza regras que orientam a distribuição das informações entre tabelas.'
          ]
        }
      ]
    },
    {
      id: 24, cursoId: 8,
      titulo: 'SQL e gerenciamento de dados',
      descricao: 'Conheça os comandos utilizados para consultar e manipular bancos relacionais.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é SQL?',
          paragrafos: [
            'SQL é uma linguagem utilizada para definir, consultar e manipular dados em bancos relacionais. Ela permite interagir com tabelas e controlar diferentes operações.',
            'Com SQL, é possível criar estruturas, inserir informações, atualizar registros, excluir dados e realizar consultas.'
          ]
        },
        {
          subtitulo: '2. Comandos fundamentais',
          paragrafos: [
            'O comando SELECT consulta informações armazenadas. INSERT adiciona registros, UPDATE modifica dados existentes e DELETE remove registros.',
            'Para criar e modificar estruturas, são utilizados comandos como CREATE, ALTER e DROP. A escolha do comando depende da operação desejada.'
          ]
        },
        {
          subtitulo: '3. Consultas e segurança',
          paragrafos: [
            'Consultas SQL podem utilizar filtros, ordenação e relacionamentos para recuperar informações específicas. Recursos como WHERE, ORDER BY e JOIN ajudam a construir consultas mais completas.',
            'A segurança de um banco de dados envolve controle de permissões, proteção contra acessos indevidos, cópias de segurança e validação das operações realizadas pela aplicação.'
          ]
        }
      ]
    },

    // ==========================================
    // GESTÃO E NEGÓCIOS - CURSO 9
    // ==========================================

    {
      id: 25, cursoId: 9,
      titulo: 'Fundamentos da gestão',
      descricao: 'Conheça os princípios de administração e organização das empresas.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é gestão?',
          paragrafos: [
            'Gestão é o processo de organizar recursos, pessoas e atividades para alcançar objetivos. Ela está presente em empresas, instituições públicas, organizações sociais e projetos.',
            'Uma boa gestão procura equilibrar resultados, qualidade, produtividade e utilização responsável dos recursos disponíveis.'
          ]
        },
        {
          subtitulo: '2. Funções administrativas',
          paragrafos: [
            'As funções administrativas tradicionais incluem planejamento, organização, direção e controle. Essas atividades orientam o funcionamento de uma organização.',
            'Planejar significa definir objetivos e caminhos. Organizar envolve distribuir recursos e responsabilidades. Dirigir significa coordenar pessoas, enquanto controlar acompanha os resultados.'
          ]
        },
        {
          subtitulo: '3. Estrutura organizacional',
          paragrafos: [
            'A estrutura organizacional define como as responsabilidades, funções e níveis de autoridade são distribuídos dentro de uma empresa.',
            'Uma estrutura clara facilita a comunicação, evita conflitos de responsabilidade e ajuda os colaboradores a compreenderem suas atribuições.'
          ]
        }
      ]
    },
    {
      id: 26, cursoId: 9,
      titulo: 'Planejamento e gestão de projetos',
      descricao: 'Aprenda a organizar objetivos, prazos, recursos e atividades de projetos.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é um projeto?',
          paragrafos: [
            'Um projeto é um esforço temporário realizado para criar um produto, serviço ou resultado específico. Ele possui objetivos definidos e limitações de prazo e recursos.',
            'Projetos podem envolver desenvolvimento de sistemas, construção, implantação de processos, eventos e criação de novos produtos.'
          ]
        },
        {
          subtitulo: '2. Planejamento de projetos',
          paragrafos: [
            'O planejamento define o que precisa ser realizado, quais recursos serão necessários, quem será responsável e quais prazos deverão ser respeitados.',
            'Um planejamento bem elaborado ajuda a antecipar riscos, organizar prioridades e acompanhar o andamento das atividades.'
          ]
        },
        {
          subtitulo: '3. Acompanhamento e resultados',
          paragrafos: [
            'Durante a execução, é necessário acompanhar prazos, custos, qualidade e cumprimento dos objetivos. Esse acompanhamento permite identificar desvios e realizar ajustes.',
            'Ao final, os resultados devem ser avaliados para verificar se as entregas atenderam às expectativas e identificar aprendizados para projetos futuros.'
          ]
        }
      ]
    },
    {
      id: 27, cursoId: 9,
      titulo: 'Empreendedorismo e inovação',
      descricao: 'Entenda como oportunidades se transformam em soluções e negócios.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Conceito de empreendedorismo',
          paragrafos: [
            'Empreendedorismo envolve identificar oportunidades e desenvolver soluções que gerem valor. Pode ocorrer por meio da criação de empresas, novos produtos ou melhorias em organizações existentes.',
            'Empreender exige planejamento, capacidade de adaptação, conhecimento do público e disposição para lidar com incertezas.'
          ]
        },
        {
          subtitulo: '2. Inovação nos negócios',
          paragrafos: [
            'Inovação é a implementação de uma ideia, processo ou solução que gere melhoria ou valor. Ela pode envolver tecnologia, atendimento, organização interna e modelos de negócio.',
            'Nem toda inovação precisa ser uma invenção completamente nova. Muitas vezes, aperfeiçoar algo existente já representa uma mudança significativa.'
          ]
        },
        {
          subtitulo: '3. Modelo de negócio',
          paragrafos: [
            'Um modelo de negócio descreve como uma organização cria, entrega e obtém valor. Ele considera clientes, produtos, canais de atendimento, recursos, atividades e fontes de receita.',
            'Compreender esses elementos ajuda a avaliar a viabilidade de uma ideia e a planejar como ela poderá funcionar de maneira sustentável.'
          ]
        }
      ]
    },

    // ==========================================
    // LÓGICA - CURSO 10
    // ==========================================

    {
      id: 28, cursoId: 10,
      titulo: 'Fundamentos da lógica',
      descricao: 'Conheça os princípios do raciocínio lógico e das proposições.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. O que é lógica?',
          paragrafos: [
            'A lógica estuda os princípios do raciocínio válido e as relações entre afirmações. Ela permite analisar argumentos e verificar se uma conclusão decorre corretamente das premissas.',
            'Na computação, a lógica é utilizada em algoritmos, circuitos digitais, linguagens de programação e sistemas de decisão.'
          ]
        },
        {
          subtitulo: '2. Proposições',
          paragrafos: [
            'Uma proposição é uma afirmação declarativa que pode ser classificada como verdadeira ou falsa. Perguntas, ordens e frases sem valor lógico definido não são consideradas proposições.',
            'O estudo das proposições permite representar informações de maneira formal e analisar relações entre diferentes afirmações.'
          ]
        },
        {
          subtitulo: '3. Princípios lógicos',
          paragrafos: [
            'A lógica clássica utiliza princípios como identidade, não contradição e terceiro excluído. Esses princípios estabelecem fundamentos para analisar afirmações e argumentos.',
            'Compreender esses conceitos ajuda a construir raciocínios consistentes e a identificar contradições em uma argumentação.'
          ]
        }
      ]
    },
    {
      id: 29, cursoId: 10,
      titulo: 'Operadores e tabelas-verdade',
      descricao: 'Estude os conectivos lógicos e suas relações entre valores verdadeiros e falsos.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Conectivos lógicos',
          paragrafos: [
            'Conectivos lógicos permitem combinar proposições e formar expressões mais complexas. Os principais são negação, conjunção, disjunção, condicional e bicondicional.',
            'Cada conectivo possui uma regra que determina o valor lógico da expressão formada a partir das proposições envolvidas.'
          ]
        },
        {
          subtitulo: '2. Tabelas-verdade',
          paragrafos: [
            'Uma tabela-verdade apresenta todas as combinações possíveis de valores lógicos de uma expressão. Ela permite verificar sistematicamente quando uma proposição composta é verdadeira ou falsa.',
            'Esse recurso é utilizado para analisar expressões, comparar proposições e compreender o funcionamento de condições em programas.'
          ]
        },
        {
          subtitulo: '3. Equivalência e implicação',
          paragrafos: [
            'Duas expressões são logicamente equivalentes quando apresentam os mesmos valores em todas as combinações possíveis. Essa propriedade permite substituir uma expressão por outra sem alterar seu significado lógico.',
            'A implicação representa uma relação em que uma proposição estabelece uma condição para outra. Esses conceitos são importantes em demonstrações matemáticas e raciocínio computacional.'
          ]
        }
      ]
    },
    {
      id: 30, cursoId: 10,
      titulo: 'Lógica aplicada à computação',
      descricao: 'Veja como o raciocínio lógico aparece em algoritmos e sistemas digitais.',
      concluida: false, bloqueada: true,
      conteudo: [
        {
          subtitulo: '1. Lógica em algoritmos',
          paragrafos: [
            'Algoritmos utilizam condições para decidir quais instruções devem ser executadas. Essas decisões dependem de expressões que podem ser avaliadas como verdadeiras ou falsas.',
            'O raciocínio lógico permite construir regras de decisão claras e organizar o fluxo de execução de um programa.'
          ]
        },
        {
          subtitulo: '2. Álgebra booleana',
          paragrafos: [
            'A álgebra booleana trabalha com valores binários e operações lógicas. Suas operações fundamentais incluem AND, OR e NOT.',
            'Ela é utilizada tanto na construção de expressões condicionais em programas quanto no desenvolvimento de circuitos digitais.'
          ]
        },
        {
          subtitulo: '3. Aplicações práticas',
          paragrafos: [
            'A lógica está presente em mecanismos de autenticação, filtros de pesquisa, validação de formulários e sistemas automatizados. Em cada caso, condições determinam quais ações serão realizadas.',
            'Dominar os fundamentos lógicos facilita a criação de algoritmos mais claros, a identificação de erros e a compreensão do funcionamento interno dos sistemas computacionais.'
          ]
        }
      ]
    },

  ];

  constructor() {
    this.sincronizarProgresso();
  }

  private obterChave(): string | null {
    const usuario = this.authService.obterUsuario();

    if (!usuario) {
      return null;
    }

    return this.chaveProgresso + usuario.email;
  }

  private restaurarEstadoInicial(): void {
    this.aulas.forEach(aula => {
      aula.concluida = false;

      const possuiCapituloAnterior = this.aulas.some(
        anterior =>
          anterior.cursoId === aula.cursoId &&
          anterior.id < aula.id
      );

      aula.bloqueada = possuiCapituloAnterior;
    });
  }

  private sincronizarProgresso(): void {
    const usuario = this.authService.obterUsuario();
    const novoEmail = usuario?.email ?? null;

    if (novoEmail === this.emailAtual) {
      return;
    }

    this.emailAtual = novoEmail;

    this.restaurarEstadoInicial();

    if (!novoEmail) {
      return;
    }

    this.carregarProgresso();
  }

  private salvarProgresso(): void {
    const chave = this.obterChave();

    if (!chave) {
      return;
    }

    const progresso: ProgressoAula[] = this.aulas.map(aula => ({
      id: aula.id,
      concluida: aula.concluida,
      bloqueada: aula.bloqueada
    }));

    localStorage.setItem(chave, JSON.stringify(progresso));
  }

  private carregarProgresso(): void {
    const chave = this.obterChave();

    if (!chave) {
      return;
    }

    const dados = localStorage.getItem(chave);

    if (!dados) {
      return;
    }

    try {
      const progresso: ProgressoAula[] = JSON.parse(dados);

      this.aulas.forEach(aula => {
        const salvo = progresso.find(item => item.id === aula.id);

        if (salvo) {
          aula.concluida = salvo.concluida;
          aula.bloqueada = salvo.bloqueada;
        }
      });

    } catch (error) {
      console.error('Erro ao carregar o progresso:', error);
    }
  }

  recarregarProgresso(): void {
    this.emailAtual = null;
    this.sincronizarProgresso();
  }

  concluir(id: number): void {
    this.sincronizarProgresso();

    const aula = this.buscarPorId(id);

    if (!aula || aula.bloqueada || aula.concluida) {
      return;
    }

    aula.concluida = true;

    const aulasDoCurso = this.listarPorCurso(aula.cursoId);

    const indiceAtual = aulasDoCurso.findIndex(
      item => item.id === id
    );

    const proximaAula = aulasDoCurso[indiceAtual + 1];

    if (proximaAula) {
      proximaAula.bloqueada = false;
    }

    this.salvarProgresso();
  }

  listarPorCurso(cursoId: number): AulaItem[] {
    this.sincronizarProgresso();

    return this.aulas.filter(aula => aula.cursoId === cursoId);
  }

  buscarPorId(id: number): AulaItem | undefined {
    this.sincronizarProgresso();

    return this.aulas.find(aula => aula.id === id);
  }

}
