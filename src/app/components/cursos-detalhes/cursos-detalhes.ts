import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CursosService } from '../../services/cursos.service';
import { AulasService } from '../../services/aulas.service';

@Component({
  selector: 'app-cursos-detalhes',
  imports: [RouterLink],
  templateUrl: './cursos-detalhes.html',
  styleUrl: './cursos-detalhes.scss',
})
export class CursosDetalhes {

  private route = inject(ActivatedRoute);
  private cursosService = inject(CursosService);
  private aulasService = inject(AulasService);

  id = Number(this.route.snapshot.paramMap.get('id'));

  curso = this.cursosService.buscarPorId(this.id);

  // Lista os capítulos do curso
  get aulas() {
    return this.aulasService.listarPorCurso(this.id);
  }

  // Calcula o progresso com base nos capítulos concluídos
  get progresso(): number {
    const totalAulas = this.aulas.length;

    if (totalAulas === 0) {
      return 0;
    }

    const aulasConcluidas = this.aulas.filter(
      aula => aula.concluida
    ).length;

    return Math.round((aulasConcluidas / totalAulas) * 100);
  }
}
