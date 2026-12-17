import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cursos',
  imports: [RouterLink],
  templateUrl: './cursos.html',
  styleUrl: './cursos.scss',
})
export class Cursos {
  cursos = [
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
      descricao: 'Desenvolva suas habilidades entender como a eletricidade e os circuitos executam o código que você escreve.',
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
      descricao: 'Aprenda sobre levantamento e documentação de requisitos, mapeamento de processos, regras de negócio, UML, arquitetura de sistemas, testes e metodologias ágeis',
      imagem: '/images/cursos/engenharia.jpg',
      progresso: 40
    },
    {
      id: 8,
      nome: 'Banco de dados',
      descricao: 'Descubra como funciona a modelagem de dados, administração e consultas em bancos relacionais e não relacionais (como SQL, NoSQL e Oracle)..',
      imagem: '/images/cursos/banco.jpg',
      progresso: 100
    },
    {
      id: 9,
      nome: 'Gestão e negócios',
      descricao: 'Aprenda gestão de projetos, governança de TI (como ITIL e COBIT) e tradução de demandas corporativas em soluções técnicas.',
      imagem: '/images/cursos/gestao.jpg',
      progresso: 90
    },
    {
      id: 10,
      nome: 'Lógica',
      descricao: 'Estude sobre algoritmos, estrutura de dados, orientação a objetos e linguagens como Python, Java, JavaScript e C.',
      imagem: '/images/cursos/logica.jpg',
      progresso: 20
    }
  ];

}
