const {chromium}=require('playwright');const fs=require('fs');
const FPS=30,TOTAL=77.5,N=Math.round(TOTAL*FPS),W=+process.argv[2]||3;
(async()=>{
  fs.mkdirSync('frames',{recursive:true});
  const b=await chromium.launch();
  await Promise.all([...Array(W)].map(async(_,w)=>{
    const p=await b.newPage({viewport:{width:1920,height:1080}});
    p.on('pageerror',e=>console.log('ERR',e.message));
    await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction(()=>window.READY);await p.evaluate(()=>document.fonts.ready);
    for(let f=w;f<N;f+=W){await p.evaluate(t=>seek(t),f/FPS);await p.screenshot({path:`frames/f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});
      if(f%300===0)console.log('frame',f,'/',N);}
  }));
  await b.close();
})();
