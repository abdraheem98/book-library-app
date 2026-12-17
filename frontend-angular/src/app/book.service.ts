import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from './book.model';

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);
  private api = 'http://localhost:5000/api/books';

  list(search = ''): Observable<Book[]> {
    const suffix = search ? `?search=${encodeURIComponent(search)}` : '';
    return this.http.get<Book[]>(`${this.api}${suffix}`);
  }
  create(book: Book): Observable<Book> { return this.http.post<Book>(this.api, book); }
  update(id: string, book: Book): Observable<Book> { return this.http.put<Book>(`${this.api}/${id}`, book); }
  remove(id: string): Observable<{ message: string }> { return this.http.delete<{ message: string }>(`${this.api}/${id}`); }
}
