import ICardTypeSelect from "@/features/home/interfaces/ICard-Type-Select";
import { CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent } from "@/shered/card-layout/card-layout.component";
import { Component, input, output } from "@angular/core";

@Component({
  selector: 'app-card-type-select',
  imports: [CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent],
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
