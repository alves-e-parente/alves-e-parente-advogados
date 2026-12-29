from PIL import Image
from pypdf import PdfReader,PdfWriter,PageObject
Image.MAX_IMAGE_PIXELS=None
for n in('frente','verso','aberta'):
    im=Image.open(n+'.png').convert('RGB');im.save(n+'.jpg',quality=93,subsampling=0,dpi=(300,300));im.save(n+'.pdf',resolution=300,quality=93)
A4=(595.276,841.89);w=PdfWriter()
def add(f):
    p=PdfReader(f).pages[0];p.scale_to(*A4);return p
b=PdfReader('../v2/out/Livro-Unico-HU-Brasil.pdf');w.append(b)
w.insert_page(add('frente.pdf'),0);w.insert_blank_page(A4[0],A4[1],1)
w.add_blank_page(*A4);w.add_page(add('verso.pdf'))
w.add_metadata({'/Title':'Trilha Enfermagem: HU Brasil (Ebserh)'})
w.write('../Trilha-Enfermagem-HU-Brasil-Livro.pdf');print(len(w.pages),len(w.outline))
