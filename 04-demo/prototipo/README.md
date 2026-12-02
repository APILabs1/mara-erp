# Prototipo de seguridad operativa (MARA)

Prototipo navegable del flujo de una tarea crítica: análisis de riesgo, permisos de trabajo, firmas del día, ejecución y verificación con la OPT. Es para que el cliente lo use con datos de ejemplo y nos diga si el flujo es el suyo. No es el sistema definitivo.

Está publicado en https://claude.ai/artifact/MyB9eJKM93KVjqpcH5QnLS (privado: hay que compartirlo desde la página para que otros lo abran). El flujo que sigue es el de `../../03-dominio/flujo-tarea-critica.html`.

## Cómo levantarlo

```bash
npm install
```

```bash
npm run dev
```

Se abre en http://localhost:5173. No hace falta `.env`: sin variables de Supabase arranca en modo demostración y se entra eligiendo una persona de ejemplo.

Otros comandos:

| Comando | Qué hace |
|---|---|
| `npm test` | Tests de las reglas (Vitest) |
| `npm run lint` | oxlint |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build en http://localhost:4173 |

El template pide Node 26 (`.nvmrc`); el prototipo se probó con Node 22 y funciona.

## Publicación en Netlify

`netlify.toml`, en la raíz del repo, configura el build: valida las plantillas, corre los tests, arma el prototipo y publica `04-demo/prototipo/dist`. Netlify vuelve a publicar solo en cada push a `main`.

- **Alta, una sola vez:** en Netlify, Add new site → Import an existing project → GitHub → `APILabs1/mara-erp`. La configuración se toma del archivo, no hay que completar nada. Para leer un repo privado, Netlify pide autorizar su app de GitHub en la organización.
- **El sitio es público.** Incluye el texto de los formularios de MARA y Glencore que están en `03-dominio/plantillas`. Se decidió publicarlo así el 2/12. Lleva el encabezado `X-Robots-Tag: noindex` para que no aparezca en buscadores, pero cualquiera con la dirección lo puede abrir.
- Se descartó GitHub Pages porque el plan de la organización no lo permite en repos privados.

## Datos y modos

- **Modo demostración (por defecto).** Todo se guarda en el `localStorage` del navegador de quien lo usa. No hay servidor ni base de datos, como se acordó el 1/12: durante la prueba no se guarda nada en servidores del cliente. Cada persona ve solo lo que cargó ella.
- **Modo Supabase.** Si se completan `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `.env.local` (ver `.env.example`), se pide login con correo y contraseña antes de elegir la persona. Los datos siguen en el navegador: Supabase solo se usa para autenticar. Dónde viven los datos se decide con sistemas (Gustavo Ramos).

Las personas y las tareas son inventadas (`src/datos/semilla.ts`). El botón "Reiniciar ejemplo" borra lo cargado y vuelve a ellas.

## Recorrido sugerido

1. Entrar como **Martín Sosa** (líder de la tarea) y abrir "Cambio de luminaria en la BC2".
2. En **Permisos**, completar el PER 11. Probar un viento de 45 km/h (bloquea) y la pregunta 22 en SÍ (exige el PER 04). Firmar y enviar a revisión.
3. Cambiar arriba a la derecha a **Laura Gómez** (coordinadora): firmar y autorizar.
4. Responder la **lista final** con cinco SÍ.
5. **Firmas del día**: firma cada participante con su persona y al final **Diego Herrera** (supervisor).
6. En **Ejecución**, iniciar la tarea: los permisos pasan a activos.
7. Como **Sofía Díaz** (mando medio), hacer la **OPT**: marcar los controles críticos, crear una observación desde uno que no cumple, asignar una acción y registrar.
8. En **Observaciones y acciones**, ver la fila exportada con las columnas del Forms y cerrar la acción con la persona asignada.
9. **Pasar al día siguiente** muestra que la firma del día se vuelve a pedir y que el PER 05 y el PER 12 vencen.

## Cómo está armado

Parte del template [react-supabase-shadcn-auth-template](https://github.com/mmvergara/react-supabase-shadcn-auth-template) (Vite, React 19, TypeScript, Tailwind 4, shadcn/ui, React Router). La licencia del template está en `LICENSE-template.md`.

```
src/
  dominio/
    plantillas.ts   importa las plantillas de 03-dominio/plantillas
    reglas.ts       matriz, reglas de los permisos, estados, validez, habilitación, exportación al Forms
    reglas.test.ts  los mismos casos que 03-dominio/plantillas/validar.py
    tipos.ts
  datos/
    semilla.ts      personas y tareas de ejemplo
    store.tsx       estado en localStorage y reloj simulado
  context/SessionContext.tsx   persona activa; login de Supabase opcional
  pages/
    TableroPage.tsx       tareas del día y pendientes de la persona activa
    TareaPage.tsx         encabezado, pasos y matriz, permisos, lista final, firmas, ejecución, verificación
    PermisoPage.tsx       formulario de permiso generado desde la plantilla
    OptPage.tsx           OPT con controles críticos, observaciones y acciones
    ObservacionesPage.tsx acciones abiertas y exportación al sistema de observaciones
  components/mara/ui.tsx  componentes propios (escala SÍ/NO/N/A, firma, avisos)
```

**Las plantillas son la única fuente.** El prototipo importa los JSON de `03-dominio/plantillas` mediante el alias `@plantillas` y no tiene copia propia. Si se corrige una pregunta en una plantilla, el prototipo cambia sin tocar código. `PermisoPage` dibuja cualquiera de los diez permisos a partir de su JSON: secciones, preguntas, subpreguntas, tablas, firmas y reglas.

**Reglas que calcula**, con los umbrales leídos de las plantillas:
- Matriz 5×5 del AR y aviso cuando el riesgo residual queda alto.
- PER 11: distancia de caída y viento.
- PER 04: distancias mínimas por voltaje, incluidos los voltajes que la tabla no cubre.
- PER 06: límites de atmósfera según el tipo de ingreso (más estricto si la tarea también tiene trabajo en caliente).
- PER 05: la finalización se firma 2 horas después del fin de la tarea.
- Respuestas sombreadas (PER 04): bloquean hasta que el coordinador pone sus iniciales.
- Derivaciones entre permisos (por ejemplo, PER 11 pregunta 22 → PER 04).
- Validez: PER 01 hasta 7 días, PER 05 12 horas, PER 12 un turno.

**Para publicarlo como página estática** el build usa rutas relativas (`base: "./"`) y un router con `#` en la URL, así no necesita reescrituras de servidor.

## Supuestos nuestros, a confirmar con el cliente

Están marcados en pantalla donde aparecen:

- **Permisos sugeridos.** Salen de los peligros mortales marcados en el AR. Es nuestra lectura de los criterios de cada permiso, y el PER 01 se suma cuando hay uno de los permisos que dicen usarse con él.
- **Quién firma cada línea.** Se deduce del nombre del rol en la plantilla (coordinador, responsable, titular, emisor, dueño del área), porque los permisos no usan los mismos nombres.
- **Riesgo alto en el AR.** Si queda alto, la tarea no se habilita. Falta saber si el cliente quiere que bloquee o solo advierta.
- **Duración del turno.** El PER 12 dura "el turno"; el prototipo supone 12 horas.
- **Encabezado del AR.** Habilitaciones, PETS, EPP, líder y supervisor salen de la reunión del 1/12, no de la planilla.
- **OPT con varias observaciones**, cada una exportada como una fila del Forms.

## Qué no incluye

- VTAR e interacción de seguridad: están transcriptas en `03-dominio/plantillas` pero no tienen pantalla.
- Checklists de equipos y herramientas, inspección de área y habilitaciones con QR.
- Adjuntos reales: de fotos y archivos se guarda solo el nombre.
- Usuarios, permisos por rol y datos compartidos entre personas: cada navegador tiene sus propios datos.

## Problemas conocidos

- **El bundle principal pesa unos 560 kB.** Incluye el cliente de Supabase aunque no se use en modo demostración. Se puede cargar bajo demanda si hace falta.
- **Las plantillas mezclan formatos.** Hay textos guardados como cadena, lista u objeto según el permiso. `aTexto` y `<Texto>` en `components/mara/ui.tsx` los muestran a todos; si se agrega una plantilla con una forma nueva, hay que revisar que se vea bien.
- **Los permisos no se cotejaron todos contra el original impreso** (ver `03-dominio/plantillas/README.md`).
