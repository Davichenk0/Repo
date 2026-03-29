import { Injectable } from '@angular/core';
import { API_URL } from '../constant/varsGlobal';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { CategoryDTO } from '../../app/model/categoryDTO';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  
  constructor(private http: HttpClient) {}

  getCategories() : Observable<CategoryDTO[]> {
    return this.http.get<CategoryDTO[]>(API_URL + 'category');
  }

  getAll() : Observable<CategoryDTO[]> {
    return this.http.get<CategoryDTO[]>(API_URL + 'category');
  }

   createCategory(category: CategoryDTO): Observable<CategoryDTO> {
    return this.http.post<CategoryDTO>(API_URL + 'category', category);
  }

}
