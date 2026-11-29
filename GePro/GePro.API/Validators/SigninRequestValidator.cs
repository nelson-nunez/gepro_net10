using FluentValidation;
using GePro.API.Contracts;

namespace GePro.API.Validators
{
    public class SigninRequestValidator : AbstractValidator<SigninRequest>
    {
        public SigninRequestValidator()
        {
            RuleFor(request => request.UserName)
                .NotEmpty()
                .WithMessage("El usuario es obligatorio.");

            RuleFor(request => request.Password)
                .NotEmpty()
                .WithMessage("La contraseña es obligatoria.");
        }
    }
}
