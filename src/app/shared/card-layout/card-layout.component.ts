import { AsyncPipe, UpperCasePipe } from '@angular/common';
import { AfterContentInit, AfterViewInit, Component, computed, contentChild, ContentChild, effect, Host, HostListener, input, NgModule, ViewChild, viewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-card-hender',
  imports: [ReactiveFormsModule],
  styles: `

  `,
  template: `
      <ng-content></ng-content>

  `,

})
export class CardHenderComponent {

}

@Component({
  selector: 'app-card-bady',
  imports: [ReactiveFormsModule],
  styles: `

  `,
  template: `
      <ng-content></ng-content>

  `,

})
export class CardBadyComponent {

}
@Component({
  selector: 'app-card-footer',
  imports: [ReactiveFormsModule],
  styles: `

  `,
  template: `
      <ng-content></ng-content>

  `,

})
export class CardFooterComponent {

}



@Component({
  selector: 'app-card-layout',
  host: {
    '[class]': 'this.classes()',


  },
  imports: [],

  template: `

    @if(this.headerExists()){
      <ng-content select="app-card-hender"></ng-content>

    }
    @if(this.bodyExists()){
      <ng-content select="app-card-bady"></ng-content>

    }
    @if(this.footerExists()){
      <ng-content select="app-card-footer"></ng-content>
    }



  `,
  styleUrl: './card-layout.component.scss'
})
export class CardLayoutComponent {

  classes = input<'card-default' | 'card-style-primary' | 'card-style-secondary' | 'card-style-tertiary'>('card-default');



  header = contentChild(CardHenderComponent);
  body = contentChild(CardBadyComponent);
  footer = contentChild(CardFooterComponent);

  headerExists = computed(() => !!this.header());
  bodyExists = computed(() => !!this.body());
  footerExists = computed(() => !!this.footer());

}
