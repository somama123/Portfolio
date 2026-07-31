import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  name:string='';
  email:string='';
  subject:string='';
  message:string='';
  sendmessage(){
    alert("thanks for ur message i will get back to u");
    this.name='';
    this.email='';
    this.subject='';
    this.message='';

  }
}
