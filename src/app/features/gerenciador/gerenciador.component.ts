import { TypeLuckyDraw } from '@/shered/enums/Type-lucky-draw';
import { IDb } from '@/shered/interfaces/IDb';
import { DbService } from '@/shered/services/db/db.service';
import { AfterViewInit, Component, effect, ElementRef, inject, QueryList, signal, viewChild, ViewChildren, viewChildren } from '@angular/core';
import ICardTypeSelect from '../home/interfaces/ICard-Type-Select';
import { ConfigLuckyDrawComponent } from "./components/config-lucky-draw/config-lucky-draw.component";
import { CardDrawComponent } from "./components/card-draw/card-draw.component";
import { CardTypeSelectComponent } from './components/card-type-select/card-type-select.component';
import { OPEN } from './animations';
import { trigger, transition, style, animate, state } from '@angular/animations';

@Component({
  selector: 'app-gerenciador',
  imports: [CardTypeSelectComponent, ConfigLuckyDrawComponent, CardDrawComponent],
  templateUrl: './gerenciador.component.html',
  styleUrl: './gerenciador.component.scss',
  animations: [OPEN,
    trigger('enterAnimation', [

      state('in', style({ transform: 'scale(1)', opacity: 1 })),
      
      transition('void => in', [
        style({ transform: 'scale(0)', opacity: 0 }),
        animate('500ms ease-out')
      ]),

      transition(':leave', [
        style({ transform: "trsnsolateY(0)", opacity: 1 }),
        animate("500ms ease-out", style({ transform: "translateY(-100px)", opacity: 0 }))
      ])
    ])
  ]
})
export class GerenciadorComponent {

  protected readonly dbService = inject(DbService);
  protected readonly db = this.dbService.DB;
  protected readonly animados = signal<Set<string>>(new Set<string>(this.db().map(e => e.id)))

  protected typeLuckyDraw = signal<TypeLuckyDraw | null>(null);
  protected cardTypeSelect = signal<ICardTypeSelect[]>([
    {
      Title: 'Rifa de Números',
      Description: 'Neste tipo de rifa, cada participante escolhe um ou mais números disponíveis. Após todos escolherem, é realizado um sorteio para definir o número vencedor.',
      Type: TypeLuckyDraw.RifaNumerica
    },
    {
      Title: 'Sorteio por nome',
      Description: 'Neste tipo de rifa, cada participante insere seu nome em  uma lista. é realizado um sorteio para definir o nome vencedor.',
      Type: TypeLuckyDraw.SorteioPorNome
    },

  ])




  public onEventSelectType = (cardTypeSelect: ICardTypeSelect) => {
    this.typeLuckyDraw.set(cardTypeSelect.Type);

  }


  public onEventResertTypeLuckyDraw = () =>
    this.typeLuckyDraw.set(null);


  public onEventDeleteSorteio = (db: IDb) =>
    this.dbService.deleteSorteio(this.db(), db);

}
