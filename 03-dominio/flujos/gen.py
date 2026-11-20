import html
W,H=1640,1125
S={'ok':('#e6eef8','#1f4e8c','#13253d',''),'doc':('#e5f4ea','#2e7d4f','#163d27',''),
   'falta':('#f2f2f2','#888','#444','5 4'),'duda':('#fff3e0','#d9822b','#6b3a07','5 4'),
   'dolor':('#fbe9e9','#b23b3b','#5c1a1a','')}
out=[]; N={}
def text(x,y,lines,color,size=12.5,weight=None):
    n=len(lines); y0=y-(n-1)*8
    for i,l in enumerate(lines):
        b = weight if (weight and i==0) else 'normal'
        out.append(f'<text x="{x}" y="{y0+i*16+4}" text-anchor="middle" font-size="{size}" font-weight="{b}" fill="{color}">{html.escape(l)}</text>')
def box(k,x,y,lines,st='ok',w=180):
    h=len(lines)*16+16; f,s,c,d=S[st]
    out.append(f'<rect x="{x-w/2}" y="{y-h/2}" width="{w}" height="{h}" rx="6" fill="{f}" stroke="{s}" stroke-width="1.5" stroke-dasharray="{d}"/>')
    text(x,y,lines,c,weight='600'); N[k]=(x,y,w,h)
def dia(k,x,y,lines,hw=80,hh=40,st='ok'):
    f,s,c,d=S[st]
    out.append(f'<polygon points="{x},{y-hh} {x+hw},{y} {x},{y+hh} {x-hw},{y}" fill="{f}" stroke="{s}" stroke-width="1.5"/>')
    text(x,y,lines,c,size=12,weight='600'); N[k]=(x,y,2*hw,2*hh)
def path(pts,dash=False,arrow=True,label=None,lp=None):
    d='M'+' L'.join(f'{x},{y}' for x,y in pts)
    out.append(f'<path d="{d}" fill="none" stroke="#4a5868" stroke-width="1.4" {"stroke-dasharray=\"5 4\"" if dash else ""} {"marker-end=\"url(#ah)\"" if arrow else ""}/>')
    if label:
        lx,ly=lp; out.append(f'<text x="{lx}" y="{ly}" font-size="11.5" fill="#1f4e8c" font-weight="600" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">{html.escape(label)}</text>')
def L(k): x,y,w,h=N[k]; return (x-w/2,y)
def R(k): x,y,w,h=N[k]; return (x+w/2,y)
def T(k): x,y,w,h=N[k]; return (x,y-h/2)
def B(k): x,y,w,h=N[k]; return (x,y+h/2)
def lane(y0,y1,lines,shade):
    out.append(f'<rect x="0" y="{y0}" width="{W}" height="{y1-y0}" fill="{shade}" stroke="#c9d3df"/>')
    out.append(f'<rect x="0" y="{y0}" width="120" height="{y1-y0}" fill="#1f4e8c"/>')
    n=len(lines); yc=(y0+y1)/2-(n-1)*8
    for i,l in enumerate(lines):
        out.append(f'<text x="60" y="{yc+i*16+4}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">{html.escape(l)}</text>')
c=lambda i:235+i*205

# carriles
lane(0,130,['Programación','(SAP)'],'#fafbfd')
lane(130,260,['Reunión GCOM','cada mañana'],'#ffffff')
lane(260,480,['Operador','planifica'],'#fafbfd')
lane(480,620,['Supervisor','libera'],'#ffffff')
out.append(f'<rect x="0" y="620" width="{W}" height="50" fill="#13253d"/>')
out.append('<text x="20" y="651" font-size="14" font-weight="700" fill="#fff">Después de liberar la tarea: ejecución, verificación de los mandos medios y registro</text>')
lane(670,940,['Mandos medios','verifican','en campo'],'#fafbfd')
lane(940,1125,['Registro y','seguimiento'],'#ffffff')

# programación
box('sap',c(0),65,['Programa semanal en SAP','órdenes de trabajo','con horas-hombre'])
box('imp',c(1),65,['Tarea imprevista','ej.: llega un camión','de combustible'])
box('otn',c(2),65,['Orden de trabajo nueva','las postergadas','se reprograman'])
box('q1',c(3)+30,65,['¿Cómo pasan las tareas','de SAP a nuestro sistema?'],'duda',w=200)
box('lib',c(6),65,['Liberación formal','en SAP','(sin acceso nuestro)'])
# GCOM
box('q2',c(0),195,['¿Queda registro escrito','de lo que define','la GCOM?'],'duda')
box('gcom',c(1),195,['Define y aprueba','las tareas críticas','(por eso no se usa PER 01)'],w=190)
dia('ppm',c(2),195,['¿Asociada','a un PPM?'],hw=72,hh=40)
box('tv',c(3)+30,195,['Asigna la verificación','SI, OPT o VTAR','según AR y PPM'],w=200)
# operador
box('mppm',c(0),315,['Matriz de PPM','con controles críticos'],'falta')
box('pets',c(0),425,['PETS','en rediseño (ISO 45001)'],'falta')
box('ar',c(1),370,['Análisis de riesgo (AR)','matriz 5×5','13 peligros mortales'],'doc',w=190)
box('per',c(2),315,['Permisos que aplican','la operación elige','de la lista Glencore'],'falta')
box('q3',c(2),428,['¿El permiso se emite','antes o después del AR?'],'duda',w=185)
box('chk',c(3)+30,315,['Checklist preuso: 4 equipos','Checklist de pañol:','16 herramientas'],'doc',w=200)
box('cam',c(3)+30,428,['Camionetas · fatiga','matafuegos (a evaluar)'],'falta',w=200)
dia('lf',c(4)+40,370,['Lista final','del AR','¿todo SÍ?'],hw=72,hh=46)
box('stop',c(5)+30,315,['No empieza la tarea','avisa al supervisor'])
# supervisor
box('q4',c(2),550,['¿De qué sistema salen','habilitaciones','y vencimientos?'],'duda',w=185)
box('cred',c(3)+30,550,['Hoy: credencial plastificada','Pedido: legajo digital','en el teléfono'],'dolor',w=200)
box('hab',c(4)+40,550,['Verifica habilitaciones','e inducciones','del personal'])
box('fir',c(5)+30,550,['Firma el AR'])

# conexiones arriba
path([B('sap'),(c(0),195-25),(L('gcom')[0],195-25)])
path([R('imp'),L('otn')])
path([B('otn'),(c(2),118),(c(1)+40,118),(c(1)+40,T('gcom')[1])])
path([R('otn'),L('q1')],dash=True,arrow=False)
path([L('gcom'),R('q2')],dash=True,arrow=False)
path([R('gcom'),(c(2)-72,195)])
path([(c(2)+72,195),L('tv')],label='sí',lp=(c(2)+92,188))
path([(c(2),235),T('per')],label='sí: permisos y',lp=(c(2)+52,250))
out.append(f'<text x="{c(2)+52}" y="263" font-size="11.5" fill="#1f4e8c" font-weight="600" text-anchor="middle">acreditaciones</text>')
path([B('gcom'),T('ar')])
path([R('mppm'),(337,315),(337,360),(L('ar')[0],360)])
path([R('pets'),(337,425),(337,380),(L('ar')[0],380)])
path([(R('ar')[0],355),(548,355),(548,315),L('per')])
path([B('per'),T('q3')],dash=True,arrow=False)
lfx=c(4)+40
path([B('ar'),(c(1),466),(lfx-36,466),(lfx-36,393)])
path([R('chk'),(lfx-90,315),(lfx-90,370),(lfx-72,370)])
path([R('cam'),(lfx-90,428),(lfx-90,370)],dash=True,arrow=False)
path([(lfx+72,370),(lfx+92,370),(lfx+92,315),L('stop')],label='no',lp=(lfx+106,360))
path([(lfx,416),T('hab')],label='sí',lp=(lfx+14,470))
path([R('cred'),L('hab')],arrow=False)
path([L('cred'),R('q4')],dash=True,arrow=False)
path([R('hab'),L('fir')])
path([R('fir'),(c(6),550),B('lib')])
out.append(f'<circle cx="{W-28}" cy="65" r="15" fill="#13253d"/><text x="{W-28}" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">A</text>')
path([R('lib'),(W-45,65)])

# verificación
out.append('<circle cx="148" cy="790" r="15" fill="#13253d"/><text x="148" y="795" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">A</text>')
box('ej',255,790,['Ejecución','de la tarea'],w=150)
path([(163,790),L('ej')])
box('f14',255,898,['Formularios 1 a 4','(sin recibir)'],'falta',w=150)
fx=490
box('vtar',fx,712,['VTAR · form. 5 · superintendentes'],'doc',w=250)
box('opt',fx,764,['OPT · form. 6 · tareas críticas'],'doc',w=250)
box('si',fx,816,['SI · form. 7 · espontánea'],'doc',w=250)
box('ins',fx,868,['Inspección de área · form. 8'],'doc',w=250)
out.append(f'<text x="{fx}" y="690" text-anchor="middle" font-size="11.5" font-style="italic" fill="#5a6675">el tipo lo asigna la GCOM; la SI surge en el momento</text>')
path([R('ej'),(347,790)],arrow=False)
out.append('<path d="M347,712 L347,868" stroke="#4a5868" stroke-width="1.4"/>')
for k in ['vtar','opt','si','ins']: path([(347,N[k][1]),L(k)])
out.append('<path d="M630,712 L630,868" stroke="#4a5868" stroke-width="1.4"/>')
for k in ['vtar','opt','si','ins']: path([R(k),(630,N[k][1])],arrow=False)
dia('des',800,790,['¿Desvío?'],hw=70,hh=36)
path([(630,790),(730,790)])
box('para',1040,735,['Se para la tarea','hasta corregir'])
box('ref',1040,860,['Refuerzo positivo','al personal'])
path([(870,790),(900,790),(900,735),L('para')],label='sí',lp=(915,770))
path([(900,790),(900,860),L('ref')],label='no',lp=(915,830))
box('q6',1290,735,['¿Se corrige el mismo AR','o se hace otro?','¿Quién libera de nuevo?'],'duda',w=200)
path([R('para'),L('q6')],dash=True,arrow=False)
box('fot',1290,870,['Fotos y videos','con el teléfono,','enviados por Teams'],'dolor',w=200)

# registro
ry=1000
box('pap',fx,ry,['Formulario en papel','con QR al pie'],'dolor',w=200)
path([B('ins'),T('pap')])
box('msf',740,ry,['Microsoft Forms de Glencore','carga a mano:','30 a 45 min por OPT'],'dolor',w=210)
path([R('pap'),L('msf')])
box('pla',990,ry,['Planilla de respuestas','con las acciones:','se descarga y filtra a mano'],'dolor',w=210)
path([R('msf'),L('pla')])
box('q5',990,1085,['¿Quién aprueba y cierra cada acción?'],'duda',w=250)
path([B('pla'),T('q5')],dash=True,arrow=False)
box('otn2',1250,ry,['Orden de trabajo nueva','para la acción'])
path([R('pla'),L('otn2')],label='puede generar',lp=(1100,ry-12))
out.append(f'<circle cx="{W-28}" cy="{ry}" r="15" fill="#fff" stroke="#13253d" stroke-width="2"/><text x="{W-28}" y="{ry+5}" text-anchor="middle" font-size="12" font-weight="700" fill="#13253d">SAP</text>')
path([R('otn2'),(W-45,ry)],label='vuelve a la programación',lp=(1465,ry-10))
path([L('fot'),(1175,870),(1175,935),(fx+110,935),(fx+110,T('pap')[1])],dash=True,label='evidencia',lp=(1000,930))

svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="-apple-system, Helvetica Neue, Arial, sans-serif">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#4a5868"/></marker></defs>
{''.join(out)}</svg>'''
h=open('flujo.html').read()
import re
h=re.sub(r'<div id="d">.*</body>', '<div id="d">'+svg+'</div></body>', h, flags=re.S)
open('flujo2.html','w').write(h)
