using FluentValidation;
using GePro.API.Contracts;

namespace GePro.API.Validators
{
    public class SigninRequestValidator : AbstractValidator<SigninRequest>
    {
        // Coincide con AppUser.Name (StringLength 64).
        private const int MaxUserNameLength = 64;
        private const int MaxPasswordLength = 128;

        public SigninRequestValidator()
        {
            RuleFor(request => request.UserName)
                .NotEmpty()
                .WithMessage("El usuario es obligatorio.");

            RuleFor(request => request.UserName)
                .MaximumLength(MaxUserNameLength)
                .WithMessage($"El usuario no puede superar los {MaxUserNameLength} caracteres.");

            RuleFor(request => request.Password)
                .NotEmpty()
                .WithMessage("La contraseña es obligatoria.");

            RuleFor(request => request.Password)
                .MaximumLength(MaxPasswordLength)
                .WithMessage($"La contraseña no puede superar los {MaxPasswordLength} caracteres.");
        }
    }
}
