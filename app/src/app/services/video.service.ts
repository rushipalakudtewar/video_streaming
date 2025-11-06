import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VideoService {

 private baseUrl = 'http://localhost:5000/api/videos';

  constructor(private http: HttpClient) {}

  uploadVideo(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/upload`, formData);
  }

  getVideoStream(filename: string): string {
    return `${this.baseUrl}/stream/${filename}`;
  }
}
