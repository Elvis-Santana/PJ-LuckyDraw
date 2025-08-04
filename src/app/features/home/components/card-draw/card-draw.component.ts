import { Component, computed, Host, HostBinding, inject, input } from '@angular/core';
import { Draw, IDb } from '../../../../shared/interfaces/IDb';
import { TypeLuckyDraw } from '../../../../shared/enums/Type-lucky-draw';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card-draw',
  imports: [],
  templateUrl: './card-draw.component.html',
  styleUrl: './card-draw.component.scss'
})
export class CardDrawComponent {

  draw = input.required<IDb>();
  

  router = inject(Router);

  typeLuckyDraw = computed(() => this.draw().typeLuckyDraw == TypeLuckyDraw.RifaNumerica
    ? "rifa de números"
    : "sorteio por nome"

  );

  protected onEventNav() {
     this.router.navigate(['/lucky', this.draw().id]);
  }

}

