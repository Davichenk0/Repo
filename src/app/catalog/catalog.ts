import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-catalog',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class CatalogoComponent {

  mostrarModal = true;

  abrirModal() {
    this.mostrarModal = true;
  }

  cerrarModal() {
    console.log('cerrando');
    this.mostrarModal = false;
  }

}

