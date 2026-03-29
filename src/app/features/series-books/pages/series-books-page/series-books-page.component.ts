import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { BooksListResponse, ListOption } from '../../../../core/models/book.model';
import { NytBooksService } from '../../../../core/services/nyt-books.service';
import { BooksListComponent } from '../../components/books-list/books-list.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { ErrorMessageComponent } from '../../../../shared/components/error-message/error-message.component';
import { LoadingComponent } from '../../../../shared/components/loading/loading.component';

@Component({
  selector: 'app-series-books-page',
  imports: [
    FormsModule,
    DatePipe,
    BooksListComponent,
    EmptyStateComponent,
    ErrorMessageComponent,
    LoadingComponent,
  ],
  templateUrl: './series-books-page.component.html',
  styleUrl: './series-books-page.component.css',
})
export class SeriesBooksPageComponent implements OnInit {
  private readonly nytBooksService = inject(NytBooksService);

  readonly listResponse = signal<BooksListResponse | null>(null);
  readonly availableLists = signal<ListOption[]>([]);
  readonly loading = signal(false);
  readonly loadingLists = signal(false);
  readonly errorMessage = signal('');
  readonly filteredBooks = computed(() => {
    const response = this.listResponse();
    const author = this.authorQuery.trim().toLowerCase();
    const title = this.titleQuery.trim().toLowerCase();

    if (!response) {
      return [];
    }

    return response.books.filter(
      (book) =>
        (!author ||
          book.author.toLowerCase().includes(author) ||
          book.contributor.toLowerCase().includes(author)) &&
        (!title || book.title.toLowerCase().includes(title)),
    );
  });

  selectedDate = '';
  selectedList = 'series-books';
  authorQuery = '';
  titleQuery = '';

  ngOnInit(): void {
    this.fetchListNames();
    this.loadCurrentSeriesBooks();
  }

  loadCurrentSeriesBooks(): void {
    this.selectedDate = '';
    this.selectedList = 'series-books';
    this.authorQuery = '';
    this.titleQuery = '';
    this.requestList('current', 'series-books');
  }

  loadCustomList(): void {
    const date = this.selectedDate || 'current';
    this.requestList(date, this.selectedList);
  }

  loadCurrentBestSellers(): void {
    this.selectedDate = '';
    this.requestList('current', this.selectedList);
  }

  private fetchListNames(): void {
    this.loadingLists.set(true);
    this.nytBooksService
      .getBestSellerListNames()
      .pipe(finalize(() => this.loadingLists.set(false)))
      .subscribe({
        next: (lists) => this.availableLists.set(lists),
        error: () => this.availableLists.set([]),
      });
  }

  private requestList(date: string, listName: string): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.nytBooksService
      .getDateBasedList(date, listName)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => this.listResponse.set(response),
        error: (error: HttpErrorResponse) => {
          this.listResponse.set(null);
          this.errorMessage.set(this.buildErrorMessage(error));
        },
      });
  }

  private buildErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 401 || error.status === 403) {
      return 'La API Key no es valida o no tiene permisos. Configura tu clave en environment.ts.';
    }

    if (error.status === 404) {
      return 'No se encontro la lista solicitada para la fecha indicada.';
    }

    if (error.status === 429) {
      return 'Se excedio el limite de peticiones de la API del New York Times.';
    }

    return 'Ocurrio un problema al consultar la API. Verifica conexion, parametros y formato de fecha AAAA-MM-DD.';
  }
}
