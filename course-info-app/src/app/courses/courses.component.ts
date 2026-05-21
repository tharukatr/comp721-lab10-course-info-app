import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Course } from '../course';
import { COURSES } from '../test-course';
import { CourseDetailComponent } from '../course-detail/course-detail.component';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [NgFor, CourseDetailComponent],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css'],
})
export class CoursesComponent {
  courses = COURSES;
  selectedCourse?: Course;

  onSelect(course: Course): void {
    this.selectedCourse = course;
  }
}
