import { inject, Injectable, OnInit, signal } from '@angular/core';
import ILuckyDraw from '../../../../shared/interfaces/ILucky-draw';
import { v4 as uuid } from 'uuid';
import { IParticipants } from '../../../../shared/interfaces/IParticipants';
import { DbService } from '../../../../shared/services/db/db.service';
import { IDb } from '../../../../shared/interfaces/IDb';

@Injectable({
  providedIn: 'root'
})
export class LuckyDrawService {


  protected cards = signal<ILuckyDraw[]>([]);
  protected selectedParticipant = signal<IParticipants | null>(null);
  protected participants = signal<IParticipants[]>([])
  private dbService = inject(DbService);

  protected currentDb = signal<IDb | null>(null);

  public getSelectedParticipant = () =>
    this.selectedParticipant()!

  public getCards = () =>
    this.cards();

  public getCurrentDb = () =>
    this.currentDb();

  public getParticipants = () =>
    this.participants();

  public setSelectedParticipant = (p: IParticipants | null) =>
    this.selectedParticipant.set(p);

  public setCurrentDb = (id: string) =>{
        this.currentDb.set(this.dbService.getById(id)!);

  }

  public setParticipant = (participant: IParticipants) =>
    this.dbService.addParticipant(this.currentDb()!, participant);

  public setParticipants = (participant: IParticipants[]) =>
    this.participants.set(participant);



  public initSorteio() {

    this.cards.set(this.getCurrentDb()?.luckyDraws!)
    this.setParticipants(this.getCurrentDb()?.participants!);
  }


  public validateCardSelection(card: ILuckyDraw) {
    const el = this.selectedParticipant()!;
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

  public DeleteParticipant(participant: IParticipants) {
    this.dbService.deleteParticipant(this.currentDb()!, participant);
  }
}
