# Hilo "APP Gestión digital operacion/seguridad"

Hilo de correo en ventas@elecor.com.ar. Copiado del original sin las citas repetidas, las firmas ni los avisos legales. Los adjuntos del mensaje del 3/11 están en `../2026-11-03-liderazgo-visible/` y el PDF del 10/6 en `../../blackbrand/`.

Personas de MARA en el hilo: Raúl Carrizo y Orlando Campos (operación del Mineraloducto), Gustavo Ramos (sistemas), Benjamín Córdoba y Javier Aldao.

## 8/6/2026, Raúl Carrizo a Gustavo Ramos (copia ventas@elecor, Córdoba, Campos, Aldao)

> Buen día Gustavo, ¿cómo estás?
>
> En copia se encuentra Pablo Gatica con el cual tuvimos la reunión para desarrollar la APP de gestión digital del Mineraloducto. Aprovecho el medio para poner en contacto a ambos ya que él quiere realizarte consultas sobre los requerimientos de seguridad informática de Glencore y unir criterios para sacar el proyecto adelante.
>
> De nuestra parte avanzaremos con un esquema general de nuestra necesidad.

## 10/6/2026, Pablo Gatica a Raúl Carrizo (copia Ramos, Córdoba, Campos, Aldao, pablo@ y nicolas@blackbrand)

Adjunto: `relevamiento-tecnico-alumbrera.pdf`.

> Para adelantar el enfoque técnico antes de que hablemos sobre los requerimientos de seguridad de Glencore:
>
> 1. alumbrera-infra (https://github.com/APILabs1/alumbrera-infra): infraestructura simulada para validación de la capa de identidad; muestra cómo nos conectamos a Entra ID / AD Connect.
> 2. alumbrera-api (https://github.com/APILabs1/alumbrera-api): backend, capa de servicio que media entre el frontend y los sistemas de Alumbrera, con los controles de acceso y conectividad de red aplicados.
> 3. alumbrera-web (https://github.com/APILabs1/alumbrera-web): frontend, interfaz que consume la API con autenticación delegada a la identidad corporativa.
>
> Link al log in (demo): https://ca-alumbrera-web-prod.kindbeach-a7e39dcf.northeurope.azurecontainerapps.io/

## 8/10/2026, Orlando Campos a ventas@elecor (copia Carrizo)

> Hola Pablo. Para comentarte que ya enviamos consulta a Gustavo Ramos para retomar este tema.

## 29/10/2026, ventas@elecor a Orlando Campos (copia Carrizo)

> Va el enlace al meet para las 17.00: https://meet.google.com/vyb-vfgk-jxa

## 3/11/2026, Orlando Campos a ventas@elecor (copia Carrizo)

Adjuntos: formularios 5 (VTAR), 6 (OPT), 7 (SI) y 8 (inspección de áreas y equipos).

> Hola Pablo, cómo estás. Te voy enviando las planillas/formularios asociados al Liderazgo Visible que deben ser completados por los mandos medios.
>
> Estos podrían gestionarse por algún módulo de "Seguridad" o algo parecido, donde este módulo también podría tener lo necesario para el personal que ejecuta las tareas: posibilidad de desarrollar el AR, completar un permiso, tener disponibles los PMM y controles críticos.
>
> Otro módulo o sección de la plataforma podría disponerse para la gestión de las órdenes de trabajo, con la posibilidad de completar las planillas de campo, sumar evidencias (fotos, notas, etc.).
>
> Pero eso lo podemos ir charlando más adelante. Por ahora te envío lo comprometido la semana pasada para que puedan avanzar en el análisis y vemos si es necesario hacer otra reunión para seguir conversando del diseño de la plataforma.
