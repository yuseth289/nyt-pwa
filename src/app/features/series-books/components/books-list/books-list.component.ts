import { Component, input } from '@angular/core';
import { Book } from '../../../../core/models/book.model';
import { BookCardComponent } from '../book-card/book-card.component';

@Component({
  selector: 'app-books-list',
  imports: [BookCardComponent],
  templateUrl: './books-list.component.html',
  styleUrl: './books-list.component.css',
})
export class BooksListComponent {
  readonly books = input.required<Book[]>();
}
