import { Component, inject, input, output } from '@angular/core';
import { TypeLuckyDraw } from '../../../../shared/enums/Type-lucky-draw';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { DbService } from '../../../../shared/services/db/db.service';
import { v4 as uuid } from 'uuid';
import { IDb } from '../../../../shared/interfaces/IDb';

@Component({
  selector: 'app-config-lucky-draw',
  imports: [ReactiveFormsModule],
  templateUrl: './config-lucky-draw.component.html',
  styleUrl: './config-lucky-draw.component.scss'
})
export class ConfigLuckyDrawComponent {

  dbService = inject(DbService)
  protected cardType = TypeLuckyDraw;
  public typeLuckyDraw = input<TypeLuckyDraw>();
  public typeLuckyDrawResert = output();

  private readonly router = inject(Router);

  protected form = new FormGroup({
    quantity: new FormControl<number>(0),
    name: new FormControl<string>('')
  })


  protected nav = () => {
    let db: IDb = {
      id: uuid(),
      name: this.form.get('name')?.value!,
      typeLuckyDraw: this.typeLuckyDraw()!,
      quantity: this.form.get('quantity')?.value!,
      luckyDraws: [],
      participants: []

    }

    for (var i = 0; i < this.form.get('quantity')?.value!; i++) {
      db.luckyDraws?.push({
        idNumberSelect: uuid(),
        numberSelect: i + 1,
        click: false,
        idParticipant: ''
      })
    }
    this.dbService.add(db)

    // if (this.typeLuckyDraw() == TypeLuckyDraw.SorteioPorNome) {
    //   // this.router.navigate(['lucky', this.typeLuckyDraw()]);
    //   // this.dbService().add(db)
    //   // console.log(db)
    // }

    // else {



    //   //  this.dbService().add(db)

    //   // this.router.navigate(
    //   //   ['lucky', this.typeLuckyDraw()],
    //   //   {
    //   //     queryParams:
    //   //     {
    //   //       quantity: this.form.get('quantity')?.value!
    //   //     }
    //   //   }
    //   // );
    // }


  }

}
