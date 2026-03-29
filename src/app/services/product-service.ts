import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../model/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'http://localhost:8080/products';
 
  constructor(private http: HttpClient) {}
 
  getDevices(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getDevicesById(id:number): Observable<Product> {
    return this.http.get<Product>(this.apiUrl + "/" + id);
  }

  getFilterDevices(precio:number, nombre:string, marca:string): Observable<Product[]> {
    let urlFilter = `${this.apiUrl}/search?precio=${precio}&nombre=${nombre}&marca_nombre=${marca}`
    return this.http.get<Product[]>(urlFilter);
  }
}
