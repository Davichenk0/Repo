import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BrandService } from '../../../../shared/services/brand-service';
import { Router } from '@angular/router';
import { BrandDTO } from '../../../model/brandDTO';

@Component({
  selector: 'app-create-brand',
  imports: [FormsModule, CommonModule],
  templateUrl: './create-brand.html',
  styleUrl: './create-brand.css',
})
export class CreateBrand {
  brand: BrandDTO = {
    brandId: '',
    name: '',
    description: ''
  };

  loading: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private brandService: BrandService, private router: Router) {}

  onSubmit(): void {
    if (this.loading) return;

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Crear objeto sin categoryId para el POST
    const BrandData = {
      name: this.brand.name,
      description: this.brand.description
    };

    console.log('Enviando marca:', BrandData);

    this.brandService.createBrand(BrandData as BrandDTO).subscribe({
      next: (response: BrandDTO) => {
        console.log('Respuesta exitosa:', response);
        this.successMessage = 'Marca creada exitosamente';
        this.resetForm();
        this.loading = false;
        setTimeout(() => {
          this.router.navigate(['/manage/brand']);
        }, 1500);
      },
      error: (error: any) => {
        console.error('Error en la solicitud:', error);
        this.errorMessage = error.error?.message || 'Error al crear la marca';
        this.loading = false;
      }
    });
  }

  resetForm(): void {
    this.brand = {
      brandId: '',
      name: '',
      description: ''
    };
  }
}