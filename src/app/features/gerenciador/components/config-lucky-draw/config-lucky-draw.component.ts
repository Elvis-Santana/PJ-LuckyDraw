import { TypeLuckyDraw } from "@/shered/enums/Type-lucky-draw";
import { IDb } from "@/shered/interfaces/IDb";
import { DbService } from "@/shered/services/db/db.service";
import { ViewportScroller } from "@angular/common";
import { Component, inject, input, output, effect, computed } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { v4 as uuid, validate } from 'uuid';


@Component({
  selector: 'app-config-lucky-draw',
  host: {
    id: 'form'
  },
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './config-lucky-draw.component.html',
  styleUrl: './config-lucky-draw.component.scss'
})
export class ConfigLuckyDrawComponent {

  public dbService = inject(DbService);
  protected cardType = TypeLuckyDraw;
  public typeLuckyDraw = input<TypeLuckyDraw>();
  public typeLuckyDrawResert = output();
  private viewportScroller = inject(ViewportScroller);


  constructor() {
    effect(() => {

      if (this.typeLuckyDraw()) {
        this.viewportScroller.setOffset([0, 100]);
        this.viewportScroller.scrollToAnchor('form');
      }

    })
  }

  protected form = new FormGroup({
    quantity: new FormControl<number>(0, [Validators.required, Validators.min(1)]),
    name: new FormControl<string>('', [Validators.required]),
    valorUnidade: new FormControl<number>(0, [Validators.required, Validators.min(1)])
  })


  protected onEventCreateLuckyDraw = () =>
    this.typeLuckyDraw() == TypeLuckyDraw.RifaNumerica
      ? this.onAddSorteioModoNumber()
      : this.onAddSorteioModoName();


  private onAddSorteioModoNumber = () => {
    if (this.form.invalid) { console.error("Formulário inválido"); return; }
    let db: IDb = {
      id: uuid(),
      name: this.form.get('name')?.value!,
      typeLuckyDraw: this.typeLuckyDraw()!,
      quantity: this.form.get('quantity')?.value!,
      luckyDraws: [],
      participants: [],
      total: 0,
      valorUnidade: this.form.get('valorUnidade')?.value!,
    }


    for (var i = 0; i < this.form.get('quantity')?.value!; i++)
      db.luckyDraws?.push({
        idNumberSelect: uuid(),
        numberSelect: i + 1,
        click: false,
        idParticipant: ''
      })


    this.addLuckyDrawToDatabase(db);
  }

  private onAddSorteioModoName = () => {
    if (this.form.get('name')?.invalid || this.form.get('valorUnidade')?.invalid) { console.error("Formulário inválido"); return; }
    let db: IDb = {
      id: uuid(),
      name: this.form.get('name')?.value!,
      typeLuckyDraw: this.typeLuckyDraw()!,
      quantity: 0,
      luckyDraws: [],
      participants: [],
      total: 0,
      valorUnidade: this.form.get('valorUnidade')?.value!,
    };

    this.addLuckyDrawToDatabase(db);

  }


  private addLuckyDrawToDatabase(db: IDb) {
    this.dbService.add(db);
    this.typeLuckyDrawResert.emit();
  }
}
