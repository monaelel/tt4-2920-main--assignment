import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaterialService } from '../../services/material.service';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-material-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './material-form.component.html',
  styleUrl: './material-form.component.scss'
})
export class MaterialFormComponent {
  errorMessage='';
  submitting = false;

  form = {
    course_code: '',
    course_name: '',
    professor: '',
    semester: '',
    title: '',
    url: '',
    description: ''
  }

  constructor(
    private readonly materialService: MaterialService,
    private readonly router: Router,
    private readonly authService: AuthService
  ){
    if(!this.authService.getToken()){
      this.router.navigate(['/login']);
    }
  }

  submit(){
    this.submitting = true;

    this.materialService.create(
      this.form.course_code, this.form.course_name,
      this.form.professor, this.form.semester,
      this.form.title, this.form.url, this.form.description).subscribe({
        next: ()=>{
          this.router.navigate(['/materials']);
          this.submitting = false;
        },
        error: (err)=>{
          this.errorMessage = err.error.error;
          this.submitting = false;
        }
      })
  }
}
