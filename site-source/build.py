"""Build Om Shiv's public care directories from the editorial catalogue."""
from pathlib import Path
from html import escape
from urllib.parse import urlencode
import re
root=Path(__file__).resolve().parents[1]
groups={}
for line in (root/'site-source/directory.txt').read_text().splitlines():
    if line.startswith('['):
        key,title,image,summary=line[1:-1].split('|')
        groups[key]=(title,image,summary,[])
    elif line:
        groups[key][3].append(line.split('|'))

cities='Chandigarh,Mohali,Panchkula,Ludhiana,Jalandhar,Delhi,Gurugram,Noida,Ambala,Ahmedabad,Patiala,Zirakpur,Kharar,Amritsar,Bathinda,Karnal,Panipat,Shimla,Solan,Mandi,Kangra,Dehradun'.split(',')
groups['locations']=('Check local availability','planning','Choose the city where help is needed. The team will confirm coverage for your locality, dates and requested service.',[(city,f'Check whether a visit or equipment delivery can be arranged in {city}.',f'Include the neighbourhood in {city}, your preferred dates and the type of support needed. Ask for a confirmed quote before booking.') for city in cities])
def slug(text):
    return re.sub(r'[^a-z0-9]+','-',text.lower()).strip('-')
def topic_url(key,title):
    data={'topic':'General enquiry','service':title}
    if key=='medical-equipment': data={'topic':'Equipment','item':title}
    if key=='locations': data={'topic':'General enquiry','area':title}
    return '/contact/?'+escape(urlencode(data))+'#enquiry'
def group_links():
    return ''.join(f'<a href="/{k}/">{v[0]}</a>' for k,v in groups.items())
def strip_block(text, name):
    return re.sub(f'<!--{name}-->.*?<!--/{name}-->','',text,flags=re.S)
def insert(text, name, marker, content):
    return strip_block(text,name).replace(marker,f'<!--{name}-->{content}<!--/{name}-->'+marker,1)
menu='<div class="directory-nav"><details class="wrap"><summary>Browse care and equipment</summary><div class="directory-links">'+group_links()+'<a href="/faq/">Frequently asked questions</a></div></details></div>'
foot='<section class="site-index"><div class="wrap"><h2>Explore Om Shiv</h2><div class="directory-links">'+group_links()+'<a href="/faq/">FAQs</a><a href="/family-resources/refer-a-family/">Refer a family</a><a href="/family-resources/partner-with-om-shiv/">Partnerships</a></div></div></section>'
def shell(s):
    return insert(insert(s,'directory-menu','</header>',menu),'directory-footer','<footer',foot)
template=(root/'about/index.html').read_text()
template=shell(template).replace(' aria-current="page"','')
def page(route,title,summary,body):
    s=re.sub(r'<title>.*?</title>','<title>'+escape(title)+' | Om Shiv Health Care</title>',template)
    s=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="'+escape(summary,quote=True)+'">',s)
    s=re.sub(r'<main id="main">.*?</main>','<main id="main">'+body+'</main>',s,flags=re.S)
    dest=root/route/'index.html'
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text(s)

def crumbs(key=None):
    return '<p class="crumb"><a href="/">Home</a> / '+(f'<a href="/{key}/">{groups[key][0]}</a>' if key else 'Care directory')+'</p>'
for key,(title,img,summary,items) in groups.items():
    cards=''
    for name,intro,details in items:
        route=f'{key}/{slug(name)}'
        cards+=f'<a class="topic-card" href="/{route}/"><h3>{name}</h3><p>{intro}</p><span aria-hidden="true">↗</span></a>'
        other=''.join(f'<a href="/{key}/{slug(n)}/">{n}</a>' for n,_,_ in items if n!=name)
        detail=f'<section class="wrap topic-detail">{crumbs(key)}<div class="topic-layout"><div><h1>{name}</h1><p class="topic-intro">{intro}</p><h2>Before you enquire</h2><p>{details}</p><div class="actions"><a class="button" href="{topic_url(key,name)}">{"Check availability" if key=="locations" else "Contact the team"}</a><a class="link" href="tel:+916397828328">Call +91 63978 28328</a></div></div><img class="scene" src="/assets/{img}.jpg" alt=""></div><details class="related"><summary>More in {title.lower()}</summary><div class="directory-links">{other}</div></details></section>'
        page(route,name,intro,detail)
    page(key,title,summary,f'<section class="catalog-head wrap">{crumbs()}<h1>{title}</h1><p>{summary}</p></section><section class="topic-surface"><div class="wrap topic-grid">{cards}</div></section>')
home=(root/'index.html').read_text()
faq=re.search(r'<section class="wrap guide"><h2>Questions families ask.*?</section>',home,re.S)[0]
extra=[('Can I ask about a diagnostic test?','Choose the test in Diagnostics and include the requested date when contacting the team.'),('How can I check a caregiver’s identity?','Call the care team with the name and appointment date before the visit.'),('Where can I check service coverage?','Open Check local availability, select your city and share your neighbourhood. The team can confirm availability for your request.'),('How do I reach the doctor?','Call the doctor directly on +91 79889 48288. For scheduling and equipment enquiries, use the care team numbers.')]
faq=faq.replace('</section>',''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in extra)+'</section>').replace('<h2>Questions families ask</h2>','<h1>Questions families ask</h1>')
page('faq','Frequently asked questions','Answers about enquiries, caregivers, equipment and local availability.',faq)
hub='<section class="directory-home wrap"><div class="section-heading"><div><h2>Find care for your family</h2><p class="desc">Explore visits, equipment and support for families arranging care from another city.</p></div></div><div class="hub-grid">'
for k,(title,img,summary,items) in groups.items():
    hub+=f'<a class="hub-card" href="/{k}/"><h3>{title}</h3><p>{summary}</p><span aria-hidden="true">↗</span></a>'
hub+='</div></section>'
for name in ['index.html','about/index.html','services/index.html','equipment/index.html','contact/index.html']:
    p=root/name
    s=shell(p.read_text())
    if name=='index.html': s=insert(s,'directory-home','<section id="care"',hub)
    if name in ['services/index.html','equipment/index.html','about/index.html']:
        related={'services/index.html':['home-care','caregivers','specialist-care','diagnostics'],'equipment/index.html':['medical-equipment','locations'],'about/index.html':['family-resources','nri-family-care']}[name]
        links=''.join(f'<a class="outline" href="/{k}/">{groups[k][0]}</a>' for k in related)
        s=insert(s,'related-hubs','<section class="contact"',f'<section class="wrap related-hubs"><h2>Related directories</h2><div class="actions">{links}</div></section>')
    p.write_text(s)
