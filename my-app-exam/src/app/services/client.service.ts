import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Client } from '../interfaces/client';

interface SaveClientResponse {
  success: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.baseUrl}/api/clients`);
  }

  saveClient(client: Client): Observable<SaveClientResponse> {
    return this.http.post<SaveClientResponse>(
      `${this.baseUrl}/api/client`,
      client
    );
  }

deleteClient(id: number): Observable<void> {
  return this.http.delete<void>(`${this.baseUrl}/clientes/${id}`);
}
}
