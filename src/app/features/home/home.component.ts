import { CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent } from "@/shered/card-layout/card-layout.component";
import { TypeLuckyDraw } from "@/shered/enums/Type-lucky-draw";
import { IDb } from "@/shered/interfaces/IDb";
import { DbService } from "@/shered/services/db/db.service";
import { Component, signal, inject } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { CardDrawComponent } from "./components/card-draw/card-draw.component";
import { CardExampleFunctionComponent, ICard_example_function } from "./components/card-example-function/card-example-function.component";
import { CardTypeSelectComponent } from "./components/card-type-select/card-type-select.component";
import { ConfigLuckyDrawComponent } from "./components/config-lucky-draw/config-lucky-draw.component";
import ICardTypeSelect from "./interfaces/ICard-Type-Select";
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [CardTypeSelectComponent, ConfigLuckyDrawComponent, CardDrawComponent, MatIconModule, CardExampleFunctionComponent, CardLayoutComponent, CardHenderComponent, CardBadyComponent, CardFooterComponent,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {


  protected card_exemple = signal<ICard_example_function[]>([
    {
      title: "Benefícios da Plataforma",
      icon: "star_rate",
      img: "Gemini_Generated_Image_agycaragycaragyc.png",
      text: "Nossa plataforma oferece uma maneira fácil e segura de criar e gerenciar sorteios. Com recursos intuitivos,você pode organizar seus sorteios de forma profissional, garantindo transparência e confiabilidade para todos os participantes. Automatize todo o processo e economize tempo com nossas ferramentas especializadas.",

    },
    {
      title: "Nosso Compromisso",
      icon: "handshake",
      img: "ChatGPT Image 21 de jul. de 2025, 09_36_55.png",
      text: "Estamos comprometidos em oferecer um serviço de alta qualidade, garantindo a melhor experiência para nossos usuários. Nossa equipe trabalha constantemente para aprimorar a plataforma, mantendo os mais altos padrões de segurança e eficiência em todos os sorteios realizados.",

    },
    {
      title: "Segurança e Integridade",
      icon: "security",
      img: "ChatGPT Image 21 de jul. de 2025, 09_44_15.png",
      text: "Priorizamos a segurança e integridade em nossa plataforma, implementando medidas rigorosas de proteção de dados e garantindo total transparência em todos os sorteios. Utilizamos tecnologias avançadas de criptografia everificação para assegurar que cada sorteio seja realizado de forma justa e imparcial."
    },
    {
      title: "Usabilidade Intuitiva",
      icon: "touch_app",
      img: "ChatGPT Image 21 de jul. de 2025, 15_06_16.png",
      text: "Nossa plataforma foi desenvolvida pensando na melhor experiência do usuário, com uma interface intuitiva e fácil de usar. Navegue facilmente entre as funcionalidades, crie e gerencie seus sorteios com poucos cliques. Oferecemos um design responsivo que se adapta a qualquer dispositivo, permitindo que você acesse e controle seus sorteios de  onde estiver."
    }
  ])

  protected dbService = inject(DbService);

  public readonly db = this.dbService.DB;
  protected typeLuckyDraw = signal<TypeLuckyDraw | null>(null);
  protected cardTypeSelect = signal<ICardTypeSelect[]>([
    {
      Title: 'Rifa de Números',
      Description: 'Neste tipo de rifa, cada participante escolhe um ou mais números disponíveis. Após todos escolherem, é realizado um sorteio para definir o número vencedor.',
      Type: TypeLuckyDraw.RifaNumerica
    },
    {
      Title: 'Sorteio por nome',
      Description: 'Neste tipo de rifa, cada participante insere seu nome em  uma lista. é realizado um sorteio para definir o nome vencedor.',
      Type: TypeLuckyDraw.SorteioPorNome
    },

  ])



  public onEventSelectType = (cardTypeSelect: ICardTypeSelect) => {


    this.typeLuckyDraw.set(cardTypeSelect.Type);


  }


  public onEventResertTypeLuckyDraw = () =>
    this.typeLuckyDraw.set(null);


  public onEventDeleteSorteio = (db: IDb) =>
    this.dbService.deleteSorteio(this.db(), db);




}
