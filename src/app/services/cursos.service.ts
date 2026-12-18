import { Injectable } from '@angular/core';

export interface Curso {
  id: number;
  nome: string;
  descricao: string;
  imagem: string;
  progresso: number;
}

@Injectable({
  providedIn: 'root'
})
export class CursosService {

  private cursos: Curso[] = [
    {
      id: 1,
      nome: 'Matemática',
      descricao: 'Aprenda matemática, desde conceitos básicos até conteúdos avançados.',
      imagem: '/images/cursos/matematica.jpg',
      progresso: 75
    },
    {
      id: 2,
      nome: 'Arquitetura e Sistemas Digitais',
      descricao: 'Desenvolva suas habilidades para entender como a eletricidade e os circuitos executam o código que você escreve.',
      imagem: '/images/cursos/arquitetura.jpg',
      progresso: 40
    },
    {
      id: 3,
      nome: 'Programação',
      descricao: 'Aprenda lógica de programação e desenvolva seus primeiros projetos.',
      imagem: '/images/cursos/programacao.jpg',
      progresso: 60
    },
    {
      id: 4,
      nome: 'Teoria da Computação',
      descricao: 'Investigue o que um computador pode ou não pode resolver, independentemente de quão rápido ele seja.',
      imagem: '/images/cursos/teoria.jpg',
      progresso: 20
    },
    {
      id: 5,
      nome: 'Inglês',
      descricao: 'Aprenda vocabulário, gramática e comunicação em inglês.',
      imagem: '/images/cursos/ingles.jpg',
      progresso: 90
    },
    {
      id: 6,
      nome: 'Inteligência Artificial',
      descricao: 'Ensine computadores a tomarem decisões, reconhecerem padrões e resolverem problemas complexos sem que cada regra seja programada manualmente.',
      imagem: '/images/cursos/ia.jpg',
      progresso: 10
    },
    {
      id: 7,
      nome: 'Engenharia de software',
      descricao: 'Aprenda sobre requisitos, processos, regras de negócio, UML, arquitetura de sistemas, testes e metodologias ágeis.',
      imagem: '/images/cursos/engenharia.jpg',
      progresso: 40
    },
    {
      id: 8,
      nome: 'Banco de dados',
      descricao: 'Descubra como funciona a modelagem de dados, administração e consultas em bancos relacionais e não relacionais.',
      imagem: '/images/cursos/banco.jpg',
      progresso: 100
    },
    {
      id: 9,
      nome: 'Gestão e negócios',
      descricao: 'Aprenda gestão de projetos, governança de TI e tradução de demandas corporativas em soluções técnicas.',
      imagem: '/images/cursos/gestao.jpg',
      progresso: 90
    },
    {
      id: 10,
      nome: 'Lógica',
      descricao: 'Estude algoritmos, estrutura de dados, orientação a objetos e linguagens como Python, Java, JavaScript e C.',
      imagem: '/images/cursos/logica.jpg',
      progresso: 20
    }
  ];

  listar(): Curso[] {
    return this.cursos;
  }

  buscarPorId(id: number): Curso | undefined {
    return this.cursos.find(curso => curso.id === id);
  }

}
