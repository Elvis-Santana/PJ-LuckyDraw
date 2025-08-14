import { effect, Injectable, signal } from '@angular/core';
import { IParticipants } from '../../interfaces/IParticipants';
import ILuckyDraw from '../../interfaces/ILucky-draw';
import { IDb } from '../../interfaces/IDb';


@Injectable({
  providedIn: 'root'
})
export class DbService {

  protected db = signal<IDb[]>([]);

  public readonly dbRyl = this.db.asReadonly();

  constructor() {
    this.init();



  }


  protected init() {
    if (!JSON.parse(localStorage.getItem("db")!)) {
      localStorage.setItem("db", JSON.stringify([]))
    }
    this.db.set(JSON.parse(localStorage.getItem("db")!));

  }


  private save = () => {
    const db = this.dbRyl();
    localStorage.setItem("db", JSON.stringify(db));
    this.db.update(_ => [...db]);

  }


  public add(draw: IDb) {
    this.db.update(d => [draw, ...d]);
    this.save();
  }

  public deleteSorteio(dbs: IDb[], db: IDb) {

    dbs.splice(dbs.indexOf(db), 1);
    this.save();

  }



  public addParticipant(db: IDb, participant: IParticipants) {
    db.participants = [participant, ...(db.participants || [])];
    this.save();

  }

  public deleteParticipant(db: IDb, participant: IParticipants) {


    if (!(confirm(`Tem certeza que deseja deletar o ${participant.name}?`) || false))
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

  public getById = (id: string): IDb => this.dbRyl().find(e => e.id === id)!;










}
