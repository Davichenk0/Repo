import { Injectable } from '@angular/core';
import { API_URL } from '../constant/varsGlobal';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { DeviceDTO } from '../../app/model/deviceDTO';

@Injectable({
  providedIn: 'root',
})
export class DeviceService {
  
  constructor(private http: HttpClient) {}

  getDevice() : Observable<DeviceDTO[]> {
    return this.http.get<DeviceDTO[]>(API_URL + 'device');
  }

  getAll() : Observable<DeviceDTO[]> {
    return this.http.get<DeviceDTO[]>(API_URL + 'device');
  }

   createDevice(device: DeviceDTO): Observable<DeviceDTO> {
    return this.http.post<DeviceDTO>(API_URL + 'device', device);
  }

}
