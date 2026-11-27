# Registro de clientes

Aplicación full stack para registrar, consultar y eliminar clientes. El backend usa Java 17 y Spring Boot 3.0.6 con H2 para la ejecución local. El frontend usa Angular 13.3.

## Requisitos

- JDK 17 y Maven.
- Node.js 16 (por ejemplo, 16.20.2) y npm.
- Puertos locales 8080 y 4200 disponibles.

## Ejecutar el backend

Desde la carpeta del backend, donde está el archivo `pom.xml`, ejecuta:

```powershell
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```

El perfil `local` usa una base H2 en memoria. Spring ejecuta `src/main/resources/schema.sql` al iniciar y los registros se reinician al detener el backend. Para comprobar el arranque, abre [el listado de clientes](http://localhost:8080/api/clients). Una base recién iniciada puede responder con una lista vacía.

## Ejecutar el frontend

Mantén el backend activo. Desde la raíz del repositorio, abre otra terminal y ejecuta:

```powershell
cd my-app-exam
npm ci
npm start
```

Abre [el formulario de clientes](http://localhost:4200). Angular usa la API en el puerto 8080.

## Documentación y prueba funcional

Abre [Swagger UI](http://localhost:8080/swagger-ui.html) para consultar las rutas, los parámetros y las respuestas del API.

1. Pulsa **Guardar** con el formulario vacío. Debe indicar qué campos faltan y marcarlos en rojo.
2. Completa los campos y prueba un teléfono con letras y un email inválido. Usa un teléfono de solo dígitos y un correo como `ana@example.com` para la prueba válida.
3. Guarda el cliente. El formulario debe quedar limpio y la tabla debe mostrar el registro con su email.
4. Elimina ese cliente desde la tabla y confirma que la fila desaparece. Consulta la ruta de eliminación en Swagger para probar también un ID inexistente.

Las decisiones técnicas y los detalles de implementación están en [SOLUTION.md](./SOLUTION.md).
