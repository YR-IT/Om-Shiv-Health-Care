"""Render the shared service and equipment catalogues."""
from pathlib import Path
from html import escape
from urllib.parse import urlencode
import re
import sys
root = Path(__file__).resolve().parents[1]
groups = (root/'site-source/catalogue.txt').read_text().strip().split('\n---\n')
def render(group, kind):
    cards = []
    for line in group.splitlines():
        image, name, category, description, detail = line.split('|')
        topic = {'Senior care':'Elder care','Patient care':'Patient care'}.get(category,'Patient care')
        params = {'topic':'Equipment','item':name} if kind == 'equipment' else {'topic':topic,'service':name}
        more = ('<ul>'+''.join('<li>'+item+'</li>' for item in detail.split(' • '))+'</ul>') if kind == 'equipment' else '<p>'+detail+'</p>'
        label = 'Compare features' if kind == 'equipment' else 'Visit details'
        href = '/contact/?'+escape(urlencode(params))+'#enquiry'
        existing = {'nursing':'home-care','elder':'companionship','senior':'routine','patient':'home-care','doctor':'planning','wheelchair':'mobility'}
        if '--approved-images' in sys.argv:
            art = f'<img width="720" height="480" src="/assets/catalogue/{image}.jpg" alt="{escape(name)} illustration" loading="lazy">'
        elif image in existing:
            art = f'<img src="/assets/{existing[image]}.jpg" alt="" loading="lazy">'
        else:
            symbol = 'home' if kind == 'equipment' else 'heart'
            art = f'<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#{symbol}"/></svg>'
        cards.append(f'<article class="listing" data-group="{kind}" data-category="{category}"><div class="listing-art">{art}<small>{category}</small></div><div class="listing-body"><h3>{name}</h3><p>{description}</p><details><summary>{label}</summary>{more}</details><a class="button" href="{href}">{"Ask about rental or purchase" if kind=="equipment" else "Enquire about care"}</a></div></article>')
    return ''.join(cards)
care, equipment = render(groups[0],'care'), render(groups[1],'equipment')
services = root/'services/index.html'
text = services.read_text()
text = re.sub(r'Medical equipment \(\d+\)', 'Medical equipment (10)', text)
start = text.index('<div class="listings">') + len('<div class="listings">')
end = text.index('</div><div class="no-results"', start)
text = text[:start]+care+equipment+text[end:]
services.write_text(text)
catalog = re.search(r'<section class="catalog-surface">.*?</section>',text,re.S)[0]
catalog = catalog.replace(care,'').replace('class="catalog-surface"', 'class="catalog-surface" data-default-view="equipment"')
for route in ['equipment','medical-equipment']:
    page=root/route/'index.html';s=page.read_text()
    intro='<section class="catalog-head wrap"><p class="crumb"><a href="/">Home</a> / Equipment</p><h1>Medical equipment for home care</h1><p>Browse ten equipment types and compare features. Ask the team to confirm the model, rental or purchase options, local availability and setup.</p></section>'
    a=s.index('<main id="main">')+len('<main id="main">')
    b=s.index('<section class="care">',a) if route=='equipment' else s.index('</main>',a)
    s=s[:a]+intro+catalog+s[b:]
    if 'src="/catalogue.js"' not in s:s=s.replace('</head>','<script defer src="/catalogue.js"></script></head>')
    page.write_text(s)
home=root/'index.html'
s=home.read_text()
start=re.search(r'<div class="(?:equip-body|listings equip-preview)">',s).start();end=s.index('</section>',start)
home.write_text(s[:start]+'<div class="listings equip-preview">'+equipment+'</div>'+s[end:])
