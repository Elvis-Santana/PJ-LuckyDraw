import { Injectable, signal } from '@angular/core';
import { IParticipants } from '../../interfaces/IParticipants';
import { single } from 'rxjs';
import ILuckyDraw from '../../interfaces/ILucky-draw';
import { Draw, IDb } from '../../interfaces/IDb';
import { TypeDb } from '../../enums/TypeDb'


@Injectable({
  providedIn: 'root'
})
export class DbService {

  protected Db = signal<IDb[]>([]);
  public getDb = () => this.Db();

  constructor() {
    this.init();
  }


  protected init() {
    if (!JSON.parse(localStorage.getItem("db")!)) {
      localStorage.setItem("db", JSON.stringify([]))
    }
    this.Db.set(JSON.parse(localStorage.getItem("db")!));

  }


  protected save = () => localStorage.setItem("db", JSON.stringify(this.Db()!))


  public add(draw: IDb) {
    this.Db.update(e => [...e!, draw]);
    this.save();
  }

  public addParticipant(db: IDb, participant: IParticipants) {
    db.participants = [participant, ...db.participants ?? []]!;
    this.save();
  }

  public deleteParticipant(db: IDb, participant: IParticipants) {


   if(!(confirm(`Tem certeza que ${participant.name}?`) || false))
    return;

    const luckyDrawsArray = db.luckyDraws?.filter(l => l.idParticipant == participant.id)!;
    luckyDrawsArray.forEach(l => this.selectionCard(participant, l));


    const currentParticipant = db.participants?.filter(e => e.id !== participant.id);
    db.participants = [...currentParticipant!];
    this.save();
  }

  public addNumbers(participant: IParticipants, card: ILuckyDraw) {

    card.click = !card.click;
    card.idParticipant = participant!.id;
    participant.numbers = [card, ...participant.numbers];
    this.save();

  }

  public selectionCard(participant: IParticipants, card: ILuckyDraw) {
    this.toggleCardSelection(card, participant);
    this.save();


  }



  private toggleCardSelection(card: ILuckyDraw, participant: IParticipants) {
    card.click = !card.click;
    card.idParticipant = '';

    participant.numbers = [
      ...participant.numbers.filter(e => e.idNumberSelect !== card.idNumberSelect)
    ];
  }

  public getById(id: string) {
    if (!this.Db()!.some(e => e.id === id)) {
      throw new Error(`o elemento pesquisado com o id ${id} não existe`)
    }
    return this.Db()!.find(e => e.id === id);
  }







}
