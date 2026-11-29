using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using FluentValidation;
using GePro.API.Contracts;
using GePro.API.Validators;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace GePro.API.Tests.Validators;

public class RequestValidationTests
{
    private const string Secret = "clave-solo-para-tests-0123456789-abcdef";

    private static WebApplicationFactory<Program> CrearFabrica()
    {
        return new WebApplicationFactory<Program>()
            .WithWebHostBuilder(builder =>
            {
                builder.UseSetting("ConnectionStrings:DefaultConnection", "Server=(local);Database=GeProTests;Integrated Security=true;TrustServerCertificate=true");
                builder.UseSetting("JwtTokenConfig:Secret", Secret);
            });
    }

    [Fact]
    public void Resolve_ValidadorDeSigninRequest_DevuelveSigninRequestValidator()
    {
        using var factory = CrearFabrica();
        using var scope = factory.Services.CreateScope();

        var validator = scope.ServiceProvider.GetRequiredService<IValidator<SigninRequest>>();

        Assert.IsType<SigninRequestValidator>(validator);
    }

    [Fact]
    public async Task Authenticate_UsuarioYContrasenaSoloEspacios_Devuelve400ConErroresPorCampo()
    {
        using var factory = CrearFabrica();
        var client = factory.CreateClient();
        var request = new { UserName = "   ", Password = "   " };

        var response = await client.PostAsJsonAsync("/api/Authentication/Authenticate", request);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);

        var body = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.Equal(400, body.GetProperty("status").GetInt32());

        var errors = body.GetProperty("errors");
        Assert.True(errors.TryGetProperty("UserName", out _));
        Assert.True(errors.TryGetProperty("Password", out _));
    }
}
