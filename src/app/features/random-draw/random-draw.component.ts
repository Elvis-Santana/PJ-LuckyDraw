import { CardHenderComponent, CardLayoutComponent, CardBadyComponent } from "@/shered/card-layout/card-layout.component";
import { DbService } from "@/shered/services/db/db.service";
import { Component, OnDestroy, OnInit, inject, signal } from "@angular/core";
import { RandomDrawService } from "./services/random-draw-service/random-draw.service";
import { animate, state, style, transition, trigger } from "@angular/animations";
import { DbSelectionCardComponent } from "./components/DbSelectionCard/db-selection-card/db-selection-card.component";

@Component({
  selector: 'app-random-draw',
  imports: [CardHenderComponent, CardLayoutComponent, CardBadyComponent, DbSelectionCardComponent],
  templateUrl: './random-draw.component.html',
  styleUrl: './random-draw.component.scss'

})
export class RandomDrawComponent implements OnDestroy, OnInit {
  public randomDrawService = inject(RandomDrawService);
  private dbService = inject(DbService);

  public db = this.dbService.DB;





  ngOnInit(): void {
    this.randomDrawService.Sortear();
  }

  onEventSortear = () => {
    this.randomDrawService.eventSortear();
  }

  ngOnDestroy(): void {
    this.randomDrawService.reset();
  }

}
