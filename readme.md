# Challenge TCIT.

Repositorio generado para almacenar el backend del challenge de TCIT.

## Desarrollo

### Requerimientos

Node version 24.12.0.  
PNPM.  
Docker.  
Postgresql (por el momento utilizaremos una DB creada a través de docker )

### Pasos

- Instalar dependencias.  
  `pnpn install`

- Levantar Contenedor de Base de datos.  
  `docker compose -f docker-compose.dev.yml up`.

- Sincronizar ORM con la base de datos con prisma.
  `npx prisma db push`.

- Normalmente el archivo '.env' iría en .gitignore pero para agilizar el proceso de levantamiento se dejó directo con el connection string del docker.

- Para inicializar el proyecto en modo desarrollo.  
  `pnpm dev`.
