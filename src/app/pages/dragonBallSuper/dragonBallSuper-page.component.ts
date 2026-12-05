import { Component, inject, signal } from '@angular/core';
import { DragonBallCharacterListComponent } from '../../components/dragonBall-List/dragonBall-character-list.component';
import { CharacterAddComponent } from '../../components/character-add/character-add.component';
import { DragonBallService } from '../../services/dragonBall.service';

@Component({
  selector: 'app-dragonball-super-page',
  imports: [DragonBallCharacterListComponent, CharacterAddComponent],
  templateUrl: './dragonBallSuper-page.component.html',
})
export class DragonBallSuperComponent {


      public dragonBallService =inject (DragonBallService);



}
