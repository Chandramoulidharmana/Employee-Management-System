using EmployeeManagementSystem.Entity;
using EmployeeManagementSystem.Service;
namespace EmployeeManagementSystem.Data
{
    public class DataSeedHelper
    {
        private readonly AppDbContext dbContext;
        public DataSeedHelper(AppDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public void InsertData()
        {
            if (!dbContext.Employees.Any())
            {
                
                dbContext.Employees.Add(
                    new Employee { Name = "Mouli" });
                dbContext.Employees.Add(
                    new Employee { Name = "Hemanth" });
            }
            if (!dbContext.Users.Any())
            {
                var passwordHelper = new PasswordHelper();

                var adminUser = new User()
                {
                    Email = "admin@test.com",
                    Role = "Admin",
                    ProfileImage="",
                };
                adminUser.Password = passwordHelper.HashPassword(adminUser, "12345");
                dbContext.Users.Add(adminUser);

                var employeeUser = new User()
                {
                    Email = "employee@test.com",
                    Role = "Employee",
                    ProfileImage="",
                };
                employeeUser.Password = passwordHelper.HashPassword(employeeUser, "12345");
                dbContext.Users.Add(employeeUser);
            }
            //var passwordhelper = new PasswordHelper();

            //var employee = new User()
            //{
            //    Email = "mouli@test.com",
            //    Role = "Employee",
            //    ProfileImage=""
            //};
            //employee.Password = passwordhelper.HashPassword(employee, "12345");
            //dbContext.Users.Add(employee);

            dbContext.SaveChanges();
        }
    }

}
