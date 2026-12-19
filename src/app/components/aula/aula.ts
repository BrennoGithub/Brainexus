
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AulasService, AulaItem } from '../../services/aulas.service';
import { CursosService } from '../../services/cursos.service';

@Component({
  selector: 'app-aula',
  imports: [RouterLink],
  templateUrl: './aula.html',
  styleUrl: './aula.scss',
})
export class Aula {

  private route = inject(ActivatedRoute);
  private aulasService = inject(AulasService);
  private cursosService = inject(CursosService);

  id = 0;

  aula: AulaItem | undefined;
  curso: any;
  capitulos: AulaItem[] = [];

  constructor() {
    this.route.paramMap.subscribe(params => {

      this.id = Number(params.get('id'));

      this.carregarAula();

    });
  }

  carregarAula(): void {

    this.aula = this.aulasService.buscarPorId(this.id);

    this.curso = this.aula
      ? this.cursosService.buscarPorId(this.aula.cursoId)
      : undefined;

    this.capitulos = this.curso
      ? this.aulasService.listarPorCurso(this.curso.id)
      : [];

  }

  get proximaAula(): AulaItem | undefined {

    const indiceAtual = this.capitulos.findIndex(
      capitulo => capitulo.id === this.id
    );

    return indiceAtual >= 0
      ? this.capitulos[indiceAtual + 1]
      : undefined;

  }

  marcarComoConcluida(): void {

    this.aulasService.concluir(this.id);

    this.carregarAula();

  }

}
