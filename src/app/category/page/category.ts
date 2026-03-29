import { Component, OnInit } from '@angular/core';
import { CreateCategory } from "../components/create-category/create-category";
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { CategoryDTO } from '../../model/categoryDTO';
import { CategoryService } from '../../../shared/services/category-service';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category',
  imports: [CommonModule, MatDialogModule, MatButtonModule, RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {

  categories: CategoryDTO[] = [];

   // 🔥 clave: usar observable directamente
  categories$!: Observable<CategoryDTO[]>;

  constructor(private categoryService: CategoryService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.categories$ = this.categoryService.getCategories();
  }

  openModal() {

    this.dialog.open(CreateCategory, {
      width: '1000px',
    });

  }
}
