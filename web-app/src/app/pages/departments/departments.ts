import { ChangeDetectorRef, Component, inject, NgModule } from '@angular/core';
import { Http } from '../../services/http';
import { IDepartment } from '../../types/department';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { PagedData } from '../../types/paged-data';
import { Table } from '../../components/table/table';
@Component({
  selector: 'app-departments',
  imports: [
    MatButtonModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    Table,
  ],
  templateUrl: './departments.html',
  styleUrl: './departments.scss',
})
export class Departments {
  httpService = inject(Http);
  cdr = inject(ChangeDetectorRef);
  departments!: PagedData<IDepartment>;
  isFormOpen = false;
  filter = {
    pageIndex: 0,
    pageSize: 2,
  };
   showCols = ['id', 'name','action'];
  ngOnInit() {
    this.getLatestData();
  }
  getLatestData() {
    this.httpService.getDepartments(this.filter).subscribe((result) => {
      // console.log(result);
      this.departments = result;
      this.cdr.detectChanges();
    });
  }
  departmentName!: string;
  addDepartment() {
    console.log(this.departmentName);
    this.httpService.addDepartment(this.departmentName).subscribe(() => {
      alert('Records Saved.');
      this.getLatestData();
      this.isFormOpen = false;
      this.cdr.detectChanges();
    });
  }
  isEdit = false;
  editId = 0;
  editDepartment(department: IDepartment) {
    this.departmentName = department.name;
    this.isFormOpen = true;
    this.editId = department.id;
  }
  updateDepartment() {
    this.httpService
      .updateDepartment(this.editId, this.departmentName)
      .subscribe(() => {
        alert('Records Saved.');
        this.isFormOpen = false;
        this.getLatestData();
        this.editId = 0;
        this.cdr.detectChanges();
      });
  }
  delete(id: number) {
    this.httpService.deleteDepartment(id).subscribe(() => {
      alert('Records Deleted.');
      this.getLatestData();
    });
  }
   pageChange(event:any){
    console.log(event);
    this.filter.pageIndex = event.pageIndex;
    this.getLatestData();
  }
 
}
