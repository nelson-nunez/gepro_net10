using FluentValidation;
using FluentValidation.Results;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.AspNetCore.Mvc.Infrastructure;
using Microsoft.AspNetCore.Mvc.ModelBinding;

namespace GePro.API.Validators
{
    /// <summary>
    /// Ejecuta el validador registrado de cada argumento de la acción.
    /// Si hay errores responde 400 <see cref="ValidationProblemDetails"/> sin llamar a la acción.
    /// </summary>
    public class ValidationFilter : IAsyncActionFilter
    {
        public async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
        {
            var failures = await ValidateArgumentsAsync(context);

            if (failures.Count == 0)
            {
                await next();
                return;
            }

            context.Result = CreateBadRequest(context, failures);
        }

        private static async Task<List<ValidationFailure>> ValidateArgumentsAsync(ActionExecutingContext context)
        {
            var failures = new List<ValidationFailure>();
            var cancellationToken = context.HttpContext.RequestAborted;

            foreach (var argument in context.ActionArguments.Values)
            {
                if (argument is null)
                {
                    continue;
                }

                var validator = FindValidator(context, argument);

                if (validator is null)
                {
                    continue;
                }

                var validationContext = new ValidationContext<object>(argument);
                var result = await validator.ValidateAsync(validationContext, cancellationToken);
                failures.AddRange(result.Errors);
            }

            return failures;
        }

        private static IValidator? FindValidator(ActionExecutingContext context, object argument)
        {
            var validatorType = typeof(IValidator<>).MakeGenericType(argument.GetType());
            var validator = context.HttpContext.RequestServices.GetService(validatorType);

            return validator as IValidator;
        }

        private static ObjectResult CreateBadRequest(ActionExecutingContext context, List<ValidationFailure> failures)
        {
            var modelState = new ModelStateDictionary();

            foreach (var failure in failures)
            {
                modelState.AddModelError(failure.PropertyName, failure.ErrorMessage);
            }

            var problemDetailsFactory = context.HttpContext.RequestServices.GetRequiredService<ProblemDetailsFactory>();
            var problemDetails = problemDetailsFactory.CreateValidationProblemDetails(
                context.HttpContext,
                modelState,
                StatusCodes.Status400BadRequest);

            var result = new ObjectResult(problemDetails);
            result.StatusCode = StatusCodes.Status400BadRequest;
            result.ContentTypes.Add("application/problem+json");

            return result;
        }
    }
}
