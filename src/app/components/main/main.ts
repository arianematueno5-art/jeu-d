import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-main',
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})

export class Main {
personnes: Personne[] = [
      
  ];
}

interface Personne {
  id: number;
  nom: string;
  prenom: string;
  sexe: string;
  age: number;
}

