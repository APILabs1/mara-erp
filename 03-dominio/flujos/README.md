# Diagramas de flujo

Un diagrama por módulo, como se acordó con MARA el 17/11/2026. El módulo Seguridad es el primero.

## Qué archivo se edita

`flujo-seguridad.drawio` es la versión vigente del flujo de seguridad. Se edita a mano y se versiona en git.

`gen.py` y `gen_drawio.py` generaron las primeras versiones y quedan como historial. No los vuelvas a correr: `gen_drawio.py` sobrescribe el `.drawio` y borra lo que el equipo haya editado. `gen.py` escribe `flujo2.html`, una versión en SVG que alimentó `flujo-seguridad-2026-11-17.pdf`.

## Cómo editar

Abrí el `.drawio` en VS Code con la extensión Draw.io Integration (`hediet.vscode-drawio`), en la aplicación de escritorio (`brew install --cask drawio`) o en app.diagrams.net con "Abrir desde → Dispositivo".

Cada diagrama tiene una sola persona editándolo a la vez. Dos ediciones en paralelo del mismo archivo terminan en un conflicto de git sobre el XML, que es difícil de resolver a mano. Para una sesión con varios editando al mismo tiempo, subí una copia a OneDrive o Google Drive, abrila desde app.diagrams.net y, al terminar, reemplazá el archivo del repo con esa copia en un solo commit.

En el mensaje del commit poné qué cambió y de dónde salió el dato, por ejemplo "GCOM: agrego registro escrito, confirmado por Orlando el 24/11".

## Colores

| Color | Significado |
|---|---|
| Azul | paso confirmado |
| Verde | documento que tenemos |
| Gris punteado | documento que falta recibir |
| Naranja punteado | duda abierta |
| Rojo | paso manual que hoy cuesta tiempo |

Cuando se responde una duda, cambiá la caja naranja por un paso azul o borrala. Cuando llega un documento, pasá la caja de gris a verde.

## Para mandar al cliente

Exportá a PDF desde draw.io (Archivo → Exportar como → PDF) y guardalo con la fecha en el nombre, por ejemplo `flujo-seguridad-2026-11-24.pdf`. El cliente valida sobre el PDF. Sus correcciones vuelven a entrar en el `.drawio`.
