import { Component, Inject, Input } from '@angular/core';
import { Product } from '../model/product';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  

 constructor(
    public dialogRef: MatDialogRef<ProductDetail>,
    @Inject(MAT_DIALOG_DATA) public product: Product
  ) {}

  close() {
    this.dialogRef.close();
  }

}
