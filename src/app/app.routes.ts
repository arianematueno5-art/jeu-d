import { Routes } from '@angular/router';

import { Main }    from './components/main/main';
import { Age } from './age/age';
import { Devinette } from './devinette/devinette';
import { Meteo } from './meteo/meteo';


export const routes: Routes = [
    
  // Route par défaut : quand l'URL est "/" (page d'accueil)
  { path: '', component: Main },

{path: 'age', component: Age},
{path: 'devinette', component: Devinette},
{path: 'meteo', component: Meteo},

  // Route wildcard : si l'URL n'existe pas → redirige vers l'accueil
  { path: '**', redirectTo: '' },
];
