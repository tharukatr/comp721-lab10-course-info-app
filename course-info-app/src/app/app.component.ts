import { Component } from '@angular/core';
import { CoursesComponent } from './courses/courses.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CoursesComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'My Courses List with Info';
}
