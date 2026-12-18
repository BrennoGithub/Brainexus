import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursosService } from '../../services/cursos.service';
import { AulasService } from '../../services/aulas.service';

@Component({
  selector: 'app-cursos',
  imports: [RouterLink],
  templateUrl: './cursos.html',
  styleUrl: './cursos.scss',
})
export class Cursos {

  private cursosService = inject(CursosService);
  private aulasService = inject(AulasService);

  cursos = this.cursosService.listar();

  calcularProgresso(cursoId: number): number {
    const aulas = this.aulasService.listarPorCurso(cursoId);

    if (aulas.length === 0) {
      return 0;
    }

    const concluidas = aulas.filter(
      aula => aula.concluida
    ).length;

    return Math.round((concluidas / aulas.length) * 100);
  }
}
