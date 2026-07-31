import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';

import { About } from './component/about/about';
import { Skills } from './component/skills/skills';
import { Projects } from './component/projects/projects';
import { Contact } from './component/contact/contact';
import { Footer } from './component/footer/footer';
import { Hero } from './component/hero/hero';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,About,Skills,Projects,Contact,Footer,Hero,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
