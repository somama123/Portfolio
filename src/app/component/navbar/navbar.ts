import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  scrollToSection(sectionId: string): void {

    const section = document.getElementById(sectionId);

    if (section) {

      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }

}