import { ChangeDetectorRef, Component, inject,ChangeDetectionStrategy } from '@angular/core';
import { Http } from '../../services/http';
import { Table } from '../../components/table/table';
import { IEmployee } from '../../types/employee';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { EmployeeForm } from './employee-form/employee-form';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import {  combineLatest, debounceTime } from 'rxjs';
import { PagedData } from '../../types/paged-data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee',
  imports: [Table,
    MatButtonModule,
    MatInputModule,ReactiveFormsModule, 
    MatFormFieldModule,
  ],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Employee {

  
  httpService = inject(Http);
    cdr = inject(ChangeDetectorRef);
  pagedEmployeeData! : PagedData<IEmployee>
  showCols = ['id', 'name', 'email','phone', {
    key : "action",
    format:() => {
      return ["Edit", "Delete", "Attendance"]
    }
  }];
  filter : any = {
    pageIndex : 0,
    pageSize:2,
  };
  ngOnInit(){
   this.getLatestData();
   this.searchControl.valueChanges.pipe(debounceTime(250))
   .subscribe((result : string | null) => {
    // console.log(result);
    this.filter.search = result;
    this.filter.pageIndex =0;
    this.getLatestData();
   })
  }
  searchControl = new FormControl('');
  totalData!:number;
  getLatestData(){
     this.httpService.getEmployeeList(this.filter).subscribe((result) => {
      this.pagedEmployeeData = result;
      this.cdr.detectChanges();
    });
  }
  edit(employee:IEmployee){
  let ref = this.dialog.open(EmployeeForm, {
      panelClass:'m-auto',
      data:{
        employeeId: employee.id,
      },
    });
    ref.afterClosed().subscribe(result => {
      this.getLatestData();
    });
  }
  delete(employee:IEmployee){
    this.httpService.deleteEmployee(employee.id).subscribe(() => {
      alert('Record Deleted.');
      this.getLatestData();
    });
  }

  add(){
    this.openDialog();
  }
  readonly dialog = inject(MatDialog);
  openDialog(): void {
   let ref = this.dialog.open(EmployeeForm, {
      panelClass:'m-auto',
      data:{
        
      }
    });
    ref.afterClosed().subscribe(result => {
      this.getLatestData();
    });
  }
 pageChange(event:any){
    console.log(event);
    this.filter.pageIndex = event.pageIndex;
    this.getLatestData();
  }
  router = inject(Router);
  onRowClick(event:any){
    if(event.btn == "Edit"){
      this.edit(event.rowData)
    }
    if(event.btn == "Delete"){
      this.delete(event.rowData)
    }
    if(event.btn == "Attendance"){
      this.router.navigateByUrl("/attendance/"+event.rowData.id);
    }
  }
 
}
