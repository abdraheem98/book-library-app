import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from './book.service';
import { Book } from './book.model';

const emptyBook = (): Book => ({
  title: '', author: '', isbn: '', category: 'General',
  publishedYear: null, copies: 1, availableCopies: 1, description: ''
});

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private bookService = inject(BookService);
  books: Book[] = [];
  form: Book = emptyBook();
  search = '';
  editingId: string | null = null;
  error = '';
  loading = true;
  private searchTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void { this.loadBooks(); }

  loadBooks(): void {
    this.loading = true;
    this.bookService.list(this.search).subscribe({
      next: books => { this.books = books; this.loading = false; },
      error: err => { this.error = err.error?.message || 'Unable to load books. Is the API running?'; this.loading = false; }
    });
  }

  onSearch(): void {
    if (this.searchTimer) clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.loadBooks(), 250);
  }

  save(): void {
    this.error = '';
    const payload: Book = {
      ...this.form,
      publishedYear: this.form.publishedYear === null || this.form.publishedYear === undefined
        ? null : Number(this.form.publishedYear),
      copies: Number(this.form.copies),
      availableCopies: Number(this.form.availableCopies)
    };
    const request = this.editingId
      ? this.bookService.update(this.editingId, payload)
      : this.bookService.create(payload);
    request.subscribe({
      next: () => { this.cancelEdit(); this.loadBooks(); },
      error: err => { this.error = err.error?.message || 'Unable to save book.'; }
    });
  }

  edit(book: Book): void {
    this.editingId = book._id || null;
    this.form = { ...book };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void { this.editingId = null; this.form = emptyBook(); }

  remove(book: Book): void {
    if (!book._id || !window.confirm(`Delete "${book.title}"?`)) return;
    this.bookService.remove(book._id).subscribe({
      next: () => this.loadBooks(),
      error: err => this.error = err.error?.message || 'Unable to delete book.'
    });
  }

  get totalAvailable(): number {
    return this.books.reduce((sum, book) => sum + Number(book.availableCopies || 0), 0);
  }
  get categoryCount(): number { return new Set(this.books.map(book => book.category)).size; }
}
