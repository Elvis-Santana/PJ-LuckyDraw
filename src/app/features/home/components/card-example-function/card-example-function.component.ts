import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent } from "@/shered/card-layout/card-layout.component";
import { cardAnim } from '../../animations';

export interface ICard_example_function {
  icon: string,
  title: string,
  text: string,
  img: string
}

@Component({
  selector: 'app-card-example-function',
  imports: [MatIconModule, CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent],
  templateUrl: './card-example-function.component.html',
  styleUrl: './card-example-function.component.scss',
  animations: [cardAnim ]
})
export class CardExampleFunctionComponent {
  card = input.required<ICard_example_function>();
}
