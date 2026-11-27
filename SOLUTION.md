# Solución — Examen Práctico

## Qué se implementó

Se conectó el formulario de Angular con la API REST de Spring Boot para consultar, registrar y eliminar clientes. Se agregó la documentación interactiva con Swagger y el campo Email al formulario y a la tabla.

Al intentar guardar, el formulario indica qué campos obligatorios faltan y los marca en rojo. Valida que el teléfono contenga solo dígitos y que el correo tenga un formato válido. Cuando el backend confirma el registro, se limpia el formulario y se actualiza la tabla. La eliminación se ejecuta desde la acción de la fila y la tabla se vuelve a consultar después de la respuesta exitosa.

## Cómo se implementó

- **Backend.** Se conservó la estructura de controlador, servicio y repositorio. Las consultas usan `JdbcTemplate` con parámetros. Para eliminar, el controlador usa el resultado del servicio para distinguir un cliente eliminado de un ID inexistente.
- **Frontend.** El componente de registro usa un formulario reactivo creado con `FormBuilder`. Los validadores se ejecutan antes de enviar el POST. En el guardado exitoso, `FormGroupDirective.resetForm()` limpia los valores y el estado de envío para que el formulario no conserve los mensajes ni los bordes rojos.
- **Integración.** El cliente HTTP de Angular consume la API local. Después de guardar o eliminar, el componente vuelve a cargar el listado.
- **Documentación.** SpringDoc expone la interfaz Swagger UI. Las operaciones del controlador documentan el listado, el guardado y la eliminación, incluido el parámetro `id` de esta última.

## Cambios en base de datos / configuración

Se configuró H2 en memoria en el perfil `local` para ejecutar el ejercicio sin depender de la instancia original de SQL Server. Se agregó el driver H2 al proyecto Maven y se adaptó el script de inicialización a la tabla `clients` y a los nombres de columnas que usa el repositorio. La columna `id` se genera en la base de datos. El email se incluye en el flujo de registro y consulta. Se autorizó el origen `http://localhost:4200` para consumir el API desde Angular en local.

## Dificultades encontradas

- **Inserción e ID.** El INSERT original enviaba cuatro valores a una tabla que también tenía la columna `id`. Se especificaron las columnas del INSERT para que la base genere el identificador.
- **Eliminación desde Angular.** La URL del cliente no coincidía con la ruta registrada en Spring y el navegador mostraba un 403 en la solicitud previa. Se alineó la URL de Angular con el controlador y se comprobó la eliminación desde la tabla.
- **Estado del formulario.** Después de guardar se vaciaban los valores, pero seguía activo el estado de envío de Angular Material. Se limpió ese estado con `resetForm()`.

La última versión revisada del controlador eliminaba mediante `DELETE /api/client/{id}/delete` y devolvía `200 OK`. Si esa versión sigue en el repositorio, queda pendiente alinear la ruta en Spring y Angular con `DELETE /clientes/{id}`, devolver `204 No Content` al eliminar y comprobar `404 Not Found` para un ID inexistente en Swagger.

## Mejoras que podrían aplicarse

- Agregar pruebas de integración para el guardado, la eliminación y el ID inexistente, y pruebas del formulario para los valores inválidos y el reinicio después de guardar.
- Aplicar validaciones equivalentes en el backend y devolver mensajes por campo para las solicitudes inválidas.
- Mover las URLs de la API y los orígenes CORS a configuración por ambiente.
- Usar migraciones versionadas si se incorpora una base de datos persistente.
