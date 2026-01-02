import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Table } from '../../components/table/table';
import { Leave } from '../../services/leave';
import { IDepartment } from '../../types/department';
import { PagedData } from '../../types/paged-data';
import { AttendanceType, IAttendance } from '../../types/attendance';
import { Auth } from '../../services/auth';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-attendance',
  imports: [Table],
  templateUrl: './attendance.html',
  styleUrl: './attendance.scss'
})
export class Attendance {
   cdr = inject(ChangeDetectorRef);
filter = {
    pageIndex :0,
    pageSize:5,
    employeeId:''
  };
  leaveService = inject(Leave);
  employeeId! : string | null;
  showCols : any[] =[
    {
      key:"date",
      format:(rowData:IAttendance) => {
        let date = new Date(rowData.date);
        return date.getDate() + "/" + (date.getMonth() +1) + "/" + date.getFullYear();
      }
    },
    {
      key : "type",
      format:(rowData : IAttendance) => {
        switch(rowData.type){
          case AttendanceType.Leave:
            return "Leave";
          case AttendanceType.Present:
            return "Present";
        }
      }
    }
  ]
  route = inject(ActivatedRoute);
  ngOnInit(){
    this.employeeId = this.route.snapshot.paramMap.get("id");
    console.log(this.employeeId);
    this.getLatestData();
  }
  data!:PagedData<IAttendance>;
  getLatestData(){
    
    // console.log(this.filter.employeeId);
    if(this.filter.employeeId){
      this.filter.employeeId = this.employeeId as string;
    }
    this.leaveService.getAttendanceHistory(this.filter).subscribe(result => {
      this.data = result;
      this.cdr.detectChanges();
    })
  }
  pageChange(event:any){
    console.log(event);
    this.filter.pageIndex = event.pageIndex;
    this.getLatestData();
  }
}
