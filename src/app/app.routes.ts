import { Routes } from '@angular/router';
import { SeriesBooksPageComponent } from './features/series-books/pages/series-books-page/series-books-page.component';

export const routes: Routes = [
  {
    path: '',
    component: SeriesBooksPageComponent,
    title: 'NYT Books | Series Books',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
