import os, urllib.parse
d='C:/Users/Admin/Downloads/webclone/gillballoondecoration.in/wp-content/themes/gill-celebrations/assets/img/birthday-img'
files=sorted(os.listdir(d))
lines=['\t\t<div class="design-grid" data-group="svc">']
wa='https://wa.me/918302151144?text=Hi%2C%20I%20liked%20this%20Birthday%20Decoration%20design%20on%20your%20website.%20Please%20share%20the%20price%20and%20availability.%20Design%20link%3A%20https%3A%2F%2F9eventzz.com%2Ffaridabad%2Fbirthday-faridabad%2F%23BD-'
for i,f in enumerate(files,1):
    src='../wp-content/themes/gill-celebrations/assets/img/birthday-img/'+urllib.parse.quote(f)
    lines.append('\t\t<figure class="design" id="BD-%03d" data-id="BD-%03d" data-service="Birthday Decoration" data-full="%s" data-title="Design %d" data-alt="Birthday Decoration Design %d" data-wa="%sBD-%03d">'%(i,i,src,i,i,wa,i))
    lines.append('\t\t\t<button class="design-zoom" type="button" aria-label="Enlarge design BD-%03d: Design %d">'%(i,i))
    lines.append('\t\t\t\t<img src="%s" alt="Birthday Decoration Design %d" loading="lazy" decoding="async">'%(src,i))
    lines.append('\t\t\t\t<span class="design-id">BD-%03d</span>'%i)
    lines.append('\t\t\t\t<span class="design-expand"><svg width="18" height="18" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg></span>')
    lines.append('\t\t\t</button>')
    lines.append('\t\t\t<figcaption>')
    lines.append('\t\t\t\t<span class="design-title">Birthday Decoration Design %d</span>'%i)
    lines.append('\t\t\t\t<a class="design-enquire" href="%sBD-%03d" target="_blank" rel="noopener" data-placement="gallery" data-design-id="BD-%03d" data-design-service="Birthday Decoration"><svg width="18" height="18" viewbox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 0 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.5-.3z"></path></svg> <span>Enquire About This Design</span></a>'%(wa,i,i))
    lines.append('\t\t\t</figcaption>')
    lines.append('\t\t</figure>')
lines.append('\t\t</div>')
out='\n'.join(lines)
open('C:/Users/Admin/Downloads/webclone/gillballoondecoration.in/newgrid.txt','w',encoding='utf-8').write(out)
print('done', len(files))