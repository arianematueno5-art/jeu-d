import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from "./components/header/header";
import { Main } from "./components/main/main";
import { Footer } from "./components/footer/footer";
import { Age } from './age/age';
import { Devinette } from './devinette/devinette';
import { Meteo } from './meteo/meteo';

@Component({
  selector: 'app-root',
  imports: [ Header, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('composant');
}
