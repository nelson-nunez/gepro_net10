using GePro.DataAccess.GenericRepositories;
using GePro.Model.Model;
using Microsoft.EntityFrameworkCore;

namespace GePro.DataAccess.Repositories
{
    public interface ICustomerRepository : IRepository<Customer>
    {
        /// <summary>Clientes con su Person y Address; filtra por nombre o apellido si se indica.</summary>
        Task<IReadOnlyList<Customer>> SearchAsync(string? personName, CancellationToken ct);

        Task<Customer?> GetDetailAsync(int id, CancellationToken ct);
    }

    public class CustomerRepository(DbModelContext context) : Repository<Customer>(context), ICustomerRepository
    {
        public async Task<IReadOnlyList<Customer>> SearchAsync(string? personName, CancellationToken ct)
        {
            var query = WithPerson();
            if (!string.IsNullOrWhiteSpace(personName))
                query = query.Where(c => c.Person.Name.Contains(personName) || c.Person.LastName.Contains(personName));

            return await query.OrderBy(c => c.Person.LastName).ThenBy(c => c.Person.Name).ToListAsync(ct);
        }

        public async Task<Customer?> GetDetailAsync(int id, CancellationToken ct) =>
            await WithPerson().FirstOrDefaultAsync(c => c.Id == id, ct);

        private IQueryable<Customer> WithPerson() =>
            DbSet.AsNoTracking().Include(c => c.Person).ThenInclude(p => p.Address);
    }
}
