import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  openGitHub():void{
    window.open('https://github.com/somama123/','_blank');
  }
}
