import { Component, input } from '@angular/core';
import { Book } from '../../../../core/models/book.model';

@Component({
  selector: 'app-book-card',
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.css',
})
export class BookCardComponent {
  readonly book = input.required<Book>();
  readonly fallbackCover = '/assets/images/no-cover.png';

  replaceCover(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.src = this.fallbackCover;
  }
}
