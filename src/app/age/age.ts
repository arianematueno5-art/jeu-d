import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-age',
  imports: [FormsModule],
  templateUrl: './age.html',
  styleUrl: './age.css',
})
export class Age {
  age: number | null = null;
color: string = '';
message: string = '';


verifierAge() {
  if (this.age === null) return;

  if (this.age >= 21) {
      this.message = "Vous êtes majeur.";
      this.color = "text-green-500";
  }
    else if (this.age < 21) {
      this.message = "Vous êtes mineur.";
      this.color = "text-red-500";
  }
    else {
      this.message = "Erreur.";
      this.color = "text-yellow-500";
  }
}
}