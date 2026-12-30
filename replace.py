p='C:/Users/Admin/Downloads/webclone/gillballoondecoration.in/birthday-decoration-faridabad/index.htm'
s=open(p,encoding='utf-8').read()
new=open('C:/Users/Admin/Downloads/webclone/gillballoondecoration.in/newgrid.txt',encoding='utf-8').read()
import re
start=s.index('\t\t<div class="design-grid" data-group="svc">')
end=s.index('<p class="disclaimer">')
# keep up to newline before disclaimer
s2=s[:start]+new+'\n'+s[end:]
open(p,'w',encoding='utf-8').write(s2)
print('done')