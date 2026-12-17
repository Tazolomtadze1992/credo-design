import bpy, sys, math, random, os
from mathutils import Vector, Euler
what, out = sys.argv[sys.argv.index('--')+1:][:2]; samples=int(sys.argv[-1]); here=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=bpy.context
def mat(name,color=(1,1,1),metal=0,rough=.4,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    for n,v in k.items(): b.inputs[n.replace('_',' ')].default_value=v
    return m
def picture(name,file,rough):
    m=mat(name,rough=rough,Coat_Weight=.35,Coat_Roughness=.12); t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.join(here,file)); m.node_tree.links.new(t.outputs['Color'],m.node_tree.nodes['Principled BSDF'].inputs['Base Color']); return m
def area(loc,size,power,target=(0,0,0),color=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size,l.size_y=size; l.energy=power; l.color=color; o=bpy.data.objects.new('a',l); C.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def smooth(o,angle=35):
    C.view_layer.objects.active=o
    for x in C.selected_objects: x.select_set(False)
    o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))
gold=mat('gold',(1.0,.60,.16),1,.24)
goldlow=mat('goldlow',(.86,.42,.07),1,.34)
def coin(r=1.0,t=.16,reeds=90,mark=None):
    """A minted coin lying flat: reeded edge, raised rim, sunk field."""
    bm=[]; prof=[(0,t/2-.035),(r*.80,t/2-.035),(r*.82,t/2-.005),(r*.85,t/2),(r*.965,t/2),(r*.99,t/2-.02),(r,t/2-.04)]
    prof+= [(x,-z) for x,z in reversed(prof)]
    seg=reeds*4; V=[];F=[]
    for s in range(seg):
        a=2*math.pi*s/seg
        for i,(x,z) in enumerate(prof):
            e = (-.012*r if (s%4) in(0,1) else 0) if i in(6,7) else 0
            V.append(((x+e)*math.cos(a),(x+e)*math.sin(a),z))
    n=len(prof)
    for s in range(seg):
        for i in range(n-1): F.append((s*n+i,s*n+i+1,((s+1)%seg)*n+i+1,((s+1)%seg)*n+i))
    me=bpy.data.meshes.new('coin'); me.from_pydata(V,[],F); me.update(); o=bpy.data.objects.new('coin',me); C.collection.objects.link(o); me.materials.append(gold); me.materials.append(goldlow)
    import bmesh; b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free()
    for p in me.polygons:
        if math.hypot(p.center.x,p.center.y)<r*.79: p.material_index=0
    smooth(o,30); return o
def hand(r,t,parent):
    before=set(bpy.data.objects); bpy.ops.import_curve.svg(filepath=os.path.join(here,'hand.svg')); new=[o for o in bpy.data.objects if o not in before and o.type=='CURVE']
    o=new[0]
    for x in C.selected_objects: x.select_set(False)
    C.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY',center='BOUNDS')
    o.data.transform(__import__('mathutils').Matrix.Diagonal((*(o.scale),1))); o.scale=(1,1,1); C.view_layer.update()
    pts=[p.co for sp in o.data.splines for p in sp.bezier_points]; x0,x1=min(p.x for p in pts),max(p.x for p in pts); y0,y1=min(p.y for p in pts),max(p.y for p in pts); k=r*1.1/max(x1-x0,y1-y0)
    M=__import__('mathutils').Matrix; o.data.transform(M.Scale(k,4)@M.Translation((-(x0+x1)/2,-(y0+y1)/2,0))); 
    for sp in o.data.splines:
        for p in sp.bezier_points: p.radius=1
    o.data.dimensions='2D'; o.data.fill_mode='BOTH'; o.data.extrude=.03*r; o.data.bevel_depth=.022*r; o.data.bevel_resolution=4; o.data.resolution_u=24; o.location=(0,0,t/2-.03); o.data.materials.clear(); o.data.materials.append(gold); o.parent=parent; return o
def group(*obs,loc=(0,0,0),rot=(0,0,0)):
    e=bpy.data.objects.new('g',None); C.collection.objects.link(e)
    for o in obs:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=Euler([math.radians(a) for a in rot]); return e
def plastic(file,chip=True):
    w,h,r,t=8.56,5.4,.36,.11; pts=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for k in range(13): a=math.radians(a0+k*7.5); pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    n=len(pts); V=[(x,y,t/2) for x,y in pts]+[(x,y,-t/2) for x,y in pts]; F=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    me=bpy.data.meshes.new('card'); me.from_pydata(V,[],F); uv=me.uv_layers.new()
    for l in me.loops: v=me.vertices[l.vertex_index].co; uv.data[l.index].uv=(v.x/w+.5,v.y/h+.5)
    o=bpy.data.objects.new('card',me); C.collection.objects.link(o); me.materials.append(picture(file,file,.38)); b=o.modifiers.new('b','BEVEL'); b.width=.025; b.segments=3; b.limit_method='ANGLE'
    obs=[o]
    if chip:
        bpy.ops.mesh.primitive_cube_add(size=1,location=(-3.0,.0,t/2)); c=C.object; c.scale=(1.25,.98,.03); bpy.ops.object.transform_apply(location=False,scale=True); b=c.modifiers.new('b','BEVEL'); b.width=.012;
        bv=c.modifiers.new('r','BEVEL'); c.data.materials.append(mat('chip',(.95,.78,.45),1,.28)); obs.append(c)
        ink=mat('cut',(.35,.24,.08),.6,.5)
        for x,y,sx,sy in((-3.27,0,.025,.98),(-2.73,0,.025,.98),(-3.45,0,.36,.025),(-2.55,0,.36,.025)):
            bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,t/2+.014)); q=C.object; q.scale=(sx,sy,.008); q.data.materials.append(ink); obs.append(q)
    return obs
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); C.collection.objects.link(co); S.camera=co; cam.lens=85
def look(loc,at): co.location=loc; co.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.5,.48,.46,1); W.node_tree.nodes['Background'].inputs[1].default_value=.35

if what=='jar': W.node_tree.nodes['Background'].inputs[0].default_value=(1,.93,.88,1); W.node_tree.nodes['Background'].inputs[1].default_value=.8
if what=='card':
    front=group(*plastic('face.png')); front.matrix_world=(Euler((math.radians(4),0,math.radians(-16)),'XYZ').to_matrix()@Euler((math.radians(90),math.radians(-9),0),'XYZ').to_matrix()@Euler((0,0,math.radians(-90)),'XYZ').to_matrix()).to_4x4(); front.location=(-.75,0,-1.25)
    back=group(*plastic('dark.png',False)); back.matrix_world=(Euler((math.radians(4),0,math.radians(-16)),'XYZ').to_matrix()@Euler((math.radians(90),math.radians(13),0),'XYZ').to_matrix()@Euler((0,0,math.radians(-90)),'XYZ').to_matrix()).to_4x4(); back.location=(1.15,1.3,-1.0)
    look((0,-34,1.4),(0.1,0,.35)); area((-9,-9,9),(6,8),2300); area((11,-3,4),(3,10),900); area((0,-14,2),(10,3),260); area((3,9,9),(8,4),900)
if what=='cool':
    a=coin(2.6,.46,80); h=hand(2.6,.46,a); g=group(a,loc=(.25,0,-1.0)); g.rotation_euler=Euler((math.radians(78),math.radians(8),math.radians(26)),'XYZ')
    b=coin(1.15,.24,56); h2=hand(1.15,.24,b); g2=group(b,loc=(-2.0,.9,1.95)); g2.rotation_euler=Euler((math.radians(70),math.radians(-20),math.radians(-28)),'XYZ')
    look((0,-24,1.2),(0.0,0,.35)); area((-10,-5,9),(5,9),900,color=(1,.95,.88)); area((10,-5,5),(2.5,9),700); area((-3,-14,-6),(12,3),260,color=(1,.78,.55)); W.node_tree.nodes['Background'].inputs[0].default_value=(1,.86,.7,1); W.node_tree.nodes['Background'].inputs[1].default_value=.42; area((2,8,8),(8,3),900)
if what=='jar':
    R,H,th=1.75,4.6,.13; prof=[(0,0),(R-.1,0),(R,.1),(R,H-.05),(R-.04,H),(R-th+.04,H),(R-th,H-.05),(R-th,.42),(R-th-.12,.3),(0,.3)]
    me=bpy.data.meshes.new('glass'); me.from_pydata([(x,0,z) for x,z in prof],[(i,i+1) for i in range(len(prof)-1)],[]); g=bpy.data.objects.new('glass',me); C.collection.objects.link(g)
    m=g.modifiers.new('s','SCREW'); m.steps=m.render_steps=128; m.use_merge_vertices=True; C.view_layer.objects.active=g; g.select_set(True); bpy.ops.object.modifier_apply(modifier='s')
    import bmesh; b=bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free(); smooth(g,40)
    me.materials.append(mat('glass',(1,1,1),0,.015,**{'Transmission_Weight':1,'IOR':1.45}))
    bpy.ops.rigidbody.world_add(); C.view_layer.objects.active=g; bpy.ops.rigidbody.object_add(type='PASSIVE'); g.rigid_body.collision_shape='MESH'; g.rigid_body.collision_margin=.005; g.rigid_body.friction=.3
    base=coin(.62,.15,40); random.seed(5); coins=[]
    for i in range(64):
        o=base if i==0 else base.copy()
        if i: C.collection.objects.link(o)
        a=random.random()*6.28; q=random.random()*.45; o.location=(q*math.cos(a),q*math.sin(a),1.1+i*.5); o.rotation_euler=(random.uniform(-.7,.7),random.uniform(-.7,.7),random.random()*6)
        C.view_layer.objects.active=o; bpy.ops.rigidbody.object_add(type='ACTIVE'); o.rigid_body.collision_shape='CONVEX_HULL'; o.rigid_body.collision_margin=.003; o.rigid_body.friction=.45; o.rigid_body.restitution=.1; coins.append(o)
    S.rigidbody_world.substeps_per_frame=20; S.rigidbody_world.solver_iterations=30; S.frame_end=340; S.rigidbody_world.point_cache.frame_end=340
    bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=R-th+.02,depth=60,location=(0,0,30+H-.2),end_fill_type='NOTHING'); wall=C.object; wall.hide_render=True; bpy.ops.rigidbody.object_add(type='PASSIVE'); wall.rigid_body.collision_shape='MESH'; wall.rigid_body.collision_margin=.003
    for f in range(1,341): S.frame_set(f)
    print('coins in',sum(1 for o in coins if o.matrix_world.translation.z>0 and math.hypot(*o.matrix_world.translation.xy)<R), 'top',max(o.matrix_world.translation.z for o in coins))
    # one more on its way in
    d=coin(.62,.15,40); d.location=(.3,-.1,5.35); d.rotation_euler=(math.radians(62),math.radians(18),math.radians(20))
    look((0,-24,5.3),(0,0,3.45)); area((-8,-8,9),(5,9),1300,(0,0,3)); area((8,-3,5),(2,9),900,(0,0,3)); area((0,-14,1),(10,3),150,(0,0,3)); area((1,8,9),(8,3),800,(0,0,3))
if what=='umbrella':
    R,N,SEG,RINGS,TH=3.0,8,24,40,math.radians(72); V=[];F=[];M=[]
    coral=mat('coral',(.80,.12,.07),0,.55,Sheen_Weight=.35,Sheen_Roughness=.4); cream=mat('coral2',(.80,.12,.07),0,.55,Sheen_Weight=.35,Sheen_Roughness=.4)
    n=N*SEG
    for j in range(RINGS+1):
        t=j/RINGS
        for i in range(n):
            u=(i%SEG)/SEG; bow=math.sin(math.pi*u)          # 0 on a rib, 1 between two
            th=TH*t*(1-.10*bow*t**3); a=2*math.pi*i/n
            r=R*math.sin(th)*(1-(1-math.cos(math.pi/N))*bow*.9-.035*bow*t); z=R*.98*math.cos(th)-.10*bow*t*t*(1-t*.4)
            V.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(RINGS):
        for i in range(n): F.append((j*n+i,(j+1)*n+i,(j+1)*n+(i+1)%n,j*n+(i+1)%n)); M.append((i//SEG)%2)  # two slots of one cloth, so the ribs crease
    me=bpy.data.meshes.new('canopy'); me.from_pydata(V,[],F); me.materials.append(coral); me.materials.append(cream)
    for p,m in zip(me.polygons,M): p.material_index=m; p.use_smooth=True
    # a crease on every rib
    import bmesh; b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.recalc_face_normals(b,faces=b.faces)
    for e in b.edges:
        if len(e.link_faces)==2 and e.link_faces[0].material_index!=e.link_faces[1].material_index: e.smooth=False
    b.to_mesh(me); b.free()
    o=bpy.data.objects.new('canopy',me); C.collection.objects.link(o); k=o.modifiers.new('s','SOLIDIFY'); k.thickness=.035; k.offset=-1
    steel=mat('steel',(.80,.78,.75),1,.25); wood=mat('wood',(.30,.13,.06),0,.35,Coat_Weight=.5); obs=[o]
    def rod(r,z0,z1,m):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=z1-z0,location=(0,0,(z0+z1)/2)); q=C.object; w=q.modifiers.new('b','BEVEL'); w.width=r*.35; w.segments=4; w.limit_method='ANGLE'; smooth(q,50); q.data.materials.append(m); obs.append(q)
    rod(.085,-6,2.9,wood); rod(.17,2.88,3.0,steel); rod(.075,2.95,3.4,steel)
    for i in range(N):  # the ribs end in small balls
        a=2*math.pi*i/N; bpy.ops.mesh.primitive_uv_sphere_add(radius=.05,location=(R*math.sin(TH)*math.cos(a),R*math.sin(TH)*math.sin(a),R*.98*math.cos(TH)-.02)); q=C.object; bpy.ops.object.shade_smooth(); q.data.materials.append(steel); obs.append(q)
    g=group(*obs,loc=(.1,0,-1.15)); g.rotation_euler=(Euler((math.radians(16),math.radians(15),0),'XYZ').to_matrix()@Euler((0,0,math.radians(9)),'XYZ').to_matrix()).to_euler()
    look((0,-30,4.5),(0,0,-.15)); area((-9,-8,10),(6,8),1700); area((11,-3,4),(3,10),700); area((0,-14,-3),(10,3),160); area((3,9,9),(8,4),700)
cam.sensor_fit='VERTICAL'; cam.sensor_height=24; cam.lens={'card':76,'cool':88,'jar':94,'umbrella':101}[what]
r=S.render; r.engine='CYCLES'; p=C.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.get_devices()
for d in p.devices: d.use=d.type=='METAL'
S.cycles.device='GPU'; S.cycles.samples=samples; S.cycles.use_denoising=True; S.cycles.film_transparent_glass=True; S.cycles.film_transparent_roughness=.1; S.cycles.max_bounces=16; S.cycles.transparent_max_bounces=16
r.film_transparent=True; r.resolution_x,r.resolution_y=640,592; r.resolution_percentage=100; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; r.filepath=out; bpy.ops.render.render(write_still=True)
