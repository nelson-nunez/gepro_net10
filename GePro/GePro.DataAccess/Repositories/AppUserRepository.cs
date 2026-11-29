using GePro.DataAccess.GenericRepositories;
using GePro.Model.ModelUser;
using Microsoft.EntityFrameworkCore;

namespace GePro.DataAccess.Repositories
{
    public interface IAppUserRepository : IRepository<AppUser>
    {
        Task<AppUser?> GetByNameWithRoleAsync(string name, CancellationToken ct);
    }

    public class AppUserRepository(DbModelContext context) : Repository<AppUser>(context), IAppUserRepository
    {
        public async Task<AppUser?> GetByNameWithRoleAsync(string name, CancellationToken ct) =>
            await DbSet.AsNoTracking().Include(u => u.Role).FirstOrDefaultAsync(u => u.Name == name, ct);
    }
}
