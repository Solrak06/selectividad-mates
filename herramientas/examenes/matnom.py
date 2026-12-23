# materia(texto) -> (id de la web, nombre antiguo o '') o None. Vale para castellano, catalán y gallego.
import re,unicodedata
def sin(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c))
T=[ # el orden importa
(r'dramatic','dramatica',''),(r'literatura universal|literat\w* univ','dramatica','Literatura Universal'),
(r'literatura catalana','catalan','Literatura Catalana'),(r'literatura castellana(?! i| y| e)','lengua','Literatura Castellana'),
(r'(aplicad|aplicat|aplicat).{0,40}(cc|cien|cienc|social|soc)|matem\w* apli|ccss|cc\.? ?ss|mates? cs|matematicas_aplicadas|matematicas_ap','cs',''),
(r'(dib|deb)\w*\.? tec\w*.{0,14}(ap\b|apl|artes|arts)|dibujo_tecnico_aplicado','dibujoaplicado',''),(r'(dibu|debux)\w*\.? ?_?tec','dibujo',''),(r'(dibu|debux)\w*\.? ?_?art','dibujoartistico',''),
(r'expres\w*.{0,6}(graf|plast)|tecniques? d|tecnicas_exp|tec\w*\.? .{0,6}expr|expresion-plastica','expresion',''),
(r'empresa|modelos? de neg|negoci','E',''),(r'economia','empresa','Economía de la Empresa'),
(r'cultura audiov|cultuaud|audiovisual','movimientos','Cultura Audiovisual'),(r'\bimagen\b','movimientos','Cultura Audiovisual'),(r'moviment|movimient|movementos','movimientos',''),
(r'fundament\w*[ _]artist|fund\w*\.? art[ií]st','fundamentos',''),(r'fund?ament\w* d(el|o|a|e l[\'’ ]?|e )? ?_?_?(arte|art|les arts|las artes)|fonament|fundamentos_arte|^arte$|fund\w*\.? (del )?arte','fundamentos','Fundamentos del Arte'),
(r'tecnol\w*_?.{0,4}_?(ind)','tecnologia','Tecnología Industrial'),(r'electrotec','tecnologia','Electrotecnia'),(r'^mecanica','tecnologia','Mecánica'),(r'tecn\w*.{0,8}(ingen|enginy|enxe)|tecnologia','tecnologia',''),
(r'cien\w*.{0,8}(tierra|terra)|ciencies de la terra|\bctm|ciencias_tierra|c\.?t\.?m\.?a','geologia','Ciencias de la Tierra'),(r'geolog.*amb|geologia_|xeolo[gx].*amb|geolog.*ccaa|geolog.*cc','geologia',''),(r'geolog|xeolo[gx]','geologia','G'),
(r'cien\w*[ _.]{1,4}(general|xerais|xer)|ciencias generales|ciencies generals|cultura cient','generales',''),
(r'coro|\bcor\b|tecnica vocal|cor i tec','coro',''),(r'anal\w*[ _]?mus|analise mus|analisi mus','musical',''),(r'lengua\w* musical|lenguaje-musical|linguaxe musical|llenguatge i pra|lenguaje y prac','musical','Lenguaje y Práctica Musical'),
(r'h\w*[ªa.]*\.? ?_?(de la|da|de|d)?_? ?_?mus','musica',''),(r'(hist\w*|h[ªa]?)\.? ?_?(del?|de l|da|de la|de l.)?_? ?.?(arte?)\b|historia_arte|h\w* arte','arte',''),
(r'filoso[fx]','filosofia',''),(r'geogra|xeogra','geografia',''),(r'artes? esc|arts esc|a\w*_esc','escenicas',''),
(r'^diseno|^disseny|^deseno|diseno|disseny|deseno','diseno',''),(r'anatom','dibujoartistico','Anatomía Aplicada'),
(r'galeg|gallega|gallego','gallego',''),(r'valenc','valenciano',''),
(r'^castella( |\.|$)','lengua',''),(r'greograf','geografia',''),
(r'lengua cast|lingua cast|llengua cast|leng\w*[ ._]*cast|lengua y lit|lengua-y-lit|lengua_cast|comentario de texto|^lcl|castellano|lengua castell|lengua espan|lengua$','lengua',''),
(r'catal','catalan',''),(r'vasca|euskal|euskera','euskera',''),
(r'ingl|angles|english','ingles',''),(r'franc','frances',''),(r'alem','aleman',''),(r'ital','italiano',''),(r'portug','portugues',''),
(r'latin|llati\b','latin',''),(r'grieg|grec\b|greg','griego',''),(r'biolo[gx]','biologia',''),(r'quim','quimica',''),(r'fisica','fisica',''),
(r'^h\w*[ªa.]*\.? ?_?(de )?_?(espa|esp\b)|hist\w*[ ._]*(de )?_?esp|^historia( ii)?$|^historia\b','historia',''),(r'matem|^mates','mat',''),
]
T=[(re.compile(a),b,c) for a,b,c in T]
def materia(s,y=None):
    s=re.sub(r'\s+',' ',sin(s).replace('·','')).strip()
    for r,i,v in T:
        if r.search(s):
            if i=='E': return ('empresa','Economía de la Empresa') if re.search('econom',s) and not re.search('dise|modelo|negoc',s) else (('fundamentos','') if 0 else ('empresa',''))
            if v=='G': return ('geologia','Geología' if y and y<2025 else '')
            if i=='tecnologia' and not v and y and y<2024 and not re.search('ingen|enginy|enxe',s): return (i,'Tecnología Industrial')
            return i,v
    return None
