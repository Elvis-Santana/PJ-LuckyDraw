import { trigger, state, style, transition, animate, query, stagger, animateChild, } from "@angular/animations";




export const nomeNamePlaceholder = trigger('nomeNamePlaceholder', [



  transition(':enter', [
    style({ transform: "scale(0)", opacity: 0 }),
    animate("500ms ease-out", style({ transform: "scale(1)", opacity: 1 }))
  ]),
  transition(':leave', [
    style({ transform: "trsnsolateY(0)", opacity: 1 }),
    animate("500ms ease-out", style({ transform: "translateY(-100px)", opacity: 0 }))
  ])

])
