
import { Injectable } from '@angular/core';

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

@Injectable({
  providedIn: 'root'
})
export class AulasService {

  concluir(id: number): void {

    const aula = this.buscarPorId(id);

    if (!aula || aula.bloqueada) {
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

  }

  private aulas: AulaItem[] = [

    {
      id: 1,
      cursoId: 1,
      titulo: 'Introdução à Matemática',
      descricao: 'Conheça os conceitos fundamentais da matemática e sua importância no cotidiano.',
      concluida: true,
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
      bloqueada: false,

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
    }

  ];

  listarPorCurso(cursoId: number): AulaItem[] {
    return this.aulas.filter(aula => aula.cursoId === cursoId);
  }

  buscarPorId(id: number): AulaItem | undefined {
    return this.aulas.find(aula => aula.id === id);
  }

}
