/* Each island is drawn on a small pixel grid, then enlarged with crisp edges. */
(() => {
  const outlines = '#29364b';
  function draw(canvas) {
    const c = canvas.getContext('2d');
    if (!c) return;
    function poly(points, color) {
      c.fillStyle=color;
      c.beginPath();
      points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
      c.closePath(); c.fill();
    }
    function box(x,y,w,h,color) { c.fillStyle=color; c.fillRect(x,y,w,h); }
    function ellipse(x,y,rx,ry,color) {
      c.fillStyle=color; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,2*Math.PI); c.fill();
    }
    function tree(x,y,s) {
      c.save(); c.translate(x,y); c.scale(s,s);
      box(-1,-5,3,7,'#724d45');
      poly([[-8,-3],[0,-19],[8,-3]],'#266762');
      poly([[-6,-9],[0,-22],[6,-9]],'#4e9774');
      poly([[-4,-13],[0,-24],[4,-13]],'#8ac78a'); c.restore();
    }
    function gem(x,y,s,col) {
      c.save(); c.translate(x,y); c.scale(s,s);
      poly([[-7,-1],[-9,-17],[-2,-28],[6,-22],[8,-5],[2,0]],col[1]);
      poly([[-9,-17],[-2,-28],[0,-18],[-3,-4],[-7,-1]],col[0]);
      poly([[0,-18],[6,-22],[8,-5],[2,0]],col[2]); c.restore();
    }
    function tower(x,y,h) {
      box(x-6,y-h,12,h,'#f3d9b2'); box(x+2,y-h,4,h,'#c8958a');
      poly([[x-9,y-h],[x,y-h-15],[x+9,y-h]],'#9c506d');
      poly([[x-9,y-h],[x,y-h-15],[x+2,y-h]],'#ea8185');
      box(x-1,y-h+5,3,5,'#505779');
    }
    function island(kind,x,y,s) {
      c.save(); c.translate(x,y); c.scale(s,s);
      const moon=kind==='space',tea=kind==='tea';
      const top=moon?'#aaa1be':tea?'#a2abaa':'#85b789';
      poly([[-46,1],[-28,-11],[8,-16],[39,-8],[49,1],[32,13],[1,19],[-31,14]],top);
      poly([[-46,1],[-31,11],[1,16],[32,11],[49,1],[43,15],[29,19],[15,26],[-8,29],[-26,22],[-37,18]],moon?'#756c91':'#987567');
      poly([[-46,1],[-31,11],[1,16],[-8,29],[-26,22],[-37,18]],moon?'#797799':'#b68a72');
      poly([[-38,6],[-14,12],[5,12],[33,7],[49,1],[38,11],[7,19],[-18,16],[-36,11]],moon?'#beb2c8':tea?'#89bca2':'#69a381');
      for(const [a,b] of [[-25,17],[-18,21],[14,20],[28,14]]) box(a,b,3,2,'#766874');
      if(kind==='crystals') {
        tree(-29,-1,.69);tree(26,-2,.76);tree(33,2,.48);
        gem(-12,5,.82,['#d5a4ec','#a071c3','#7c58ac']);
        gem(0,5,1.35,['#abf9ef','#63c7cc','#4487aa']);
        gem(13,8,.75,['#edc3ff','#c38bd8','#9469ba']);
        box(-25,7,3,2,'#f8deb4');box(21,7,3,2,'#f8deb4');
      } else if (moon) {
        ellipse(-24,1,7,2,'#887f9e');ellipse(24,5,6,2,'#8e829f');
        c.save(); c.translate(0,-8); c.rotate(.31);
        poly([[-6,8],[-14,16],[-12,0],[-5,-8]],'#db786a');poly([[6,8],[14,16],[12,0],[5,-8]],'#ca6965');
        poly([[-6,8],[0,24],[6,8]],'#f5a668');poly([[-3,8],[0,18],[3,8]],'#fff0a0');
        poly([[-6,9],[-8,-8],[-6,-23],[0,-30],[6,-23],[8,-8],[6,9]],'#eee4cd');
        poly([[-6,-22],[0,-31],[6,-22]],'#ed8572');ellipse(0,-10,5,5,'#4e677a');ellipse(-1,-11,3,3,'#9de2de');
        box(-6,5,12,4,'#64798a');c.restore();
      } else if(kind==='kingdom') {
        tree(-31,0,.7);tree(29,1,.85);
        tower(-13,0,19);tower(1,-2,31);tower(15,1,18);
        box(-14,-10,30,14,'#e3bea6');for(let i=-14;i<16;i+=6)box(i,-13,4,5,'#e6c6b1');
        ellipse(1,2,4,6,outlines);box(-3,1,8,4,outlines);
        box(1,-54,1,13,'#796376');poly([[2,-54],[12,-51],[2,-48]],'#f5bc62');
      } else {
        poly([[-27,3],[1,-3],[28,3],[4,10]],'#baa1bb');
        ellipse(1,2,19,4,'#f3ceb6');ellipse(3,-10,16,11,'#cc8d9c');
        poly([[-12,-11],[-25,-18],[-19,-7],[-9,-2]],'#edb2ac');
        c.strokeStyle='#e2b0ab';c.lineWidth=3;c.beginPath();c.ellipse(17,-13,7,6,0,0,2*Math.PI);c.stroke();
        ellipse(2,-13,13,9,'#edb0aa');ellipse(2,-20,10,3,'#f9d1b3');box(0,-25,4,4,'#ffd77d');
        for(const [a,b] of [[-22,-27],[-14,-35],[19,-31]]) {box(a,b,1,5,'#f7d989');box(a-2,b+2,5,1,'#f7d989');}
      }
      c.restore();
    }
    if (canvas.dataset.world) {
      island(canvas.dataset.world,64,61,.96);
      return;
    }
    let seed=728;
    function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
    for(let i=0;i<105;i++) {
      const x=Math.floor(random()*384),y=Math.floor(random()*224);
      const color=i%4?'#699caa':'#f3dfa0';box(x,y,1,1,color);
      if (i%16===0) {box(x-2,y,5,1,color);box(x,y-2,1,5,color);}
    }
    c.strokeStyle='#94b9b3'; c.lineWidth=1; c.setLineDash([2,4]);
    c.beginPath();c.moveTo(51,109);c.bezierCurveTo(93,39,132,161,182,117);c.bezierCurveTo(228,70,226,42,283,57);c.bezierCurveTo(343,73,342,132,290,157);c.bezierCurveTo(250,198,168,181,143,172);c.stroke();
    c.setLineDash([]);
    island('space',266,56,.85);island('crystals',66,108,.97);island('kingdom',167,122,1.23);island('tea',289,166,.82);
  }
  document.querySelectorAll('canvas').forEach(draw);
})();
