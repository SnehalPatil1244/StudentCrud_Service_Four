import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Istudent } from '../../models/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
StdArr !: Istudent[]
  constructor( private stdservice : StudentService,
              private matdialog : MatDialog,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.stdservice.fetchstds()
    .subscribe({
      next : data =>{
        this.StdArr = data
      }
    })
  }

  onRemove(stdId : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want Remove this Id ${stdId}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.stdservice.onstudentRemove(stdId)
        .subscribe({
          next : data => this.snackbar.opensnackbar(data.msg),
          error : err => this.snackbar.opensnackbar(err.msg)
        })
      }
    })
  }

  onEdit(std : Istudent){
    this.stdservice.EditStudentsub$.next(std)
  }
  trackByFun(index : number, Std : Istudent){
    return Std.stdId
  }

}
