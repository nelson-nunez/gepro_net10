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
    public void Validate_UserNameDe65Caracteres_FallaEnUserName()
    {
        var request = new SigninRequest { UserName = new string('a', 65), Password = "clave" };

        var result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(r => r.UserName)
            .WithErrorMessage("El usuario no puede superar los 64 caracteres.");
    }

    [Fact]
    public void Validate_UserNameDe64Caracteres_EsValido()
    {
        var request = new SigninRequest { UserName = new string('a', 64), Password = "clave" };

        var result = validator.TestValidate(request);

        result.ShouldNotHaveValidationErrorFor(r => r.UserName);
    }

    [Fact]
    public void Validate_PasswordDe129Caracteres_FallaEnPassword()
    {
        var request = new SigninRequest { UserName = "admin", Password = new string('a', 129) };

        var result = validator.TestValidate(request);

        result.ShouldHaveValidationErrorFor(r => r.Password)
            .WithErrorMessage("La contraseña no puede superar los 128 caracteres.");
    }

    [Fact]
    public void Validate_PasswordDe128Caracteres_EsValida()
    {
        var request = new SigninRequest { UserName = "admin", Password = new string('a', 128) };

        var result = validator.TestValidate(request);

        result.ShouldNotHaveValidationErrorFor(r => r.Password);
    }

    [Fact]
    public void Validate_RequestValido_NoTieneErrores()
    {
        var request = new SigninRequest { UserName = "admin", Password = "clave" };

        var result = validator.TestValidate(request);

        result.ShouldNotHaveAnyValidationErrors();
    }
}
