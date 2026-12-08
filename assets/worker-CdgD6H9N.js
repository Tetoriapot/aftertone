const e=`切り絵・減色`,t=`ピクセレート`,n=`絵画・描画`,r=`映像・写真`,i=`質感・立体`,a=Object.keys({cutout:{label:`切り絵`,group:e,options:{colors:`色面の数`,size:`輪郭の単純化`}},reduce:{label:`減色`,group:e,options:{colors:`色数`}},square:{label:`正方形`,group:t,options:{size:`ブロックの大きさ`}},hex:{label:`六角形`,group:t,options:{size:`ブロックの大きさ`}},triangle:{label:`三角形`,group:t,options:{size:`ブロックの大きさ`}},bubbles:{label:`モザイクバブル`,group:t,options:{size:`泡の大きさ`}},oil:{label:`油絵風`,group:n,options:{size:`筆の太さ`}},watercolor:{label:`水彩風`,group:n,options:{size:`にじみ幅`}},sumi:{label:`水墨画風`,group:n,options:{size:`墨のにじみ`}},pencil:{label:`鉛筆スケッチ`,group:n,options:{size:`線の太さ`}},grayscalePencil:{label:`鉛筆グレースケール`,group:n,options:{size:`線の太さ`}},line:{label:`線画`,group:n,options:{size:`線の太さ`}},chalk:{label:`チョークスケッチ`,group:n,options:{size:`チョークの太さ`}},marker:{label:`マーカー`,group:n,options:{size:`ペン幅`,angle:`筆の角度`}},brush:{label:`ペイントブラシ`,group:n,options:{size:`筆の太さ`,angle:`筆の角度`}},strokes:{label:`ペイントストローク`,group:n,options:{size:`筆跡の長さ`,angle:`筆の角度`}},pastel:{label:`パステル`,group:n,options:{size:`ぼかし幅`}},sponge:{label:`水彩スポンジ`,group:n,options:{size:`スポンジの粒度`}},etching:{label:`クロスハッチ`,group:n,options:{size:`線の間隔`,angle:`線の角度`}},photocopy:{label:`コピー`,group:n,options:{size:`細部の強調`}},cinematic:{label:`シネマティック`,group:r,options:{size:`色調の強さ`}},rgbShift:{label:`RGBずらし`,group:r,options:{size:`ずらす幅`,angle:`ずらす方向`}},scratch:{label:`引っ掻き`,group:r,options:{size:`傷の密度`,angle:`傷の角度`}},grainFilm:{label:`フィルム粒子`,group:r,options:{size:`粒子の大きさ`}},diffuse:{label:`光彩拡散`,group:r,options:{size:`光の広がり`}},glowEdges:{label:`光彩の輪郭`,group:r,options:{size:`輪郭の太さ`}},lightScreen:{label:`ライトスクリーン`,group:r,options:{size:`格子の大きさ`}},softBlur:{label:`ぼかし`,group:r,options:{size:`ぼかし半径`}},emboss:{label:`立体（エンボス）`,group:i,options:{size:`彫りの深さ`,angle:`光の方向`}},glass:{label:`ガラス`,group:i,options:{size:`ガラス片の大きさ`}},cement:{label:`セメント`,group:i,options:{size:`ひびの間隔`}},plastic:{label:`ラップフィルム`,group:i,options:{size:`光沢の幅`}},canvas:{label:`布目`,group:i,options:{size:`織り目の大きさ`,angle:`織り目の角度`}}});function o(e){return e?.style===`cutout`||e?.style===`reduce`}function s(e,t,n,r){let i=e%t;i>0&&r(e-1),i+1<t&&r(e+1),e>=t&&r(e-t),e+t<n&&r(e+t)}function c({width:e,labels:t},n){if(n<=1)return;let r=new Int32Array(t.length).fill(-1),i=new Int32Array(t.length),a=[],o=[],c=0;for(let n=0;n<t.length;n++){let l=t[n];if(l===255||r[n]!==-1)continue;let u=a.length;a.push(c),o.push(l),i[c++]=n,r[n]=u;let d=e=>{r[e]===-1&&t[e]===l&&(r[e]=u,i[c++]=e)};for(let n=a[u];n<c;n++)s(i[n],e,t.length,d)}a.push(c);let l=o.map((e,t)=>t),u=e=>a[e+1]-a[e];for(let c=0;c<o.length;c++){if(u(c)>=n)continue;let o=/* @__PURE__ */ new Map,d=e=>{let t=r[e];t<0||u(t)<u(c)||u(t)===u(c)&&t>=c||o.set(t,(o.get(t)??0)+1)};for(let n=a[c];n<a[c+1];n++)s(i[n],e,t.length,d);let f=0;for(let[e,t]of o)(t>f||t===f&&u(e)>u(l[c]))&&(l[c]=e,f=t)}for(let e=0;e<o.length;e++){if(l[e]===e)continue;let n=e;for(;l[n]!==n;)l[n]=l[l[n]],n=l[n];for(let r=a[e];r<a[e+1];r++)t[i[r]]=o[n]}}function l(e,t,n){let r=new Uint8Array(e.length),i=e.length-1;r[0]=r[i]=1;let a=[0,i];for(;a.length;){let i=a.pop(),o=a.pop(),s=e[o]%t,c=Math.floor(e[o]/t),l=e[i]%t-s,u=Math.floor(e[i]/t)-c,d=l*l+u*u,f=-1,p=n*n;for(let n=o+1;n<i;n++){let r=e[n]%t-s,i=Math.floor(e[n]/t)-c,a=d?Math.max(0,Math.min(1,(r*l+i*u)/d)):0,o=(r-a*l)**2+(i-a*u)**2;o>p&&(p=o,f=n)}f>=0&&(r[f]=1,a.push(o,f,f,i))}return e.filter((e,t)=>r[t])}function u({width:e,height:t,labels:n},r,i){let a=e+1,o=new Uint8Array(a*(t+1));for(let r=0;r<t;r++)for(let t=0;t<e;t++){let i=r*e+t,s=r*a+t;t&&n[i]!==n[i-1]&&(o[s]|=2,o[s+a]|=8),r&&n[i]!==n[i-e]&&(o[s]|=1,o[s+1]|=4)}let s=o.slice(),c=/* @__PURE__ */ new Set([5,10,9,3,12,6]),u=[1,a,-1,-a];function d(t,d){let f=Math.floor(t/a)*e+t%a,p=d===1?[f-e,f]:d===2?[f,f-1]:d===4?[f-1,f-e-1]:[f-e-1,f-e],m=[t],h=t;do{let e=31-Math.clz32(d);s[h]&=~d,h+=u[e],s[h]&=~(1<<(e+2)%4),m.push(h),d=s[h]&-s[h]}while(h!==t&&c.has(o[h])&&d);let g=l(m,a,r);for(let e=1;e<g.length;e++)i(g[e-1],g[e],n[p[0]],n[p[1]])}for(let e=0;e<o.length;e++)if(s[e]&&!c.has(o[e]))for(;s[e];)d(e,s[e]&-s[e]);for(let e=0;e<s.length;e++)s[e]&&d(e,s[e]&-s[e])}function d(e,t,n,r,i){let a=Math.log2(32/r)/4,o=Math.max(e.width,e.height),s=(o*(.0015+.013*a**2+i*(.003+.012*a)))**2;c(e,Math.min(s,e.width*e.height*.012));let l=o*(45e-5+i*.007+a**2*(.006+.009*i)),d=Array.from({length:n},()=>[]),f=e.width+1,p=t/e.width,m=n/e.height;u(e,l,(e,t,n,r)=>{let i=Math.floor(e/f)*m,a=Math.floor(t/f)*m;if(i===a)return;let o=a>i,s=o?i:a,c=o?a:i,l=Math.ceil(s-.5),u=Math.ceil(c-.5);if(l>=u)return;let h=e%f*p,g=t%f*p,_=(g-h)/(a-i);d[l].push({x:(o?h:g)+(l+.5-s)*_,slope:_,end:u,east:o?n:r,west:o?r:n})});let h=new Uint8Array(t*n),g=/* @__PURE__ */ new Int32Array(256),_=[];for(let r=0;r<n;r++){_=_.filter(e=>e.end>r).concat(d[r]),_.sort((e,t)=>e.x-t.x);let n=e.labels[Math.floor((r+.5)/m)*e.width],i=0;g.fill(0),g[n]=1;let a=r*t;for(let e of _){let r=Math.max(0,Math.min(t,Math.ceil(e.x-.5)));h.fill(n,a+i,a+r),g[e.west]--,g[e.east]++,g[e.east]>0?n=e.east:g[n]<=0&&(n=g.findIndex(e=>e>0)),i=r,e.x+=e.slope}h.fill(n,a+i,a+t)}return h}const f=[.3,.55,.15];function p(e,t,n,r){let i=0,a=1/0;for(let o=0;o<r.length;o++){let s=r[o],c=f[0]*(e-s[0])**2+f[1]*(t-s[1])**2+f[2]*(n-s[2])**2;c<a&&(i=o,a=c)}return i}function m({data:e,width:t,height:n}){let r=/* @__PURE__ */ new Map,i=Math.max(1,Math.ceil(Math.sqrt(t*n/65536)));function a(t){let n=e[t+3];if(!n)return;let i=e[t],a=e[t+1],o=e[t+2],s=(i>>3)*1024+(a>>3)*32+(o>>3),c=r.get(s)??{color:[0,0,0],weight:0};c.weight+=n,c.color[0]+=i*n,c.color[1]+=a*n,c.color[2]+=o*n,r.set(s,c)}for(let e=Math.min(n-1,i>>1);e<n;e+=i)for(let n=Math.min(t-1,i>>1);n<t;n+=i)a((e*t+n)*4);if(!r.size&&i>1)for(let t=0;t<e.length;t+=4)a(t);if(!r.size)return[{color:[0,0,0],weight:1}];for(let e of r.values())for(let t=0;t<3;t++)e.color[t]/=e.weight;return[...r.values()]}function h(e){let t=0,n=[0,0,0],r=[0,0,0];for(let i of e){t+=i.weight;for(let e=0;e<3;e++)n[e]+=i.color[e]*i.weight,r[e]+=i.color[e]**2*i.weight}let i=n.map(e=>e/t),a=r.map((e,t)=>Math.max(0,e-n[t]*i[t])*f[t]),o=e.length>1?Math.max(...a):0;return{bins:e,center:i,axis:a.indexOf(Math.max(...a)),score:o,weight:t}}function g(e,t){let n=m(e),r=[h(n)];for(;r.length<t;){let e=r.reduce((e,t)=>t.score>e.score?t:e);if(!e.score)break;e.bins.sort((t,n)=>t.color[e.axis]-n.color[e.axis]);let t=0,n=0;do n+=e.bins[t++].weight;while(t<e.bins.length-1&&n<e.weight*.5);r.splice(r.indexOf(e),1,h(e.bins.slice(0,t)),h(e.bins.slice(t)))}let i=r.map(e=>e.center);for(let e=0;e<3;e++){let e=i.map(()=>[0,0,0,0]);for(let t of n){let n=e[p(...t.color,i)];n[3]+=t.weight;for(let e=0;e<3;e++)n[e]+=t.weight*t.color[e]}i=e.map((e,t)=>e[3]?[e[0]/e[3],e[1]/e[3],e[2]/e[3]]:i[t])}return i.map(e=>e.map(Math.round))}function _(e,t){let n=g(e,t.colors);if(t.style===`reduce`)return{colors:n,width:1,height:1,labels:/* @__PURE__ */ new Uint8Array(1)};let{width:r,height:i,data:a}=e,o=176+Math.round(352*(1-t.size/101)**2),s=Math.min(1,o/Math.max(r,i)),c=Math.max(1,Math.round(r*s)),l=Math.max(1,Math.round(i*s)),u=new Uint8Array(c*l),f=new Uint8Array(u.length);for(let e=0;e<l;e++)for(let t=0;t<c;t++){let o=0,s=0,d=0,m=0;for(let n=0;n<4;n++)for(let u=0;u<4;u++){let f=Math.floor((t+(u+.5)/4)*r/c),p=4*(Math.floor((e+(n+.5)/4)*i/l)*r+f),h=a[p+3];o+=a[p]*h,s+=a[p+1]*h,d+=a[p+2]*h,m+=h}let h=e*c+t;f[h]=Math.round(m/16),m&&(u[h]=p(o/m,s/m,d/m,n))}let m=new Float32Array(n.length);for(let e=0;e<1+Math.floor(t.size/25);e++){let e=u.slice();for(let t=0;t<l;t++)for(let r=0;r<c;r++){let i=t*c+r;m.fill(0),m[u[i]]=f[i]*1.25;for(let e=Math.max(0,t-1);e<=Math.min(l-1,t+1);e++)for(let n=Math.max(0,r-1);n<=Math.min(c-1,r+1);n++){let i=e*c+n;m[u[i]]+=f[i]*(n===r||e===t?1:.7)}let a=u[i];for(let e=0;e<n.length;e++)m[e]>m[a]&&(a=e);e[i]=a}u=e}for(let e=0;e<u.length;e++)f[e]||(u[e]=255);return{colors:n,width:r,height:i,labels:d({width:c,height:l,labels:u},r,i,t.colors,t.size/100)}}function v(e,t,n,r,i,a){return t.style===`cutout`&&e.labels[a]!==255?e.labels[a]:p(n,r,i,e.colors)}const y=e=>Math.min(1,Math.max(0,e)),b=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,x=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function S(e,t,n){let r=Math.imul(e+1,1597334677)^Math.imul(t+1,3812015801)^n;return r=Math.imul(r^r>>>16,2246822507),((r^r>>>13)>>>0)/4294967296-.5}function C(e,t,n,r,i,a){let o=r.params,s=r.strength/100,c=2**(o.exposure||0),l=(o.brightness||0)/160,u=2**((o.contrast||0)/70),d=1+(o.saturation||0)/100,f=(o.temperature||0)*.0015,p=(o.fade||0)*.002,m=(o.grain||0)*.003,h=(o.vignette||0)*.008,g=(o.shadows||0)*.003,_=(o.highlights||0)*.003,v=Array.from({length:256},(e,t)=>c===1?t/255:x(b(t/255)*c));for(let o=i*4;o<a*4;o+=4){let i=o/4,a=i%t,c=Math.floor(i/t),b=(a+.5)/t,x=(c+.5)/n,C=v[e[o]]+f,w=v[e[o+1]],T=v[e[o+2]]-f,E=C*.2126+w*.7152+T*.0722,D=l+g*(1-y(E))**3+_*y(E)**3,O=1-h*Math.min(1,((b-.5)**2+(x-.5)**2)*2),k=m?S(Math.floor(b*2048),Math.floor(x*2048*n/t),r.seed)*m:0,A=e=>(((E+(e-E)*d+D-.5)*u+.5)*(1-p)+p*.7+k)*O;C=A(C),w=A(w),T=A(T),e[o]+=(y(C)*255-e[o])*s,e[o+1]+=(y(w)*255-e[o+1])*s,e[o+2]+=(y(T)*255-e[o+2])*s}}async function w(e,t,n=!1){for(let r of t){if(!r.enabled||r.strength===0||!r.art&&!Object.values(r.params).some(Boolean))continue;let t=e.width*e.height,i=n?131072:t,a=r.art;if(a&&!o(a))throw Error(`このアート効果を使うにはWebGL 2対応のブラウザが必要です。`);let s=a?_(e,a):void 0,c=a?{...r,strength:100}:r;for(let o=0;o<t;o+=i){let l=Math.min(t,o+i),u=s&&r.strength<100?e.data.slice(o*4,l*4):void 0;if(s&&a)for(let t=o;t<l;t++){let n=t*4,r=e.data,i=v(s,a,r[n],r[n+1],r[n+2],t);r.set(s.colors[i],n)}if((!a||Object.values(r.params).some(Boolean))&&C(e.data,e.width,e.height,c,o,l),u)for(let t=o*4;t<l*4;t++){let n=u[t-o*4];e.data[t]=n+(e.data[t]-n)*r.strength/100}n&&await new Promise(e=>setTimeout(e,0))}}return e}const T=[[`Red`,`赤`,0],[`Orange`,`橙`,30],[`Yellow`,`黄`,60],[`Green`,`緑`,120],[`Cyan`,`シアン`,180],[`Blue`,`青`,240],[`Purple`,`紫`,270],[`Magenta`,`マゼンタ`,300]],E=[`rgb`,`red`,`green`,`blue`];function D(e){let t=/* @__PURE__ */ new Uint8Array(1024);for(let n=0;n<256;n++){let r=n/255*4,i=Math.min(3,Math.floor(r));E.forEach((a,o)=>t[n*4+o]=Math.round(255*(e[a][i]+(e[a][i+1]-e[a][i])*(r-i))))}return t}const O=[];function k(e,t,n,r=-100,i=100,a=0,o=1){O.push({key:e,label:t,group:n,min:r,max:i,initial:a,step:o})}k(`exposure`,`露出`,`基本補正`,-4,4,0,.05),k(`brightness`,`明るさ`,`基本補正`),k(`contrast`,`コントラスト`,`基本補正`),k(`highlights`,`ハイライト`,`基本補正`),k(`shadows`,`シャドウ`,`基本補正`),k(`saturation`,`彩度`,`カラー`),k(`temperature`,`色温度`,`カラー`),k(`fade`,`退色`,`フィルム`,0),k(`grain`,`粒子`,`フィルム`,0),k(`vignette`,`周辺減光`,`レンズ`,0),k(`vibrance`,`自然な彩度`,`カラー`),k(`gamma`,`ガンマ`,`基本補正`),k(`white`,`白レベル`,`基本補正`),k(`black`,`黒レベル`,`基本補正`),k(`tint`,`色かぶり`,`カラー`),k(`hue`,`色相`,`カラー`,-180,180);for(let[e,t]of[[`red`,`赤`],[`green`,`緑`],[`blue`,`青`]])k(e,t+`ゲイン`,`カラー`);for(let[e,t]of[[`sharp`,`シャープ`],[`clarity`,`明瞭度`],[`blur`,`ぼかし`],[`denoise`,`ノイズ除去`]])k(e,t,`質感`,0);k(`grainSize`,`粒径`,`フィルム`,1,12,1),k(`scratches`,`傷`,`フィルム`,0),k(`dust`,`埃`,`フィルム`,0),k(`filmFade`,`フィルム退色`,`フィルム`,0);for(let[e,t]of[[`bloom`,`ブルーム`],[`threshold`,`ブルーム閾値`],[`radius`,`ブルーム半径`],[`glow`,`グロー`],[`halation`,`ハレーション`],[`leak`,`光漏れ`],[`leakX`,`光漏れの位置`],[`leakHue`,`光漏れの色`]])k(e,t,`光`,0,100,e===`threshold`?65:e===`radius`?25:0);k(`vRadius`,`周辺減光の半径`,`レンズ`,0,100,50),k(`vSoft`,`周辺減光のぼかし`,`レンズ`,0,100,50),k(`aberration`,`色収差`,`レンズ`,0),k(`soft`,`ソフトフォーカス`,`レンズ`,0);for(let[e,t]of[[`dots`,`網点`],[`riso`,`リソグラフ`],[`scan`,`走査線`],[`vhs`,`VHS`],[`glitch`,`グリッチ`],[`binary`,`二値化`],[`poster`,`階調化`],[`invert`,`色反転`],[`mosaic`,`モザイク`],[`duo`,`デュオトーン`],[`gradient`,`グラデーションマップ`]])k(e,t,`印刷・特殊`,0);for(let[e,t]of T)k(`h`+e,t+`の色相`,`色別HSL`,-180,180),k(`s`+e,t+`の彩度`,`色別HSL`),k(`l`+e,t+`の明度`,`色別HSL`);function A(e){return e instanceof Error?e.message:`処理に失敗しました。画像と設定を確認してください。`}const j=`
 if(hasHsl==1){
 vec3 h=toHsl(clamp(c,0.,1.));float deg=h.x*360.;vec3 adj=vec3(0.);
 ${T.map(([e,,t],n)=>{let[r,,i]=T[(n+1)%8];return`if(deg>=`+t+`.&&deg<`+(i||360)+`.){float f=(deg-`+t+`.)/`+((i||360)-t)+`.;adj=mix(vec3(p_h`+e+`,p_s`+e+`,p_l`+e+`),vec3(p_h`+r+`,p_s`+r+`,p_l`+r+`),f);}`}).join(`
`)}
 h.x=fract(h.x+adj.x/360.);h.y=clamp(h.y*(1.+adj.y*.01),0.,1.);h.z=clamp(h.z+adj.z*.005*h.y,0.,1.);c=fromHsl(h);}
 if(useCurves==1){
 c=clamp(c,0.,1.);ivec3 idx=ivec3(round(c*255.));
 c=vec3(texelFetch(curves,ivec2(idx.r,0),0).r,texelFetch(curves,ivec2(idx.g,0),0).r,texelFetch(curves,ivec2(idx.b,0),0).r);
 idx=ivec3(round(c*255.));c=vec3(texelFetch(curves,ivec2(idx.r,0),0).g,texelFetch(curves,ivec2(idx.g,0),0).b,texelFetch(curves,ivec2(idx.b,0),0).a);}
 if(useLut==1)c=lookupCube(c);
`;function M(e,t,n){let r=Math.min(1,1024/Math.max(t,n)),i=Math.max(1,Math.round(t*r)),a=Math.max(1,Math.round(n*r)),o=typeof OffscreenCanvas==`function`?new OffscreenCanvas(i,a):document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`);s.fillStyle=`#000`,s.fillRect(0,0,i,a),s.fillStyle=s.strokeStyle=`#fff`,s.lineCap=s.lineJoin=`round`;for(let t of e.strokes){s.lineWidth=2*t.radius*i;let[e,n]=t.points[0];s.beginPath(),s.arc(e*i,n*a,t.radius*i,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(e*i,n*a);for(let e of t.points)s.lineTo(e[0]*i,e[1]*a);s.stroke()}let c=s.getImageData(0,0,i,a);return o.width=o.height=1,c}function N(e,t){let n=[],r=(t,r,i=!1)=>{let a=n[t]??=e.createTexture();e.activeTexture(e.TEXTURE0+t),e.bindTexture(r,a);for(let t of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(r,t,i?e.LINEAR:e.NEAREST);for(let t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(r,t,e.CLAMP_TO_EDGE)};return{apply(n,i,a){e.uniform1i(t(`hasHsl`),+!!T.some(([e])=>n.params[`h`+e]||n.params[`s`+e]||n.params[`l`+e])),r(1,e.TEXTURE_2D),e.uniform1i(t(`curves`),1),e.uniform1i(t(`useCurves`),+!!n.curves),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,n.curves?256:1,1,0,e.RGBA,e.UNSIGNED_BYTE,n.curves?D(n.curves):null),r(2,e.TEXTURE_3D),e.uniform1i(t(`cube`),2),e.uniform1i(t(`useLut`),+!!n.lut);let o=n.lut,s=o?.size??1;e.texImage3D(e.TEXTURE_3D,0,e.RGBA32F,s,s,s,0,e.RGBA,e.FLOAT,o?Float32Array.from({length:s**3*4},(e,t)=>t%4==3?1:o.values[Math.floor(t/4)*3+t%4]):null),o&&(e.uniform1i(t(`cubeSize`),s),e.uniform3fv(t(`domainMin`),o.min),e.uniform3fv(t(`domainMax`),o.max)),r(3,e.TEXTURE_2D,!0),e.uniform1i(t(`brush`),3);let c=n.mask,l=c?.kind===`brush`?M(c,i,a):null;e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,l?.width??1,l?.height??1,0,e.RGBA,e.UNSIGNED_BYTE,l?new Uint8Array(l.data.buffer):null),e.uniform1i(t(`maskKind`),c?.kind===`brush`?3:c?.kind===`radial`?2:+(c?.kind===`linear`)),c&&c.kind!==`brush`&&(e.uniform4f(t(`maskParams`),c.x,c.y,c.radius,c.softness),e.uniform1f(t(`maskAngle`),c.angle*Math.PI/180)),e.activeTexture(e.TEXTURE0)},dispose(){n.forEach(t=>e.deleteTexture(t)),e.activeTexture(e.TEXTURE0)}}}const P=`
uniform int mode, colorCount;
uniform float amount, angle;
uniform vec3 palette[32];
uniform highp usampler2D regions;
${a.map((e,t)=>`#define ART_`+e+` `+(t+1)).join(`
`)}
`;function F(e,t,n,r){let i=n=>e.getUniformLocation(t,n);e.uniform1i(i(`mode`),a.indexOf(n.style)+1),e.uniform1f(i(`amount`),n.size/100),e.uniform1f(i(`angle`),n.angle*Math.PI/180),e.uniform1i(i(`colorCount`),r?.colors.length??0),r&&e.uniform3fv(i(`palette[0]`),r.colors.flat().map(e=>e/255)),e.uniform1i(i(`regions`),5)}const I=O.map(e=>e.key),L=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D src;
uniform vec2 size,tileSize,origin;
uniform uint seed;
out vec4 color;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float hash(ivec2 xy){
 uint h=(uint(xy.x+1)*1597334677u)^(uint(xy.y+1)*3812015801u)^seed;
 h=(h^(h>>16))*2246822507u;return float(h^(h>>13))/4294967296.;
}
vec4 sampleAt(vec2 uv){vec2 pixel=clamp(uv*size,vec2(.5),size-.5);return texture(src,(pixel-origin)/tileSize);}
vec3 neighbor(vec2 uv,vec3 fallback){vec4 a=sampleAt(uv);return mix(fallback,a.rgb,a.a);}
vec3 localMean(vec2 uv,vec2 radius,vec3 c){
 vec3 sum=c*4.;
 for(int i=0;i<8;i++){float angle=float(i)*.785398;sum+=neighbor(uv+vec2(cos(angle),sin(angle))*radius,c);}
 return sum/12.;
}
vec3 wheel(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
vec3 toHsl(vec3 c){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),d=mx-mn;
 float l=(mx+mn)*.5;float h=0.;
 if(d>0.){if(mx==c.r)h=(c.g-c.b)/d;else if(mx==c.g)h=2.+(c.b-c.r)/d;else h=4.+(c.r-c.g)/d;}
 return vec3(fract(h/6.),d==0.?0.:d/max(.000001,1.-abs(2.*l-1.)),l);}
vec3 fromHsl(vec3 h){return h.z+(wheel(h.x)-.5)*(1.-abs(2.*h.z-1.))*h.y;}
vec3 linearize(vec3 c){return mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,lessThanEqual(c,vec3(.04045)));}
vec3 encodeRGB(vec3 c){return mix(1.055*pow(c,vec3(1./2.4))-.055,12.92*c,lessThanEqual(c,vec3(.0031308)));}
`,R=`${L}
uniform highp sampler2D blendSrc;
uniform float strength;
uniform float values[${I.length}];
${I.map((e,t)=>`#define p_`+e+` values[`+t+`]`).join(`
`)}

uniform int useCurves,useLut,maskKind,hasHsl;
uniform sampler2D curves,brush;
uniform highp sampler3D cube;
uniform vec3 domainMin,domainMax;
uniform int cubeSize;
uniform vec4 maskParams;
uniform float maskAngle;
vec3 lookupCube(vec3 c){
 vec3 pos=clamp((c-domainMin)/(domainMax-domainMin),0.,1.)*float(cubeSize-1);
 ivec3 lo=ivec3(floor(pos)),hi=min(lo+1,ivec3(cubeSize-1));vec3 f=fract(pos);
 vec3 result=vec3(0.);
 for(int z=0;z<2;z++)for(int y=0;y<2;y++)for(int x=0;x<2;x++){
   ivec3 k=ivec3(x==0?lo.x:hi.x,y==0?lo.y:hi.y,z==0?lo.z:hi.z);
   result+=texelFetch(cube,k,0).rgb*(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y)*(z==0?1.-f.z:f.z);
 }return result;
}
void main(){
 vec2 uv=(gl_FragCoord.xy+origin)/size, rel=vec2(1.,size.x/size.y)/2048.;vec4 original=sampleAt(uv);vec3 c=original.rgb;
 if(p_mosaic>0.){vec2 block=rel*(1.+p_mosaic*.55);c=mix(c,neighbor((floor(uv/block)+.5)*block,c),min(1.,p_mosaic*.1));}
 if(p_glitch>0. && hash(ivec2(0,int(uv.y*80.)))<p_glitch*.005)c=neighbor(uv+vec2(.08*(hash(ivec2(int(uv.y*80.),1))-.5),0.),c);
 if(p_vhs+p_aberration>0.){float shift=(p_vhs*.05+p_aberration*.13)*rel.x;c.r=neighbor(uv+vec2(shift,0),c).r;c.b=neighbor(uv-vec2(shift,0),c).b;}
 if(p_sharp+p_blur+p_denoise+p_clarity+p_soft>0.){
  vec3 near=localMean(uv,rel*(1.+p_blur*.12+p_soft*.1),c);
  vec3 detail=c-near;c+=detail*(p_sharp*.025+p_clarity*.018);
  c=mix(c,near,clamp(p_blur*.01+p_soft*.006+p_denoise*.01*(1.-smoothstep(.02,.25,length(detail))),0.,1.));
 }
 if(p_exposure!=0.)c=encodeRGB(linearize(max(c,0.))*exp2(p_exposure));
 c+=vec3(p_temperature*.0015,-p_tint*.001,p_temperature*-.0015)+p_tint*.0003;
 c*=vec3(1.+p_red*.01,1.+p_green*.01,1.+p_blue*.01);
 float y=lum(c),base=clamp(y,0.,1.);
 c=mix(vec3(y),c,1.+p_saturation*.01+p_vibrance*.01*(1.-clamp(max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),0.,1.)));
 c+=p_brightness/160.+p_shadows*.003*pow(1.-base,3.)+p_highlights*.003*pow(base,3.);
 c=(c-.5)*exp2(p_contrast/70.)+.5;
 c+=p_white*.003*base*base+p_black*.003*(1.-base)*(1.-base);
 if(p_gamma!=0.)c=pow(max(c,0.),vec3(exp2(-p_gamma*.015)));
 if(p_hue!=0.){vec3 h=toHsl(clamp(c,0.,1.));h.x=fract(h.x+p_hue/360.);c=fromHsl(h);}
 ${j}
 c=mix(c,vec3(.7),p_fade*.002);c=mix(c,vec3(.62,.54,.43),p_filmFade*.003);
 if(p_bloom+p_halation+p_glow>0.){
   vec3 blur=localMean(uv,rel*(2.+p_radius*.5),original.rgb);
   c+=max(blur-p_threshold*.01,0.)*(p_bloom*.025+vec3(1.,.32,.12)*p_halation*.025)+blur*p_glow*.004;
 }
 if(p_leak>0.)c+=wheel(p_leakHue*.01+.06)*p_leak*.009*exp(-4.*length((uv-vec2(p_leakX*.01,.45))*vec2(1.,.7)));
 vec2 field=uv*vec2(2048.,2048.*size.y/size.x);
 if(p_grain>0.)c+=(hash(ivec2(field/max(1.,p_grainSize)))-.5)*p_grain*.003;
 if(p_scratches>0. && hash(ivec2(int(field.x),42))>1.-p_scratches*.0005)c+=.2*(1.-abs(uv.y-.5));
 if(p_dust>0. && hash(ivec2(field/3.))>1.-p_dust*.00035)c+=.22;
 float radial=2.*dot(uv-.5,uv-.5);
 c*=1.-p_vignette*.008*pow(clamp(radial*exp2((50.-p_vRadius)*.025),0.,1.),exp2((50.-p_vSoft)/50.));
 if(p_dots>0.)c=mix(c,vec3(smoothstep(.15,.4,length(fract(field/9.)-.5)+(lum(c)-.5)*.65)),p_dots*.01);
 if(p_riso>0.){vec3 ink=mix(vec3(.09,.21,.32),vec3(.9,.46,.32),smoothstep(.1,.55,lum(c)));ink=mix(ink,vec3(.96,.89,.73),smoothstep(.5,.91,lum(c)));c=mix(c,ink+(hash(ivec2(field))-.5)*.12,p_riso*.01);}
 c*=1.-(p_scan*.004+p_vhs*.0015)*(.5+.5*cos(field.y*1.2));
 c=mix(c,vec3(step(.5,lum(c))),p_binary*.01);
 if(p_poster>0.){float bins=2.+floor((100.-p_poster)*.2);c=mix(c,floor(clamp(c,0.,1.)*bins+.5)/bins,min(1.,p_poster*.05));}
 c=mix(c,1.-c,p_invert*.01);
 c=mix(c,mix(vec3(.08,.1,.22),vec3(.99,.78,.49),clamp(lum(c),0.,1.)),p_duo*.01);
 if(p_gradient>0.){float v=clamp(lum(c),0.,1.);vec3 g=mix(vec3(.07,.08,.24),vec3(.78,.27,.37),smoothstep(.05,.55,v));g=mix(g,vec3(.98,.9,.62),smoothstep(.5,.98,v));c=mix(c,g,p_gradient*.01);}
 float weight=strength;
 
 vec2 offset=(uv-maskParams.xy)*vec2(1.,size.y/size.x);
 if(maskKind==1){float d=dot(offset,vec2(cos(maskAngle),sin(maskAngle)));weight*=smoothstep(-maskParams.z*maskParams.w,maskParams.z*maskParams.w,d);}
 if(maskKind==2){float d=length(offset);weight*=1.-smoothstep(maskParams.z*(1.-maskParams.w),maskParams.z,d);}
 if(maskKind==3)weight*=texture(brush,uv).r;

 vec4 baseColor=texelFetch(blendSrc,ivec2(gl_FragCoord.xy),0);
 color=vec4(mix(baseColor.rgb,clamp(c,0.,1.),weight),baseColor.a);
}`,z=`${L}
${P}

vec3 closestInk(vec3 c){
 float best=2.;int k=0;
 for(int i=0;i<32;i++){if(i>=colorCount)break;vec3 d=palette[i]-c;float v=dot(d*d,vec3(.30,.55,.15));if(v<best){best=v;k=i;}}
 return palette[k];
}
vec3 paper(vec3 source){
 int ink=int(texelFetch(regions,ivec2(gl_FragCoord.xy),0).r);
 if(ink==255)return closestInk(source);
 return palette[ink];
}
vec3 blockInk(vec2 center,vec2 spread,vec3 fallback){
 vec4 sum=vec4(0.);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
   vec4 s=sampleAt((center+vec2(i,j)*spread)/size);sum+=vec4(s.rgb*s.a,s.a);
 }
 return sum.a>0.?sum.rgb/sum.a:fallback;
}
vec2 hexCenter(vec2 p,float side){
 float row=floor(p.y/(side*.8660254));vec2 best=vec2(0.);float dist=1e20;
 for(int i=-1;i<=1;i++){float y=row+float(i),stagger=mod(y,2.)*.5;
  vec2 q=vec2((floor(p.x/side-stagger+.5)+stagger)*side,y*side*.8660254);float d=dot(q-p,q-p);
  if(d<dist){best=q;dist=d;}}
 return best;
}
vec3 pigment(vec2 uv,vec2 radius,vec3 c){
 vec3 best=c;float lowest=1e4;
 for(int q=0;q<4;q++){vec2 signXY=vec2((q&1)==0?-1.:1.,q<2?-1.:1.);
  vec3 sum=vec3(0.);float sq=0.;
  for(int j=0;j<3;j++)for(int i=0;i<3;i++){
    vec3 t=neighbor(uv+signXY*radius*vec2(i,j)*.5,c);sum+=t;sq+=dot(t*t,vec3(.30,.55,.15));}
  vec3 mean=sum/9.;float variance=sq/9.-dot(mean*mean,vec3(.30,.55,.15));
  if(variance<lowest){lowest=variance;best=mean;}
 }return best;
}
vec2 slope(vec2 uv,vec2 d,vec3 c){
 return vec2(lum(neighbor(uv+vec2(d.x,0.),c))-lum(neighbor(uv-vec2(d.x,0.),c)),
             lum(neighbor(uv+vec2(0.,d.y),c))-lum(neighbor(uv-vec2(0.,d.y),c)));
}
float heightAt(vec2 uv){vec4 s=sampleAt(uv);return s.a*(.35+.65*lum(s.rgb));}
vec2 directional(vec2 p,vec2 axis){return vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x)));}
float ruled(float v){return 1.-smoothstep(.035,.17,abs(fract(v)-.5));}
vec3 artColor(vec2 uv,vec3 c){
 vec2 px=uv*size, unit=vec2(1.)/size;
 float scale=size.x/1024.,y=lum(c),a=amount;
 float radius=max(1.,(1.+13.*a)*scale);
 vec2 d=unit*radius,axis=vec2(cos(angle),sin(angle));
 vec2 field=px/max(scale,.001);
 float grain=hash(ivec2(floor(field)))-.5;
 if(mode==ART_cutout)return paper(c);
 if(mode==ART_reduce)return closestInk(c);
 if(mode==ART_square||mode==ART_hex||mode==ART_triangle||mode==ART_bubbles){
   float side=max(2.,(3.+53.*a)*scale);vec2 grid=floor(px/side),f=fract(px/side);
   vec2 center=(grid+.5)*side;
   if(mode==ART_hex)center=hexCenter(px,side);
   if(mode==ART_triangle)center=(grid+(f.x+f.y<1.?vec2(1./3.):vec2(2./3.)))*side;
   vec3 ink=blockInk(center,vec2(side*(mode==ART_triangle?.09:.18)),c);
   if(mode==ART_bubbles){float r=length(f-.5);float highlight=exp(-50.*dot(f-.36,f-.36));return mix(vec3(.11),ink*(1.08-.65*r)+highlight*.35,1.-smoothstep(.44,.49,r));}
   return ink;
 }
 if(mode==ART_oil||mode==ART_watercolor||mode==ART_sumi||mode==ART_pastel||mode==ART_sponge){
   vec3 wash=pigment(uv,d,c);
   float edge=length(slope(uv,d*.55,c));
   if(mode==ART_oil){float ridge=dot(slope(uv,d*.24,c),vec2(-.7,-.7));return mix(vec3(lum(wash)),wash,1.12)+clamp(ridge*1.4,-.13,.16)+.012*sin(field.x*1.8+field.y*.5);}
   if(mode==ART_watercolor){vec3 color=mix(vec3(1.,.985,.94),wash,.82);return color*(1.-min(.24,edge*.55))+grain*.032;}
   if(mode==ART_sumi){float ink=pow(clamp(1.-lum(wash),0.,1.),1.5);ink=clamp(ink*.92+edge*(.8+a)+grain*.028,0.,1.);return mix(vec3(.97,.955,.91),vec3(.075,.073,.065),ink);}
   if(mode==ART_pastel)return mix(wash,vec3(1.,.94,.88),.24)+grain*.07;
   float pores=hash(ivec2(field/(1.+a*5.)));return mix(wash,vec3(.99,.97,.90),.12+pores*.26)-edge*.15;
 }
 if(mode==ART_cinematic){vec3 tone=(c-.5)*(1.+a*.38)+.5;float shadows=1.-smoothstep(.05,.55,y),lights=smoothstep(.45,.95,y);
   tone=mix(vec3(lum(tone)),tone,1.-.18*a);return tone+a*(shadows*vec3(-.05,.09,.11)+lights*vec3(.14,.045,-.10));}
 if(mode==ART_rgbShift){vec2 v=axis*max(1.,(1.+26.*a)*scale)*unit;return vec3(neighbor(uv+v,c).r,c.g,neighbor(uv-v,c).b);}
 if(mode==ART_scratch){
   vec2 p=directional(field,axis);vec2 spacing=vec2(100.,16.-a*10.);
   float row=floor(p.y/spacing.y);p.x+=hash(ivec2(int(row),91))*90.;
   ivec2 cell=ivec2(floor(p/spacing));vec2 f=fract(p/spacing);
   float random=hash(cell),mid=.2+.6*hash(cell+ivec2(19,8))+.07*sin(f.x*4.+random*9.);
   float line=1.-smoothstep(.015,.13,abs(f.y-mid));float taper=smoothstep(.02,.22,f.x)*(1.-smoothstep(.55,.96,f.x));
   return mix(c,vec3(random>.5?.94:.07),line*taper*(.5+.4*a)*step(.32,random));
 }
 if(mode==ART_grainFilm)return c+(hash(ivec2(field/(.7+3.*a)))-.5)*(.12+.17*a);
 if(mode==ART_softBlur||mode==ART_diffuse){vec3 blurred=localMean(uv,d,c);return mode==ART_softBlur?mix(blurred,localMean(uv,d*.48,c),.45):1.-(1.-c)*(1.-blurred*(.25+.5*a));}
 if(mode==ART_emboss){vec2 offset=axis*d*.65;float relief=heightAt(uv-offset)-heightAt(uv+offset);
   return vec3(.50)+mix(vec3(y),c,.65)*.24-.12+relief*(1.5+3.*a);}
 if(mode==ART_glass||mode==ART_cement){
   float span=max(3.,(5.+40.*a)*scale);vec2 grid=px/span;ivec2 cell=ivec2(floor(grid));
   float nearest=9.,second=10.;vec2 best=vec2(0.);
   for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 k=cell+ivec2(i,j);vec2 delta=vec2(k)+.15+.7*vec2(hash(k),hash(k+ivec2(11,7)))-grid;float v=dot(delta,delta);
     if(v<nearest){second=nearest;nearest=v;best=delta;}else second=min(second,v);}
   float seam=1.-smoothstep(.025,.13,sqrt(second)-sqrt(nearest));
   if(mode==ART_glass)return neighbor(uv+best*span*.48*unit,c)*(.97-.16*seam)+seam*.22;
   return mix(c,vec3(y*.8+.17),.72)+grain*.09-seam*.24;
 }
 if(mode==ART_canvas||mode==ART_etching||mode==ART_marker||mode==ART_brush||mode==ART_strokes){
   vec2 p=directional(field,axis);float gap=2.+a*8.;
   if(mode==ART_canvas)return c*(.93+.045*cos(p.x/gap*6.28)+.045*cos(p.y/gap*6.28))+grain*.026;
   if(mode==ART_etching){float hatch=ruled(p.y/gap)*(1.-smoothstep(.45,.9,y))+ruled(p.x/gap)*(1.-smoothstep(.2,.6,y));return mix(vec3(.97,.95,.89),vec3(.12,.11,.085),clamp(hatch,0.,1.));}
   vec3 stroke=vec3(0.);float den=0.;
   for(int i=-3;i<=3;i++){float t=float(i)/3.;float w=1.-abs(t)*.4;stroke+=neighbor(uv+axis*d*t,c)*w;den+=w;}
   stroke/=den;float track=cos(p.y/gap*6.283);
   if(mode==ART_marker)return mix(vec3(.99,.98,.94),floor(stroke*7.+.5)/7.,.85+.09*track);
   if(mode==ART_brush)return stroke+.045*track+grain*.024;
   float bristles=hash(ivec2(floor(p/vec2(gap*3.,gap*.45))));return mix(stroke,c,.18)+.14*(bristles-.5)+.025*track;
 }
 vec2 gradient=slope(uv,d*.65,c);float edge=clamp(length(gradient)*2.8,0.,1.);
 if(mode==ART_glowEdges)return clamp(abs(neighbor(uv+d*.6,c)-neighbor(uv-d*.6,c))*3.5+.35*c*edge,0.,1.);
 if(mode==ART_lightScreen){float screen=ruled(field.x/(2.+8.*a))*ruled(field.y/(2.+8.*a));return mix(c,vec3(1.),.12+.6*screen);}
 if(mode==ART_plastic){vec3 normal=normalize(vec3(-gradient*5.,1.));float spec=pow(max(dot(normal,normalize(vec3(-.4,-.4,1.))),0.),18.);return c*(.82+.15*normal.z)+spec*.65;}
 if(mode==ART_chalk)return vec3(.12,.14,.15)+(.18+.82*edge)*(.65+.5*grain)*(.35+c*.7);
 if(mode==ART_photocopy){float ink=smoothstep(.40,.47,y+.12-edge*(.26+.5*a));return vec3(.08+.88*ink);}
 if(mode==ART_line)return mix(vec3(.995,.985,.95),vec3(.10),smoothstep(.09,.65,edge));
 float shade=ruled((field.y+.55*field.x)/(2.+3.*a))*(1.-y)*.33;
 vec3 graphite=vec3(.98,.97,.94)*(1.-min(.92,edge*.83+shade+(1.-y)*.17));
 return mode==ART_pencil?mix(graphite,graphite*c,.31):graphite;
}

void main(){
 vec2 uv=(gl_FragCoord.xy+origin)/size;vec4 source=sampleAt(uv);
 color=vec4(clamp(artColor(uv,source.rgb),0.,1.),source.a);
}`;let B;function V(){if(B!==void 0&&!B?.gl.isContextLost())return B;let e=(typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):document.createElement(`canvas`)).getContext(`webgl2`,{antialias:!1,depth:!1,premultipliedAlpha:!1});if(!e)return B=null;let t=H(e,R);return B={gl:e,program:t,uniform:n=>e.getUniformLocation(t,n)},B}function H(e,t){let n=e.createProgram();for(let[r,i]of[[e.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(r);if(e.shaderSource(t,i),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(`GPUシェーダーを準備できません。`+e.getShaderInfoLog(t));e.attachShader(n,t),e.deleteShader(t)}if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(`GPUプログラムを開始できません。`);return n}const U=/* @__PURE__ */ new Set([`exposure`,`brightness`,`contrast`,`highlights`,`shadows`,`saturation`,`temperature`,`fade`,`grain`,`vignette`]);function W(e){return(!e.art||o(e.art))&&!e.lut&&!e.curves&&!e.mask&&Object.entries(e.params).every(([e,t])=>U.has(e)||t===(O.find(t=>t.key===e)?.initial??0))}async function G(e,t,n){let r=t.filter(e=>e.enabled&&e.strength>0);if(!r.some(e=>e.art||e.lut||e.curves||Object.values(e.params).some(Boolean)))return!0;let i=V(),{width:a,height:s}=e;if(!i){if(r.every(W))return!1;throw Error(`この効果には、画像の原寸を扱えるWebGL 2環境が必要です。効果を無効にするか、対応ブラウザで開いてください。`)}if(r.length>1&&r.some(e=>o(e.art))){for(let t of r)await G(e,[t],n)||await w(e,[t],n);return!0}let c=r[0]?.art,l=c&&o(c)?_(e,c):void 0,u=i.gl.getParameter(i.gl.MAX_TEXTURE_SIZE);if(Math.max(a,s)<=u&&a*s<=16777216)return K(i,e,r,a,s,0,0,l);let d=Math.min(u,4096);for(let t of r){let r=([`glitch`,`mosaic`,`vhs`,`aberration`,`sharp`,`clarity`,`denoise`,`blur`,`soft`,`bloom`,`halation`,`glow`].some(e=>t.params[e])?Math.ceil(a*.041)+2:1)+(t.art&&!o(t.art)?Math.ceil(a*.06)+3:0),c=d-2*r;if(c<1)throw Error(`GPUで近傍効果を原寸処理できません。効果を解除してください。`);let u=e.data.slice();for(let o=0;o<s;o+=c)for(let d=0;d<a;d+=c){let f=Math.min(c,a-d),p=Math.min(c,s-o),m=Math.max(0,d-r),h=Math.max(0,o-r),g=Math.min(a,d+f+r)-m,_=Math.min(s,o+p+r)-h,v=new ImageData(g,_);for(let e=0;e<_;e++){let t=((h+e)*a+m)*4;v.data.set(u.subarray(t,t+g*4),e*g*4)}K(i,v,[t],a,s,m,h,l);for(let t=0;t<p;t++){let n=((o-h+t)*g+d-m)*4;e.data.set(v.data.subarray(n,n+f*4),((o+t)*a+d)*4)}n&&await new Promise(e=>setTimeout(e,0))}}return!0}function K(e,t,n,r,i,a,o,s){let{width:c,height:l}=t,{gl:u,program:d,uniform:f}=e;u.useProgram(d),u.disable(u.DITHER),u.viewport(0,0,c,l);let p=n.some(e=>e.art);p&&(e.artProgram??=H(u,z));let m=Array.from({length:p?3:2},()=>u.createTexture()),h=u.createFramebuffer(),g=N(u,f),_=p?u.createTexture():null;try{if(m.forEach((e,n)=>{u.bindTexture(u.TEXTURE_2D,e);for(let e of[u.TEXTURE_MIN_FILTER,u.TEXTURE_MAG_FILTER])u.texParameteri(u.TEXTURE_2D,e,u.NEAREST);for(let e of[u.TEXTURE_WRAP_S,u.TEXTURE_WRAP_T])u.texParameteri(u.TEXTURE_2D,e,u.CLAMP_TO_EDGE);u.texImage2D(u.TEXTURE_2D,0,u.RGBA8,c,l,0,u.RGBA,u.UNSIGNED_BYTE,n===0?new Uint8Array(t.data.buffer,t.data.byteOffset,t.data.byteLength):null)}),u.bindFramebuffer(u.FRAMEBUFFER,h),p){u.activeTexture(u.TEXTURE5),u.bindTexture(u.TEXTURE_2D,_),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST),u.pixelStorei(u.UNPACK_ALIGNMENT,1);let e=n[0]?.art?.style===`cutout`?s:void 0;u.pixelStorei(u.UNPACK_ROW_LENGTH,e?.width??0),u.texImage2D(u.TEXTURE_2D,0,u.R8UI,e?c:1,e?l:1,0,u.RED_INTEGER,u.UNSIGNED_BYTE,e?e.labels.subarray(o*e.width+a):null),u.pixelStorei(u.UNPACK_ALIGNMENT,4),u.pixelStorei(u.UNPACK_ROW_LENGTH,0),u.activeTexture(u.TEXTURE0)}if(u.uniform2f(f(`size`),r,i),u.uniform2f(f(`tileSize`),c,l),u.uniform2f(f(`origin`),a,o),u.uniform1i(f(`src`),0),n.forEach((t,n)=>{if(u.bindTexture(u.TEXTURE_2D,m[n%2]),t.art){let f=e.artProgram;u.useProgram(f);let p=e=>u.getUniformLocation(f,e);if(u.uniform1i(p(`src`),0),u.uniform2f(p(`size`),r,i),u.uniform2f(p(`tileSize`),c,l),u.uniform2f(p(`origin`),a,o),u.uniform1ui(p(`seed`),t.seed),F(u,f,t.art,s),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,m[2],0),u.checkFramebufferStatus(u.FRAMEBUFFER)!==u.FRAMEBUFFER_COMPLETE)throw Error(`アート効果に必要なGPUメモリを確保できません。`);u.drawArrays(u.TRIANGLES,0,3),u.useProgram(d),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,m[n%2]),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,m[2])}if(u.uniform1i(f(`blendSrc`),t.art?4:0),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,m[(n+1)%2],0),u.checkFramebufferStatus(u.FRAMEBUFFER)!==u.FRAMEBUFFER_COMPLETE)throw Error(`GPUのメモリが足りません。ほかの画像を閉じてください。`);u.uniform1fv(f(`values[0]`),O.map(e=>t.params[e.key]??e.initial)),u.uniform1f(f(`strength`),t.strength/100),u.uniform1ui(f(`seed`),t.seed),g.apply(t,r,i),u.drawArrays(u.TRIANGLES,0,3)}),u.readPixels(0,0,c,l,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(t.data.buffer,t.data.byteOffset,t.data.byteLength)),u.getError()!==u.NO_ERROR||u.isContextLost())throw Error(`GPU処理に失敗しました。ほかの画像を閉じて再試行してください。`);return!0}finally{u.bindFramebuffer(u.FRAMEBUFFER,null),u.deleteFramebuffer(h),u.deleteTexture(_),m.forEach(e=>u.deleteTexture(e)),g.dispose()}}function q(e,t){if(!e||!t||e*t>33554432||Math.max(e,t)>16384)throw Error(`画像の上限は33,554,432画素、縦横それぞれ16,384pxです。`)}function J(e,t){if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(e,t);let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}async function Y(e){if(typeof createImageBitmap==`function`)return await createImageBitmap(e,{imageOrientation:`from-image`});let t=URL.createObjectURL(e),n=new Image;try{return n.src=t,await n.decode(),n}finally{URL.revokeObjectURL(t)}}async function X(e,t=!1){let n;try{n=await Y(e.file)}catch{throw Error(`画像を読み込めません。ファイルが壊れていないか確認してください。`)}let r=n.width,i=n.height,a;try{q(r,i);let o=e.limit?Math.min(1,e.limit/Math.max(r,i)):1,s=Math.max(1,Math.round(r*o)),c=Math.max(1,Math.round(i*o));a=J(s,c);let l=a.getContext(`2d`,{willReadFrequently:!0,colorSpace:`srgb`});if(!l)throw Error(`画像用のメモリを確保できません。ほかの画像を閉じてください。`);if(l.drawImage(n,0,0,s,c),e.stack.length){let n=l.getImageData(0,0,s,c);l.putImageData(await G(n,e.stack,t)?n:await w(n,e.stack,t),0,0)}e.options.format===`jpeg`&&(l.globalCompositeOperation=`destination-over`,l.fillStyle=e.options.background,l.fillRect(0,0,s,c));let u=`image/`+e.options.format,d=e.options.quality,f=`convertToBlob`in a?await a.convertToBlob({type:u,quality:d}):await new Promise((e,t)=>a.toBlob(n=>n?e(n):t(Error(`画像を保存できません。`)),u,d));if(f.type!==u)throw Error(`このブラウザは指定形式の書き出しに対応していません。別の形式を選んでください。`);return{blob:f,width:r,height:i}}finally{`close`in n&&n.close(),a&&(a.width=1,a.height=1)}}self.onmessage=async e=>{try{self.postMessage({result:await X(e.data)})}catch(e){self.postMessage({error:A(e)})}};