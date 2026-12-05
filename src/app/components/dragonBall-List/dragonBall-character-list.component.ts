import { Component, input } from '@angular/core';
import type { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './dragonBall-character-list.component.html',
})
export class DragonBallCharacterListComponent {

  personajes = input.required<Character[]>();

}
