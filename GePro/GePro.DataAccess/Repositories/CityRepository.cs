using GePro.DataAccess.GenericRepositories;
using GePro.Model.Model.Address;
using Microsoft.EntityFrameworkCore;

namespace GePro.DataAccess.Repositories
{
    public interface ICityRepository : IRepository<City>
    {
        Task<IReadOnlyList<City>> ListByProvinceAsync(int provinceId, CancellationToken ct);
    }

    public class CityRepository(DbModelContext context) : Repository<City>(context), ICityRepository
    {
        public async Task<IReadOnlyList<City>> ListByProvinceAsync(int provinceId, CancellationToken ct) =>
            await DbSet.AsNoTracking()
                .Include(c => c.Province)
                .Where(c => c.ProvinceId == provinceId)
                .OrderBy(c => c.Name)
                .ToListAsync(ct);
    }
}
