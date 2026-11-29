using GePro.DataAccess.GenericRepositories;
using GePro.Model.Model.Address;
using Microsoft.EntityFrameworkCore;

namespace GePro.DataAccess.Repositories
{
    public interface INeighborhoodRepository : IRepository<Neighborhood>
    {
        Task<IReadOnlyList<Neighborhood>> ListByCityAsync(int cityId, CancellationToken ct);
    }

    public class NeighborhoodRepository(DbModelContext context) : Repository<Neighborhood>(context), INeighborhoodRepository
    {
        public async Task<IReadOnlyList<Neighborhood>> ListByCityAsync(int cityId, CancellationToken ct) =>
            await DbSet.AsNoTracking()
                .Include(n => n.City)
                .Where(n => n.CityId == cityId)
                .OrderBy(n => n.Name)
                .ToListAsync(ct);
    }
}
