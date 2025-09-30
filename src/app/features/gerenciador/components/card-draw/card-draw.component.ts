import { Component, computed, Host, HostBinding, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { TypeLuckyDraw } from '@/shered/enums/Type-lucky-draw';
import { IDb } from '@/shered/interfaces/IDb';
import {
  CardBadyComponent,
  CardFooterComponent,
  CardHenderComponent,
  CardLayoutComponent
} from '@/shered/card-layout/card-layout.component';


@Component({
  selector: 'app-card-draw',
  imports: [MatIconModule, CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent],
  templateUrl: './card-draw.component.html',
  styleUrl: './card-draw.component.scss'
})
export class CardDrawComponent {

  draw = input.required<IDb>();

  deleteSorteio = output<IDb>();

  router = inject(Router);

  typeLuckyDraw = computed(() => this.draw().typeLuckyDraw == TypeLuckyDraw.RifaNumerica
    ? "rifa de números"
    : "sorteio por nome"

  );

  protected onEventNav = () =>
    this.router.navigate(['/lucky', this.draw().id], { queryParams: { type: this.draw().typeLuckyDraw } });
  

  protected onEventDelete = () => this.deleteSorteio.emit(this.draw());



}

