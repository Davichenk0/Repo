import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../../../shared/services/category-service';
import { CategoryDTO } from '../../../model/categoryDTO';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-category',
  imports: [FormsModule, CommonModule],
  templateUrl: './create-category.html',
  styleUrl: './create-category.css',
})
export class CreateCategory {
  category: CategoryDTO = {
    categoryId: '',
    name: '',
    description: ''
  };
  
  loading: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private categoryService: CategoryService, private router: Router) {}

  onSubmit(): void {
    if (this.loading) return;
    
    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Crear objeto sin categoryId para el POST
    const categoryData = {
      name: this.category.name,
      description: this.category.description
    };

    console.log('Enviando categoría:', categoryData);

    this.categoryService.createCategory(categoryData as CategoryDTO).subscribe({
      next: (response) => {
        console.log('Respuesta exitosa:', response);
        this.successMessage = 'Categoría creada exitosamente';
        this.resetForm();
        this.loading = false;
        setTimeout(() => {
          this.router.navigate(['/manage/category']);
        }, 1500);
      },
      error: (error) => {
        console.error('Error en la solicitud:', error);
        this.errorMessage = error.error?.message || 'Error al crear la categoría. Intenta de nuevo.';
        this.loading = false;
      }
    });
  }

  resetForm(): void {
    this.category = {
      categoryId: '',
      name: '',
      description: ''
    };
  }
}
