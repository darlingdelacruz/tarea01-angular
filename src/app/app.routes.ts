import { Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page.component';
import { CounterPageComponent } from './pages/counter/counter-page.component';
import { DragonBallComponent } from './pages/dragonBall/dragonBall-page.component';
import { DragonBallSuperComponent } from './pages/dragonBallSuper/dragonBallSuper-page.component';

export const routes: Routes = [

 {
    path: '',
    component: CounterPageComponent,
  },
  {
    path: 'hero',
    component: HeroPageComponent,
  },
  {
    path: 'dragonBall',
    component: DragonBallComponent,
  },
  {
    path: 'dragonBallSuper',
    component: DragonBallSuperComponent,
  },
  {
    path: '**',
    redirectTo: 'hero',
  },
];
