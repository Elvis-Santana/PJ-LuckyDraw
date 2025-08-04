import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export interface ICard_example_function {
  icon: string,
  title: string,
  text: string,
  img: string
}

@Component({
  selector: 'app-card-example-function',
  imports: [MatIconModule],
  templateUrl: './card-example-function.component.html',
  styleUrl: './card-example-function.component.scss'
})
export class CardExampleFunctionComponent {
  card = input.required<ICard_example_function>();
}
