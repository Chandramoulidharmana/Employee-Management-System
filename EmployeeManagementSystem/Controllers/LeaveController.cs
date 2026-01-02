using EmployeeManagementSystem.Data;
using EmployeeManagementSystem.Entity;
using EmployeeManagementSystem.Models;
using EmployeeManagementSystem.Service;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System.Collections.Generic;

namespace EmployeeManagementSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LeaveController : ControllerBase
    {
        public readonly IRepository<Leave> leaveRepo;
        private readonly UserHelper userHelper;
        private readonly IRepository<Attendance> attendanceRepo;

        public LeaveController(IRepository<Leave> leaveRepo, UserHelper userHelper, IRepository<Attendance> attendanceRepo)
        {
            this.leaveRepo = leaveRepo;
            this.userHelper = userHelper;
            this.attendanceRepo = attendanceRepo;
        }
        [HttpPost("apply")]
        [Authorize(Roles ="Employee")]
        public async Task<IActionResult> ApplyLeave([FromBody] LeaveDto model)
        {
            //var date = TimeZoneInfo.ConvertTimeToUtc(model.LeaveDate.Value, TimeZoneInfo.Local);
            var localDate = DateTime.SpecifyKind(model.LeaveDate.Value, DateTimeKind.Local);
            var date = localDate.ToUniversalTime();
            var employeeId = await userHelper.GetEmployeeId(User);
            var leave = new Leave()
            {
                EmployeeId = employeeId.Value,
                Reason = model.Reason!,
                Type = (int)model.Type!,
                LeaveDate = date,
                Status = (int)LeaveStatus.Pending
            };
            await leaveRepo.AddAsync(leave);
            await leaveRepo.SaveChangesAsync();
            return Ok();
        }
        [HttpPost("update-status")]
        [Authorize(Roles = "Employee, Admin")]
        public async Task<IActionResult> UpdateLeaveStatus([FromBody] LeaveDto model)
        {
            var leave =await leaveRepo.FindByIdAsync(model.Id!.Value);
            var isAdmin = await userHelper.IsAdmin(User);
            if (isAdmin)
            {
                leave.Status = model.Status!.Value;
                if(model.Status.Value == (int)LeaveStatus.Accepted)
                {
                    await attendanceRepo.AddAsync(new Attendance()
                    {
                        Date = leave.LeaveDate,
                        EmployeeId = leave.EmployeeId,
                        Type = (int)AttendanceType.Leave,
                    });
                }
            }
            else
            {
                if(model.Status == (int)LeaveStatus.Cancelled)
                {
                    leave.Status = model.Status!.Value;
                }
                else
                {
                    return BadRequest();
                }
            }
                await leaveRepo.SaveChangesAsync();
            return Ok();

        }
        [HttpGet]
        [Authorize(Roles ="Employee,Admin")]
        public async Task<IActionResult> List([FromRoute] SearchOptions options)
        {
            List<Leave> list;
            if(await userHelper.IsAdmin(User)){
                list = await leaveRepo.GetAll();
            }
            else
            {
                var employeeId = await userHelper.GetEmployeeId(User);
                list = await leaveRepo.GetAll(x => x.EmployeeId == employeeId.Value);
            }
            var pagedData = new PagedData<Leave>();
            pagedData.TotalData = list.Count;
            if (options.PageIndex.HasValue)
            {
                pagedData.Data = list.Skip(options.PageIndex.Value * options.PageSize.Value)
                    .Take(options.PageSize.Value).ToList();
            }
            else
            {
                pagedData.Data = list;
            }
            return Ok(pagedData);
        }

    }

}
