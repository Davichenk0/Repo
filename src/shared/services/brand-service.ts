import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BrandDTO } from '../../app/model/brandDTO';
import { API_URL } from '../constant/varsGlobal';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  constructor(private http: HttpClient) {}

  getBrands() : Observable<BrandDTO[]> {
    return this.http.get<BrandDTO[]>(API_URL + 'brand');
  }

  getAll(): Observable<BrandDTO[]> {
    return this.http.get<BrandDTO[]>(API_URL + 'brand');
  }

  createBrand(brand: { name: string; description: string }): Observable<BrandDTO> {
    return this.http.post<BrandDTO>(API_URL + 'brand', brand);
  }
  
  createCategory(category: BrandDTO): Observable<BrandDTO> {
    return this.http.post<BrandDTO>(API_URL + 'category', category);
  }
}
