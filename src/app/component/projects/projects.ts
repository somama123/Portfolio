import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  opengithub(project:string):void{
    let url='';
    if(project=='todo'){
      url='https://github.com/somama123/ToDoList';
    }
    else if(project=='compline'){
      url='https://github.com/somama123/ComplaintManagementSystem';
    }
    window.open(url,'_blank');

  }
}
