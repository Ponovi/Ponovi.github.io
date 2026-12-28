# Blender 5.x (pip install bpy numpy): python teren-3d.py izlaz.png [sirina] [uzorci] [quad|scena]
import bpy, sys, math, random
import numpy as np
from mathutils import Vector, Matrix
OUT=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 700; SPP=int(sys.argv[3]) if len(sys.argv)>3 else 32
VIEW=sys.argv[4] if len(sys.argv)>4 else 'scena'
random.seed(4); bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection

def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def mat(name,c,rough=.5,metal=0,emit=0,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=lin(c); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=lin(c); b.inputs['Emission Strength'].default_value=emit
    return m
AMB=mat('amber','#f59e0b',.32,coat=.6); GUM=mat('guma','#17171a',.85); CRNA=mat('crna','#1c1c21',.5); SIVA=mat('siva','#8d8d96',.35,.9)
SED=mat('sediste','#101013',.7); SVET=mat('svetla','#fff3d0',.3,emit=9); STOP=mat('stop','#ef4444',.3,emit=4)
CRV=mat('crvena','#dc2626',.3,coat=.7); BELA=mat('bela','#f4f4f5',.35,coat=.4); VIZ=mat('vizir','#38bdf8',.15,0,emit=.5,coat=1); ODELO=mat('odelo','#34343c',.75); RUK=mat('rukavice','#dc2626',.6)
TRAG=mat('trag','#f59e0b',.4,emit=2.6); PUT=mat('put','#8a8a94',.6); ZEL=mat('zelena','#22c55e',.3,emit=.35,coat=.6); AMB2=mat('amberpin','#f59e0b',.3,emit=.35,coat=.6)
DRVO=mat('drvo','#4a3426',.9); IGL=[mat('igl%d'%i,c,.85) for i,c in enumerate(['#2f5a40','#284d38','#39694a'])]; KAM=mat('kamen','#5a5a63',.9)

def add(o,m,parent=None,bev=0,seg=3,smooth=True,sub=0):
    if m: o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'
    if sub:
        s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    if smooth and o.type=='MESH': o.data.shade_smooth()
    if parent: o.parent=parent
    return o
def mesh(name,v,f):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in v],[],f); me.update()
    o=bpy.data.objects.new(name,me); col.objects.link(o); return o
def box(c,s,m,parent,bev=.03,rot=(0,0,0),taper=(1,1),shift=0):
    # taper: odnos gornje strane po x i y; shift: pomeraj gornje strane po x
    x,y,z=[a/2 for a in s]; tx,ty=taper
    v=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x*tx+shift,-y*ty,z),(x*tx+shift,-y*ty,z),(x*tx+shift,y*ty,z),(-x*tx+shift,y*ty,z)]
    o=mesh('box',v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    o.location=c; o.rotation_euler=rot; add(o,m,parent,bev)
    n=o.modifiers.new('wn','WEIGHTED_NORMAL'); n.keep_sharp=False
    return o
def tube(pts,r,m,parent,smooth=True,cyc=False):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=4; cu.use_fill_caps=True
    sp=cu.splines.new('NURBS' if smooth else 'POLY'); sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts): p.co=(*q,1)
    if smooth: sp.order_u=3; sp.use_endpoint_u=not cyc
    sp.use_cyclic_u=cyc; cu.resolution_u=8
    o=bpy.data.objects.new('t',cu); col.objects.link(o); return add(o,m,parent)
def ball(c,s,m,parent,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=c,rotation=rot); o=bpy.context.object; o.scale=s
    return add(o,m,parent)
def cyl(c,r,d,m,parent,rot=(math.pi/2,0,0),bev=.02,n=32,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=d,location=c,rotation=rot)
    return add(bpy.context.object,m,parent,bev)

def kvad():
    q=bpy.data.objects.new('kvad',None); col.objects.link(q)
    R=.37; WB=.68; TR=.47
    for sx in (1,-1):
        for sy in (1,-1):
            w=bpy.data.objects.new('tocak',None); col.objects.link(w); w.parent=q; w.location=(sx*WB,sy*TR,R)
            if sx>0: w.rotation_euler.z=.22
            wd=.27 if sx>0 else .32
            prof=[(-.5,.55),(-.5,.8),(-.42,.93),(-.2,.98),(.2,.98),(.42,.93),(.5,.8),(.5,.55)]
            N=40; v=[];f=[]
            for i in range(N):
                a=2*math.pi*i/N
                for (py,pr) in prof: v.append((math.cos(a)*pr*R,py*wd,math.sin(a)*pr*R))
            k=len(prof)
            for i in range(N):
                for j in range(k-1): f.append((i*k+j,i*k+j+1,((i+1)%N)*k+j+1,((i+1)%N)*k+j))
            add(mesh('guma',v,f),GUM,w)
            for i in range(16):   # krampone
                for j,yy in enumerate((-.3,0,.3)):
                    a=2*math.pi*(i+(.5 if j==1 else 0))/16
                    b=box((math.cos(a)*R*.99,yy*wd,math.sin(a)*R*.99),(.055,wd*.3,.06),GUM,w,.008,(0,-a,(j-1)*.35))
            cyl((0,0,0),R*.57,wd*.7,CRNA,w); cyl((0,sy*wd*.36,0),R*.5,.03,SIVA,w,bev=.01); cyl((0,sy*wd*.4,0),R*.17,.05,AMB,w,bev=.01)
            for i in range(6):
                a=i*math.pi/3; box((math.cos(a)*R*.33,sy*wd*.4,math.sin(a)*R*.33),(R*.36,.03,.045),CRNA,w,.008,(0,-a,0))
            tube([(sx*WB,sy*(TR-.1),R),(sx*WB*.75,sy*.16,R+.06)],.035,SIVA,q,False)
            tube([(sx*WB,sy*(TR-.17),R+.05),(sx*WB*.8,sy*.2,.78)],.045,AMB if 0 else SIVA,q,False)
            # blatobran
            A0,A1=(.25,2.5) if sx>0 else (.65,2.95); n=14; ri=R+.1; v=[];f=[]
            for i in range(n+1):
                a=A0+(A1-A0)*i/n; 
                for yy in (-.2,-.1,.1,.16):
                    rr=ri+(-.05 if yy==.16 else .0); v.append((sx*WB+math.cos(a)*rr*1.05,sy*(TR+yy),R+math.sin(a)*rr*.95))
            for i in range(n):
                for j in range(3): f.append((i*4+j,i*4+j+1,(i+1)*4+j+1,(i+1)*4+j))
            o=add(mesh('blat',v,f),AMB,q); s=o.modifiers.new('so','SOLIDIFY'); s.thickness=.03; b=o.modifiers.new('b','BEVEL'); b.width=.01; b.segments=2
    box((0,0,.42),(1.25,.36,.26),CRNA,q,.05)                       # ram i motor
    for sy in (1,-1):
        box((-.02,sy*.36,.3),(.62,.26,.05),CRNA,q,.02)             # gazista
        cyl((.0,sy*.2,.47),.12,.06,SIVA,q,bev=.015)
    box((.62,0,.74),(.62,.46,.26),AMB,q,.07,(0,.12,0),(.72,.8),-.06)   # hauba
    box((.36,0,.84),(.34,.34,.24),AMB,q,.07,(0,0,0),(.75,.7),-.03)      # rezervoar
    box((.93,0,.66),(.1,.4,.2),CRNA,q,.03,(0,.12,0))               # maska
    box((-.62,0,.74),(.62,.5,.14),AMB,q,.05,(0,-.06,0),(.9,.8))    # zadnja plastika
    box((-.24,0,.87),(.78,.32,.15),SED,q,.06,(0,-.03,0),(.9,.8))   # sediste
    for sy in (1,-1):
        ball((.94,sy*.17,.74),(.035,.075,.045),SVET,q); box((-.95,sy*.18,.76),(.03,.12,.05),STOP,q,.01)
        tube([(.9,sy*.16,.36),(1.1,sy*.2,.42),(1.12,sy*.2,.66),(1.0,sy*.18,.74)],.026,CRNA,q)
    tube([(1.115,-.21,.62),(1.115,.21,.62)],.024,CRNA,q,False); tube([(1.1,-.21,.45),(1.1,.21,.45)],.024,CRNA,q,False)
    for x0,x1,z in ((.42,.98,.98),(-1.05,-.6,.93)):               # nosaci
        tube([(x0,-.32,z),(x1,-.32,z),(x1,.32,z),(x0,.32,z)],.02,CRNA,q,False,True)
        for i in range(1,5): yy=-.32+.64*i/5; tube([(x0,yy,z),(x1,yy,z)],.012,CRNA,q,False)
        for sy in (1,-1): tube([((x0+x1)/2,sy*.24,z),((x0+x1)/2,sy*.2,z-.2)],.018,CRNA,q,False)
    box((-.83,0,1.05),(.4,.5,.2),CRNA,q,.05,taper=(.92,.92))       # kofer
    tube([(.42,0,.85),(.3,0,1.08)],.035,CRNA,q,False)
    tube([(.2,-.42,1.14),(.28,-.24,1.14),(.31,0,1.08),(.28,.24,1.14),(.2,.42,1.14)],.02,SIVA,q)
    # vozac
    box((-.2,0,1.0),(.32,.34,.2),ODELO,q,.08)
    box((-.1,0,1.27),(.27,.4,.52),CRV,q,.1,(0,.3,0),(.95,1.12))
    box((-.09,0,1.27),(.285,.13,.5),BELA,q,.05,(0,.3,0),(.95,1.05))
    for sy in (1,-1):
        tube([(-.02,sy*.2,1.44),(.0,sy*.36,1.24),(.2,sy*.36,1.16)],.066,CRV,q)
        ball((.21,sy*.36,1.155),(.075,.065,.06),SED,q)
        tube([(-.18,sy*.12,1.0),(.26,sy*.3,1.0),(.2,sy*.33,.7),(.08,sy*.34,.42)],.088,ODELO,q)
        ball((.21,sy*.305,.92),(.09,.09,.1),CRV,q)
        box((.13,sy*.35,.375),(.27,.13,.12),SED,q,.05)
    H=(.08,0,1.68)
    ball(H,(.2,.175,.195),CRV,q); box((H[0]+.13,0,H[2]-.1),(.2,.21,.12),BELA,q,.05,(0,.1,0),(.85,.85))
    ball((H[0]+.055,0,H[2]+.0),(.16,.155,.09),VIZ,q)
    box((H[0]+.17,0,H[2]+.125),(.24,.25,.03),BELA,q,.012,(0,.05,0),(1,.8))
    box((H[0]-.01,0,H[2]+.188),(.24,.07,.03),BELA,q,.012)
    return q

# ---------- teren
L=3.0
def noise(x,y,s=0):
    return (np.sin(1.7*x+.6+s)*np.cos(1.3*y-.4)+.5*np.sin(3.1*x-1.2*y+s)+.28*np.sin(5.3*y+2.2*x+1.1)+.16*np.cos(8.1*x-4.4*y))/1.9
def H0(x,y):
    g=lambda cx,cy,s,a:a*np.exp(-((x-cx)**2+(y-cy)**2)/(2*s*s))
    r=1-np.abs(noise(x*1.5+2,y*1.5,1.3))
    m=g(1.5,1.9,.85,1.75)+g(-1.2,2.3,.75,1.15)+g(2.6,.4,.6,.55)
    return .12+m*(.72+.42*r)+.13*noise(x,y)+.03*noise(x*4,y*4,2)
P=np.array([(-2.75,-1.75),(-1.9,-2.0),(-1.0,-1.75),(-.1,-1.45),(.9,-1.55),(1.8,-1.3),(1.95,-.5),(1.1,-.1),(0,.05),(-1.1,.15),(-1.55,.8),(-.8,1.25),(.1,1.1),(.75,1.45),(1.15,1.8)])
def cat(P,n=40):
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); o=[]
    for i in range(1,len(Q)-2):
        for t in np.linspace(0,1,n,endpoint=False):
            a,b,c,d=Q[i-1:i+3]; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o+[P[-1]])
R=cat(P); rz=H0(R[:,0],R[:,1]); k=np.hanning(121); k/=k.sum(); rz=np.convolve(np.pad(rz,60,'edge'),k,'valid')
def height(x,y):
    x=np.asarray(x,float);y=np.asarray(y,float); h=H0(x,y); s=x.shape; X=x.ravel()[:,None];Y=y.ravel()[:,None]
    d=np.empty(X.shape[0]);z=np.empty(X.shape[0])
    for i in range(0,len(X),4000):
        D=np.hypot(X[i:i+4000]-R[None,:,0],Y[i:i+4000]-R[None,:,1]); w=np.exp(-(D/.12)**2)+1e-30*np.exp(-D); d[i:i+4000]=D.min(1); z[i:i+4000]=(w*rz).sum(1)/w.sum(1)
    d=d.reshape(s);z=z.reshape(s); t=np.clip((d-.2)/.38,0,1); t=t*t*(3-2*t)
    return z*(1-t)+h*t, d
if VIEW!='quad':
    N=420; g=np.linspace(-L,L,N); X,Y=np.meshgrid(g,g)
    # zaobljeni uglovi
    n=9; kk=1/np.maximum(1,((np.abs(X/L)**n+np.abs(Y/L)**n)**(1/n))/1.0); X=X*kk; Y=Y*kk
    Z,D=height(X,Y); v=np.stack([X,Y,Z],-1).reshape(-1,3)
    f=[(j*N+i,j*N+i+1,(j+1)*N+i+1,(j+1)*N+i) for j in range(N-1) for i in range(N-1)]
    ter=mesh('teren',v,f); ter.data.shade_smooth()
    at=ter.data.attributes.new('staza','FLOAT','POINT'); at.data.foreach_set('value',D.ravel())
    m=bpy.data.materials.new('teren'); m.use_nodes=True; nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); new=nt.nodes.new; ln=nt.links.new
    b.inputs['Roughness'].default_value=.88
    geo=new('ShaderNodeNewGeometry'); sep=new('ShaderNodeSeparateXYZ'); ln(geo.outputs['Position'],sep.inputs[0])
    def math_(op,a,bv=None,c=None):
        q=new('ShaderNodeMath'); q.operation=op
        for i,x in enumerate((a,bv,c)):
            if x is None: continue
            if isinstance(x,(int,float)): q.inputs[i].default_value=x
            else: ln(x,q.inputs[i])
        return q.outputs[0]
    # izohipse stalne sirine: rastojanje po visini podeljeno nagibom
    nz=new('ShaderNodeSeparateXYZ'); ln(geo.outputs['Normal'],nz.inputs[0])
    slope=math_('SQRT',math_('SUBTRACT',1.0,math_('MULTIPLY',nz.outputs[2],nz.outputs[2])))
    fr=math_('PINGPONG',sep.outputs[2],.0525); dist=math_('DIVIDE',fr,math_('MAXIMUM',slope,.12))
    lineM=math_('SUBTRACT',1.0,math_('SMOOTH_MIN',1.0,math_('DIVIDE',dist,.0125),.2))
    lineM=math_('MAXIMUM',lineM,0.0)
    st=new('ShaderNodeAttribute'); st.attribute_name='staza'
    off=math_('GREATER_THAN',st.outputs['Fac'],.2); lineM=math_('MULTIPLY',lineM,off)
    ramp=new('ShaderNodeValToRGB'); mr=math_('DIVIDE',sep.outputs[2],2.1); ln(mr,ramp.inputs[0])
    ramp.color_ramp.elements[0].color=lin('#303038'); ramp.color_ramp.elements[1].color=lin('#75757f')
    dirt=new('ShaderNodeMix'); dirt.data_type='RGBA'
    nn=new('ShaderNodeTexNoise'); nn.inputs['Scale'].default_value=9; nn.inputs['Detail'].default_value=5
    dd=math_('ADD',st.outputs['Fac'],math_('MULTIPLY',math_('SUBTRACT',nn.outputs[0],.5),.16)); fac=math_('LESS_THAN',dd,.17); ln(fac,dirt.inputs['Factor'])
    ci=[i for i in dirt.inputs if i.type=='RGBA']; ln(ramp.outputs[0],ci[0]); ci[1].default_value=lin('#4d3c2c')
    ln(next(o for o in dirt.outputs if o.type=='RGBA'),b.inputs['Base Color'])
    b.inputs['Emission Color'].default_value=lin('#f59e0b'); ln(math_('MULTIPLY',lineM,.75),b.inputs['Emission Strength'])
    bp=new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.03
    n2=new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=22; n2.inputs['Detail'].default_value=6; ln(n2.outputs[0],bp.inputs['Height']); ln(bp.outputs[0],b.inputs['Normal'])
    ter.data.materials.append(m)
    # bocne strane isecka
    ring=[(0,i) for i in range(N)]+[(j,N-1) for j in range(1,N)]+[(N-1,i) for i in range(N-2,-1,-1)]+[(j,0) for j in range(N-2,0,-1)]
    top=np.array([(X[a],Y[a],Z[a]) for a in ring]); nr=len(top); BOT=-.62
    vv=np.vstack([top,np.c_[top[:,:2],np.full(nr,BOT)]]); ff=[(i,i+nr,(i+1)%nr+nr,(i+1)%nr) for i in range(nr)]+[tuple(range(nr,2*nr))]
    sd=mesh('strane',vv,ff); ms=mat('strane','#141418',.7); sd.data.materials.append(ms)
    nt=ms.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); new=nt.nodes.new; ln=nt.links.new
    geo=new('ShaderNodeNewGeometry'); sep=new('ShaderNodeSeparateXYZ'); ln(geo.outputs['Position'],sep.inputs[0]); nn=new('ShaderNodeTexNoise'); nn.inputs['Scale'].default_value=1.1
    w=math_('ADD',sep.outputs[2],math_('MULTIPLY',nn.outputs[0],.35)); s=math_('PINGPONG',w,.11); r=new('ShaderNodeValToRGB'); ln(math_('DIVIDE',s,.11),r.inputs[0]); r.color_ramp.interpolation='CONSTANT'
    r.color_ramp.elements[0].color=lin('#1f1f25'); r.color_ramp.elements[1].position=.5; r.color_ramp.elements[1].color=lin('#34343d'); ln(r.outputs[0],b.inputs['Base Color'])
    rim=tube([tuple(p+np.array([0,0,.004])) for p in top[::6]],.014,AMB2,None,False,True)

    QI=int(len(R)*.305)
    lift=lambda i,dz:(R[i,0],R[i,1],rz[i]+dz)
    tube([lift(i,.03) for i in range(4,QI-6,5)],.045,TRAG,None)
    ball(lift(3,.05),(.1,.1,.06),BELA,None)
    i=QI+34
    while i<len(R)-14:   # ostatak rute: crtice
        tube([lift(j,.022) for j in range(i,min(i+11,len(R)-6),5)],.026,PUT,None,False); i+=20
    q=kvad(); fw=Vector((R[QI+6,0]-R[QI-6,0],R[QI+6,1]-R[QI-6,1],rz[QI+6]-rz[QI-6])).normalized(); le=Vector((0,0,1)).cross(fw).normalized(); up=fw.cross(le)
    q.matrix_world=Matrix.Translation((R[QI,0],R[QI,1],rz[QI]-.005))@Matrix((fw,le,up)).transposed().to_4x4()@Matrix.Scale(.6,4)

    def pin(x,y,m,s=1,z=None):
        z=float(height([x],[y])[0][0]) if z is None else z
        e=bpy.data.objects.new('pin',None); col.objects.link(e); e.location=(x,y,z+.02); e.scale=(s,)*3
        v=[];f=[];n=48; pr=[]
        c=.52;r=.2   # kap: kugla + konus tangentno
        th=math.asin(r/c); 
        pr=[(0,0)]+[(r*math.sin(a),c-r*math.cos(a)) for a in np.linspace(math.pi/2-th,math.pi,20)]
        for (pp,zz) in pr:
            for i in range(n): a=2*math.pi*i/n; v.append((pp*math.cos(a),pp*math.sin(a),zz))
        for j in range(len(pr)-1):
            for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
        add(mesh('kap',v,f),m,e)
        d=(CAM-Vector((x,y,z+c*s))).normalized(); ball(Vector((0,0,c))+d*.155,(.088,.088,.088),SED,e)
        bpy.ops.mesh.primitive_torus_add(major_radius=.17,minor_radius=.014,location=(0,0,0)); add(bpy.context.object,m,e)
    CAM=Vector((6.0,-11.6,7.9))
    pin(R[-1,0],R[-1,1],AMB2,1.35); pin(-1.62,.62,ZEL,1.0,rz[int(len(R)*.67)])
    pin(R[8,0]+.02,R[8,1],AMB2,.0001)
    # drvece i kamenje
    pts=[]; T=0
    while len(pts)<64 and T<6000:
        T+=1; x=random.uniform(-2.8,2.8); y=random.uniform(-2.8,2.8); h,d=height([x],[y])
        if d[0]<.42 or h[0]>1.25: continue
        if noise(x*1.1,y*1.1,4)<-.05 or any((x-a)**2+(y-c)**2<.055 for a,c in pts): continue
        if y<-1.9 and x<.9: continue
        pts.append((x,y)); s=random.uniform(.75,1.25)*(.8 if h[0]>.8 else 1); e=bpy.data.objects.new('bor',None); col.objects.link(e); e.location=(x,y,h[0]-.02); e.rotation_euler=(random.uniform(-.05,.05),random.uniform(-.05,.05),random.uniform(0,6)); e.scale=(s,)*3
        cyl((0,0,.06),.028,.14,DRVO,e,(0,0,0),0,8); mm=random.choice(IGL)
        for zz,rr,hh in ((.2,.17,.24),(.33,.135,.22),(.46,.095,.2)): o=cyl((0,0,zz),rr,hh,mm,e,(0,0,random.random()),.008,9,.006); o.data.shade_flat()
    for _ in range(46):
        x=random.uniform(-2.85,2.85);y=random.uniform(-2.85,2.85);h,d=height([x],[y])
        if d[0]<.24: continue
        r=random.uniform(.03,.09); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=r,location=(x,y,h[0]+r*.2),rotation=(random.random()*3,random.random()*3,0)); o=bpy.context.object; o.scale=(1,1.2,.8); o.data.materials.append(KAM)
    TGT=Vector((.0,.0,.1)); LENS=62
else:
    kvad(); CAM=Vector((3.6,-4.2,2.7)); TGT=Vector((0,0,.8)); LENS=70
    bpy.ops.mesh.primitive_plane_add(size=30); bpy.context.object.data.materials.append(mat('pod','#26262c',.9))

def light(loc,tgt,size,e,c):
    d=bpy.data.lights.new('l','AREA'); d.size=size; d.energy=e; d.color=lin(c)[:3]; o=bpy.data.objects.new('l',d); col.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
light((-5,-7,8),(0,0,0),3,1500,'#fff1dc'); light((3,-10,1.5),(0,0,-.2),4,420,'#ffe0b0'); light((7,5,5),(0,0,.5),4,1100,'#ffb23e'); light((-6,6,5),(0,0,.5),4,520,'#8fb8ff')
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; next(n for n in w.node_tree.nodes if n.type=='BACKGROUND').inputs[0].default_value=(.05,.055,.07,1); 
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); col.objects.link(cam); cam.location=CAM; cam.rotation_euler=(TGT-CAM).to_track_quat('-Z','Y').to_euler(); cd.lens=LENS; sc.camera=cam
sc.render.engine='CYCLES'; sc.cycles.samples=SPP; sc.cycles.use_denoising=True; sc.cycles.max_bounces=5
sc.render.film_transparent=True; sc.render.resolution_x=W; sc.render.resolution_y=int(W*(.8 if VIEW!='quad' else .75)); sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='AgX'
try: sc.view_settings.look='AgX - Medium High Contrast'
except Exception as e: print(e)
sc.render.filepath=OUT; bpy.ops.render.render(write_still=True)
