# versão leve: tira etiquetas internas, arredonda coordenadas a 2 casas e troca PNG por JPEG
import pikepdf,re,io,sys,collections
from PIL import Image
PX,Q=int(sys.argv[1]),int(sys.argv[2])
p=pikepdf.open('Trilha-Enfermagem-HU-Brasil-14x21.pdf')
for k in('/StructTreeRoot','/MarkInfo'):
    if k in p.Root: del p.Root[k]
for g in p.pages:
    if '/StructParents' in g: del g['/StructParents']
num=re.compile(rb'(?<![\w<#/.])-?\d*\.\d{3,}(?![\w>])')
def r(m):
    v=float(m[0]);s=(b'%.2f'%v if abs(v)>=1 else b'%.3f'%v).rstrip(b'0').rstrip(b'.')
    return b'0' if s in(b'-0',b'',b'0',b'-') else s
FW={}
def widths(f):
    k=f.objgen
    if k in FW:return FW[k]
    if f.Subtype=='/Type0':
        d=f.DescendantFonts[0];W={};a=list(d.get('/W',[]));i=0
        while i<len(a):
            c=int(a[i])
            if isinstance(a[i+1],pikepdf.Array):
                for j,x in enumerate(a[i+1]):W[c+j]=float(x)
                i+=2
            else:
                for j in range(c,int(a[i+1])+1):W[j]=float(a[i+2])
                i+=3
        FW[k]=(2,W,float(d.get('/DW',1000)))
    else:
        m=float(f.FontMatrix[0])*1000 if f.Subtype=='/Type3' else 1
        FW[k]=(1,{int(f.FirstChar)+j:float(x)*m for j,x in enumerate(f.Widths)},0)
    return FW[k]
fonts={}
def scan(res):
    F=res.get('/Font') if res is not None else None
    return {n.encode():widths(f) for n,f in F.items()} if F is not None else {}
RES={}
for g in p.pages:
    c=g.obj.get('/Contents')
    if c is None:continue
    for s_ in (c if isinstance(c,pikepdf.Array) else [c]):RES[s_.objgen]=scan(g.resources)
TOK=re.compile(rb'(/\S+) (\S+) Tf|<([0-9A-Fa-f]+)> Tj|(\S+) (\S+) Td|[^\n]*? Tm|ET')
def merge(d,F):
    def blk(m):
        b=m[0]
        if re.search(rb'T[cwz]\b|TJ|TL|T\*',b):return b
        out=[];pos=0;font=None;size=1;run=None;pend=0.0
        def flush():
            nonlocal run
            if run:
                a=run['a'];out.append((b'<'+a[0]+b'>Tj') if len(a)==1 else b'['+b''.join(b'<'+x+b'>' if i%2==0 else x for i,x in enumerate(a))+b']TJ');run=None
        base=0.0  # deslocamento x acumulado que a linha real nao recebeu
        for t in TOK.finditer(b):
            gap=b[pos:t.start()].strip();
            if gap:flush();out.append(gap)
            pos=t.end();x=t[0]
            if t[1]:flush();font=F.get(t[1]);size=float(t[2]);out.append(x)
            elif t[3]:
                h=t[3]
                if font is None or len(h)!=font[0]*2:flush();out.append(x);continue
                w=font[1].get(int(h,16),font[2])*size/1000
                if run is None:run={'a':[h],'x':base,'end':base+w}
                else:
                    e=run['end']-base
                    if abs(e)>.006*size+.01:
                        k=(b'%.0f'%(e*1000/size));run['a']+=[k,h];run['end']=run['end']-float(k)*size/1000+w
                    else:run['a'][-1]+=h;run['end']+=w
            elif t[4]:
                dx,dy=float(t[4]),float(t[5])
                if dy==0 and run is not None:base+=dx
                else:flush();out.append(b'%.4f %.4f Td'%(dx+base,dy));base=0.0
            elif x.endswith(b'Tm'):flush();base=0.0;out.append(x)
            else:flush();out.append(x)
        return b'\n'.join(out)
    return re.sub(rb'(?m)^BT\n.*?^ET',blk,d,flags=re.S)
def cantos(d):
    out=[];cur=None;buf=[]
    def quarto(R):
        P,E=R[0][1],R[-1][2][4:];a=R[0][2][:2];b=R[-1][2][2:4];mid=R[len(R)//2-1][2][4:]
        dx,dy=E[0]-P[0],E[1]-P[1]
        if min(abs(dx),abs(dy))<.05:return None
        if abs(a[1]-P[1])<=.004*abs(dy)+.05 and abs(b[0]-E[0])<=.004*abs(dx)+.05:K=(E[0],P[1])
        elif abs(a[0]-P[0])<=.004*abs(dx)+.05 and abs(b[1]-E[1])<=.004*abs(dy)+.05:K=(P[0],E[1])
        else:return None
        k=.5523;c1=[P[i]+k*(K[i]-P[i]) for i in(0,1)];c2=[E[i]+k*(K[i]-E[i]) for i in(0,1)]
        M=[(P[i]+3*c1[i]+3*c2[i]+E[i])/8 for i in(0,1)]
        if abs(M[0]-mid[0])>.12+.02*abs(dx) or abs(M[1]-mid[1])>.12+.02*abs(dy):return None
        return b' '.join(b'%.2f'%x for x in(*c1,*c2,*E))+b' c'
    def fl():
        i=0
        while i<len(buf):
            for n in(8,4,2):
                q=quarto(buf[i:i+n]) if i+n<=len(buf) and buf[i][1] else None
                if q:out.append(q);i+=n;break
            else:out.append(buf[i][0]);i+=1
        buf.clear()
    for l in d.split(b'\n'):
        if l.endswith(b' c'):
            v=[float(x) for x in l[:-2].split()];buf.append((l,cur,v));cur=(v[4],v[5])
        else:
            fl()
            if l.endswith((b' m',b' l')):v=l.split();cur=(float(v[0]),float(v[1]))
            elif l.endswith(b' re') or l==b'h':cur=None
            out.append(l)
    fl();return b'\n'.join(out)
def fm(v):
    t=b'%.2f'%v
    t=t.rstrip(b'0').rstrip(b'.')
    if t in(b'-0',b''):return b'0'
    return t.replace(b'0.',b'.',1) if t.startswith((b'0.',b'-0.')) else t
def relativo(d):
    # cada forma vira um desenho com origem propria: repete muito e comprime bem
    out=[];path=None
    for l in d.split(b'\n'):
        op=l.rsplit(b' ',1)[-1]
        if path is None:
            if op==b'm':path=[l]
            else:out.append(l)
        elif op in(b'm',b'l',b'c',b'h'):path.append(l)
        elif l in(b'f',b'f*',b'S',b'B',b'B*',b's'):
            x,y=map(float,path[0].split()[:2]);x0,y0=round(x,2),round(y,2)
            o=[b'q 1 0 0 1 '+fm(x0)+b' '+fm(y0)+b' cm']
            for g in path:
                v=g.split();o.append(b' '.join([fm(float(n)-(y0 if i%2 else x0)) for i,n in enumerate(v[:-1])]+[v[-1]]))
            out+=o+[l,b'Q'];path=None
        else:out+=path+[l];path=None
    return b'\n'.join(out+(path or []))
def linha(l):
    if l.endswith(b' cm'):return l
    if l.endswith((b' c',b' l',b' m')):return re.sub(rb'-?\d*\.\d+',lambda m:(b'%.2f'%float(m[0])).rstrip(b'0').rstrip(b'.').replace(b'-0',b'0') if abs(float(m[0]))<.005 else (b'%.2f'%float(m[0])).rstrip(b'0').rstrip(b'.'),l)
    return num.sub(r,l)
sz=collections.Counter();skip=0
for o in p.objects:
    if not isinstance(o,pikepdf.Stream):continue
    if o.get('/Subtype')=='/Image':
        try:im=pikepdf.PdfImage(o).as_pil_image()
        except Exception as e:skip+=1;continue
        if im.mode not in('RGB','L'):im=im.convert('RGB')
        m=max(im.size);k=1650 if m>2000 else PX
        if m>k:im=im.resize([round(x*k/m) for x in im.size],Image.LANCZOS)
        B=io.BytesIO();im.save(B,'JPEG',quality=Q,optimize=True)
        if len(B.getvalue())<len(o.read_raw_bytes()):
            sm=o.get('/SMask');o.write(B.getvalue(),filter=pikepdf.Name.DCTDecode);o.Width,o.Height=im.size;o.BitsPerComponent=8
            o.ColorSpace=pikepdf.Name.DeviceRGB if im.mode=='RGB' else pikepdf.Name.DeviceGray
        sz['img']+=len(o.read_raw_bytes())
    elif '/Length1' in o or o.get('/Type') is not None and o.get('/Type')!='/XObject':continue
    else:
        d=o.read_bytes()
        if b'beginbfchar' in d or b'begincmap' in d or b'\x00' in d[:200]:continue
        if o.objgen in RES:d=b'\n'.join(l for l in d.split(b'\n') if l!=b'EMC' and not re.search(rb'(BDC|BMC)$',l));d=relativo(cantos(d))
        if o.objgen in RES:d=merge(d,RES[o.objgen])
        o.write(b'\n'.join(map(linha,d.split(b'\n'))))
p.save('capa/a5-leve.pdf',object_stream_mode=pikepdf.ObjectStreamMode.generate,compress_streams=True,recompress_flate=True)
print(sz,'pulados',skip)
q=pikepdf.open('capa/a5-leve.pdf');t=collections.Counter()
for o in q.objects:
    if isinstance(o,pikepdf.Stream):t[str(o.get('/Subtype') or o.get('/Type') or 'c')]+=len(o.read_raw_bytes())
print(t)

