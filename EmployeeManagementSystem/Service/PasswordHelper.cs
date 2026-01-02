using EmployeeManagementSystem.Entity;
using Microsoft.AspNetCore.Identity;

namespace EmployeeManagementSystem.Service
{
    public class PasswordHelper
    {


        public string HashPassword(User user,string password)
        {
            var hasher = new PasswordHasher<User>();
            return hasher.HashPassword(user, password);
        }
        public bool VerifyPassword(User user,string hash, string password)
        {
            var hasher = new PasswordHasher<User>();
            var result = hasher.VerifyHashedPassword(user, hash, password);
            return result == PasswordVerificationResult.Success ? true : false;
        }
    }
}
