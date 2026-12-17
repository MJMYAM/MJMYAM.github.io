import subprocess
subprocess.run(['python3','mapdata.py'],check=True)
s=open('index.src.html',encoding='utf-8').read()
for k,f in [('/*MAPJS*/','map.js'),('/*DATAJS*/','data.js'),('/*APPJS*/','engine.js')]:
    s=s.replace(k,open(f,encoding='utf-8').read() + ('\n'+open('scene.js',encoding='utf-8').read()+'\n'+open('trip.js',encoding='utf-8').read()+'\n'+open('ui.js',encoding='utf-8').read() if f=='engine.js' else ''))
open('index.html','w',encoding='utf-8').write(s); print(len(s))
