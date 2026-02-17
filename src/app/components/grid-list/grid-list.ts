import { Component, Input, resource, signal, Signal } from '@angular/core';
import { BookBlock } from '../book-block/book-block';

@Component({
  selector: 'app-grid-list',
  imports: [
    BookBlock
  ],
  templateUrl: './grid-list.html',
  styleUrl: './grid-list.css',
})
export class GridList {

  @Input({required: true}) data: any[] = [];
  @Input() mode: string = '';
  
  
  pageNumber = signal(1);

  dataResource = resource({
    params: () => ({ page: this.pageNumber() }), 
    loader: ({params}) => this.fetchData(params)
  })
  
  pageSize = 9  
  
  constructor(){

  }
  
  ngOnInit(){
    
  }

  incrementPage() {
    if(this.pageNumber() < (this.data.length % this.pageSize)){      
      this.pageNumber.update((page: number) => page + 1)
    }
  }

  decrementPage() {
    if(this.pageNumber() > 1){
      this.pageNumber.update((page: number) => page - 1)
    }
  }

  fetchData(params: any): Promise<any[]>{
    return new Promise(
      (resolve) => {
	let pageNumber = params.page
	let indexStart = this.pageSize * (pageNumber-1)
	let indexEnd = (this.pageSize * (pageNumber))
	let data = this.data.slice(indexStart, indexEnd);
	
	resolve(data)
      })
  }
}
