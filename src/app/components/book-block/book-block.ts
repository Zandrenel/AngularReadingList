import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-book-block',
  imports: [],
  templateUrl: './book-block.html',
  styleUrl: './book-block.css',
})
export class BookBlock {

  @Input({required: true}) book: any;
  
}
