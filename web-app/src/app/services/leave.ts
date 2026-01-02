import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { ILeave } from '../types/leave';
import { PagedData } from '../types/paged-data';
import { IAttendance } from '../types/attendance';

@Injectable({
  providedIn: 'root'
})
export class Leave {
  http = inject(HttpClient);

  applyLeave(type:number, reason:string, date:string){
   return this.http.post(environment.apiUrl + "/api/Leave/apply", {
      type,
      reason,
      leaveDate:date
    });
  }
  getLeaves(filter:any){
    var params = new HttpParams({fromObject: filter});
    return this.http.get<PagedData<ILeave>>(environment.apiUrl + "/api/Leave?"+params.toString()
   );
  }
  updateLeaveStatus(id:number, status:number){
    return this.http.post(environment.apiUrl + "/api/Leave/update-status",{
      id,
      status
    });
  }
  markPresent(){
    return this.http.post(environment.apiUrl + "/api/Attendance/mark-present", {

    });
  }
  getAttendanceHistory(filter:any){
    var params = new HttpParams({fromObject:filter});
    return this.http.get<PagedData<IAttendance>>(
      environment.apiUrl + "/api/Attendance?" + params
    );
  }
}
