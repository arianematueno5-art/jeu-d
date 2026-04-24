import { Component } from '@angular/core';
import { NgIf } from "../../../node_modules/@angular/common/types/_common_module-chunk";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-devinette',
  imports: [FormsModule],
  templateUrl: './devinette.html',
  styleUrl: './devinette.css',
})
export class Devinette {
verifierTentative() {
throw new Error('Method not implemented.');
}
message='';
essaisRestants =5 ;
fini= false;
tentative: number | null = null;

deviner() {
  if (this.tentative === null || this.fini) return;

  const nombreADeviner = 42; // Le nombre à deviner

      this.essaisRestants--;

  if (this.tentative === nombreADeviner) {
    this.message = "Félicitations ! Vous avez deviné le nombre.";
    this.fini = true;

  } else if (this.tentative < nombreADeviner) {
    this.message = "Trop petit ! Essayez un nombre plus grand.";
  
    } else {
      this.message = "Trop grand ! Essayez un nombre plus petit.";
      
    }
    if (this.essaisRestants === 0 && !this.fini) {
      this.message = "Désolé, vous avez perdu. Le nombre était " + nombreADeviner + ".";
      this.fini = true;
    }

  }
}

