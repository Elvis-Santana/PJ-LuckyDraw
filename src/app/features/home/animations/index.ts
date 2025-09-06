import { trigger, state, style, transition, animate, } from "@angular/animations";

export const fadeIn = trigger("fadeIn", [
  state("visible", style({ opacity: 1 })),
  state("hidden", style({ opacity: 0 })),
  transition("hidden <=> visible", [
    animate("500ms ease-in-out")
  ])

]);

export const fadeExample = trigger('fade-example', [
  transition(':enter', [
    style({ transform: "scale(0)" }),
    animate('500ms ease-out', style({ transform: "scale(1)" }))
  ])
]);


export const fadePresentationHome = trigger('fade-presentation_home',[
  transition(":enter",[
    style({ opacity:0 }),
    animate('500ms ease-in',style({opacity:1}))
  ])
])
