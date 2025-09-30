import { Component, computed, input, output, signal } from '@angular/core';
import { CardLayoutComponent, CardHenderComponent, CardBadyComponent } from "@/shered/card-layout/card-layout.component";
import { IDb } from '@/shered/interfaces/IDb';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { TypeLuckyDraw } from '@/shered/enums/Type-lucky-draw';

@Component({
  selector: 'app-db-selection-card',
  imports: [CardLayoutComponent, CardHenderComponent, CardBadyComponent],
  templateUrl: './db-selection-card.component.html',
  styleUrl: './db-selection-card.component.scss',
  animations: [
    trigger('effect', [

      state('valid', style({  backgroundColor: 'green', color: 'white', transform: 'scale(1)' })),
      state('invalid', style({ backgroundColor: 'red', color: 'white', transform: 'scale(1)' })),

      transition('valid => *', [
        animate('300ms ease-in')
      ]),
      transition('invalid => *', [
        animate('300ms ease-in')
      ])

    ]),

  ]

})
export class DbSelectionCardComponent {

  item = input.required<IDb>();
  buttonState = signal<string | null>(null)
  event = output<IDb>();

  public onEvent = () => {

    const isInsertDb = this.item().typeLuckyDraw === TypeLuckyDraw.SorteioPorNome
      ? this.item().participants?.length == 0
      : this.item().participants?.length == 0 || this.item().luckyDraws?.length == 0;



    if (isInsertDb) {
      this.animeTimeOut('invalid');
      return
    };

    this.animeTimeOut('valid');
    this.event.emit(this.item());


  }

  private animeTimeOut(status: string , time: number = 1000) {
    this.buttonState.set(status);
    setTimeout(() => this.buttonState.set(null), time);
  }
}
