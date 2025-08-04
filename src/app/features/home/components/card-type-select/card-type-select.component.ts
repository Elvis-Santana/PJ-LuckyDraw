import { Component, input, output } from '@angular/core';
import ICardTypeSelect from '../../interfaces/ICard-Type-Select';

@Component({
  selector: 'app-card-type-select',
  imports: [],
  templateUrl: './card-type-select.component.html',
  styleUrl: './card-type-select.component.scss'
})
export class CardTypeSelectComponent {
  cardType = input.required<ICardTypeSelect>()
  selectType = output<ICardTypeSelect>();



  onEventSelectType = () => {
    this.selectType.emit(this.cardType());
  }


}
