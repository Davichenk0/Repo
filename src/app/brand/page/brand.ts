import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CreateBrand } from '../components/create-brand/create-brand';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { BrandService } from '../../../shared/services/brand-service';
import { BrandDTO } from '../../model/brandDTO';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brand',
   imports: [CommonModule, MatDialogModule, MatButtonModule, RouterLink],
  templateUrl: './brand.html',
  styleUrls: ['./brand.css']
})
export class BrandComponent implements OnInit {

    brands$!: Observable<BrandDTO[]>;
  

  constructor(private dialog: MatDialog, private brandService: BrandService) {

  }

  ngOnInit(): void {
    this.brands$ = this.brandService.getBrands();
  }

  openModal() {

    this.dialog.open(CreateBrand, {
      width: '1000px',
    });

  }

}