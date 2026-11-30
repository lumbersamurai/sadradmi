"""Ejecutar desde la raiz del repo: python aplicar_cambios_sadrami.py
Cambia la paleta lavanda por verde/dorado/crema, actualiza ubicacion, mapa y horarios (WhatsApp).
No toca precios, asi que respeta tus cambios locales."""
import re
M={'#B8A6D9':'#C9A24B','#8E7CC3':'#24402C','#E8B7C8':'#E3CB8F','#A7C7E7':'#8A9A5B','#F2ECF9':'#F1E6D3','#FAFAF9':'#FBF7EE',
'#6B4FA0':'#1F3D2B','#5a5070':'#4A4636','#FDFBFF':'#FFFDF7','#F5F0FF':'#F7EFDE','#FFF0F6':'#F1E6D3','#3F3F46':'#3A3426','#6B7280':'#6F6A58'}
R={'rgba(142, 124, 195,':'rgba(36, 64, 44,','rgba(184, 166, 217,':'rgba(201, 162, 75,','rgba(232, 183, 200,':'rgba(227, 203, 143,','rgba(167, 199, 231,':'rgba(138, 154, 91,','rgba(242, 236, 249,':'rgba(241, 230, 211,'}
def rw(f,fn):
    s=open(f,encoding='utf-8',newline='').read(); n=fn(s)
    if n!=s: open(f,'w',encoding='utf-8',newline='').write(n); print('actualizado',f)
def colors(s):
    for k,v in M.items(): s=re.sub(re.escape(k),v,s,flags=re.I)
    for k,v in R.items(): s=s.replace(k,v)
    return s
for f in ['style.css','index.html','masajes.html']: rw(f,colors)
SRC='https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3736.089440546912!2d-100.4329241247564!3d20.543521080987475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDMyJzM2LjciTiAxMDDCsDI1JzQ5LjMiVw!5e0!3m2!1ses!2smx!4v1795992293015!5m2!1ses!2smx'
def contacto(s):
    s=s.replace('Paseos del bosque #1, El Pueblito, Corregidora, Querétaro','Camino a los Olvera #2, local comercial 1, Corregidora, Villa Corregidora, Querétaro')
    a=s.index('<p><strong>Miercoles'); b=s.index('</div>',a)
    s=s[:a]+'<p>Consulta la disponibilidad de horarios por <a href="https://wa.me/524421071416">WhatsApp</a></p>\r\n                        '+s[b:]
    a=s.index('<iframe'); b=s.index('</iframe>')+9
    return s[:a]+'<iframe src="%s" width="100%%" height="450" style="border:0; border-radius: 10px;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'%SRC+s[b:]
rw('contacto.html',contacto)
