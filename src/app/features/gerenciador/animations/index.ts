import { animate, style, transition, trigger } from "@angular/animations";
import { transform } from "typescript";


export const OPEN = trigger('open', [
  transition(':enter', [
    style({ transform: 'translateY(-100px)', opacity: 0 }),
    animate('{{time}} ease-out', style({ transform: 'translateY(0)', opacity: 1 }))

  ], {
    params: { time: '500ms' }
  })
]);

// export const nomeNamePlaceholder = trigger('nomeNamePlaceholder', [
//   transition(':enter', [
//     style({ transform: "scale(0)", opacity: 0 }),
//     animate("500ms ease-out", style({ transform: "scale(1)", opacity: 1 }))
//   ]),
//   transition(':leave', [
//     style({ transform: "trsnsolateY(0)", opacity: 1 }),
//     animate("500ms ease-out", style({ transform: "translateY(-100px)", opacity: 0 }))
//   ])

// ])
