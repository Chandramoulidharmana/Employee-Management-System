import { Component, inject, Input } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatRadioModule} from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import {MatDatepicker, MatDatepickerModule} from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from "@angular/common";
import { Http } from '../../../services/http';
import { IDepartment } from '../../../types/department';
import { MAT_DIALOG_DATA, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { Gender, IEmployee } from '../../../types/employee';
@Component({
  selector: 'app-employee-form',
  imports: [MatInputModule, FormsModule, ReactiveFormsModule,
    MatCardModule, MatSelectModule, MatRadioModule, MatButtonModule,
    MatDatepickerModule, MatIconModule,CommonModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.scss'
})
export class EmployeeForm {
  Gender:any = Gender;
  fb= inject(FormBuilder)
  @Input() employeeId!:number;
  employeeForm = this.fb.group({
    id:[0],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      gender: [Gender.Male, [Validators.required]],
      salary:[],
      departmentId: ['', Validators.required],
      jobTitle:['',[Validators.required]],
      joiningDate:[null as Date | null,[Validators.required]],
      lastWorkingDate:[null as Date | null],
      dateOfBirth:[null as Date | null, [Validators.required]]
    });

    httpService = inject(Http);
    departments:IDepartment[]=[];
    ngOnInit(){
      this.httpService.getDepartments({}).subscribe((result) => {
        this.departments = result.data;
      });
      console.log("here",this.data);
      if(this.data.employeeId){
        this.httpService.getEmployeeById(this.data.employeeId).subscribe((result:any) => {
          console.log(result);
          // this.employeeForm.patchValue(result as any);
      this.employeeForm.patchValue({
    ...result,  
    joiningDate: result.joiningDate ? new Date(result.joiningDate) : null,
    dateOfBirth: result.dateOfBirth ? new Date(result.dateOfBirth) : null,
    lastWorkingDate: result.lastWorkingDate && result.lastWorkingDate !== '0001-01-01T00:00:00'
        ? new Date(result.lastWorkingDate)
        : null
  });

          this.employeeForm.get('gender')?.disable();
          this.employeeForm.get('joiningDate')?.disable();
          this.employeeForm.get('dateOfBirth')?.disable();
        })
      }else{

      }
    }
    dialogRef = inject(MatDialogRef<EmployeeForm>);
    data = inject<EmployeeForm>(MAT_DIALOG_DATA)
   
      private formatDate(date: Date | string | null): string | null {
    if (!date) return null;
    if (date instanceof Date) return date.toISOString().split('T')[0];
    return date; // already string
  }
    onSubmit() {
  console.log(this.employeeForm.value);
  console.log("valid", this.employeeForm.valid);

 
      let value: any = { ...this.employeeForm.getRawValue() };

  value.joiningDate = value.joiningDate ? value.joiningDate.toISOString() : null;
  value.dateOfBirth = value.dateOfBirth ? value.dateOfBirth.toISOString() : null;
  value.lastWorkingDate = value.lastWorkingDate ? value.lastWorkingDate.toISOString() : null;

  console.log('Prepared payload:', value);
  if(this.data.employeeId){
    this.httpService.updateEmployeeById(this.data.employeeId, value)
    .subscribe(() =>{
      alert('Record Updated.');
      this.dialogRef.close();
    })
  } else {
  this.httpService.addEmployee(value).subscribe(() => {
    alert('Record Saved.');
    this.dialogRef.close();
  }, (error) => {
    console.error('Error:', error);
    alert('Failed to save employee. Check console for details.');
  });
}
}


}
