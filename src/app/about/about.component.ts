import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
sport=['running','abacus','chess','Musical chair']
show(a:any){

  a=this.sport
  

}
}
