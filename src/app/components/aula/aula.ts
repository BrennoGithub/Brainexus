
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

  id = Number(this.route.snapshot.paramMap.get('id'));

  aula: AulaItem | undefined =
    this.aulasService.buscarPorId(this.id);

  curso = this.aula
    ? this.cursosService.buscarPorId(this.aula.cursoId)
    : undefined;

  capitulos: AulaItem[] = this.curso
    ? this.aulasService.listarPorCurso(this.curso.id)
    : [];

  get proximaAula(): AulaItem | undefined {

    const indiceAtual = this.capitulos.findIndex(
      capitulo => capitulo.id === this.id
    );

    return this.capitulos[indiceAtual + 1];

  }

  marcarComoConcluida(): void {

    this.aulasService.concluir(this.id);

    this.aula = this.aulasService.buscarPorId(this.id);

  }

}
