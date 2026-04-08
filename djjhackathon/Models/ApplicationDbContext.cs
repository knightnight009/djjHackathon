using Microsoft.EntityFrameworkCore;

namespace SoftwareRequestPortal.Models;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<SoftwareRequest> SoftwareRequests { get; set; }
}