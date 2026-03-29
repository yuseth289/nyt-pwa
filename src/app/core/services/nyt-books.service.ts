import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Book, BooksListResponse, BuyLink, ListOption, NytApiResponse } from '../models/book.model';

interface RawBook {
  rank: number;
  rank_last_week: number;
  weeks_on_list: number;
  title: string;
  description: string;
  author: string;
  contributor: string;
  publisher: string;
  primary_isbn10: string;
  primary_isbn13: string;
  book_image: string | null;
  amazon_product_url: string | null;
  buy_links: Array<{ name: string; url: string }>;
}

interface RawListResults {
  list_name: string;
  display_name: string;
  bestsellers_date: string;
  published_date: string;
  books: RawBook[];
}

@Injectable({
  providedIn: 'root',
})
export class NytBooksService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.nytApiBaseUrl;
  private readonly apiKey = environment.nytApiKey;

  getCurrentSeriesBooks(): Observable<BooksListResponse> {
    return this.getListByDate('current', 'series-books');
  }

  getListByDate(date: string, listName: string): Observable<BooksListResponse> {
    return this.http
      .get<NytApiResponse<RawListResults>>(`${this.apiBaseUrl}/lists/${date}/${listName}.json`, {
        params: this.buildParams(),
      })
      .pipe(map((response) => this.mapListResponse(response.results)));
  }

  getBestSellerListNames(): Observable<ListOption[]> {
    return this.http
      .get<NytApiResponse<{ results: Array<Record<string, string>> }>>(`${this.apiBaseUrl}/lists/names.json`, {
        params: this.buildParams(),
      })
      .pipe(
        map((response) =>
          response.results.results.map((item) => ({
            listName: item['list_name_encoded'],
            displayName: item['display_name'],
            newestPublishedDate: item['newest_published_date'],
            oldestPublishedDate: item['oldest_published_date'],
            updated: item['updated'],
          })),
        ),
      );
  }

  getOverview(date = 'current'): Observable<NytApiResponse<unknown>> {
    return this.http.get<NytApiResponse<unknown>>(`${this.apiBaseUrl}/lists/overview.json`, {
      params: this.buildParams({ published_date: date }),
    });
  }

  searchBookReviews(filters: { title?: string; author?: string; isbn?: string }): Observable<NytApiResponse<unknown>> {
    return this.http.get<NytApiResponse<unknown>>(`${this.apiBaseUrl}/reviews.json`, {
      params: this.buildParams(filters),
    });
  }

  getBestSellerHistory(filters: {
    title?: string;
    author?: string;
    publisher?: string;
    isbn?: string;
    offset?: number;
  }): Observable<NytApiResponse<unknown>> {
    return this.http.get<NytApiResponse<unknown>>(`${this.apiBaseUrl}/lists/best-sellers/history.json`, {
      params: this.buildParams(filters),
    });
  }

  getDateBasedList(date: string, listName: string): Observable<BooksListResponse> {
    return this.getListByDate(date, listName);
  }

  private buildParams(extraParams?: Record<string, string | number | undefined>): HttpParams {
    let params = new HttpParams().set('api-key', this.apiKey);

    for (const [key, value] of Object.entries(extraParams ?? {})) {
      if (value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return params;
  }

  private mapListResponse(results: RawListResults): BooksListResponse {
    return {
      listName: results.list_name,
      displayName: results.display_name,
      bestsellersDate: results.bestsellers_date,
      publishedDate: results.published_date,
      books: results.books.map((book) => this.mapBook(book)),
    };
  }

  private mapBook(book: RawBook): Book {
    return {
      rank: book.rank,
      rankLastWeek: book.rank_last_week,
      weeksOnList: book.weeks_on_list,
      title: book.title,
      description: book.description,
      author: book.author,
      contributor: book.contributor,
      publisher: book.publisher,
      primaryIsbn10: book.primary_isbn10,
      primaryIsbn13: book.primary_isbn13,
      bookImage: book.book_image,
      amazonUrl: book.amazon_product_url,
      buyLinks: (book.buy_links ?? []).map((link): BuyLink => ({
        name: link.name,
        url: link.url,
      })),
    };
  }
}
