import {  Component, inject } from '@angular/core';
import { v4 as uuid } from 'uuid';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import ILuckyDraw from '../../shared/interfaces/ILucky-draw';
import { ButtonLuckyDrawComponent } from '../../shared/components/button-lucky-draw/button-lucky-draw.component';
import { ActivatedRoute } from '@angular/router';
import { CardParticipantsComponent } from "./components/card-participants/card-participants.component";
import { IParticipants } from '../../shared/interfaces/IParticipants';
import { LuckyDrawService } from './services/lucky-draw-service/lucky-draw.service';

import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-lucky-draw',
  imports: [ReactiveFormsModule, MatIconModule, ButtonLuckyDrawComponent, CardParticipantsComponent],
  templateUrl: './lucky-draw.component.html',
  styleUrl: './lucky-draw.component.scss'
})
export class LuckyDrawComponent {

  protected readonly luckyDrawService = inject(LuckyDrawService);

  public cards = this.luckyDrawService.cards;
  public participant = this.luckyDrawService.participante;
  public participants = this.luckyDrawService.participants;

  protected form = new FormGroup({
    participantName: new FormControl<string>('', Validators.required)
  })


  protected readonly route = inject(ActivatedRoute);


  constructor() {

    const id = (this.route.snapshot.paramMap.get('id')!);

    this.luckyDrawService.setSorterioDb(id);



  }

  protected addParticipant() {

    if (this.form.invalid) {
      console.error('é pressiso preechcer o nome do participante');
      return;
    }

    const participant: IParticipants =
    {
      id: uuid(), name: this.form.get('participantName')?.value!, numbers: []
    };

    this.luckyDrawService.setParticipant(participant);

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

  protected onSelectParticipant = (participant: IParticipants) =>
    this.luckyDrawService.setSelectedParticipant(participant)

  protected onDeleteParticipant($event: IParticipants) {

    this.luckyDrawService.deleteParticipant($event);

  }
}
