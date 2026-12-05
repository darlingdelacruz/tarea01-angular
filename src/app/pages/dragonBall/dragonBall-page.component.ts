import { Component, signal } from '@angular/core';
import { DragonBallCharacterListComponent } from '../../components/dragonBall-List/dragonBall-character-list.component';
import { CharacterAddComponent } from '../../components/character-add/character-add.component';
import type { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'app-dragonball-page',
  imports: [DragonBallCharacterListComponent, CharacterAddComponent],
  templateUrl: './dragonBall-page.component.html',
})
export class DragonBallComponent {

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 9001 },
    { id: 2, name: 'Vegeta', power: 8000 },
    { id: 3, name: 'Piccolo', power: 3000 },
    { id: 4, name: 'Yamcha', power: 500 },
  ]);

  addCharacter(character: Character) {
    this.characters.update((list) => [...list, character]);
  }
}
