import { TypeLuckyDraw } from "@/shered/enums/Type-lucky-draw";
import { IDb } from "@/shered/interfaces/IDb";
import ILuckyDraw from "@/shered/interfaces/ILucky-draw";
import { participantNumber, participantName, ParticipantBase } from "@/shered/interfaces/IParticipants";
import { Injectable, signal } from "@angular/core";


@Injectable({
  providedIn: 'root'
})
export class DbService {

  protected db = signal<IDb[]>([]);


  public readonly DB = this.db.asReadonly();

  constructor() {
    this.init();

  }



  protected init() {
    if (!JSON.parse(localStorage.getItem("db")!))
      localStorage.setItem("db", JSON.stringify([]))

    const storage = JSON.parse(localStorage.getItem("db")!) as IDb[];
    const map = storage.map(d =>({
      ...d, participants: d.participants = d.participants?.map(p => {
        if (d.typeLuckyDraw === TypeLuckyDraw.RifaNumerica)
          return new participantNumber(p.id, p.name, p.numbers, p.gasto)
        return new participantName(p.id, p.name, p.numbers, p.gasto)
      })
    })
    )

    this.db.set(map);


  }


  private save = () => {
    const db = this.DB();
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



  public addParticipant(db: IDb, participant: ParticipantBase) {
    db.participants = [participant, ...(db.participants || [])];

    if (participant instanceof participantName)
      participant.updateGasto(db);


    this.save();

  }

  public deleteParticipant(db: IDb, participant: ParticipantBase) {
    if (!(confirm(`Tem certeza que deseja deletar o ${participant.name}?`)))
      return;


    if (participant instanceof participantName)
      this.sumValor(db, participant);
    else {
      const luckyDrawsArray = db.luckyDraws?.filter(l => l.idParticipant == participant.id)!;
      luckyDrawsArray.forEach(l => this.selectionCard(db, participant, l));
    }


    db.participants = db.participants?.filter(e => e.id !== participant.id);

    this.save();
  }


  public addNumbers(db: IDb, participant: ParticipantBase, card: ILuckyDraw) {
    card.click = !card.click;

    card.idParticipant = participant!.id;

    participant.numbers = [card, ...participant.numbers];

    participant.updateGasto(db);

    this.save();

  }

  public selectionCard(db: IDb, participant: ParticipantBase, card: ILuckyDraw) {

    this.toggleCardSelection(db, card, participant);

    this.save();
  }



  private toggleCardSelection(db: IDb, card: ILuckyDraw, participant: ParticipantBase) {

    card.click = false;

    card.idParticipant = '';

    participant.numbers = [
      ...participant.numbers.filter(e => e.idNumberSelect !== card.idNumberSelect)
    ];
    this.sumValor(db, participant);
  }

  public getById = (id: string): IDb => this.DB().find(e => e.id === id)!;


  private sumValor(db: IDb, participant: ParticipantBase) {
    db.total -= db.valorUnidade;
    participant.gasto -= db.valorUnidade;
  }
}
