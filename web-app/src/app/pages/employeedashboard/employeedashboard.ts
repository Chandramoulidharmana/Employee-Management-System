import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatAnchor } from "@angular/material/button";
import { ApplyLeave } from '../../components/apply-leave/apply-leave';
import { MatDialog } from '@angular/material/dialog';
import { Leave } from '../../services/leave';

@Component({
  selector: 'app-employeedashboard',
  imports: [MatCardModule, MatAnchor],
  templateUrl: './employeedashboard.html',
  styleUrl: './employeedashboard.scss'
})
export class Employeedashboard {

  applyLeave(){
    this.openDialog();
  }
  readonly dialog = inject(MatDialog);
   openDialog(): void {
     let ref = this.dialog.open(ApplyLeave, {
        panelClass:'m-auto',
        data:{
          
        }
      });
      ref.afterClosed().subscribe(result => {
      });
    }
    leaveService = inject(Leave)
    markAttendance(){
      this.leaveService.markPresent().subscribe({
        next:(result) => {
           alert('You are marked present for today..');
        },
       error:(e:any) => {
        // console.log(e);
        alert(e.error);
       }
      });
    }
}
