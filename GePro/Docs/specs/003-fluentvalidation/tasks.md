# Tareas — 003 Validación de requests con FluentValidation

> Cada tarea es una **rebanada vertical** (atraviesa las capas necesarias, se puede probar y commitear sola).
> Se ejecutan en orden con `/tdd`. Un commit por tarea.

| # | Tarea | Criterios | Capas | Estado |
|---|---|---|---|---|
| 1 | _Tracer bullet_: paquete, `SigninRequestValidator` (obligatorios), `ValidationFilter` global y registro en DI; el 400 sale por el filtro | CA-01, CA-03, CA-04, CA-05, CA-06 | API, Tests | ☑ |
| 2 | Largos máximos: `UserName` 64 y `Password` 128 | CA-02, CA-03b | API, Tests | ☑ |
| 3 | Convivencia con `[ApiController]`: cuerpo `{}`, JSON mal formado y request válido llega a la acción | CA-07, CA-08, CA-09 | API, Tests | ☑ |
| 4 | Limpieza del contrato: quitar `[Required]` y actualizar el 400 a `ValidationProblemDetails` en OpenAPI | CA-10, CA-11 | API, Tests | ☑ |
| 5 | Documentación y cierre: `api.md`, `overview.md`, `CLAUDE.md`; build y tests completos | CA-12 | Docs | ☑ |

## Notas por tarea

### Tarea 1
- **Antes**: agregar `FluentValidation.DependencyInjectionExtensions` a `GePro.API.csproj` y ejecutar `dotnet list package --vulnerable` (Q-04); si hay aviso, detenerse y consultar.
- **Test rojo primero**: `SigninRequestValidatorTests` (nulo, vacío y solo espacios fallan con el mensaje exacto; request válido sin errores), test de resolución de `IValidator<SigninRequest>` y test de integración: usuario y contraseña vacíos → 400 `application/problem+json` con `errors.UserName` y `errors.Password`.
- **Hecho cuando**: los tests pasan y `ValidationFilter` está registrado globalmente, sin `FluentValidation.AspNetCore`.
- **Ojo**: `[Required]` sigue en `SigninRequest` hasta la tarea 4, así que el test de integración de CA-06 debe fallar por el filtro y no por `ModelState`. Usar un caso que `[Required]` no rechace (solo espacios).

### Tarea 2
- **Test rojo primero**: 65 caracteres en `UserName` y 129 en `Password` fallan con su mensaje; 64 y 128 son válidos.
- **Hecho cuando**: las reglas `MaximumLength` están en el validador.

### Tarea 3
- **Test rojo primero**: integración con `{}` → 400 y acción no ejecutada; JSON mal formado → 400 (no 500); request válido con `IAuthenticationService` sustituido por un doble (`ConfigureTestServices`) → el doble es invocado.
- **Hecho cuando**: los tres tests pasan; `AuthTests.Authenticate_SinCredenciales_Devuelve400` sigue en verde.

### Tarea 4
- **Test rojo primero**: `SigninRequest` sin atributos `[Required]` (reflexión), el proyecto no referencia `FluentValidation.AspNetCore`, y `/openapi/v1.json` declara `ValidationProblemDetails` en el 400 de `Authenticate`.
- **Hecho cuando**: se eliminan `[Required]` y el `using` sin uso, y `ProducesResponseType<ValidationProblemDetails>(400)` está en el controller. `SwaggerTests` en verde.

### Tarea 5
- **Hecho cuando**: `Docs/architecture/api.md` (validación y errores), `overview.md` (flujo y errores) y `CLAUDE.md` describen el mecanismo; `dotnet build GePro.slnx` y `dotnet test GePro.slnx` en verde.
