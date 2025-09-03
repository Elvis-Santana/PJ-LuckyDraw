import ILuckyDraw from "@/shered/interfaces/ILucky-draw";
import { NgClass } from "@angular/common";
import { Component, input, output } from "@angular/core";

@Component({
  selector: 'app-button-lucky-draw',
  imports: [NgClass],
  templateUrl: './button-lucky-draw.component.html',
  styleUrl: './button-lucky-draw.component.scss'
})
export class ButtonLuckyDrawComponent {

  public buttonLuckyDraw = input.required<ILuckyDraw>()

  protected mark = output<ILuckyDraw>();


  protected onMark = () => this.mark.emit(this.buttonLuckyDraw())

}
