using GePro.API.Contracts;
using GePro.API.Validators;
using FluentValidation.TestHelper;

namespace GePro.API.Tests.Validators;

public class SigninRequestValidatorTests
{
    private readonly SigninRequestValidator validator = new SigninRequestValidator();

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void Validate_UserNameVacioOSoloEspacios_FallaEnUserName(string userName)
    {
        var request = new SigninRequest { UserName = userName, Password = "clave" };

        var result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(r => r.UserName)
            .WithErrorMessage("El usuario es obligatorio.");
    }

    [Fact]
    public void Validate_UserNameNulo_FallaEnUserName()
    {
        var request = new SigninRequest { UserName = null!, Password = "clave" };

        var result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(r => r.UserName)
            .WithErrorMessage("El usuario es obligatorio.");
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void Validate_PasswordVaciaOSoloEspacios_FallaEnPassword(string password)
    {
        var request = new SigninRequest { UserName = "admin", Password = password };

        var result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(r => r.Password)
            .WithErrorMessage("La contraseña es obligatoria.");
    }

    [Fact]
    public void Validate_PasswordNula_FallaEnPassword()
    {
        var request = new SigninRequest { UserName = "admin", Password = null! };

        var result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(r => r.Password)
            .WithErrorMessage("La contraseña es obligatoria.");
    }

    [Fact]
    public void Validate_RequestValido_NoTieneErrores()
    {
        var request = new SigninRequest { UserName = "admin", Password = "clave" };

        var result = validator.TestValidate(request);

        result.ShouldNotHaveAnyValidationErrors();
    }
}
