import json, math
W0,E0,S0,N0 = 47.62, 49.02, 28.50, 30.10
K = 600; C = math.cos(math.radians(29.3))
W = round((E0-W0)*C*K); H = round((N0-S0)*K)
def P(lon,lat): return ((lon-W0)*C*K, (N0-lat)*K)
def ring(r, tol):
    pts=[P(*c[:2]) for c in r]
    # simple radial-distance thinning
    out=[pts[0]]
    for p in pts[1:]:
        if math.dist(p,out[-1])>=tol: out.append(p)
    if len(out)<3: return ''
    return 'M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in out)+'Z'
def geom_path(g, tol=1.2):
    t=g['type']; c=g.get('coordinates')
    if t=='Polygon': return ''.join(ring(r,tol) for r in c)
    if t=='MultiPolygon': return ''.join(ring(r,tol) for p in c for r in p)
    if t=='LineString': return 'M'+'L'.join('%.1f,%.1f'%P(*q[:2]) for q in c)
    if t=='GeometryCollection': return ''.join(geom_path(x,tol) for x in g['geometries'])
    return ''
g=json.load(open('../data/kuwait_coast.geojson'))
M={'w':W,'h':H,'b':[W0,E0,S0,N0,K,C],'land':'','isl':[],'nb':'','zones':[],'lines':[]}
for f in g['features']:
    k=f['properties'].get('kind'); n=f['properties'].get('name_ar')
    d=geom_path(f['geometry'])
    if k=='land_kuwait': M['land']=d
    elif k=='island': M['isl'].append(d)
    elif k=='land_neighbour': M['nb']=d
    elif k=='coastal_3nm_band': pass
    elif k in('restricted_zone','restricted_zone_inferred'): M['zones'].append({'n':n,'d':d,'bay':'جون' in n})
    elif k in('restricted_zone_boundary','restricted_line'): M['lines'].append({'n':n,'d':d})
js='const MAP='+json.dumps(M,ensure_ascii=False,separators=(',',':'))+';'
open('map.js','w').write(js); print(W,H,len(js))
