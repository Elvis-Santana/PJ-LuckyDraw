import { AfterViewInit, Component, ElementRef, inject, viewChild, Renderer2, effect, computed } from '@angular/core';
import { HeaderComponent } from "../components/header/header.component";
import { FooterComponent } from "@/core/components/footer/footer.component";

@Component({
  selector: 'app-layout',
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {





  constructor() {

  }



}
