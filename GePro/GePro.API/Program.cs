using FluentValidation;
using GePro.API.Extensions;
using GePro.API.Middleware;
using GePro.API.Security;
using GePro.API.Validators;
using GePro.Business;
using GePro.DataAccess;
using Serilog;

var builder = WebApplication.CreateBuilder(args);

builder.Host.UseSerilog((context, logger) => logger
    .ReadFrom.Configuration(context.Configuration)
    .WriteTo.Console());

// Filtro global: valida cada request con su validador antes de ejecutar la acción (400 si es inválido).
builder.Services.AddControllers(options => options.Filters.Add<ValidationFilter>());

// Registra en DI todos los validadores de GePro.API; el tipo indicado solo ubica el ensamblado a escanear.
// Sin este registro el filtro no encuentra validadores y deja pasar los requests sin validar.
builder.Services.AddValidatorsFromAssemblyContaining<SigninRequestValidator>();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi(options => options.AddDocumentTransformer<BearerSecurityTransformer>());

builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<DomainExceptionHandler>();

builder.Services.AddDataAccess(builder.Configuration.GetConnectionString("DefaultConnection")!);
builder.Services.AddBusiness();
builder.Services.AddJwtAuthentication();

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];

builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularClient", policy => policy
        .WithOrigins(allowedOrigins)
        .AllowAnyHeader()
        .AllowAnyMethod());
});

var app = builder.Build();

app.UseSerilogRequestLogging();
app.UseExceptionHandler();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/openapi/v1.json", "GePro API v1");
        options.RoutePrefix = "swagger";
    });
}

app.UseHttpsRedirection();

app.UseCors("AngularClient");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();

// Necesario para WebApplicationFactory<Program> en los tests de integración.
public partial class Program;
