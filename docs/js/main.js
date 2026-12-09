
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Move the actual existing feature panels into their OreUI categories. Moving (not cloning)
// preserves all IDs, file inputs, canvases, and their existing event handlers.
(function mountFeaturePages(){
  const moves=[['pk','resources-settings-mount'],['skin','skin-settings-mount'],['acc','account-settings-mount'],['mr','modrinth-settings-mount'],['news','news-settings-mount']];
  for(const [sectionId,mountId] of moves){
    const section=document.getElementById(sectionId),mount=document.getElementById(mountId);
    if(section&&mount){
      while(section.firstChild)mount.appendChild(section.firstChild);
      section.hidden=true;
    }
  }
  const sod=document.getElementById('sod-ui'),videoMount=document.getElementById('video-settings-mount');
  if(sod&&videoMount){videoMount.appendChild(sod);sod.hidden=false;}
  // Remove obsolete shortcut buttons; each category now contains its real controls.
  document.querySelectorAll('#set [data-open-tab]').forEach(b=>b.remove());
  const open=document.getElementById('sod-open');if(open)open.remove();
})();


/* ===== Atlas Tekstur Prosedural (40 tile — blok Minecraft lengkap + item) ===== */
const ATLAS_N=50;
const A=document.createElement('canvas');A.width=ATLAS_N*16;A.height=16;const a=A.getContext('2d');
let sd=7;const R0=()=>((sd=Math.imul(sd,1103515245)+12345>>>0)/4294967296);
function tile(i,c,v,fn){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=(fn&&fn(x,y))||c,n=(R0()-.5)*v;a.fillStyle=`rgb(${Math.max(0,Math.min(255,k[0]+n|0))},${Math.max(0,Math.min(255,k[1]+n|0))},${Math.max(0,Math.min(255,k[2]+n|0))})`;a.fillRect(i*16+x,y,1,1)}}
/* Palet & pola mendekati vanilla Minecraft (karakter material Vanilla RTX) */
const GR=[121,176,66],DI=[134,96,67],ST=[125,125,125];
/* 0 grass top — noise hijau vanilla */
tile(0,GR,28,(x,y)=>R0()<.18?[90,140,50]:(R0()<.08?[150,200,90]:0));
/* 1 grass side */
tile(1,DI,22,(x,y)=>y<3||(y==3&&R0()<.55)?(R0()<.2?[90,140,50]:GR):(y==4&&R0()<.35?GR:0));
/* 2 dirt */
tile(2,DI,26,(x,y)=>R0()<.12?[110,78,52]:0);
/* 3 stone — grain halus */
tile(3,ST,22,(x,y)=>R0()<.1?[105,105,105]:(R0()<.06?[140,140,140]:0));
/* 4 sand */
tile(4,[219,207,142],14,(x,y)=>R0()<.08?[200,185,120]:0);
/* 5 oak log side */
tile(5,[102,81,50],16,(x,y)=>x%4==0||x%4==1?[70,54,32]:0);
/* 6 oak log top rings */
tile(6,[160,130,80],12,(x,y)=>{const d=Math.hypot(x-7.5,y-7.5);return d>6.8||((d|0)%2==0&&d>1.5)?[102,81,50]:0});
/* 7 leaves */
tile(7,[60,135,42],40,()=>R0()<.2?[35,90,28]:(R0()<.1?[90,170,60]:0));
/* 8 planks */
tile(8,[170,135,80],12,(x,y)=>y%4==3?[115,88,48]:(x%8==0?[140,110,65]:0));
/* 9 cobble */
tile(9,[120,120,120],28,(x,y)=>((x+(y>>3)*5)%7==0||(y+(x>>2))%6==0)?[85,85,85]:(R0()<.08?[145,145,145]:0));
/* 10 glass */
tile(10,[198,220,230],6,(x,y)=>(x==0||x==15||y==0||y==15)?[160,190,205]:(R0()<.04?[220,240,250]:0));
/* 11 bricks */
tile(11,[150,70,55],16,(x,y)=>y%4==3||(x+((y>>2)&1)*4)%8==0?[195,185,175]:0);
/* 12 snow */
tile(12,[240,245,250],8,(x,y)=>R0()<.1?[220,228,235]:0);
/* 13 red wool */
tile(13,[190,40,40],14,(x,y)=>R0()<.1?[160,30,30]:0);
/* 14 coal ore */
tile(14,ST,20,(x,y)=>((x>>1)*3+(y>>1)*5)%7==0?[25,25,25]:(R0()<.05?[90,90,90]:0));
/* 15 bed top-ish */
tile(15,[190,40,40],14,(x,y)=>y<7&&x>1&&x<14?[235,235,240]:0);
/* 16 furnace front, 17 furnace top */
tile(16,[110,110,110],26,(x,y)=>{
  if(x<2||x>13||y<2||y>13)return[75,75,75];
  if(y>=4&&y<=6&&x>=4&&x<=11)return[30,30,30];
  if(y>=9&&y<=13&&x>=4&&x<=11)return y>=11?[255,140,20]:[45,25,20];
  return 0;
});
tile(17,[95,95,95],24,(x,y)=>(x==0||x==15||y==0||y==15)?[65,65,65]:0);
/* 18 raw meat, 19 cooked */
a.clearRect(18*16,0,16,16);
for(let y=4;y<12;y++)for(let x=3;x<13;x++){
  if((x==3||x==12)&&(y==4||y==11))continue;
  a.fillStyle=(x+y)%4==0?'#f7c6c6':'#d95353';a.fillRect(18*16+x,y,1,1);
}
a.clearRect(19*16,0,16,16);
for(let y=4;y<12;y++)for(let x=3;x<13;x++){
  if((x==3||x==12)&&(y==4||y==11))continue;
  a.fillStyle=(x+y)%4==0?'#b57b45':'#7a441e';a.fillRect(19*16+x,y,1,1);
}
/* Blok tambahan — karakter material setia vanilla (galeri Vanilla RTX) */
tile(20,[136,130,126],18,(x,y)=>R0()<.22?[100,96,92]:(R0()<.08?[160,155,150]:0)); /* gravel */
tile(21,ST,18,(x,y)=>((x>>1)*3+(y>>1)*5)%6==0?[210,190,170]:(R0()<.06?[100,100,100]:0)); /* iron ore */
tile(22,ST,18,(x,y)=>((x>>1)*2+(y>>1)*7)%6==0?[252,218,55]:(R0()<.05?[100,100,100]:0)); /* gold ore */
tile(23,ST,18,(x,y)=>((x>>1)*5+(y>>1)*3)%7==0?[55,220,225]:(R0()<.05?[100,100,100]:0)); /* diamond ore */
/* water — biru jernih, sedikit variasi gelombang */
tile(24,[45,95,190],10,(x,y)=>{
  const w=Math.sin(x*.8+y*.5)*.5+.5;
  return [35+(w*30|0),85+(w*40|0),175+(w*40|0)];
});
/* lava — oranye emissive */
/* lava — sangat terang agar terlihat malam */
tile(25,[255,120,20],18,(x,y)=>{
  const h=(Math.sin(x*.9+y*.4)+Math.cos(y*1.1))*.5+.5;
  if(y>10)return[255,200+(h*55|0),60];
  if(y>6)return[255,140+(h*50|0),30];
  return[240+(h*15|0),70+(h*40|0),10];
});
/* glowstone — grid emissive */
tile(26,[215,195,125],12,(x,y)=>(x%4==0||y%4==0)?[255,235,150]:(R0()<.15?[240,210,100]:0));
/* obsidian — gelap mengkilap */
tile(27,[18,12,28],10,(x,y)=>R0()<.08?[40,28,55]:(R0()<.04?[8,6,14]:0));
tile(28,[158,142,122],14,(x,y)=>R0()<.1?[130,115,100]:0); /* clay */
tile(29,[122,122,122],14,(x,y)=>((x%8==0||y%4==0)?[88,88,88]:(R0()<.06?[145,145,145]:0))); /* stone bricks */
tile(30,[55,55,60],16,(x,y)=>R0()<.18?[35,35,40]:(R0()<.06?[80,80,88]:0)); /* deepslate */
tile(31,ST,18,(x,y)=>((x>>1)*4+(y>>1)*3)%6==0?[185,115,75]:(R0()<.05?[100,100,100]:0)); /* copper ore */
tile(32,[205,195,155],12,(x,y)=>x%4==0?[155,145,115]:0); /* birch log */
tile(33,[42,108,52],36,()=>R0()<.14?[22,70,32]:(R0()<.08?[70,140,70]:0)); /* spruce leaves */
tile(34,[160,205,230],6,(x,y)=>R0()<.12?[200,230,245]:0); /* ice */
tile(35,[176,88,48],12,(x,y)=>R0()<.1?[150,70,35]:0); /* terracotta */
tile(36,[92,70,48],14,(x,y)=>y<4?[70,110,45]:(x%3==0?[70,52,36]:0)); /* podzol */
tile(37,[100,165,80],28,()=>R0()<.15?[70,130,55]:0); /* moss */
tile(38,[72,48,28],12,(x,y)=>x%4==0?[50,32,18]:0); /* dark oak log */
tile(39,[48,95,38],36,()=>R0()<.12?[28,65,22]:0); /* dark leaves */
/* 40 torch — kayu + api */
tile(40,[90,70,40],10,(x,y)=>{
  if(x>=6&&x<=9&&y>=8&&y<=15)return[70,52,28]; /* gagang */
  if(x>=5&&x<=10&&y>=3&&y<=8){
    const h=(8-y)/5;
    return[255,160+(h*60|0),20+(h*40|0)]; /* api */
  }
  if(x>=6&&x<=9&&y>=1&&y<=3)return[255,220,80];
  return[0,0,0];
});
/* 41 torch side glow pad */
tile(41,[255,180,40],8,(x,y)=>{
  const d=Math.hypot(x-7.5,y-7.5);
  if(d>7)return[0,0,0];
  return[255,(180-d*8)|0,(40-d*2)|0];
});
/* Tekstur blok baru: tangga, pintu, dan variasi bangunan */
tile(42,[170,135,80],12,(x,y)=>y%4==3?[115,88,48]:(x%8==0?[140,110,65]:0)); /* oak stairs */
tile(43,[120,85,48],14,(x,y)=>x%4==0||y%5==0?[75,48,25]:0); /* oak door */
tile(44,[125,125,125],18,(x,y)=>((x>>1)*3+(y>>1)*5)%7==0?[90,90,90]:0); /* stone stairs */
tile(45,[220,205,150],12,(x,y)=>R0()<.1?[195,175,120]:0); /* sandstone */
tile(46,[225,225,230],8,(x,y)=>x%4==0?[200,200,210]:0); /* quartz */
tile(47,[115,80,48],14,(x,y)=>x%4==0||y%4==0?[70,45,25]:0); /* bookshelf */
tile(48,[95,105,95],18,(x,y)=>R0()<.18?[65,80,65]:0); /* mossy cobble */
tile(49,[75,75,82],14,(x,y)=>x%5==0||y%5==0?[55,55,62]:0); /* polished deepslate */

/* ===== Skin Preview 3D state (harus dideklarasikan sebelum ui() dipanggil) ===== */
let s3Ren=null,s3Scene=null,s3Cam=null,s3Group=null,s3Yaw=0.45,s3Pitch=0.12,s3Drag=null,s3PreviewTexture=null,s3PreviewMaterial=null;

/* ===== Skin Bawaan ===== */
function defSkin(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const f=(k,...r)=>{x.fillStyle=k;x.fillRect(...r)};
f('#b98462',0,0,32,16);f('#4a3020',8,0,16,8);f('#4a3020',0,8,32,3);f('#fff',9,12,2,1);f('#4b4bd6',10,12,1,1);f('#fff',13,12,2,1);f('#4b4bd6',13,12,1,1);f('#7a4a3a',10,14,4,1);f('#4a3020',24,8,8,8);
f('#00a9a9',16,16,24,16);for(const[ox,oy]of[[40,16],[32,48]]){f('#b98462',ox,oy,16,16);f('#00a9a9',ox,oy+4,16,6)}
for(const[ox,oy]of[[0,16],[16,48]]){f('#3b3b9a',ox,oy,16,16);f('#555',ox,oy+12,16,4)}return c}
const DS=defSkin();

/* ===== Akun ===== */
let D={list:[],sel:0};
try{const stored=JSON.parse(localStorage.getItem('bc'));if(stored&&typeof stored==='object'&&!Array.isArray(stored))D=stored}catch(e){}
const save=()=>{try{localStorage.setItem('bc',JSON.stringify(D))}catch(e){console.warn('[Minevex] Penyimpanan lokal penuh/tidak tersedia:',e)}};
const uid=n=>{let h=2166136261,s='';for(let i=0;i<32;i++){h^=n.charCodeAt(i%n.length)+i;h=Math.imul(h,16777619);s+=(h>>>28).toString(16)}return s.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/,'$1-$2-$3-$4-$5')};
if(!Array.isArray(D.list))D.list=[];
D.list=D.list.filter(p=>p&&typeof p==='object');
if(!D.list.length)D.list=[{name:'Pemain',uuid:uid('OfflinePlayer:Pemain'),skin:null}];
D.list.forEach(p=>{p.name=String(p.name||'Pemain').slice(0,16);if(!p.uuid)p.uuid=uid('OfflinePlayer:'+p.name)});
D.sel=Number.isInteger(D.sel)?Math.max(0,Math.min(D.sel,D.list.length-1)):0;
const cur=()=>D.list[D.sel]||D.list[0];
const skinImg=ac=>new Promise(r=>{if(!ac.skin)return r(DS);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(DS);i.src=ac.skin});
function drawHead(cv,img){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,cv.width,cv.height);x.drawImage(img,8,8,8,8,0,0,cv.width,cv.height);x.drawImage(img,40,8,8,8,0,0,cv.width,cv.height)}
const SP=[[8,8,8,8,4,0],[20,20,8,12,4,8],[44,20,4,12,0,8],[36,52,4,12,12,8],[4,20,4,12,4,20],[20,52,4,12,8,20],[40,8,8,8,4,0],[20,36,8,12,4,8],[44,36,4,12,0,8],[52,52,4,12,12,8],[4,36,4,12,4,20],[4,52,4,12,8,20]];
function prev(img,slim){const sc=img.width/64;for(const id of['#pv','#hp']){const x=$(id).getContext('2d');x.clearRect(0,0,16,32);x.imageSmoothingEnabled=false;SP.forEach(([s,t,w,h,dx,dy],i)=>{let sw=w,dw=w,ddx=dx;if(slim&&[2,3,8,9].includes(i)){dw=3;if(i%6==2)ddx=1}x.drawImage(img,s*sc,t*sc,sw*sc,h*sc,ddx,dy,dw,h)})}requestAnimationFrame(()=>updateSkin3DPreview(img,slim))}
async function ui(){const ac=cur();$('#cn').textContent=ac.name;const im=await skinImg(ac);drawHead($('#ch'),im);prev(im,ac.slim);$('#mdl').value=ac.slim?'1':'0';
const L=$('#al');L.innerHTML='';
for(const[i,x]of D.list.entries()){const r=document.createElement('div');r.className='row'+(i==D.sel?' on':'');
r.innerHTML='<canvas class="av" width="32" height="32"></canvas><div><b></b><small></small></div><button class="b">Pakai</button><button class="b">Hapus</button>';
r.querySelector('b').textContent=x.name;r.querySelector('small').textContent=x.uuid;drawHead(r.querySelector('canvas'),await skinImg(x));
const[b1,b2]=r.querySelectorAll('button');b1.onclick=()=>{D.sel=i;save();ui()};b2.onclick=()=>{if(D.list.length<2)return;D.list.splice(i,1);D.sel=0;save();ui()};L.append(r)}}
$('#add').onclick=()=>{const n=$('#nm').value.trim(),m=$('#am');
if(!/^\w{3,16}$/.test(n)){m.textContent='Nama harus 3-16 karakter: huruf, angka, garis bawah.';return}
if(D.list.some(x=>x.name.toLowerCase()==n.toLowerCase())){m.textContent='Nama sudah dipakai.';return}
D.list.push({name:n,uuid:uid('OfflinePlayer:'+n),skin:null});D.sel=D.list.length-1;save();$('#nm').value='';m.textContent='';ui()};
$('#up').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();fr.onerror=()=>{$('#sm').textContent='Gagal membaca file.';};fr.onload=()=>{const i=new Image();i.onerror=()=>{$('#sm').textContent='File gambar tidak valid / rusak.';};i.onload=()=>{
const w=i.width,h=i.height;
if(!((w===64&&h===64)||(w===128&&h===128))){$('#sm').textContent='Ukuran harus 64x64 atau 128x128. File ini '+w+'x'+h+'.';return}
let skinData=fr.result;
if(w===128&&h===128){
  try{
    const c=document.createElement('canvas');c.width=128;c.height=128;
    const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(i,0,0,128,128);
    skinData=c.toDataURL('image/png');
  }catch(err){
    // Fallback ke fr.result jika toDataURL gagal (mis. canvas tainted)
    skinData=fr.result;
  }
}
cur().skin=skinData;
save();
$('#sm').textContent='Skin '+w+'x'+h+' dipasang untuk '+cur().name+'.';
ui();
};i.src=fr.result};fr.readAsDataURL(f);e.target.value=''};
$('#rs').onclick=()=>{cur().skin=null;save();$('#sm').textContent='Skin direset.';ui()};

/* ===== Navigasi Modal Layout ===== */
function openTab(t){
  $('#modal').hidden=false;
  $('#modal .modal-window')?.classList.toggle('settings-active',t==='set');
  $$('#mtabs button').forEach(x=>x.classList.toggle('on',x.dataset.t==t));
  $$('.tab').forEach(s=>s.hidden=s.id!=t);
  const back=$('#modal-settings-back');
  if(back)back.hidden=(t==='set'||t==='wor');
}
function closeModal(){$('#modal').hidden=true;$('#modal .modal-window')?.classList.remove('settings-active')}
$$('[data-t]').forEach(b=>{b.onclick=()=>openTab(b.dataset.t)});
// OreUI settings category navigation
$$('[data-setting-page]').forEach(b=>b.addEventListener('click',()=>{
  const page=b.dataset.settingPage;
  $$('#set [data-setting-page]').forEach(x=>x.classList.toggle('active',x===b));
  $$('#set [data-setting-content]').forEach(x=>x.hidden=x.dataset.settingContent!==page);
}));
$$('[data-open-tab]').forEach(b=>b.addEventListener('click',()=>openTab(b.dataset.openTab)));
$('#ore-set-back')?.addEventListener('click',closeModal);

function openSettingsPage(page){
  openTab('set');
  const target=$(`#set [data-setting-page="${page}"]`);
  if(target)target.click();
}
$('#chip').onclick=()=>openSettingsPage('account');
$('#hp').onclick=()=>openSettingsPage('skin');
$('#mclose').onclick=closeModal;
$('#modal-settings-back')?.addEventListener('click',()=>openTab('set'));
$('#modal').onclick=e=>{if(e.target==$('#modal'))closeModal()};

function hero(){
  const canvas=$('#hero');if(!canvas||!A)return;
  const W=960,H=540;
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  const ctx=canvas.getContext('2d');if(!ctx)return;
  ctx.clearRect(0,0,W,H);
  const tile=(id,x,y,w,h,alpha=1)=>{
    ctx.globalAlpha=alpha;
    ctx.drawImage(A,Math.max(0,Math.min(ATLAS_N-1,id))*16,0,16,16,x,y,w,h);
    ctx.globalAlpha=1;
  };
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#102b25');sky.addColorStop(.48,'#356b50');sky.addColorStop(1,'#162d24');
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  /* Matahari lembut dan berkas cahaya */
  const glow=ctx.createRadialGradient(190,72,3,190,72,260);
  glow.addColorStop(0,'rgba(255,246,190,.9)');glow.addColorStop(.18,'rgba(255,226,142,.34)');glow.addColorStop(1,'rgba(255,220,130,0)');
  ctx.fillStyle=glow;ctx.fillRect(0,0,520,380);
  ctx.save();ctx.globalCompositeOperation='screen';
  for(let i=0;i<9;i++){
    const bx=110+i*31;ctx.fillStyle='rgba(255,238,177,'+(0.025+(i%3)*.012)+')';
    ctx.beginPath();ctx.moveTo(170,35);ctx.lineTo(bx-36,360);ctx.lineTo(bx+18,360);ctx.closePath();ctx.fill();
  }
  ctx.restore();
  /* Siluet pepohonan jauh */
  ctx.fillStyle='#09271f';ctx.beginPath();ctx.moveTo(0,258);
  for(let x=0;x<=W;x+=32){const y=220+Math.sin(x*.021)*24+Math.sin(x*.057)*13;ctx.lineTo(x,y)}
  ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  for(let y=140;y<315;y+=27){for(let x=-15;x<W;x+=29){
    const wave=Math.sin(x*.035+y*.027);if(wave>-.45)tile(7,x+(y%2?12:0),y+wave*8,38,34,.55+(wave+1)*.12);
  }}
  /* Batang dan kanopi pohon besar */
  const tree=(x,base,scale,side=1)=>{
    const tw=26*scale,th=220*scale;
    for(let y=base-th;y<base;y+=28*scale)tile(5,x-tw/2,y,tw,30*scale,1);
    tile(6,x-tw/2-2,base-th-7*scale,tw+4,18*scale,.95);
    const crownY=base-th-105*scale;
    for(let row=0;row<5;row++)for(let col=-3;col<=3;col++){
      const px=x+col*30*scale+(row%2?12:0),py=crownY+row*26*scale+Math.abs(col)*6*scale;
      if(Math.abs(col)+row*.28<4.6)tile(7,px,py,40*scale,38*scale,.88);
    }
    /* Cabang samping */
    ctx.fillStyle='#503b28';ctx.fillRect(x-side*34*scale,base-th+50*scale,side*44*scale,12*scale);
  };
  tree(58,465,1.55,-1);tree(880,465,1.6,1);tree(720,395,.9,1);tree(260,370,.72,-1);
  /* Bukit dan tanah foreground */
  ctx.fillStyle='#233b2b';ctx.beginPath();ctx.moveTo(0,346);
  for(let x=0;x<=W;x+=24)ctx.lineTo(x,350+Math.sin(x*.017)*16+Math.sin(x*.043)*8);
  ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  for(let x=0;x<W;x+=16){
    const y=355+Math.sin(x*.017)*16+Math.sin(x*.043)*8;
    tile(1,x,y,18,34,1);tile(2,x,y+30,18,80,.95);
  }
  /* Kolam air di tengah bawah, memakai tile air dari atlas aktif */
  ctx.save();ctx.beginPath();ctx.moveTo(205,424);ctx.quadraticCurveTo(350,374,510,414);ctx.quadraticCurveTo(665,445,795,417);ctx.lineTo(890,540);ctx.lineTo(120,540);ctx.closePath();ctx.clip();
  const water=ctx.createLinearGradient(0,410,0,540);water.addColorStop(0,'#287e72');water.addColorStop(.55,'#154e4b');water.addColorStop(1,'#092c31');
  ctx.fillStyle=water;ctx.fillRect(100,390,820,160);
  for(let y=400;y<550;y+=18)for(let x=100;x<920;x+=18)tile(24,x,y,20,20,.48);
  ctx.fillStyle='rgba(255,226,150,.22)';
  for(let y=426;y<535;y+=21){const xx=180+((y*13)%570);ctx.fillRect(xx,y,70+(y%31),2)}
  ctx.restore();
  /* Batu pijakan di pinggir kolam */
  for(let i=0;i<12;i++){const x=185+i*52,y=420+Math.sin(i*.8)*16;tile(9,x,y,34,20,.92)}
  /* Semak dan bunga piksel */
  for(let i=0;i<54;i++){
    const x=(i*173+31)%W,y=365+(i*47)%155;
    if(y>418&&x>185&&x<805&&i%3!==0)continue;
    tile(7,x,y,22+(i%3)*7,22+(i%4)*4,.78);
    if(i%3===0){
      const col=['#f5d8ef','#fff0a8','#e6a7d5','#f5f2da'][i%4];
      ctx.fillStyle='#4f9a37';ctx.fillRect(x+9,y+10,3,13);
      ctx.fillStyle=col;ctx.fillRect(x+4,y+4,6,6);ctx.fillRect(x+11,y+2,6,6);ctx.fillRect(x+10,y+9,6,5);
    }
  }
  /* Daun foreground untuk kedalaman */
  for(let i=0;i<18;i++){const x=i*58-20;tile(7,x,485+(i%3)*13,76,62,.92)}
  const vignette=ctx.createRadialGradient(W/2,H*.45,150,W/2,H*.48,620);
  vignette.addColorStop(0,'rgba(0,0,0,0)');vignette.addColorStop(1,'rgba(0,0,0,.62)');
  ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
}hero();
ui();

/* ===== Dunia, Item & Blok (1-15 Blok, 16-17 Item Makanan) ===== */
/* Dunia diperluas: default 64×64×40 (dulu 48×48×32). Dimensi bisa beda per world tersimpan */
let W=64,Dp=64,H=40;
const K=1.8/32;
/* Sodium-style chunk meshing (mirip Minecraft Java + Sodium) */
const CS=8; /* chunk size 8x8x8 */
let NCX=Math.ceil(W/CS), NCY=Math.ceil(H/CS), NCZ=Math.ceil(Dp/CS);
function applyWorldDims(w,d,h){
  W=w|0;Dp=d|0;H=h|0;
  if(W<16)W=16;if(Dp<16)Dp=16;if(H<16)H=16;
  NCX=Math.ceil(W/CS);NCY=Math.ceil(H/CS);NCZ=Math.ceil(Dp/CS);
}
const spawnXZ=()=>Math.floor(W/2)+0.5;
let wd,mesh,chunkMeshes=null,dirtyChunks=null,wm,scene,cam,ren,pm,parts={},sel=0,px,py,pz,vx=0,vy=0,vz=0,yaw=0,pitch=0,ground=false,fly=false,tp=false,keys={},paused=true,locked=false,nolock=false,hl,tg=null,last=0,ph=0,running=false,dbt=0,fr=0;
const touch=matchMedia('(pointer:coarse)').matches;if(touch){document.body.classList.add('touch');nolock=true}

const BN=[
  'Rumput','Tanah','Batu','Pasir','Kayu','Daun','Papan','Batu Bulat',
  'Kaca','Bata','Salju','Wol Merah','Bijih Batu Bara','Kasur','Furnace',
  'Daging Mentah','Daging Matang',
  /* 18+ blok tambahan */
  'Kerikil','Bijih Besi','Bijih Emas','Bijih Berlian','Air','Lava','Batu Bercahaya','Obsidian',
  'Tanah Liat','Bata Batu','Deepslate','Bijih Tembaga','Kayu Birch','Daun Cemara','Es','Terakota',
  'Podzol','Lumut','Kayu Dark Oak','Daun Gelap','Obor',
  /* 39–54 Armor (Bedrock-style) */
  'Helm Kulit','Zirah Kulit','Celana Kulit','Sepatu Kulit',
  'Helm Besi','Zirah Besi','Celana Besi','Sepatu Besi',
  'Helm Emas','Zirah Emas','Celana Emas','Sepatu Emas',
  'Helm Berlian','Zirah Berlian','Celana Berlian','Sepatu Berlian',
  'Tangga Kayu Oak','Pintu Kayu Oak','Tangga Batu','Batu Pasir','Kuarsa','Rak Buku','Batu Bulat Berlumut','Deepslate Poles'
];
/* BT[id] = [top, side, bottom] tile index di atlas */
const BT=[
  0,
  [0,1,2],[2,2,2],[3,3,3],[4,4,4],[6,5,6],[7,7,7],[8,8,8],
  [9,9,9],[10,10,10],[11,11,11],[12,12,12],[13,13,13],[14,14,14],[15,13,8],[17,16,17],
  0,0, /* 16-17 item makanan (bukan blok) */
  [20,20,20],[21,21,21],[22,22,22],[23,23,23],[24,24,24],[25,25,25],[26,26,26],[27,27,27],
  [28,28,28],[29,29,29],[30,30,30],[31,31,31],[6,32,6],[33,33,33],[34,34,34],[35,35,35],
  [36,36,36],[37,37,37],[6,38,6],[39,39,39],
  [41,40,41], /* 38 Obor */
  [42,42,42],[43,43,43],[44,44,44],[45,45,45],[46,46,46],[47,47,47],[48,48,48],[49,49,49]
];
const isBlockItem=id=>(id>=1&&id<=15)||(id>=18&&id<=38)||(id>=55&&id<=62);
/* Armor: id 39–54, slot 0=helm 1=chest 2=legs 3=boots */
/* Warna mendekati armor Bedrock / Modern Armors */
const ARMOR={
  39:{slot:0,def:1,col:0xC48A5A,name:'leather'},40:{slot:1,def:3,col:0xC48A5A,name:'leather'},
  41:{slot:2,def:2,col:0xB07A4A,name:'leather'},42:{slot:3,def:1,col:0xA06A3A,name:'leather'},
  43:{slot:0,def:2,col:0xE8E8E8,name:'iron'},44:{slot:1,def:6,col:0xDCDCDC,name:'iron'},
  45:{slot:2,def:5,col:0xC8C8C8,name:'iron'},46:{slot:3,def:2,col:0xBEBEBE,name:'iron'},
  47:{slot:0,def:2,col:0xFFE14D,name:'gold'},48:{slot:1,def:5,col:0xFFD83A,name:'gold'},
  49:{slot:2,def:3,col:0xF0C82E,name:'gold'},50:{slot:3,def:1,col:0xE0B820,name:'gold'},
  51:{slot:0,def:3,col:0x4EFFF3,name:'diamond'},52:{slot:1,def:8,col:0x41F0E8,name:'diamond'},
  53:{slot:2,def:6,col:0x35D9D0,name:'diamond'},54:{slot:3,def:3,col:0x2BC4BC,name:'diamond'}
};
const isArmor=id=>!!ARMOR[id];
const CEM_ARMOR_MODELS={"helmet":{"credit":"Made with Blockbench","textureSize":[128,128],"models":[{"part":"headwear","id":"headwear","invertAxis":"xy","translate":[4,-22,4],"boxes":[{"coordinates":[-9.05,20.7,-9,10,10,10],"uvNorth":[10,10,20,20],"uvEast":[0,10,10,20],"uvSouth":[30,10,40,20],"uvWest":[20,10,30,20],"uvUp":[10,0,20,10],"uvDown":[20,0,30,10],"sizeAdd":0.25}],"submodels":[{"id":"bone3","invertAxis":"xy","translate":[-4,22,-4],"boxes":[{"coordinates":[-1.2,2.7,-5.5,2.25,6,10.92],"uvNorth":[114,12,116,17],"uvEast":[104,10,114,16],"uvSouth":[126,12,128,17],"uvWest":[116,10,126,17],"uvUp":[116,10,114,0],"uvDown":[118,10,116,2],"sizeAdd":0.25}]},{"id":"bone4","invertAxis":"xy","translate":[-8,43,-8],"boxes":[{"coordinates":[1.95,-17.6,-5,4,4,5],"uvNorth":[0,96,4,100],"uvEast":[4,96,9,100],"uvSouth":[9,96,13,100],"uvWest":[9,96,4,100],"uvUp":[4,100,8,105],"uvDown":[0,100,4,105],"sizeAdd":0.02}]},{"id":"bone5","invertAxis":"xy","translate":[6,44,-8],"rotate":[0,0,-42.5],"boxes":[{"coordinates":[6.9,-17.75,0,4,1,3],"uvNorth":[17,98,13,99],"uvEast":[13,101,16,99],"uvSouth":[13,96,17,97],"uvWest":[11,96,14,97],"uvUp":[13,99,17,96],"uvDown":[13,96,17,99],"sizeAdd":0.2}]},{"id":"bone6","invertAxis":"xy","translate":[-19,36,-8],"rotate":[0,0,42.5],"boxes":[{"coordinates":[-1.8,-15.25,0,4,1,3],"uvNorth":[13,98,17,99],"uvEast":[14,97,11,96],"uvSouth":[17,96,13,97],"uvWest":[16,99,13,100],"uvUp":[17,99,13,96],"uvDown":[17,96,13,99],"sizeAdd":0.2}]},{"id":"bone7","invertAxis":"xy","translate":[-11,44,4],"rotate":[42.5,-35,0],"boxes":[{"coordinates":[-0.2,-17.5,7,3,1,5],"uvNorth":[13,103,16,104],"uvEast":[18,96,13,97],"uvSouth":[16,99,13,100],"uvWest":[13,97,18,99],"uvUp":[16,104,13,99],"uvDown":[16,99,13,104],"sizeAdd":0.1}]},{"id":"bone8","invertAxis":"xy","translate":[1.05,44.65,0.3],"rotate":[36.30874,32.62685,-6.39775],"boxes":[{"coordinates":[-1.7,-15.8,9.8,3,1,5],"uvNorth":[16,103,13,104],"uvEast":[18,99,13,97],"uvSouth":[13,99,16,100],"uvWest":[13,96,18,97],"uvUp":[13,104,16,99],"uvDown":[13,99,16,104],"sizeAdd":0.1}]},{"id":"bone11","invertAxis":"xy","translate":[-4,23,-4],"boxes":[{"coordinates":[-1,7.7,-1,2,2,2],"uvNorth":[91,2,93,4],"uvEast":[93,2,95,4],"uvSouth":[91,2,93,4],"uvWest":[93,2,95,4],"uvUp":[91,0,93,2],"uvDown":[93,0,95,2]}]},{"id":"bone12","invertAxis":"xy","translate":[-4,23,-4],"boxes":[{"coordinates":[-2,9.7,-2,4,2,4],"uvNorth":[93,8,97,10],"uvEast":[97,8,101,10],"uvSouth":[101,8,105,10],"uvWest":[89,8,93,10],"uvUp":[97,4,101,8],"uvDown":[93,4,97,8]}]}]},{"part":"head","id":"head","invertAxis":"xy","translate":[0,-24,0],"boxes":[{"coordinates":[4.95,29.7275,-1,3.15,2.1,2],"uvNorth":[55,17,52,19],"uvEast":[57,17,55,19],"uvSouth":[60,17,57,19],"uvWest":[52,17,50,19],"uvUp":[52,17,55,15],"uvDown":[55,15,58,17],"sizeAdd":0.25},{"coordinates":[-8.2,29.7275,-1,3.15,2.1,2],"uvNorth":[52,17,55,19],"uvEast":[50,17,52,19],"uvSouth":[57,17,60,19],"uvWest":[55,17,57,19],"uvUp":[55,17,52,15],"uvDown":[58,15,55,17],"sizeAdd":0.25},{"coordinates":[-4.65,23.15,-4.6,9.2,9.2,9.2],"uvNorth":[9,29,18,38],"uvEast":[0,29,9,38],"uvSouth":[27,29,36,38],"uvWest":[18,29,27,38],"uvUp":[18,29,9,20],"uvDown":[27,20,18,29],"sizeAdd":0.25},{"coordinates":[-1.31,26.5025,-5.46,2.52,7.72,10.92],"uvNorth":[46,25,48,32],"uvEast":[36,25,46,32],"uvSouth":[58,27,60,32],"uvWest":[48,25,58,32],"uvUp":[48,25,46,15],"uvDown":[50,15,48,25],"sizeAdd":0.25}]}]},"chestplate":{"credit":"Made with Blockbench","textureSize":[128,128],"models":[{"part":"body","id":"body","invertAxis":"xy","translate":[0,1,0],"submodels":[{"id":"body5","invertAxis":"xy","translate":[3.4,-21.5,-10.5]},{"id":"layer","invertAxis":"xy","translate":[0.25,21.3,0],"boxes":[{"coordinates":[-4.75,-35.3,-2.51,9,13,5],"uvNorth":[5,43,14,56],"uvEast":[0,43,5,56],"uvSouth":[19,43,28,56],"uvWest":[14,43,19,56],"uvUp":[14,43,5,38],"uvDown":[23,38,14,43]},{"coordinates":[-5.25,-35.3,-3.01,10,14,6],"uvNorth":[36,38,46,52],"uvEast":[30,38,36,52],"uvSouth":[52,38,62,52],"uvWest":[46,38,52,52],"uvUp":[46,38,36,32],"uvDown":[56,32,46,38]}]}]},{"part":"left_arm","id":"left_arm","invertAxis":"xy","translate":[6,2,0.5],"boxes":[{"coordinates":[-10,-4,-3,5,5,5],"uvNorth":[67,25,72,30],"uvEast":[62,25,67,30],"uvSouth":[77,25,82,30],"uvWest":[72,25,77,30],"uvUp":[72,25,67,20],"uvDown":[109,117,104,123]},{"coordinates":[-10.49,-4.99,-3.5,5.5,6,6],"uvNorth":[46,6,52,12],"uvEast":[40,6,46,12],"uvSouth":[58,6,64,12],"uvWest":[52,6,58,12],"uvUp":[52,6,46,0],"uvDown":[58,0,52,6]}],"submodels":[{"id":"bone","invertAxis":"xy","translate":[-12,2,-1.5],"rotate":[0,0,-17.5],"boxes":[{"coordinates":[-0.2,-3.6,-2.5,7,4,7],"uvNorth":[96,37,88,41],"uvEast":[0,0,6,5],"uvSouth":[110,37,102,41],"uvWest":[82,37,88,42],"uvUp":[88,31,96,37],"uvDown":[96,31,104,37]}]},{"id":"bone9","invertAxis":"xy","translate":[-6,-2,-0.5],"boxes":[{"coordinates":[-3,-2,-2.5,4,5,5],"uvNorth":[95,123,99,128],"uvEast":[89,123,95,128],"uvSouth":[105,123,109,128],"uvWest":[99,123,105,128],"uvUp":[99,123,95,117],"uvDown":[114,117,110,123]}]}]},{"part":"right_arm","id":"right_arm","invertAxis":"xy","translate":[1,2,0.25],"rotate":[0,-180,0],"boxes":[{"coordinates":[-3,-4,-2.5,5,5,5],"uvNorth":[72,43,67,48],"uvEast":[72,43,77,48],"uvSouth":[82,43,77,48],"uvWest":[62,43,67,48],"uvUp":[67,43,72,38],"uvDown":[72,38,77,43]},{"coordinates":[-3.49,-4.99,-3,5.5,6,6],"uvNorth":[64,6,58,12],"uvEast":[40,6,46,12],"uvSouth":[52,6,46,12],"uvWest":[52,6,58,12],"uvUp":[76,6,70,0],"uvDown":[76,0,82,6]}],"submodels":[{"id":"bone2","invertAxis":"xy","translate":[-6,-2,-0.25],"rotate":[0,0,-17.5],"boxes":[{"coordinates":[-0.3,0.5,-3.25,7,4,7],"uvNorth":[102,37,110,41],"uvEast":[126,40,128,42],"uvSouth":[88,37,96,41],"uvWest":[82,37,88,41],"uvUp":[88,31,96,37],"uvDown":[0,0,2,2]}]},{"id":"bone10","invertAxis":"xy","translate":[-1,-2,-0.25],"boxes":[{"coordinates":[-1,-2,-2.25,4,5,5],"uvNorth":[128,123,124,128],"uvEast":[114,123,108,128],"uvSouth":[118,123,114,128],"uvWest":[99,123,105,128],"uvUp":[99,117,95,123],"uvDown":[114,123,110,117]}]}]}]},"leggings":{"credit":"Made with Blockbench","textureSize":[128,128],"models":[{"part":"right_leg","id":"right_leg","invertAxis":"xy","translate":[-2,12,0],"rotate":[0,1,0],"boxes":[{"coordinates":[-0.75,-22.7,-2.9,6,12.1,6],"uvNorth":[72,62,78,74],"uvEast":[66,62,72,74],"uvSouth":[84,62,90,74],"uvWest":[78,62,84,74],"uvUp":[72,80,78,74],"uvDown":[84,56,78,62],"sizeAdd":0.05},{"coordinates":[-0.24,-21.29,-2.29,4.98,10.08,4.98],"uvNorth":[56,74,51,84],"uvEast":[61,74,56,84],"uvSouth":[66,74,61,84],"uvWest":[56,57,61,67],"uvUp":[56,57,51,52],"uvDown":[61,52,56,57]},{"coordinates":[-0.75,-17.2,-2.35,7,3.1,5],"uvNorth":[94,48,87,51],"uvEast":[99,48,94,51],"uvSouth":[106,48,99,51],"uvWest":[87,48,82,51],"uvUp":[87,48,94,43],"uvDown":[94,43,101,48],"sizeAdd":0.05}]},{"part":"left_leg","id":"left_leg","invertAxis":"xy","translate":[0,12,0],"rotate":[0,-180,0],"boxes":[{"coordinates":[-2.75,-22.7,-3.1,6,12.1,6],"uvNorth":[84,80,90,92],"uvEast":[78,80,84,92],"uvSouth":[72,80,78,92],"uvWest":[78,62,84,74],"uvUp":[72,74,78,80],"uvDown":[84,56,78,62],"sizeAdd":0.05},{"coordinates":[-2.24,-21.29,-2.69,4.98,10.08,4.98],"uvNorth":[61,74,66,84],"uvEast":[56,74,61,84],"uvSouth":[51,74,56,84],"uvWest":[46,74,51,84],"uvUp":[56,74,51,69],"uvDown":[61,52,56,57]},{"coordinates":[-2.75,-17.2,-2.65,7,3.1,5],"uvNorth":[99,48,106,51],"uvEast":[99,48,94,51],"uvSouth":[87,48,94,51],"uvWest":[87,48,82,51],"uvUp":[87,48,94,43],"uvDown":[94,43,101,48],"sizeAdd":0.05}]},{"part":"body","id":"body","invertAxis":"xy","translate":[0,0,0],"boxes":[{"coordinates":[-4,-11,-2,9,12,6],"uvNorth":[119,110,128,122],"uvEast":[122,111,128,123],"uvSouth":[119,108,128,120],"uvWest":[122,110,128,122],"uvUp":[119,117,128,123],"uvDown":[119,116,128,122]}],"submodels":[{"id":"bone","invertAxis":"xy","translate":[0,0,0],"boxes":[{"coordinates":[-5.6,-13,-2.9,11,7,6],"uvNorth":[5,89,14,95],"uvEast":[0,89,5,95],"uvSouth":[19,89,28,95],"uvWest":[14,89,19,95],"uvUp":[11,90,0,84],"uvDown":[23,84,14,89],"sizeAdd":-0.75}]}]}]},"boots":{"credit":"Made with Blockbench","textureSize":[128,128],"models":[{"part":"right_leg","id":"right_leg","invertAxis":"xy","translate":[-2,12,0],"rotate":[0,-1.5,0],"submodels":[{"id":"rightLeg","invertAxis":"xy","translate":[-3,-11.5,0],"rotate":[0,2.5,0],"boxes":[{"coordinates":[2.25,-13,-2.55,6,10,6],"textureOffset":[22,68],"sizeAdd":0.01},{"coordinates":[2.75,-12.5,-2.15,5,9,5],"uvNorth":[10,75,5,84],"uvEast":[2,61,5,70],"uvSouth":[20,75,15,84],"uvWest":[10,75,13,84],"uvUp":[10,75,5,72],"uvDown":[15,72,10,75],"sizeAdd":0.01}]}]},{"part":"left_leg","id":"left_leg","invertAxis":"xy","translate":[0,12,0],"rotate":[0,-180,0],"submodels":[{"id":"leftLeg","invertAxis":"xy","translate":[0.25,-11.4,-0.3],"rotate":[0,-180,0],"boxes":[{"coordinates":[-3,-13.1,-2.7,6,10,6],"textureOffset":[22,68],"sizeAdd":0.01},{"coordinates":[-2.5,-12.6,-2.6,5,9,5],"uvNorth":[5,75,10,84],"uvEast":[2,75,5,84],"uvSouth":[15,75,20,84],"uvWest":[10,75,13,84],"uvUp":[10,75,5,72],"uvDown":[10,72,15,75],"sizeAdd":0.01}]}]}]}};
const ARMOR_HUMANOID_DATA={"leather": {"body": "data:image/png;base64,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", "legs": "data:image/png;base64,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"}, "iron": {"body": "data:image/png;base64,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", "legs": "data:image/png;base64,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"}, "gold": {"body": "data:image/png;base64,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", "legs": "data:image/png;base64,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"}, "diamond": {"body": "data:image/png;base64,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", "legs": "data:image/png;base64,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"}};
const ARMOR_LAYER_DATA={"leather": {"l1": "data:image/png;base64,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", "l2": "data:image/png;base64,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"}, "iron": {"l1": "data:image/png;base64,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", "l2": "data:image/png;base64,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"}, "gold": {"l1": "data:image/png;base64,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", "l2": "data:image/png;base64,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"}, "diamond": {"l1": "data:image/png;base64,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", "l2": "data:image/png;base64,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"}};
const ARMOR_TEX={};
function loadArmorTextures(){
  if(!window.THREE||ARMOR_TEX.leather)return;
  for(const[k,v]of Object.entries(ARMOR_LAYER_DATA)){
    const mk=src=>{
      const im=new Image();
      const t=new THREE.Texture(im);
      t.magFilter=t.minFilter=THREE.NearestFilter;
      im.onload=()=>{t.needsUpdate=true;if(typeof updateArmorVisuals==='function')updateArmorVisuals()};
      im.src=src;return t;
    };
    ARMOR_TEX[k]={l1:mk(v.l1),l2:mk(v.l2)};
  }
}
/** Buat geometry kotak CEM dengan UV per-sisi (tekstur 128x128) */
const BOOT3D_DATA={"bones": [{"name": "leftLeg", "pivot": [2.25, 10, 0], "cubes": [{"origin": [-0.65, -2, -3], "size": [6, 10, 6], "uvs": {"uvNorth": [668, 74, 674, 84], "uvEast": [662, 74, 668, 84], "uvSouth": [680, 74, 686, 84], "uvWest": [674, 74, 680, 84], "uvUp": [668, 68, 674, 74], "uvDown": [674, 73, 680, 67]}, "inflate": 0.01}, {"origin": [-0.15, -1.5, -2.5], "size": [5, 9, 5], "uvs": {"uvNorth": [645, 75, 650, 84], "uvEast": [640, 75, 645, 84], "uvSouth": [655, 75, 660, 84], "uvWest": [650, 75, 655, 84], "uvUp": [645, 70, 650, 75], "uvDown": [650, 75, 655, 70]}, "inflate": 0.01}]}, {"name": "rightLeg", "pivot": [-2.25, 10, 0], "cubes": [{"origin": [-5.35, -2, -3], "size": [6, 10, 6], "uvs": {"uvNorth": [668, 74, 674, 84], "uvEast": [662, 74, 668, 84], "uvSouth": [680, 74, 686, 84], "uvWest": [674, 74, 680, 84], "uvUp": [668, 68, 674, 74], "uvDown": [674, 73, 680, 67]}, "inflate": 0.01}, {"origin": [-4.85, -1.5, -2.5], "size": [5, 9, 5], "uvs": {"uvNorth": [645, 75, 650, 84], "uvEast": [640, 75, 645, 84], "uvSouth": [655, 75, 660, 84], "uvWest": [650, 75, 655, 84], "uvUp": [645, 70, 650, 75], "uvDown": [650, 75, 655, 70]}, "inflate": 0.01}]}], "tex": "data:image/png;base64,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", "tw": 768, "th": 128};
const BOOT3D_TEX={tex:null};
function loadBoot3dTexture(){
  if(!window.THREE||BOOT3D_TEX.tex)return;
  const im=new Image();
  const t=new THREE.Texture(im);
  t.magFilter=t.minFilter=THREE.NearestFilter;
  im.onload=()=>{t.needsUpdate=true;if(typeof updateArmorVisuals==='function')updateArmorVisuals()};
  im.src=BOOT3D_DATA.tex;
  BOOT3D_TEX.tex=t;
}
function bootBoxGeo(w,h,d,uvs,tw,th){
  const hw=w/2,hh=h/2,hd=d/2;
  const faces=[
    [[hw,-hh,-hd],[hw,hh,-hd],[hw,hh,hd],[hw,-hh,hd],[1,0,0]],
    [[-hw,-hh,hd],[-hw,hh,hd],[-hw,hh,-hd],[-hw,-hh,-hd],[-1,0,0]],
    [[-hw,hh,-hd],[-hw,hh,hd],[hw,hh,hd],[hw,hh,-hd],[0,1,0]],
    [[-hw,-hh,hd],[-hw,-hh,-hd],[hw,-hh,-hd],[hw,-hh,hd],[0,-1,0]],
    [[-hw,-hh,hd],[hw,-hh,hd],[hw,hh,hd],[-hw,hh,hd],[0,0,1]],
    [[hw,-hh,-hd],[-hw,-hh,-hd],[-hw,hh,-hd],[hw,hh,-hd],[0,0,-1]]
  ];
  const uvKeys=['uvEast','uvWest','uvUp','uvDown','uvSouth','uvNorth'];
  const positions=[],normals=[],uvsArr=[],indices=[];
  let vi=0;
  for(let f=0;f<6;f++){
    const face=faces[f];
    const uvp=uvs[uvKeys[f]]||[0,0,1,1];
    let u1=uvp[0]/tw,v1=uvp[1]/th,u2=uvp[2]/tw,v2=uvp[3]/th;
    // handle flipped (negative size)
    const uvsFace=[[u1,1-v2],[u2,1-v2],[u2,1-v1],[u1,1-v1]];
    if(v2<v1){ /* flipped v */
      uvsFace[0]=[u1,1-v1];uvsFace[1]=[u2,1-v1];uvsFace[2]=[u2,1-v2];uvsFace[3]=[u1,1-v2];
    }
    for(let i=0;i<4;i++){
      positions.push(...face[i]);
      normals.push(...face[4]);
      uvsArr.push(uvsFace[i][0],uvsFace[i][1]);
    }
    indices.push(vi,vi+1,vi+2,vi,vi+2,vi+3);
    vi+=4;
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uvsArr,2));
  g.setIndex(indices);
  return g;
}
function cemBoxGeo(w,h,d,uvs,texSize){
  const hw=w/2,hh=h/2,hd=d/2;
  const s=texSize||128;
  // faces: +x -x +y -y +z -z (three.js box order)
  // CEM: east, west, up, down, north, south roughly
  const faceOrder=['east','west','up','down','north','south'];
  // Map our names
  const map={
    east:uvs.uvEast,west:uvs.uvWest,up:uvs.uvUp,down:uvs.uvDown,north:uvs.uvNorth,south:uvs.uvSouth
  };
  // Three.js BoxGeometry face order: +x,-x,+y,-y,+z,-z
  const order=['east','west','up','down','south','north']; // +z is south in MC? 
  // Minecraft: north=-z, south=+z, east=+x, west=-x
  // Three box: +x,+ -x, +y, -y, +z, -z
  const order3=['east','west','up','down','south','north'];
  const positions=[],normals=[],uvsArr=[],indices=[];
  const faces=[
    // +x east
    [[hw,-hh,-hd],[hw,hh,-hd],[hw,hh,hd],[hw,-hh,hd],[1,0,0]],
    // -x west
    [[-hw,-hh,hd],[-hw,hh,hd],[-hw,hh,-hd],[-hw,-hh,-hd],[-1,0,0]],
    // +y up
    [[-hw,hh,-hd],[-hw,hh,hd],[hw,hh,hd],[hw,hh,-hd],[0,1,0]],
    // -y down
    [[-hw,-hh,hd],[-hw,-hh,-hd],[hw,-hh,-hd],[hw,-hh,hd],[0,-1,0]],
    // +z south
    [[-hw,-hh,hd],[hw,-hh,hd],[hw,hh,hd],[-hw,hh,hd],[0,0,1]],
    // -z north
    [[hw,-hh,-hd],[-hw,-hh,-hd],[-hw,hh,-hd],[hw,hh,-hd],[0,0,-1]]
  ];
  const uvKeys=['uvEast','uvWest','uvUp','uvDown','uvSouth','uvNorth'];
  let vi=0;
  for(let f=0;f<6;f++){
    const face=faces[f];
    const uvp=uvs[uvKeys[f]]||[0,0,1,1];
    // CEM uv is [u1,v1,u2,v2] in pixels; v may be inverted
    let u1=uvp[0]/s,v1=uvp[1]/s,u2=uvp[2]/s,v2=uvp[3]/s;
    // handle flipped uvs
    const uvsFace=[[u1,1-v2],[u2,1-v2],[u2,1-v1],[u1,1-v1]];
    for(let i=0;i<4;i++){
      positions.push(...face[i]);
      normals.push(...face[4]);
      uvsArr.push(uvsFace[i][0],uvsFace[i][1]);
    }
    indices.push(vi,vi+1,vi+2,vi,vi+2,vi+3);
    vi+=4;
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uvsArr,2));
  g.setIndex(indices);
  return g;
}

const ARMOR_SLOT_NAMES=['Helm','Zirah','Celana','Sepatu'];
/* daftar id untuk inventaris kreatif */
const CREATIVE_IDS=(()=>{const a=[];for(let i=1;i<=15;i++)a.push(i);a.push(16,17);for(let i=18;i<=38;i++)a.push(i);for(let i=39;i<=54;i++)a.push(i);for(let i=55;i<=62;i++)a.push(i);return a})();
const isTransparent=id=>id===6||id===9||id===22||id===34||id===33||id===39;
/* Blok yang menyala (dynamic light di malam) */
/* Blok yang mengeluarkan cahaya dinamis */
const EMISSIVE_BLOCKS={
  23:0xff6622, /* lava */
  26:0xffe088, /* glowstone */
  38:0xffaa44, /* torch */
  /* bijih sedikit berpendar di gelap */
  13:0x554433, /* coal — redup */
  19:0xccbbaa, /* iron */
  20:0xffd24a, /* gold */
  21:0x66ffff, /* diamond */
  31:0xff9966  /* copper */
};
const EMISSIVE_STRONG={23:1,26:1,38:1};

const gt=(x,y,z)=>x<0||z<0||x>=W||z>=Dp||y>=H?0:y<0?3:wd[(y*Dp+z)*W+x];
function markChunkDirty(cx,cy,cz){
  if(cx<0||cy<0||cz<0||cx>=NCX||cy>=NCY||cz>=NCZ)return;
  if(!dirtyChunks)dirtyChunks=new Set();
  dirtyChunks.add(cx+'|'+cy+'|'+cz);
}
function markBlockDirty(x,y,z){
  if(!SODIUM)return;
  const cx=x>>3,cy=y>>3,cz=z>>3; /* CS=8 → >>3 */
  markChunkDirty(cx,cy,cz);
  /* Border: tetangga ikut dirty agar face cull benar */
  if((x&7)===0)markChunkDirty(cx-1,cy,cz);
  if((x&7)===7)markChunkDirty(cx+1,cy,cz);
  if((y&7)===0)markChunkDirty(cx,cy-1,cz);
  if((y&7)===7)markChunkDirty(cx,cy+1,cz);
  if((z&7)===0)markChunkDirty(cx,cy,cz-1);
  if((z&7)===7)markChunkDirty(cx,cy,cz+1);
}
const st=(x,y,z,v)=>{
  if(x>=0&&z>=0&&x<W&&z<Dp&&y>=0&&y<H){
    wd[(y*Dp+z)*W+x]=v;
    markBlockDirty(x,y,z);
  }
};
const isFluid=id=>id===22||id===23; /* air & lava — bisa dimasuki */
const sol=(x,y,z)=>{
  if(x<0||z<0||x>=W||z>=Dp)return true;
  const b=gt(x,y,z);
  return b>0&&!isFluid(b);
};
const hit=(x,y,z)=>{const r=.3;for(let i=Math.floor(x-r);i<=Math.floor(x+r);i++)for(let j=Math.floor(y);j<=Math.floor(y+1.79);j++)for(let k=Math.floor(z-r);k<=Math.floor(z+r);k++)if(sol(i,j,k))return true;return false};
const blockAt=(x,y,z)=>gt(Math.floor(x),Math.floor(y),Math.floor(z));
const playerInFluid=id=>{
  /* kaki / badan / kepala */
  return blockAt(px,py+0.15,pz)===id||blockAt(px,py+0.9,pz)===id||blockAt(px,py+1.55,pz)===id;
};
let airT=3,underWater=false;

function gen(seed,flat){
  const w=new Uint8Array(W*H*Dp);
  let s=seed*2654435761>>>0||1;
  const R=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
  const p1=R()*6,p2=R()*6,p3=R()*6;
  const put=(x,y,z,v)=>{if(x>=0&&z>=0&&x<W&&z<Dp&&y>=0&&y<H){const i=(y*Dp+z)*W+x;if(v==5||!w[i])w[i]=v}};
  for(let x=0;x<W;x++)for(let z=0;z<Dp;z++){
    const h=flat?10:Math.floor(11+3.5*Math.sin(x*.19+p1)+3*Math.cos(z*.16+p2)+2*Math.sin((x+z)*.4));
    for(let y=0;y<=h;y++)w[(y*Dp+z)*W+x]=y==h?(h<=10&&!flat?4:1):y>h-4?2:3;
  }
  /* Goa bawah tanah & lorong goa alami untuk dunia non-datar */
  if(!flat){
    for(let c=0;c<7;c++){
      let cx=4+R()*(W-8),cy=3+R()*7,cz=4+R()*(Dp-8);
      let yawC=R()*6.283,pitchC=(R()-.35)*.45;
      const len=26+Math.floor(R()*22);
      for(let stp=0;stp<len;stp++){
        const rad=1.7+Math.sin(stp*.35+p3)*.65;
        const rCeil=Math.ceil(rad);
        for(let dx=-rCeil;dx<=rCeil;dx++)for(let dy=-rCeil;dy<=rCeil;dy++)for(let dz=-rCeil;dz<=rCeil;dz++){
          if(dx*dx+dy*dy+dz*dz<=rad*rad){
            const bx=Math.floor(cx+dx),by=Math.floor(cy+dy),bz=Math.floor(cz+dz);
            if(bx>=1&&bx<W-1&&bz>=1&&bz<Dp-1&&by>=1&&by<H-1){
              /* Jangan lubangi tepat di bawah titik spawn awal (24,24) */
              if(Math.abs(bx-24)<=2&&Math.abs(bz-24)<=2&&by>=7)continue;
              w[(by*Dp+bz)*W+bx]=0;
            }
          }
        }
        yawC+=(R()-.5)*.55;
        pitchC=Math.max(-.45,Math.min(.55,pitchC+(R()-.48)*.22));
        cx+=Math.cos(yawC)*Math.cos(pitchC)*.85;
        cz+=Math.sin(yawC)*Math.cos(pitchC)*.85;
        cy+=Math.sin(pitchC)*.75;
        if(cy<2)pitchC=Math.abs(pitchC);
        if(cy>13)pitchC=-Math.abs(pitchC);
      }
    }
    /* Bijih: batubara, besi, emas, berlian, tembaga + gravel/deepslate */
    const scatterOre=(id,count,yMax)=>{
      for(let o=0;o<count;o++){
        const ox=1+Math.floor(R()*(W-2)),oy=1+Math.floor(R()*yMax),oz=1+Math.floor(R()*(Dp-2));
        if(w[(oy*Dp+oz)*W+ox]==3||w[(oy*Dp+oz)*W+ox]==30)w[(oy*Dp+oz)*W+ox]=id;
      }
    };
    scatterOre(13,100,12); /* coal */
    scatterOre(19,70,10);  /* iron */
    scatterOre(20,35,7);   /* gold */
    scatterOre(21,18,5);   /* diamond */
    scatterOre(31,50,9);   /* copper */
    for(let o=0;o<120;o++){
      const ox=1+Math.floor(R()*(W-2)),oy=1+Math.floor(R()*6),oz=1+Math.floor(R()*(Dp-2));
      if(w[(oy*Dp+oz)*W+ox]==3)w[(oy*Dp+oz)*W+ox]=30; /* deepslate bawah */
    }
    for(let o=0;o<80;o++){
      const ox=1+Math.floor(R()*(W-2)),oy=2+Math.floor(R()*8),oz=1+Math.floor(R()*(Dp-2));
      if(w[(oy*Dp+oz)*W+ox]==2||w[(oy*Dp+oz)*W+ox]==3)w[(oy*Dp+oz)*W+ox]=18; /* gravel */
    }
    /* Danau air di dataran rendah */
    for(let lake=0;lake<5;lake++){
      const lx=6+Math.floor(R()*(W-12)),lz=6+Math.floor(R()*(Dp-12));
      const rad=3+Math.floor(R()*3);
      for(let dx=-rad;dx<=rad;dx++)for(let dz=-rad;dz<=rad;dz++){
        if(dx*dx+dz*dz>rad*rad)continue;
        const bx=lx+dx,bz=lz+dz;
        if(bx<1||bz<1||bx>=W-1||bz>=Dp-1)continue;
        let y=H-1;while(y>0&&!w[(y*Dp+bz)*W+bx])y--;
        if(y<=11){
          w[(y*Dp+bz)*W+bx]=22; /* water surface */
          if(y>0)w[((y-1)*Dp+bz)*W+bx]=22;
        }
      }
    }
  }
  /* Pohon oak + birch + spruce */
  for(let n=0;n<55;n++){
    const x=3+Math.floor(R()*(W-6)),z=3+Math.floor(R()*(Dp-6));
    const mid=Math.floor(W/2);
    if(Math.abs(x-mid)<5&&Math.abs(z-mid)<5)continue;
    let y=H-1;while(y>0&&!w[(y*Dp+z)*W+x])y--;
    const ground=w[(y*Dp+z)*W+x];
    if(ground!=1&&ground!=36&&ground!=37)continue;
    const kind=R();
    if(kind<.55){
      /* oak */
      for(let dy=3;dy<=5;dy++)for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
        if(Math.abs(dx)==2&&Math.abs(dz)==2)continue;
        if(dy==5&&(Math.abs(dx)>1||Math.abs(dz)>1))continue;
        put(x+dx,y+dy,z+dz,6);
      }
      for(let i=1;i<=4;i++)put(x,y+i,z,5);
    }else if(kind<.8){
      /* birch */
      for(let dy=3;dy<=5;dy++)for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
        if(Math.abs(dx)==2&&Math.abs(dz)==2)continue;
        put(x+dx,y+dy,z+dz,6);
      }
      for(let i=1;i<=5;i++)put(x,y+i,z,32);
    }else{
      /* spruce (tinggi, daun cemara) */
      for(let i=1;i<=6;i++)put(x,y+i,z,5);
      for(let dy=3;dy<=6;dy++)for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){
        if(Math.abs(dx)+Math.abs(dz)>3)continue;
        put(x+dx,y+dy,z+dz,33);
      }
    }
  }
  return w;
}

const FC=[[1,0,0,.8,[1,0,1,1,0,0,1,1,0,1,1,1]],[-1,0,0,.8,[0,0,0,0,0,1,0,1,1,0,1,0]],[0,1,0,1,[0,1,1,1,1,1,1,1,0,0,1,0]],[0,-1,0,.5,[0,0,0,1,0,0,1,0,1,0,0,1]],[0,0,1,.65,[0,0,1,1,0,1,1,1,1,0,1,1]],[0,0,-1,.65,[1,0,0,0,0,0,0,1,0,1,1,0]]];
let sun,moon,stars,pmat,amb,sunL,tm=.2,zoomT=false,DL=D.dl||1200,freeLook=false,flYaw=0,flPitch=0;
/* 0=First person, 1=Third depan, 2=Third belakang, 3=FreeLook */
let camMode=0;
const CAM_MODE_LABELS=['First person','Third person depan','Third person belakang','FreeLook'];
function applySH(){if(!ren)return;ren.shadowMap.enabled=SHON;sunL.castShadow=SHON;wm.needsUpdate=true;if(pmat)pmat.needsUpdate=true}
function env(dt){tm=(tm+dt/DL)%1;const s=Math.sin(tm*6.2832),k=Math.max(0,Math.min(1,(s+.15)/.5)),L=.3+.7*k;
const vvOn=!!SOD.vibrantVisuals;
let r=10+128*k,g=16+168*k,b=48+207*k;const d=Math.max(0,1-Math.abs(s-.05)/.2)*.55;r+=(255-r)*d;g+=(130-g)*d;b+=(70-b)*d;
/* Vibrant Visuals: langit MC lebih hidup, tetap natural */
if(vvOn){r=Math.min(255,r*1.04+6);g=Math.min(255,g*1.05+8);b=Math.min(255,b*1.06+10)}
scene.background.setRGB(r/255,g/255,b/255);scene.fog.color.copy(scene.background);
/* malam tidak total hitam — biar lava/bijih tetap kebaca */
amb.intensity=Math.max(vvOn?.2:.16,(.22+.38*k)*(k<.2?.75:1));
amb.color.setRGB(vvOn?.62+.35*k:.55+.45*k,vvOn?.68+.3*k:.6+.4*k,vvOn?.78+.18*k:.9+.1*k);
const cx=Math.cos(tm*6.2832),up=s>=0?1:-1,ly=Math.max(Math.abs(s),.3),midX=W/2,midZ=Dp/2;sunL.position.set(midX+cx*up*70,H*.4+ly*70,midZ+.25*up*70);
const sunBase=vvOn?.8:.55;
sunL.intensity=s>=0?sunBase*Math.min(1,s/.25):(vvOn?.28:.14)*Math.min(1,-s/.25);
if(s>=0)sunL.color.setRGB(1,1-(vvOn?.18:.3)*d,1-(vvOn?.35:.6)*d);else sunL.color.setRGB(.6,.7,1);if(pmat)pmat.color.setScalar(.2+L*.8);
const dx=Math.cos(tm*6.2832),p=cam.position;
sun.position.set(p.x+dx*70,p.y+s*70,p.z+17);sun.lookAt(p);moon.position.set(p.x-dx*70,p.y-s*70,p.z-17);moon.lookAt(p);
stars.material.opacity=1-k;stars.position.copy(p);
/* God rays — dramatis tapi tidak silau */
if(window._godRays&&cam&&sun){
  const day=s>0.05;
  const strength=day?Math.min(1,s/.35)*(vvOn?0.9:0.75):0;
  const look=new THREE.Vector3(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
  const sunDir=new THREE.Vector3().subVectors(sun.position,p).normalize();
  const facing=Math.max(0,look.dot(sunDir));
  const faceDamp=1-facing*0.75;
  window._godRays.visible=strength>0.1&&!underWater&&faceDamp>0.12;
  if(window._godRays.visible){
    const kids=window._godRays.children;
    for(let i=0;i<kids.length;i++){
      const m=kids[i];
      const dist=6+i*2.8;
      m.position.set(p.x+sunDir.x*dist,p.y+sunDir.y*dist,p.z+sunDir.z*dist);
      m.lookAt(p);
      m.material.opacity=Math.max(0,(0.2-i*0.012)*strength*faceDamp);
      const sc=0.85+(vvOn?0.12:0)+i*0.03;
      m.scale.set(sc,sc*1.1,sc);
    }
  }
}
const zt=(keys.c||zoomT)?28:75;if(Math.abs(cam.fov-zt)>.1){cam.fov+=(zt-cam.fov)*Math.min(1,dt*10);cam.updateProjectionMatrix()}}
function msg(t){$('#bn').textContent=t;setTimeout(hbu,1800)}
function sleep(){if(Math.sin(tm*6.2832)>-.1){msg('Kamu hanya bisa tidur saat malam');return}
paused=true;keys={};$('#fd').style.opacity=1;setTimeout(()=>{tm=.01;$('#fd').style.opacity=0;setTimeout(()=>{if($('#pz').hidden&&$('#inv').hidden&&$('#fur').hidden)paused=false;msg('Selamat pagi!')},1100)},1300)}
$('#zb').onclick=()=>{if(!paused)zoomT=!zoomT};

/* ===== Pengaturan ===== */
let AUTOJUMP=D.aj!==undefined?D.aj:touch;
let SHON=D.sh!==false,psh,pr=0,okc=0,lowc=0;const SX=.45,SY=.8,SZ=.35,AOL=[.55,.72,.87,1];
/* ===== Sodium Options (mirip menu Java) ===== */
const SOD_DEF={
  enabled:true,
  chunkMeshing:true,
  adaptiveQuality:true,
  aoMode:'fancy',          /* fancy | fast | off */
  qualityMode:'balanced',  /* fancy | balanced | fast | fastest */
  shadows:true,            /* bayangan Vibrant Visuals */
  shadowRes:1024,          /* default lebih tajam ala MC VV */
  vibrantVisuals:false,    /* Minecraft Vibrant Visuals */
  entityDistance:1,        /* 0.5 | 1 | 1.5 */
  fogDistance:1,           /* 0.75 | 1 | 1.25 */
  fpsLimit:0,              /* 0=unlimited | 15 | 30 | 60 | 120 */
  maxPixelRatio:null,      /* null = auto */
  /* Dynamic Lights (visual only / partial) */
  dynQuality:'realtime',   /* realtime | simple | off */
  handheldLight:true,
  entityLight:true,
  blockEntityLight:false,
  extinguishUnderwater:true,
  /* Extra */
  vsyncHint:false,
  reduceParticles:false,
  animateOnlyVisible:true
};
let SOD={...SOD_DEF,...(D.sodOpts||{})};
/* Migrasi RTX lama → Vibrant Visuals (MC Bedrock) */
if(SOD.vibrantVisuals===undefined&&SOD.rtx!==undefined){
  SOD.vibrantVisuals=!!SOD.rtx;
}
delete SOD.rtx;
/* Migrasi opsi lama */
if(SOD.shadowQuality!==undefined){
  if(SOD.shadowQuality==='off')SOD.shadows=false;
  else if(SOD.shadows===undefined)SOD.shadows=true;
  if(SOD.shadowQuality==='high')SOD.shadowRes=2048;
  else if(SOD.shadowQuality==='medium')SOD.shadowRes=512;
  else if(SOD.shadowQuality==='low')SOD.shadowRes=256;
  delete SOD.shadowQuality;
}
if(SOD.shadows===undefined)SOD.shadows=D.sh!==false;
SHON=SOD.shadows!==false;
let SODIUM=SOD.enabled!==false && SOD.chunkMeshing!==false;
function sodSave(){D.sodOpts=SOD;D.sodium=SODIUM;save()}
const occ=(x,y,z)=>{const b=gt(x,y,z);return b&&b!=9&&b!=22&&b!=34?1:0};
/* Tint + self-glow: lava/torch/glowstone/bijih tetap terlihat malam (tanpa harus RTX) */
function matTint(b,lum,faceY){
  const topBoost=faceY>0?1.06:faceY<0?0.9:1;
  let r=lum,g=lum,bl=lum;
  /* Blok menyala — vertex color tinggi = tetap kelihatan di gelap */
  if(b===23){ /* lava */
    return[1.8,0.85,0.25];
  }
  if(b===26){ /* glowstone */
    return[1.6,1.45,0.95];
  }
  if(b===38){ /* torch */
    return[1.7,1.15,0.45];
  }
  if(b===20){ /* gold ore glow */
    r=Math.max(lum,0.75)*1.35;g=Math.max(lum,0.7)*1.2;bl=Math.max(lum,0.45)*.8;
    return[r,g,bl];
  }
  if(b===21){ /* diamond ore glow */
    r=Math.max(lum,0.55);g=Math.max(lum,0.75)*1.2;bl=Math.max(lum,0.85)*1.35;
    return[r,g,bl];
  }
  if(b===19){ /* iron */
    const v=Math.max(lum,0.55)*1.1;
    return[v,v,v*1.05];
  }
  if(b===31){ /* copper */
    r=Math.max(lum,0.65)*1.25;g=Math.max(lum,0.5)*.95;bl=Math.max(lum,0.4)*.7;
    return[r,g,bl];
  }
  if(b===13){ /* coal — sedikit kontras */
    const v=Math.max(lum,0.4);
    return[v*.9,v*.9,v*.95];
  }
  if(!SOD.vibrantVisuals)return[lum*topBoost,lum*topBoost,lum*topBoost];
  if(b===22){r=lum*.42;g=lum*.68;bl=lum*1.25;}
  else if(b===25){r=lum*.55;g=lum*.5;bl=lum*.7;}
  else if(b===34){r=lum*.85;g=lum*1.05;bl=lum*1.2;}
  else if(b===9){r=lum*1.05;g=lum*1.1;bl=lum*1.15;}
  else if(b===4){r=lum*1.08;g=lum*1.04;bl=lum*.9;}
  return[
    Math.min(1.7,r*topBoost),
    Math.min(1.7,g*topBoost),
    Math.min(1.7,bl*topBoost)
  ];
}
function shade(x,y,z,f){const nx=f[0],ny=f[1],nz=f[2],bs=1;
const ao=SOD.aoMode||'fancy';
if(ao==='off'||!SHON)return[bs,bs,bs,bs];
/* Sodium fast AO: lebih murah */
if(ao==='fast'||(SODIUM&&!SOD.vibrantVisuals)){
  const ax=nx?0:ny?1:2,t1=ax==0?1:0,t2=ax==2?1:2,q=f[4],r=[];
  for(let k=0;k<4;k++){
    const v=[q[k*3],q[k*3+1],q[k*3+2]],d1=v[t1]*2-1,d2=v[t2]*2-1;
    const B=[x+nx,y+ny,z+nz];
    const s1=occ(B[0]+(t1===0?d1:0),B[1]+(t1===1?d1:0),B[2]+(t1===2?d1:0));
    const s2=occ(B[0]+(t2===0?d2:0),B[1]+(t2===1?d2:0),B[2]+(t2===2?d2:0));
    r.push(bs*AOL[s1&&s2?0:3-s1-s2]);
  }
  return r;
}
const ax=nx?0:ny?1:2,t1=ax==0?1:0,t2=ax==2?1:2,q=f[4],r=[];
for(let k=0;k<4;k++){const v=[q[k*3],q[k*3+1],q[k*3+2]],d1=v[t1]*2-1,d2=v[t2]*2-1,B=[x+nx,y+ny,z+nz],A1=B.slice(),A2=B.slice(),A3=B.slice();A1[t1]+=d1;A2[t2]+=d2;A3[t1]+=d1;A3[t2]+=d2;
const s1=occ(...A1),s2=occ(...A2),s3=occ(...A3);r.push(bs*AOL[s1&&s2?0:3-s1-s2-s3])}
return r}
function adapt(f){if(!pr)pr=ren.getPixelRatio();
const qm=SOD.qualityMode||'balanced';
const aggressive=SOD.adaptiveQuality!==false && (SODIUM||qm==='fast'||qm==='fastest');
const mxCap=SOD.maxPixelRatio||(qm==='fastest'?1:(qm==='fast'?1.25:(touch?1.5:2)));
const mx=Math.min(devicePixelRatio, mxCap);
const lowTh=aggressive?48:40, highTh=aggressive?62:58;
if(f<lowTh&&pr>.7){pr=Math.max(.7,pr-.25);ren.setPixelRatio(pr);okc=0}
else if(f>=highTh&&pr<mx){if(++okc>=(aggressive?4:6)){pr=Math.min(mx,pr+.2);ren.setPixelRatio(pr);okc=0}}
else{okc=0;if(f<(aggressive?34:30)&&SHON&&SOD.shadows!==false&&++lowc>=(aggressive?4:6)){SOD.shadows=false;SHON=false;D.sh=false;sodSave();applySH();if(wd)build(true);msg('Bayangan dimatikan otomatis (FPS rendah) — ubah di Sodium')}else if(f>=30)lowc=0}}
const ajl=()=>{$('#aj2').textContent=$('#aj').textContent='Lompat Otomatis: '+(AUTOJUMP?'ON':'OFF')};ajl();
$('#aj2').onclick=$('#aj').onclick=()=>{AUTOJUMP=!AUTOJUMP;D.aj=AUTOJUMP;save();ajl()};
const dll=()=>$('#dl').textContent='Lama sehari: '+(DL==1200?'20 menit (asli)':'4 menit (cepat)');dll();$('#dl').onclick=()=>{DL=DL==1200?240:1200;D.dl=DL;save();dll()};

/* ===== Sodium Options UI (sidebar + rows seperti Java) ===== */
let sodTab='general', sodDirty=false;
function applyWorldMaterial(){
  if(!atex)return;
  const vv=!!SOD.vibrantVisuals;
  const old=wm;
  if(vv){
    /* Vibrant Visuals MC: diffuse lembut + specular ringan (bukan metal RTX) */
    wm=new THREE.MeshPhongMaterial({
      map:atex,vertexColors:true,alphaTest:.5,
      shininess:14,specular:new THREE.Color(0x333333),
      transparent:false
    });
  }else{
    wm=new THREE.MeshLambertMaterial({map:atex,vertexColors:true,alphaTest:.5});
  }
  if(chunkMeshes){for(const k in chunkMeshes){if(chunkMeshes[k])chunkMeshes[k].material=wm}}
  if(mesh)mesh.material=wm;
  if(old&&old!==wm)try{old.dispose()}catch(e){}
}
function applySodium(){
  SODIUM=!!(SOD.enabled && SOD.chunkMeshing);
  /* Bayangan = bagian dari Vibrant Visuals (satu saklar) */
  SOD.shadows=!!SOD.vibrantVisuals;
  SHON=!!SOD.vibrantVisuals;
  D.sh=SHON;
  if(!ren)return;
  const res=SOD.shadowRes||512;
  const vv=!!SOD.vibrantVisuals;
  /* Vibrant Visuals: bayangan lembut PCF seperti MC Bedrock */
  if(vv||res>=1024){
    ren.shadowMap.type=(typeof THREE.PCFSoftShadowMap!=='undefined')?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;
  }else if(res>=512&&!touch){
    ren.shadowMap.type=THREE.PCFShadowMap;
  }else{
    ren.shadowMap.type=THREE.BasicShadowMap;
  }
  if(sunL&&sunL.shadow){
    const s=Math.max(256,Math.min(2048,vv?Math.max(res,1024):res|0));
    sunL.shadow.mapSize.set(s,s);
    sunL.shadow.bias=vv?-0.00025:-0.0004;
    sunL.shadow.normalBias=vv?0.03:0.04;
    if(sunL.shadow.map){try{sunL.shadow.map.dispose()}catch(e){}sunL.shadow.map=null}
  }
  /* Vibrant Visuals: tone natural, cahaya seimbang ala MC ori */
  if(vv){
    ren.toneMapping=THREE.ACESFilmicToneMapping;
    ren.toneMappingExposure=1.05;
    if('physicallyCorrectLights' in ren)ren.physicallyCorrectLights=false;
    if(sunL){sunL.color.setRGB(1,0.99,0.95)}
    if(amb){amb.color.setRGB(0.65,0.72,0.85)}
    if(!window._vvFill&&scene){
      window._vvFill=new THREE.HemisphereLight(0x9ec8ff,0x3a2a18,0.35);
      scene.add(window._vvFill);
    }
    if(window._vvFill)window._vvFill.visible=true;
    if(window._rtxPoint)window._rtxPoint.visible=false;
  }else{
    ren.toneMapping=THREE.NoToneMapping;
    ren.toneMappingExposure=1;
    if(window._vvFill)window._vvFill.visible=false;
    if(window._rtxPoint)window._rtxPoint.visible=false;
  }
  applyWorldMaterial();
  applySH();
  if(scene&&scene.fog){
    const fd=SOD.fogDistance||1;
    /* fog atmosferik Vibrant Visuals */
    scene.fog.near=vv?22*fd:28*fd*0.55;
    scene.fog.far=vv?Math.max(62,Math.max(W,Dp)*1.05)*fd:Math.max(70,Math.max(W,Dp)*1.05)*fd;
  }
  const cEl=$('#c');
  /* saturasi alami MC, tidak oversaturate */
  if(cEl)cEl.style.filter=vv?'contrast(1.06) saturate(1.1)':'';
}
function sodCycle(key,values){
  const cur=SOD[key],i=values.indexOf(cur);
  SOD[key]=values[(i<0?0:i+1)%values.length];
  sodDirty=true;renderSodPanel();
}
function sodToggle(key){SOD[key]=!SOD[key];sodDirty=true;renderSodPanel()}
function renderSodPanel(){
  const main=$('#sod-main');if(!main)return;
  const q=($('#sod-search')&&$('#sod-search').value||'').toLowerCase().trim();
  const rows=[];
  const add=(label,ctrlHtml,searchKeys)=>{
    if(q && !searchKeys.some(s=>s.toLowerCase().includes(q)) && !label.toLowerCase().includes(q))return;
    rows.push({label,ctrlHtml});
  };
  const valBtn=(text,cls,onClickId)=>`<span class="sod-val ${cls||''}" data-act="${onClickId}">${text}</span>`;
  const chk=(on,id)=>`<span class="sod-check ${on?'on':''}" data-act="${id}"></span>`;

  if(sodTab==='general'){
    add('Enable Sodium', chk(SOD.enabled,'en'),['enable','sodium']);
    add('Chunk Meshing (partial rebuild)', chk(SOD.chunkMeshing,'cm'),['chunk','meshing']);
    add('Animate Only Visible Entities', chk(SOD.animateOnlyVisible,'aov'),['animate','visible','entity']);
  }else if(sodTab==='quality'){
    const qm={fancy:'FANCY',balanced:'BALANCED',fast:'FAST',fastest:'FASTEST'}[SOD.qualityMode]||'BALANCED';
    const qmCls=SOD.qualityMode==='fancy'?'':(SOD.qualityMode==='fastest'?'off':(SOD.qualityMode==='fast'?'warn':'mid'));
    add('Graphics Quality', valBtn(qm,qmCls,'qm'),['graphics','quality']);
    const ao={fancy:'FANCY',fast:'FAST',off:'OFF'}[SOD.aoMode]||'FANCY';
    add('Smooth Lighting / AO', valBtn(ao,SOD.aoMode==='off'?'off':(SOD.aoMode==='fast'?'mid':''),'ao'),['ao','smooth','lighting']);
    add('Vibrant Visuals + Bayangan (MC)', chk(!!SOD.vibrantVisuals,'vv'),['vibrant','visuals','shadow','bayangan','bedrock','mc','ori']);
    const sr=SOD.shadowRes||1024;
    add('Kualitas Bayangan (VV)', valBtn(sr<=256?'Rendah':(sr<=512?'Sedang':(sr<=1024?'Tinggi':'Ultra')), !SOD.vibrantVisuals?'off':(sr<=512?'mid':''),'sres'),['shadow','resolution','resolusi','bayangan','kualitas']);
    add('Fog Distance', valBtn(((SOD.fogDistance||1)*100|0)+'%', '','fog'),['fog']);
  }else if(sodTab==='performance'){
    add('Adaptive Resolution', chk(SOD.adaptiveQuality,'aq'),['adaptive','resolution']);
    const fl=SOD.fpsLimit||0;
    add('Batas FPS (hemat baterai)', valBtn(fl?fl+' FPS':'UNLIMITED', fl&&fl<=30?'warn':(fl? 'mid':''),'fps'),['fps','frame','baterai','battery','limit']);
    const ed={0.5:'50%',1:'100%',1.5:'150%'}[SOD.entityDistance]||'100%';
    add('Entity Distance', valBtn(ed,'','ed'),['entity','distance']);
  }else if(sodTab==='advanced'){
    add('Force Chunk Rebuild on Apply', valBtn('RUN','mid','rebuild'),['rebuild']);
    add('Reset to Defaults', valBtn('RESET','warn','reset'),['reset','default']);
  }else if(sodTab==='dynlights'){
    const dq={realtime:'REALTIME',simple:'SIMPLE',off:'OFF'}[SOD.dynQuality]||'REALTIME';
    add('Quality Mode', valBtn(dq,SOD.dynQuality==='off'?'off':(SOD.dynQuality==='simple'?'mid':''),'dq'),['quality','mode','dynamic']);
    add('Handheld Lighting', chk(SOD.handheldLight,'hl'),['handheld','light']);
    add('Dynamic Entity Lighting', chk(SOD.entityLight,'el'),['entity','light']);
    add('Dynamic Block Entity Lighting', chk(SOD.blockEntityLight,'bel'),['block','entity','light']);
    add('Extinguish When Underwater', chk(SOD.extinguishUnderwater,'eu'),['extinguish','underwater']);
  }else if(sodTab==='extra'){
    add('Reduce Particles', chk(SOD.reduceParticles,'rp'),['particle']);
    add('VSync Hint (browser)', chk(SOD.vsyncHint,'vs'),['vsync']);
  }

  main.innerHTML=rows.map(r=>`<div class="sod-row"><label>${r.label}</label>${r.ctrlHtml}</div>`).join('')||
    '<div class="sod-row"><label style="color:#888">No options match search.</label></div>';

  main.querySelectorAll('[data-act]').forEach(el=>{
    el.onclick=()=>{
      const a=el.dataset.act;
      if(a==='en')sodToggle('enabled');
      else if(a==='cm')sodToggle('chunkMeshing');
      else if(a==='aq')sodToggle('adaptiveQuality');
      else if(a==='aov')sodToggle('animateOnlyVisible');
      else if(a==='rp')sodToggle('reduceParticles');
      else if(a==='vs')sodToggle('vsyncHint');
      else if(a==='hl')sodToggle('handheldLight');
      else if(a==='el')sodToggle('entityLight');
      else if(a==='bel')sodToggle('blockEntityLight');
      else if(a==='eu')sodToggle('extinguishUnderwater');
      else if(a==='vv'){
        sodToggle('vibrantVisuals');
        /* Bayangan menyatu dengan Vibrant Visuals */
        SOD.shadows=!!SOD.vibrantVisuals;
        SHON=SOD.shadows;
        D.sh=SHON;
        sodDirty=true;
      }
      else if(a==='qm')sodCycle('qualityMode',['fancy','balanced','fast','fastest']);
      else if(a==='ao')sodCycle('aoMode',['fancy','fast','off']);
      else if(a==='sres')sodCycle('shadowRes',[256,512,1024,2048]);
      else if(a==='fps')sodCycle('fpsLimit',[0,15,30,60,120]);
      else if(a==='fog')sodCycle('fogDistance',[0.75,1,1.25]);
      else if(a==='ed')sodCycle('entityDistance',[0.5,1,1.5]);
      else if(a==='dq')sodCycle('dynQuality',['realtime','simple','off']);
      else if(a==='rebuild'){sodApply(true);msg('Chunk di-rebuild')}
      else if(a==='reset'){SOD={...SOD_DEF};sodDirty=true;renderSodPanel()}
    };
  });
}
function openSodUI(){
  $('#sod-ui').hidden=false;
  sodTab='general';
  $$('#sod-side .sod-cat[data-sod]').forEach(b=>b.classList.toggle('on',b.dataset.sod===sodTab));
  if($('#sod-search'))$('#sod-search').value='';
  renderSodPanel();
}
function closeSodUI(){/* Sodium stays embedded in Pengaturan > Video */ $('#sod-ui').hidden=false}
function sodApply(forceRebuild){
  sodSave();
  applySodium();
  _fpsLast=0; /* reset pembatas FPS agar langsung terasa */
  if(forceRebuild||sodDirty){
    if(wd)build(true);
    sodDirty=false;
  }
  const cap=SOD.fpsLimit|0;
  msg('Sodium diterapkan'+(cap?' — batas '+cap+' FPS':' — FPS unlimited'));
}
$$('#sod-side .sod-cat[data-sod]').forEach(b=>{
  b.onclick=()=>{
    sodTab=b.dataset.sod;
    $$('#sod-side .sod-cat[data-sod]').forEach(x=>x.classList.toggle('on',x===b));
    renderSodPanel();
  };
});
if($('#sod-search'))$('#sod-search').oninput=()=>renderSodPanel();
if($('#sod-open'))$('#sod-open').onclick=openSodUI;
if($('#sod-open2'))$('#sod-open2').onclick=()=>{openSodUI()};
if($('#sod-apply'))$('#sod-apply').onclick=()=>sodApply(true);
if($('#sod-done'))$('#sod-done').onclick=()=>sodApply(false);
/* Shader Packs dihapus (Iris sudah tidak dipakai) */
$('#sod-ui').onclick=e=>{if(e.target===$('#sod-ui'))closeSodUI()};
applySodium();
if($('#sod-ui')){ $('#sod-ui').hidden=false; renderSodPanel(); }
$('#rst').onclick=()=>{const r=$('#rst');if(r.textContent!='Yakin?'){r.textContent='Yakin?';return}cw=null;try{localStorage.removeItem('bc')}catch(e){}location.reload()};
/* Bayangan & FPS diatur lewat Sodium Options */
/* Bentuk khusus untuk tangga dan pintu. UV memakai atlas blok yang sama. */
function emitSpecialBlock(P,U,C,NN,x,y,z,b){
  const boxes=[];
  if(b===55){boxes.push([0,0,0,1,.5,1,42],[0,.5,.5,1,.5,.5,42]);}
  else if(b===57){boxes.push([0,0,0,1,.5,1,44],[0,.5,.5,1,.5,.5,44]);}
  else if(b===56){boxes.push([.0,0,.43,1,1,.14,43]);}
  if(!boxes.length)return false;
  const faces=[
    [[1,0,0],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]],
    [[-1,0,0],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]]],
    [[0,1,0],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]]],
    [[0,-1,0],[[0,0,1],[0,0,0],[1,0,0],[1,0,1]]],
    [[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],
    [[0,0,-1],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]]
  ];
  for(const [ox,oy,oz,w,h,d,t] of boxes){
    for(const [normal,verts] of faces){
      const u0=t/ATLAS_N,u1=(t+1)/ATLAS_N,uv=[[u0,0],[u1,0],[u1,1],[u0,1]];
      const shadeVal=normal[1]>0?1:normal[1]<0?.55:.82;
      [0,1,2,0,2,3].forEach(k=>{const v=verts[k];P.push(x+ox+v[0]*w,y+oy+v[1]*h,z+oz+v[2]*d);U.push(...uv[k]);C.push(shadeVal,shadeVal,shadeVal);NN.push(...normal)});
    }
  }
  return true;
}
/* Bangun geometry 1 chunk (Sodium-style partial meshing) */
function buildChunkGeo(cx,cy,cz){
  const P=[],U=[],C=[],NN=[];
  const x0=cx*CS,y0=cy*CS,z0=cz*CS;
  const x1=Math.min(x0+CS,W),y1=Math.min(y0+CS,H),z1=Math.min(z0+CS,Dp);
  for(let y=y0;y<y1;y++)for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){
    const b=wd[(y*Dp+z)*W+x];if(!b)continue;
    if(emitSpecialBlock(P,U,C,NN,x,y,z,b))continue;
    FC.forEach((f,i)=>{
      const n=gt(x+f[0],y+f[1],z+f[2]);
      if(n&&(!isTransparent(n)||n==b))return;
      const t=BT[b][i==2?0:i==3?2:1],u0=t/ATLAS_N,u1=(t+1)/ATLAS_N,q=f[4],uv=[[u0,0],[u1,0],[u1,1],[u0,1]],cs=shade(x,y,z,f);
      [0,1,2,0,2,3].forEach(k=>{
        const rgb=matTint(b,cs[k],f[1]);
        P.push(x+q[k*3],y+q[k*3+1],z+q[k*3+2]);U.push(uv[k][0],uv[k][1]);C.push(rgb[0],rgb[1],rgb[2]);NN.push(f[0],f[1],f[2]);
      });
    });
  }
  if(!P.length)return null;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
  g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3));
  return g;
}
function chunkKey(cx,cy,cz){return cx+'|'+cy+'|'+cz}
function clearAllMeshes(){
  if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh=null}
  if(chunkMeshes){
    for(const k in chunkMeshes){
      const m=chunkMeshes[k];
      if(m){scene.remove(m);m.geometry.dispose()}
    }
    chunkMeshes=null;
  }
  dirtyChunks=null;
}
function rebuildChunk(cx,cy,cz){
  if(!scene||!wm)return;
  if(!chunkMeshes)chunkMeshes={};
  const key=chunkKey(cx,cy,cz);
  const old=chunkMeshes[key];
  if(old){scene.remove(old);old.geometry.dispose();delete chunkMeshes[key]}
  const g=buildChunkGeo(cx,cy,cz);
  if(g){
    const m=new THREE.Mesh(g,wm);
    m.castShadow=m.receiveShadow=true;
    scene.add(m);
    chunkMeshes[key]=m;
  }
}
/* Sodium ON: hanya rebuild chunk kotor. Sodium OFF: full mesh klasik (1 draw call). */
function build(forceFull){
  if(!wd||!scene||!wm)return;
  if(SODIUM){
    /* Mode Sodium: chunk meshing ala Java */
    if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh=null}
    if(!chunkMeshes||forceFull){
      clearAllMeshes();
      chunkMeshes={};
      for(let cy=0;cy<NCY;cy++)for(let cz=0;cz<NCZ;cz++)for(let cx=0;cx<NCX;cx++)rebuildChunk(cx,cy,cz);
      dirtyChunks=null;
    }else if(dirtyChunks&&dirtyChunks.size){
      for(const key of dirtyChunks){
        const p=key.split('|').map(Number);
        rebuildChunk(p[0],p[1],p[2]);
      }
      dirtyChunks=null;
    }
  }else{
    /* Mode klasik: 1 mesh penuh */
    if(chunkMeshes){clearAllMeshes()}
    const P=[],U=[],C=[],NN=[];
    for(let y=0;y<H;y++)for(let z=0;z<Dp;z++)for(let x=0;x<W;x++){
      const b=wd[(y*Dp+z)*W+x];if(!b)continue;
      if(emitSpecialBlock(P,U,C,NN,x,y,z,b))continue;
      FC.forEach((f,i)=>{
        const n=gt(x+f[0],y+f[1],z+f[2]);
        if(n&&(!isTransparent(n)||n==b))return;
        const t=BT[b][i==2?0:i==3?2:1],u0=t/ATLAS_N,u1=(t+1)/ATLAS_N,q=f[4],uv=[[u0,0],[u1,0],[u1,1],[u0,1]],cs=shade(x,y,z,f);
        [0,1,2,0,2,3].forEach(k=>{
          const rgb=matTint(b,cs[k],f[1]);
          P.push(x+q[k*3],y+q[k*3+1],z+q[k*3+2]);U.push(uv[k][0],uv[k][1]);C.push(rgb[0],rgb[1],rgb[2]);NN.push(f[0],f[1],f[2]);
        });
      });
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
    g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
    g.setAttribute('normal',new THREE.Float32BufferAttribute(NN,3));
    if(mesh){scene.remove(mesh);mesh.geometry.dispose()}
    mesh=new THREE.Mesh(g,wm);mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);
  }
  sched();
}

/* ===== Dunia Tersimpan & Sistem Survival (Nyawa, Lapar, Inventory Jumlah, Furnace) ===== */
if(!Array.isArray(D.worlds))D.worlds=[];
D.worlds=D.worlds.filter(w=>w&&typeof w==='object').map(w=>({
  ...w,
  name:String(w.name||'Dunia').slice(0,32),
  seed:Number.isFinite(+w.seed)?(+w.seed|0):1,
  flat:!!w.flat,sv:!!w.sv,
  t:Number.isFinite(+w.t)?+w.t:Date.now(),
  d:typeof w.d==='string'?w.d:null
}));
D.ws=Number.isInteger(D.ws)?Math.max(0,Math.min(D.ws,Math.max(0,D.worlds.length-1))):0;
let cw=null,sv,isSv=false;
const HB=[1,2,3,4,5,6,7,8,9];
const HBC=[0,0,0,0,0,0,0,0,0];
const AR=[0,0,0,0]; /* helm, chest, legs, boots */
let hp=20,food=20,starveT=0,healT=0,invCD=0;
function armorDefense(){
  let d=0;for(const id of AR){if(ARMOR[id])d+=ARMOR[id].def}return d;
}
function equipArmor(id){
  if(!isArmor(id))return false;
  const slot=ARMOR[id].slot;
  const prev=AR[slot];
  AR[slot]=id;
  if(prev)addItem(prev,1);
  updateArmorVisuals();
  return true;
}
function unequipArmor(slot){
  const id=AR[slot];if(!id)return;
  AR[slot]=0;
  addItem(id,1);
  updateArmorVisuals();
  armorUI();
}
function updateArmorVisuals(){
  const M=window._armorMeshes;if(!M)return;
  if(typeof loadBoot3dTexture==='function')loadBoot3dTexture();
  const applyFlat=(grp,id)=>{
    if(!grp)return;
    const on=!!(id&&ARMOR[id]);
    grp.visible=on;
    if(!on)return;
    grp.traverse(o=>{
      if(!o.isMesh||!o.material)return;
      o.material.map=null;
      o.material.color.setHex(ARMOR[id].col);
      o.material.transparent=true;
      o.material.alphaTest=0.1;
      o.material.needsUpdate=true;
    });
  };
  applyFlat(M.helm,AR[0]);
  applyFlat(M.chest,AR[1]);
  applyFlat(M.armR,AR[1]);applyFlat(M.armL,AR[1]);
  applyFlat(M.legR,AR[2]);applyFlat(M.legL,AR[2]);
  /* Sepatu diamond (id 54) = model 3D; selain itu flat */
  const bootId=AR[3];
  const use3d=bootId===54;
  if(M.bootR)M.bootR.visible=!!(bootId&&ARMOR[bootId])&&!use3d;
  if(M.bootL)M.bootL.visible=!!(bootId&&ARMOR[bootId])&&!use3d;
  if(M.boot3dR)M.boot3dR.visible=use3d;
  if(M.boot3dL)M.boot3dL.visible=use3d;
  if(use3d){
    [M.boot3dR,M.boot3dL].forEach(g=>{
      if(!g)return;
      g.traverse(o=>{
        if(!o.isMesh||!o.material)return;
        if(BOOT3D_TEX.tex){
          o.material.map=BOOT3D_TEX.tex;
          o.material.color.setHex(0x55e8e0);
        }else{
          o.material.map=null;
          o.material.color.setHex(ARMOR[54].col);
        }
        o.material.transparent=true;o.material.alphaTest=0.05;
        o.material.needsUpdate=true;
      });
    });
  }else if(bootId&&ARMOR[bootId]&&!use3d){
    applyFlat(M.bootR,bootId);applyFlat(M.bootL,bootId);
  }
}
let furState={raw:0,cooked:0,prog:0};

const rle=w=>{const o=[];let v=w[0],c=0;for(const x of w){if(x==v)c++;else{o.push(v,c);v=x;c=1}}o.push(v,c);return o.join(',')};
const unrle=s=>{const w=new Uint8Array(W*H*Dp),p=s.split(',');let i=0;for(let k=0;k<p.length;k+=2){const n=+p[k+1];w.fill(+p[k],i,i+n);i+=n}return w};
const sched=()=>{clearTimeout(sv);sv=setTimeout(saveW,2000)};
function saveW(){
  if(!cw||!wd)return;
  cw.d=rle(wd);
  cw.W=W;cw.Dp=Dp;cw.H=H;
  cw.p=[px,py,pz,yaw,pitch];
  cw.h=HB.slice();
  cw.hc=HBC.slice();
  cw.ar=AR.slice();
  cw.hp=hp;
  cw.food=food;
  cw.fur=furState;
  cw.tm=tm;
  cw.t=Date.now();
  save();
}
addEventListener('pagehide',saveW);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveW()});

function wui(){const L=$('#wl'),S=$('#ws');L.innerHTML='';if(S)S.innerHTML='';if(D.ws>=D.worlds.length)D.ws=0;
D.worlds.forEach((w,i)=>{
if(S){const o=document.createElement('option');o.value=i;o.textContent=w.name+(w.sv?' [Survival]':'');S.append(o)}
const r=document.createElement('div');r.className='row'+(i==D.ws?' on':'');
r.innerHTML='<div><b></b><small></small></div><button class="b">Mainkan</button><button class="b">Export</button><button class="b">Hapus</button>';
r.querySelector('b').textContent=w.name;
const modeLbl=w.sv?'Survival (Monster & Ternak)':(w.flat?'Kreatif Datar':'Kreatif Berbukit');
r.querySelector('small').textContent=modeLbl+' | seed '+w.seed+' | '+new Date(w.t).toLocaleString('id-ID');
const[b1,bExp,b2]=r.querySelectorAll('button');
b1.onclick=()=>{D.ws=i;save();closeModal();$('#pb').click()};
bExp.onclick=()=>exportWorld(i);
b2.onclick=()=>{if(b2.textContent=='Hapus'){b2.textContent='Yakin?';return}D.worlds.splice(i,1);D.ws=0;save();wui()};L.append(r)});
if(S)S.value=D.ws;$('#qw-wrap')&&($('#qw-wrap').hidden=!D.worlds.length)}
function exportWorld(idx){
  if(cw&&D.ws===idx)saveW();
  const w=D.worlds[idx];if(!w)return;
  const data=JSON.stringify({v:2,type:'blockcraft-world',world:w},null,0);
  const blob=new Blob([data],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=(w.name||'dunia').replace(/[^\w\-]+/g,'_')+'.json';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  const m=$('#w-io-msg');if(m)m.textContent='Export: '+a.download;
}
if($('#w-export'))$('#w-export').onclick=()=>{
  if(!D.worlds.length){const m=$('#w-io-msg');if(m)m.textContent='Tidak ada dunia.';return}
  exportWorld(D.ws|0);
};
if($('#w-import'))$('#w-import').onchange=async e=>{
  const f=e.target.files&&e.target.files[0];const m=$('#w-io-msg');
  if(!f)return;
  try{
    const txt=await f.text();
    const j=JSON.parse(txt);
    const w=j.world||j;
    if(!w||typeof w!=='object')throw new Error('format tidak dikenal');
    const nw={
      name:(w.name||f.name.replace(/\.json$/i,''))+'',
      seed:w.seed|0||1,
      flat:!!w.flat,
      sv:!!w.sv,
      t:Date.now(),
      d:w.d||null,
      W:w.W,Dp:w.Dp,H:w.H,
      p:w.p,h:w.h,hc:w.hc,hp:w.hp,food:w.food,fur:w.fur,tm:w.tm
    };
    D.worlds.push(nw);D.ws=D.worlds.length-1;save();wui();
    if(m)m.textContent='Import berhasil: '+nw.name;
  }catch(err){if(m)m.textContent='Import gagal: '+(err.message||err)}
  e.target.value='';
};
$('#ws').onchange=()=>{D.ws=+$('#ws').value;save();wui()};
$('#wc').onclick=()=>{
  const seed=+$('#sd').value||Math.floor(Math.random()*9999)+1;
  const mode=$('#wt').value;
  D.worlds.push({
    name:$('#wn').value.trim()||(mode=='s'?'Survival ':'Dunia ')+(D.worlds.length+1),
    seed,
    flat:mode=='f',
    sv:mode=='s',
    t:Date.now(),
    d:null
  });
  D.ws=D.worlds.length-1;$('#wn').value='';$('#sd').value='';save();wui();
};
/* Tombol Survival cepat sudah dihapus dari menu utama. Handler tetap opsional
   agar versi/tema yang menambahkan tombol ini lagi tidak merusak startup. */
const survivalQuickButton=$('#dgb');
if(survivalQuickButton){
  survivalQuickButton.onclick=()=>{
    let i=D.worlds.findIndex(w=>w.sv);
    if(i<0){
      D.worlds.push({name:'Dunia Survival',seed:Math.floor(Math.random()*9999)+1,flat:false,sv:true,t:Date.now(),d:null});
      i=D.worlds.length-1;
    }
    D.ws=i;save();wui();$('#pb').click();
  };
}
$('#mdl').onchange=()=>{cur().slim=$('#mdl').value=='1';save();ui()};

const iconTile=b=>{
  if(b===16)return 18;
  if(b===17)return 19;
  if(BT[b]&&Array.isArray(BT[b]))return BT[b][1]; /* side face */
  return 0;
};
const icon=b=>{
  const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  if(isArmor(b)){
    const col=ARMOR[b].col;
    const r=(col>>16)&255,g=(col>>8)&255,bl=col&255;
    const slot=ARMOR[b].slot;
    x.fillStyle=`rgb(${r},${g},${bl})`;
    if(slot===0){ /* helm */
      x.fillRect(3,2,10,8);x.fillRect(3,8,3,3);x.fillRect(10,8,3,3);
      x.fillStyle=`rgb(${r*.7|0},${g*.7|0},${bl*.7|0})`;x.fillRect(5,5,6,3);
    }else if(slot===1){ /* chest */
      x.fillRect(2,2,12,12);x.fillStyle=`rgb(${r*.75|0},${g*.75|0},${bl*.75|0})`;x.fillRect(5,5,6,7);
    }else if(slot===2){ /* legs */
      x.fillRect(3,2,4,12);x.fillRect(9,2,4,12);
    }else{ /* boots */
      x.fillRect(2,9,5,5);x.fillRect(9,9,5,5);
    }
    return c;
  }
  x.drawImage(A,iconTile(b)*16,0,16,16,0,0,16,16);return c;
};
function armorUI(){
  const slots=document.querySelectorAll('.ar-slot');
  slots.forEach(el=>{
    const s=+el.dataset.ar;
    el.innerHTML='';
    el.style.outline=AR[s]?'2px solid #8fd66a':'';
    if(AR[s]){
      el.append(icon(AR[s]));
      el.title=(BN[AR[s]-1]||ARMOR_SLOT_NAMES[s])+' (ketuk lepas)';
    }else{
      el.title=ARMOR_SLOT_NAMES[s]+' (kosong)';
      el.style.background='#1a1a1a';
    }
    el.onclick=()=>{if(AR[s]){unequipArmor(s);msg('Melepas '+ARMOR_SLOT_NAMES[s])}};
  });
}

/* Tambah item ke Hotbar di mode Survival */
function addItem(id,qty=1){
  if(!isSv)return true;
  for(let i=0;i<9;i++){
    if(HB[i]==id && HBC[i]>0){HBC[i]+=qty;hotbar();return true}
  }
  for(let i=0;i<9;i++){
    if(!HB[i] || HBC[i]<=0){HB[i]=id;HBC[i]=qty;hotbar();return true}
  }
  msg('Hotbar penuh!');
  return false;
}
function consumeItem(slot,qty=1){
  if(!isSv)return;
  HBC[slot]-=qty;
  if(HBC[slot]<=0){HBC[slot]=0;HB[slot]=0}
  hotbar();
}

function updateSvHUD(){
  $('#hud-sv').hidden=!isSv;
  $('#bf').hidden=isSv;
  if(!isSv)return;
  const hFull=Math.ceil(hp/2),hEmpty=10-hFull;
  $('#hp-bar').innerHTML='&#10084;'.repeat(Math.max(0,hFull))+'<span style="opacity:.3">&#10084;</span>'.repeat(Math.max(0,hEmpty));
  const fFull=Math.ceil(food/2),fEmpty=10-fFull;
  $('#fd-bar').innerHTML='&#127831;'.repeat(Math.max(0,fFull))+'<span style="opacity:.3">&#127831;</span>'.repeat(Math.max(0,fEmpty));
}

function hurtPlayer(amt){
  if(!isSv||invCD>0||paused)return;
  const def=armorDefense();
  const reduced=Math.max(0.5,amt*(1-Math.min(0.8,def*0.04)));
  hp=Math.max(0,hp-reduced);
  invCD=0.8;
  updateSvHUD();
  const fl=$('#dmg-flash');
  fl.style.opacity=1;
  setTimeout(()=>fl.style.opacity=0,220);
  if(hp<=0){
    msg('Kamu mati! Respawn di titik awal...');
    hp=20;food=20;
    const sx=Math.floor(W/2),sz=Math.floor(Dp/2);
    px=sx+.5;pz=sz+.5;let y=H-1;while(y>0&&!gt(sx,y-1,sz))y--;py=y;vx=vy=vz=0;
    updateSvHUD();
  }
}

function craftItems(requirements,outId,outQty,label){
  const chosen=[];
  for(const req of requirements){
    let remain=req.qty;
    for(let i=0;i<9&&remain>0;i++)if(req.ids.includes(HB[i])&&HBC[i]>0){
      const take=Math.min(remain,HBC[i]);chosen.push([i,take]);remain-=take;
    }
    if(remain>0){msg('Bahan kurang untuk membuat '+label+'!');return}
  }
  for(const [slot,qty] of chosen)consumeItem(slot,qty);
  addItem(outId,outQty);msg('Berhasil membuat '+label+'!');
}
function igrid(){
  const g=$('#ig');g.innerHTML='';
  if(isSv){
    $('#inv-title').textContent='Kantong & Crafting';
    $('#inv-sub').textContent='Armor di slot atas. Resep di bawah memakai bahan hotbar.';
    armorUI();
    const recipes=[
      {
        label:'&#129717; Buat <b>4 Papan Kayu</b> (1 Kayu)',
        craft:()=>{
          const s=HB.findIndex((id,i)=>id==5&&HBC[i]>=1);
          if(s<0){msg('Butuh 1 Kayu di hotbar!');return}
          consumeItem(s,1);addItem(7,4);msg('Berhasil membuat 4 Papan Kayu!');
        }
      },
      {
        label:'&#128719; Buat <b>Kasur / Bed</b> (2 Wol Merah + 2 Papan/Kayu)',
        craft:()=>{
          const wS=HB.findIndex((id,i)=>id==12&&HBC[i]>=2);
          const pS=HB.findIndex((id,i)=>(id==7||id==5)&&HBC[i]>=2);
          if(wS<0||pS<0){msg('Butuh 2 Wol Merah (dari Domba) & 2 Papan/Kayu!');return}
          consumeItem(wS,2);consumeItem(pS,2);addItem(14,1);msg('Berhasil membuat Kasur! Pasang & klik kanan saat malam untuk tidur.');
        }
      },
      {
        label:'&#128293; Buat <b>Furnace</b> (4 Batu / Batu Bulat)',
        craft:()=>{
          const stS=HB.findIndex((id,i)=>(id==3||id==8)&&HBC[i]>=4);
          if(stS<0){msg('Butuh minimal 4 Batu atau Batu Bulat di hotbar!');return}
          consumeItem(stS,4);addItem(15,1);msg('Berhasil membuat Furnace!');
        }
      },
      {label:'🪜 Buat <b>4 Tangga Kayu</b> (6 Papan)',craft:()=>craftItems([{ids:[7],qty:6}],55,4,'4 Tangga Kayu')},
      {label:'🚪 Buat <b>Pintu Kayu</b> (6 Papan)',craft:()=>craftItems([{ids:[7],qty:6}],56,1,'Pintu Kayu')},
      {label:'🪨 Buat <b>4 Tangga Batu</b> (6 Batu)',craft:()=>craftItems([{ids:[3,8],qty:6}],57,4,'4 Tangga Batu')},
      {label:'🏜️ Buat <b>4 Batu Pasir</b> (4 Pasir)',craft:()=>craftItems([{ids:[4],qty:4}],58,4,'4 Batu Pasir')},
      {label:'⬜ Buat <b>4 Kuarsa</b> (4 Batu + 2 Kaca)',craft:()=>craftItems([{ids:[3],qty:4},{ids:[9],qty:2}],59,4,'4 Kuarsa')},
      {label:'📚 Buat <b>Rak Buku</b> (3 Papan + 2 Wol)',craft:()=>craftItems([{ids:[7],qty:3},{ids:[12],qty:2}],60,1,'Rak Buku')},
      {label:'🌿 Buat <b>4 Batu Bulat Berlumut</b> (4 Batu Bulat + 1 Lumut)',craft:()=>craftItems([{ids:[8],qty:4},{ids:[37],qty:1}],61,4,'4 Batu Bulat Berlumut')},
      {label:'⬛ Buat <b>4 Deepslate Poles</b> (4 Deepslate)',craft:()=>craftItems([{ids:[30],qty:4}],62,4,'4 Deepslate Poles')}
    ];
    for(const r of recipes){
      const btn=document.createElement('button');
      btn.className='b';
      btn.style.gridColumn='1 / -1';
      btn.style.padding='10px';
      btn.style.textAlign='left';
      btn.innerHTML=r.label;
      btn.onclick=r.craft;
      g.append(btn);
    }
    return;
  }
  $('#inv-title').textContent='Inventaris Kreatif';
  $('#inv-sub').textContent='Blok & armor — ketuk armor untuk dipakai, blok ke hotbar.';
  armorUI();
  for(const b of CREATIVE_IDS){
    if(!BN[b-1])continue;
    const d=document.createElement('div');d.className='sl';d.title=BN[b-1];
    d.append(icon(b));
    d.onclick=()=>{
      if(isArmor(b)){
        equipArmor(b);armorUI();msg('Memakai '+BN[b-1]);return;
      }
      HB[sel]=b;HBC[sel]=isBlockItem(b)||b===16||b===17?64:1;hotbar();msg(BN[b-1]);
    };
    g.append(d);
  }
}

function inv(v){$('#inv').hidden=!v;if(v){igrid();armorUI();paused=true;keys={};if(document.pointerLockElement)document.exitPointerLock()}else{paused=false;lock()}}
$('#ic').onclick=()=>inv(false);$('#ib').onclick=()=>{if(!paused)inv(true)};

/* ===== UI & Logika Furnace (Tungku Memasak) ===== */
function furUI(){
  const fi=$('#fur-in'),fo=$('#fur-out');
  fi.innerHTML='';fo.innerHTML='';
  if(furState.raw>0){
    fi.append(icon(16));
    const b=document.createElement('b');b.textContent=furState.raw;fi.append(b);
  }
  if(furState.cooked>0){
    fo.append(icon(17));
    const b=document.createElement('b');b.textContent=furState.cooked;fo.append(b);
  }
  $('#fur-bar').style.width=Math.round(furState.prog*100)+'%';
  $('#fur-st').textContent=furState.raw>0?'Memasak... ('+Math.round(furState.prog*100)+'%)':(furState.cooked>0?'Matang!':'Kosong');
}
function openFurnace(){
  $('#fur').hidden=false;
  paused=true;keys={};
  if(document.pointerLockElement)document.exitPointerLock();
  furUI();
}
function closeFurnace(){
  $('#fur').hidden=true;
  paused=false;lock();
}
$('#fur-close').onclick=closeFurnace;
$('#fur-put').onclick=()=>{
  if(!isSv){furState.raw++;furUI();return}
  let rawSlot=-1;
  for(let i=0;i<9;i++){if(HB[i]==16 && HBC[i]>0){rawSlot=i;break}}
  if(rawSlot<0){msg('Tidak ada Daging Mentah di hotbar! Berburu domba/sapi/ayam dulu.');return}
  consumeItem(rawSlot,1);
  furState.raw++;
  furUI();
};
$('#fur-take').onclick=()=>{
  if(furState.cooked<=0)return;
  if(!isSv){HB[sel]=17;HBC[sel]=1;hotbar();furState.cooked=0;furUI();return}
  if(addItem(17,furState.cooked)){
    furState.cooked=0;
    furUI();
    msg('Mengambil Daging Matang!');
  }
};

wui();

/* ===== Entitas: Domba, Sapi, Ayam & Monster Malam (Zombie) ===== */
let mobs=[];
const MOB_CFG={
  sheep:{name:'Domba',body:0xf2f2f2,head:0xd8b49c,leg:0xd8b49c,w:.75,h:.85,d:1.1,hp:6,hostile:false,spd:1.4},
  cow:{name:'Sapi',body:0x5c3a21,head:0x4a2e19,leg:0x3b2312,w:.8,h:.95,d:1.2,hp:8,hostile:false,spd:1.3},
  chicken:{name:'Ayam',body:0xffffff,head:0xffffff,leg:0xf2a900,w:.42,h:.48,d:.52,hp:4,hostile:false,spd:1.8},
  zombie:{name:'Zombie',body:0x2b7a78,head:0x4e8c42,leg:0x3b3b9a,w:.6,h:1.75,d:.6,hp:14,hostile:true,spd:2.4}
};

function clearMobs(){
  for(const m of mobs)scene.remove(m.g);
  mobs=[];
}

function spawnMob(type,x,y,z){
  const c=MOB_CFG[type];
  const g=new THREE.Group();
  const bm=new THREE.MeshLambertMaterial({color:c.body});
  const hm=new THREE.MeshLambertMaterial({color:c.head});
  const lm=new THREE.MeshLambertMaterial({color:c.leg});

  if(type=='zombie'){
    const legs=new THREE.Mesh(new THREE.BoxGeometry(.45,.7,.25),lm);legs.position.y=.35;
    const torso=new THREE.Mesh(new THREE.BoxGeometry(.5,.7,.28),bm);torso.position.y=1.05;
    const head=new THREE.Mesh(new THREE.BoxGeometry(.45,.45,.45),hm);head.position.y=1.62;
    const armL=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.6),hm);armL.position.set(-.35,1.25,.25);
    const armR=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.6),hm);armR.position.set(.35,1.25,.25);
    g.add(legs,torso,head,armL,armR);
  }else{
    const legH=c.h*.42;
    const body=new THREE.Mesh(new THREE.BoxGeometry(c.w,c.h*.58,c.d),bm);
    body.position.y=legH+c.h*.29;
    const hs=c.w*.65;
    const head=new THREE.Mesh(new THREE.BoxGeometry(hs,hs,hs),hm);
    head.position.set(0,legH+c.h*.48,c.d*.52);
    g.add(body,head);
    for(const sx of[-c.w*.3,c.w*.3])for(const sz of[-c.d*.32,c.d*.32]){
      const lg=new THREE.Mesh(new THREE.BoxGeometry(c.w*.22,legH,c.w*.22),lm);
      lg.position.set(sx,legH*.5,sz);
      g.add(lg);
    }
    if(type=='chicken'){
      const beak=new THREE.Mesh(new THREE.BoxGeometry(.14,.1,.16),lm);
      beak.position.set(0,legH+c.h*.45,c.d*.52+hs*.6);
      g.add(beak);
    }
  }
  g.position.set(x,y,z);
  scene.add(g);
  mobs.push({type,g,x,y,z,vy:0,yaw:Math.random()*6.28,hp:c.hp,hurtT:0,aiT:0});
}

function topY(x,z){
  let y=H-1;
  while(y>0&&!gt(x,y,z))y--;
  return y+1;
}

function initSurvivalMobs(){
  clearMobs();
  if(!isSv)return;
  const animals=['sheep','cow','chicken'];
  for(let i=0;i<14;i++){
    const x=4+Math.floor(Math.random()*(W-8));
    const z=4+Math.floor(Math.random()*(Dp-8));
    const y=topY(x,z);
    if(y>1 && y<H-2)spawnMob(animals[i%3],x+.5,y,z+.5);
  }
}

let nightSpawnT=0;
function updateMobs(dt){
  if(!isSv)return;
  const isNight=Math.sin(tm*6.2832)<-0.1;

  /* Munculkan Zombie saat malam hari */
  if(isNight){
    nightSpawnT+=dt;
    const zCount=mobs.filter(m=>m.type=='zombie').length;
    if(nightSpawnT>5 && zCount<7){
      nightSpawnT=0;
      const ang=Math.random()*6.283;
      const dist=10+Math.random()*10;
      const sx=Math.max(3,Math.min(W-4,Math.floor(px+Math.cos(ang)*dist)));
      const sz=Math.max(3,Math.min(Dp-4,Math.floor(pz+Math.sin(ang)*dist)));
      const sy=topY(sx,sz);
      if(sy>1 && sy<H-2)spawnMob('zombie',sx+.5,sy,sz+.5);
    }
  }else{
    /* Zombie terbakar / hilang saat siang */
    for(let i=mobs.length-1;i>=0;i--){
      if(mobs[i].type=='zombie'){
        mobs[i].hp-=dt*3;
        if(mobs[i].hp<=0){scene.remove(mobs[i].g);mobs.splice(i,1)}
      }
    }
  }

  for(let i=mobs.length-1;i>=0;i--){
    const m=mobs[i],c=MOB_CFG[m.type];
    if(m.hurtT>0){
      m.hurtT-=dt;
      m.g.scale.setScalar(m.hurtT>0?1.08:1);
    }
    const dx=px-m.x,dz=pz-m.z,dist=Math.hypot(dx,dz);

    if(c.hostile){
      m.yaw=Math.atan2(dx,dz);
      if(dist<1.35 && Math.abs(py-m.y)<1.6){
        hurtPlayer(3);
      }
    }else{
      m.aiT-=dt;
      if(m.aiT<=0){
        m.aiT=1.5+Math.random()*3;
        m.yaw+=(Math.random()-.5)*2.8;
      }
    }

    const entR=18*(SOD.entityDistance||1);
    /* Sodium: skip AI update untuk mob jauh (entity distance / animate only visible) */
    if(SOD.animateOnlyVisible!==false && dist>entR+8){
      m.g.visible=dist<entR+16;
      continue;
    }
    m.g.visible=true;
    const mv=(c.hostile && dist<entR && dist>1.1)?c.spd:(!c.hostile?c.spd*.55:0);
    const nx=m.x+Math.sin(m.yaw)*mv*dt;
    const nz=m.z+Math.cos(m.yaw)*mv*dt;
    const gx=Math.floor(nx),gz=Math.floor(nz),gy=Math.floor(m.y+.1);

    if(gx>=1&&gx<W-1&&gz>=1&&gz<Dp-1){
      if(!sol(gx,gy,gz)&&!sol(gx,gy+1,gz)){
        m.x=nx;m.z=nz;
      }else if(!sol(gx,gy+1,gz)&&!sol(gx,gy+2,gz)&&m.vy==0){
        m.vy=6.5; /* Lompat naik 1 blok */
      }else if(!c.hostile){
        m.yaw+=Math.PI*.7;
      }
    }

    m.vy-=22*dt;
    const ny=m.y+m.vy*dt;
    if(!sol(Math.floor(m.x),Math.floor(ny),Math.floor(m.z))){
      m.y=ny;
    }else{
      if(m.vy<0)m.y=Math.floor(m.y);
      m.vy=0;
    }

    m.g.position.set(m.x,m.y,m.z);
    m.g.rotation.y=m.yaw;
  }
}

/* Sinkronisasi state mob dari Host ke Tamu agar posisi & jenis mob sama */
function exportMobsSnapshot(){
  return mobs.map((m,idx)=>({
    id:m.netId||(m.netId=m.type+'_'+idx+'_'+Math.floor(m.x*10)+'_'+Math.floor(m.z*10)),
    type:m.type,
    x:+m.x.toFixed(2),
    y:+m.y.toFixed(2),
    z:+m.z.toFixed(2),
    yaw:+m.yaw.toFixed(2),
    hp:Math.max(0,Math.ceil(m.hp))
  }));
}

function applyMobsSnapshot(snap){
  if(!Array.isArray(snap))return;
  const seen=new Set();
  for(const s of snap){
    seen.add(s.id);
    let m=mobs.find(x=>x.netId===s.id);
    if(!m && MOB_CFG[s.type]){
      spawnMob(s.type,s.x,s.y,s.z);
      m=mobs[mobs.length-1];
      m.netId=s.id;
    }
    if(m){
      m.x+=(s.x-m.x)*.65;
      m.y+=(s.y-m.y)*.65;
      m.z+=(s.z-m.z)*.65;
      m.yaw=s.yaw;
      m.hp=s.hp;
      m.g.position.set(m.x,m.y,m.z);
      m.g.rotation.y=m.yaw;
    }
  }
  for(let i=mobs.length-1;i>=0;i--){
    if(!seen.has(mobs[i].netId)){
      scene.remove(mobs[i].g);
      mobs.splice(i,1);
    }
  }
}

/* Cek serangan ke Mob di arah pandangan pemain */
function attackMob(ex,ey,ez,dx,dy,dz){
  let best=null,bestD=4.2;
  for(const m of mobs){
    const mx=m.x-ex,my=(m.y+MOB_CFG[m.type].h*.5)-ey,mz=m.z-ez;
    const proj=mx*dx+my*dy+mz*dz;
    if(proj<0||proj>bestD)continue;
    const perp=Math.hypot(mx-dx*proj,my-dy*proj,mz-dz*proj);
    if(perp<0.85){best=m;bestD=proj}
  }
  if(!best)return false;
  best.hp-=3;
  best.hurtT=0.25;
  best.vy=4.5;
  best.x+=dx*0.6;best.z+=dz*0.6;
  if(best.hp<=0){
    const idx=mobs.indexOf(best);
    if(idx>=0){scene.remove(best.g);mobs.splice(idx,1)}
    if(best.type=='sheep'){
      const qty=1+Math.floor(Math.random()*2);
      addItem(16,qty);
      addItem(12,1);
      msg('Dapat '+qty+' Daging Mentah & 1 Wol Merah (bahan Kasur)!');
    }else if(best.type!='zombie'){
      const qty=1+Math.floor(Math.random()*2);
      addItem(16,qty);
      msg('Dapat '+qty+' Daging Mentah! Masak di Furnace.');
    }else{
      msg('Zombie dikalahkan!');
    }
  }else{
    msg(MOB_CFG[best.type].name+' (HP: '+Math.max(0,Math.ceil(best.hp))+')');
  }
  return true;
}

/* ===== Resource Pack Java (.zip) + Bedrock (.mcpack + subpack) ===== */
if(!Array.isArray(D.packs))D.packs=[];
D.packs=D.packs.filter(p=>p&&typeof p==='object'&&(
  (p.t&&typeof p.t==='object')||p.anim||p.emf||p.etf
)).map(p=>({...p,t:p.t&&typeof p.t==='object'?p.t:{},on:p.on!==false}));
const A0=document.createElement('canvas');A0.width=ATLAS_N*16;A0.height=16;A0.getContext('2d').drawImage(A,0,0);
let atex,av=0;
const TM={
  grass_block_top:0,grass_top:0,grass_block_side:1,grass_side:1,dirt:2,stone:3,sand:4,
  oak_log:5,log_oak:5,oak_log_top:6,log_oak_top:6,oak_leaves:7,leaves_oak:7,oak_planks:8,planks_oak:8,
  cobblestone:9,glass:10,bricks:11,brick:11,snow:12,red_wool:13,wool_colored_red:13,coal_ore:14,
  furnace_front:16,furnace_front_off:16,furnace_top:17,
  gravel:20,iron_ore:21,gold_ore:22,diamond_ore:23,water_still:24,water:24,lava_still:25,lava:25,
  glowstone:26,obsidian:27,clay:28,stone_bricks:29,stonebrick:29,deepslate:30,copper_ore:31,
  birch_log:32,birch_log_top:6,spruce_leaves:33,leaves_spruce:33,ice:34,terracotta:35,hardened_clay:35,
  podzol:36,moss_block:37,dark_oak_log:38,dark_oak_leaves:39,torch:40,torch_on:40
};
const OV=['grass_block_side_overlay','grass_side_overlay'],PRE=[.72,.96,.42],FOL=[.55,.9,.3];
const tint=(c,r,g,b)=>{const x=c.getContext('2d'),d=x.getImageData(0,0,16,16),p=d.data;for(let i=0;i<p.length;i+=4){p[i]*=r;p[i+1]*=g;p[i+2]*=b}x.putImageData(d,0,0)};
const ldi=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const blobImg=async b=>{const u=URL.createObjectURL(b),i=await ldi(u);URL.revokeObjectURL(u);return i};
const c16=im=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d'),s=im.width,h=Math.min(im.height,s);x.imageSmoothingEnabled=s>16;x.drawImage(im,0,0,s,h,0,0,16,16);return c};
const ft=d=>typeof d=='string'?d:Array.isArray(d)?d.map(ft).join(''):d&&typeof d=='object'?(d.text||'')+(d.extra?ft(d.extra):''):'';
function collectTexMap(z,prefixFilter){
  const nm={};
  for(const e of Object.keys(z.files)){
    if(z.files[e].dir)continue;
    if(prefixFilter&&!e.replace(/\\/g,'/').includes(prefixFilter))continue;
    let m=/(?:^|\/)assets\/minecraft\/textures\/blocks?\/([a-z0-9_]+)\.png$/i.exec(e);
    if(!m)m=/(?:^|\/)textures\/blocks?\/([a-z0-9_]+)\.png$/i.exec(e);
    if(!m)m=/(?:^|\/)textures\/([a-z0-9_]+)\.png$/i.exec(e);
    if(m)nm[m[1].toLowerCase()]=e;
  }
  return nm;
}
async function buildTilesFromMap(z,nm){
  const L=async e=>blobImg(await z.file(e).async('blob')),t={};
  for(const[n,ti]of Object.entries(TM)){
    if(!nm[n])continue;
    const im=await L(nm[n]);if(!im)continue;
    const c=c16(im);
    /* Air harus tetap terlihat saat resource pack memakai tekstur air transparan.
       Material atlas memakai alphaTest, jadi pulihkan alpha tekstur air agar tidak terpotong. */
    if(ti===24){
      const cx=c.getContext('2d');
      const waterData=cx.getImageData(0,0,16,16);
      for(let ai=3;ai<waterData.data.length;ai+=4){
        waterData.data[ai]=255;
      }
      cx.putImageData(waterData,0,0);
    }
    if(ti==0)tint(c,...PRE);if(ti==7)tint(c,...FOL);
    if(ti==1){
      const ov=OV.find(o=>nm[o]);
      if(ov){const oi=await L(nm[ov]);if(oi){const oc=c16(oi);tint(oc,...PRE);c.getContext('2d').drawImage(oc,0,0)}}
    }
    /* ETF-style emissive: nama_e / nama_emissive di-blend agar blok “menyala” */
    const eKey=nm[n+'_e']?n+'_e':(nm[n+'_emissive']?n+'_emissive':(nm[n+'e']?n+'e':null));
    if(eKey&&nm[eKey]){
      try{
        const ei=await L(nm[eKey]);
        if(ei){
          const ec=c16(ei),ex=ec.getContext('2d'),ed=ex.getImageData(0,0,16,16),ep=ed.data;
          const bx=c.getContext('2d'),bd=bx.getImageData(0,0,16,16),bp=bd.data;
          for(let i=0;i<bp.length;i+=4){
            const a=ep[i+3]/255;
            if(a<0.05)continue;
            bp[i]=Math.min(255,bp[i]*(1-a*0.35)+ep[i]*a*1.25);
            bp[i+1]=Math.min(255,bp[i+1]*(1-a*0.35)+ep[i+1]*a*1.25);
            bp[i+2]=Math.min(255,bp[i+2]*(1-a*0.35)+ep[i+2]*a*1.25);
          }
          bx.putImageData(bd,0,0);
        }
      }catch(err){}
    }
    t[ti]=c.toDataURL();
  }
  return t;
}
async function readPack(file){
  if(!window.JSZip)throw new Error('Komponen pembaca ZIP belum siap. Muat ulang launcher lalu coba lagi.');
  const z=await JSZip.loadAsync(file);
  const paths=Object.keys(z.files).map(p=>p.replace(/\\/g,'/'));
  let manifestPath=paths.find(p=>/(^|\/)manifest\.json$/i.test(p));
  let mcmetaPath=paths.find(p=>/(^|\/)pack\.mcmeta$/i.test(p));
  let pic=paths.find(p=>/(^|\/)pack_icon\.png$/i.test(p))||paths.find(p=>/(^|\/)pack\.png$/i.test(p));
  const isBedrock=!!manifestPath||/\.mcpack$/i.test(file.name||'');

  let subpacks=[],packName=file.name.replace(/\.(zip|mcpack)$/i,'').slice(0,48),desc='',headerName='';
  if(manifestPath){
    try{
      const man=JSON.parse((await z.file(manifestPath).async('string')).replace(/^\uFEFF/,''));
      headerName=(man.header&&(man.header.name||man.header.description))||'';
      desc=ft(man.header&&man.header.description).replace(/§./g,'').slice(0,80);
      if(Array.isArray(man.subpacks))subpacks=man.subpacks.map(s=>({folder:s.folder_name||s.folder||s.name,name:s.name||s.folder_name,tier:s.memory_tier|0}));
    }catch(e){}
  }
  if(mcmetaPath&&!desc){
    try{const j=JSON.parse((await z.file(mcmetaPath).async('string')).replace(/^\uFEFF/,''));desc=ft(j.pack&&j.pack.description).replace(/§./g,'').slice(0,60)}catch(e){}
  }
  if(headerName)packName=String(headerName).replace(/§./g,'').slice(0,48)||packName;

  /* Base textures */
  const baseNm=collectTexMap(z,null);
  if(!subpacks.length){
    const subFolders=[...new Set(paths.filter(p=>p.includes('subpacks/')).map(p=>{
      const m=/subpacks\/([^/]+)\//.exec(p);return m?m[1]:null;
    }).filter(Boolean))];
    subpacks=subFolders.map((f,i)=>({folder:f,name:f,tier:i}));
  }
  subpacks.sort((a,b)=>(a.tier|0)-(b.tier|0));

  /* Simpan tekstur tiap subpack agar bisa diganti di UI */
  const variants={};
  const baseTiles=await buildTilesFromMap(z,baseNm);
  variants['(default)']=baseTiles;
  for(const sp of subpacks){
    const folder=(sp.folder||'').replace(/\\/g,'/').replace(/^\/|\/$/g,'');
    if(!folder)continue;
    const merged={...baseNm,...collectTexMap(z,'subpacks/'+folder)};
    variants[sp.name||folder]=await buildTilesFromMap(z,merged);
  }
  const keys=Object.keys(variants);
  const activeKey=keys[keys.length-1];
  let t=variants[activeKey]||{};
  /* Deteksi pack animasi EMF / ETF / Fresh Moves / CEM (bukan tekstur blok) */
  const pathStr=paths.join('\n').toLowerCase();
  const isEmf=/\/emf\/|entity_model_features|fresh\s*moves|freshmoves/.test(pathStr)||paths.some(p=>/\/emf\//i.test(p));
  const isEtf=/\/etf\/|entity_texture_features|emissive/.test(pathStr)||paths.some(p=>/_e\.png$/i.test(p));
  const isCem=/optifine\/cem|\/cem\//i.test(pathStr);
  const isPlayerAnim=isEmf||isCem||paths.some(p=>/player.*\.animation|animations\/.*player|\/player\//i.test(p));
  const isAnimPack=isPlayerAnim||isEmf||(isEtf&&!Object.keys(t).length);
  if((!t||!Object.keys(t).length)&&!isAnimPack)return null;
  if(!t)t={};

  let icon=null;
  if(pic&&z.file(pic)){
    const im=await blobImg(await z.file(pic).async('blob'));
    if(im){const c=document.createElement('canvas');c.width=c.height=32;c.getContext('2d').drawImage(im,0,0,32,32);icon=c.toDataURL()}
  }
  const kind=isAnimPack?(isEmf||isPlayerAnim?'EMF/Anim':(isEtf?'ETF':'Anim')):(isBedrock?'Bedrock':'Java');
  return{
    id:Date.now()+Math.random(),
    name:packName,
    desc:desc||(kind+' pack'),
    icon,on:true,t,
    kind,
    anim:!!isAnimPack,
    emf:!!(isEmf||isPlayerAnim),
    etf:!!isEtf,
    subpacks:keys.filter(k=>k!=='(default)'||keys.length===1),
    variants,
    activeSubpack:activeKey
  };
}
/** Pack animasi EMF/Fresh Moves aktif? */
function hasAnimPack(){
  return (D.packs||[]).some(p=>p.on&&(p.anim||p.emf));
}
function hasEtfPack(){
  return (D.packs||[]).some(p=>p.on&&p.etf);
}
async function applyPacks(){
  const my=++av,jobs=[];
  for(const p of [...D.packs].reverse()){
    if(!p.on)continue;
    for(const[ti,u]of Object.entries(p.t||{}))jobs.push(ldi(u).then(im=>[ti,im]));
  }
  const res=await Promise.all(jobs);if(my!=av)return;
  a.clearRect(0,0,A.width,16);a.drawImage(A0,0,0);
  for(const[ti,im]of res)if(im){a.clearRect((+ti)*16,0,16,16);a.drawImage(im,(+ti)*16,0)}
  if(atex)atex.needsUpdate=true;hero();igrid();hotbar();
  if(wd)build(true);
}
const mvp=(i,d)=>{const j=i+d;if(j<0||j>=D.packs.length)return;[D.packs[i],D.packs[j]]=[D.packs[j],D.packs[i]];save();pui();applyPacks()};
function pui(){const L=$('#pl');L.innerHTML='';
D.packs.forEach((p,i)=>{
  const r=document.createElement('div');r.className='row'+(p.on?' on':'');
  r.style.flexWrap='wrap';
  r.innerHTML='<canvas class="av" width="32" height="32"></canvas><div style="flex:1;min-width:120px"><b></b><small></small></div><button class="b"></button><button class="b">&#9650;</button><button class="b">&#9660;</button><button class="b">Hapus</button>';
  r.querySelector('b').textContent=p.name+(p.kind?' ['+p.kind+']':'');
  r.querySelector('small').textContent=(p.desc?p.desc+' | ':'')+(p.anim||p.emf?'animasi pemain':Object.keys(p.t||{}).length+' tekstur')+(p.etf?' · ETF':'');
  const cx=r.querySelector('canvas').getContext('2d');cx.imageSmoothingEnabled=false;if(p.icon)ldi(p.icon).then(im=>im&&cx.drawImage(im,0,0,32,32));
  const btns=r.querySelectorAll('button');
  const b1=btns[0],b2=btns[1],b3=btns[2],b4=btns[3];
  b1.textContent=p.on?'Aktif':'Nonaktif';b1.onclick=()=>{p.on=!p.on;save();pui();applyPacks()};
  b2.onclick=()=>mvp(i,-1);b3.onclick=()=>mvp(i,1);
  b4.onclick=()=>{if(b4.textContent=='Hapus'){b4.textContent='Yakin?';return}D.packs.splice(i,1);save();pui();applyPacks()};
  /* Pengaturan subpack otomatis jika ada */
  const varKeys=p.variants?Object.keys(p.variants):((p.subpacks&&p.subpacks.length)?p.subpacks:[]);
  if(varKeys.length>1){
    const wrap=document.createElement('div');
    wrap.style.cssText='width:100%;margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap';
    const lab=document.createElement('small');lab.textContent='Subpack:';
    const sel=document.createElement('select');
    sel.style.cssText='flex:1;min-width:140px;background:#1a1a1a;color:#eee;border:1px solid #555;padding:4px';
    varKeys.forEach(k=>{
      const o=document.createElement('option');o.value=k;o.textContent=k;
      if(k===(p.activeSubpack||varKeys[varKeys.length-1]))o.selected=true;
      sel.append(o);
    });
    sel.onchange=()=>{
      p.activeSubpack=sel.value;
      if(p.variants&&p.variants[sel.value])p.t=p.variants[sel.value];
      save();applyPacks();msg('Subpack: '+sel.value);
    };
    wrap.append(lab,sel);r.append(wrap);
  }
  L.append(r);
});
if(!D.packs.length)L.innerHTML='<p style="margin-top:8px">Belum ada pack. Tekstur bawaan dipakai. Impor .zip (Java) atau .mcpack (Bedrock).</p>'}
$('#pu').onchange=async e=>{
  const m=$('#pmsg'),files=Array.from(e.target.files||[]);let ok=0,failed=[];
  for(const f of files){
    m.textContent='Membaca '+f.name+'...';
    try{
      const ext=(f.name.split('.').pop()||'').toLowerCase();
      if(!['zip','mcpack'].includes(ext))throw new Error('Gunakan file .zip atau .mcpack');
      const p=await readPack(f);
      if(!p)throw new Error('Tidak ditemukan tekstur blok yang didukung di dalam pack ini');
      D.packs.unshift(p);ok++;
    }catch(er){failed.push(f.name+': '+(er&&er.message||'file rusak/tidak didukung'))}
  }
  e.target.value='';save();pui();
  try{await applyPacks()}catch(err){failed.push('Penerapan tekstur: '+(err&&err.message||err))}
  m.textContent=ok+' pack berhasil diimpor'+(failed.length?'. Gagal: '+failed.join(' | '):'. Tekstur sudah diterapkan.');
};
pui();applyPacks().catch(err=>console.warn('[Minevex] Gagal menerapkan pack tersimpan:',err));

/* ===== Modrinth API (ETF / EMF / Fresh Moves / Resource Packs) ===== */
const MR_API='https://api.modrinth.com/v2';
const MR_HDR={'User-Agent':'Minevex-Launcher/1.4.1 (community; educational)'};
async function mrSearch(query){
  const facets=[['project_type:resourcepack']];
  const params=new URLSearchParams({
    query:query||'',
    limit:'20',
    index:'relevance'
  });
  if(facets.length)params.set('facets',JSON.stringify(facets));
  const r=await fetch(MR_API+'/search?'+params.toString(),{headers:MR_HDR});
  if(!r.ok)throw new Error('HTTP '+r.status);
  return r.json();
}
async function mrLatestVersion(projectId){
  const r=await fetch(MR_API+'/project/'+projectId+'/version',{headers:MR_HDR});
  if(!r.ok)throw new Error('versi gagal');
  const vers=await r.json();
  if(!vers||!vers.length)return null;
  return vers[0];
}
function mrRenderHits(hits){
  const box=$('#mr-list');if(!box)return;
  box.innerHTML='';
  if(!hits||!hits.length){
    box.innerHTML='<p style="color:#888">Tidak ada hasil.</p>';
    return;
  }
  hits.forEach(h=>{
    const row=document.createElement('div');
    row.className='row';
    row.style.cssText='align-items:flex-start;gap:10px;margin-bottom:8px';
    const img=h.icon_url?`<img src="${h.icon_url}" width="48" height="48" style="border-radius:6px;background:#111;object-fit:cover">`:'<div style="width:48px;height:48px;background:#222;border-radius:6px"></div>';
    const dl=(h.downloads||0).toLocaleString('id-ID');
    const cats=(h.categories||[]).slice(0,4).join(', ');
    row.innerHTML=`${img}<div style="flex:1;min-width:0"><b>${h.title||h.slug}</b><small style="display:block;color:#aaa">${(h.description||'').slice(0,120)}</small><small style="color:#8f8">${h.project_type||''} · ${dl} unduhan${cats?' · '+cats:''}</small></div><div style="display:flex;flex-direction:column;gap:4px"><button class="b mr-get" style="background:var(--green);border-color:var(--green-light)">Unduh</button><a class="b" href="https://modrinth.com/${h.project_type||'project'}/${h.slug}" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">Web</a></div>`;
    row.querySelector('.mr-get').onclick=async()=>{
      const msg=$('#mr-msg');
      try{
        msg.textContent='Mengambil versi terbaru: '+(h.title||h.slug)+'...';
        const ver=await mrLatestVersion(h.project_id);
        if(!ver||!ver.files||!ver.files.length){msg.textContent='Tidak ada file unduhan.';return}
        /* prioritaskan file primary .zip / .mrpack / .jar */
        let file=ver.files.find(f=>f.primary)||ver.files[0];
        const zipFile=ver.files.find(f=>/\.(zip|mrpack)$/i.test(f.filename||''));
        if(h.project_type==='resourcepack'&&zipFile)file=zipFile;
        msg.textContent='Mengunduh '+file.filename+'...';
        const fr=await fetch(file.url,{headers:MR_HDR});
        if(!fr.ok)throw new Error('unduh HTTP '+fr.status);
        const blob=await fr.blob();
        const fname=file.filename||((h.slug||'pack')+'.zip');
        if(h.project_type==='mod'||/\.jar$/i.test(fname)){
          msg.textContent='Ini file MOD (.jar), bukan resource pack. Buka di Minecraft Java + Fabric/Quilt. Link: https://modrinth.com/mod/'+h.slug;
          return;
        }
        const fileObj=new File([blob],fname,{type:blob.type||'application/zip'});
        msg.textContent='Memasang pack...';
        const pack=await readPack(fileObj);
        if(!pack){msg.textContent='Pack tidak berisi konten yang dikenali (blok / EMF / ETF).';return}
        pack.name=h.title||pack.name;
        pack.desc=(pack.desc||'')+' · Modrinth';
        D.packs.unshift(pack);save();pui();await applyPacks();
        if(pack.anim||pack.emf){
          msg.textContent='✓ Pack animasi terpasang: '+pack.name+' (gaya Fresh Moves/EMF aktif di game). Cek tab PACK.';
        }else{
          msg.textContent='✓ Terpasang: '+pack.name+' ('+Object.keys(pack.t||{}).length+' tekstur). Cek tab PACK.';
        }
      }catch(err){
        msg.textContent='Gagal: '+(err.message||err);
      }
    };
    box.append(row);
  });
}
async function mrDoSearch(q){
  const msg=$('#mr-msg');
  msg.textContent='Mencari di Modrinth...';
  try{
    const data=await mrSearch(q);
    msg.textContent=(data.total_hits|0)+' hasil untuk "'+(q||'...')+'"';
    mrRenderHits(data.hits||[]);
  }catch(err){
    msg.textContent='Gagal mencari (jaringan/API): '+(err.message||err);
  }
}
if($('#mr-search'))$('#mr-search').onclick=()=>mrDoSearch(($('#mr-q')&&$('#mr-q').value)||'');
if($('#mr-q'))$('#mr-q').addEventListener('keydown',e=>{if(e.key==='Enter')mrDoSearch($('#mr-q').value||'')});
$$('.mr-quick').forEach(b=>b.onclick=()=>{
  if($('#mr-q'))$('#mr-q').value=b.dataset.q||'';
  if(b.dataset.q&&/ETF|EMF|Fresh Moves/i.test(b.dataset.q)&&$('#mr-type')){
    /* Fresh Moves / EMF sering berupa mod; biarkan user pilih tipe */
    if(/Fresh Moves|EMF entity model|ETF entity texture/i.test(b.dataset.q))$('#mr-type').value='mod';
    else $('#mr-type').value='resourcepack';
  }
  mrDoSearch(b.dataset.q||'');
});

/* ===== Model Pemain ===== */
function box(w,h,d,u,v,gr){
  const g=new THREE.BoxGeometry((w+gr)*K,(h+gr)*K,(d+gr)*K);
  const Rg=[
    [u+d+w,v+d,d,h],
    [u,v+d,d,h],
    [u+d,v,w,d],
    [u+d+w,v,w,d],
    [u+d,v+d,w,h],
    [u+2*d+w,v+d,w,h]
  ];
  const at=g.attributes.uv;
  Rg.forEach(([x,y,ww,hh],i)=>{
    const u0=x/64,u1=(x+ww)/64,vTop=1-y/64,vBot=1-(y+hh)/64;
    at.setXY(i*4+0,u0,vTop);
    at.setXY(i*4+1,u1,vTop);
    at.setXY(i*4+2,u0,vBot);
    at.setXY(i*4+3,u1,vBot);
  });
  return g;
}
function mkPlayer(img,slim){
  const aw=slim?3:4,ax=slim?5.5:6;
  while(pm.children.length)pm.remove(pm.children[0]);
  const tx=new THREE.Texture(img);tx.magFilter=tx.minFilter=THREE.NearestFilter;tx.needsUpdate=true;
  const m=pmat=new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.5,side:THREE.DoubleSide});
  const mk=(w,h,d,u,v,ou,ov,x,y,oy)=>{
    const g=new THREE.Group();g.position.set(x*K,y*K,0);
    const baseMe=new THREE.Mesh(box(w,h,d,u,v,0),m);
    baseMe.castShadow=true;baseMe.layers.set(1);baseMe.position.y=oy*K;
    g.add(baseMe);
    const layerMe=new THREE.Mesh(box(w,h,d,ou,ov,0.55),m);
    layerMe.castShadow=true;layerMe.layers.set(1);layerMe.position.y=oy*K;
    g.add(layerMe);
    pm.add(g);return g;
  };
  parts={
    h:mk(8,8,8,0,0,32,0,0,24,4),
    b:mk(8,12,4,16,16,16,32,0,24,-6),
    ra:mk(aw,12,4,40,16,40,32,-ax,24,-6),
    la:mk(aw,12,4,32,48,48,48,ax,24,-6),
    rl:mk(4,12,4,0,16,0,32,-2,12,-6),
    ll:mk(4,12,4,16,48,0,48,2,12,-6)
  };
  /* Armor = model pemain sedikit lebih besar + tekstur layer_1/layer_2 Modern Armors */
  loadArmorTextures();
  window._armorMeshes={helm:new THREE.Group(),chest:new THREE.Group(),armR:new THREE.Group(),armL:new THREE.Group(),legR:new THREE.Group(),legL:new THREE.Group(),bootR:new THREE.Group(),bootL:new THREE.Group()};
  Object.values(window._armorMeshes).forEach(g=>{g.visible=false});
  parts.h.add(window._armorMeshes.helm);
  parts.b.add(window._armorMeshes.chest);
  parts.ra.add(window._armorMeshes.armR);
  parts.la.add(window._armorMeshes.armL);
  parts.rl.add(window._armorMeshes.legR);parts.rl.add(window._armorMeshes.bootR);
  parts.ll.add(window._armorMeshes.legL);parts.ll.add(window._armorMeshes.bootL);

  const armMat=()=>{
    const mat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,alphaTest:0.15,side:THREE.FrontSide,depthWrite:false});
    mat.polygonOffset=true;mat.polygonOffsetFactor=-1;mat.polygonOffsetUnits=-1;
    return mat;
  };
  /* UV sama seperti skin Minecraft (fungsi box), inflate biar nempel di luar kulit */
  const addArm=(grp,w,h,d,u,v,oy)=>{
    const mesh=new THREE.Mesh(box(w,h,d,u,v,0.75),armMat());
    mesh.position.y=oy*K;
    mesh.layers.set(1);
    grp.add(mesh);
  };
  /* Helm menutup kepala (muka tetap kelihatan lewat alpha tekstur) */
  addArm(window._armorMeshes.helm,8,8,8,0,0,4);
  /* Zirah badan */
  addArm(window._armorMeshes.chest,8,12,4,16,16,-6);
  /* Lengan */
  addArm(window._armorMeshes.armR,aw,12,4,40,16,-6);
  addArm(window._armorMeshes.armL,aw,12,4,32,48,-6);
  /* Celana = layer_2, kaki penuh */
  addArm(window._armorMeshes.legR,4,12,4,0,16,-6);
  addArm(window._armorMeshes.legL,4,12,4,0,16,-6);
  /* Sepatu flat (non-diamond) */
  {
    const mkBoot=(grp)=>{
      const mesh=new THREE.Mesh(box(4,4,4,0,16,0.9),armMat());
      mesh.position.y=-10*K;
      mesh.layers.set(1);
      grp.add(mesh);
    };
    mkBoot(window._armorMeshes.bootR);
    mkBoot(window._armorMeshes.bootL);
  }
  /* Sepatu 3D (diamond only) dari pack 3D Boots */
  loadBoot3dTexture();
  window._armorMeshes.boot3dR=new THREE.Group();
  window._armorMeshes.boot3dL=new THREE.Group();
  window._armorMeshes.boot3dR.visible=false;
  window._armorMeshes.boot3dL.visible=false;
  /* Koreksi orientasi kedua diamond boots agar bagian depannya menghadap
     ke arah depan karakter, bukan terbalik seperti pada tampilan game. */
  window._armorMeshes.boot3dR.rotation.y=Math.PI;
  window._armorMeshes.boot3dL.rotation.y=Math.PI;
  parts.rl.add(window._armorMeshes.boot3dR);
  parts.ll.add(window._armorMeshes.boot3dL);
  {
    const tw=BOOT3D_DATA.tw||768, th=BOOT3D_DATA.th||128;
    const mat=()=>{
      const m=new THREE.MeshBasicMaterial({color:0x55e8e0,transparent:true,alphaTest:0.05,side:THREE.DoubleSide});
      m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-1;
      return m;
    };
    const buildBone=(boneName, targetGrp)=>{
      const bone=(BOOT3D_DATA.bones||[]).find(b=>b.name===boneName);
      if(!bone)return;
      const piv=bone.pivot||[0,0,0];
      for(const c of (bone.cubes||[])){
        const o=c.origin,s=c.size,inf=c.inflate||0;
        const w=s[0]+inf*2,h=s[1]+inf*2,d=s[2]+inf*2;
        const cx=o[0]+s[0]/2, cy=o[1]+s[1]/2, cz=o[2]+s[2]/2;
        const lx=(cx-piv[0])*K, ly=(cy-piv[1])*K, lz=(cz-piv[2])*K;
        try{
          const geo=bootBoxGeo(w*K,h*K,d*K,c.uvs||{},tw,th);
          const mesh=new THREE.Mesh(geo,mat());
          mesh.position.set(lx,ly,lz);
          mesh.layers.set(1);
          targetGrp.add(mesh);
        }catch(e){}
      }
    };
    buildBone('rightLeg',window._armorMeshes.boot3dR);
    buildBone('leftLeg',window._armorMeshes.boot3dL);
  }
  updateArmorVisuals();
  /* Tangan first-person (hanya lengan kanan, di kamera) */
  if(window._fpHand){
    try{cam.remove(window._fpHand)}catch(e){}
    window._fpHand=null;
  }
  if(cam){
    const hand=new THREE.Group();
    const hm=new THREE.Mesh(box(aw,12,4,40,16,0),m);
    hm.geometry.translate(0,-6*K,0);
    hand.add(hm);
    hand.visible=false;
    cam.add(hand);
    window._fpHand=hand;
  }
}

function init(){
  const cEl=$('#c');
  ren=new THREE.WebGLRenderer({canvas:cEl,antialias:false,powerPreference:'high-performance'});
  ren.shadowMap.enabled=SHON;
  ren.shadowMap.type=SODIUM||touch?THREE.BasicShadowMap:THREE.PCFShadowMap;
  ren.setPixelRatio(Math.min(devicePixelRatio||1, SODIUM?(touch?1.15:1.5):(touch?1.5:2)));
  cEl.addEventListener('webglcontextlost',e=>{e.preventDefault();msg('Konteks WebGL terputus, memuat ulang...')},false);
  cEl.addEventListener('webglcontextrestored',()=>{if(wd)build(true);msg('Tampilan 3D dipulihkan!')},false);
scene=new THREE.Scene();scene.background=new THREE.Color(0x8ab8ff);scene.fog=new THREE.Fog(0x8ab8ff,25,62);
cam=new THREE.PerspectiveCamera(75,1,.05,100);cam.rotation.order='YXZ';
const t=atex=new THREE.CanvasTexture(A);t.magFilter=t.minFilter=THREE.NearestFilter;wm=new THREE.MeshLambertMaterial({map:t,vertexColors:true,alphaTest:.5});
hl=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004,1.004,1.004)),new THREE.LineBasicMaterial({color:0}));scene.add(hl);
pm=new THREE.Group();scene.add(pm);
createPeerAvatar();
amb=new THREE.AmbientLight(0xffffff,.55);sunL=new THREE.DirectionalLight(0xffffff,.55);sunL.castShadow=SHON;sunL.target.position.set(W/2,H*.4,Dp/2);const sc=sunL.shadow.camera;const shR=Math.max(W,Dp)*.55;sc.left=sc.bottom=-shR;sc.right=sc.top=shR;sc.near=1;sc.far=220;sc.layers.enable(1);sunL.shadow.mapSize.set(SODIUM?(touch?512:1024):(touch?1024:2048),SODIUM?(touch?512:1024):(touch?1024:2048));sunL.shadow.bias=-.0004;sunL.shadow.normalBias=.04;scene.add(amb,sunL,sunL.target);
const gc=document.createElement('canvas');gc.width=gc.height=64;const gx2=gc.getContext('2d'),gg=gx2.createRadialGradient(32,32,2,32,32,32);gg.addColorStop(0,'rgba(0,0,0,.65)');gg.addColorStop(1,'rgba(0,0,0,0)');gx2.fillStyle=gg;gx2.fillRect(0,0,64,64);
psh=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));scene.add(psh);
const mkq=(sz,c)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(sz,sz),new THREE.MeshBasicMaterial({color:c,fog:false,depthWrite:false,transparent:true,opacity:0.95}));scene.add(q);return q};sun=mkq(7,0xffe680);moon=mkq(5.5,0xdde6ff);
const sp=[];for(let i=0;i<220;i++){const u=Math.random()*6.283,v=Math.random()*2-1,r=Math.sqrt(1-v*v);sp.push(Math.cos(u)*r*85,v*85,Math.sin(u)*r*85)}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));scene.add(stars);
/* God rays — lembut, tidak menyilaukan */
(function initGodRays(){
  const c=document.createElement('canvas');c.width=c.height=128;
  const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(255,245,210,0.55)');
  g.addColorStop(0.2,'rgba(255,225,150,0.28)');
  g.addColorStop(0.5,'rgba(255,200,110,0.1)');
  g.addColorStop(0.8,'rgba(255,180,90,0.03)');
  g.addColorStop(1,'rgba(255,170,80,0)');
  x.fillStyle=g;x.fillRect(0,0,128,128);
  const tex=new THREE.CanvasTexture(c);
  window._godRays=new THREE.Group();
  for(let i=0;i<12;i++){
    const mat=new THREE.MeshBasicMaterial({
      map:tex,transparent:true,depthWrite:false,depthTest:true,
      blending:THREE.AdditiveBlending,fog:false,side:THREE.DoubleSide,
      opacity:0.18
    });
    const m=new THREE.Mesh(new THREE.PlaneGeometry(2.5+i*0.7,3.5+i*0.9),mat);
    m.renderOrder=30;
    m.frustumCulled=false;
    window._godRays.add(m);
  }
  scene.add(window._godRays);
})();
/* Pool lampu dinamis untuk blok menyala (torch / glowstone / lava) */
window._emitLights=[];
for(let i=0;i<14;i++){
  const pl=new THREE.PointLight(0xffaa44,0,12,1.5);
  pl.visible=false;
  scene.add(pl);
  window._emitLights.push(pl);
}
window._emitScanT=0;
const rz=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};rz();addEventListener('resize',rz);
applySodium()}

/* ===== Kontrol & Interaksi Survival ===== */
function hbu(){
  [...$('#hb').children].forEach((d,i)=>d.classList.toggle('on',i==sel));
  const id=HB[sel];
  $('#bn').textContent=id?BN[id-1]:'';
}
function hotbar(){
  const h=$('#hb');h.innerHTML='';
  for(let i=0;i<9;i++){
    const d=document.createElement('div');d.className='sl';
    const id=HB[i];
    if(id && (!isSv || HBC[i]>0)){
      d.append(icon(id));
      if(isSv && HBC[i]>1){
        const b=document.createElement('b');b.textContent=HBC[i];d.append(b);
      }
    }
    d.onclick=()=>{sel=i;hbu()};
    h.append(d);
  }
  hbu();
}
function ray(x,y,z,dx,dy,dz){
  let ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),previous=null;
  const sx=dx>0?1:-1,sy=dy>0?1:-1,sz=dz>0?1:-1;
  const tx=dx===0?Infinity:Math.abs(1/dx),ty=dy===0?Infinity:Math.abs(1/dy),tz=dz===0?Infinity:Math.abs(1/dz);
  let mx=dx>0?(ix+1-x)/dx:dx<0?(x-ix)/-dx:Infinity;
  let my=dy>0?(iy+1-y)/dy:dy<0?(y-iy)/-dy:Infinity;
  let mz=dz>0?(iz+1-z)/dz:dz<0?(z-iz)/-dz:Infinity;
  let travelled=0;
  for(let step=0;step<512&&travelled<=6;step++){
    const block=gt(ix,iy,iz);
    if(block)return{b:[ix,iy,iz],p:previous};
    previous=[ix,iy,iz];
    if(mx<=my&&mx<=mz){travelled=mx;mx+=tx;ix+=sx}
    else if(my<=mz){travelled=my;my+=ty;iy+=sy}
    else{travelled=mz;mz+=tz;iz+=sz}
  }
  return null;
}

function act(btn){
  if(paused)return;
  const ey=py+1.62,cp=Math.cos(pitch),sp2=Math.sin(pitch),s=Math.sin(yaw),c=Math.cos(yaw);
  const dx=-s*cp,dy=sp2,dz=-c*cp;

  if(btn==0){
    window._atkT=0.32; /* animasi pukulan Action & Stuff */
    /* Klik kiri: Serang mob lebih dulu jika ada di depan, baru hancurkan blok */
    if(isSv && attackMob(px,ey,pz,dx,dy,dz))return;
    if(!tg)return;
    const broken=gt(...tg.b);
    if(broken){
      st(...tg.b,0);
      build();
      if(isSv)addItem(broken,1);
    }
    return;
  }

  /* Klik kanan / Tombol Pasang */
  const held=HB[sel];
  if(tg){
    const targetBlock=gt(...tg.b);
    if(targetBlock==14){sleep();return}
    if(targetBlock==15){openFurnace();return}
  }

  /* Makan Daging (Harus matang dulu!) */
  if(held==16 && (!isSv || HBC[sel]>0)){
    msg('Daging masih mentah! Masak dulu menggunakan Furnace.');
    return;
  }
  if(held==17 && (!isSv || HBC[sel]>0)){
    if(isSv && food>=20 && hp>=20){msg('Sudah kenyang & nyawa penuh!');return}
    if(isSv){
      food=Math.min(20,food+8);
      hp=Math.min(20,hp+4);
      consumeItem(sel,1);
      updateSvHUD();
      msg('Nyam! Daging matang memulihkan lapar & nyawa.');
    }else{
      msg('Daging matang dimakan!');
    }
    return;
  }

  /* Pakai armor dari hotbar */
  if(isArmor(held) && (!isSv || HBC[sel]>0)){
    if(isSv)consumeItem(sel,1);
    equipArmor(held);
    msg('Memakai '+BN[held-1]);
    return;
  }

  /* Pasang Blok */
  if(tg && tg.p && isBlockItem(held) && (!isSv || HBC[sel]>0)){
    const[i,j,k]=tg.p;
    if(i<0||j<0||k<0||i>=W||j>=H||k>=Dp||gt(i,j,k)!==0)return;
    st(i,j,k,held);
    if(hit(px,py,pz)){
      st(i,j,k,0);
    }else{
      build();
      if(isSv)consumeItem(sel,1);
    }
  }
}

function lock(){if(touch)return;try{const p=$('#c').requestPointerLock();p&&p.catch&&p.catch(()=>nolock=true)}catch(e){nolock=true}}
function pause(v){paused=v;if(v&&cw)saveW();$('#pz').hidden=!v;if(v&&document.pointerLockElement)document.exitPointerLock()}
document.onpointerlockchange=()=>{locked=document.pointerLockElement==$('#c');if(!locked&&!paused&&!nolock&&!$('#G').hidden&&$('#inv').hidden&&$('#fur').hidden)pause(true)};
document.onpointerlockerror=()=>nolock=true;
$('#rsm').onclick=()=>{pause(false);lock()};$('#mb').onclick=()=>pause(true);
$('#ex').onclick=()=>{pause(true);clearMobs();$('#G').hidden=true;$('#L').hidden=false;wui()};
const cv=$('#c');
cv.onmousedown=e=>{if(touch||paused)return;if(!locked&&!nolock){lock();return}act(e.button==2?1:0)};
cv.oncontextmenu=e=>e.preventDefault();
onmousemove=e=>{
  if(touch||paused||!(locked||nolock))return;
  const zf=cam.fov/75;
  if(freeLook || keys['l']){
    flYaw-=e.movementX*.004*zf;
    flPitch=Math.max(-1.1,Math.min(1.2,flPitch-e.movementY*.003*zf));
  }else{
    yaw-=e.movementX*.0025*zf;
    pitch=Math.max(-1.55,Math.min(1.55,pitch-e.movementY*.0025*zf));
  }
};
onwheel=e=>{if(paused)return;sel=(sel+(e.deltaY>0?1:8))%9;hbu()};
onkeydown=e=>{if($('#G').hidden)return;const k=e.key.toLowerCase();if(k==' ')e.preventDefault();
if(k=='escape'){if(!$('#fur').hidden){closeFurnace();return}if(!$('#inv').hidden){inv(false);return}if(!paused)pause(true);return}
if(k=='e'){if(!$('#fur').hidden){closeFurnace();return}if(!$('#inv').hidden)inv(false);else if(!paused)inv(true);return}
if(paused)return;keys[k]=true;
if(k>='1'&&k<='9'){sel=+k-1;hbu()}if(k=='f'&&!isSv)fly=!fly;if(k=='l'&&!keys['l']){flYaw=0;flPitch=0}};
onkeyup=e=>{const k=e.key.toLowerCase();keys[k]=false;if(k=='l'&&!freeLook){flYaw=0;flPitch=0}};
/* Joystick virtual (Bedrock-style) */
(function setupJoystick(){
  const base=$('#joy-base'),knob=$('#joy-knob');
  if(!base||!knob)return;
  let active=false,pid=null;
  const maxR=42;
  const setKeysFromVec=(dx,dy)=>{
    const mag=Math.hypot(dx,dy);
    keys['w']=keys['a']=keys['s']=keys['d']=false;
    if(mag<10)return;
    const nx=dx/mag,ny=dy/mag;
    if(ny<-.35)keys['w']=true;
    if(ny>.35)keys['s']=true;
    if(nx<-.35)keys['a']=true;
    if(nx>.35)keys['d']=true;
  };
  const moveKnob=(cx,cy)=>{
    const r=base.getBoundingClientRect();
    let dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2);
    const mag=Math.hypot(dx,dy)||1;
    if(mag>maxR){dx=dx/mag*maxR;dy=dy/mag*maxR}
    knob.style.transform=`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    setKeysFromVec(dx,dy);
  };
  const endJoy=()=>{
    active=false;pid=null;
    knob.style.transform='translate(-50%,-50%)';
    keys['w']=keys['a']=keys['s']=keys['d']=false;
  };
  base.addEventListener('pointerdown',e=>{
    e.preventDefault();e.stopPropagation();
    active=true;pid=e.pointerId;
    try{base.setPointerCapture(e.pointerId)}catch(err){}
    moveKnob(e.clientX,e.clientY);
  });
  base.addEventListener('pointermove',e=>{
    if(!active||(pid!=null&&e.pointerId!==pid))return;
    e.preventDefault();
    moveKnob(e.clientX,e.clientY);
  });
  ['pointerup','pointercancel','pointerleave'].forEach(n=>base.addEventListener(n,e=>{
    if(pid!=null&&e.pointerId!==pid)return;
    endJoy();
  }));
})();
$('#bj').onpointerdown=e=>{e.preventDefault();keys[' ']=true};
['pointerup','pointercancel','pointerleave'].forEach(n=>$('#bj').addEventListener(n,()=>keys[' ']=false));
$('#bk').onpointerdown=e=>{e.preventDefault();act(0)};
$('#bp').onpointerdown=e=>{e.preventDefault();act(1)};
$('#bf').onpointerdown=()=>{if(!isSv)fly=!fly};
/* Look: sentuh kanan layar (bukan joystick / tombol) */
let lt=null,lookId=null;
const isLookTouch=(x,y)=>{
  const j=$('#joy-wrap'),a=$('#act');
  if(j){const r=j.getBoundingClientRect();if(x>=r.left-8&&x<=r.right+8&&y>=r.top-8&&y<=r.bottom+8)return false}
  if(a){const r=a.getBoundingClientRect();if(x>=r.left-8&&x<=r.right+8&&y>=r.top-8&&y<=r.bottom+8)return false}
  return true;
};
cv.addEventListener('touchstart',e=>{
  for(const t of e.changedTouches){
    if(isLookTouch(t.clientX,t.clientY)){lt=[t.clientX,t.clientY];lookId=t.identifier;break}
  }
},{passive:true});
cv.addEventListener('touchmove',e=>{
  if(lt==null||paused)return;
  let t=null;
  for(const x of e.changedTouches){if(x.identifier===lookId){t=x;break}}
  if(!t)t=e.changedTouches[0];
  const dx=(t.clientX-lt[0])*.007*cam.fov/75,dy=(t.clientY-lt[1])*.007*cam.fov/75;
  if(freeLook){
    flYaw-=dx;
    flPitch=Math.max(-1.1,Math.min(1.2,flPitch-dy));
  }else{
    yaw-=dx;
    pitch=Math.max(-1.55,Math.min(1.55,pitch-dy));
  }
  lt=[t.clientX,t.clientY];
},{passive:true});
cv.addEventListener('touchend',e=>{
  for(const t of e.changedTouches){if(t.identifier===lookId){lt=null;lookId=null}}
},{passive:true});

/* ===== Loop Utama ===== */
let _fpsLast=0;
function loop(t){
  requestAnimationFrame(loop);
  /* Batas FPS (Sodium → Performance) — hemat baterai: 15/30/60/120 */
  const fpsCap=SOD.fpsLimit|0;
  if(fpsCap>0){
    const minGap=1000/fpsCap;
    if(_fpsLast && (t-_fpsLast)<minGap)return;
    /* jaga akurasi: loncat kelipatan interval, jangan drift */
    if(!_fpsLast)_fpsLast=t;
    else _fpsLast+=minGap;
    if(t-_fpsLast>minGap*2)_fpsLast=t; /* pulih jika tab sempat di-background */
  }else{
    _fpsLast=0;
  }
  const dt=Math.min((t-last)/1000,.05);last=t;

  /* Proses memasak di Furnace tetap berjalan */
  if(furState.raw>0){
    furState.prog+=dt*0.35; /* ~3 detik per daging */
    if(furState.prog>=1){
      furState.prog=0;
      furState.raw--;
      furState.cooked++;
      if(!$('#fur').hidden)furUI();
      else msg('Daging di Furnace selesai dimasak!');
    }else if(!$('#fur').hidden){
      $('#fur-bar').style.width=Math.round(furState.prog*100)+'%';
    }
  }

  if(paused||$('#G').hidden)return;

  if(invCD>0)invCD-=dt;

  const inWater=playerInFluid(22);
  const inLava=playerInFluid(23);
  underWater=blockAt(px,py+1.55,pz)===22;

  const f=(keys.w?1:0)-(keys.s?1:0),r=(keys.d?1:0)-(keys.a?1:0);
  const baseSp=inWater?2.6:(keys.shift&&!fly?6:4.3);
  const sp=baseSp*(fly?2:1),l=Math.hypot(f,r)||1,s=Math.sin(yaw),c=Math.cos(yaw);
  const k=Math.min(1,dt*(inWater?6:12));
  vx+=((-s*f+c*r)/l*sp-vx)*k;vz+=((-c*f-s*r)/l*sp-vz)*k;

  if(fly&&!isSv){
    vy=((keys[' ']?1:0)-(keys.shift?1:0))*6;
  }else if(inWater){
    /* Fisika air: tenggelam + berenang (space naik, shift turun) */
    vy-=5.5*dt;
    if(keys[' '])vy+=16*dt;
    if(keys.shift)vy-=10*dt;
    vy=Math.max(-7,Math.min(5.5,vy));
    vx*=(1-1.8*dt);vz*=(1-1.8*dt);
  }else if(inLava){
    vy-=8*dt;
    if(keys[' '])vy+=10*dt;
    vy=Math.max(-5,Math.min(3,vy));
    vx*=(1-2.5*dt);vz*=(1-2.5*dt);
    if(isSv)hurtPlayer(Math.max(1,Math.floor(dt*4)));
  }else{
    vy-=25*dt;
    if(keys[' ']&&ground)vy=8.2;
  }

  let blockedX=false,blockedZ=false;
  let n=px+vx*dt;if(!hit(n,py,pz))px=n;else{blockedX=true;vx=0}
  n=pz+vz*dt;if(!hit(px,py,n))pz=n;else{blockedZ=true;vz=0}

  /* Auto-Jump (tidak di air) */
  if(AUTOJUMP && !fly && !inWater && !inLava && ground && (f||r) && (blockedX||blockedZ)){
    const dx=blockedX?(-s*f+c*r)/l*0.25:0;
    const dz=blockedZ?(-c*f-s*r)/l*0.25:0;
    if(!hit(px+dx,py+1.05,pz+dz)){vy=8.2;ground=false}
  }

  const prevVy=vy;
  n=py+vy*dt;ground=false;
  if(!hit(px,n,pz)){
    py=n;
  }else{
    if(vy<0){
      ground=true;py=Math.floor(py);
      /* Fall damage di mode survival (tidak di air) */
      if(isSv && !inWater && prevVy<-14){
        hurtPlayer(Math.floor((-prevVy-13)*1.5));
      }
    }
    vy=0;
  }
  if(py<-10){py=H;vy=0;if(isSv)hurtPlayer(10)}

  /* Napas di bawah air (Survival) */
  if(underWater){
    airT-=dt;
    if(isSv && airT<=0){airT=0;if(Math.floor(performance.now()/500)%2===0)hurtPlayer(1)}
  }else{
    airT=Math.min(3,airT+dt*2.5);
  }
  /* Overlay biru saat kepala di air */
  const ov=$('#water-fx');
  if(ov)ov.style.opacity=underWater?'1':'0';
  if(window._rtxPoint&&window._rtxPoint.visible){
    window._rtxPoint.position.set(px,py+1.4,pz);
  }
  /* Lampu blok menyala — prioritas lava/torch/glowstone, lalu bijih */
  window._emitScanT=(window._emitScanT||0)-dt;
  if(window._emitLights&&window._emitScanT<=0&&wd){
    window._emitScanT=0.15;
    const sunH=Math.sin(tm*6.2832);
    const night=sunH<0.2;
    const found=[];
    const R=12;
    const x0=Math.max(0,Math.floor(px)-R),x1=Math.min(W-1,Math.floor(px)+R);
    const y0=Math.max(0,Math.floor(py)-R),y1=Math.min(H-1,Math.floor(py)+R);
    const z0=Math.max(0,Math.floor(pz)-R),z1=Math.min(Dp-1,Math.floor(pz)+R);
    for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
      const b=gt(x,y,z);
      if(EMISSIVE_BLOCKS[b]){
        const d2=(x+.5-px)**2+(y+.5-py)**2+(z+.5-pz)**2;
        const strong=!!EMISSIVE_STRONG[b];
        found.push({x:x+.5,y:y+.5,z:z+.5,col:EMISSIVE_BLOCKS[b],d2,b,strong});
      }
    }
    /* strong dulu, lalu terdekat */
    found.sort((a,c)=>(c.strong-a.strong)||(a.d2-c.d2));
    const maxL=window._emitLights.length;
    for(let i=0;i<maxL;i++){
      const L=window._emitLights[i];
      if(i<found.length){
        const e=found[i];
        L.visible=true;
        L.position.set(e.x,e.y,e.z);
        L.color.setHex(e.col);
        if(e.strong){
          const base=e.b===23?2.4:(e.b===38?2.0:1.8);
          L.intensity=(night?1:0.45)*base;
          L.distance=e.b===23?14:(e.b===26?15:12);
        }else{
          /* bijih: hanya terasa malam */
          L.intensity=night?0.55:0.08;
          L.distance=7;
        }
      }else{
        L.visible=false;L.intensity=0;
      }
    }
  }

  /* Mekanik Lapar & Regenerasi Nyawa di Survival */
  if(isSv){
    starveT+=dt*(f||r?1.5:0.5);
    if(starveT>=28){
      starveT=0;
      if(food>0){food--;updateSvHUD()}
      else{hurtPlayer(2)}
    }
    if(food>=16 && hp<20){
      healT+=dt;
      if(healT>=4){healT=0;hp++;updateSvHUD()}
    }
    updateMobs(dt);
  }


const hs=Math.hypot(vx,vz);
  /* Animasi: default aman, atau gaya Fresh Moves jika pack EMF/anim aktif */
  const fm=typeof hasAnimPack==='function'&&hasAnimPack();
  const moving=hs>0.12,running=hs>(fm?3.8:4.5),inAir=!ground&&!fly;
  const sneak=!!keys.shift&&ground&&!running;
  ph+=hs*dt*(running?(fm?3.6:2.8):(fm?2.6:2.2))+(fm&&!moving?dt*1.5:0);
  const walk=Math.sin(ph),walkC=Math.cos(ph);
  const am=Math.min(1,hs/(fm?3.2:4))*(fm?1:0.85);
  let leg=walk*am*(fm?(running?1.25:0.95):1);
  let arm=walk*am*(fm?(running?1.15:0.85):0.9);
  let bodyLean=fm?(moving?am*(running?0.14:0.08):Math.sin(performance.now()/420)*0.03):0;
  let armZ=fm&&running?0.18:(fm&&moving?0.06:0);
  if(inAir){leg=fm?-0.55:-0.25;arm=fm?-0.75:-0.35;bodyLean=fm?-0.12:0}
  if(sneak){leg*=0.5;arm*=0.45;bodyLean=fm?0.4:0.15}
  if(typeof window._atkT!=='number')window._atkT=0;
  let atkArm=0;
  if(window._atkT>0){
    window._atkT=Math.max(0,window._atkT-dt);
    atkArm=-Math.sin((1-window._atkT/(fm?0.34:0.28))*Math.PI)*(fm?1.55:1.2);
  }
  const sw=atkArm||arm;
  window._animFM={leg,arm,atkArm,bodyLean,armZ,walkC,am,fm,bob:fm?Math.abs(walkC)*0.04*am:0};

  

  tp=0;
  const ey=py+1.62;
  const targetY=py+1.1;
  /* samakan freeLook dengan mode 3 */
  if(keys['l'])camMode=3;
  freeLook=(camMode===3);
  pm.position.set(px,py,pz);pm.rotation.y=yaw+Math.PI;
  if(camMode===0){
    /* First person */
    flYaw=0;flPitch=0;
    cam.position.set(px,ey,pz);
    cam.rotation.set(pitch,yaw,0);
    pm.visible=true;cam.layers.disable(1);
  }else if(camMode===1){
    /* Third person depan — kamera di depan, lihat muka */
    const dist=3.4;
    const s=Math.sin(yaw),c=Math.cos(yaw);
    cam.position.set(px-s*dist,targetY+0.35,pz-c*dist);
    cam.lookAt(px,targetY,pz);
    pm.visible=true;cam.layers.enable(1);
  }else if(camMode===2){
    /* Third person belakang — kamera di belakang */
    const dist=3.6;
    const s=Math.sin(yaw),c=Math.cos(yaw);
    cam.position.set(px+s*dist,targetY+0.45,pz+c*dist);
    cam.lookAt(px,targetY,pz);
    pm.visible=true;cam.layers.enable(1);
  }else{
    /* FreeLook orbit */
    const orbitYaw=yaw+flYaw;
    const orbitPitch=Math.max(-1.1,Math.min(1.2,pitch+flPitch));
    const os=Math.sin(orbitYaw),oc=Math.cos(orbitYaw),ocp=Math.cos(orbitPitch),osp=Math.sin(orbitPitch);
    const dist=3.6;
    cam.position.set(px+os*ocp*dist,targetY-osp*dist,pz+oc*ocp*dist);
    cam.lookAt(px,targetY,pz);
    pm.visible=true;cam.layers.enable(1);
  }
  if(parts.ra){
    const A=window._animFM||{leg,arm,atkArm,bodyLean:0,armZ:0,fm:false};
    parts.ra.rotation.set(A.atkArm||A.arm,0,A.armZ||0);
    parts.la.rotation.set(A.atkArm?0:-A.arm,0,-(A.armZ||0)*0.5);
    parts.rl.rotation.set(-A.leg,0,0);
    parts.ll.rotation.set(A.leg,0,0);
    parts.h.rotation.set(-pitch,0,0);
    if(parts.b)parts.b.rotation.set(A.bodyLean||0,0,0);
  }
  /* Tangan first-person */
  if(window._fpHand){
    const showHand=camMode===0;
    window._fpHand.visible=showHand;
    if(showHand){
      const fmOn=window._animFM&&window._animFM.fm;
      const bob=moving?Math.sin(ph*2)*(fmOn?0.02:0.012):Math.sin(performance.now()/500)*0.006;
      const swing=atkArm?atkArm*(fmOn?0.35:0.25):0;
      window._fpHand.rotation.set(0.25+swing, -0.35, 0.1);
      window._fpHand.position.set(0.28, -0.32+bob, -0.45);
    }
  }
  const s2=Math.sin(yaw),c2=Math.cos(yaw),cp=Math.cos(pitch),sp2=Math.sin(pitch);
  tg=ray(px,ey,pz,-s2*cp,sp2,-c2*cp);hl.visible=!!tg;if(tg)hl.position.set(tg.b[0]+.5,tg.b[1]+.5,tg.b[2]+.5);
  env(dt);psh.visible=false;
  ren.render(scene,cam);fr++;dbt+=dt;
  if(dbt>.5){
    adapt(fr/dbt);
    const fpsNow=Math.round(fr/dbt),fpsCap=SOD.fpsLimit|0;
    const capTxt=fpsCap?(' | cap '+fpsCap):' | cap ∞';
    $('#db').textContent=fpsNow+' fps'+capTxt+(isSv?' [SURVIVAL]':' [KREATIF]')+'\nXYZ '+px.toFixed(1)+' '+py.toFixed(1)+' '+pz.toFixed(1)+(fly?'\nTerbang':'')+'\n'+cur().name;
    fr=0;dbt=0;
  }
}

/* ===== Engine loader: CDN cadangan dimuat berurutan =====
   Menghindari beberapa build Three.js saling balapan dan memastikan hanya satu
   engine yang mengisi window.THREE. */
let _minevexThreePromise=null;
function ensureThree(){
  if(window.THREE&&window.THREE.WebGLRenderer)return Promise.resolve(window.THREE);
  if(_minevexThreePromise)return _minevexThreePromise;
  const sources=[
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
    'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js',
    'https://unpkg.com/three@0.128.0/build/three.min.js'
  ];
  _minevexThreePromise=(async()=>{
    const errors=[];
    for(const src of sources){
      try{
        await new Promise((resolve,reject)=>{
          const script=document.createElement('script');
          let settled=false;
          const finish=(fn,value)=>{
            if(settled)return;settled=true;clearTimeout(timer);fn(value);
          };
          const timer=setTimeout(()=>{
            script.remove();finish(reject,new Error('Waktu muat habis: '+src));
          },10000);
          script.src=src;script.async=true;script.crossOrigin='anonymous';
          script.onload=()=>{
            if(window.THREE&&window.THREE.WebGLRenderer)finish(resolve,window.THREE);
            else{script.remove();finish(reject,new Error('File engine tidak valid: '+src))}
          };
          script.onerror=()=>{script.remove();finish(reject,new Error('CDN tidak dapat diakses: '+src))};
          document.head.appendChild(script);
        });
        if(window.THREE&&window.THREE.WebGLRenderer)return window.THREE;
      }catch(err){errors.push(err&&err.message||String(err))}
    }
    throw new Error('Engine 3D tidak berhasil dimuat. Periksa koneksi internet dan dukungan WebGL. '+errors.join(' | '));
  })().catch(err=>{_minevexThreePromise=null;throw err});
  return _minevexThreePromise;
}
function releaseSkin3DPreview(){
  try{
    if(s3PreviewMaterial&&typeof s3PreviewMaterial.dispose==='function')s3PreviewMaterial.dispose();
    if(s3PreviewTexture&&typeof s3PreviewTexture.dispose==='function')s3PreviewTexture.dispose();
    if(s3Ren){
      const oldCanvas=s3Ren.domElement;
      s3Ren.dispose();
      if(typeof s3Ren.forceContextLoss==='function')s3Ren.forceContextLoss();
      if(oldCanvas&&oldCanvas.parentNode)oldCanvas.parentNode.removeChild(oldCanvas);
    }
  }catch(e){}
  s3Ren=null;s3Scene=null;s3Cam=null;s3Group=null;s3Drag=null;
  s3PreviewTexture=null;s3PreviewMaterial=null;
}

$('#pb').onclick=async()=>{
  const playButton=$('#pb');
  if(playButton.disabled)return;
  playButton.disabled=true;
  const playLabel=playButton.textContent;
  playButton.textContent='MEMUAT DUNIA...';
  try{
  await ensureThree();
  releaseSkin3DPreview();
  closeModal();
  if(!ren||!scene||!cam||!wm)init();
  mkPlayer(await skinImg(cur()),cur().slim);
  if(!D.worlds.length){
    D.worlds.push({name:'Dunia Baru',seed:Math.floor(Math.random()*9999)+1,flat:false,sv:false,t:Date.now(),d:null});
    D.ws=0;wui();
  }
  cw=D.worlds[D.ws]||D.worlds[0];
  isSv=!!cw.sv;
  /* Dimensi dunia: world lama 48³, baru 64×64×40 */
  if(cw.W&&cw.Dp&&cw.H)applyWorldDims(cw.W,cw.Dp,cw.H);
  else if(cw.d)applyWorldDims(48,48,32); /* save lama tanpa metadata */
  else applyWorldDims(64,64,40); /* dunia baru diperluas */
  if(sunL){sunL.target.position.set(W/2,H*.4,Dp/2);const sc=sunL.shadow.camera;const shR=Math.max(W,Dp)*.55;sc.left=sc.bottom=-shR;sc.right=sc.top=shR}
  if(scene&&scene.fog){const fd=(SOD&&SOD.fogDistance)||1;scene.fog.near=28*fd*0.6;scene.fog.far=Math.max(70,Math.max(W,Dp)*1.1)*fd}
  wd=cw.d?unrle(cw.d):gen(cw.seed,cw.flat);
  cw.W=W;cw.Dp=Dp;cw.H=H;

  if(isSv){
    if(cw.h && cw.hc){
      cw.h.forEach((v,i)=>HB[i]=v);
      cw.hc.forEach((v,i)=>HBC[i]=v);
    }else{
      /* Starter kit Survival: 1 Furnace & 2 Daging Mentah */
      HB.fill(0);HBC.fill(0);
      HB[0]=15;HBC[0]=1; /* Furnace */
      HB[1]=16;HBC[1]=2; /* Daging Mentah */
    }
    hp=cw.hp!=null?cw.hp:20;
    food=cw.food!=null?cw.food:20;
  }else{
    if(cw.h)cw.h.forEach((v,i)=>HB[i]=v||i+1);
    else for(let i=0;i<9;i++)HB[i]=i+1;
    HBC.fill(1);
  }
  furState=cw.fur||{raw:0,cooked:0,prog:0};
  if(cw.ar&&cw.ar.length===4)cw.ar.forEach((v,i)=>AR[i]=v|0);
  else AR.fill(0);

  tm=cw.tm==null?.2:cw.tm;
  build();
  initSurvivalMobs();
  updateSvHUD();
  updateArmorVisuals();

  if(cw.p){[px,py,pz,yaw,pitch]=cw.p}
  else{const sx=Math.floor(W/2),sz=Math.floor(Dp/2);px=sx+.5;pz=sz+.5;let y=H-1;while(y>0&&!gt(sx,y-1,sz))y--;py=y;yaw=0;pitch=0}
  vx=vy=vz=0;fly=false;tp=false;sel=0;keys={};
  $('#L').hidden=true;$('#G').hidden=false;
  if(ren&&cam){
    const vw=Math.max(1,innerWidth||document.documentElement.clientWidth||360);
    const vh=Math.max(1,innerHeight||document.documentElement.clientHeight||640);
    ren.setSize(vw,vh);
    cam.aspect=vw/vh;
    cam.updateProjectionMatrix();
  }
  hotbar();requestAnimationFrame(hotbar);
  last=performance.now();pause(false);lock();
  if(ren&&scene&&cam)ren.render(scene,cam);
  if(!running){running=true;requestAnimationFrame(loop)}
  }catch(err){
    console.error('[Minevex] Gagal memulai dunia:',err);
    $('#G').hidden=true;$('#L').hidden=false;
    alert('Dunia belum bisa dibuka: '+(err&&err.message?err.message:'terjadi kesalahan saat menyiapkan game'));
  }finally{
    playButton.disabled=false;playButton.textContent=playLabel;
  }
};

/* ===== Mode kamera: First / 3rd depan / 3rd belakang / FreeLook ===== */
const flBtn=$('#flb');
function syncCamModeBtn(){
  if(!flBtn)return;
  const on=camMode>0;
  flBtn.style.borderColor=on?'#52ad36':'';
  flBtn.style.background=on?'#274e1a':'';
  flBtn.title=CAM_MODE_LABELS[camMode]+' (ketuk ganti)';
}
if(flBtn){
  flBtn.onclick=e=>{
    e.stopPropagation();
    if(paused)return;
    camMode=(camMode+1)%4;
    freeLook=camMode===3;
    if(camMode!==3){flYaw=0;flPitch=0}
    syncCamModeBtn();
    msg('Kamera: '+CAM_MODE_LABELS[camMode]);
  };
  syncCamModeBtn();
}

function initSkin3DPreview(){
  const boxEl=$('#skin-3d-box');
  if(!boxEl||!window.THREE)return;
  if(!s3Ren){
    try{s3Ren=new THREE.WebGLRenderer({antialias:false,alpha:true});}
    catch(err){boxEl.textContent='Preview 3D tidak tersedia di browser ini.';return;}
    const rect=boxEl.getBoundingClientRect();
    const sw=Math.max(1,Math.floor(rect.width||140)),sh=Math.max(1,Math.floor(rect.height||224));
    s3Ren.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    s3Ren.setSize(sw,sh,false);
    s3Ren.domElement.style.width='100%';s3Ren.domElement.style.height='100%';s3Ren.domElement.style.display='block';
    s3Ren.domElement.style.touchAction='none';
    s3Scene=new THREE.Scene();
    s3Cam=new THREE.PerspectiveCamera(42,sw/sh,0.1,20);
    s3Cam.position.set(0,1.05,2.65);
    s3Cam.lookAt(0,0.92,0);
    s3Scene.add(new THREE.AmbientLight(0xffffff,1.25));
    s3Group=new THREE.Group();
    s3Scene.add(s3Group);

    const el=s3Ren.domElement;
    el.addEventListener('pointerdown',e=>{
      e.stopPropagation();
      s3Drag=[e.clientX,e.clientY];
      if(el.setPointerCapture)try{el.setPointerCapture(e.pointerId)}catch(err){}
    });
    el.addEventListener('pointermove',e=>{
      if(!s3Drag)return;
      s3Yaw+=(e.clientX-s3Drag[0])*0.015;
      s3Pitch=Math.max(-0.85,Math.min(0.85,s3Pitch+(e.clientY-s3Drag[1])*0.015));
      s3Drag=[e.clientX,e.clientY];
      renderSkin3DFrame();
    });
    el.addEventListener('pointerup',()=>{s3Drag=null});
    el.addEventListener('pointercancel',()=>{s3Drag=null});
  }
  if(!boxEl.contains(s3Ren.domElement)){
    boxEl.innerHTML='';
    boxEl.append(s3Ren.domElement);
  }
}

function renderSkin3DFrame(){
  if(!s3Ren||!s3Group)return;
  s3Group.rotation.y=s3Yaw;
  s3Group.rotation.x=s3Pitch;
  s3Ren.render(s3Scene,s3Cam);
}

function updateSkin3DPreview(img,slim){
  if(!window.THREE||!img)return;
  initSkin3DPreview();
  if(!s3Group)return;
  if(s3PreviewMaterial&&typeof s3PreviewMaterial.dispose==='function')s3PreviewMaterial.dispose();
  if(s3PreviewTexture&&typeof s3PreviewTexture.dispose==='function')s3PreviewTexture.dispose();
  while(s3Group.children.length)s3Group.remove(s3Group.children[0]);
  const tx=new THREE.Texture(img);
  tx.magFilter=tx.minFilter=THREE.NearestFilter;
  tx.needsUpdate=true;
  const mat=new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:0.5,side:THREE.DoubleSide});
  s3PreviewTexture=tx;s3PreviewMaterial=mat;
  const sK=1.8/32;
  const aw=slim?3:4,ax=slim?5.5:6;
  const mkPart=(w,h,d,u,v,ou,ov,x,y,oy)=>{
    const g=new THREE.Group();g.position.set(x*sK,y*sK,0);
    const baseMe=new THREE.Mesh(box(w,h,d,u,v,0),mat);
    baseMe.position.y=oy*sK;
    g.add(baseMe);
    const layerMe=new THREE.Mesh(box(w,h,d,ou,ov,0.65),mat);
    layerMe.position.y=oy*sK;
    g.add(layerMe);
    s3Group.add(g);
  };
  mkPart(8,8,8,0,0,32,0,0,24,4);
  mkPart(8,12,4,16,16,16,32,0,24,-6);
  mkPart(aw,12,4,40,16,40,32,-ax,24,-6);
  mkPart(aw,12,4,32,48,48,48,ax,24,-6);
  mkPart(4,12,4,0,16,0,32,-2,12,-6);
  mkPart(4,12,4,16,48,0,48,2,12,-6);
  s3Group.position.set(0,0.08,0);
  renderSkin3DFrame();
}

const _prevOpenTabForSkin=openTab;
openTab=function(t){
  _prevOpenTabForSkin(t);
  if(t==='skin'){
    const preview=$('#skin-3d-box');
    if(preview)preview.textContent='Memuat preview 3D...';
    ensureThree().then(()=>skinImg(cur())).then(im=>{
      updateSkin3DPreview(im,!!cur().slim);
      requestAnimationFrame(()=>renderSkin3DFrame());
    }).catch(err=>{
      if(preview)preview.textContent='Preview 3D perlu koneksi internet agar engine Three.js dapat dimuat.';
      console.warn('[Minevex] Preview 3D tidak tersedia:',err);
    });
  }
};


/* ===== Minevex JSON Mod Loader ===== */
const MOD_STORAGE_KEY='minevex.mods.v1';
let installedMods=[];
try{
  const saved=JSON.parse(localStorage.getItem(MOD_STORAGE_KEY)||'[]');
  if(Array.isArray(saved))installedMods=saved.filter(m=>m&&typeof m==='object');
}catch(err){console.warn('[Minevex Mods] Data mod tidak dapat dibaca:',err)}
const modEvents=new Map();
const MinevexModAPI={
  version:'1.0.0',
  on(name,callback){
    if(typeof callback!=='function')return;
    if(!modEvents.has(name))modEvents.set(name,new Set());
    modEvents.get(name).add(callback);
  },
  emit(name,payload){
    for(const callback of modEvents.get(name)||[]){
      try{callback(payload)}catch(err){console.error('[Minevex Mods] Event error:',err)}
    }
  },
  log(...args){console.info('[Minevex Mod]',...args)},
  notify(message){
    if(typeof msg==='function')msg(String(message));
    else console.info('[Minevex Mod]',String(message));
  },
  addMenuAction(label,callback){
    const host=document.getElementById('mod-actions');
    if(!host||typeof callback!=='function')return;
    if(host.querySelector('small'))host.innerHTML='';
    const button=document.createElement('button');
    button.type='button';button.className='b';button.textContent=String(label||'Aksi Mod').slice(0,48);
    button.addEventListener('click',()=>{try{callback()}catch(err){console.error('[Minevex Mod] Action error:',err)}});
    host.append(button);
  }
};
window.MinevexModAPI=MinevexModAPI;
function saveInstalledMods(){
  try{localStorage.setItem(MOD_STORAGE_KEY,JSON.stringify(installedMods))}
  catch(err){setModStatus('Penyimpanan penuh: mod tidak dapat disimpan.')}
}
function normalizeModManifest(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('Manifest harus berupa objek JSON.');
  const id=String(raw.id||'').trim();
  if(!/^[a-z0-9][a-z0-9._-]{1,63}$/i.test(id))throw new Error('ID mod harus 2-64 karakter (huruf, angka, . _ -).');
  const code=typeof raw.code==='string'?raw.code:'';
  if(code.length>262144)throw new Error('Kode mod melebihi batas 256 KB.');
  return {
    id,
    name:String(raw.name||id).slice(0,80),
    version:String(raw.version||'1.0.0').slice(0,32),
    author:String(raw.author||'Unknown').slice(0,80),
    description:String(raw.description||'Tidak ada deskripsi.').slice(0,300),
    code,
    enabled:raw.enabled===true
  };
}
function setModStatus(message){const el=document.getElementById('mod-status');if(el)el.textContent=message}
function renderInstalledMods(){
  const host=document.getElementById('mods-list');if(!host)return;
  host.replaceChildren();
  if(!installedMods.length){const empty=document.createElement('small');empty.textContent='Belum ada mod. Impor file JSON atau pasang contoh mod.';host.append(empty);return}
  installedMods.forEach((mod,index)=>{
    const row=document.createElement('div');row.className='row';
    const info=document.createElement('div');
    const title=document.createElement('b');title.textContent=mod.name+' · '+mod.version;
    const detail=document.createElement('small');detail.textContent=mod.description+' — '+mod.author;
    info.append(title,detail);
    const toggle=document.createElement('button');toggle.type='button';toggle.className='b';toggle.textContent=mod.enabled?'Nonaktifkan':'Aktifkan';
    toggle.addEventListener('click',()=>{
      installedMods[index].enabled=!installedMods[index].enabled;
      saveInstalledMods();setModStatus('Status mod diubah. Launcher dimuat ulang untuk menerapkan perubahan.');
      window.location.reload();
    });
    const remove=document.createElement('button');remove.type='button';remove.className='b';remove.textContent='Hapus';
    remove.addEventListener('click',()=>{
      installedMods.splice(index,1);saveInstalledMods();renderInstalledMods();
      setModStatus('Mod dihapus. Muat ulang launcher jika mod sebelumnya sedang aktif.');
    });
    row.append(info,toggle,remove);host.append(row);
  });
}
function installModManifest(raw){
  const mod=normalizeModManifest(raw);
  const existing=installedMods.findIndex(item=>item.id===mod.id);
  if(existing>=0)installedMods[existing]=mod;else installedMods.push(mod);
  saveInstalledMods();renderInstalledMods();
  setModStatus('Mod '+mod.name+' berhasil dipasang. Aktifkan untuk menjalankannya.');
}
const modFile=document.getElementById('mod-file');
if(modFile)modFile.addEventListener('change',async event=>{
  const file=event.target.files&&event.target.files[0];if(!file)return;
  try{installModManifest(JSON.parse(await file.text()))}
  catch(err){setModStatus('Gagal memasang mod: '+(err.message||err))}
  event.target.value='';
});
const modExample=document.getElementById('mod-example');
if(modExample)modExample.addEventListener('click',async()=>{
  try{
    const response=await fetch('./mods/example.json',{cache:'no-store'});
    if(!response.ok)throw new Error('File contoh tidak ditemukan.');
    installModManifest(await response.json());
  }catch(err){setModStatus('Gagal memuat contoh mod: '+(err.message||err))}
});
renderInstalledMods();
for(const mod of installedMods.filter(item=>item.enabled&&typeof item.code==='string')){
  try{
    const runMod=new Function('api','mod','"use strict";\n'+mod.code);
    runMod(MinevexModAPI,Object.freeze({id:mod.id,name:mod.name,version:mod.version,author:mod.author}));
    console.info('[Minevex Mods] Aktif:',mod.id);
  }catch(err){console.error('[Minevex Mods] Gagal menjalankan '+mod.id+':',err)}
}
MinevexModAPI.emit('ready',{game:'Minevex'});
