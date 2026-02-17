import { Component } from '@angular/core';
import { GridList } from '../grid-list/grid-list';
import { Book } from '../../models/book.model';


@Component({
  selector: 'app-book-view',
  imports: [
    GridList
  ],
  templateUrl: './book-view.html',
  styleUrl: './book-view.css',
})
export class BookView {

  testBooks: Book[] = [
    {
      title:'aaaaa',
      author:'aaaab'
    },
    {
      title:'aaann',
      author:'aaaab'
    },    {
      title:'aaabb',
      author:'aaaab'
    },    {
      title:'aaacc',
      author:'aaaab'
    },    {
      title:'aaadd',
      author:'aaaab'
    },    {
      title:'aaass',
      author:'aaaab'
    },    {
      title:'aaaads',
      author:'aaaab'
    },    {
      title:'aakka',
      author:'aaaab'
    },    {
      title:'aaooa',
      author:'aaaab'
    },    {
      title:'aappa',
      author:'aaaab'
    },    {
      title:'aaeea',
      author:'aaaab'
    }
  ]
  
}
