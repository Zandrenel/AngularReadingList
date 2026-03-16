import {  Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularReadingList');
  protected theme: string;
  protected asideClasses: string = "col-span-1 bg-[var(--color-highlight)]";
   protected mainClasses: string = "col-span-6 h-screen";
  protected asideClosed = false;
  
  constructor(){
    this.theme = localStorage.getItem('theme') || 'default';
  }

  getAsideClasses(){
    return this.asideClasses;
  }

  getMainClasses(){
    return this.mainClasses;
  }

  toggleAside(){
    
    if(this.asideClosed){
      this.asideClasses = "col-span-1 bg-[var(--color-highlight)]"
      this.mainClasses = "col-span-6 h-screen"
    } else {
      this.asideClasses = "hidden bg-[var(--color-highlight)]"
      this.mainClasses = "col-span-7 h-screen"
    }
     this.asideClosed = !this.asideClosed
  }
  
  ngOnInit(){
    this.changeTheme();
  }
  
  changeTheme(){
    const theme = this.theme;
    
    localStorage.setItem('theme',this.theme)
    document.documentElement.setAttribute('data-theme',this.theme);
  }
  
}
