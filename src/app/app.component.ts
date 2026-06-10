import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Job-TD-Form-Task-2';
   @ViewChild('jobForm') jobForm!:NgForm

   onSubmit(form: NgForm){
    if(this.jobForm.invalid){
      this.jobForm.form.markAllAsTouched()
    }else{
    this.jobForm.reset();

    }
  }
}
