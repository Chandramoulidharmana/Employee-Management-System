import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Dashboard } from '../../services/dashboard';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { IDepartmentData } from '../../types/dashboard';
import { Table } from '../../components/table/table';
import { PagedData } from '../../types/paged-data';
import { ILeave, LeaveStatus, LeaveType } from '../../types/leave';

@Component({
  selector: 'app-home',
  imports: [MatCardModule,BaseChartDirective, Table],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  salaryForMonth !: number
  dashboardService = inject(Dashboard)
  employeeCount!: number
  departmentCount!:number
  cdr = inject(ChangeDetectorRef);

  public barChartLegend = true;
  public barChartPlugins = [];
  departmentData!:IDepartmentData[];
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [{ data: [], label: 'Department Count' }],
  };

  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: false,
  };
  ngOnInit(){
    this.dashboardService.getDashboardData().subscribe((result) => {
      this.salaryForMonth = result.totalSalary;
      this.employeeCount = result.employeeCount;
      this.departmentCount = result.departmentCount;
      this.cdr.detectChanges();
    });
    this.dashboardService.getDepartmentData().subscribe((result) => {
      console.log(result)
      this.barChartData.labels = result.map((x) => x.name);
      this.barChartData.datasets[0].data = result.map(
        (x) => x.employeeCount
      );
        this.departmentData = result;
        this.cdr.detectChanges();
    });
    this.dashboardService.getTodayLeaveData().subscribe((result) => {
      console.log(result);
      this.leaveData = {
        data:result,
        totalData:result.length
       
      };
      this.cdr.detectChanges();
    });
  }
  leaveCols = ['employeeName',
    {
     key:'type',
        format:(rowData:ILeave) => {
          switch(rowData.type){
            case LeaveType.Casual:
              return "Casual leave";
            case LeaveType.Sick:
              return "Sick leave"
            case LeaveType.Earned:
              return "Earned leave"
          }
        }
      },
       {
        key:'status',
        format:(rowData:ILeave) => {
          switch(rowData.status){
            case LeaveStatus.Pending:
              return "Pending";
            case LeaveStatus.Rejected:
              return "Rejected"
            case LeaveStatus.Accepted:
              return "Accepted"
            case LeaveStatus.Cancelled:
              return "Cancelled"
          }
        }
      }, 'reason'
  ]
  leaveData!:PagedData<ILeave>;
  
}
