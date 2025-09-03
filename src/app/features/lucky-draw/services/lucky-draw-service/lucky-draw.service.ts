
import { IDb } from '@/shered/interfaces/IDb';
import ILuckyDraw from '@/shered/interfaces/ILucky-draw';
import { IParticipants, ParticipantBase, participantNumber } from '@/shered/interfaces/IParticipants';
import { DbService } from '@/shered/services/db/db.service';
import { Injectable, signal, inject, effect } from '@angular/core';
import { v4 as uuid } from 'uuid';


@Injectable({
  providedIn: 'root'
})
export class LuckyDrawService {

  private _sorteioAtual = signal<IDb | null>(null);
  public readonly sorteioAtual = this._sorteioAtual.asReadonly();

  private _cards = signal<ILuckyDraw[]>([]);
  public readonly cards = this._cards.asReadonly();

  private _participante = signal<ParticipantBase | null>(null);
  public readonly participante = this._participante.asReadonly();

  private _participants = signal<ParticipantBase[]>([]);
  public readonly participants = this._participants.asReadonly();


  private readonly dbService = inject(DbService);



  constructor() {

    effect(() => {
      if (this.dbService.DB())
        this._participants.set(this._sorteioAtual()?.participants!);

    })
  }

  public setSorterioDb = (id: string) => {
    this._sorteioAtual.set(this.dbService.getById(id)!);
    this._cards.set(this._sorteioAtual()?.luckyDraws!);
    this._participants.set(this._sorteioAtual()?.participants!);

  }


  public addParticipant = (participant: ParticipantBase) =>{



     this.dbService.addParticipant(this.sorteioAtual()!, participant);
  }



  public setSelectedParticipant = (p: ParticipantBase | null) =>
    this._participante.set(p);

  public deleteParticipant = (participant: ParticipantBase) =>
    this.dbService.deleteParticipant(this._sorteioAtual()!, participant);

  public validateCardSelection(card: ILuckyDraw, participant?: ParticipantBase) {
    const el = participant ?? this._participante()!;
    const existe = el.numbers.some(number => number.idNumberSelect == card.idNumberSelect);
    return { el, existe };
  }

  public addNumberEmParticipant(card: ILuckyDraw, participant: ParticipantBase) {
    if (card.idParticipant)
      return;

    this.dbService.addNumbers(this.sorteioAtual()!, participant, card);

  }

  public resetCardSelection(existe: boolean, card: ILuckyDraw, participant: ParticipantBase) {
    if (existe && card.idParticipant == participant.id) {
      participant.numbers = participant.numbers.filter(e => e.idNumberSelect !== card.idNumberSelect);
      this.dbService.selectionCard(this.sorteioAtual()!, participant, card);
    }

  }




}
