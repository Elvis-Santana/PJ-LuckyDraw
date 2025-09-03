import ILuckyDraw from "@/shered/interfaces/ILucky-draw";
import { IParticipants, ParticipantBase } from "@/shered/interfaces/IParticipants";
import { NgClass, JsonPipe } from "@angular/common";
import { Component, output, input } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from "@angular/forms";
import { CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent } from "@/shered/card-layout/card-layout.component";


@Component({
  selector: 'app-card-participants',
  imports: [ReactiveFormsModule, NgClass, CardLayoutComponent,  CardHenderComponent, CardBadyComponent, CardFooterComponent],
  templateUrl: './card-participants.component.html',
  styleUrl: './card-participants.component.scss'
})
export class CardParticipantsComponent {
  public card = input.required<ILuckyDraw[]>();
  public participant = input.required<ParticipantBase>();
  public max = input.required<number>();
  public participantActive = input.required<boolean>();

  protected select = output<ParticipantBase>();
  public participantDelete = output<ParticipantBase>();
  public mark = output<{ participants: ParticipantBase, luckyDraw: ILuckyDraw }>();


  public form = new FormGroup({
    luckyDraw: new FormControl<ILuckyDraw | null>(null,Validators.required),
  })


  public SelectParticipant() {
    this.select.emit(this.participant());
  }

  public addNumber() {

    if(this.form.invalid){
      alert("selecionar numero");
      console.error("numero não selecionado")
      return;
    }

    this.mark.emit({ participants: this.participant(), luckyDraw: this.form.get('luckyDraw')?.value! });
    this.form.get('luckyDraw')?.reset();
  }

  public DeleteParticipant() {
    this.participantDelete.emit(this.participant());
  }
}
