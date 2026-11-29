using System.ComponentModel.DataAnnotations;
using System.Reflection;
using System.Text.Json;
using GePro.API.Contracts;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace GePro.API.Tests.Validators;

public class ContractTests
{
    [Fact]
    public void SigninRequest_Propiedades_NoTienenAtributoRequired()
    {
        var properties = typeof(SigninRequest).GetProperties();

        foreach (var property in properties)
        {
            var required = property.GetCustomAttribute<RequiredAttribute>();
            Assert.Null(required);
        }
    }

    [Fact]
    public void ProyectoApi_Paquetes_NoReferenciaFluentValidationAspNetCore()
    {
        var csprojPath = FindFileFromRepositoryRoot("GePro.API", "GePro.API.csproj");

        var csproj = File.ReadAllText(csprojPath);

        Assert.DoesNotContain("FluentValidation.AspNetCore", csproj);
    }

    [Fact]
    public async Task GetOpenApiDocument_Authenticate400_UsaValidationProblemDetails()
    {
        using var factory = new WebApplicationFactory<Program>()
            .WithWebHostBuilder(builder =>
            {
                builder.UseEnvironment("Development");
                builder.UseSetting("ConnectionStrings:DefaultConnection", "Server=(local);Database=GeProTests;Integrated Security=true;TrustServerCertificate=true");
                builder.UseSetting("JwtTokenConfig:Secret", "clave-solo-para-tests-0123456789-abcdef");
            });

        var content = await factory.CreateClient().GetStringAsync("/openapi/v1.json");

        using var document = JsonDocument.Parse(content);
        var response400 = document.RootElement
            .GetProperty("paths")
            .GetProperty("/api/Authentication/Authenticate")
            .GetProperty("post")
            .GetProperty("responses")
            .GetProperty("400");

        Assert.Contains("ValidationProblemDetails", response400.GetRawText());
    }

    private static string FindFileFromRepositoryRoot(string folder, string fileName)
    {
        var directory = AppContext.BaseDirectory;

        while (!File.Exists(Path.Combine(directory, folder, fileName)))
        {
            directory = Directory.GetParent(directory)!.FullName;
        }

        return Path.Combine(directory, folder, fileName);
    }
}
