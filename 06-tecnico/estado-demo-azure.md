# Estado de la demo técnica en Azure (revisado 2026-10-28)

En mayo-junio 2026 se armaron tres repos públicos en GitHub y se le mandó al cliente el link de login de la demo.

| Repo | Último cambio | Contenido |
|---|---|---|
| [alumbrera-infra](https://github.com/APILabs1/alumbrera-infra) | 2026-05-28 | infraestructura simulada para validar identidad con Entra ID / AD Connect |
| [alumbrera-api](https://github.com/APILabs1/alumbrera-api) | 2026-06-09 | NestJS 11, PostgreSQL 16 con Prisma, validación de JWT de Entra External ID; solo módulos de salud y usuarios, una migración inicial |
| [alumbrera-web](https://github.com/APILabs1/alumbrera-web) | 2026-06-09 | Next.js 16 como PWA (aplicación web instalable), login con MSAL, shadcn/ui |
| APILabs1/Alumbrera (privado) | 2026-05-08 | solo README, primer commit |

Despliegue en Azure Container Apps (región North Europe), imágenes en Azure Container Registry, CD (despliegue continuo) por cada push a `dev`.

Los repos cubren la capa de identidad y despliegue. No tienen ninguna funcionalidad de negocio: ni formularios ni checklists ni AR. La pantalla que el cliente vio con estos repos es el login.

URL de login: https://ca-alumbrera-web-prod.kindbeach-a7e39dcf.northeurope.azurecontainerapps.io/

Desde esta máquina no pudimos confirmar si la URL sigue respondiendo, porque la consulta salió sin red. Hay que abrirla en el navegador antes de volver a mandársela al cliente. Si la suscripción de Azure se dio de baja o el contenedor quedó en cero réplicas, va a tardar o no va a cargar.

Decisión pendiente: si el ERP se construye sobre estos repos o se arranca de nuevo. El stack es compatible con lo que necesitan los formularios, y la integración con Entra ID ya está resuelta, que es la parte que Glencore va a auditar.
