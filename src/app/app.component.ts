import { LayoutComponent } from "@/core/layout/layout.component"
import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LayoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'PJ-LuckyDraw';
}
