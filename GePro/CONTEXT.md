# CONTEXT — Lenguaje del dominio de GePro

> Glosario vivo. Cada término que aparezca en código, specs o UI debe estar aquí.
> Se actualiza con `/grill-with-docs`. Si un término cambia, se cambia en todo el código.
> Carga inicial (2026-11-29) hecha a partir de las entidades de `GePro.Model`. Lo marcado **(confirmar)** no sale del código y debe validarlo el usuario.

## Propósito del sistema

**(confirmar)** Ningún documento ni el código declara qué problema resuelve GePro ni para quién. Hoy el sistema gestiona clientes y empleados (con sus datos personales y domicilio), el acceso de usuarios por rol y los catálogos de género y de ubicación geográfica.

## Actores

| Término | Definición | No confundir con |
|---|---|---|
| Usuario (`AppUser`) | Cuenta de acceso al sistema: nombre de usuario, contraseña (guardada como hash) y un Rol. Se autentica con JWT. | Empleado: un Empleado puede o no tener Usuario. |
| Rol (`Role`) | Conjunto de permisos asignado a un Usuario. Un Rol agrupa varios Usuarios. | — |

## Entidades

| Término | Definición | Notas / invariantes |
|---|---|---|
| Persona (`Person`) | Datos personales de un individuo: nombre, apellido, DNI, fecha de nacimiento, teléfono, email, Género y Domicilio. | Tanto Cliente como Empleado tienen una Persona. `Age` (edad) se calcula desde la fecha de nacimiento; no se guarda. |
| Cliente (`Customer`) | Persona registrada como cliente **(confirmar el significado de negocio)**. Tiene código interno, razón social opcional, CUIT opcional y notas. | El código es único. La razón social se usa si el cliente es una empresa. |
| Empleado (`Employee`) | Persona que trabaja en la organización. Tiene legajo, CUIL opcional, puesto, departamento opcional, fecha de ingreso y fecha de egreso. | El legajo es único. Sin fecha de egreso, el empleado está activo. Puede tener un Usuario (`AppUserId` opcional). |
| Género (`Gender`) | Catálogo de géneros de una Persona. Valores fijos: 1 Masculino, 2 Femenino, 3 Otro. | Los ids 1, 2 y 3 están fijos en código (`Gender.Male`, `Female`, `Other`). |
| Domicilio (`Address`) | Dirección de una Persona: Provincia, Ciudad, Barrio opcional, nombre de barrio libre opcional y calle y número. | El barrio puede venir del catálogo (`Neighborhood`) o escrito a mano (`NeighborhoodName`). |
| Provincia (`Province`) | Catálogo de provincias. Contiene Ciudades. | — |
| Ciudad (`City`) | Catálogo de ciudades; pertenece a una Provincia. Contiene Barrios. | — |
| Barrio (`Neighborhood`) | Catálogo de barrios; pertenece a una Ciudad. | — |

## Reglas de negocio transversales

- **RN-01 Borrado lógico**: ninguna entidad se elimina de la base; se marca como borrada (`Deleted`) y las consultas la excluyen.
- **RN-02 Auditoría**: toda entidad registra quién y cuándo la creó, la modificó y la borró (`CreatedBy`/`Created`, `UpdatedBy`/`Updated`, `DeletedBy`/`Deleted`), con el Usuario actual.
- **RN-03 Autenticación**: toda la API exige token JWT, salvo `POST /api/Authentication/Authenticate`. Credenciales inválidas → 401.
- **RN-04 Validación de entrada**: los requests se validan antes de llegar al controller (formato y largos). Una entrada inválida → 400 con los errores por campo.
- **RN-05 Unicidad**: el código del Cliente y el legajo del Empleado son únicos.

## Términos prohibidos / ambiguos

| No usar | Usar en su lugar | Motivo |
|---|---|---|
| Usuario para un empleado | Empleado | Usuario es la cuenta de acceso (`AppUser`); Empleado es la persona que trabaja en la organización. |
| Dirección | Domicilio | El término del dominio es Domicilio (`Address`). |
| Persona para un cliente | Cliente | Persona son los datos personales; el cliente es el rol que cumple (`Customer`). |
