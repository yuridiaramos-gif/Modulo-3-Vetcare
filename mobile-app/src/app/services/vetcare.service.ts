import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config/app.config';

export interface VetServiceItem {
  id: number;
  name: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class VetcareService {
  constructor(private http: HttpClient) {}

  searchServices(query: string): Observable<VetServiceItem[]> {
    const params = new HttpParams().set('q', query || '');
    return this.http.get<VetServiceItem[]>(`${APP_CONFIG.NGROK_URL}/services`, { params });
  }
}
