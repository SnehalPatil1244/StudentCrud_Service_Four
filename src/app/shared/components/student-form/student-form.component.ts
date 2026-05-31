import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { SnackbarService } from '../../services/snackbar.service';
import { Istudent } from '../../models/std';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  editstd !: Istudent
isInEditMode : boolean = false
@ViewChild('StudentForm') StudentForm !: NgForm
  constructor( private stdservice : StudentService,
               private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.patcheditvalue()
  }
  onstdsubmit(){
    if(this.StudentForm.valid){
      let stdobj : Istudent = {
        ...this.StudentForm.value,stdId:Date.now().toString()
      }
      this.StudentForm.reset()
      this.stdservice.stdonadd(stdobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }

  patcheditvalue() {
    this.stdservice.EditStudentsub$.subscribe({
      next : data =>{
        this.editstd = data
        this.isInEditMode = true
        this.StudentForm.form.patchValue(data)
      }
    })
  }
  onUpdate(){
    if(this.StudentForm.valid){
      let updatedobj : Istudent = {
      ...this.StudentForm.value,stdId : this.editstd.stdId
      } 
       this.StudentForm.reset()
      this.isInEditMode = false
      this.stdservice.onstudentupdate(updatedobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })

     }
  }

}
