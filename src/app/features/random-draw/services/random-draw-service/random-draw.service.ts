import { TypeLuckyDraw } from "@/shered/enums/Type-lucky-draw";
import { IDb } from "@/shered/interfaces/IDb";
import ILuckyDraw from "@/shered/interfaces/ILucky-draw";
import { IParticipants, ParticipantBase, participantName } from "@/shered/interfaces/IParticipants";
import { Injectable, signal, computed } from "@angular/core";
import { Subject, timer, take, tap, last, delay, map, finalize, takeUntil, switchMap } from "rxjs";


export interface IWinning {
  winning?: ParticipantBase,
  winningNumberTicket?: ILuckyDraw,


}

@Injectable({
  providedIn: 'root'
})
export class RandomDrawService {

  private selectedDraw = signal<IDb | null>(null);
  private eligibleTickets = signal<ILuckyDraw[]>([]);
  private currentParticipants = signal<ParticipantBase[]>([]);
  private winning = signal<ParticipantBase | null>(null)
  private winningNumberTicket = signal<ILuckyDraw | null>(null);
  private winningNameTicket = signal<ParticipantBase | null>(null)

  private click = signal<boolean>(false);


  public readonly selectedDrawReadonly = this.selectedDraw.asReadonly();
  public readonly eligibleTicketsReadonly = this.eligibleTickets.asReadonly();
  public readonly currentParticipantsReadonly = this.currentParticipants.asReadonly();
  public readonly winningReadonly = this.winning.asReadonly();
  public readonly winningNumberTicketReadonly = this.winningNumberTicket.asReadonly();
  public readonly winningNameTicketReadonly = this.winningNameTicket.asReadonly();


  public setSelectedDraw = (db: IDb | null) => this.selectedDraw.set(db);
  public setEligibleTickets = (luckyDraw: ILuckyDraw[]) => this.eligibleTickets.set(luckyDraw);
  public setCurrentParticipants = (participant: ParticipantBase[]) => this.currentParticipants.set(participant);

  public setWinning = (participant: ParticipantBase | null) => this.winning.set(participant);
  public setWinningNumberTicket = (luckyDraw: ILuckyDraw | null) => this.winningNumberTicket.set(luckyDraw);
  public setWinningNameTicket = (participant: ParticipantBase | null) => this.winningNameTicket.set(participant);

  public viewRandom = computed(() => this.selectedDrawReadonly()?.typeLuckyDraw === TypeLuckyDraw.RifaNumerica
    ? this.winningNumberTicketReadonly()?.numberSelect
    : this.winningNameTicket()?.name
  )
  public isDisabled = computed(() => {

    return this.click() || this.selectedDrawReadonly() === null
  });

  private event$ = new Subject<void>()
  private destroy$ = new Subject<void>();


  public eventSortear() {
    this.event$.next();
  }

  public selectSorteio = (d: IDb) => {

    if (!d) {
      // console.error("inalid")
      return;
    }
    this.setSelectedDraw(d);
    this.setCurrentParticipants(d.participants || []);
    this.setEligibleTickets(d.luckyDraws!.filter(x => x.click) || [])
  };

  public Sortear = () => this.event$.pipe(
    takeUntil(this.destroy$),
    tap(_ => this.click.set(true)),
    switchMap(_ => this.precesso(),
    )
  ).subscribe(this.setWinning)

  private precesso = () => timer(0, 500).pipe(
    take(10),
    tap(this.selectWinning),
    last(),
    delay(1000),
    map(this.getWinnger),
    finalize(() => this.click.set(false))
  );


  public selectWinning = (): void => {
    if (this.selectedDrawReadonly()?.typeLuckyDraw === TypeLuckyDraw.RifaNumerica)
      this.WinNumber();
    else
      this.WinName();
  }


  private getWinnger = (): ParticipantBase => this.currentParticipantsReadonly().find(p =>
    this.selectedDrawReadonly()?.typeLuckyDraw === TypeLuckyDraw.RifaNumerica
      ? this.winningNumberTicketReadonly()?.idParticipant === p.id
      : p.id === this.winningNameTicketReadonly()?.id
  )!;



  public reset = () => {
    this.setSelectedDraw(null);
    this.setEligibleTickets([]);
    this.setCurrentParticipants([]);
    this.setWinning(null);
    this.setWinningNumberTicket(null);
    this.setWinningNameTicket(null);
    this.click.set(false);
    this.destroy$.next();
    this.destroy$.complete();

  }




  private WinNumber = () =>
    this.setWinningNumberTicket(
      this.eligibleTicketsReadonly()[Math.floor(Math.random() * this.eligibleTicketsReadonly().length)]
    );


  private WinName = () =>
    this.setWinningNameTicket(this.currentParticipantsReadonly()[Math.floor(Math.random() * this.currentParticipantsReadonly().length)]);

}
