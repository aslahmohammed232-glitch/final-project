import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  constructor(private http: HttpClient) {}

  getFakeStoreItems() {
    return this.http.get(
      'https://api.tvmaze.com/shows'
    );
  }

  getFakeStoreItemById(id: string) {
    return this.http.get(
      `https://api.tvmaze.com/shows/${id}`
    );
  }
}