from PIL import Image
from pypdf import PdfReader,PdfWriter,Transformation
from pypdf.generic import RectangleObject
Image.MAX_IMAGE_PIXELS=None
mm=72/25.4;S=(140*mm,210*mm)
def img(src,out,wmm,hmm,px):
    im=Image.open(src).convert('RGB').resize((round(wmm/25.4*px),round(hmm/25.4*px)),Image.LANCZOS);im.save(out,resolution=px,quality=93,subsampling=0) if out.endswith('jpg') else im.save(out,resolution=px,quality=93)
W=PdfWriter();W.append(PdfReader('../v2/out/Livro-14x21.pdf'))
def pg(n):
    img(f'a5-{n}.png',f'a5-{n}.pdf',140,210,300);p=PdfReader(f'a5-{n}.pdf').pages[0];p.scale_to(*S);return p
W.insert_page(pg('frente'),0);W.insert_blank_page(*S,1)
if len(W.pages)%2:W.add_blank_page(*S)
W.add_blank_page(*S);W.add_page(pg('verso'))
for p in W.pages:
    for b in('mediabox','cropbox','trimbox','bleedbox','artbox'):setattr(p,b,RectangleObject((0,0,*S)))
W.compress_identical_objects() if False else None
W.add_metadata({'/Title':'Trilha Enfermagem: HU Brasil (Ebserh), 14 x 21 cm'});W.write('../Trilha-Enfermagem-HU-Brasil-14x21.pdf');print(len(W.pages))

import pikepdf
P=pikepdf.open('../Trilha-Enfermagem-HU-Brasil-14x21.pdf',allow_overwriting_input=True)
for i,p in enumerate(P.pages[2:818]):   # impar = frente: folga de 4 mm para a encadernacao
    p.contents_add(b'q 1 0 0 1 %.2f 0 cm\n'%((4 if i%2==0 else -4)*mm),prepend=True);p.contents_add(b'\nQ')
P.save('../Trilha-Enfermagem-HU-Brasil-14x21.pdf',object_stream_mode=pikepdf.ObjectStreamMode.generate)
img('a5-aberta.png','../Trilha-Enfermagem-Capa-Aberta-14x21.pdf',327,216,300)
