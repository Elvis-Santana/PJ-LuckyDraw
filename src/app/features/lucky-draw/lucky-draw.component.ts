import { AfterViewInit, Component, ElementRef, inject, signal, ViewChild, Renderer2, effect, OnInit } from '@angular/core';
import { v4 as uuid } from 'uuid';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import ILuckyDraw from '../../shared/interfaces/ILucky-draw';
import { ButtonLuckyDrawComponent } from '../../shared/components/button-lucky-draw/button-lucky-draw.component';
import { ActivatedRoute } from '@angular/router';
import { CardParticipantsComponent } from "./components/card-participants/card-participants.component";
import { IParticipants } from '../../shared/interfaces/IParticipants';
import { LuckyDrawService } from './services/lucky-draw-service/lucky-draw.service';
import { DbService } from '../../shared/services/db/db.service';
import { TypeLuckyDraw } from '../../shared/enums/Type-lucky-draw';
import { IDb } from '../../shared/interfaces/IDb';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-lucky-draw',
  imports: [ReactiveFormsModule, MatIconModule, ButtonLuckyDrawComponent, CardParticipantsComponent],
  templateUrl: './lucky-draw.component.html',
  styleUrl: './lucky-draw.component.scss'
})
export class LuckyDrawComponent {



  // protected currentDb = signal<IDb | null>(null);

  protected form = new FormGroup({
    participantName: new FormControl<string>('', Validators.required)
  })

  protected luckyDrawService = inject(LuckyDrawService);

  protected route = inject(ActivatedRoute);


  constructor() {

    const id = (this.route.snapshot.paramMap.get('id')!);
    this.luckyDrawService.setCurrentDb(id);
    this.luckyDrawService.initSorteio();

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
    if (!this.luckyDrawService.getSelectedParticipant()) {
      alert('Selecione um participante');
      return;
    }

    const { el, existe } = this.luckyDrawService.validateCardSelection(card);
    this.luckyDrawService.addNumberEmParticipant(card, el);
    this.luckyDrawService.resetCardSelection(existe, card, el);
  }

  protected onSelectParticipant = (participant: IParticipants) =>
    this.luckyDrawService.setSelectedParticipant(participant)

  onDeleteParticipant($event: IParticipants) {

    this.luckyDrawService.DeleteParticipant($event);

  }
}
