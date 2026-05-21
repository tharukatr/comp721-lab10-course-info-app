import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from '../course';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [NgIf, FormsModule],
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.css'],
})
export class CourseDetailComponent {
  @Input() course?: Course;
}
