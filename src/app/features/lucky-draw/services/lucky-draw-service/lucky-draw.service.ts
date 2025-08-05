import { effect, inject, Injectable, signal, Signal } from '@angular/core';
import ILuckyDraw from '../../../../shared/interfaces/ILucky-draw';
import { v4 as uuid } from 'uuid';
import { IParticipants } from '../../../../shared/interfaces/IParticipants';
import { DbService } from '../../../../shared/services/db/db.service';
import { IDb } from '../../../../shared/interfaces/IDb';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LuckyDrawService {

  private _sorteioAtual = signal<IDb | null>(null);
  public readonly sorteioAtual = this._sorteioAtual.asReadonly();

  private _cards = signal<ILuckyDraw[]>([]);
  public readonly cards = this._cards.asReadonly();

  private _participante = signal<IParticipants | null>(null);
  public readonly participante = this._participante.asReadonly();

  private _participants = signal<IParticipants[]>([]);
  public readonly participants = this._participants.asReadonly();


  private readonly dbService = inject(DbService);



  constructor() {
    effect(() => {
      if (this.dbService.dbRyl())
        this._participants.set(this._sorteioAtual()?.participants!);

    })
  }

  public setSorterioDb = (id: string) => {
    this._sorteioAtual.set(this.dbService.getById(id)!);
    this._cards.set(this._sorteioAtual()?.luckyDraws!);
    this._participants.set(this._sorteioAtual()?.participants!);

  }




  public setParticipant = (participant: IParticipants) =>
    this.dbService.addParticipant(this.sorteioAtual()!, participant);



  public setSelectedParticipant = (p: IParticipants | null) => this._participante.set(p);



  public validateCardSelection(card: ILuckyDraw) {
    const el = this._participante()!;
    const existe = el.numbers.some(number => number.idNumberSelect == card.idNumberSelect);
    return { el, existe };
  }

  public addNumberEmParticipant(card: ILuckyDraw, participant: IParticipants) {
    if (card.idParticipant)
      return

    this.dbService.addNumbers(participant, card);

  }

  public resetCardSelection(existe: boolean, card: ILuckyDraw, participant: IParticipants) {
    if (existe && card.idParticipant == participant.id) {
      participant.numbers = participant.numbers.filter(e => e.idNumberSelect !== card.idNumberSelect);

      this.dbService.selectionCard(participant, card);

    }

  }

  public deleteParticipant = (participant: IParticipants) =>
    this.dbService.deleteParticipant(this._sorteioAtual()!, participant);


}
