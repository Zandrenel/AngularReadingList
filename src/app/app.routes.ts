import { Routes } from '@angular/router';
import { BookView } from './components/book-view/book-view';

export const routes: Routes = [
    {
    path: '',
    canActivate: [],
    component:  BookView
    },  
  { path: '**', redirectTo: 'error/404' }  
];
