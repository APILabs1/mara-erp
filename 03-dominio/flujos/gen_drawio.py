"""Genera flujo-seguridad.drawio con el mismo contenido y disposición que gen.py.

Las flechas se conectan a las cajas (source/target), así que al mover una caja
en draw.io la flecha la sigue. Los carriles van como rectángulos de fondo.
Uso: python3 gen_drawio.py  ->  escribe flujo-seguridad.drawio
"""
from xml.sax.saxutils import escape

W, H = 1640, 1125
c = lambda i: 235 + i * 205

ESTILO = {
    'ok':    'fillColor=#e6eef8;strokeColor=#1f4e8c;fontColor=#13253d;',
    'doc':   'fillColor=#e5f4ea;strokeColor=#2e7d4f;fontColor=#163d27;',
    'falta': 'fillColor=#f2f2f2;strokeColor=#888888;fontColor=#444444;dashed=1;',
    'duda':  'fillColor=#fff3e0;strokeColor=#d9822b;fontColor=#6b3a07;dashed=1;',
    'dolor': 'fillColor=#fbe9e9;strokeColor=#b23b3b;fontColor=#5c1a1a;',
}
celdas = []
_id = [10]


def nid():
    _id[0] += 1
    return f'c{_id[0]}'


def celda(id_, valor, estilo, x, y, w, h, vertex=True):
    celdas.append(
        f'<mxCell id="{id_}" value="{escape(valor, {chr(34): "&quot;"})}" style="{estilo}" '
        f'{"vertex" if vertex else "edge"}="1" parent="1">'
        f'<mxGeometry x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="{h:.0f}" as="geometry"/></mxCell>')


def html(lines):
    return '<b>' + escape(lines[0]) + '</b>' + ''.join('<br>' + escape(l) for l in lines[1:])


def lane(y0, y1, lines, fondo):
    celda(nid(), '', f'rounded=0;fillColor={fondo};strokeColor=#c9d3df;movable=0;resizable=0;', 0, y0, W, y1 - y0)
    celda(nid(), '<br>'.join(escape(l) for l in lines),
          'rounded=0;html=1;whiteSpace=wrap;fillColor=#1f4e8c;strokeColor=none;fontColor=#ffffff;fontStyle=1;movable=0;',
          0, y0, 120, y1 - y0)


def box(k, x, y, lines, st='ok', w=180):
    h = len(lines) * 16 + 16
    celda(k, html(lines), 'rounded=1;arcSize=8;html=1;whiteSpace=wrap;fontSize=12;' + ESTILO[st],
          x - w / 2, y - h / 2, w, h)


def dia(k, x, y, lines, hw=80, hh=40, st='ok'):
    celda(k, html(lines), 'rhombus;html=1;whiteSpace=wrap;fontSize=12;' + ESTILO[st], x - hw, y - hh, 2 * hw, 2 * hh)


def circ(k, x, y, txt, oscuro=True):
    est = ('fillColor=#13253d;fontColor=#ffffff;' if oscuro else 'fillColor=#ffffff;strokeColor=#13253d;fontColor=#13253d;')
    celda(k, txt, 'ellipse;html=1;fontStyle=1;' + est, x - 16, y - 16, 32, 32)


def edge(a, b, label='', dash=False, arrow=True, extra='', pts=()):
    st = ('edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;strokeColor=#4a5868;fontColor=#1f4e8c;'
          'fontStyle=1;labelBackgroundColor=#ffffff;')
    st += 'dashed=1;' if dash else ''
    st += 'endArrow=classic;' if arrow else 'endArrow=none;'
    st += extra
    geo = ('<Array as="points">' + ''.join(f'<mxPoint x="{x}" y="{y}"/>' for x, y in pts) + '</Array>') if pts else ''
    celdas.append(f'<mxCell id="{nid()}" value="{escape(label)}" style="{st}" edge="1" parent="1" '
                  f'source="{a}" target="{b}"><mxGeometry relative="1" as="geometry">{geo}</mxGeometry></mxCell>')


def nota(x, y, w, txt, oscuro=False):
    est = ('fillColor=#13253d;fontColor=#ffffff;fontStyle=1;fontSize=14;align=left;spacingLeft=20;'
           if oscuro else 'fillColor=none;strokeColor=none;fontColor=#5a6675;fontStyle=2;fontSize=11;')
    celda(nid(), escape(txt), 'text;html=1;' + est, x, y, w, 50 if oscuro else 20)


# carriles
lane(0, 130, ['Programación', '(SAP)'], '#fafbfd')
lane(130, 260, ['Reunión GCOM', 'cada mañana'], '#ffffff')
lane(260, 480, ['Operador', 'planifica'], '#fafbfd')
lane(480, 620, ['Supervisor', 'libera'], '#ffffff')
nota(0, 620, W, 'Después de liberar la tarea: ejecución, verificación de los mandos medios y registro', oscuro=True)
lane(670, 940, ['Mandos medios', 'verifican', 'en campo'], '#fafbfd')
lane(940, 1125, ['Registro y', 'seguimiento'], '#ffffff')

# programación y GCOM
box('sap', c(0), 65, ['Programa semanal en SAP', 'órdenes de trabajo', 'con horas-hombre'])
box('imp', c(1), 65, ['Tarea imprevista', 'ej.: llega un camión', 'de combustible'])
box('otn', c(2), 65, ['Orden de trabajo nueva', 'las postergadas', 'se reprograman'])
box('q1', c(3) + 30, 65, ['¿Cómo pasan las tareas', 'de SAP a nuestro sistema?'], 'duda', w=200)
box('lib', c(6), 65, ['Liberación formal', 'en SAP', '(sin acceso nuestro)'])
circ('a1', W - 28, 65, 'A')
box('q2', c(0), 195, ['¿Queda registro escrito', 'de lo que define', 'la GCOM?'], 'duda')
box('gcom', c(1), 195, ['Define y aprueba', 'las tareas críticas', '(por eso no se usa PER 01)'], w=190)
dia('ppm', c(2), 195, ['¿Asociada', 'a un PPM?'], hw=72, hh=40)
box('tv', c(3) + 30, 195, ['Asigna la verificación', 'SI, OPT o VTAR', 'según AR y PPM'], w=200)

# operador
box('mppm', c(0), 315, ['Matriz de PPM', 'con controles críticos'], 'falta')
box('pets', c(0), 425, ['PETS', 'en rediseño (ISO 45001)'], 'falta')
box('ar', c(1), 370, ['Análisis de riesgo (AR)', 'matriz 5×5', '13 peligros mortales'], 'doc', w=190)
box('per', c(2), 315, ['Permisos que aplican', 'la operación elige', 'de la lista Glencore'], 'falta')
box('q3', c(2), 428, ['¿El permiso se emite', 'antes o después del AR?'], 'duda', w=185)
box('chk', c(3) + 30, 315, ['Checklist preuso: 4 equipos', 'Checklist de pañol:', '16 herramientas'], 'doc', w=200)
box('cam', c(3) + 30, 428, ['Camionetas · fatiga', 'matafuegos (a evaluar)'], 'falta', w=200)
dia('lf', c(4) + 40, 370, ['Lista final', 'del AR', '¿todo SÍ?'], hw=72, hh=46)
box('stop', c(5) + 30, 315, ['No empieza la tarea', 'avisa al supervisor'])

# supervisor
box('q4', c(2), 550, ['¿De qué sistema salen', 'habilitaciones', 'y vencimientos?'], 'duda', w=185)
box('cred', c(3) + 30, 550, ['Hoy: credencial plastificada', 'Pedido: legajo digital', 'en el teléfono'], 'dolor', w=200)
box('hab', c(4) + 40, 550, ['Verifica habilitaciones', 'e inducciones', 'del personal'])
box('fir', c(5) + 30, 550, ['Firma el AR'])

# verificación
fx = 490
circ('a2', 148, 790, 'A')
box('ej', 255, 790, ['Ejecución', 'de la tarea'], w=150)
box('f14', 255, 898, ['Formularios 1 a 4', '(sin recibir)'], 'falta', w=150)
nota(fx - 160, 672, 320, 'el tipo lo asigna la GCOM; la SI surge en el momento')
box('vtar', fx, 712, ['VTAR · form. 5 · superintendentes'], 'doc', w=250)
box('opt', fx, 764, ['OPT · form. 6 · tareas críticas'], 'doc', w=250)
box('si', fx, 816, ['SI · form. 7 · espontánea'], 'doc', w=250)
box('ins', fx, 868, ['Inspección de área · form. 8'], 'doc', w=250)
dia('des', 800, 790, ['¿Desvío?'], hw=70, hh=36)
box('para', 1040, 735, ['Se para la tarea', 'hasta corregir'])
box('ref', 1040, 860, ['Refuerzo positivo', 'al personal'])
box('q6', 1290, 735, ['¿Se corrige el mismo AR', 'o se hace otro?', '¿Quién libera de nuevo?'], 'duda', w=200)
box('fot', 1290, 870, ['Fotos y videos', 'con el teléfono,', 'enviados por Teams'], 'dolor', w=200)

# registro
ry = 1000
box('pap', fx, ry, ['Formulario en papel', 'con QR al pie'], 'dolor', w=200)
box('msf', 740, ry, ['Microsoft Forms de Glencore', 'carga a mano:', '30 a 45 min por OPT'], 'dolor', w=210)
box('pla', 990, ry, ['Planilla de respuestas', 'con las acciones:', 'se descarga y filtra a mano'], 'dolor', w=210)
box('q5', 990, 1085, ['¿Quién aprueba y cierra cada acción?'], 'duda', w=250)
box('otn2', 1250, ry, ['Orden de trabajo nueva', 'para la acción'])
circ('sap2', W - 28, ry, 'SAP', oscuro=False)

# flechas
for a, b, *rest in [
    ('sap', 'gcom', '', False, True, 'exitX=0.5;exitY=1;entryX=0.25;entryY=0;', ((c(0), 150), (c(1) - 47, 150))), ('imp', 'otn'), ('otn', 'gcom', '', False, True, 'exitX=0.5;exitY=1;entryX=0.75;entryY=0;', ((c(2), 118), (c(1) + 47, 118))), ('otn', 'q1', '', True, False),
    ('gcom', 'q2', '', True, False), ('gcom', 'ppm'), ('ppm', 'tv', 'sí'),
    ('ppm', 'per', 'sí: permisos y acreditaciones'), ('gcom', 'ar'),
    ('mppm', 'ar'), ('pets', 'ar'), ('ar', 'per'), ('per', 'q3', '', True, False),
    ('ar', 'lf'), ('chk', 'lf'), ('cam', 'lf', '', True, False), ('lf', 'stop', 'no'),
    ('lf', 'hab', 'sí'), ('cred', 'hab', '', False, False), ('cred', 'q4', '', True, False),
    ('hab', 'fir'), ('fir', 'lib', '', False, True, 'exitX=1;exitY=0.5;entryX=0.5;entryY=1;', ((c(6), 550),)), ('lib', 'a1'),
    ('a2', 'ej'), ('ej', 'vtar', '', False, True, 'entryX=0;entryY=0.5;'), ('ej', 'opt', '', False, True, 'entryX=0;entryY=0.5;'), ('ej', 'si', '', False, True, 'entryX=0;entryY=0.5;'), ('ej', 'ins', '', False, True, 'entryX=0;entryY=0.5;'),
    ('vtar', 'des'), ('opt', 'des'), ('si', 'des'), ('ins', 'des'),
    ('des', 'para', 'sí'), ('des', 'ref', 'no'), ('para', 'q6', '', True, False),
    ('ins', 'pap', '', False, True, 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;'), ('pap', 'msf'), ('msf', 'pla'), ('pla', 'q5', '', True, False),
    ('pla', 'otn2', 'puede generar'), ('otn2', 'sap2', 'vuelve a la programación'),
    ('fot', 'pap', 'evidencia', True, True, 'exitX=0.5;exitY=1;entryX=0.8;entryY=0;', ((1290, 930), (fx + 60, 930))),
]:
    edge(a, b, *rest)

xml = f'''<mxfile host="gen_drawio.py">
  <diagram id="seguridad" name="Flujo de seguridad">
    <mxGraphModel dx="{W}" dy="{H}" grid="1" gridSize="10" guides="1" page="1" pageWidth="{W}" pageHeight="{H}" math="0" shadow="0">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        {chr(10).join(celdas)}
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
'''
open('flujo-seguridad.drawio', 'w').write(xml)
print(f'{len(celdas)} celdas escritas en flujo-seguridad.drawio')
