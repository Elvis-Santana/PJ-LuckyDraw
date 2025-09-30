import { ButtonLuckyDrawComponent } from "@/shered/components/button-lucky-draw/button-lucky-draw.component";
import ILuckyDraw from "@/shered/interfaces/ILucky-draw";
import { IParticipants, ParticipantBase, participantName, participantNumber, } from "@/shered/interfaces/IParticipants";
import { Component, OnDestroy, computed, inject, signal } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { ActivatedRoute } from "@angular/router";
import { CardParticipantsComponent } from "./components/card-participants/card-participants.component";
import { LuckyDrawService } from "./services/lucky-draw-service/lucky-draw.service";
import { v4 as uuid } from 'uuid';
import { TypeLuckyDraw } from "@/shered/enums/Type-lucky-draw";
import { CardLayoutComponent, CardHenderComponent, CardBadyComponent } from "@/shered/card-layout/card-layout.component";
import { nomeNamePlaceholder } from "@/shered/animations";



@Component({
  selector: 'app-lucky-draw',
  imports: [ReactiveFormsModule, MatIconModule, ButtonLuckyDrawComponent, CardParticipantsComponent, CardLayoutComponent, CardHenderComponent, CardBadyComponent],
  host: {
    '[class]': 'this.classStyle()',
  },
  templateUrl: './lucky-draw.component.html',
  styleUrl: './lucky-draw.component.scss',
  animations: [nomeNamePlaceholder]
})
export class LuckyDrawComponent implements OnDestroy {

  protected readonly luckyDrawService = inject(LuckyDrawService);

  public cards = this.luckyDrawService.cards;
  public participant = this.luckyDrawService.participante;
  public participants = this.luckyDrawService.participants;

  public typeLuckyDraw = signal<TypeLuckyDraw | null>(null);

  classStyle = computed(() => (this.typeLuckyDraw()!) == TypeLuckyDraw.RifaNumerica ? "numberMode" : 'nameMode')
  public readonly TypeLuckyDraw = TypeLuckyDraw;






  protected form = new FormGroup({
    participantName: new FormControl<string>('', Validators.required)
  })


  protected readonly route = inject(ActivatedRoute);


  constructor() {


    const id = (this.route.snapshot.paramMap.get('id')!);

    this.typeLuckyDraw.set((Number)(this.route.snapshot.queryParamMap.get('type')!));

    this.luckyDrawService.setSorterioDb(id);
    console.log(this.participants())

  }

  protected addParticipant() {

    if (this.form.invalid) {
      console.error('é pressiso preechcer o nome do participante');
      return;
    }


    const participant: IParticipants =
    {
      id: uuid(),
      name: this.form.get('participantName')?.value!,
      numbers: [],
      gasto: 0

    };

    if (this.typeLuckyDraw() == TypeLuckyDraw.RifaNumerica)
      this.luckyDrawService.addParticipant(
        new participantNumber(participant.id, participant.name, participant.numbers, participant.gasto)
      );
    else
      this.luckyDrawService.addParticipant(
        new participantName(participant.id, participant.name, participant.numbers, participant.gasto)
      );




    this.form.reset();
  }

  protected onMarkCard(card: ILuckyDraw) {
    if (!this.participant()) {
      alert('Selecione um participante');
      return;
    }

    const { el, existe } = this.luckyDrawService.validateCardSelection(card);
    this.luckyDrawService.addNumberEmParticipant(card, el);
    this.luckyDrawService.resetCardSelection(existe, card, el);
  }

  protected onMarkCardParticipant(participant: ParticipantBase, card: ILuckyDraw) {

    if (!participant || !card) {
      console.log(` participant ou card estão vazios`);
      return;
    }
    this.luckyDrawService.addNumberEmParticipant(card, participant);

  }

  protected onSelectParticipant = (participant: ParticipantBase) => {
    if (this.participant()?.id === participant.id) {
      this.luckyDrawService.setSelectedParticipant(null)
      return;

    }

    this.luckyDrawService.setSelectedParticipant(participant)

  }

  protected onDeleteParticipant($event: ParticipantBase) {

    this.luckyDrawService.deleteParticipant($event);

  }

  ngOnDestroy(): void {
    this.luckyDrawService.setSelectedParticipant(null)

  }

}
