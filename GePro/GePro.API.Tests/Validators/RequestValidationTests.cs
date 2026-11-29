using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using FluentValidation;
using GePro.API.Contracts;
using GePro.API.Validators;
using GePro.Business.Services;
using GePro.Model.DTO;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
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

    private sealed class AuthenticationServiceSpy : IAuthenticationService
    {
        public int CallCount { get; private set; }

        public Task<AuthenticatedUserDTO> AuthenticateAsync(string userName, string password, CancellationToken ct)
        {
            CallCount++;
            var user = new AuthenticatedUserDTO { Id = 1, Name = userName, RoleName = "Admin" };
            return Task.FromResult(user);
        }
    }

    private static WebApplicationFactory<Program> CrearFabricaConSpy(AuthenticationServiceSpy spy)
    {
        return CrearFabrica().WithWebHostBuilder(builder =>
        {
            builder.ConfigureTestServices(services =>
            {
                services.AddSingleton<IAuthenticationService>(spy);
            });
        });
    }

    [Fact]
    public async Task Authenticate_CuerpoVacio_Devuelve400SinEjecutarLaAccion()
    {
        var spy = new AuthenticationServiceSpy();
        using var factory = CrearFabricaConSpy(spy);

        var response = await factory.CreateClient().PostAsJsonAsync("/api/Authentication/Authenticate", new { });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal(0, spy.CallCount);
    }

    [Fact]
    public async Task Authenticate_RequestValido_LlegaALaAccion()
    {
        var spy = new AuthenticationServiceSpy();
        using var factory = CrearFabricaConSpy(spy);
        var request = new { UserName = "admin", Password = "clave" };

        var response = await factory.CreateClient().PostAsJsonAsync("/api/Authentication/Authenticate", request);

        Assert.NotEqual(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal(1, spy.CallCount);
    }

    [Fact]
    public async Task Authenticate_JsonMalFormado_Devuelve400SinEjecutarLaAccion()
    {
        var spy = new AuthenticationServiceSpy();
        using var factory = CrearFabricaConSpy(spy);
        var content = new StringContent("{ \"UserName\": ", System.Text.Encoding.UTF8, "application/json");

        var response = await factory.CreateClient().PostAsync("/api/Authentication/Authenticate", content);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal(0, spy.CallCount);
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
