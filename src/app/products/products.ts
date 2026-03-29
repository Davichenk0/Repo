import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product-service';
import { Product } from '../model/product';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { ProductDetail } from '../product-detail/product-detail';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CatalogoComponent } from "../catalog/catalog";

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatButtonModule, CatalogoComponent],
      
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: Product[] = [];
  productSelected!: Product;

  precio:number = 500000;
  nombre:string = '';
  marca:string = '';

  constructor(private service: ProductService, private dialog: MatDialog) {
  }
  ngOnInit(): void {
    this.service.getDevices().subscribe({
      next: (data) => this.products = data, error:
        (err) => console.error('Error cargando productos', err)
    });
  }

  getImage(imagen: string) {
    let path = imagen;
    let newPath = path.replace(/^\//, "");
    return newPath;
  }

  openModal(id: number) {

    this.service.getDevicesById(id).subscribe({
      next: (data) => {
        this.productSelected = data;
        this.dialog.open(ProductDetail, {
          width: '600px',
          data: this.productSelected
        });
      }, error:
        (err) => console.error('Error cargando producto por id', err)
    });


  }

  onFilterChange():void{
    console.log("precio", this.precio);
    console.log("marca", this.marca)

    this.service.getFilterDevices(this.precio, this.nombre, this.marca).subscribe({
      next: (data) => {
        console.log("llegó el filtro", data);
        this.products = data;
      }, error:
        (err) => console.error('Error cargando productos filtrados', err)
    });
  }
trackById(index: number, item: Product) {
  return item.idCelular;
}
}
