/*! 一口西科 V3.1 | © 2026 西科大辰轩 | https://pqx-666.github.io/yikou-swust/ | YK31-2e0c82f98c3b | Game: LICENSE.md. Three.js: MIT, see third-party/three.js/LICENSE.txt. */
window.atlasArt="art/atlas.jpg";window.cards={"axis":"art/cards/axis.jpg","ball":"art/cards/ball.jpg","canteen":"art/cards/canteen.jpg","complex":"art/cards/complex.jpg","courts":"art/cards/courts.jpg","deck":"art/cards/deck.jpg","dorm":"art/cards/dorm.jpg","east1":"art/cards/east1.jpg","east2":"art/cards/east2.jpg","east3":"art/cards/east3.jpg","east4":"art/cards/east4.jpg","east5":"art/cards/east5.jpg","east6":"art/cards/east6.jpg","east7":"art/cards/east7.jpg","east8":"art/cards/east8.jpg","east9a":"art/cards/east9a.jpg","east9b":"art/cards/east9b.jpg","farm":"art/cards/farm.jpg","friend":"art/cards/friend.jpg","garden":"art/cards/garden.jpg","gate":"art/cards/gate.jpg","gym":"art/cards/gym.jpg","hill":"art/cards/hill.jpg","jiuzhou":"art/cards/jiuzhou.jpg","keda":"art/cards/keda.jpg","library":"art/cards/library.jpg","light":"art/cards/light.jpg","longshan":"art/cards/longshan.jpg","longxi":"art/cards/longxi.jpg","lotus":"art/cards/lotus.jpg","middle":"art/cards/middle.jpg","north":"art/cards/north.jpg","northwest":"art/cards/northwest.jpg","parking":"art/cards/parking.jpg","qingfen":"art/cards/qingfen.jpg","qinghua":"art/cards/qinghua.jpg","sihai":"art/cards/sihai.jpg","south":"art/cards/south.jpg","steps":"art/cards/steps.jpg","track":"art/cards/track.jpg","west4":"art/cards/west4.jpg","westdorm":"art/cards/westdorm.jpg","westfield":"art/cards/westfield.jpg","westlib":"art/cards/westlib.jpg","willow":"art/cards/willow.jpg","wuzhou":"art/cards/wuzhou.jpg"};window.features={"arena":"art/features/arena.jpg","race":"art/features/race.jpg","survival":"art/features/survival.jpg","welcome":"art/features/welcome.jpg","hunt":"art/features/hunt.jpg","real":"art/features/real.jpg","solar":"art/features/solar.jpg","tide":"art/features/tide.jpg","jade":"art/features/jade.jpg","rose":"art/features/rose.jpg","eclipse":"art/features/eclipse.jpg"};
(()=>{function hf(s,t){let e=new DataView(s),n=new Uint8Array(s),i=0;for(;i<s.byteLength;){let r=e.getUint16(i,!0),a=n[i+2],l=n[i+3],o=e.getUint32(i+4,!0);if(i+=8,!o||r>=t.length||t[r]||i+o>s.byteLength)throw Error("Invalid campus packet");if(a===0)t[r]=s.slice(i,i+o);else{let c=t[r]=new ArrayBuffer(o),h=a===1?new Uint8Array(c):a===2?new Uint16Array(c):new Uint32Array(c),d=h.length/l,u=i;for(let f=0;f<l;f++){let p=0;for(let x=0;x<d;x++){let g=u+x,m=n[g];a>=2&&(m|=n[g+d]<<8),a>=3&&(m|=n[g+d*2]<<16|n[g+d*3]<<24),(a===2||a===3)&&(m=p+(m>>>1^-(m&1))),a===4&&(m^=p),h[f+x*l]=p=m}u+=d*h.BYTES_PER_ELEMENT}}i+=o}}var Ii={files:[{file:"part00-b2525d0792ecff2a.bin",sha256:"b2525d0792ecff2a3a65ddf455fdd8684d027c40c2a3bacf9b6f331feefaaf49",bytes:3057426,size:3069151,name:"part"},{file:"part01-403e9c52cdf4b068.bin",sha256:"403e9c52cdf4b0686492f4f64601c2aec6980b0ccb78de230d4042dcb324ed70",bytes:3289290,size:3518232,name:"part"},{file:"part02-354ba7b63379aded.bin",sha256:"354ba7b63379adeda468d06db711d0d8d4b1453c4c04d9034c9eb78abd64196a",bytes:3077026,size:3079340,name:"part"},{file:"part03-04caea8dd96ce67c.bin",sha256:"04caea8dd96ce67c6e7ed1064f6b368725818532f81423a0083a6e7bca079a1b",bytes:2441079,size:2451574,name:"part"},{file:"part04-2c0bd5abe3937aa3.bin",sha256:"2c0bd5abe3937aa3cb1652fe8ac46bff3ef418b070bdd13d0a81cb2268b933c7",bytes:2882151,size:2895727,name:"part"},{file:"part05-de8e2893610f5413.bin",sha256:"de8e2893610f5413ebdbb44d50bac66b66f66b11bdd6e3855cd73bcda5ea25dc",bytes:1832221,size:10250008,name:"part"},{file:"part06-40d97cad3bda2041.bin",sha256:"40d97cad3bda2041785de59777bcccfed1b83bcdf26deab84b4fdd373d48167b",bytes:691147,size:10446400,name:"part"},{file:"part07-80ff8cd80732a742.bin",sha256:"80ff8cd80732a7421016ad2f52a4fa015aeee882e8f1544c3c8b962075800186",bytes:1042188,size:10420692,name:"part"},{file:"part08-c69103cd40de63a4.bin",sha256:"c69103cd40de63a4734f0272ded025fb35a0d075d04f1edbd2454567a8770662",bytes:1560197,size:10476304,name:"part"},{file:"part09-67859fd94f759cf1.bin",sha256:"67859fd94f759cf193fc0ec4772cdd615e90b35604f9ca82587b4e5c550b6484",bytes:1313510,size:8231124,name:"part"},{file:"part10-478135e85fc6598e.bin",sha256:"478135e85fc6598e3245f0858817ff99ada58e9cfe2d6cca9c7d938522f4cab0",bytes:1746880,size:10305060,name:"part"},{file:"part11-33557e45cdccb711.bin",sha256:"33557e45cdccb7113474e22559c641d16f1e6550f601d24a96c0fee5183569a6",bytes:1297865,size:10466756,name:"part"},{file:"part12-6a49d2bd13961548.bin",sha256:"6a49d2bd13961548ccbeb39757dd5658dbdb5dd3b94ee20ce28b1962c44bbf72",bytes:1701321,size:10480896,name:"part"},{file:"part13-de80fae79c22b0b4.bin",sha256:"de80fae79c22b0b4ca01f2f640752cb902da5177a9a1e3b8be32a530427e0a27",bytes:899144,size:10442248,name:"part"},{file:"part14-d3dc120ba03597c0.bin",sha256:"d3dc120ba03597c0f9490b18ad35d6732264674db68ed4213912f3679ec15553",bytes:4117147,size:10279792,name:"part"},{file:"part15-ff326f3e4c5e3aa8.bin",sha256:"ff326f3e4c5e3aa8bc5694c628215b35da54440db54765bf9e05dd536073575d",bytes:1531691,size:10401879,name:"part"},{file:"part16-30c7305bd9449f32.bin",sha256:"30c7305bd9449f32c6b2972ff5bf2bc801e46e352ad409cd551dc7ff5a8f9c42",bytes:715718,size:10489355,name:"part"},{file:"part17-68cb0c8d9b6af138.bin",sha256:"68cb0c8d9b6af138e4e09f43606cb2fff43d294f6b1b37bd18582fa7fd1c9c80",bytes:604889,size:4574114,name:"part"},{file:"part18-02702b18d842e309.bin",sha256:"02702b18d842e309c3b0f8c22d30130c5522141577bb3190891c95780a07d9b2",bytes:2190711,size:10374948,name:"part"},{file:"part19-cf82e6d8700ada53.bin",sha256:"cf82e6d8700ada53a16005b3f240dedac9945a47ed100df33e86696ceb18782e",bytes:1855246,size:10489024,name:"part"},{file:"part20-64749f8d99ef4525.bin",sha256:"64749f8d99ef45255aee517cfa9a6d146dbef328b0a558a257e4482e0e1b321a",bytes:1311202,size:10387424,name:"part"},{file:"part21-bcc8746da7108712.bin",sha256:"bcc8746da71087123803f2631ecd6784b1717b764223add99a1fd379214ae3fe",bytes:409808,size:2695500,name:"part"},{file:"part22-73d1d9c2e353bfc9.bin",sha256:"73d1d9c2e353bfc90e5717393ea287dcaeb59f170dfdf0350f7fc1a48d8f1eff",bytes:2019651,size:10406976,name:"part"},{file:"part23-c37167215f359270.bin",sha256:"c37167215f359270c9c9b73fd336bf0d539b693f76f6743550d411432f3cae59",bytes:1883478,size:10465584,name:"part"},{file:"part24-9188eb966eea0b16.bin",sha256:"9188eb966eea0b1616fbd2ce1806e712b22c6f1a13aacfbe94fd1ea4f5eb9a2a",bytes:856223,size:3179216,name:"part"},{file:"part25-92af999babff4b62.bin",sha256:"92af999babff4b62190550915f077ba2ceef2f8d8a431c19b12de97c2cd1bf2c",bytes:1471010,size:4437e3,name:"part"},{file:"part26-bc743c5c9e4355e6.bin",sha256:"bc743c5c9e4355e6988e867c026dcf49de53be0d83c7ed6c2bdd82592d93c105",bytes:782922,size:10479012,name:"part"},{file:"part27-99274ff62e7d68dd.bin",sha256:"99274ff62e7d68ddb65e4a10f88511cdb60487c7a53ac0d9448594ec4b4479e5",bytes:144304,size:10471530,name:"part"},{file:"part28-fbddc22f7746d2d4.bin",sha256:"fbddc22f7746d2d4ba46aaa0678b44d8021f2314bbd8844eec2dc3bb8c89c443",bytes:353598,size:4244264,name:"part"},{file:"part29-536df4f0eb30d5f6.bin",sha256:"536df4f0eb30d5f68a8112b12cd0641460ac663fca6b0061bb016f47f9efaae1",bytes:71766,size:10474516,name:"part"},{file:"part30-954a4d22a9d0be99.bin",sha256:"954a4d22a9d0be99e2e586b6d955b4e43aeee9891f7aee0eca551c96c1b28cb6",bytes:501635,size:3087376,name:"part"},{file:"scene-765d64b6bc8d0850.bin",sha256:"765d64b6bc8d0850242fc656abf65ced05569e930cb7ba0ab8b0f3f61958b3eb",bytes:322721,size:2659743,name:"scene"},{file:"radiance-faa8884df0f6b564.bin",sha256:"faa8884df0f6b5644f33c5c327707e9669db246c3b4d7d23523ddfc0bf213266",bytes:3624660,size:5451493,name:"radiance"},{file:"plants-e8335cabcb06333f.bin",sha256:"e8335cabcb06333f5b4d04d8ae45dbbf63c68da68691c1a3a360bfd569e3c84e",bytes:621707,size:1852085,name:"plants"},{file:"horizon-820514c5f794a7d5.bin",sha256:"820514c5f794a7d56fe6434d55aa5b48d11cd5bb0116e9fa528bd882a5cc16a0",bytes:4518128,size:8711432,name:"horizon"},{file:"geo-c1b6372952afc4cc.bin",sha256:"c1b6372952afc4ccebb1278f7ad47ea8af3f7b2fa7b50f802fb6916ccba54f28",bytes:182950,size:589396,name:"geo"},{file:"heights-bbd7ee5fbe0e6803.bin",sha256:"bbd7ee5fbe0e680324523c9f3ba1e313398876dbdc22552f6f3c716174e1eb8e",bytes:365685,size:1118416,name:"heights"},{file:"floors-8e785b3afa1be119.bin",sha256:"8e785b3afa1be11926e7b53f9010604cb61f21a401848adb3c54b432653e2b16",bytes:77532,size:16659071,name:"floors"},{file:"levels-bae020bd9b08e870.bin",sha256:"bae020bd9b08e870f29e783b3fcbb1fc892696d7d0389b53b971c7d77e8d695f",bytes:408325,size:958832,name:"levels"}],title:"\u4E00\u53E3\u897F\u79D1",edition:"3.1",author:"\u897F\u79D1\u5927\u8FB0\u8F69",origin:"https://pqx-666.github.io/yikou-swust/",count:12185,editionId:"YK31-2e0c82f98c3b",bytes:57774152};var dr=s=>document.getElementById(s),Qg=Math.ceil((Ii.bytes+47e5)/1e6),uf=matchMedia("(pointer:coarse)").matches;function df(){let s=new URL(Ii.origin),t=["localhost","127.0.0.1","[::1]"].includes(location.hostname);if(location.origin===s.origin&&[s.pathname,s.pathname+"index.html",s.pathname.slice(0,-1)].includes(location.pathname)||t){if(window.self!==window.top){let a=document.createElement("a");a.id="embeddedCredit",a.href=s.href,a.rel="noopener noreferrer",a.target="_blank",a.textContent="\u897F\u79D1\u5927\u8FB0\u8F69 \xB7 \u539F\u7248\u8BD5\u73A9 \u2197",document.body.append(a)}return!0}dr("tools").hidden=!0;let n=dr("load");n.classList.add("mirror");let i=document.createElement("p");i.textContent="\u8FD9\u91CC\u4E0D\u662F\u539F\u7248\u53D1\u5E03\u5730\u5740\u3002\u8BF7\u4ECE\u897F\u79D1\u5927\u8FB0\u8F69\u7684\u539F\u7248\u5165\u53E3\u7EE7\u7EED\u6E38\u73A9\u3002";let r=document.createElement("a");return r.id="officialEntry",r.href=s.href,r.className="primary",r.rel="noopener noreferrer",r.target="_blank",r.textContent="\u6253\u5F00\u539F\u7248\u300A\u4E00\u53E3\u897F\u79D1\u300B \u2197",n.replaceChildren(i,r),!1}async function ff(){if(!globalThis.DecompressionStream)throw new Error("\u8BF7\u7528\u65B0\u7248 Chrome\u3001Edge \u6216 Safari \u6253\u5F00\u3002");let s=dr("requestGame");(uf||navigator.connection?.saveData)&&(s.hidden=!1,dr("load").classList.add("manual"),dr("loadSize").textContent="\u9996\u6B21\u7EA6 "+Qg+" MB\uFF0C\u5EFA\u8BAE\u8FDE\u63A5 Wi-Fi",await new Promise(t=>{s.onclick=t}),s.hidden=!0,dr("load").classList.remove("manual"))}async function pf(s){let t=new Array(Ii.count),e=Object.create(null),n=0,i=-1,r=!1,a=0,l=null;try{l=await caches.open("yikou-swust-v3-campus")}catch{}let o=Ii.files.slice(),c=(u=!1)=>{if(r)return;let f=Math.floor(2+73*n/Ii.bytes);i===f&&!u||(i=f,s(f,(u?"\u91CD\u65B0\u8FDE\u63A5":"\u52A0\u8F7D\u6821\u56ED")+"\u3000"+(n/1e6).toFixed(1)+" / "+(Ii.bytes/1e6).toFixed(1)+" MB"))};async function h(u){let f=new URL("pack/"+u.file,document.baseURI).href;for(let p=0;p<4&&!r;p++){let x=0,g,m=new AbortController,y=()=>{clearTimeout(g),g=setTimeout(()=>m.abort(),37e3)};try{let M;if(!p&&l)try{M=await l.match(f)}catch{}let _=!!M;if(y(),M||(M=await fetch(f,{signal:m.signal,cache:p?"reload":"default"})),!M.ok)throw Error("HTTP "+M.status);let b=new Uint8Array(u.bytes),w=M.body.getReader();for(;;){let{done:R,value:P}=await w.read();if(R)break;if(y(),x+P.length>u.bytes)throw Error("size");b.set(P,x),x+=P.length,n+=P.length,c()}if(clearTimeout(g),x!==u.bytes)throw Error("incomplete");if(globalThis.crypto?.subtle&&u.sha256){let R=await crypto.subtle.digest("SHA-256",b);if(Array.from(new Uint8Array(R),L=>L.toString(16).padStart(2,"0")).join("")!==u.sha256)throw Error("integrity")}let A=new Uint8Array(u.size),v=new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(),T=0;for(;;){let{done:R,value:P}=await v.read();if(R)break;A.set(P,T),T+=P.byteLength}if(T!==u.size)throw Error("unpack");if(u.name==="part"?hf(A.buffer,t):e[u.name]=A.buffer,l&&!_)try{await l.put(f,new Response(b,{headers:{"Content-Type":"application/octet-stream"}}))}catch{}a++;return}catch{if(clearTimeout(g),n-=x,l)try{await l.delete(f)}catch{}if(p===3)throw r=!0,new Error("\u6821\u56ED\u6570\u636E\u6CA1\u6709\u52A0\u8F7D\u5B8C\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002");c(!0),await new Promise(_=>setTimeout(_,550*(p+1)))}}}async function d(){for(;o.length&&!r;)await h(o.shift())}if(c(),await Promise.all(Array.from({length:uf?3:5},d)),a!==Ii.files.length||t.filter(Boolean).length!==Ii.count)throw Error("\u6821\u56ED\u6587\u4EF6\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002");return e.campus={views:t,json:new TextDecoder().decode(e.scene)},delete e.scene,async u=>{let f=e[u];return delete e[u],f}}async function mf(s,t){s.register(()=>({name:"YIKOU_local_views",loadBufferView(n){return Promise.resolve(t.views[n])}}));let e=await s.parseAsync(t.json,"");return t.views=null,t.json=null,e}var ci=["\u4E1C\u95E8\u4E0E\u4E2D\u8F74","\u6E56\u7554\u6559\u5B66\u533A","\u8FD0\u52A8\u573A\u9986","\u4E1C\u82D1\u4E0E\u5317\u5761","\u897F\u533A","\u519C\u56ED\u4E0E\u5357\u5761"],t0=[["gate","\u4E1C\u5927\u95E8",4,906.86,326.36,87.6,42,0,"\u7EA2\u5B57\u6821\u540D\u77F3\u6B63\u5BF9\u4E1C\u95E8\u77F3\u6865\uFF0C\u82B1\u76C6\u6CBF\u6C34\u6C60\u56F4\u6210\u4E00\u5708\u3002\u80CC\u5411\u77F3\u6865\u51FA\u53D1\uFF0C\u7A7F\u8FC7\u6CBB\u5B66\u8DEF\u5C31\u662F\u4E2D\u8F74\u5E7F\u573A\u3002"],["steps","\u53E0\u6C34\u5927\u53F0\u9636",10,839,323,87.6,38,0,"\u5927\u53F0\u9636\u8FDE\u8D77\u4E1C\u95E8\u548C\u8F83\u9AD8\u7684\u6B65\u884C\u5E7F\u573A\u3002\u5411\u897F\u4E0A\u884C\uFF0C\u5DE6\u624B\u8FB9\u662F\u4E1C\u516D\u697C\uFF0C\u53F3\u624B\u8FB9\u662F\u4E1C\u4E03\u697C\u3002"],["axis","\u4E2D\u8F74\u5E7F\u573A",14,725,303,-160,51,0,"\u6CBF\u7740\u955C\u6C60\u548C\u73BB\u7483\u5929\u7A97\u5F80\u897F\u8D70\uFF0C\u5C3D\u5934\u662F\u6247\u5F62\u5E7F\u573A\u3002\u5357\u5317\u4E24\u7EC4\u6559\u5B66\u697C\u9694\u7740\u4E2D\u8F74\u76F8\u671B\u3002"],["light","\u79D1\u6280\u4E4B\u5149",17,652,316,87.6,38,0,"\u94F6\u8272\u96D5\u5851\u7ACB\u5728\u5706\u5F62\u57FA\u5EA7\u4E0A\u3002\u7AD9\u5728\u8FD9\u91CC\u56DE\u671B\u4E1C\u95E8\uFF0C\u53EF\u4EE5\u770B\u6E05\u4E24\u4FA7\u6559\u5B66\u697C\u7684\u5BF9\u79F0\u5E03\u5C40\u3002"],["east6","\u4E1C\u516D\u697C",23,760,457,8,64,0,"\u5728\u4E2D\u8F74\u5E7F\u573A\u5357\u9762\u3002\u7ED5\u8FDB\u5EAD\u9662\uFF0C\u770B\u4E00\u770B\u9AD8\u67B6\u8FDE\u5ECA\u3001\u51E0\u5EA7\u7FFC\u697C\u548C\u67B6\u7A7A\u6B65\u6865\u4E4B\u95F4\u7684\u5173\u7CFB\u3002"],["east7","\u4E1C\u4E03\u697C",39,758,197,-172,64,0,"\u5728\u4E2D\u8F74\u5E7F\u573A\u5317\u9762\u3002\u5411\u5317\u7A7F\u8FC7\u697C\u7FA4\u5C31\u662F\u8FD0\u52A8\u573A\u4E00\u5E26\uFF0C\u5357\u9762\u80FD\u770B\u89C1\u4E2D\u8F74\u4E0A\u7684\u5929\u7A97\u3002"],["parking","\u6CBB\u5B66\u8DEF\u505C\u8F66\u533A",342,858,378,93,29,0,"\u8FD9\u7247\u8F66\u4F4D\u5939\u5728\u6CBB\u5B66\u8DEF\u548C\u6559\u5B66\u697C\u4E4B\u95F4\u3002\u6CBF\u8DEF\u5F80\u5317\u8D70\u80FD\u5230\u8FD0\u52A8\u573A\uFF0C\u5411\u5357\u53EF\u4EE5\u627E\u5230\u4E1C\u4E5D\u697C\u3002"],["east9a","\u4E1C\u4E5D\u697C A \u5EA7",148,818,554,178,65,0,"\u4E1C\u4E5D\u697C\u7684\u4E24\u5EA7\u5EFA\u7B51\u5206\u5217\u5165\u53E3\u5E7F\u573A\u4E24\u4FA7\u3002A \u5EA7\u9760\u4E1C\uFF0C\u4ECE\u8FD9\u91CC\u5F80\u897F\u7A7F\u8FC7\u5E7F\u573A\u5C31\u5230 B \u5EA7\u3002"],["east9b","\u4E1C\u4E5D\u697C B \u5EA7",142,693,553,178,63,0,"B \u5EA7\u4F4D\u4E8E\u5E7F\u573A\u897F\u4FA7\u3002\u5411\u5317\u56DE\u5230\u6559\u5B66\u533A\uFF0C\u5F80\u897F\u5357\u773A\u671B\u80FD\u770B\u89C1\u519C\u56ED\u4E00\u5E26\u7684\u7530\u5757\u3002"],["library","\u9038\u592B\u56FE\u4E66\u9986",55,530,196,-2.18,59,1,"\u5357\u95E8\u671D\u5411\u4E5D\u6D32\u6E56\u3002\u7AD9\u5728\u6E56\u6EE8\u5E7F\u573A\u770B\u5F27\u5ECA\u548C\u5706\u9876\uFF0C\u9760\u8FD1\u540E\u53EF\u4EE5\u8FDB\u9986\uFF0C\u5728\u4E94\u5C42\u5DF2\u6709\u7684\u5BA4\u5185\u7A7A\u95F4\u91CC\u8D70\u52A8\u3002"],["jiuzhou","\u4E5D\u6D32\u6E56",92,521,289,97,72,1,"\u56FE\u4E66\u9986\u5357\u9762\u8FD9\u7247\u6E56\uFF0C\u897F\u5CB8\u4F9D\u6B21\u6392\u5F00\u4E1C\u4E00\u81F3\u4E1C\u56DB\u6559\u5B66\u697C\uFF0C\u4E1C\u5CB8\u9760\u8FD1\u79D1\u6280\u4E4B\u5149\u5E7F\u573A\u3002"],["sihai","\u56DB\u6D77\u6E56",93,247,299.4,94,91,1,"\u4E1C\u3001\u897F\u4E24\u5EA7\u89C2\u666F\u53F0\u9694\u6E56\u76F8\u671B\u3002\u7AD9\u5728\u4E1C\u5CB8\u5411\u897F\u770B\uFF0C\u80FD\u8FA8\u8BA4\u51FA\u4E1C\u516B\u697C\u7684\u5F27\u5F62\u8F6E\u5ED3\u3002"],["deck","\u56DB\u6D77\u6E56\u897F\u89C2\u666F\u53F0",102,110,307,-90,31,1,"\u4ECE\u897F\u5CB8\u4E34\u6C34\u7684\u4E00\u4FA7\u56DE\u671B\uFF0C\u6E56\u5BF9\u5CB8\u662F\u6CBF\u5F2F\u9053\u5C55\u5F00\u7684\u6559\u5B66\u697C\u7FA4\u3002\u5F80\u897F\u8D70\u662F\u4E1C\u516B\u697C\u3002"],["east1","\u4E1C\u4E00\u6559\u5B66\u697C",106,401,163,177,39,1,"\u56DB\u5EA7\u6559\u5B66\u697C\u91CC\u6700\u9760\u5317\u7684\u4E00\u5EA7\u3002\u5F80\u4E1C\u6CBF\u6E56\u8D70\u80FD\u5230\u56FE\u4E66\u9986\uFF0C\u5411\u5357\u63A5\u7740\u5C31\u662F\u4E1C\u4E8C\u3002"],["east2","\u4E1C\u4E8C\u6559\u5B66\u697C",107,310,268,-68,43,1,"\u4E1C\u4E8C\u548C\u4E1C\u4E09\u4E4B\u95F4\u6709\u5185\u9662\u9636\u68AF\u6559\u5BA4\u3002\u7AD9\u5728\u897F\u4FA7\u5F2F\u9053\u4E0A\uFF0C\u53EF\u4EE5\u770B\u89C1\u56DB\u6D77\u6E56\u7684\u4E1C\u5CB8\u3002"],["east3","\u4E1C\u4E09\u6559\u5B66\u697C",108,311,352,-114,41,1,"\u5411\u5317\u662F\u4E1C\u4E8C\uFF0C\u5411\u5357\u662F\u4E1C\u56DB\u3002\u8D70\u5230\u697C\u7FA4\u4E1C\u4FA7\uFF0C\u53EF\u4EE5\u9694\u7740\u4E5D\u6D32\u6E56\u56DE\u671B\u4E2D\u8F74\u3002"],["east4","\u4E1C\u56DB\u6559\u5B66\u697C",109,382,464,-5,40,1,"\u6CBF\u6E56\u6559\u5B66\u697C\u7FA4\u7684\u5357\u7AEF\u3002\u5F80\u4E1C\u8D70\u5230\u4E1C\u4E94\u884C\u653F\u697C\uFF0C\u5F80\u5317\u662F\u5185\u9662\u548C\u9636\u68AF\u6559\u5BA4\u3002"],["east5","\u4E1C\u4E94\u884C\u653F\u697C",113,506,509,4,53,1,"\u697C\u4F53\u9AD8\u51FA\u6E56\u5CB8\u7684\u6559\u5B66\u697C\uFF0C\u65C1\u8FB9\u8FDE\u7740\u62A5\u544A\u5385\u3002\u628A\u89C6\u89D2\u62C9\u8FDC\uFF0C\u53EF\u4EE5\u770B\u5230\u5B83\u548C\u56FE\u4E66\u9986\u5206\u5904\u4E5D\u6D32\u6E56\u5357\u5317\u3002"],["east8","\u4E1C\u516B\u697C",115,43,305,87,69,1,"\u5F27\u5F62\u4E3B\u697C\u9760\u8FD1\u56DB\u6D77\u6E56\u897F\u4FA7\uFF0C\u7FFC\u697C\u50CF\u6247\u9AA8\u4E00\u6837\u5411\u897F\u5C55\u5F00\u3002\u7ED5\u5230\u53E6\u4E00\u9762\u53EF\u4EE5\u770B\u5230\u6A59\u8272\u6F14\u64AD\u5385\u3002"],["lotus","\u8377\u5858",99,-148,356,15,52,1,"\u5939\u5728\u4E1C\u516B\u697C\u897F\u4FA7\u548C\u897F\u533A\u4E4B\u95F4\u7684\u72ED\u957F\u6C34\u9762\u3002\u6CBF\u5CB8\u5411\u5317\u8D70\uFF0C\u53EF\u4EE5\u770B\u5230\u5E73\u53F0\u548C\u653E\u5C04\u72B6\u7684\u7FFC\u697C\u3002"],["track","\u4E1C\u533A\u8FD0\u52A8\u573A",127,750,-23,-14,76,2,"\u4E24\u4FA7\u770B\u53F0\u4E4B\u95F4\u662F\u8DD1\u9053\u548C\u8349\u576A\u3002\u4E1C\u4FA7\u7D27\u90BB\u4F53\u80B2\u9986\uFF0C\u5357\u9762\u9694\u7740\u9053\u8DEF\u5C31\u662F\u4E1C\u4E03\u697C\u3002"],["gym","\u4E1C\u533A\u4F53\u80B2\u9986",133,877,38,0,45,2,"\u4ECE\u8FD0\u52A8\u573A\u4E1C\u770B\u53F0\u65C1\u8FB9\u770B\u8FC7\u53BB\uFF0C\u80FD\u770B\u5230\u73AF\u5F62\u73BB\u7483\u7ACB\u9762\u3001\u91D1\u5C5E\u767E\u53F6\u548C\u4E24\u7247\u5411\u4E0A\u7FD8\u7684\u5C4B\u9762\u3002"],["ball","\u4E1C\u533A\u7403\u573A",null,550,-157,25,59,2,"\u6CBF\u8FD0\u52A8\u573A\u5317\u4FA7\u5411\u897F\uFF0C\u80FD\u770B\u5230\u6210\u7247\u7684\u5F69\u8272\u7403\u573A\u3002\u5F80\u5357\u662F\u4E1C\u82D1\u7684\u697C\u7FA4\u3002"],["middle","\u4E2D\u533A\u8FD0\u52A8\u573A",132,-257,146,-4,57,2,"\u4E94\u6D32\u82D1\u5357\u9762\u7684\u8FD0\u52A8\u573A\u3002\u7EE7\u7EED\u5411\u897F\u662F\u66F4\u9AD8\u7684\u897F\u533A\uFF0C\u5F80\u4E1C\u5357\u80FD\u5230\u8377\u5858\u3002"],["westfield","\u897F\u533A\u8FD0\u52A8\u573A",131,-560,154,1,78,2,"\u8DD1\u9053\u897F\u4FA7\u8FD8\u6709\u4E00\u6392\u7403\u573A\u3002\u6CBF\u5C71\u5761\u5F80\u5357\u8D70\uFF0C\u53EF\u4EE5\u53BB\u9F99\u5C71\u82D1\u548C\u6E05\u534E\u697C\u3002"],["dorm","\u4E1C\u82D1 1 \u53F7\u697C",163,533,73,-4,43,3,"\u5728\u9038\u592B\u56FE\u4E66\u9986\u5317\u9762\u3002\u6CBF\u7740\u8FD9\u6392\u5BBF\u820D\u5411\u897F\u8D70\uFF0C\u80FD\u770B\u5230\u79D1\u5927\u82D1\u548C\u66F4\u591A\u4E1C\u82D1\u697C\u680B\u3002"],["keda","\u79D1\u5927\u82D1",167,375,30,-5,55,3,"\u4F4D\u4E8E\u4E1C\u82D1\u697C\u7FA4\u4E4B\u95F4\u3002\u62AC\u9AD8\u89C6\u89D2\u770B\uFF0C\u4E1C\u5357\u65B9\u5411\u662F\u56FE\u4E66\u9986\uFF0C\u897F\u5357\u65B9\u5411\u662F\u56DB\u6D77\u6E56\u3002"],["longxi","\u9F99\u6EAA\u82D1",185,109,4,-4,52,3,"\u5468\u56F4\u662F\u4E1C\u82D1\u7684\u751F\u6D3B\u533A\u3002\u6CBF\u5357\u9762\u9053\u8DEF\u5411\u4E1C\u8D70\u80FD\u5230\u79D1\u5927\u82D1\uFF0C\u5411\u897F\u53EF\u4EE5\u7EE7\u7EED\u4E0A\u5761\u3002"],["wuzhou","\u4E94\u6D32\u82D1",174,-250,57,15,49,3,"\u697C\u7FA4\u987A\u7740\u5C71\u52BF\u5C55\u5F00\u3002\u5B83\u7684\u5357\u9762\u662F\u4E2D\u533A\u8FD0\u52A8\u573A\uFF0C\u5317\u9762\u548C\u897F\u9762\u90FD\u6709\u4E1C\u82D1\u697C\u680B\u3002"],["hill","\u4E1C\u82D1\u5317\u5761",193,-359,-190,115,71,3,"\u8FD9\u91CC\u80FD\u770B\u5230\u987A\u5C71\u5761\u5E03\u7F6E\u7684\u4E1C\u82D1\u697C\u680B\u3002\u5411\u5357\u4E0B\u5761\u80FD\u56DE\u5230\u4E94\u6D32\u82D1\u4E00\u5E26\u3002"],["north","\u5317\u4FA7\u6797\u5730",null,-616,-365,-168,103,3,"\u628A\u5730\u56FE\u62C9\u8FDC\uFF0C\u770B\u770B\u5317\u4FA7\u5C71\u6797\u91CC\u5F2F\u66F2\u7684\u9053\u8DEF\u3002\u5F80\u5357\u4E0B\u5C71\u53EF\u4EE5\u5230\u897F\u533A\u8FD0\u52A8\u573A\u3002"],["willow","\u67F3\u6C60",94,-794.1,98.54,53,49,4,"\u897F\u533A\u7684\u5C0F\u6C34\u9762\uFF0C\u6C60\u8FB9\u80FD\u627E\u5230\u767D\u4EAD\u3001\u897F\u4EAD\u548C\u6C34\u4E0A\u6C40\u6B65\u3002\u7EE7\u7EED\u5411\u5357\u80FD\u5230\u6E05\u534E\u697C\u3002"],["qinghua","\u6E05\u534E\u697C",214,-756,351,86,48,4,"\u770B\u4E00\u770B\u77F3\u780C\u5916\u5899\u3001\u5761\u5C4B\u9762\u3001\u5E38\u6625\u85E4\u548C\u5EAD\u9662\u3002\u5B83\u5728\u897F\u533A\u56FE\u4E66\u9986\u897F\u5357\u65B9\u5411\u3002"],["westlib","\u897F\u533A\u56FE\u4E66\u9986",213,-659,304,87,52,4,"\u897F\u533A\u7684\u56FE\u4E66\u9986\uFF0C\u9760\u8FD1\u6E05\u534E\u697C\u3002\u8FD9\u91CC\u53EF\u4EE5\u7ED5\u697C\u89C2\u5BDF\u5916\u89C2\uFF0C\u4E94\u5C42\u53EF\u8FDB\u5165\u7684\u9038\u592B\u56FE\u4E66\u9986\u5728\u4E1C\u8FB9\u3002"],["longshan","\u9F99\u5C71\u82D1",210,-613,358,57,45,4,"\u4ECE\u8FD9\u91CC\u5F80\u897F\u8D70\u53EF\u4EE5\u5230\u897F\u533A\u56FE\u4E66\u9986\uFF0C\u5411\u5357\u5219\u80FD\u770B\u5230\u897F\u82D1\u697C\u7FA4\u6CBF\u5761\u5730\u4E00\u5B57\u6392\u5F00\u3002"],["west4","\u897F 4 \u697C",211,-643,415,100,44,4,"\u6CBF\u6E05\u534E\u8DEF\u4E00\u5E26\u5F80\u5357\u8D70\uFF0C\u897F\u4FA7\u662F\u6E05\u82AC\u82D1\uFF0C\u4E1C\u4FA7\u662F\u897F\u82D1\u3002\u7AD9\u5230\u5761\u4E0A\u89C2\u5BDF\u697C\u95F4\u9AD8\u5DEE\u3002"],["qingfen","\u6E05\u82AC\u82D1",222,-674,494,94,49,4,"\u5728\u6E05\u534E\u697C\u7684\u5357\u9762\u3002\u79BB\u5F00\u6E05\u82AC\u82D1\u5F80\u4E1C\u4E0A\u5761\uFF0C\u53EF\u4EE5\u770B\u89C1\u897F\u82D1\u7684\u957F\u6761\u697C\u7FA4\u3002"],["westdorm","\u897F\u82D1",206,-502,519,108,70,4,"\u4E03\u3001\u516B\u3001\u4E5D\u53F7\u697C\u6CBF\u5761\u5730\u6392\u5F00\u3002\u4ECE\u9AD8\u5904\u5F80\u897F\u770B\u80FD\u671B\u89C1\u6E05\u82AC\u82D1\u548C\u6E05\u534E\u8DEF\u3002"],["friend","\u53CB\u8C0A\u697C",212,-543,687,89,53,4,"\u5728\u897F\u82D1\u5357\u8FB9\u3002\u8FD9\u91CC\u5F80\u4E1C\u5357\u65B9\u5411\u8D70\uFF0C\u5C71\u5761\u9010\u6E10\u8FC7\u6E21\u5230\u9F99\u5C71\u8DEF\u6CBF\u7EBF\u7684\u9662\u843D\u3002"],["northwest","\u897F\u5317\u7403\u573A",null,-810,-154,-100,66,4,"\u8FD9\u7EC4\u7403\u573A\u9760\u8FD1\u5317\u4FA7\u6797\u5730\u3002\u5F80\u5357\u7ECF\u8FC7\u897F\u533A\u697C\u7FA4\uFF0C\u53EF\u4EE5\u5230\u67F3\u6C60\u548C\u6E05\u534E\u697C\u3002"],["canteen","\u53D9\u793C\u56ED\u9910\u5385",200,215,557,180,42,5,"\u4ECE\u5317\u4FA7\u6CBF\u8DEF\u8FC7\u6765\uFF0C\u4E1C\u9762\u662F\u5927\u7247\u519C\u56ED\uFF0C\u5411\u5357\u7ED5\u884C\u8FD8\u80FD\u770B\u5230\u6C34\u7A3B\u7814\u7A76\u6240\u3002"],["farm","\u519C\u56ED\u8BD5\u9A8C\u7530",332,305,688,78,75,5,"\u4E00\u5757\u5757\u8BD5\u9A8C\u7530\u4E0E\u62F1\u9876\u68DA\u5BA4\u7EC4\u6210\u4E86\u5357\u9762\u7684\u519C\u56ED\u3002\u5F80\u4E1C\u662F\u7EFC\u5408\u697C\u548C\u4E1C\u4E5D\u697C\u3002"],["complex","\u7EFC\u5408\u697C",197,486,568,179,58,5,"\u519C\u56ED\u548C\u4E1C\u4E5D\u697C\u4E4B\u95F4\u7684\u5EFA\u7B51\u3002\u5411\u5317\u56DE\u5230\u4E1C\u4E94\u884C\u653F\u697C\uFF0C\u5F80\u897F\u662F\u8BD5\u9A8C\u7530\u548C\u68DA\u5BA4\u3002"],["garden","\u82B1\u56ED\u8DEF",249,140,807,68,79,5,"\u6821\u56ED\u5357\u4FA7\u80FD\u770B\u89C1\u6210\u7247\u5761\u9876\u4F4F\u5B85\u3002\u6CBF\u82B1\u56ED\u8DEF\u5411\u5317\uFF0C\u53EF\u4EE5\u56DE\u5230\u519C\u56ED\u548C\u6559\u5B66\u533A\u3002"],["courts","\u9F99\u5C71\u8DEF\u9662\u843D",290,-275,930,76,88,5,"\u5C71\u5761\u4E0A\u6563\u5E03\u7740\u591A\u7EC4\u9662\u843D\u3002\u5411\u897F\u5317\u4E0A\u5761\u53BB\u897F\u82D1\uFF0C\u5411\u4E1C\u53EF\u4EE5\u7A7F\u5230\u82B1\u56ED\u8DEF\u3002"],["south","\u5357\u5761\u6797\u5730",null,-157,1103,-9,85,5,"\u9752\u4E49\u6821\u533A\u9760\u5357\u7684\u4E00\u6BB5\u5C71\u5761\u3002\u62C9\u9AD8\u955C\u5934\uFF0C\u770B\u770B\u6797\u5730\u3001\u4F4E\u77EE\u4F4F\u5B85\u548C\u519C\u56ED\u5728\u5730\u56FE\u4E0A\u7684\u4F4D\u7F6E\u3002"]],Gt=t0.map(([s,t,e,n,i,r,a,l,o],c)=>({id:s,name:t,body:e,x:n,z:i,yaw:r*Math.PI/180,radius:a,area:l,text:o,i:c})),Ue=new Map(Gt.map(s=>[s.id,s])),Ro="gate light east6 east7 east9a library jiuzhou sihai east5 east8 lotus track gym middle westfield keda wuzhou hill north willow qinghua westlib westdorm friend farm garden courts".split(" "),e0=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z);function mn(s,t=Gt){let e=null,n=1/0;for(let i of t){let r=e0(s,i);r<n&&(e=i,n=r)}return{near:e,d:n}}function Co(s,t){if(t.id==="gate")return{x:907.36,z:324.81,h:.015,range:12,pose:{x:916.24,y:2.95,z:326.33,yaw:1.777,tilt:.139,fov:49,range:12},splash:!0};let e=s.owners.get(t.body),{x:n,z:i,yaw:r}=t,a=s.space.height(n,i),l=130,o=.61;e&&(n=e.x,i=e.z,a=e.y+e.height*.27,l=Math.max(52,e.diam*.87,e.height*1.42));let c={library:[530,152,14,108,.339],light:[622,314,12,46,.246],axis:[743,320,5,151,.81],steps:[807,324,3,63,.41],parking:[848,370,3,65,.62],east6:[746,449,14,150,.81],east7:[755,193,14,164,.77],jiuzhou:[508,293,5,184,.64],sihai:[206,291,5,244,.8],deck:[119,301,5,72,.38],east8:[-52,302,12,202,.73],lotus:[-142,326,6.2,69,.61],east5:[503,458,23,142,.31],gym:[878,-41,15,146,.49],track:[762,-44,6,170,.81],willow:[-809,84,43,54,.52],qinghua:[-791,347,48,76,.47],north:[-620,-318,59,315,.72],ball:[549,-163,7,145,.9],south:[-130,1020,30,195,.85],qingfen:[-723,516,42,119,1.03],east9a:[811,626,16,167,.66],east9b:[697,626,16,169,.63],dorm:[537,34,13,101,.61],longshan:[-636,342,65,89,.78],longxi:[114,-37,12,95,.49],wuzhou:[-268,6,40,106,.59],complex:[478,633,12,159,.54],friend:[-576,687,53,110,.64],westdorm:[-550,519,72,208,.81],canteen:[216,585,6,82,.52],east2:[374,273,10,129,.62],east3:[368,348,10,126,.53],garden:[70,819,11,185,.72],courts:[-313,919,39,185,.59]};return c[t.id]&&([n,i,a,l,o]=c[t.id]),{x:n,z:i,h:a,range:l,tilt:o,yaw:r,fly:!0}}var tt=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),se=(s,t,e)=>s+(t-s)*e,rS=Math.PI/180,An=s=>{let t=tt(s);return t*t*(3-2*t)},En=s=>s<1?Math.round(s*100)+" \u5398\u7C73":(s<10?s.toFixed(2).replace(/\.?0+$/,""):Math.round(s))+" \u7C73",Yt=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z);function fr(s=1971){return()=>(s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296)}var Pi=s=>Math.floor(s/60)+":"+("0"+Math.floor(s%60)).slice(-2);function _h(s,t,e){let n=Math.sin(s),i=Math.cos(s);return[t*i+e*n,-t*n+e*i]}var n0=Math.PI,yf=n0/2-Math.atan(.042);var vf=Math.atan(.038),gf=Math.cos(yf),xf=Math.sin(yf),Io=Math.cos(vf),Po=Math.sin(vf),Li=(s,t,e)=>Math.max(t,Math.min(e,s));var i0=(s,t)=>[(s-895)*gf+(t+326)*xf,-(s-895)*xf+(t+326)*gf],s0=(s,t)=>[529.9+s*Io+t*Po,-185.45-s*Po+t*Io],r0=(s,t)=>[(s-529.9)*Io-(t+185.45)*Po,(s-529.9)*Po+(t+185.45)*Io];function da(s,t,e){let n=1;for(;n<t.length-1&&s>t[n];)n++;return e[n-1]+(s-t[n-1])/(t[n]-t[n-1])*(e[n]-e[n-1])}var Rn=(s,t,e)=>{let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let a=e[i],l=e[r];a[1]>t!=l[1]>t&&s<(l[0]-a[0])*(t-a[1])/(l[1]-a[1])+a[0]&&(n=!n)}return n};function _f(s,t){let[e,n,i,r,a]=s.dem,l=new Int32Array(t),o=s.lib,c=s.walk.map(([m,y])=>{let M=m.map(b=>b[0]),_=m.map(b=>b[1]);return{p:m,q:y,x0:Math.min(...M),x1:Math.max(...M),y0:Math.min(..._),y1:Math.max(..._)}});function h(m,y){let M=Li((m-e)/i,0,r-1.001),_=Li((y-n)/i,0,a-1.001),b=Math.floor(M),w=Math.floor(_),A=M-b,v=_-w,T=b+w*r;return((1-v)*((1-A)*l[T]+A*l[T+1])+v*((1-A)*l[T+r]+A*l[T+r+1]))*.001}function d(m,y){let M=da(y,o.y0,o.y1),_=Math.abs(m);if(!o.s0||_<=10.05||_>=20.65||y<1.1||y>31.3)return M;let b=Li((_-10.05)/.98,0,1)*Li((20.65-_)/2.05,0,1)*Li((y-1.1)/5.6,0,1)*Li((31.3-y)/4.2,0,1);return M+b*(da(y,o.s0,o.s1)-M)}function u(m,y){return da(m,o.x0,o.x1)-Math.sign(m)*Li((Math.abs(m)-13)/24,0,1)*(1-Li((y+8)/24,0,1))*5.23}function f(m,y){let M=da(m,o.x1,o.x0);for(let _=0;_<4;_++)M+=.945*(m-u(M,y));return M}function p(m,y){let[M,_]=r0(m,y),b=da(_,o.y1,o.y0),w=f(M,b);if(!o.s0||Math.abs(w)<10.04||Math.abs(w)>20.97||b<1.1||b>31.3)return[w,b];let A=0,v=32;for(let T=0;T<17;T++)b=(A+v)*.5,w=f(M,b),d(w,b)<_?A=b:v=b;return[w,b]}function x(m,y){return s0(u(m,y),d(m,y))}function g(m,y,M=void 0){let[_,b]=i0(m,y),w=h(m,y)+.093;if(Math.abs(_)<18.2&&b>73.26&&b<99.57){let v=Li((b-73.5)/8.533333333333333,0,3),T=Math.floor(v);w=3.84*Math.min(1,(T+Math.min(1,1.25*(v-T)))/3)+.093}for(let v of c)m>=v.x0&&m<=v.x1&&y>=v.y0&&y<=v.y1&&Rn(m,y,v.p)&&(w=v.q);let A=Math.abs(_);if(b>=99.12&&b<=132.115&&A<23.831&&(w=3.915),A>18.67&&A<47.24&&b>=109.375&&b<=129.56)if(M!==void 0&&M<1.49){if(A<26.5||A>37.84||b>119.613)return null;w=.089}else{if(b<109.994&&A<46.19)return w;w=3.932}return A>=26.181&&A<=38.011&&b>73.1&&b<109.375&&(w=.091),M!==void 0&&Math.abs(M-w)>.63?null:w}return{ground:h,height:g,toLib:p,oldLib:x,terraces:c}}var hi={free:"\u81EA\u7531\u541E\u566C",tour:"\u6821\u56ED\u6F2B\u6E38",sandbox:"\u81EA\u7531\u6C99\u76D2",welcome:"\u65B0\u751F\u62A5\u5230",hunt:"\u6821\u56ED\u5BFB\u5B9D",race:"\u4E94\u5206\u949F\u6311\u6218",arena:"\u6821\u56ED\u7ADE\u6280",survival:"\u751F\u5B58\u5708"},No=s=>["tour","welcome","hunt"].includes(s),Ps=s=>["race","arena","survival"].includes(s),mr=300,Uo=[["star","light","\u661F\u8292\u52CB\u7AE0","\u94F6\u8272\u96D5\u5851\u9762\u671D\u4E1C\u95E8\uFF0C\u6CBF\u7740\u4E2D\u8F74\u6765\u5BFB\u627E\u3002"],["ball","track","\u91D1\u8272\u7BEE\u7403","\u53BB\u4E1C\u533A\u4E24\u5EA7\u770B\u53F0\u4E4B\u95F4\uFF0C\u627E\u8DD1\u9053\u65C1\u7684\u91D1\u5149\u3002"],["book","library","\u70EB\u91D1\u501F\u9605\u8BC1","\u8D70\u8FDB\u9038\u592B\u56FE\u4E66\u9986\uFF0C\u53BB\u56DB\u5C42\u7684\u897F\u7FFC\u3002"],["duck","deck","\u6E56\u7554\u5C0F\u9E2D","\u4ECE\u56DB\u6D77\u6E56\u897F\u5CB8\u7684\u89C2\u666F\u53F0\u56DE\u671B\u4E1C\u5CB8\u3002"],["photo","qinghua","\u65E7\u76F8\u673A","\u897F\u533A\u77F3\u5899\u4E0E\u5E38\u6625\u85E4\u65C1\uFF0C\u7559\u4E00\u5F20\u5408\u5F71\u3002"],["leaf","farm","\u91D1\u53F6\u6807\u672C","\u5728\u6559\u5B66\u533A\u5357\u9762\u627E\u6210\u7247\u7684\u8BD5\u9A8C\u7530\u3002"]].map(([s,t,e,n],i)=>({id:s,kind:s,i,where:t,name:e,tip:n,site:Ue.get(t),floor:s==="book"?3:-1})),Di=[["gate","\u6821\u540D\u77F3\u4E0E\u77F3\u6865\u76F8\u671B\uFF0C\u8FDB\u6821\u7684\u7B2C\u4E00\u7AD9\u5728\u54EA\u91CC\uFF1F","steps gate east5","\u4ECE\u77F3\u6865\u5411\u897F\u8D70\uFF0C\u53F0\u9636\u5C3D\u5934\u5C31\u662F\u4E2D\u8F74\u5E7F\u573A\u3002"],["light","\u6CBF\u4E2D\u8F74\u5F80\u897F\uFF0C\u627E\u90A3\u5EA7\u94F6\u8272\u96D5\u5851\u3002","light lotus gym","\u56DE\u5934\u671B\u4E00\u773C\uFF0C\u4E1C\u95E8\u548C\u5E7F\u573A\u51E0\u4E4E\u6392\u6210\u4E00\u6761\u7EBF\u3002"],["track","\u60F3\u7ED5\u8DD1\u9053\u8DD1\u4E00\u5708\uFF0C\u4E1C\u533A\u4F53\u80B2\u9986\u7684\u897F\u9762\u662F\u54EA\u91CC\uFF1F","ball middle track","\u7AD9\u5728\u8DD1\u9053\u4E0A\u770B\u4E24\u4FA7\u770B\u53F0\u3002\u5F80\u5357\u8D70\u80FD\u56DE\u5230\u4E1C\u4E03\u697C\u3002"],["library","\u6211\u5728\u4E5D\u6D32\u6E56\u5317\u5CB8\uFF0C\u5357\u95E8\u6709\u5F27\u5F62\u957F\u5ECA\u3002\u53BB\u54EA\u513F\u501F\u4E66\uFF1F","westlib library east1","\u9986\u91CC\u6709\u4E94\u4E2A\u697C\u5C42\u53EF\u4EE5\u8D70\u3002\u6309\u5730\u56FE\u4E0A\u7684\u5165\u9986\u6309\u94AE\uFF0C\u5C31\u80FD\u53BB\u627E\u91D1\u8272\u501F\u9605\u8BC1\u3002"],["deck","\u4ECE\u56DB\u6D77\u6E56\u897F\u5CB8\u5411\u4E1C\u773A\u671B\uFF0C\u5E94\u8BE5\u53BB\u54EA\u513F\uFF1F","deck jiuzhou willow","\u56DE\u671B\u5BF9\u5CB8\u662F\u6E56\u7554\u6559\u5B66\u533A\u3002\u80CC\u540E\u5C31\u662F\u4E1C\u516B\u697C\u3002"],["qinghua","\u6700\u540E\u53BB\u897F\u533A\uFF0C\u5728\u77F3\u780C\u5916\u5899\u4E0E\u5761\u5C4B\u9762\u524D\u96C6\u5408\u3002","dorm east6 qinghua","\u4ECE\u6E05\u534E\u697C\u5F80\u4E1C\u662F\u897F\u533A\u56FE\u4E66\u9986\u3002\u4F60\u5DF2\u7ECF\u4ECE\u4E1C\u95E8\u4E00\u8DEF\u8D70\u5230\u897F\u533A\u4E86\u3002"]].map(([s,t,e,n])=>({id:s,question:t,options:e.split(" ").map(i=>Ue.get(i)),note:n,site:Ue.get(s)})),bh=[["solar","\u65E5\u5195","#ffd03b","\u521D\u59CB\u5916\u89C2",""],["tide","\u6F6E\u6C50","#4ce3ff","\u5230\u8BBF 5 \u5904\u5730\u6807","rover"],["jade","\u9752\u7AF9","#5df3b5","\u627E\u5230 2 \u4EF6\u7EAA\u5FF5\u7269","collector"],["rose","\u665A\u6A31","#ff7698","\u5728\u81EA\u7531\u541E\u566C\u4E2D\u8FDE\u541E 50 \u4EF6","combo"],["eclipse","\u661F\u8680","#cf94ff","\u5B8C\u6210\u5BFB\u5B9D\u6216\u541E\u4E0B\u6821\u56ED","complete"]].map(([s,t,e,n,i])=>({id:s,name:t,color:e,tip:n,rule:i})),pr=[["burst","\u7206\u5438","\u9707\u8361\u6CE2\u628A\u5468\u56F4\u7684\u5C0F\u7269\u4EF6\u4E00\u8D77\u5377\u8FDB\u6765\u3002",0,2.6,11],["dash","\u75BE\u9A70","\u79FB\u52A8\u63D0\u901F\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u4ECD\u53EF\u968F\u65F6\u505C\u4F4F\u3002",1,3.8,12],["vortex","\u6F29\u6DA1","\u6301\u7EED\u6269\u5927\u5438\u529B\uFF0C\u81EA\u52A8\u5377\u8D70\u8303\u56F4\u5185\u53EF\u541E\u7269\u3002",3,7,20],["slow","\u6162\u65F6\u5149","\u653E\u6162\u7269\u4F53\u4E0B\u843D\u4E0E\u8F66\u6D41\uFF0C\u8FDE\u541E\u5BBD\u9650\u5EF6\u957F\u81F3 5 \u79D2\uFF0C\u5F97\u5206\u7FFB\u500D\u3002",5,9,25],["leap","\u8DC3\u8FC1","\u6CBF\u79FB\u52A8\u65B9\u5411\u5411\u524D\u8DC3\u8FDB\u4E00\u6BB5\u8DDD\u79BB\uFF0C\u9047\u5899\u505C\u4E0B\u3002",7,0,8],["super","\u5927\u80C3\u738B","\u4E34\u65F6\u541E\u4E0B\u5C3A\u5BF8\u4E0A\u9650 1.35 \u500D\u4EE5\u5185\u7684\u76EE\u6807\uFF0C\u81EA\u52A8\u5F00\u542F\u5F3A\u5438\u3002",9,5,26]].map(([s,t,e,n,i,r])=>({id:s,name:t,text:e,stars:n,time:i,cool:r})),Ls=[["begin","\u7B2C\u4E00\u53E3","\u81EA\u7531\u541E\u566C\uFF0C\u4ECE\u82B1\u8349\u5C0F\u77F3\u5F00\u59CB",1,s=>s.eaten],["rover","\u8DEF\u719F\u4E86","\u62B5\u8FBE 5 \u5904\u4E0D\u540C\u5730\u6807",5,s=>s.seen.length],["combo","\u4E00\u6C14\u5475\u6210","\u81EA\u7531\u541E\u566C\uFF0C\u5355\u6B21\u8FDE\u541E 50 \u4EF6",50,s=>s.chain],["shelf","\u4E66\u9999","\u81EA\u7531\u541E\u566C\uFF0C\u5728\u9986\u5185\u541E\u4E0B 100 \u672C\u56FE\u4E66",100,s=>s.books],["bike","\u5355\u8F66\u63A5\u9F99","\u81EA\u7531\u541E\u566C\uFF0C\u7D2F\u8BA1\u541E\u4E0B 25 \u8F86\u5355\u8F66",25,s=>s.bikes],["forest","\u6797\u95F4\u98CE","\u81EA\u7531\u541E\u566C\uFF0C\u7D2F\u8BA1\u541E\u4E0B 1,000 \u68F5\u6811",1e3,s=>s.trees],["tower","\u62D4\u5730\u800C\u8D77","\u81EA\u7531\u541E\u566C\uFF0C\u7B2C\u4E00\u6B21\u541E\u4E0B\u697C\u5B87",1,s=>s.towers],["water","\u4E00\u996E\u800C\u5C3D","\u81EA\u7531\u541E\u566C\uFF0C\u541E\u4E0B\u4E5D\u6D32\u6E56\u6216\u56DB\u6D77\u6E56",1,s=>+s.swallowed.some(t=>t==="sihai"||t==="jiuzhou")],["campus","\u6211\u7231\u897F\u79D1","\u5728\u81EA\u7531\u541E\u566C\u4E2D\u5B8C\u6210\u6700\u540E\u4E00\u53E3",1,s=>s.wins],["visit","\u9010\u5C42\u63A2\u8BBF","\u5230\u8BBF\u9038\u592B\u56FE\u4E66\u9986\u4E94\u5C42\u7A7A\u95F4",5,s=>s.floors.length],["walk","\u4E00\u6761\u8DEF\u7684\u98CE\u666F","\u8D70\u5B8C\u4EFB\u610F\u4E00\u6761\u5BFC\u89C8\u8DEF\u7EBF",1,s=>s.walks.length],["hike","\u7EB5\u6A2A\u9752\u4E49","\u8D70\u5B8C\u5168\u90E8\u516D\u6761\u5BFC\u89C8\u8DEF\u7EBF",6,s=>s.walks.length],["map","\u6821\u56ED\u6D3B\u5730\u56FE","\u6536\u96C6\u5168\u90E8 46 \u679A\u5730\u6807\u5370\u7AE0",46,s=>s.seen.length],["collector","\u62FE\u5149","\u627E\u5230 2 \u4EF6\u4E0D\u540C\u7684\u91D1\u8272\u7EAA\u5FF5\u7269",2,s=>s.trinkets.length],["relics","\u6EE1\u8F7D\u800C\u5F52","\u6536\u9F50 6 \u4EF6\u91D1\u8272\u7EAA\u5FF5\u7269",6,s=>s.trinkets.length],["welcome","\u65B0\u540C\u5B66","\u5B8C\u6210\u65B0\u751F\u62A5\u5230",1,s=>s.welcome],["hunt","\u5BFB\u5B9D\u8FBE\u4EBA","\u5B8C\u6210\u4E00\u8F6E\u6821\u56ED\u5BFB\u5B9D",1,s=>s.hunt],["race","\u5206\u79D2\u5FC5\u4E89","\u5B8C\u6210\u4E00\u573A\u4E94\u5206\u949F\u6311\u6218",1,s=>s.race],["arena","\u5168\u573A\u7126\u70B9","\u8D62\u5F97\u4E00\u573A\u6821\u56ED\u7ADE\u6280",1,s=>s.arena],["survival","\u7559\u5230\u6700\u540E","\u8D62\u5F97\u4E00\u573A\u751F\u5B58\u5708",1,s=>s.survival]].map(([s,t,e,n,i])=>({id:s,name:t,text:e,goal:n,value:i})),Mh=(s,t)=>!s.rule||(s.rule==="complete"?t.hunt>0||t.wins>0:t.badges.includes(s.rule));function bf(s={}){(!s||typeof s!="object")&&(s={});let t={visits:{},scores:{},title:""},e=["wins","best","chain","eaten","books","bikes","trees","towers","welcome","hunt","race","arena","survival"];for(let n of e)t[n]=Number.isFinite(s[n])?Math.max(0,s[n]):0;for(let n of["seen","floors","found","walks","swallowed","trinkets","badges"]){let i=Array.isArray(s[n])?s[n]:[];t[n]=[...new Set(i.filter(r=>n==="floors"?Number.isInteger(r)&&r>=0&&r<5:n==="badges"?Ls.some(a=>a.id===r):n==="trinkets"?Uo.some(a=>a.id===r):n==="walks"||n==="found"?typeof r=="string":Ue.has(r)))]}for(let n of["race","arena","survival","welcome","hunt"])t.scores[n]=Number.isFinite(s.scores?.[n])?Math.max(0,s.scores[n]):0;for(let n of t.seen)t.visits[n]=Number.isSafeInteger(s.visits?.[n])?Math.max(1,s.visits[n]):1;return t.badges.includes(s.title)&&(t.title=s.title),t}function a0(s){return Uo.map(t=>{let e=t.floor!==-1,n=t.floor,i=e?s.lib.ports[n][1]:s.safe(t.site.x,t.site.z,0),r=(a,l)=>e?s.lib.valid(n,a,l):s.allowed(a,l,0)&&!s.geo.water.slice(0,4).some(o=>Rn(a,-l,o));for(let a of e?[5.4,4.1,3.2]:[12,10,8,6])for(let l=0;l<36;l++){let o=t.id==="duck"?-1:t.id==="leaf"?1:0,c=(e?i.yaw:t.site.yaw)+(o+Math.ceil(l*.5)*(l%2?1:-1))*Math.PI/18,h=i.x-a*Math.sin(c),d=i.z-a*Math.cos(c),u=!0;for(let f=1;f<=30;f++)if(!r(i.x+(h-i.x)*f/30,i.z+(d-i.z)*f/30)){u=!1;break}if(u)return{...t,x:h,z:d,h:e?i.h:s.height(h,d),angle:c,anchor:i,scale:e?.85:1.2}}throw Error("\u7EAA\u5FF5\u7269\u6CA1\u6709\u53EF\u7528\u7684\u843D\u70B9 "+t.name)})}var Lo=(s,t)=>{s.includes(t)||s.push(t)},o0=s=>s.badges.length>=12?3:s.badges.length>=6?2:s.badges.length>=2?1:0,Do=class{constructor(t){this.g=t,this.keys=new Map,this.spots=a0(t.w.space);for(let e of Gt)e.body!==null&&this.keys.set(t.w.owners.get(e.body),e.id);this.activeVisits=new Set,this.relics=[]}start(){let t=this.g,e=t.run;this.activeVisits.clear(),this.lastScan=-10,this.lastMedal=-30,this.news=[],this.locked=Ps(e.mode),this.leap=0,this.running=null,this.cooldown=tt(e.cooldown||0,0,30),this.near=null;let n=this.unlocked.find(i=>i.id===e.effect?.id);n?.time&&Number.isFinite(e.effect?.left)&&e.effect.left>0&&!this.locked&&(this.running={...n,left:Math.min(e.effect.left,n.time)}),e.mode==="hunt"&&(e.trinkets??=[]),e.mode==="welcome"&&(e.checks??=0),this.refresh()}get collecting(){return!this.locked&&!this.g.sandbox}get owned(){return this.g.run.mode==="hunt"?this.g.run.trinkets:this.g.book.trinkets}refresh(){this.relics=this.collecting?this.spots.filter(t=>!this.owned.includes(t.id)):[],this.g.run.mode==="hunt"&&!this.relics.some(t=>t.id===this.g.run.seek)&&(this.g.run.seek=this.relics[0]?.id),this.near=null}get sought(){return this.relics.find(t=>t.id===this.g.run.seek)}get playable(){return!this.g.tour&&!this.locked}get unlocked(){return pr.filter(t=>this.g.sandbox||this.g.book.badges.length>=t.stars)}get selected(){return this.unlocked.find(t=>t.id===(this.g.tempSkill||this.g.opts.skill))||pr[0]}get level(){return this.g.sandbox?3:o0(this.g.book)}get pull(){return this.playable?(1+this.level*.065)*(this.is("burst")?2.3:this.is("vortex")?1.55:1):1}get boost(){return this.g.hold||this.is("burst")||this.is("vortex")||this.is("super")}is(t){return this.playable&&this.running?.id===t}select(t){return this.unlocked.some(e=>e.id===t)?(this.g.sandbox?this.g.tempSkill=t:(this.g.opts.skill=t,this.g.ui.saveOptions?.()),!0):!1}cycle(){let t=this.unlocked;if(this.playable){if(t.length<2){this.g.ui.flash("\u83B7\u5F97 1 \u679A\u52CB\u7AE0\u540E\uFF0C\u53EF\u4EE5\u5207\u6362\u5230\u75BE\u9A70");return}this.select(t[(t.indexOf(this.selected)+1)%t.length].id),this.g.ui.flash("\u5DF2\u88C5\u5907 "+this.selected.name)}}use(){let t=this.g;if(!this.playable||!t.playing||t.paused||t.phase!=="play")return;if(this.cooldown>.001){t.ui.flash("\u6280\u80FD\u51B7\u5374  "+Math.ceil(this.cooldown)+" \u79D2");return}let e=this.selected;if(e.id==="leap"){let n=t.p,i={...n},r=Math.hypot(t.vx,t.vz),a=r>.15?t.vx/r:-Math.sin(t.yaw),l=r>.15?t.vz/r:-Math.cos(t.yaw),o=t.indoor?4.5:tt(8+t.d*2.2,8,72);for(let c=0;c<o;c+=.25){let h=n.x+a*.25,d=n.z+l*.25;if(t.indoor?!t.w.space.lib.valid(t.floor,h,d):!t.w.space.allowed(h,d,t.d))break;n.x=h,n.z=d}if(Yt(n,i)<.5){Object.assign(n,i),t.ui.flash("\u524D\u9762\u6709\u906E\u6321\uFF0C\u8F6C\u4E2A\u65B9\u5411\u518D\u8BD5");return}t.indoor||(n.h=t.w.space.height(n.x,n.z)),this.leap=1,t.aim={...n},t.checkAt=0,t.chase.reset(),t.w.scheduled=!0}this.running=e.time?{...e,left:e.time}:null,this.cooldown=e.cool,t.pulse=1,t.forceReady(),t.foley.swoop(),t.ui.flash(e.name+(e.time?"  \xB7  "+e.time+" \u79D2":""))}clear(){this.running=null,this.leap=0}tick(t){this.playable&&(this.leap=Math.max(0,this.leap-t*2),this.cooldown=Math.max(0,this.cooldown-t),this.running&&(this.running.left-=t)<=0&&this.clear())}visit(t,e){if(this.locked)return;let n=this.activeVisits,i=this.g.book;e&&!n.has(t.id)?(n.add(t.id),i.visits[t.id]=(i.visits[t.id]||0)+1):e||n.delete(t.id)}ate(t){let{run:e,book:n}=this.g;if(e.mode!=="free")return;n.chain=Math.max(e.best,n.chain),n.eaten++,t.type==="book"&&n.books++,t.type==="bike"&&n.bikes++,t.type==="tree"&&n.trees++,t.type==="building"&&n.towers++;let i=this.keys.get(t);i&&Lo(n.swallowed,i)}walked(t){this.locked||Lo(this.g.book.walks,t.id)}check(t=!1){let e=this.g,n=e.book,i=!1;for(let r of Ls)if(!n.badges.includes(r.id)&&r.value(n)>=r.goal){n.badges.push(r.id),i=!0;let a=pr.find(l=>l.stars===n.badges.length);t||this.news.push({a:r,skill:a})}i&&e.saveBook()}seek(t,e=!1){let n=this.g,i=this.relics.find(r=>r.id===t);return i?(i.floor>=0&&n.w.owners.get(55).state&&!n.preview&&n.togglePreview(),n.run.seek=t,e?(i.floor===3?n.enter(3,1,!0):n.go({...i.anchor,name:i.site.name,yaw:i.angle}),n.yaw=i.angle,n.chase.reset(),n.ui.toast(i.name,"\u6CBF\u91D1\u8272\u6307\u793A\u9760\u8FD1\u5B83\u5373\u53EF\u6536\u85CF",2100)):i.floor>=0&&n.indoor?(n.run.target=null,n.guide.clear(),n.resume(),(n.floor!==3||n.zone!==1)&&n.ui.toast("\u501F\u9605\u8BC1\u5728\u9986\u5185","\u70B9 4F\uFF0C\u518D\u9009\u62E9\u897F\u7FFC")):i.floor===n.floor&&Yt(n.p,i)<60?(n.run.target=null,n.guide.clear(),n.resume()):n.direct(i.site),!0):!1}scan(){let t=this.g,e=t.run;if(this.near=null,!this.collecting)return;let n=t.tour?1.8:tt(t.d*.48,1.55,5);for(let i of this.relics){if(i.floor!==t.floor)continue;let r=Yt(i,t.p);if(r<n){if(Lo(t.book.trinkets,i.id),e.mode==="hunt"&&Lo(e.trinkets,i.id),e.seek===i.id&&(e.seek=null),this.refresh(),t.foley.unlock(),t.ui.toast("\u62FE\u5230 "+i.name,"\u91D1\u8272\u7EAA\u5FF5\u7269  "+this.owned.length+" / 6",2350),e.mode==="hunt"&&!this.relics.length){this.endAdventure();return}t.record();continue}r<48&&(!this.near||r<Yt(this.near,t.p))&&(this.near=i)}if(e.mode==="welcome"&&e.answer&&Di[e.checks]?.id===e.answer&&!t.indoor){let i=Di[e.checks];if(Yt(i.site,t.p)<15){if(e.checks++,e.answer=null,e.target=null,t.guide.clear(),t.foley.unlock(),e.checks===Di.length){this.endAdventure();return}t.record(),t.ui.plus.quest()}}}update(){let t=this.g;if(!(this.locked&&t.run.mode!=="race")){if(t.run.mode==="race"&&t.run.time>=mr){t.run.time=mr,this.endAdventure();return}if(t.clock-this.lastScan>.095){if(this.lastScan=t.clock,(!t.vista||t.run.mode==="welcome")&&this.scan(),t.phase!=="play"||t.paused)return;this.check()}if(this.news.length&&t.clock-this.lastMedal>5&&t.clock-t.lastDiscovery>2){let{a:e,skill:n}=this.news.shift();this.lastMedal=t.clock,t.ui.plus?.award(e,n)}}}endAdventure(t=null){let e=this.g,n=e.run,i=e.book,r=n.mode,a=t?t.score:r==="race"?n.score:n.time,l=i.scores[r]||0,o=r!=="welcome"&&(!l||(Ps(r)?a>l:a<l));o&&(i.scores[r]=a),(!t||t.win)&&i[r]++,n.finished=!0,this.check(!0),e.finishChallenge({...t,mode:r,record:o,old:l,value:a})}};var rp=0,ru=1,ap=2;var Zs=1,op=2,Wr=3,_i=0,tn=1,xe=2,bi=0,Xr=1,Nn=2,au=3,ou=4,lp=5;var js=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,lu=204,cu=205,xp=206,yp=207,vp=208,_p=209,bp=210,Mp=211,Sp=212,wp=213,Tp=214,hl=0,ul=1,dl=2,Pr=3,fl=4,pl=5,ml=6,gl=7,Bl=0,Ap=1,Ep=2,ri=0,hu=1,uu=2,du=3,fu=4,pu=5,mu=6,gu=7,Yh="attached",Rp="detached",xu=300,gs=301,Ks=302,kl=303,Fl=304,Ka=306,fi=1e3,Cn=1001,Lr=1002,Fe=1003,Ol=1004;var Js=1005;var ge=1006,qr=1007;var Un=1008;var Bn=1009,yu=1010,vu=1011,Yr=1012,zl=1013,ai=1014,un=1015,_n=1016,Vl=1017,Hl=1018,Zr=1020,_u=35902,bu=35899,Mu=1021,Su=1022,bn=1023,pi=1026,xs=1027,Gl=1028,Wl=1029,ys=1030,Xl=1031;var ql=1033,Ja=33776,$a=33777,Qa=33778,to=33779,Yl=35840,Zl=35841,jl=35842,Kl=35843,Jl=36196,$l=37492,Ql=37496,tc=37488,ec=37489,eo=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,yc=36494,vc=36495,_c=36283,bc=36284,no=36285,Mc=36286;var Fs=2300,Os=2301,ol=2302,Zh=2303,jh=2400,Kh=2401,Jh=2402,Cp=2500;var wu=0,io=1,jr=2,Ip=3200;var so=0,Pp=1,Zi="",Ie="srgb",$e="srgb-linear",Sa="linear",ue="srgb";var ll=7680;var Lp=519,Dp=512,Np=513,Up=514,Sc=515,Bp=516,kp=517,wc=518,Fp=519,Tu=35044,qe=35048;var Au="300 es",ei=2e3,Dr=2001;function l0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function c0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Op(){let s=Nr("canvas");return s.style.display="block",s}var Mf={},Ur=null;function wa(...s){let t="THREE."+s.shift();Ur?Ur("log",t,...s):console.log(t,...s)}function zp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Rt(...s){s=zp(s);let t="THREE."+s.shift();if(Ur)Ur("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=zp(s);let t="THREE."+s.shift();if(Ur)Ur("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ks(...s){let t=s.join(" ");t in Mf||(Mf[t]=!0,Rt(...s))}function Vp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hp={[hl]:ul,[dl]:ml,[fl]:gl,[Pr]:pl,[ul]:hl,[ml]:dl,[gl]:fl,[pl]:Pr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,ba=Math.PI/180,zs=180/Math.PI;function ni(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Eu(s,t){return(s%t+t)%t}function h0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function u0(s,t,e){return s!==t?(e-s)/(t-s):0}function Ma(s,t,e){return(1-e)*s+e*t}function d0(s,t,e,n){return Ma(s,t,1-Math.exp(-e*n))}function f0(s,t=1){return t-Math.abs(Eu(s,t*2)-t)}function p0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function m0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function g0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function x0(s,t){return s+Math.random()*(t-s)}function y0(s){return s*(.5-Math.random())}function v0(s){s!==void 0&&(Sf=s);let t=Sf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(s){return s*ba}function b0(s){return s*zs}function M0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function S0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function w0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function T0(s,t,e,n,i){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(l*h,o*d,o*u,l*c);break;case"YZY":s.set(o*u,l*h,o*d,l*c);break;case"ZXZ":s.set(o*d,o*u,l*h,l*c);break;case"XZX":s.set(l*h,o*p,o*f,l*c);break;case"YXY":s.set(o*f,l*h,o*p,l*c);break;case"ZYZ":s.set(o*p,o*f,l*h,l*c);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ti(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Kr={DEG2RAD:ba,RAD2DEG:zs,generateUUID:ni,clamp:Zt,euclideanModulo:Eu,mapLinear:h0,inverseLerp:u0,lerp:Ma,damp:d0,pingpong:f0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:y0,seededRandom:v0,degToRad:_0,radToDeg:b0,isPowerOfTwo:M0,ceilPowerOfTwo:S0,floorPowerOfTwo:w0,setQuaternionFromProperEuler:T0,normalize:me,denormalize:ti},Nt=class s{static{s.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||o!==u||c!==f||h!==p){let g=o*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-l;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,l=Math.sin(l*y)/M,o=o*m+u*l,c=c*m+f*l,h=h*m+p*l,d=d*m+x*l}else{o=o*m+u*l,c=c*m+f*l,h=h*m+p*l,d=d*m+x*l;let y=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=y,c*=y,h*=y,d*=y}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=l*p+h*d+o*f-c*u,t[e+1]=o*p+h*u+c*d-l*f,t[e+2]=c*p+h*f+l*u-o*d,t[e+3]=h*p-l*d-o*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),d=l(r/2),u=o(n/2),f=o(i/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=n+l+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>l&&n>d){let f=2*Math.sqrt(1+n-l-d);this._w=(h-o)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(l>d){let f=2*Math.sqrt(1+l-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+d-n-l);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{static{s.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*i-l*n),h=2*(l*e-r*i),d=2*(r*n-a*e);return this.x=e+o*c+a*d-l*h,this.y=n+o*h+l*c-r*d,this.z=i+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new D,wf=new xn,Ut=class s{static{s.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c)}set(t,e,n,i,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],M=i[4],_=i[7],b=i[2],w=i[5],A=i[8];return r[0]=a*x+l*y+o*b,r[3]=a*g+l*M+o*w,r[6]=a*m+l*_+o*A,r[1]=c*x+h*y+d*b,r[4]=c*g+h*M+d*w,r[7]=c*m+h*_+d*A,r[2]=u*x+f*y+p*b,r[5]=u*g+f*M+p*w,r[8]=u*m+f*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,f=c*r-a*o,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(l*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*o)*x,t[5]=(i*r-l*e)*x,t[6]=f*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-i*c,i*o,-i*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new Ut,Tf=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A0(){let s={enabled:!0,workingColorSpace:$e,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?Sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$e]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),s}var Wt=A0();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gr,xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=Nr("canvas")),gr.width=t.width,gr.height=t.height;let i=gr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E0=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(Th(i[a].image)):r.push(Th(i[a]))}else r=Th(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var R0=0,Ah=new D,Xe=class s extends mi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Cn,i=Cn,r=ge,a=Un,l=bn,o=Bn,c=s.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ni(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=xu;Xe.DEFAULT_ANISOTROPY=1;var Xt=class s{static{s.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],f=o[5],p=o[9],x=o[2],g=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,b=(m+1)/2,w=(h+u)/4,A=(d+x)/4,v=(p+g)/4;return M>_&&M>b?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=A/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=v/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=A/r,i=v/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},r=new Xe(i),a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var St=class s{static{s.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,l,o,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c,h,d,u,f,p,x,g)}set(t,e,n,i,r,a,l,o,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),a=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=l*h,x=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,f=o*d,p=c*h,x=c*d;e[0]=u+x*l,e[4]=p*l-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=f*l-p,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,f=o*d,p=c*h,x=c*d;e[0]=u-x*l,e[4]=-a*d,e[8]=p+f*l,e[1]=f+p*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=l*h,x=l*d;e[0]=o*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=o*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,f=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*o,f=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=l*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,I0)}lookAt(t,e,n){let i=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ss.crossVectors(n,Fn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ss.crossVectors(n,Fn)),ss.normalize(),Bo.crossVectors(Fn,ss),i[0]=ss.x,i[4]=Bo.x,i[8]=Fn.x,i[1]=ss.y,i[5]=Bo.y,i[9]=Fn.y,i[2]=ss.z,i[6]=Bo.z,i[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],M=n[7],_=n[11],b=n[15],w=i[0],A=i[4],v=i[8],T=i[12],R=i[1],P=i[5],L=i[9],k=i[13],I=i[2],F=i[6],H=i[10],X=i[14],et=i[3],q=i[7],K=i[11],nt=i[15];return r[0]=a*w+l*R+o*I+c*et,r[4]=a*A+l*P+o*F+c*q,r[8]=a*v+l*L+o*H+c*K,r[12]=a*T+l*k+o*X+c*nt,r[1]=h*w+d*R+u*I+f*et,r[5]=h*A+d*P+u*F+f*q,r[9]=h*v+d*L+u*H+f*K,r[13]=h*T+d*k+u*X+f*nt,r[2]=p*w+x*R+g*I+m*et,r[6]=p*A+x*P+g*F+m*q,r[10]=p*v+x*L+g*H+m*K,r[14]=p*T+x*k+g*X+m*nt,r[3]=y*w+M*R+_*I+b*et,r[7]=y*A+M*P+_*F+b*q,r[11]=y*v+M*L+_*H+b*K,r[15]=y*T+M*k+_*X+b*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=o*f-c*u,M=l*f-c*d,_=l*u-o*d,b=a*f-c*h,w=a*u-o*h,A=a*d-l*h;return e*(x*y-g*M+m*_)-n*(p*y-g*b+m*w)+i*(p*M-x*b+m*A)-r*(p*_-x*w+g*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*l-n*a,M=e*o-i*a,_=e*c-r*a,b=n*o-i*l,w=n*c-r*l,A=i*c-r*o,v=h*x-d*p,T=h*g-u*p,R=h*m-f*p,P=d*g-u*x,L=d*m-f*x,k=u*m-f*g,I=y*k-M*L+_*P+b*R-w*T+A*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(l*k-o*L+c*P)*F,t[1]=(i*L-n*k-r*P)*F,t[2]=(x*A-g*w+m*b)*F,t[3]=(u*w-d*A-f*b)*F,t[4]=(o*R-a*k-c*T)*F,t[5]=(e*k-i*R+r*T)*F,t[6]=(g*_-p*A-m*M)*F,t[7]=(h*A-u*_+f*M)*F,t[8]=(a*L-l*R+c*v)*F,t[9]=(n*R-e*L-r*v)*F,t[10]=(p*w-x*_+m*y)*F,t[11]=(d*_-h*w-f*y)*F,t[12]=(l*T-a*P-o*v)*F,t[13]=(e*P-n*T+i*v)*F,t[14]=(x*M-p*b-g*y)*F,t[15]=(h*b-d*M+u*y)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=l*d,y=o*c,M=o*h,_=o*d,b=n.x,w=n.y,A=n.z;return i[0]=(1-(x+m))*b,i[1]=(f+_)*b,i[2]=(p-M)*b,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(u+m))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(p+M)*A,i[9]=(g-y)*A,i[10]=(1-(u+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xr.set(i[0],i[1],i[2]).length(),l=xr.set(i[4],i[5],i[6]).length(),o=xr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/l,d=1/o;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,i,r,a,l=ei,o=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(l===ei)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Dr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,l=ei,o=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(o)p=1/(a-r),x=a/(a-r);else if(l===ei)p=-2/(a-r),x=-(a+r)/(a-r);else if(l===Dr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new D,Kn=new St,C0=new D(0,0,0),I0=new D(1,1,1),ss=new D,Bo=new D,Fn=new D,Ef=new St,Rf=new xn,gi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,Cf=new D,yr=new xn,Ni=new St,ko=new D,fa=new D,L0=new D,D0=new xn,If=new D(1,0,0),Pf=new D(0,1,0),Lf=new D(0,0,1),Df={type:"added"},N0={type:"removed"},vr={type:"childadded",child:null},Eh={type:"childremoved",child:null},de=class s extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new gi,n=new xn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new Ut}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(If,t)}rotateY(t){return this.rotateOnAxis(Pf,t)}rotateZ(t){return this.rotateOnAxis(Lf,t)}translateOnAxis(t,e){return Cf.copy(t).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(If,t)}translateY(t){return this.translateOnAxis(Pf,t)}translateZ(t){return this.translateOnAxis(Lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(fa,ko,this.up):Ni.lookAt(ko,fa,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),yr.setFromRotationMatrix(Ni),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),vr.child=t,this.dispatchEvent(vr),vr.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));i.material=l}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};de.DEFAULT_UP=new D(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pe=class extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Rh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Wt.workingColorSpace){if(t=Eu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rh(a,r,t+1/3),this.g=Rh(a,r,t),this.b=Rh(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Wt.workingToColorSpace(ln.copy(this),t),Math.round(Zt(ln.r*255,0,255))*65536+Math.round(Zt(ln.g*255,0,255))*256+Math.round(Zt(ln.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(ln.copy(this),e);let n=ln.r,i=ln.g,r=ln.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case n:o=(i-r)/d+(i<r?6:0);break;case i:o=(r-n)/d+2;break;case r:o=(n-i)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ie){Wt.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,i=ln.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Fo);let n=Ma(rs.h,Fo.h,e),i=Ma(rs.s,Fo.s,e),r=Ma(rs.l,Fo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new pt;pt.NAMES=Gp;var Ea=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ra=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ca=class extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new D,Ui=new D,Ch=new D,Bi=new D,_r=new D,br=new D,Nf=new D,Ih=new D,Ph=new D,Lh=new D,Dh=new Xt,Nh=new Xt,Uh=new Xt,hs=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Jn.subVectors(i,e),Ui.subVectors(n,e),Ch.subVectors(t,e);let a=Jn.dot(Jn),l=Jn.dot(Ui),o=Jn.dot(Ch),c=Ui.dot(Ui),h=Ui.dot(Ch),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*o-l*h)*u,p=(a*h-l*o)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,i,r,a,l,o){return this.getBarycoord(t,e,n,i,Bi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Bi.x),o.addScaledVector(a,Bi.y),o.addScaledVector(l,Bi.z),o)}static getInterpolatedAttribute(t,e,n,i,r,a){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,n),Uh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Uh,r.z),a}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),Ui.subVectors(t,e),Jn.cross(Ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),Jn.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,l;_r.subVectors(i,n),br.subVectors(r,n),Ih.subVectors(t,n);let o=_r.dot(Ih),c=br.dot(Ih);if(o<=0&&c<=0)return e.copy(n);Ph.subVectors(t,i);let h=_r.dot(Ph),d=br.dot(Ph);if(h>=0&&d<=h)return e.copy(i);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0)return a=o/(o-h),e.copy(n).addScaledVector(_r,a);Lh.subVectors(t,r);let f=_r.dot(Lh),p=br.dot(Lh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(br,l);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Nf.subVectors(r,i),l=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Nf,l);let m=1/(g+x+u);return a=x*m,l=u*m,e.copy(n).addScaledVector(_r,a).addScaledVector(br,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pa),zo.subVectors(this.max,pa),Mr.subVectors(t.a,pa),Sr.subVectors(t.b,pa),wr.subVectors(t.c,pa),as.subVectors(Sr,Mr),os.subVectors(wr,Sr),Ds.subVectors(Mr,wr);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Ds.z,Ds.y,as.z,0,-as.x,os.z,0,-os.x,Ds.z,0,-Ds.x,-as.y,as.x,0,-os.y,os.x,0,-Ds.y,Ds.x,0];return!Bh(e,Mr,Sr,wr,zo)||(e=[1,0,0,0,1,0,0,0,1],!Bh(e,Mr,Sr,wr,zo))?!1:(Vo.crossVectors(as,os),e=[Vo.x,Vo.y,Vo.z],Bh(e,Mr,Sr,wr,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new D,new D,new D,new D,new D,new D,new D,new D],$n=new D,Oo=new yn,Mr=new D,Sr=new D,wr=new D,as=new D,os=new D,Ds=new D,pa=new D,zo=new D,Vo=new D,Ns=new D;function Bh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ns.fromArray(s,r);let l=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),o=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var zi=B0();function B0(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,i[o]=24,i[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,i[o]=-c-1,i[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,i[o]=13,i[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,i[o]=24,i[o|256]=24):(n[o]=31744,n[o|256]=64512,i[o]=13,i[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:l}}function k0(s){Math.abs(s)>65504&&Rt("DataUtils.toHalfFloat(): Value out of range."),s=Zt(s,-65504,65504),zi.floatView[0]=s;let t=zi.uint32View[0],e=t>>23&511;return zi.baseTable[e]+((t&8388607)>>zi.shiftTable[e])}function F0(s){let t=s>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[t]+(s&1023)]+zi.exponentTable[t],zi.floatView[0]}var us=class{static toHalfFloat(t){return k0(t)}static fromHalfFloat(t){return F0(t)}},He=new D,Ho=new Nt,O0=0,Ft=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ia=class extends Ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends Ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},z0=new yn,ma=new D,kh=new D,Je=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ma,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(kh)),this.expandByPoint(ma.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},V0=0,Gn=new St,Fh=new de,Tr=new D,On=new yn,ga=new yn,Ke=new D,kt=class s extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?Pa:Ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ga.setFromBufferAttribute(l),this.morphTargetsRelative?(Ke.addVectors(On.min,ga.min),On.expandByPoint(Ke),Ke.addVectors(On.max,ga.max),On.expandByPoint(Ke)):(On.expandByPoint(ga.min),On.expandByPoint(ga.max))}On.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ke.fromBufferAttribute(l,c),o&&(Tr.fromBufferAttribute(t,c),Ke.add(Tr)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[];for(let v=0;v<n.count;v++)l[v]=new D,o[v]=new D;let c=new D,h=new D,d=new D,u=new Nt,f=new Nt,p=new Nt,x=new D,g=new D;function m(v,T,R){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),l[v].add(x),l[T].add(x),l[R].add(x),o[v].add(g),o[T].add(g),o[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let v=0,T=y.length;v<T;++v){let R=y[v],P=R.start,L=R.count;for(let k=P,I=P+L;k<I;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new D,_=new D,b=new D,w=new D;function A(v){b.fromBufferAttribute(i,v),w.copy(b);let T=l[v];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),_.crossVectors(w,T);let P=_.dot(o[v])<0?-1:1;a.setXYZW(v,M.x,M.y,M.z,P)}for(let v=0,T=y.length;v<T;++v){let R=y[v],P=R.start,L=R.count;for(let k=P,I=P+L;k<I;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new D,r=new D,a=new D,l=new D,o=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),f=0,p=0;for(let x=0,g=o.length;x<g;x++){l.isInterleavedBufferAttribute?f=o[x]*l.data.stride+l.offset:f=o[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ft(u,h,d)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);o.push(f)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[o]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},gn=new D,Or=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),i=me(i,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ft(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oh=new D,H0=new D,G0=new Ut,Qn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oh.subVectors(n,e).cross(H0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Oh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||G0.getNormalMatrix(t),i=this.coplanarPoint(Oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},W0=0,vn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Xr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fi=new D,zh=new D,Go=new D,Wo=new D,Vs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zh.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Go),l=Wo.dot(this.direction),o=-Wo.dot(Go),c=Wo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*o-l,u=a*l-o,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u<=-p?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-o),r),f=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(zh).addScaledVector(Go,u),f}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,M=n.z-a.z,_=Math.abs(o),b=Math.abs(c),w=Math.abs(h),A,v,T,R,P,L,k,I,F,H,X,et;if(_>=b&&_>=w?(T=o,L=d,F=p,et=m,o>=0?(A=c,v=h,R=u,P=f,k=x,I=g,H=y,X=M):(A=h,v=c,R=f,P=u,k=g,I=x,H=M,X=y)):b>=w?(T=c,L=u,F=x,et=y,c>=0?(A=h,v=o,R=f,P=d,k=g,I=p,H=M,X=m):(A=o,v=h,R=d,P=f,k=p,I=g,H=m,X=M)):(T=h,L=f,F=g,et=M,h>=0?(A=o,v=c,R=d,P=u,k=p,I=x,H=m,X=y):(A=c,v=o,R=u,P=d,k=x,I=p,H=y,X=m)),T===0)return null;let q=A/T,K=v/T,nt=1/T,Mt=R-q*L,yt=P-K*L,fe=k-q*F,ee=I-K*F,oe=H-q*et,Z=X-K*et,Q=oe*ee-Z*fe,bt=Mt*Z-yt*oe,Bt=fe*yt-ee*Mt;if(i){if(Q<0||bt<0||Bt<0)return null}else if((Q<0||bt<0||Bt<0)&&(Q>0||bt>0||Bt>0))return null;let vt=Q+bt+Bt;if(vt===0)return null;let qt=nt*(Q*L+bt*F+Bt*et);return(vt>0?qt<0:qt>0)?null:this.at(qt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uf=new St,Us=new Vs,Xo=new Je,Bf=new D,qo=new D,Yo=new D,Zo=new D,Vh=new D,jo=new D,kf=new D,Ko=new D,te=class extends de{constructor(t=new kt,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let l=this.morphTargetInfluences;if(r&&l){jo.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],d=r[o];h!==0&&(Vh.fromBufferAttribute(d,t),a?jo.addScaledVector(Vh,h):jo.addScaledVector(Vh.sub(e),h))}e.add(jo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Xo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Xo,Bf)===null||Us.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(Uf.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Uf),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let w=l.getX(_),A=l.getX(_+1),v=l.getX(_+2);i=Jo(this,m,t,n,c,h,d,w,A,v),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=l.getX(g),M=l.getX(g+1),_=l.getX(g+2);i=Jo(this,a,t,n,c,h,d,y,M,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let w=_,A=_+1,v=_+2;i=Jo(this,m,t,n,c,h,d,w,A,v),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,M=g+1,_=g+2;i=Jo(this,a,t,n,c,h,d,y,M,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function X0(s,t,e,n,i,r,a,l){let o;if(t.side===tn?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,t.side===_i,l),o===null)return null;Ko.copy(l),Ko.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ko);return c<e.near||c>e.far?null:{distance:c,point:Ko.clone(),object:s}}function Jo(s,t,e,n,i,r,a,l,o,c){s.getVertexPosition(l,qo),s.getVertexPosition(o,Yo),s.getVertexPosition(c,Zo);let h=X0(s,t,e,n,qo,Yo,Zo,kf);if(h){let d=new D;hs.getBarycoord(kf,qo,Yo,Zo,d),i&&(h.uv=hs.getInterpolatedAttribute(i,l,o,c,d,new Nt)),r&&(h.uv1=hs.getInterpolatedAttribute(r,l,o,c,d,new Nt)),a&&(h.normal=hs.getInterpolatedAttribute(a,l,o,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new D,materialIndex:0};hs.getNormal(qo,Yo,Zo,u.normal),h.face=u,h.barycoord=d}return h}var xa=new Xt,Ff=new Xt,Of=new Xt,q0=new Xt,zf=new St,$o=new D,Hh=new Je,Vf=new St,Gh=new Vs,La=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Je),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(i),t.ray.intersectsSphere(Hh)!==!1&&(Vf.copy(i).invert(),Gh.copy(t.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&Gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Xt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Ff.fromBufferAttribute(i.attributes.skinIndex,t),Of.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(xa.copy(e),e.set(0,0,0,0)):(xa.set(...e,1),e.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Of.getComponent(r);if(a!==0){let l=Ff.getComponent(r);zf.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),e.addScaledVector(q0.copy(xa).applyMatrix4(zf),a)}}return e.isVector4&&(e.w=xa.w),e.applyMatrix4(this.bindMatrixInverse)}},zr=class extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}},xi=class extends Xe{constructor(t=null,e=1,n=1,i,r,a,l,o,c=Fe,h=Fe,d,u){super(null,a,l,o,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new St,Y0=new St,Da=class s{constructor(t=[],e=[]){this.uuid=ni(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new St;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let l=t[r]?t[r].matrixWorld:Y0;Hf.multiplyMatrices(l,e[r]),Hf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new xi(e,t,t,bn,un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Rt("Skeleton: No bone found with UUID:",r),a=new zr),this.bones.push(a),this.boneInverses.push(new St().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let l=n[i];t.boneInverses.push(l.toArray())}return t}},Wn=class extends Ft{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new St,Gf=new St,Qo=[],Wf=new yn,Z0=new St,ya=new te,va=new Je,cn=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Z0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Wf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),va.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ar),Gf.multiplyMatrices(n,Ar),ya.matrixWorld=Gf,ya.raycast(t,Qo);for(let a=0,l=Qo.length;a<l;a++){let o=Qo[a];o.instanceId=r,o.object=this,e.push(o)}Qo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(i*this.count),i,this.count,Gl,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new Je,j0=new Nt(.5,.5),tl=new D,yi=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let i=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(i[0].setComponents(c-a,f-h,m-p,b-y).normalize(),i[1].setComponents(c+a,f+h,m+p,b+y).normalize(),i[2].setComponents(c+l,f+d,m+x,b+M).normalize(),i[3].setComponents(c-l,f-d,m-x,b-M).normalize(),n)i[4].setComponents(o,u,g,_).normalize(),i[5].setComponents(c-o,f-u,m-g,b-_).normalize();else if(i[4].setComponents(c-o,f-u,m-g,b-_).normalize(),e===ei)i[5].setComponents(c+o,f+u,m+g,b+_).normalize();else if(e===Dr)i[5].setComponents(o,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=j0.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(tl.x=i.normal.x>0?t.max.x:t.min.x,tl.y=i.normal.y>0?t.max.y:t.min.y,tl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vr=class extends vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_l=new D,bl=new D,Xf=new St,_a=new Vs,el=new Je,Wh=new D,qf=new D,Hs=class extends de{constructor(t=new kt,e=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)_l.fromBufferAttribute(e,i-1),bl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=_l.distanceTo(bl);t.setAttribute("lineDistance",new jt(n,1))}else Rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Xf.copy(i).invert(),_a.copy(t.ray).applyMatrix4(Xf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),M=nl(this,t,_a,o,m,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=nl(this,t,_a,o,x,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=nl(this,t,_a,o,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=nl(this,t,_a,o,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function nl(s,t,e,n,i,r,a){let l=s.geometry.attributes.position;if(_l.fromBufferAttribute(l,i),bl.fromBufferAttribute(l,r),e.distanceSqToSegment(_l,bl,Wh,qf)>n)return;Wh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Wh);if(!(c<t.near||c>t.far))return{distance:c,point:qf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Yf=new D,Zf=new D,Gs=class extends Hs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Yf.fromBufferAttribute(e,i),Zf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yf.distanceTo(Zf);t.setAttribute("lineDistance",new jt(n,1))}else Rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends Hs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Hr=class extends vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jf=new St,$h=new Vs,il=new Je,sl=new D,Pn=class extends de{constructor(t=new kt,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;jf.copy(i).invert(),$h.copy(t.ray).applyMatrix4(jf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let g=c.getX(p);sl.fromBufferAttribute(d,g),Kf(sl,g,o,i,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)sl.fromBufferAttribute(d,p),Kf(sl,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Kf(s,t,e,n,i,r,a){let l=$h.distanceSqToPoint(s);if(l<e){let o=new D;$h.closestPointToPoint(s,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ua=class extends Xe{constructor(t=[],e=gs,n,i,r,a,l,o,c,h){super(t,e,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Xe{constructor(t,e,n,i,r,a,l,o,c){super(t,e,n,i,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends Xe{constructor(t,e,n=ai,i,r,a,l=Fe,o=Fe,c,h=pi,d=1){if(h!==pi&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ml=class extends ds{constructor(t,e=ai,n=gs,i,r,a=Fe,l=Fe,o,c=pi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xn=class s extends kt{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function p(x,g,m,y,M,_,b,w,A,v,T){let R=_/A,P=b/v,L=_/2,k=b/2,I=w/2,F=A+1,H=v+1,X=0,et=0,q=new D;for(let K=0;K<H;K++){let nt=K*P-k;for(let Mt=0;Mt<F;Mt++){let yt=Mt*R-L;q[x]=yt*y,q[g]=nt*M,q[m]=I,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=w>0?1:-1,h.push(q.x,q.y,q.z),d.push(Mt/A),d.push(1-K/v),X+=1}}for(let K=0;K<v;K++)for(let nt=0;nt<A;nt++){let Mt=u+nt+F*K,yt=u+nt+F*(K+1),fe=u+(nt+1)+F*(K+1),ee=u+(nt+1)+F*K;o.push(Mt,yt,ee),o.push(yt,fe,ee),et+=6}l.addGroup(f,et,T),f+=et,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hi=class s extends kt{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function y(){let _=new D,b=new D,w=0,A=(e-t)/n;for(let v=0;v<=r;v++){let T=[],R=v/r,P=R*(e-t)+t;for(let L=0;L<=i;L++){let k=L/i,I=k*o+l,F=Math.sin(I),H=Math.cos(I);b.x=P*F,b.y=-R*n+g,b.z=P*H,d.push(b.x,b.y,b.z),_.set(F,A,H).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-R),T.push(p++)}x.push(T)}for(let v=0;v<i;v++)for(let T=0;T<r;T++){let R=x[T][v],P=x[T+1][v],L=x[T+1][v+1],k=x[T][v+1];(t>0||T!==0)&&(h.push(R,P,k),w+=3),(e>0||T!==r-1)&&(h.push(P,L,k),w+=3)}c.addGroup(m,w,0),m+=w}function M(_){let b=p,w=new Nt,A=new D,v=0,T=_===!0?t:e,R=_===!0?1:-1;for(let L=1;L<=i;L++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),p++;let P=p;for(let L=0;L<=i;L++){let I=L/i*o+l,F=Math.cos(I),H=Math.sin(I);A.x=T*H,A.y=g*R,A.z=T*F,d.push(A.x,A.y,A.z),u.push(0,R,0),w.x=F*.5+.5,w.y=H*.5*R+.5,f.push(w.x,w.y),p++}for(let L=0;L<i;L++){let k=b+L,I=P+L;_===!0?h.push(I,I+1,k):h.push(I+1,I,k),v+=3}c.addGroup(m,v,_===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class s extends Hi{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,i,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class s extends kt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];l(i),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let M=new D,_=new D,b=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],_),f(e[w+2],b),o(M,_,b,y)}function o(y,M,_,b){let w=b+1,A=[];for(let v=0;v<=w;v++){A[v]=[];let T=y.clone().lerp(_,v/w),R=M.clone().lerp(_,v/w),P=w-v;for(let L=0;L<=P;L++)L===0&&v===w?A[v][L]=T:A[v][L]=T.clone().lerp(R,L/P)}for(let v=0;v<w;v++)for(let T=0;T<2*(w-v)-1;T++){let R=Math.floor(T/2);T%2===0?(u(A[v][R+1]),u(A[v+1][R]),u(A[v][R])):(u(A[v][R+1]),u(A[v+1][R+1]),u(A[v+1][R]))}}function c(y){let M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=g(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;a.push(_,1-b)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],b=a[y+4],w=Math.max(M,_,b),A=Math.min(M,_,b);w>.9&&A<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new D,M=new D,_=new D,b=new D,w=new Nt,A=new Nt,v=new Nt;for(let T=0,R=0;T<r.length;T+=9,R+=6){y.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),w.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),v.set(a[R+4],a[R+5]),b.copy(y).add(M).add(_).divideScalar(3);let P=g(b);x(w,R+0,y,P),x(A,R+2,M,P),x(v,R+4,_,P)}}function x(y,M,_,b){b<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Oa=class s extends Sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var hn=class s extends kt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,d=t/l,u=e/o,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let M=0;M<c;M++){let _=M*d-r;p.push(_,-y,0),x.push(0,0,1),g.push(M/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let y=0;y<l;y++){let M=y+c*m,_=y+c*(m+1),b=y+1+c*(m+1),w=y+1+c*m;f.push(M,_,w),f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ws=class s extends kt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,_=a+M*l,b=t*Math.cos(_),w=Math.sqrt(t*t-b*b),A=0;m===0&&a===0?A=.5/e:m===n&&o===Math.PI&&(A=-.5/e);for(let v=0;v<=e;v++){let T=v/e,R=i+T*r;d.x=-w*Math.cos(R),d.y=b,d.z=w*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+A,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=h[m][y+1],_=h[m][y],b=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&f.push(M,_,w),(m!==n-1||o<Math.PI)&&f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var za=class s extends kt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let g=a+x/n*l;for(let m=0;m<=i;m++){let y=m/i*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,y=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,_=(i+1)*x+g;o.push(m,y,_),o.push(y,M,_)}this.setIndex(o),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function $s(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Jf(i))i.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Jf(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function dn(s){let t={};for(let e=0;e<s.length;e++){let n=$s(s[e]);for(let i in n)t[i]=n[i]}return t}function Jf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function K0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ru(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var Wp={clone:$s,merge:dn},J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=K0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"m4":this.uniforms[n].value=new St().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ii=class extends vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ln=class extends ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fs=class extends vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tl=class extends vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function cl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Q0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function $f(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let l=e[r]*t;for(let o=0;o!==t;++o)i[a++]=s[l+o]}return i}function tx(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}var vi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends vi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,l=2*e-n;break;case Jh:r=i.length-2,l=e+i[r]-i[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Kh:a=t,o=2*n-e;break;case Jh:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let b=0;b!==l;++b)r[b]=m*a[h+b]+y*a[c+b]+M*a[o+b]+_*a[d+b];return r}},Rl=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},Cl=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends vi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),x=1-p;for(let g=0;g!==l;++g)r[g]=a[c+g]*x+a[o+g]*p;return r}let u=l*2,f=t-1;for(let p=0;p!==l;++p){let x=a[c+p],g=a[o+p],m=f*u+p*2,y=d[m],M=d[m+1],_=t*u+p*2,b=h[_],w=h[_+1],A=nx(n,e,y,b,i);r[p]=Xp(A,x,M,w,g)}return r}};function Xp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function ex(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function nx(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let l=Xp(r,t,e,n,i)-s;if(Math.abs(l)<1e-10)break;let o=ex(r,t,e,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cs(e,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cs(t.times,Array),values:cs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),cl(t.settings)&&(n.settings={inTangents:cs(t.settings.inTangents,Array),outTangents:cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case Os:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;cl(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Dt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Dt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(i!==void 0&&c0(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ol,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(i)o=!0;else{let d=l*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,cl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Qf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Os;var Gi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Fs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};Va.prototype.ValueTypeName="color";var Wi=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};Wi.prototype.ValueTypeName="number";var Pl=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(i-e),c=t*l;for(let h=c+l;c!==h;c+=4)xn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Xi=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Dn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};ps.prototype.ValueTypeName="vector";var Ha=class{constructor(t="",e=-1,n=[],i=Cp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,l=n.length;a!==l;++a)e.push(sx(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=Q0(o);o=$f(o,1,h),c=$f(c,1,h),!i&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new Wi(".morphTargetInfluences["+e[l].name+"]",o,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=t.length;l<o;l++){let c=t[l],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function ix(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return Va;case"quaternion":return Xi;case"bool":case"boolean":return Gi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function sx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ix(s.type);if(s.times===void 0){let n=[],i=[];tx(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),cl(s.settings)&&(e.settings={inTangents:cs(s.settings.inTangents,Float32Array),outTangents:cs(s.settings.outTangents,Float32Array)}),e}var di={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(tp(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!tp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function tp(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(t,e,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qp=new Ll,si=class{constructor(t){this.manager=t!==void 0?t:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Qh=class extends Error{constructor(t,e){super(t),this.response=e}},Xs=class extends si{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=di.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Oi[t]!==void 0){Oi[t].push({onLoad:e,onProgress:n,onError:i});return}Oi[t]=[],Oi[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,g=new ReadableStream({start(m){y();function y(){d.read().then(({done:M,value:_})=>{if(M)m.close();else{x+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,A=h.length;w<A;w++){let v=h[w];v.onProgress&&v.onProgress(b)}m.enqueue(_),y()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{di.add(`file:${t}`,c);let h=Oi[t];delete Oi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Oi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Oi[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=new WeakMap,Dl=class extends si{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=di.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Er.get(a);d===void 0&&(d=[],Er.set(a,d)),d.push({onLoad:e,onError:i})}return a}let l=Nr("img");function o(){h(),e&&e(this);let d=Er.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Er.delete(this),r.manager.itemEnd(t)}function c(d){h(),i&&i(d),di.remove(`image:${t}`);let u=Er.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Er.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),di.add(`image:${t}`,l),r.manager.itemStart(t),l.src=t,l}};var Ga=class extends si{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xi,l=new Xs(this.manager);return l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(t,function(o){let c;try{c=r.parse(o)}catch(h){i!==void 0?i(h):Dt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new xi;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Cn,t.wrapT=e.wrapT!==void 0?e.wrapT:Cn,t.magFilter=e.magFilter!==void 0?e.magFilter:ge,t.minFilter=e.minFilter!==void 0?e.minFilter:ge,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Un),e.mipmapCount===1&&(t.minFilter=ge),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Wa=class extends si{constructor(t){super(t)}load(t,e,n,i){let r=new Xe,a=new Dl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},qs=class extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xa=class extends qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xh=new St,ep=new D,np=new D,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,o=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rl=new D,al=new xn,ui=new D,qa=class extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rl,al,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(rl,al,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new D,ip=new Nt,sp=new Nt,Ge=class extends qa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,ip,sp),e.subVectors(sp,ip)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ba*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,e-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tu=class extends Gr{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=zs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ya=class extends qs{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},eu=class extends Gr{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},Za=class extends qs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ms=class extends qa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,l=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends Gr{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var qh=new WeakMap,ja=class extends si{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=di.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{qh.has(a)===!0?(i&&i(qh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(t,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),qh.set(o,c),di.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});di.add(`image-bitmap:${t}`,o),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=-90,Cr=1,Nl=class extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ge(Rr,Cr,t,e);i.layers=this.layers,this.add(i);let r=new Ge(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let l=new Ge(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let o=new Ge(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let c=new Ge(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ul=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cu="\\[\\]\\.:\\/",rx=new RegExp("["+Cu+"]","g"),Iu="[^"+Cu+"]",ax="[^"+Cu.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",Iu),lx=/(WCOD+)?/.source.replace("WCOD",ax),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),ux=new RegExp("^"+ox+lx+cx+hx+"$"),dx=["material","materials","bones","map"],iu=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(t){let e=ux.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=iu;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dS=new Float32Array(1);var su=class s{static{s.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Pu(s,t,e,n){let i=fx(n);switch(e){case Mu:return s*t;case Gl:return s*t/i.components*i.byteLength;case Wl:return s*t/i.components*i.byteLength;case ys:return s*t*2/i.components*i.byteLength;case Xl:return s*t*2/i.components*i.byteLength;case Su:return s*t*3/i.components*i.byteLength;case bn:return s*t*4/i.components*i.byteLength;case ql:return s*t*4/i.components*i.byteLength;case Ja:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qa:case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Kl:return Math.max(s,16)*Math.max(t,8)/4;case Yl:case jl:return Math.max(s,8)*Math.max(t,8)/2;case Jl:case $l:case tc:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ql:case eo:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xc:case yc:case vc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case _c:case bc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case no:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fx(s){switch(s){case Bn:case yu:return{byteLength:1,components:1};case Yr:case vu:case _n:return{byteLength:2,components:1};case Vl:case Hl:return{byteLength:2,components:4};case ai:case zl:case un:return{byteLength:4,components:1};case _u:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function pm(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mx(s){let t=new WeakMap;function e(l,o){let c=l.array,h=l.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(o,u),s.bufferData(o,c,h),l.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,o,c){let h=o.array,d=o.updateRanges;if(s.bindBuffer(c,l),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(s.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:i,remove:r,update:a}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ix=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,l1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,c1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ey=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ry=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ty=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ny=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Uy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,By=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ky=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:gx,alphahash_pars_fragment:xx,alphamap_fragment:yx,alphamap_pars_fragment:vx,alphatest_fragment:_x,alphatest_pars_fragment:bx,aomap_fragment:Mx,aomap_pars_fragment:Sx,batching_pars_vertex:wx,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Ex,bsdfs:Rx,iridescence_fragment:Cx,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Nx,color_fragment:Ux,color_pars_fragment:Bx,color_pars_vertex:kx,color_vertex:Fx,common:Ox,cube_uv_reflection_fragment:zx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Gx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:Zx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Kx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:l1,envmap_vertex:$x,fog_vertex:Qx,fog_pars_vertex:t1,fog_fragment:e1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:a1,lights_pars_begin:o1,lights_toon_fragment:c1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:d1,lights_physical_fragment:f1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:g1,lights_fragment_end:x1,lightprobes_pars_fragment:y1,logdepthbuf_fragment:v1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:M1,map_fragment:S1,map_pars_fragment:w1,map_particle_fragment:T1,map_particle_pars_fragment:A1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:I1,morphnormal_vertex:P1,morphtarget_pars_vertex:L1,morphtarget_vertex:D1,normal_fragment_begin:N1,normal_fragment_maps:U1,normal_pars_fragment:B1,normal_pars_vertex:k1,normal_vertex:F1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:G1,opaque_fragment:W1,packing:X1,premultiplied_alpha_fragment:q1,project_vertex:Y1,dithering_fragment:Z1,dithering_pars_fragment:j1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:J1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:Q1,shadowmap_vertex:ty,shadowmask_pars_fragment:ey,skinbase_vertex:ny,skinning_pars_vertex:iy,skinning_vertex:sy,skinnormal_vertex:ry,specularmap_fragment:ay,specularmap_pars_fragment:oy,tonemapping_fragment:ly,tonemapping_pars_fragment:cy,transmission_fragment:hy,transmission_pars_fragment:uy,uv_pars_fragment:dy,uv_pars_vertex:fy,uv_vertex:py,worldpos_vertex:my,background_vert:gy,background_frag:xy,backgroundCube_vert:yy,backgroundCube_frag:vy,cube_vert:_y,cube_frag:by,depth_vert:My,depth_frag:Sy,distance_vert:wy,distance_frag:Ty,equirect_vert:Ay,equirect_frag:Ey,linedashed_vert:Ry,linedashed_frag:Cy,meshbasic_vert:Iy,meshbasic_frag:Py,meshlambert_vert:Ly,meshlambert_frag:Dy,meshmatcap_vert:Ny,meshmatcap_frag:Uy,meshnormal_vert:By,meshnormal_frag:ky,meshphong_vert:Fy,meshphong_frag:Oy,meshphysical_vert:zy,meshphysical_frag:Vy,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Wy,points_frag:Xy,shadow_vert:qy,shadow_frag:Yy,sprite_vert:Zy,sprite_frag:jy},dt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Si={basic:{uniforms:dn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:dn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:dn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:dn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:dn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:dn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:dn([dt.points,dt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:dn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:dn([dt.common,dt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:dn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:dn([dt.sprite,dt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:dn([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:dn([dt.lights,dt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Si.physical={uniforms:dn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Tc={r:0,b:0,g:0},Ky=new St,mm=new Ut;mm.set(-1,0,0,0,1,0,0,0,1);function Jy(s,t,e,n,i,r){let a=new pt(0),l=i===!0?0:1,o,c,h=null,d=0,u=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1,_=f(y);_===null?g(a,l):_&&_.isColor&&(g(_,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let _=f(M);_&&(_.isCubeTexture||_.mapping===Ka)?(c===void 0&&(c=new te(new Xn(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:$s(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mm),c.material.toneMapped=Wt.getTransfer(_.colorSpace)!==ue,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new te(new hn(2,2),new re({name:"BackgroundMaterial",uniforms:$s(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=Wt.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(o.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null))}function g(y,M){y.getRGB(Tc,Ru(s)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:p,addToRenderList:x,dispose:m}}function $y(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function l(P,L,k,I,F){let H=!1,X=d(P,I,k,L);r!==X&&(r=X,c(r.object)),H=f(P,I,k,F),H&&p(P,I,k,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(P,L,k,I),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function o(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,L,k,I){let F=I.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let X=P.isInstancedMesh===!0?P.id:0,et=H[X];et===void 0&&(et={},H[X]=et);let q=et[k.id];q===void 0&&(q={},et[k.id]=q);let K=q[F];return K===void 0&&(K=u(o()),q[F]=K),K}function u(P){let L=[],k=[],I=[];for(let F=0;F<e;F++)L[F]=0,k[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,L,k,I){let F=r.attributes,H=L.attributes,X=0,et=k.getAttributes();for(let q in et)if(et[q].location>=0){let nt=F[q],Mt=H[q];if(Mt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function p(P,L,k,I){let F={},H=L.attributes,X=0,et=k.getAttributes();for(let q in et)if(et[q].location>=0){let nt=H[q];nt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor));let Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),F[q]=Mt,X++}r.attributes=F,r.attributesNum=X,r.index=I}function x(){let P=r.newAttributes;for(let L=0,k=P.length;L<k;L++)P[L]=0}function g(P){m(P,0)}function m(P,L){let k=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;k[P]=1,I[P]===0&&(s.enableVertexAttribArray(P),I[P]=1),F[P]!==L&&(s.vertexAttribDivisor(P,L),F[P]=L)}function y(){let P=r.newAttributes,L=r.enabledAttributes;for(let k=0,I=L.length;k<I;k++)L[k]!==P[k]&&(s.disableVertexAttribArray(k),L[k]=0)}function M(P,L,k,I,F,H,X){X===!0?s.vertexAttribIPointer(P,L,k,F,H):s.vertexAttribPointer(P,L,k,I,F,H)}function _(P,L,k,I){x();let F=I.attributes,H=k.getAttributes(),X=L.defaultAttributeValues;for(let et in H){let q=H[et];if(q.location>=0){let K=F[et];if(K===void 0&&(et==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),et==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let nt=K.normalized,Mt=K.itemSize,yt=t.get(K);if(yt===void 0)continue;let fe=yt.buffer,ee=yt.type,oe=yt.bytesPerElement,Z=ee===s.INT||ee===s.UNSIGNED_INT||K.gpuType===zl;if(K.isInterleavedBufferAttribute){let Q=K.data,bt=Q.stride,Bt=K.offset;if(Q.isInstancedInterleavedBuffer){for(let vt=0;vt<q.locationSize;vt++)m(q.location+vt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<q.locationSize;vt++)g(q.location+vt);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let vt=0;vt<q.locationSize;vt++)M(q.location+vt,Mt/q.locationSize,ee,nt,bt*oe,(Bt+Mt/q.locationSize*vt)*oe,Z)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q,K.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<q.locationSize;Q++)g(q.location+Q);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let Q=0;Q<q.locationSize;Q++)M(q.location+Q,Mt/q.locationSize,ee,nt,Mt*oe,Mt/q.locationSize*Q*oe,Z)}}else if(X!==void 0){let nt=X[et];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(q.location,nt);break;case 3:s.vertexAttrib3fv(q.location,nt);break;case 4:s.vertexAttrib4fv(q.location,nt);break;default:s.vertexAttrib1fv(q.location,nt)}}}}y()}function b(){T();for(let P in n){let L=n[P];for(let k in L){let I=L[k];for(let F in I){let H=I[F];for(let X in H)h(H[X].object),delete H[X];delete I[F]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let k in L){let I=L[k];for(let F in I){let H=I[F];for(let X in H)h(H[X].object),delete H[X];delete I[F]}}delete n[P.id]}function A(P){for(let L in n){let k=n[L];for(let I in k){let F=k[I];if(F[P.id]===void 0)continue;let H=F[P.id];for(let X in H)h(H[X].object),delete H[X];delete F[P.id]}}}function v(P){for(let L in n){let k=n[L],I=P.isInstancedMesh===!0?P.id:0,F=k[I];if(F!==void 0){for(let H in F){let X=F[H];for(let et in X)h(X[et].object),delete X[et];delete F[H]}delete k[I],Object.keys(k).length===0&&delete n[L]}}}function T(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:T,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Qy(s,t,e){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function tv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==bn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let v=A===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Bn&&A!==un&&!v&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function ev(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Qn,l=new Ut,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,M=y*4,_=m.clippingState||null;o.value=_,_=h(p,u,M,f);for(let b=0;b!==M;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=o.value,p!==!0||g===null){let m=f+x*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(d[M]).applyMatrix4(y,l),a.normal.toArray(g,_),g[_+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var $r=4,nv=6,iv=20,sv=256,ro=new ms,Yp=new pt,Lu=null,Du=0,Nu=0,Uu=!1,rv=new D,Qs=new D,Ec=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:l=rv}=r;Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Nu=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o,l),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Lu,Du,Nu),this._renderer.xr.enabled=Uu,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),Nu=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ge,minFilter:ge,generateMipmaps:!1,type:_n,format:bn,colorSpace:$e,depthBuffer:!1},i=Zp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=av(r)),this._blurMaterial=lv(r,t,e),this._ggxMaterial=ov(r,t,e)}return i}_compileMaterial(t){let e=new te(new kt,t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,n,i,r){let o=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Yp),d.toneMapping=ri,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new te(new Xn,new Qe({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,m=!0):(g.color.copy(Yp),m=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(o.up.set(0,c[M],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+h[M],r.y,r.z)):_===1?(o.up.set(0,0,c[M]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+h[M],r.z)):(o.up.set(0,c[M],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+h[M]));let b=this._cubeSize;Jr(i,_*b,M>2?b:0,b,b),d.setRenderTarget(i),m&&d.render(x,o),d.render(t,o)}d.toneMapping=f,d.autoClear=u,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===gs||t.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jp());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let l=r.uniforms;l.envMap.value=t;let o=this._cubeSize;Jr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,ro)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;let o=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-$r?n-p+$r:0),m=4*(this._cubeSize-x);o.envMap.value=t.texture,o.roughness.value=f,o.mipInt.value=p-e,Jr(r,g,m,3*x,2*x),i.setRenderTarget(r),i.render(l,ro),o.envMap.value=r.texture,o.roughness.value=0,o.mipInt.value=p-n,Jr(t,g,m,3*x,2*x),i.setRenderTarget(t),i.render(l,ro)}_blur(t,e,n,i){let r=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,i,r){let a=this._renderer,l=this._blurMaterial,o=this._lodMeshes[i];o.material=l;let c=l.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-$r?i-this._lodMax+$r:0),u=4*(this._cubeSize-h);Jr(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(o,ro)}};function av(s){let t=[],e=[],n=s,i=s-$r+1+nv;for(let r=0;r<i;r++){let a=Math.pow(2,n);t.push(a);let l=1/(a-2),o=-l,c=1+l,h=[o,o,c,o,c,c,o,o,c,c,o,c],d=6,u=6,f=3,p=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let m=0;m<d;m++){let y=m%3*2/3-1,M=m>2?0:-1,_=[y,M,0,y+2/3,M,0,y+2/3,M+1,0,y,M,0,y+2/3,M+1,0,y,M+1,0];p.set(_,f*u*m);for(let b=0;b<u;b++){let w=h[b*2]*2-1,A=h[b*2+1]*2-1;m===0?Qs.set(1,A,w):m===1?Qs.set(-w,1,-A):m===2?Qs.set(-w,A,1):m===3?Qs.set(-1,A,-w):m===4?Qs.set(-w,-1,A):Qs.set(w,A,-1),Qs.toArray(x,(m*u+b)*f)}}let g=new kt;g.setAttribute("position",new Ft(p,f)),g.setAttribute("outputDirection",new Ft(x,f)),e.push(new te(g,null)),n>$r&&n--}return{lodMeshes:e,sizeLods:t}}function Zp(s,t,e){let n=new In(s,t,e);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ov(s,t,e){return new re({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ic(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function lv(s,t,e){return new re({name:"SphericalGaussianBlur",defines:{SAMPLES:iv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ic(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function jp(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Kp(){return new re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Ic(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Rc=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ua(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Xn(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:bi});r.uniforms.tEquirect.value=e;let a=new te(i,r),l=e.minFilter;return e.minFilter===Un&&(e.minFilter=ge),new Nl(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}};function cv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===kl||f===Fl)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Rc(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,p=f===kl||f===Fl,x=f===gs||f===Ks;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ec(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&o(y)?(n===null&&(n=new Ec(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,f){return f===kl?u.mapping=gs:f===Fl&&(u.mapping=Ks),u}function o(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function hv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ks("WebGLRenderer: "+n+" extension not supported."),i}}}function uv(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function l(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function o(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(p===void 0)return;if(f!==null){let y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){let b=y[M+0],w=y[M+1],A=y[M+2];u.push(b,w,w,A,A,b)}}else{let y=p.array;x=p.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let b=M+0,w=M+1,A=M+2;u.push(b,w,w,A,A,b)}}let g=new(p.count>=65535?Pa:Ia)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:l,update:o,getWireframeAttribute:h}}function dv(s,t,e){let n;function i(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function fv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function pv(s,t,e){let n=new WeakMap,i=new Xt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==d){let T=function(){A.dispose(),n.delete(l),l.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=l.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*d),A=new Ta(w,_,b,d);A.type=un,A.needsUpdate=!0;let v=M*4;for(let R=0;R<d;R++){let P=g[R],L=m[R],k=y[R],I=_*b*4*R;for(let F=0;F<P.count;F++){let H=F*v;f===!0&&(i.fromBufferAttribute(P,F),w[I+H+0]=i.x,w[I+H+1]=i.y,w[I+H+2]=i.z,w[I+H+3]=0),p===!0&&(i.fromBufferAttribute(L,F),w[I+H+4]=i.x,w[I+H+5]=i.y,w[I+H+6]=i.z,w[I+H+7]=0),x===!0&&(i.fromBufferAttribute(k,F),w[I+H+8]=i.x,w[I+H+9]=i.y,w[I+H+10]=i.z,w[I+H+11]=k.itemSize===4?i.w:1)}}u={count:d,texture:A,size:new Nt(_,b)},n.set(l,u),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function mv(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var gv={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function xv(s,t,e,n,i,r){let a=new In(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=new kt;c.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new jt([0,2,0,0,2,0],2));let h=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new te(c,h),u=new ms(-1,1,1,-1,0,1),f=null,p=null,x=!1,g,m=null,y=[],M=!1;this.setSize=function(_,b){a.setSize(_,b),l!==null&&l.setSize(_,b),o!==null&&o.setSize(_,b);for(let w=0;w<y.length;w++){let A=y[w];A.setSize&&A.setSize(_,b)}},this.setEffects=function(_){y=_,M=y.length>0&&y[0].isRenderPass===!0;let b=a.width,w=a.height;y.length>0&&l===null&&(l=new In(b,w,{type:_n,depthBuffer:!1,stencilBuffer:!1}),o=new In(b,w,{type:_n,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<y.length;A++){let v=y[A];v.setSize&&v.setSize(b,w)}},this.begin=function(_,b){if(x||_.toneMapping===ri&&y.length===0)return!1;if(m=b,b!==null){let w=b.width,A=b.height;(a.width!==w||a.height!==A)&&this.setSize(w,A)}return M===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=ri,!0},this.hasRenderPass=function(){return M},this.end=function(_,b){_.toneMapping=g,x=!0;let w=a,A=l;for(let v=0;v<y.length;v++){let T=y[v];T.enabled!==!1&&(T.render(_,A,w,b),T.needsSwap!==!1&&(w=A,A=A===l?o:l))}if(f!==_.outputColorSpace||p!==_.toneMapping){f=_.outputColorSpace,p=_.toneMapping,h.defines={},Wt.getTransfer(f)===ue&&(h.defines.SRGB_TRANSFER="");let v=gv[p];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(m),_.render(d,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c.dispose(),h.dispose()}}var gm=new Xe,Fu=new ds(1,1),xm=new Ta,ym=new vl,vm=new Ua,Jp=[],$p=[],Qp=new Float32Array(16),tm=new Float32Array(9),em=new Float32Array(4);function ta(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Jp[i];if(r===void 0&&(r=new Float32Array(i),Jp[i]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Pc(s,t){let e=$p[t];e===void 0&&(e=new Int32Array(t),$p[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function yv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function _v(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function Mv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;em.set(n),s.uniformMatrix2fv(this.addr,!1,em),Ze(e,n)}}function Sv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;tm.set(n),s.uniformMatrix3fv(this.addr,!1,tm),Ze(e,n)}}function wv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Qp.set(n),s.uniformMatrix4fv(this.addr,!1,Qp),Ze(e,n)}}function Tv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function Ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function Rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function Cv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function Pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Dv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fu.compareFunction=e.isReversedDepthBuffer()?wc:Sc,r=Fu):r=gm,e.setTexture2D(t||r,i)}function Nv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ym,i)}function Uv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vm,i)}function Bv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xm,i)}function kv(s){switch(s){case 5126:return yv;case 35664:return vv;case 35665:return _v;case 35666:return bv;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Ev;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Bv}}function Fv(s,t){s.uniform1fv(this.addr,t)}function Ov(s,t){let e=ta(t,this.size,2);s.uniform2fv(this.addr,e)}function zv(s,t){let e=ta(t,this.size,3);s.uniform3fv(this.addr,e)}function Vv(s,t){let e=ta(t,this.size,4);s.uniform4fv(this.addr,e)}function Hv(s,t){let e=ta(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Gv(s,t){let e=ta(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wv(s,t){let e=ta(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Xv(s,t){s.uniform1iv(this.addr,t)}function qv(s,t){s.uniform2iv(this.addr,t)}function Yv(s,t){s.uniform3iv(this.addr,t)}function Zv(s,t){s.uniform4iv(this.addr,t)}function jv(s,t){s.uniform1uiv(this.addr,t)}function Kv(s,t){s.uniform2uiv(this.addr,t)}function Jv(s,t){s.uniform3uiv(this.addr,t)}function $v(s,t){s.uniform4uiv(this.addr,t)}function Qv(s,t,e){let n=this.cache,i=t.length,r=Pc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Fu:a=gm;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||a,r[l])}function t_(s,t,e){let n=this.cache,i=t.length,r=Pc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ym,r[a])}function e_(s,t,e){let n=this.cache,i=t.length,r=Pc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||vm,r[a])}function n_(s,t,e){let n=this.cache,i=t.length,r=Pc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||xm,r[a])}function i_(s){switch(s){case 5126:return Fv;case 35664:return Ov;case 35665:return zv;case 35666:return Vv;case 35674:return Hv;case 35675:return Gv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return jv;case 36294:return Kv;case 36295:return Jv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kv(e.type)}},zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(t,e[l.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function nm(s,t){s.seq.push(t),s.map[t.id]=t}function s_(s,t,e){let n=s.name,i=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){nm(e,c===void 0?new Ou(l,s,t):new zu(l,s,t));break}else{let d=e.map[l];d===void 0&&(d=new Vu(l),nm(e,d)),e=d}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);s_(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function im(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var r_=37297,a_=0;function o_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var sm=new Ut;function l_(s){Wt._getMatrix(sm,Wt.workingColorSpace,s);let t=`mat3( ${sm.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case Sa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o_(s.getShaderSource(t),l)}else return r}function c_(s,t){let e=l_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var h_={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[fu]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function u_(s,t){let e=h_[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new D;function d_(){Wt.getLuminanceCoefficients(Ac);let s=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function p_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function oo(s){return s!==""}function am(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function om(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(s){return s.replace(g_,y_)}var x_=new Map;function y_(s,t){let e=Ht[t];if(e===void 0){let n=x_.get(t);if(n!==void 0)e=Ht[n],Rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Hu(e)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(s){return s.replace(v_,__)}function __(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cm(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var b_={[Zs]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function M_(s){return b_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S_={[gs]:"ENVMAP_TYPE_CUBE",[Ks]:"ENVMAP_TYPE_CUBE",[Ka]:"ENVMAP_TYPE_CUBE_UV"};function w_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":S_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var T_={[Ks]:"ENVMAP_MODE_REFRACTION"};function A_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E_={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function R_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":E_[s.combine]||"ENVMAP_BLENDING_NONE"}function C_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=M_(e),c=w_(e),h=A_(e),d=R_(e),u=C_(e),f=f_(e),p=p_(r),x=i.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(g=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Ht.tonemapping_pars_fragment:"",e.toneMapping!==ri?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),d_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),a=Hu(a),a=am(a,e),a=om(a,e),l=Hu(l),l=am(l,e),l=om(l,e),a=lm(a),l=lm(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+g+a,_=y+m+l,b=im(i,i.VERTEX_SHADER,M),w=im(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(P){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(b)||"",I=i.getShaderInfoLog(w)||"",F=L.trim(),H=k.trim(),X=I.trim(),et=!0,q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(et=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,b,w);else{let K=rm(i,b,"vertex"),nt=rm(i,w,"fragment");Dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+K+`
`+nt)}else F!==""?Rt("WebGLProgram: Program Info Log:",F):(H===""||X==="")&&(q=!1);q&&(P.diagnostics={runnable:et,programLog:F,vertexShader:{log:H,prefix:g},fragmentShader:{log:X,prefix:m}})}i.deleteShader(b),i.deleteShader(w),v=new Qr(i,x),T=m_(i,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(x,r_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}var P_=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wu(t),e.set(t,n)),n}},Wu=class{constructor(t){this.id=P_++,this.code=t,this.usedTimes=0}};function L_(s){return s===ys||s===eo||s===no}function D_(s,t,e,n,i,r){let a=new Aa,l=new Gu,o=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return o.add(v),v===0?"uv":`uv${v}`}function x(v,T,R,P,L,k){let I=P.fog,F=L.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,et=t.get(v.envMap||H,X),q=et&&et.mapping===Ka?et.image.height:null,K=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Rt("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Mt=nt!==void 0?nt.length:0,yt=0;F.morphAttributes.position!==void 0&&(yt=1),F.morphAttributes.normal!==void 0&&(yt=2),F.morphAttributes.color!==void 0&&(yt=3);let fe,ee,oe,Z;if(K){let we=Si[K];fe=we.vertexShader,ee=we.fragmentShader}else{fe=v.vertexShader,ee=v.fragmentShader;let we=l.getVertexShaderStage(v),ce=l.getFragmentShaderStage(v);l.update(v,we,ce),oe=we.id,Z=ce.id}let Q=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,qt=!!v.map,We=!!v.matcap,Jt=!!et,ae=!!v.aoMap,Se=!!v.lightMap,Qt=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,je=!!v.displacementMap,Tn=!!v.emissiveMap,Ce=!!v.metalnessMap,ze=!!v.roughnessMap,B=v.anisotropy>0,rn=v.clearcoat>0,pe=v.dispersion>0,C=v.retroreflectivity>0,S=v.iridescence>0,O=v.sheen>0,G=v.transmission>0,Y=B&&!!v.anisotropyMap,st=rn&&!!v.clearcoatMap,at=rn&&!!v.clearcoatNormalMap,j=rn&&!!v.clearcoatRoughnessMap,$=S&&!!v.iridescenceMap,ot=S&&!!v.iridescenceThicknessMap,Ct=O&&!!v.sheenColorMap,ut=O&&!!v.sheenRoughnessMap,lt=!!v.specularMap,It=!!v.specularColorMap,Lt=!!v.specularIntensityMap,Ot=G&&!!v.transmissionMap,U=G&&!!v.thicknessMap,ct=!!v.gradientMap,J=!!v.alphaMap,ht=v.alphaTest>0,gt=!!v.alphaHash,it=!!v.extensions,Pt=ri;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=s.toneMapping);let At={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:fe,fragmentShader:ee,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:qt,matcap:We,envMap:Jt,envMapMode:Jt&&et.mapping,envMapCubeUVHeight:q,aoMap:ae,lightMap:Se,bumpMap:Qt,normalMap:Re,displacementMap:je,emissiveMap:Tn,normalMapObjectSpace:Re&&v.normalMapType===Pp,normalMapTangentSpace:Re&&v.normalMapType===so,packedNormalMap:Re&&v.normalMapType===so&&L_(v.normalMap.format),metalnessMap:Ce,roughnessMap:ze,anisotropy:B,anisotropyMap:Y,clearcoat:rn,clearcoatMap:st,clearcoatNormalMap:at,clearcoatRoughnessMap:j,dispersion:pe,retroreflection:C,iridescence:S,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:O,sheenColorMap:Ct,sheenRoughnessMap:ut,specularMap:lt,specularColorMap:It,specularIntensityMap:Lt,transmission:G,transmissionMap:Ot,thicknessMap:U,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Xr&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:ht,alphaHash:gt,combine:v.combine,mapUv:qt&&p(v.map.channel),aoMapUv:ae&&p(v.aoMap.channel),lightMapUv:Se&&p(v.lightMap.channel),bumpMapUv:Qt&&p(v.bumpMap.channel),normalMapUv:Re&&p(v.normalMap.channel),displacementMapUv:je&&p(v.displacementMap.channel),emissiveMapUv:Tn&&p(v.emissiveMap.channel),metalnessMapUv:Ce&&p(v.metalnessMap.channel),roughnessMapUv:ze&&p(v.roughnessMap.channel),anisotropyMapUv:Y&&p(v.anisotropyMap.channel),clearcoatMapUv:st&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:at&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(v.sheenRoughnessMap.channel),specularMapUv:lt&&p(v.specularMap.channel),specularColorMapUv:It&&p(v.specularColorMap.channel),specularIntensityMapUv:Lt&&p(v.specularIntensityMap.channel),transmissionMapUv:Ot&&p(v.transmissionMap.channel),thicknessMapUv:U&&p(v.thicknessMap.channel),alphaMapUv:J&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Re||B),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(qt||J),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:yt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pt,decodeVideoTexture:qt&&v.map.isVideoTexture===!0&&Wt.getTransfer(v.map.colorSpace)===ue,decodeVideoTextureEmissive:Tn&&v.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(v.emissiveMap.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xe,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:it&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&v.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return At.vertexUv1s=o.has(1),At.vertexUv2s=o.has(2),At.vertexUv3s=o.has(3),o.clear(),At}function g(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)T.push(R),T.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(T,v),y(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function y(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let T=f[v.type],R;if(T){let P=Si[T];R=Wp.clone(P.uniforms)}else R=v.uniforms;return R}function _(v,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new I_(s,T,v,i),c.push(R),h.set(T,R)),R}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){l.remove(v)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:A}}function N_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function U_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function hm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function um(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function l(u,f,p,x,g,m){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function o(u,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=l(u,f,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(u,f,p,x,g,m){let y=l(u,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||U_),n.length>1&&n.sort(f||hm),i.length>1&&i.sort(f||hm)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:d,sort:h}}function B_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new um,s.set(n,[a])):i>=r.length?(a=new um,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function k_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new pt};break;case"SpotLight":e={position:new D,direction:new D,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function F_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var O_=0;function z_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function V_(s){let t=new k_,e=F_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new St,a=new St;function l(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,M=0,_=0,b=0,w=0,A=0,v=0,T=0,R=0;c.sort(z_);for(let L=0,k=c.length;L<k;L++){let I=c[L],F=I.color,H=I.intensity,X=I.distance,et=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ys?et=I.shadow.map.texture:et=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*H,d+=F.g*H,u+=F.b*H;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],H);R++}else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,nt=e.get(I);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=et;let Mt=K.getViewportCount();for(let yt=0;yt<Mt;yt++)n.sunShadowMatrix[x+yt]=K.getMatrix(yt),n.sunShadowCascade[x+yt]=K._cascadeData[yt];x+=Mt,p++}n.sun[f]=q,f++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,nt=e.get(I);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,n.directionalShadow[g]=nt,n.directionalShadowMap[g]=et,n.directionalShadowMatrix[g]=I.shadow.matrix,b++}n.directional[g]=q,g++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(F).multiplyScalar(H),q.distance=X,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[y]=q;let K=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,K.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[y]=K.matrix,I.castShadow){let nt=e.get(I);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=et,A++}y++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(F).multiplyScalar(H),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=q,M++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let K=I.shadow,nt=e.get(I);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,nt.shadowCameraNear=K.camera.near,nt.shadowCameraFar=K.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(H),q.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[_]=q,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==A||P.numSpotMaps!==v||P.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=A,P.numSpotMaps=v,P.numLightProbes=R,n.version=O_++)}function o(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:n}}function dm(s){let t=new V_(s),e=[],n=[],i=[];function r(u){d.camera=u,e.length=0,n.length=0,i.length=0}function a(u){e.push(u)}function l(u){n.push(u)}function o(u){i.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l,pushLightProbeGrid:o}}function H_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),l;return a===void 0?(l=new dm(s),t.set(i,[l])):r>=a.length?(l=new dm(s),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,X_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],q_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],fm=new St,ao=new D,ku=new D;function Y_(s,t,e){let n=new yi,i=new Nt,r=new Nt,a=new Xt,l=new Tl,o=new Al,c={},h=e.maxTextureSize,d={[_i]:tn,[tn]:_i,[xe]:xe},u=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:G_,fragmentShader:W_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new kt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let m=this.type;this.render=function(w,A,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===op&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let T=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),L=s.state;L.setBlending(bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=m!==this.type;k&&A.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=w.length;I<F;I++){let H=w[I],X=H.shadow;if(X===void 0){Rt("WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let et=X.getFrameExtents();i.multiply(et),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/et.x),i.x=r.x*et.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/et.y),i.y=r.y*et.y,X.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Wr){if(H.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new In(i.x,i.y,{format:ys,type:_n,minFilter:ge,magFilter:ge,generateMipmaps:!1}),X.map.texture.name=H.name+".shadowMap",X.map.depthTexture=new ds(i.x,i.y,un),X.map.depthTexture.name=H.name+".shadowMapDepth",X.map.depthTexture.format=pi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Fe,X.map.depthTexture.magFilter=Fe}else H.isPointLight?(X.map=new Rc(i.x),X.map.depthTexture=new Ml(i.x,ai)):(X.map=new In(i.x,i.y),X.map.depthTexture=new ds(i.x,i.y,ai)),X.map.depthTexture.name=H.name+".shadowMap",X.map.depthTexture.format=pi,this.type===Zs?(X.map.depthTexture.compareFunction=q?wc:Sc,X.map.depthTexture.minFilter=ge,X.map.depthTexture.magFilter=ge):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Fe,X.map.depthTexture.magFilter=Fe);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();H.isPointLight!==!0&&X.updateMatrices(H,v);for(let nt=0;nt<K;nt++){let Mt=X.getCamera(nt);if(H.isPointLight){let yt=X.camera,fe=X.matrix,ee=H.distance||yt.far;ee!==yt.far&&(yt.far=ee,yt.updateProjectionMatrix()),ao.setFromMatrixPosition(H.matrixWorld),yt.position.copy(ao),ku.copy(yt.position),ku.add(X_[nt]),yt.up.copy(q_[nt]),yt.lookAt(ku),yt.updateMatrixWorld(),fe.makeTranslation(-ao.x,-ao.y,-ao.z),fm.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(fm,yt.coordinateSystem,yt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(X.map),s.clear());let yt=X.getViewport(nt);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),L.viewport(a)}n=X.getFrustum(nt),_(A,v,Mt,H,this.type)}X.isPointLightShadow!==!0&&this.type===Wr&&y(X,v),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(T,R,P)};function y(w,A){let v=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new In(i.x,i.y,{format:ys,type:_n}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,v,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,v,f,x,null)}function M(w,A,v,T){let R=null,P=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=v.isPointLight===!0?o:l,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=R.uuid,k=A.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let F=I[k];F===void 0&&(F=R.clone(),I[k]=F,A.addEventListener("dispose",b)),R=F}if(R.visible=A.visible,R.wireframe=A.wireframe,T===Wr?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=s.properties.get(R);L.light=v}return R}function _(w,A,v,T,R){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Wr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let k=t.update(w),I=w.material;if(Array.isArray(I)){let F=k.groups;for(let H=0,X=F.length;H<X;H++){let et=F[H],q=I[et.materialIndex];if(q&&q.visible){let K=M(w,q,T,R);w.onBeforeShadow(s,w,A,v,k,K,et),s.renderBufferDirect(v,null,k,K,w,et),w.onAfterShadow(s,w,A,v,k,K,et)}}}else if(I.visible){let F=M(w,I,T,R);w.onBeforeShadow(s,w,A,v,k,F,null),s.renderBufferDirect(v,null,k,F,w,null),w.onAfterShadow(s,w,A,v,k,F,null)}}let L=w.children;for(let k=0,I=L.length;k<I;k++)_(L[k],A,v,T,R)}function b(w){w.target.removeEventListener("dispose",b);for(let v in c){let T=c[v],R=w.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function Z_(s,t){function e(){let U=!1,ct=new Xt,J=null,ht=new Xt(0,0,0,0);return{setMask:function(gt){J!==gt&&!U&&(s.colorMask(gt,gt,gt,gt),J=gt)},setLocked:function(gt){U=gt},setClear:function(gt,it,Pt,At,we){we===!0&&(gt*=At,it*=At,Pt*=At),ct.set(gt,it,Pt,At),ht.equals(ct)===!1&&(s.clearColor(gt,it,Pt,At),ht.copy(ct))},reset:function(){U=!1,J=null,ht.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,J=null,ht=null,gt=null;return{setReversed:function(it){if(ct!==it){let Pt=t.get("EXT_clip_control");it?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ct=it;let At=gt;gt=null,this.setClear(At)}},getReversed:function(){return ct},setTest:function(it){it?Q(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(it){J!==it&&!U&&(s.depthMask(it),J=it)},setFunc:function(it){if(ct&&(it=Hp[it]),ht!==it){switch(it){case hl:s.depthFunc(s.NEVER);break;case ul:s.depthFunc(s.ALWAYS);break;case dl:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case fl:s.depthFunc(s.EQUAL);break;case pl:s.depthFunc(s.GEQUAL);break;case ml:s.depthFunc(s.GREATER);break;case gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=it}},setLocked:function(it){U=it},setClear:function(it){gt!==it&&(gt=it,ct&&(it=1-it),s.clearDepth(it))},reset:function(){U=!1,J=null,ht=null,gt=null,ct=!1}}}function i(){let U=!1,ct=null,J=null,ht=null,gt=null,it=null,Pt=null,At=null,we=null;return{setTest:function(ce){U||(ce?Q(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(ce){ct!==ce&&!U&&(s.stencilMask(ce),ct=ce)},setFunc:function(ce,jn,oi){(J!==ce||ht!==jn||gt!==oi)&&(s.stencilFunc(ce,jn,oi),J=ce,ht=jn,gt=oi)},setOp:function(ce,jn,oi){(it!==ce||Pt!==jn||At!==oi)&&(s.stencilOp(ce,jn,oi),it=ce,Pt=jn,At=oi)},setLocked:function(ce){U=ce},setClear:function(ce){we!==ce&&(s.clearStencil(ce),we=ce)},reset:function(){U=!1,ct=null,J=null,ht=null,gt=null,it=null,Pt=null,At=null,we=null}}}let r=new e,a=new n,l=new i,o=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,b=null,w=null,A=null,v=new pt(0,0,0),T=0,R=!1,P=null,L=null,k=null,I=null,F=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,et=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=et>=2);let K=null,nt={},Mt=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),fe=new Xt().fromArray(Mt),ee=new Xt().fromArray(yt);function oe(U,ct,J,ht){let gt=new Uint8Array(4),it=s.createTexture();s.bindTexture(U,it),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<J;Pt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(ct+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return it}let Z={};Z[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Q(s.DEPTH_TEST),a.setFunc(Pr),Qt(!1),Re(ru),Q(s.CULL_FACE),ae(bi);function Q(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Bt(U,ct){return u[U]!==ct?(s.bindFramebuffer(U,ct),u[U]=ct,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ct),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function vt(U,ct){let J=p,ht=!1;if(U){J=f.get(ct),J===void 0&&(J=[],f.set(ct,J));let gt=U.textures;if(J.length!==gt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Pt=gt.length;it<Pt;it++)J[it]=s.COLOR_ATTACHMENT0+it;J.length=gt.length,ht=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ht=!0);ht&&s.drawBuffers(J)}function qt(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let We={[js]:s.FUNC_ADD,[cp]:s.FUNC_SUBTRACT,[hp]:s.FUNC_REVERSE_SUBTRACT};We[up]=s.MIN,We[dp]=s.MAX;let Jt={[fp]:s.ZERO,[pp]:s.ONE,[mp]:s.SRC_COLOR,[lu]:s.SRC_ALPHA,[bp]:s.SRC_ALPHA_SATURATE,[vp]:s.DST_COLOR,[xp]:s.DST_ALPHA,[gp]:s.ONE_MINUS_SRC_COLOR,[cu]:s.ONE_MINUS_SRC_ALPHA,[_p]:s.ONE_MINUS_DST_COLOR,[yp]:s.ONE_MINUS_DST_ALPHA,[Mp]:s.CONSTANT_COLOR,[Sp]:s.ONE_MINUS_CONSTANT_COLOR,[wp]:s.CONSTANT_ALPHA,[Tp]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(U,ct,J,ht,gt,it,Pt,At,we,ce){if(U===bi){g===!0&&(bt(s.BLEND),g=!1);return}if(g===!1&&(Q(s.BLEND),g=!0),U!==lp){if(U!==m||ce!==R){if((y!==js||b!==js)&&(s.blendEquation(s.FUNC_ADD),y=js,b=js),ce)switch(U){case Xr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nn:s.blendFunc(s.ONE,s.ONE);break;case au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ou:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",U);break}else switch(U){case Xr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case au:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",U);break}M=null,_=null,w=null,A=null,v.set(0,0,0),T=0,m=U,R=ce}return}gt=gt||ct,it=it||J,Pt=Pt||ht,(ct!==y||gt!==b)&&(s.blendEquationSeparate(We[ct],We[gt]),y=ct,b=gt),(J!==M||ht!==_||it!==w||Pt!==A)&&(s.blendFuncSeparate(Jt[J],Jt[ht],Jt[it],Jt[Pt]),M=J,_=ht,w=it,A=Pt),(At.equals(v)===!1||we!==T)&&(s.blendColor(At.r,At.g,At.b,we),v.copy(At),T=we),m=U,R=!1}function Se(U,ct){U.side===xe?bt(s.CULL_FACE):Q(s.CULL_FACE);let J=U.side===tn;ct&&(J=!J),Qt(J),U.blending===Xr&&U.transparent===!1?ae(bi):ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ht=U.stencilWrite;l.setTest(ht),ht&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Tn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(U){P!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),P=U)}function Re(U){U!==rp?(Q(s.CULL_FACE),U!==L&&(U===ru?s.cullFace(s.BACK):U===ap?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),L=U}function je(U){U!==k&&(X&&s.lineWidth(U),k=U)}function Tn(U,ct,J){U?(Q(s.POLYGON_OFFSET_FILL),(I!==ct||F!==J)&&(I=ct,F=J,a.getReversed()&&(ct=-ct),s.polygonOffset(ct,J))):bt(s.POLYGON_OFFSET_FILL)}function Ce(U){U?Q(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function ze(U){U===void 0&&(U=s.TEXTURE0+H-1),K!==U&&(s.activeTexture(U),K=U)}function B(U,ct,J){J===void 0&&(K===null?J=s.TEXTURE0+H-1:J=K);let ht=nt[J];ht===void 0&&(ht={type:void 0,texture:void 0},nt[J]=ht),(ht.type!==U||ht.texture!==ct)&&(K!==J&&(s.activeTexture(J),K=J),s.bindTexture(U,ct||Z[U]),ht.type=U,ht.texture=ct)}function rn(){let U=nt[K];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function C(){try{s.compressedTexImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function S(){try{s.texSubImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function O(){try{s.texSubImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function Y(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function st(){try{s.texStorage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function at(){try{s.texStorage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function j(){try{s.texImage2D(...arguments)}catch(U){Dt("WebGLState:",U)}}function $(){try{s.texImage3D(...arguments)}catch(U){Dt("WebGLState:",U)}}function ot(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function Ct(U,ct){d[U]!==ct&&(s.pixelStorei(U,ct),d[U]=ct)}function ut(U){fe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),fe.copy(U))}function lt(U){ee.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function It(U,ct){let J=c.get(ct);J===void 0&&(J=new WeakMap,c.set(ct,J));let ht=J.get(U);ht===void 0&&(ht=s.getUniformBlockIndex(ct,U.name),J.set(U,ht))}function Lt(U,ct){let ht=c.get(ct).get(U);o.get(ct)!==ht&&(s.uniformBlockBinding(ct,ht,U.__bindingPointIndex),o.set(ct,ht))}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,nt={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,b=null,w=null,A=null,v=new pt(0,0,0),T=0,R=!1,P=null,L=null,k=null,I=null,F=null,fe.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Q,disable:bt,bindFramebuffer:Bt,drawBuffers:vt,useProgram:qt,setBlending:ae,setMaterial:Se,setFlipSided:Qt,setCullFace:Re,setLineWidth:je,setPolygonOffset:Tn,setScissorTest:Ce,activeTexture:ze,bindTexture:B,unbindTexture:rn,compressedTexImage2D:pe,compressedTexImage3D:C,texImage2D:j,texImage3D:$,pixelStorei:Ct,getParameter:ot,updateUBOMapping:It,uniformBlockBinding:Lt,texStorage2D:st,texStorage3D:at,texSubImage2D:S,texSubImage3D:O,compressedTexSubImage2D:G,compressedTexSubImage3D:Y,scissor:ut,viewport:lt,reset:Ot}}function j_(s,t,e,n,i,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return p?new OffscreenCanvas(C,S):Nr("canvas")}function g(C,S,O){let G=1,Y=pe(C);if((Y.width>O||Y.height>O)&&(G=O/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(G*Y.width),at=Math.floor(G*Y.height);u===void 0&&(u=x(st,at));let j=S?x(st,at):u;return j.width=st,j.height=at,j.getContext("2d").drawImage(C,0,0,st,at),Rt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+st+"x"+at+")."),j}else return"data"in C&&Rt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function m(C){return C.generateMipmaps}function y(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(C,S,O,G,Y,st=!1){if(C!==null){if(s[C]!==void 0)return s[C];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let at;G&&(at=t.get("EXT_texture_norm16"),at||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===s.RED&&(O===s.FLOAT&&(j=s.R32F),O===s.HALF_FLOAT&&(j=s.R16F),O===s.UNSIGNED_BYTE&&(j=s.R8),O===s.UNSIGNED_SHORT&&at&&(j=at.R16_EXT),O===s.SHORT&&at&&(j=at.R16_SNORM_EXT)),S===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.R8UI),O===s.UNSIGNED_SHORT&&(j=s.R16UI),O===s.UNSIGNED_INT&&(j=s.R32UI),O===s.BYTE&&(j=s.R8I),O===s.SHORT&&(j=s.R16I),O===s.INT&&(j=s.R32I)),S===s.RG&&(O===s.FLOAT&&(j=s.RG32F),O===s.HALF_FLOAT&&(j=s.RG16F),O===s.UNSIGNED_BYTE&&(j=s.RG8),O===s.UNSIGNED_SHORT&&at&&(j=at.RG16_EXT),O===s.SHORT&&at&&(j=at.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.RG8UI),O===s.UNSIGNED_SHORT&&(j=s.RG16UI),O===s.UNSIGNED_INT&&(j=s.RG32UI),O===s.BYTE&&(j=s.RG8I),O===s.SHORT&&(j=s.RG16I),O===s.INT&&(j=s.RG32I)),S===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.RGB8UI),O===s.UNSIGNED_SHORT&&(j=s.RGB16UI),O===s.UNSIGNED_INT&&(j=s.RGB32UI),O===s.BYTE&&(j=s.RGB8I),O===s.SHORT&&(j=s.RGB16I),O===s.INT&&(j=s.RGB32I)),S===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),O===s.UNSIGNED_INT&&(j=s.RGBA32UI),O===s.BYTE&&(j=s.RGBA8I),O===s.SHORT&&(j=s.RGBA16I),O===s.INT&&(j=s.RGBA32I)),S===s.RGB&&(O===s.UNSIGNED_SHORT&&at&&(j=at.RGB16_EXT),O===s.SHORT&&at&&(j=at.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),S===s.RGBA){let $=st?Sa:Wt.getTransfer(Y);O===s.FLOAT&&(j=s.RGBA32F),O===s.HALF_FLOAT&&(j=s.RGBA16F),O===s.UNSIGNED_BYTE&&(j=$===ue?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&at&&(j=at.RGBA16_EXT),O===s.SHORT&&at&&(j=at.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(C,S){let O;return C?S===null||S===ai||S===Zr?O=s.DEPTH24_STENCIL8:S===un?O=s.DEPTH32F_STENCIL8:S===Yr&&(O=s.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ai||S===Zr?O=s.DEPTH_COMPONENT24:S===un?O=s.DEPTH_COMPONENT32F:S===Yr&&(O=s.DEPTH_COMPONENT16),O}function w(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fe&&C.minFilter!==ge?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){let S=C.target;S.removeEventListener("dispose",A),T(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function v(C){let S=C.target;S.removeEventListener("dispose",v),P(S)}function T(C){let S=n.get(C);if(S.__webglInit===void 0)return;let O=C.source,G=f.get(O);if(G){let Y=G[S.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(C),Object.keys(G).length===0&&f.delete(O)}n.remove(C)}function R(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let O=C.source,G=f.get(O);delete G[S.__cacheKey],a.memory.textures--}function P(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(S.__webglFramebuffer[G]))for(let Y=0;Y<S.__webglFramebuffer[G].length;Y++)s.deleteFramebuffer(S.__webglFramebuffer[G][Y]);else s.deleteFramebuffer(S.__webglFramebuffer[G]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[G])}else{if(Array.isArray(S.__webglFramebuffer))for(let G=0;G<S.__webglFramebuffer.length;G++)s.deleteFramebuffer(S.__webglFramebuffer[G]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let G=0;G<S.__webglColorRenderbuffer.length;G++)S.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[G]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=C.textures;for(let G=0,Y=O.length;G<Y;G++){let st=n.get(O[G]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(O[G])}n.remove(C)}let L=0;function k(){L=0}function I(){return L}function F(C){L=C}function H(){let C=L;return C>=i.maxTextures&&Rt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function X(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function et(C,S){let O=n.get(C);if(C.isVideoTexture&&B(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let G=C.image;if(G===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(O,C,S);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+S)}function q(C,S){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){bt(O,C,S);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+S)}function K(C,S){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){bt(O,C,S);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+S)}function nt(C,S){let O=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&O.__version!==C.version){Bt(O,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+S)}let Mt={[fi]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[Lr]:s.MIRRORED_REPEAT},yt={[Fe]:s.NEAREST,[Ol]:s.NEAREST_MIPMAP_NEAREST,[Js]:s.NEAREST_MIPMAP_LINEAR,[ge]:s.LINEAR,[qr]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},fe={[Dp]:s.NEVER,[Fp]:s.ALWAYS,[Np]:s.LESS,[Sc]:s.LEQUAL,[Up]:s.EQUAL,[wc]:s.GEQUAL,[Bp]:s.GREATER,[kp]:s.NOTEQUAL};function ee(C,S){if(S.type===un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ge||S.magFilter===qr||S.magFilter===Js||S.magFilter===Un||S.minFilter===ge||S.minFilter===qr||S.minFilter===Js||S.minFilter===Un)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Mt[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Mt[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Mt[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,yt[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,yt[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,fe[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Fe||S.minFilter!==Js&&S.minFilter!==Un||S.type===un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function oe(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));let G=S.source,Y=f.get(G);Y===void 0&&(Y={},f.set(G,Y));let st=X(S);if(st!==C.__cacheKey){Y[st]===void 0&&(Y[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Y[st].usedTimes++;let at=Y[C.__cacheKey];at!==void 0&&(Y[C.__cacheKey].usedTimes--,at.usedTimes===0&&R(S)),C.__cacheKey=st,C.__webglTexture=Y[st].texture}return O}function Z(C,S,O){return Math.floor(Math.floor(C/O)/S)}function Q(C,S,O,G){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,O,G,S.data);else{st.sort((Ct,ut)=>Ct.start-ut.start);let at=0;for(let Ct=1;Ct<st.length;Ct++){let ut=st[at],lt=st[Ct],It=ut.start+ut.count,Lt=Z(lt.start,S.width,4),Ot=Z(ut.start,S.width,4);lt.start<=It+1&&Lt===Ot&&Z(lt.start+lt.count-1,S.width,4)===Lt?ut.count=Math.max(ut.count,lt.start+lt.count-ut.start):(++at,st[at]=lt)}st.length=at+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),$=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let Ct=0,ut=st.length;Ct<ut;Ct++){let lt=st[Ct],It=Math.floor(lt.start/4),Lt=Math.ceil(lt.count/4),Ot=It%S.width,U=Math.floor(It/S.width),ct=Lt,J=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,Ot,U,ct,J,O,G,S.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,$),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function bt(C,S,O){let G=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(G=s.TEXTURE_3D);let Y=oe(C,S),st=S.source;e.bindTexture(G,C.__webglTexture,s.TEXTURE0+O);let at=n.get(st);if(st.version!==at.__version||Y===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let J=Wt.getPrimaries(Wt.workingColorSpace),ht=S.colorSpace===Zi?null:Wt.getPrimaries(S.colorSpace),gt=S.colorSpace===Zi||J===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let $=g(S.image,!1,i.maxTextureSize);$=rn(S,$);let ot=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),ut=_(S.internalFormat,ot,Ct,S.normalized,S.colorSpace,S.isVideoTexture);ee(G,S);let lt,It=S.mipmaps,Lt=S.isVideoTexture!==!0,Ot=at.__version===void 0||Y===!0,U=st.dataReady,ct=w(S,$);if(S.isDepthTexture)ut=b(S.format===xs,S.type),Ot&&(Lt?e.texStorage2D(s.TEXTURE_2D,1,ut,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,ut,$.width,$.height,0,ot,Ct,null));else if(S.isDataTexture)if(It.length>0){Lt&&Ot&&e.texStorage2D(s.TEXTURE_2D,ct,ut,It[0].width,It[0].height);for(let J=0,ht=It.length;J<ht;J++)lt=It[J],Lt?U&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,lt.width,lt.height,ot,Ct,lt.data):e.texImage2D(s.TEXTURE_2D,J,ut,lt.width,lt.height,0,ot,Ct,lt.data);S.generateMipmaps=!1}else Lt?(Ot&&e.texStorage2D(s.TEXTURE_2D,ct,ut,$.width,$.height),U&&Q(S,$,ot,Ct)):e.texImage2D(s.TEXTURE_2D,0,ut,$.width,$.height,0,ot,Ct,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Lt&&Ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,ut,It[0].width,It[0].height,$.depth);for(let J=0,ht=It.length;J<ht;J++)if(lt=It[J],S.format!==bn)if(ot!==null)if(Lt){if(U)if(S.layerUpdates.size>0){let gt=Pu(lt.width,lt.height,S.format,S.type);for(let it of S.layerUpdates){let Pt=lt.data.subarray(it*gt/lt.data.BYTES_PER_ELEMENT,(it+1)*gt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,it,lt.width,lt.height,1,ot,Pt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,$.depth,ot,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,ut,lt.width,lt.height,$.depth,0,lt.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,$.depth,ot,Ct,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,ut,lt.width,lt.height,$.depth,0,ot,Ct,lt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Lt&&Ot&&e.texStorage2D(s.TEXTURE_2D,ct,ut,It[0].width,It[0].height);for(let J=0,ht=It.length;J<ht;J++)lt=It[J],S.format!==bn?ot!==null?Lt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,lt.width,lt.height,ot,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,J,ut,lt.width,lt.height,0,lt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?U&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,lt.width,lt.height,ot,Ct,lt.data):e.texImage2D(s.TEXTURE_2D,J,ut,lt.width,lt.height,0,ot,Ct,lt.data)}else if(S.isDataArrayTexture)if(Lt){if(Ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,ut,$.width,$.height,$.depth),U)if(S.layerUpdates.size>0){let J=Pu($.width,$.height,S.format,S.type);for(let ht of S.layerUpdates){let gt=$.data.subarray(ht*J/$.data.BYTES_PER_ELEMENT,(ht+1)*J/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,$.width,$.height,1,ot,Ct,gt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ot,Ct,$.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,$.width,$.height,$.depth,0,ot,Ct,$.data);else if(S.isData3DTexture)Lt?(Ot&&e.texStorage3D(s.TEXTURE_3D,ct,ut,$.width,$.height,$.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ot,Ct,$.data)):e.texImage3D(s.TEXTURE_3D,0,ut,$.width,$.height,$.depth,0,ot,Ct,$.data);else if(S.isFramebufferTexture){if(Ot)if(Lt)e.texStorage2D(s.TEXTURE_2D,ct,ut,$.width,$.height);else{let J=$.width,ht=$.height;for(let gt=0;gt<ct;gt++)e.texImage2D(s.TEXTURE_2D,gt,ut,J,ht,0,ot,Ct,null),J>>=1,ht>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let J=s.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),$.parentNode!==J){J.appendChild($),d.add(S),J.onpaint=ht=>{let gt=ht.changedElements;for(let it of d)gt.includes(it.image)&&(it.needsUpdate=!0)},J.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,$);else{let gt=s.RGBA,it=s.RGBA,Pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,gt,it,Pt,$)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(It.length>0){if(Lt&&Ot){let J=pe(It[0]);e.texStorage2D(s.TEXTURE_2D,ct,ut,J.width,J.height)}for(let J=0,ht=It.length;J<ht;J++)lt=It[J],Lt?U&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ot,Ct,lt):e.texImage2D(s.TEXTURE_2D,J,ut,ot,Ct,lt);S.generateMipmaps=!1}else if(Lt){if(Ot){let J=pe($);e.texStorage2D(s.TEXTURE_2D,ct,ut,J.width,J.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,Ct,$)}else e.texImage2D(s.TEXTURE_2D,0,ut,ot,Ct,$);m(S)&&y(G),at.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Bt(C,S,O){if(S.image.length!==6)return;let G=oe(C,S),Y=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+O);let st=n.get(Y);if(Y.version!==st.__version||G===!0){e.activeTexture(s.TEXTURE0+O);let at=Wt.getPrimaries(Wt.workingColorSpace),j=S.colorSpace===Zi?null:Wt.getPrimaries(S.colorSpace),$=S.colorSpace===Zi||at===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ot=S.isCompressedTexture||S.image[0].isCompressedTexture,Ct=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let it=0;it<6;it++)!ot&&!Ct?ut[it]=g(S.image[it],!0,i.maxCubemapSize):ut[it]=Ct?S.image[it].image:S.image[it],ut[it]=rn(S,ut[it]);let lt=ut[0],It=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),Ot=_(S.internalFormat,It,Lt,S.normalized,S.colorSpace),U=S.isVideoTexture!==!0,ct=st.__version===void 0||G===!0,J=Y.dataReady,ht=w(S,lt);ee(s.TEXTURE_CUBE_MAP,S);let gt;if(ot){U&&ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ot,lt.width,lt.height);for(let it=0;it<6;it++){gt=ut[it].mipmaps;for(let Pt=0;Pt<gt.length;Pt++){let At=gt[Pt];S.format!==bn?It!==null?U?J&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,At.width,At.height,It,At.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Ot,At.width,At.height,0,At.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,At.width,At.height,It,Lt,At.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Ot,At.width,At.height,0,It,Lt,At.data)}}}else{if(gt=S.mipmaps,U&&ct){gt.length>0&&ht++;let it=pe(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ot,it.width,it.height)}for(let it=0;it<6;it++)if(Ct){U?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ut[it].width,ut[it].height,It,Lt,ut[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ot,ut[it].width,ut[it].height,0,It,Lt,ut[it].data);for(let Pt=0;Pt<gt.length;Pt++){let we=gt[Pt].image[it].image;U?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,we.width,we.height,It,Lt,we.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Ot,we.width,we.height,0,It,Lt,we.data)}}else{U?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,It,Lt,ut[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ot,It,Lt,ut[it]);for(let Pt=0;Pt<gt.length;Pt++){let At=gt[Pt];U?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,It,Lt,At.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Ot,It,Lt,At.image[it])}}}m(S)&&y(s.TEXTURE_CUBE_MAP),st.__version=Y.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function vt(C,S,O,G,Y,st){let at=r.convert(O.format,O.colorSpace),j=r.convert(O.type),$=_(O.internalFormat,at,j,O.normalized,O.colorSpace),ot=n.get(S),Ct=n.get(O);if(Ct.__renderTarget=S,!ot.__hasExternalTextures){let ut=Math.max(1,S.width>>st),lt=Math.max(1,S.height>>st);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,st,$,ut,lt,S.depth,0,at,j,null):e.texImage2D(Y,st,$,ut,lt,0,at,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ze(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,Y,Ct.__webglTexture,0,Ce(S)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,Y,Ct.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(C,S,O){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let G=S.depthTexture,Y=G&&G.isDepthTexture?G.type:null,st=b(S.stencilBuffer,Y),at=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ze(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(S),st,S.width,S.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(S),st,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,st,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,C)}else{let G=S.textures;for(let Y=0;Y<G.length;Y++){let st=G[Y],at=r.convert(st.format,st.colorSpace),j=r.convert(st.type),$=_(st.internalFormat,at,j,st.normalized,st.colorSpace);ze(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(S),$,S.width,S.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(S),$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function We(C,S,O){let G=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(S.depthTexture);if(Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,S.depthTexture.addEventListener("dispose",A)),Y.__webglTexture===void 0){Y.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),ee(s.TEXTURE_CUBE_MAP,S.depthTexture);let ot=r.convert(S.depthTexture.format),Ct=r.convert(S.depthTexture.type),ut;S.depthTexture.format===pi?ut=s.DEPTH_COMPONENT24:S.depthTexture.format===xs&&(ut=s.DEPTH24_STENCIL8);for(let lt=0;lt<6;lt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ut,S.width,S.height,0,ot,Ct,null)}}else et(S.depthTexture,0);let st=Y.__webglTexture,at=Ce(S),j=G?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,$=S.depthTexture.format===xs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===pi)ze(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,j,st,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,$,j,st,0);else if(S.depthTexture.format===xs)ze(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,j,st,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,$,j,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(C){let S=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let G=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),G){let Y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),S.__depthDisposeCallback=Y}S.__boundDepthTexture=G}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let G=0;G<6;G++)We(S.__webglFramebuffer[G],C,G);else{let G=C.texture.mipmaps;G&&G.length>0?We(S.__webglFramebuffer[0],C,0):We(S.__webglFramebuffer,C,0)}else if(O){S.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[G]),S.__webglDepthbuffer[G]===void 0)S.__webglDepthbuffer[G]=s.createRenderbuffer(),qt(S.__webglDepthbuffer[G],C,!1);else{let Y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,st)}}else{let G=C.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),qt(S.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,st)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(C,S,O){let G=n.get(C);S!==void 0&&vt(G.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Jt(C)}function Se(C){let S=C.texture,O=n.get(C),G=n.get(S);C.addEventListener("dispose",v);let Y=C.textures,st=C.isWebGLCubeRenderTarget===!0,at=Y.length>1;if(at||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=S.version,a.memory.textures++),st){O.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[j]=[];for(let $=0;$<S.mipmaps.length;$++)O.__webglFramebuffer[j][$]=s.createFramebuffer()}else O.__webglFramebuffer[j]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)O.__webglFramebuffer[j]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(at)for(let j=0,$=Y.length;j<$;j++){let ot=n.get(Y[j]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ze(C)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let j=0;j<Y.length;j++){let $=Y[j];O.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[j]);let ot=r.convert($.format,$.colorSpace),Ct=r.convert($.type),ut=_($.internalFormat,ot,Ct,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),lt=Ce(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,ut,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,O.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),ee(s.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps&&S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)vt(O.__webglFramebuffer[j][$],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else vt(O.__webglFramebuffer[j],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(S)&&y(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let j=0,$=Y.length;j<$;j++){let ot=Y[j],Ct=n.get(ot),ut=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,Ct.__webglTexture),ee(ut,ot),vt(O.__webglFramebuffer,C,ot,s.COLOR_ATTACHMENT0+j,ut,0),m(ot)&&y(ut)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,G.__webglTexture),ee(j,S),S.mipmaps&&S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)vt(O.__webglFramebuffer[$],C,S,s.COLOR_ATTACHMENT0,j,$);else vt(O.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,j,0);m(S)&&y(j),e.unbindTexture()}C.depthBuffer&&Jt(C)}function Qt(C){let S=C.textures;for(let O=0,G=S.length;O<G;O++){let Y=S[O];if(m(Y)){let st=M(C),at=n.get(Y).__webglTexture;e.bindTexture(st,at),y(st),e.unbindTexture()}}}let Re=[],je=[];function Tn(C){if(C.samples>0){if(ze(C)===!1){let S=C.textures,O=C.width,G=C.height,Y=s.COLOR_BUFFER_BIT,st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=n.get(C),j=S.length>1;if(j)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer);let $=C.texture.mipmaps;$&&$.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[ot]);let Ct=n.get(S[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,O,G,0,0,O,G,Y,s.NEAREST),o===!0&&(Re.length=0,je.length=0,Re.push(s.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Re.push(st),je.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,je)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,at.__webglColorRenderbuffer[ot]);let Ct=n.get(S[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ce(C){return Math.min(i.maxSamples,C.samples)}function ze(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function B(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function rn(C,S){let O=C.colorSpace,G=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==$e&&O!==Zi&&(Wt.getTransfer(O)===ue?(G!==bn||Y!==Bn)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",O)),S}function pe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.getTextureUnits=I,this.setTextureUnits=F,this.setTexture2D=et,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=nt,this.rebindTextures=ae,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Tn,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ze,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function K_(s,t){function e(n,i=Zi){let r,a=Wt.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===Vl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return s.BYTE;if(n===vu)return s.SHORT;if(n===Yr)return s.UNSIGNED_SHORT;if(n===zl)return s.INT;if(n===ai)return s.UNSIGNED_INT;if(n===un)return s.FLOAT;if(n===_n)return s.HALF_FLOAT;if(n===Mu)return s.ALPHA;if(n===Su)return s.RGB;if(n===bn)return s.RGBA;if(n===pi)return s.DEPTH_COMPONENT;if(n===xs)return s.DEPTH_STENCIL;if(n===Gl)return s.RED;if(n===Wl)return s.RED_INTEGER;if(n===ys)return s.RG;if(n===Xl)return s.RG_INTEGER;if(n===ql)return s.RGBA_INTEGER;if(n===Ja||n===$a||n===Qa||n===to)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===jl||n===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===$l||n===Ql||n===tc||n===ec||n===eo||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===$l)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===yc||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===bc||n===no||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new re({vertexShader:J_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends mi{constructor(t,e){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Xu,m={},y=e.getContextAttributes(),M=null,_=null,b=[],w=[],A=new Nt,v=null,T=null,R=new Ge;R.viewport=new Xt;let P=new Ge;P.viewport=new Xt;let L=[R,P],k=new Ul,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=b[Z];return Q===void 0&&(Q=new kr,b[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=b[Z];return Q===void 0&&(Q=new kr,b[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=b[Z];return Q===void 0&&(Q=new kr,b[Z]=Q),Q.getHandSpace()};function H(Z){let Q=w.indexOf(Z.inputSource);if(Q===-1)return;let bt=b[Q];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",et);for(let Z=0;Z<b.length;Z++){let Q=w[Z];Q!==null&&(w[Z]=null,b[Z].disconnect(Q))}I=null,F=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(M),f=null,u=null,d=null,i=null,_=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",X),i.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Bt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?xs:pi,Bt=y.stencil?Zr:ai);let qt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new In(u.textureWidth,u.textureHeight,{format:bn,type:Bn,depthTexture:new ds(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new In(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(Z){for(let Q=0;Q<Z.removed.length;Q++){let bt=Z.removed[Q],Bt=w.indexOf(bt);Bt>=0&&(w[Bt]=null,b[Bt].disconnect(bt))}for(let Q=0;Q<Z.added.length;Q++){let bt=Z.added[Q],Bt=w.indexOf(bt);if(Bt===-1){for(let qt=0;qt<b.length;qt++)if(qt>=w.length){w.push(bt),Bt=qt;break}else if(w[qt]===null){w[qt]=bt,Bt=qt;break}if(Bt===-1)break}let vt=b[Bt];vt&&vt.connect(bt)}}let q=new D,K=new D;function nt(Z,Q,bt){q.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(bt.matrixWorld);let Bt=q.distanceTo(K),vt=Q.projectionMatrix.elements,qt=bt.projectionMatrix.elements,We=vt[14]/(vt[10]-1),Jt=vt[14]/(vt[10]+1),ae=(vt[9]+1)/vt[5],Se=(vt[9]-1)/vt[5],Qt=(vt[8]-1)/vt[0],Re=(qt[8]+1)/qt[0],je=We*Qt,Tn=We*Re,Ce=Bt/(-Qt+Re),ze=Ce*-Qt;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ze),Z.translateZ(Ce),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),vt[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let B=We+Ce,rn=Jt+Ce,pe=je-ze,C=Tn+(Bt-ze),S=ae*Jt/rn*B,O=Se*Jt/rn*B;Z.projectionMatrix.makePerspective(pe,C,S,O,B,rn),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Mt(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let Q=Z.near,bt=Z.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),k.near=P.near=R.near=Q,k.far=P.far=R.far=bt,(I!==k.near||F!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,F=k.far),k.layers.mask=Z.layers.mask|6,R.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let Bt=Z.parent,vt=k.cameras;Mt(k,Bt);for(let qt=0;qt<vt.length;qt++)Mt(vt[qt],Bt);vt.length===2?nt(k,R,P):k.projectionMatrix.copy(R.projectionMatrix),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),yt(Z,k,Bt)};function yt(Z,Q,bt){bt===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return o},this.setFoveation=function(Z){o=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Z){return m[Z]};let fe=null;function ee(Z,Q){if(h=Q.getViewerPose(c||a),p=Q,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Bt=!1;bt.length!==k.cameras.length&&(k.cameras.length=0,Bt=!0);for(let Jt=0;Jt<bt.length;Jt++){let ae=bt[Jt],Se=null;if(f!==null)Se=f.getViewport(ae);else{let Re=d.getViewSubImage(u,ae);Se=Re.viewport,Jt===0&&(t.setRenderTargetTextures(_,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(_))}let Qt=L[Jt];Qt===void 0&&(Qt=new Ge,Qt.layers.enable(Jt),Qt.viewport=new Xt,L[Jt]=Qt),Qt.matrix.fromArray(ae.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ae.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Se.x,Se.y,Se.width,Se.height),Jt===0&&(k.matrix.copy(Qt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Bt===!0&&k.cameras.push(Qt)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Jt=d.getDepthInformation(bt[0]);Jt&&Jt.isValid&&Jt.texture&&g.init(Jt,i.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Jt=0;Jt<bt.length;Jt++){let ae=bt[Jt].camera;if(ae){let Se=m[ae];Se||(Se=new ka,m[ae]=Se);let Qt=d.getCameraImage(ae);Se.sourceTexture=Qt}}}}for(let bt=0;bt<b.length;bt++){let Bt=w[bt],vt=b[bt];Bt!==null&&vt!==void 0&&vt.update(Bt,Q,c||a)}fe&&fe(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let oe=new pm;oe.setAnimationLoop(ee),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}},Q_=new St,_m=new Ut;_m.set(-1,0,0,0,1,0,0,0,1);function tb(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ru(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_m),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function eb(s,t,e,n){let i={},r={},a=[],l=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function o(_,b){let w=b.program;n.uniformBlockBinding(_,w)}function c(_,b){let w=i[_.id];w===void 0&&(g(_),w=h(_),i[_.id]=w,_.addEventListener("dispose",y));let A=b.program;n.updateUBOMapping(_,A);let v=t.render.frame;r[_.id]!==v&&(u(_),r[_.id]=v)}function h(_){let b=d();_.__bindingPointIndex=b;let w=s.createBuffer(),A=_.__size,v=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,A,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,w),w}function d(){for(let _=0;_<l;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=i[_.id],w=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let v=0,T=w.length;v<T;v++){let R=w[v];if(Array.isArray(R))for(let P=0,L=R.length;P<L;P++)f(R[P],v,P,A);else f(R,v,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,b,w,A){if(x(_,b,w,A)===!0){let v=_.__offset,T=_.value;if(Array.isArray(T)){let R=0;for(let P=0;P<T.length;P++){let L=T[P],k=m(L);p(L,_.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,_.__data)}}function p(_,b,w){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,w)}function x(_,b,w,A){let v=_.value,T=b+"_"+w;if(A[T]===void 0)return typeof v=="number"||typeof v=="boolean"?A[T]=v:ArrayBuffer.isView(v)?A[T]=v.slice():A[T]=v.clone(),!0;{let R=A[T];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(_){let b=_.uniforms,w=0,A=16;for(let T=0,R=b.length;T<R;T++){let P=Array.isArray(b[T])?b[T]:[b[T]];for(let L=0,k=P.length;L<k;L++){let I=P[L],F=Array.isArray(I.value)?I.value:[I.value];for(let H=0,X=F.length;H<X;H++){let et=F[H],q=m(et),K=w%A,nt=K%q.boundary,Mt=K+nt;w+=nt,Mt!==0&&A-Mt<q.storage&&(w+=A-Mt),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=q.storage}}}let v=w%A;return v>0&&(w+=A-v),_.__size=w,_.__cache={},this}function m(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",_),b}function y(_){let b=_.target;b.removeEventListener("dispose",y);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function M(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:o,update:c,dispose:M}}var nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function ib(){return Mi===null&&(Mi=new xi(nb,16,16,ys,_n),Mi.name="DFG_LUT",Mi.minFilter=ge,Mi.magFilter=ge,Mi.wrapS=Cn,Mi.wrapT=Cn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Cc=class{constructor(t={}){let{canvas:e=Op(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([ql,Xl,Wl]),m=new Set([Bn,ai,Yr,Zr,Vl,Hl]),y=new Uint32Array(4),M=new Int32Array(4),_=new D,b=null,w=null,A=[],v=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,k=null,I=null,F=null;this._outputColorSpace=Ie;let H=0,X=0,et=null,q=-1,K=null,nt=new Xt,Mt=new Xt,yt=null,fe=new pt(0),ee=0,oe=e.width,Z=e.height,Q=1,bt=null,Bt=null,vt=new Xt(0,0,oe,Z),qt=new Xt(0,0,oe,Z),We=!1,Jt=new yi,ae=!1,Se=!1,Qt=new St,Re=new D,je=new Xt,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function ze(){return et===null?Q:1}let B=n;function rn(E,N){return e.getContext(E,N)}let pe,C,S,O,G,Y,st,at,j,$,ot,Ct,ut,lt,It,Lt,Ot,U,ct,J,ht,gt,it;try{let E={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",jn,!1),B===null){let N="webgl2";if(B=rn(N,E),B===null)throw rn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(E){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",jn,!1),Dt("WebGLRenderer: "+E.message),E}function Pt(){pe=new hv(B),pe.init(),ht=new K_(B,pe),C=new tv(B,pe,t,ht),S=new Z_(B,pe),C.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),k=B.createFramebuffer(),I=B.createFramebuffer(),F=B.createFramebuffer(),O=new fv(B),G=new N_,Y=new j_(B,pe,S,G,C,ht,O),st=new cv(R),at=new mx(B),gt=new $y(B,at),j=new uv(B,at,O,gt),$=new mv(B,j,at,gt,O),U=new pv(B,C,Y),It=new ev(G),ot=new D_(R,st,pe,C,gt,It),Ct=new tb(R,G),ut=new B_,lt=new H_(pe),Ot=new Jy(R,st,S,$,p,o),Lt=new Y_(R,$,C),it=new eb(B,O,C,S),ct=new Qy(B,pe,O),J=new dv(B,pe,O),O.programs=ot.programs,R.capabilities=C,R.extensions=pe,R.properties=G,R.renderLists=ut,R.shadowMap=Lt,R.state=S,R.info=O}x!==Bn&&(T=new xv(x,e.width,e.height,l,i,r));let At=new qu(R,B);this.xr=At,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(oe,Z,!1))},this.getSize=function(E){return E.set(oe,Z)},this.setSize=function(E,N,W=!0){if(At.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,Z=N,e.width=Math.floor(E*Q),e.height=Math.floor(N*Q),W===!0&&(e.style.width=E+"px",e.style.height=N+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(oe*Q,Z*Q).floor()},this.setDrawingBufferSize=function(E,N,W){oe=E,Z=N,Q=W,e.width=Math.floor(E*W),e.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===Bn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(nt)},this.getViewport=function(E){return E.copy(vt)},this.setViewport=function(E,N,W,z){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,N,W,z),S.viewport(nt.copy(vt).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(qt)},this.setScissor=function(E,N,W,z){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,N,W,z),S.scissor(Mt.copy(qt).multiplyScalar(Q).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){S.setScissorTest(We=E)},this.setOpaqueSort=function(E){bt=E},this.setTransparentSort=function(E){Bt=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,W=!0){let z=0;if(E){let V=!1;if(et!==null){let mt=et.texture.format;V=g.has(mt)}if(V){let mt=et.texture.type,_t=m.has(mt),ft=Ot.getClearColor(),wt=Ot.getClearAlpha(),Et=ft.r,Vt=ft.g,$t=ft.b;_t?(y[0]=Et,y[1]=Vt,y[2]=$t,y[3]=wt,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Et,M[1]=Vt,M[2]=$t,M[3]=wt,B.clearBufferiv(B.COLOR,0,M))}else z|=B.COLOR_BUFFER_BIT}N&&(z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&B.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",jn,!1),Ot.dispose(),ut.dispose(),lt.dispose(),G.dispose(),st.dispose(),$.dispose(),gt.dispose(),it.dispose(),ot.dispose(),At.dispose(),At.removeEventListener("sessionstart",tf),At.removeEventListener("sessionend",ef),Is.stop()};function we(E){E.preventDefault(),wa("WebGLRenderer: Context Lost."),P=!0}function ce(){wa("WebGLRenderer: Context Restored."),P=!1;let E=O.autoReset,N=Lt.enabled,W=Lt.autoUpdate,z=Lt.needsUpdate,V=Lt.type;Pt(),O.autoReset=E,Lt.enabled=N,Lt.autoUpdate=W,Lt.needsUpdate=z,Lt.type=V}function jn(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oi(E){let N=E.target;N.removeEventListener("dispose",oi),Xg(N)}function Xg(E){qg(E),G.remove(E)}function qg(E){let N=G.get(E).programs;N!==void 0&&(N.forEach(function(W){ot.releaseProgram(W)}),E.isShaderMaterial&&ot.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,z,V,mt){N===null&&(N=Tn);let _t=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=jg(E,N,W,z,V);S.setMaterial(z,_t);let wt=W.index,Et=1;if(z.wireframe===!0){if(wt=j.getWireframeAttribute(W),wt===void 0)return;Et=2}let Vt=W.drawRange,$t=W.attributes.position,Tt=Vt.start*Et,he=(Vt.start+Vt.count)*Et;mt!==null&&(Tt=Math.max(Tt,mt.start*Et),he=Math.min(he,(mt.start+mt.count)*Et)),wt!==null?(Tt=Math.max(Tt,0),he=Math.min(he,wt.count)):$t!=null&&(Tt=Math.max(Tt,0),he=Math.min(he,$t.count));let Ve=he-Tt;if(Ve<0||Ve===1/0)return;gt.setup(V,z,ft,W,wt);let Ae,be=ct;if(wt!==null&&(Ae=at.get(wt),be=J,be.setIndex(Ae)),V.isMesh)z.wireframe===!0?(S.setLineWidth(z.wireframeLinewidth*ze()),be.setMode(B.LINES)):be.setMode(B.TRIANGLES);else if(V.isLine){let an=z.linewidth;an===void 0&&(an=1),S.setLineWidth(an*ze()),V.isLineSegments?be.setMode(B.LINES):V.isLineLoop?be.setMode(B.LINE_LOOP):be.setMode(B.LINE_STRIP)}else V.isPoints?be.setMode(B.POINTS):V.isSprite&&be.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let an=V._multiDrawStarts,xt=V._multiDrawCounts,pn=V._multiDrawCount,ie=wt?at.get(wt).bytesPerElement:1,Hn=G.get(z).currentProgram.getUniforms();for(let li=0;li<pn;li++)Hn.setValue(B,"_gl_DrawID",li),be.render(an[li]/ie,xt[li])}else if(V.isInstancedMesh)be.renderInstances(Tt,Ve,V.count);else if(W.isInstancedBufferGeometry){let an=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,xt=Math.min(W.instanceCount,an);be.renderInstances(Tt,Ve,xt)}else be.render(Tt,Ve)};function Qd(E,N,W,z){L!==null&&E.isNodeMaterial&&L.setObject(z,E),ae===!0&&It.setState(E,W,!1),E.transparent===!0&&E.side===xe&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Eo(E,N,z),E.side=_i,E.needsUpdate=!0,Eo(E,N,z),E.side=xe):Eo(E,N,z)}this.compile=function(E,N,W=null){W===null&&(W=E),L!==null&&L.renderStart(E,N,W),w=lt.get(W),w.init(N),v.push(w),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==W&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Se=this.localClippingEnabled,ae=It.init(this.clippingPlanes,Se),ae===!0&&It.setGlobalState(this.clippingPlanes,N),L!==null&&Lt.render(w.state.shadowsArray,W,N);let z=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let _t=0;_t<mt.length;_t++){let ft=mt[_t];Qd(ft,W,N,V),z.add(ft)}else Qd(mt,W,N,V),z.add(mt)}),w=v.pop(),L!==null&&L.renderEnd(),z},this.compileAsync=function(E,N,W=null){let z=this.compile(E,N,W);return new Promise(V=>{function mt(){if(z.forEach(function(_t){let wt=G.get(_t).currentProgram;(wt===void 0||wt.isReady())&&z.delete(_t)}),z.size===0){V(E);return}setTimeout(mt,10)}pe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let yh=null;function Yg(E){yh&&yh(E)}function tf(){Is.stop()}function ef(){Is.start()}let Is=new pm;Is.setAnimationLoop(Yg),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(E){yh=E,At.setAnimationLoop(E),E===null?Is.stop():Is.start()},At.addEventListener("sessionstart",tf),At.addEventListener("sessionend",ef),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(E,N);let W=At.enabled===!0&&At.isPresenting===!0,z=T!==null&&(et===null||W)&&T.begin(R,et);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(N),N=At.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,N,et),w=lt.get(E,v.length),w.init(N),w.state.textureUnits=Y.getTextureUnits(),v.push(w),Qt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Jt.setFromProjectionMatrix(Qt,ei,N.reversedDepth),Se=this.localClippingEnabled,ae=It.init(this.clippingPlanes,Se),b=ut.get(E,A.length),b.init(),A.push(b),At.enabled===!0&&At.isPresenting===!0){let _t=R.xr.getDepthSensingMesh();_t!==null&&vh(_t,N,-1/0,R.sortObjects)}vh(E,N,0,R.sortObjects),b.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(bt,Bt),Ce=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Ce&&Ot.addToRenderList(b,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&It.beginShadows();let V=w.state.shadowsArray;if(Lt.render(V,E,N),ae===!0&&It.endShadows(),(z&&T.hasRenderPass())===!1){let _t=b.opaque,ft=b.transmissive;if(w.setupLights(),N.isArrayCamera){let wt=N.cameras;if(ft.length>0)for(let Et=0,Vt=wt.length;Et<Vt;Et++){let $t=wt[Et];sf(_t,ft,E,$t)}Ce&&Ot.render(E);for(let Et=0,Vt=wt.length;Et<Vt;Et++){let $t=wt[Et];nf(b,E,$t,$t.viewport)}}else ft.length>0&&sf(_t,ft,E,N),Ce&&Ot.render(E),nf(b,E,N)}et!==null&&X===0&&(Y.updateMultisampleRenderTarget(et),Y.updateRenderTargetMipmap(et)),z&&T.end(R),E.isScene===!0&&E.onAfterRender(R,E,N),gt.resetDefaultState(),q=-1,K=null,v.pop(),v.length>0?(w=v[v.length-1],Y.setTextureUnits(w.state.textureUnits),ae===!0&&It.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,L!==null&&L.renderEnd()};function vh(E,N,W,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLightProbeGrid)w.pushLightProbeGrid(E);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Jt)){z&&je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Qt);let _t=$.update(E),ft=E.material;ft.visible&&b.push(E,_t,ft,W,je.z,null,N)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Jt))){let _t=$.update(E),ft=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),je.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),je.copy(_t.boundingSphere.center)),je.applyMatrix4(E.matrixWorld).applyMatrix4(Qt)),Array.isArray(ft)){let wt=_t.groups;for(let Et=0,Vt=wt.length;Et<Vt;Et++){let $t=wt[Et],Tt=ft[$t.materialIndex];Tt&&Tt.visible&&b.push(E,_t,Tt,W,je.z,$t,N)}}else ft.visible&&b.push(E,_t,ft,W,je.z,null,N)}}let mt=E.children;for(let _t=0,ft=mt.length;_t<ft;_t++)vh(mt[_t],N,W,z)}function nf(E,N,W,z){let{opaque:V,transmissive:mt,transparent:_t}=E;w.setupLightsView(W),ae===!0&&It.setGlobalState(R.clippingPlanes,W),z&&S.viewport(nt.copy(z)),V.length>0&&Ao(V,N,W),mt.length>0&&Ao(mt,N,W),_t.length>0&&Ao(_t,N,W),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function sf(E,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Tt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new In(1,1,{generateMipmaps:!0,type:Tt?_n:Bn,minFilter:Un,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let mt=w.state.transmissionRenderTarget[z.id],_t=z.viewport||nt;mt.setSize(_t.z*R.transmissionResolutionScale,_t.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),wt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(fe),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&Ot.render(W);let Vt=R.toneMapping;R.toneMapping=ri;let $t=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),ae===!0&&It.setGlobalState(R.clippingPlanes,z),Ao(E,W,z),Y.updateMultisampleRenderTarget(mt),Y.updateRenderTargetMipmap(mt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let he=0,Ve=N.length;he<Ve;he++){let Ae=N[he],{object:be,geometry:an,material:xt,group:pn}=Ae;if(xt.side===xe&&be.layers.test(z.layers)){let ie=xt.side;xt.side=tn,xt.needsUpdate=!0,rf(be,W,z,an,xt,pn),xt.side=ie,xt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Y.updateMultisampleRenderTarget(mt),Y.updateRenderTargetMipmap(mt))}R.setRenderTarget(ft,wt,Et),R.setClearColor(fe,ee),$t!==void 0&&(z.viewport=$t),R.toneMapping=Vt}function Ao(E,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,mt=E.length;V<mt;V++){let _t=E[V],{object:ft,geometry:wt,group:Et}=_t,Vt=_t.material;Vt.allowOverride===!0&&z!==null&&(Vt=z),ft.layers.test(W.layers)&&rf(ft,N,W,wt,Vt,Et)}}function rf(E,N,W,z,V,mt){L!==null&&V.isNodeMaterial&&L.setObject(E,V),E.onBeforeRender(R,N,W,z,V,mt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(R,N,W,z,E,mt),V.transparent===!0&&V.side===xe&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,R.renderBufferDirect(W,N,z,V,E,mt),V.side=_i,V.needsUpdate=!0,R.renderBufferDirect(W,N,z,V,E,mt),V.side=xe):R.renderBufferDirect(W,N,z,V,E,mt),E.onAfterRender(R,N,W,z,V,mt)}function Eo(E,N,W){N.isScene!==!0&&(N=Tn);let z=G.get(E),V=w.state.lights,mt=w.state.shadowsArray,_t=V.state.version,ft=ot.getParameters(E,V.state,mt,N,W,w.state.lightProbeGridArray),wt=ot.getProgramCacheKey(ft),Et=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Vt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=st.get(E.envMap||z.environment,Vt),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Et===void 0&&(E.addEventListener("dispose",oi),Et=new Map,z.programs=Et);let $t=Et.get(wt);if($t!==void 0){if(z.currentProgram===$t&&z.lightsStateVersion===_t)return of(E,ft),$t}else ft.uniforms=ot.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,W,ft),E.onBeforeCompile(ft,R),$t=ot.acquireProgram(ft,wt),Et.set(wt,$t),z.uniforms=ft.uniforms;let Tt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=It.uniform),of(E,ft),z.needsLights=Jg(E),z.lightsStateVersion=_t,z.needsLights&&(Tt.ambientLightColor.value=V.state.ambient,Tt.lightProbe.value=V.state.probe,Tt.sunLights.value=V.state.sun,Tt.sunLightShadows.value=V.state.sunShadow,Tt.directionalLights.value=V.state.directional,Tt.directionalLightShadows.value=V.state.directionalShadow,Tt.spotLights.value=V.state.spot,Tt.spotLightShadows.value=V.state.spotShadow,Tt.rectAreaLights.value=V.state.rectArea,Tt.ltc_1.value=V.state.rectAreaLTC1,Tt.ltc_2.value=V.state.rectAreaLTC2,Tt.pointLights.value=V.state.point,Tt.pointLightShadows.value=V.state.pointShadow,Tt.hemisphereLights.value=V.state.hemi,Tt.sunShadowMatrix.value=V.state.sunShadowMatrix,Tt.sunShadowCascade.value=V.state.sunShadowCascade,Tt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Tt.spotLightMatrix.value=V.state.spotLightMatrix,Tt.spotLightMap.value=V.state.spotLightMap,Tt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.lightProbeGrid=w.state.lightProbeGridArray.length>0,z.currentProgram=$t,z.uniformsList=null,$t}function af(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Qr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function of(E,N){let W=G.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Zg(E,N){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;_.setFromMatrixPosition(N.matrixWorld);for(let W=0,z=E.length;W<z;W++){let V=E[W];if(V.texture!==null&&V.boundingBox.containsPoint(_))return V}return null}function jg(E,N,W,z,V){N.isScene!==!0&&(N=Tn),Y.resetTextureUnits();let mt=N.fog,_t=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ft=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Wt.workingColorSpace,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Et=st.get(z.envMap||_t,wt),Vt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,Ve=!!W.morphAttributes.color,Ae=ri;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,an=be!==void 0?be.length:0,xt=G.get(z),pn=w.state.lights;if(ae===!0&&(Se===!0||E!==K)){let Te=E===K&&z.id===q;It.setState(z,E,Te)}let ie=!1;z.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==pn.state.version||xt.outputColorSpace!==ft||V.isBatchedMesh&&xt.batching===!1||!V.isBatchedMesh&&xt.batching===!0||V.isBatchedMesh&&xt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&xt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&xt.instancing===!1||!V.isInstancedMesh&&xt.instancing===!0||V.isSkinnedMesh&&xt.skinning===!1||!V.isSkinnedMesh&&xt.skinning===!0||V.isInstancedMesh&&xt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&xt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&xt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&xt.instancingMorph===!1&&V.morphTexture!==null||xt.envMap!==Et||z.fog===!0&&xt.fog!==mt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==It.numPlanes||xt.numIntersection!==It.numIntersection)||xt.vertexAlphas!==Vt||xt.vertexTangents!==$t||xt.morphTargets!==Tt||xt.morphNormals!==he||xt.morphColors!==Ve||xt.toneMapping!==Ae||xt.morphTargetsCount!==an||!!xt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ie=!0):(ie=!0,xt.__version=z.version);let Hn=xt.currentProgram;ie===!0&&(Hn=Eo(z,N,V),L&&z.isNodeMaterial&&L.onUpdateProgram(z,Hn,xt));let li=!1,es=!1,hr=!1,ve=Hn.getUniforms(),ke=xt.uniforms;if(S.useProgram(Hn.program)&&(li=!0,es=!0,hr=!0),z.id!==q&&(q=z.id,es=!0),xt.needsLights){let Te=Zg(w.state.lightProbeGridArray,V);xt.lightProbeGrid!==Te&&(xt.lightProbeGrid=Te,es=!0)}if(li||K!==E){S.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(B,"projectionMatrix",E.projectionMatrix),ve.setValue(B,"viewMatrix",E.matrixWorldInverse);let is=ve.map.cameraPosition;is!==void 0&&is.setValue(B,Re.setFromMatrixPosition(E.matrixWorld)),C.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ve.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,es=!0,hr=!0)}if(xt.needsLights&&(pn.state.sunShadowMap.length>0&&ve.setValue(B,"sunShadowMap",pn.state.sunShadowMap,Y),pn.state.directionalShadowMap.length>0&&ve.setValue(B,"directionalShadowMap",pn.state.directionalShadowMap,Y),pn.state.spotShadowMap.length>0&&ve.setValue(B,"spotShadowMap",pn.state.spotShadowMap,Y),pn.state.pointShadowMap.length>0&&ve.setValue(B,"pointShadowMap",pn.state.pointShadowMap,Y)),V.isSkinnedMesh){ve.setOptional(B,V,"bindMatrix"),ve.setOptional(B,V,"bindMatrixInverse");let Te=V.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ve.setValue(B,"boneTexture",Te.boneTexture,Y))}V.isBatchedMesh&&(ve.setOptional(B,V,"batchingTexture"),ve.setValue(B,"batchingTexture",V._matricesTexture,Y),ve.setOptional(B,V,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",V._indirectTexture,Y),ve.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",V._colorsTexture,Y));let ns=W.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&U.update(V,W,Hn),(es||xt.receiveShadow!==V.receiveShadow)&&(xt.receiveShadow=V.receiveShadow,ve.setValue(B,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(ke.envMapIntensity.value=N.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=ib()),es){if(ve.setValue(B,"toneMappingExposure",R.toneMappingExposure),xt.needsLights&&Kg(ke,hr),mt&&z.fog===!0&&Ct.refreshFogUniforms(ke,mt),Ct.refreshMaterialUniforms(ke,z,Q,Z,w.state.transmissionRenderTarget[E.id]),xt.needsLights&&xt.lightProbeGrid){let Te=xt.lightProbeGrid;ke.probesSH.value=Te.texture,ke.probesMin.value.copy(Te.boundingBox.min),ke.probesMax.value.copy(Te.boundingBox.max),ke.probesResolution.value.copy(Te.resolution)}Qr.upload(B,af(xt),ke,Y)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Qr.upload(B,af(xt),ke,Y),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ve.setValue(B,"center",V.center),ve.setValue(B,"modelViewMatrix",V.modelViewMatrix),ve.setValue(B,"normalMatrix",V.normalMatrix),ve.setValue(B,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Te=z.uniformsGroups;for(let is=0,ur=Te.length;is<ur;is++){let cf=Te[is];it.update(cf,Hn),it.bind(cf,Hn)}}return Hn}function Kg(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Jg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(E,N,W){let z=G.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),G.get(E.texture).__webglTexture=N,G.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let W=G.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,W=0){et=E,H=N,X=W;let z=null,V=!1,mt=!1;if(E){let ft=G.get(E);if(ft.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(B.FRAMEBUFFER,ft.__webglFramebuffer),nt.copy(E.viewport),Mt.copy(E.scissor),yt=E.scissorTest,S.viewport(nt),S.scissor(Mt),S.setScissorTest(yt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Y.setupRenderTarget(E);else if(ft.__hasExternalTextures)Y.rebindTextures(E,G.get(E.texture).__webglTexture,G.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Vt=E.depthTexture;if(ft.__boundDepthTexture!==Vt){if(Vt!==null&&G.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Et=G.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Et[N])?z=Et[N][W]:z=Et[N],V=!0):E.samples>0&&Y.useMultisampledRTT(E)===!1?z=G.get(E).__webglMultisampledFramebuffer:Array.isArray(Et)?z=Et[W]:z=Et,nt.copy(E.viewport),Mt.copy(E.scissor),yt=E.scissorTest}else nt.copy(vt).multiplyScalar(Q).floor(),Mt.copy(qt).multiplyScalar(Q).floor(),yt=We;if(W!==0&&(z=k),S.bindFramebuffer(B.FRAMEBUFFER,z)&&S.drawBuffers(E,z),S.viewport(nt),S.scissor(Mt),S.setScissorTest(yt),V){let ft=G.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,W)}else if(mt){let ft=N;for(let wt=0;wt<E.textures.length;wt++){let Et=G.get(E.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Et.__webglTexture,W,ft)}}else if(E!==null&&W!==0){let ft=G.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,W)}q=-1};function lf(E){let N=G.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=C.textureFormatReadable(E.format),N.__typeReadable=C.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,W,z,V,mt,_t,ft=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=G.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){S.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Et=E.textures[ft],Vt=Et.format,$t=Et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Tt=lf(Et);if(Tt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&W>=0&&W<=E.height-V&&B.readPixels(N,W,z,V,ht.convert(Vt),ht.convert($t),mt)}finally{let Et=et!==null?G.get(et).__webglFramebuffer:null;S.bindFramebuffer(B.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,z,V,mt,_t,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=G.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt)if(N>=0&&N<=E.width-z&&W>=0&&W<=E.height-V){S.bindFramebuffer(B.FRAMEBUFFER,wt);let Et=E.textures[ft],Vt=Et.format,$t=Et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Tt=lf(Et);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,he),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),B.readPixels(N,W,z,V,ht.convert(Vt),ht.convert($t),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ve=et!==null?G.get(et).__webglFramebuffer:null;S.bindFramebuffer(B.FRAMEBUFFER,Ve);let Ae=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vp(B,Ae,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,he),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(he),B.deleteSync(Ae),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,W=0){let z=Math.pow(2,-W),V=Math.floor(E.image.width*z),mt=Math.floor(E.image.height*z),_t=N!==null?N.x:0,ft=N!==null?N.y:0;Y.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,_t,ft,V,mt),S.unbindTexture()},this.copyTextureToTexture=function(E,N,W=null,z=null,V=0,mt=0){let _t,ft,wt,Et,Vt,$t,Tt,he,Ve,Ae=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(W!==null)_t=W.max.x-W.min.x,ft=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,Vt=W.min.y,$t=W.isBox3?W.min.z:0;else{let ke=Math.pow(2,-V);_t=Math.floor(Ae.width*ke),ft=Math.floor(Ae.height*ke),E.isDataArrayTexture?wt=Ae.depth:E.isData3DTexture?wt=Math.floor(Ae.depth*ke):wt=1,Et=0,Vt=0,$t=0}z!==null?(Tt=z.x,he=z.y,Ve=z.z):(Tt=0,he=0,Ve=0);let be=ht.convert(N.format),an=ht.convert(N.type),xt;N.isData3DTexture?(Y.setTexture3D(N,0),xt=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Y.setTexture2DArray(N,0),xt=B.TEXTURE_2D_ARRAY):(Y.setTexture2D(N,0),xt=B.TEXTURE_2D),S.activeTexture(B.TEXTURE0),S.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),S.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),S.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let pn=S.getParameter(B.UNPACK_ROW_LENGTH),ie=S.getParameter(B.UNPACK_IMAGE_HEIGHT),Hn=S.getParameter(B.UNPACK_SKIP_PIXELS),li=S.getParameter(B.UNPACK_SKIP_ROWS),es=S.getParameter(B.UNPACK_SKIP_IMAGES);S.pixelStorei(B.UNPACK_ROW_LENGTH,Ae.width),S.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae.height),S.pixelStorei(B.UNPACK_SKIP_PIXELS,Et),S.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),S.pixelStorei(B.UNPACK_SKIP_IMAGES,$t);let hr=E.isDataArrayTexture||E.isData3DTexture,ve=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let ke=G.get(E),ns=G.get(N),Te=G.get(ke.__renderTarget),is=G.get(ns.__renderTarget);S.bindFramebuffer(B.READ_FRAMEBUFFER,Te.__webglFramebuffer),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let ur=0;ur<wt;ur++)hr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,G.get(E).__webglTexture,V,$t+ur),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,G.get(N).__webglTexture,mt,Ve+ur)),B.blitFramebuffer(Et,Vt,_t,ft,Tt,he,_t,ft,B.DEPTH_BUFFER_BIT,B.NEAREST);S.bindFramebuffer(B.READ_FRAMEBUFFER,null),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||G.has(E)){let ke=G.get(E),ns=G.get(N);S.bindFramebuffer(B.READ_FRAMEBUFFER,I),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Te=0;Te<wt;Te++)hr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.__webglTexture,V,$t+Te):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ke.__webglTexture,V),ve?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ns.__webglTexture,mt,Ve+Te):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ns.__webglTexture,mt),V!==0?B.blitFramebuffer(Et,Vt,_t,ft,Tt,he,_t,ft,B.COLOR_BUFFER_BIT,B.NEAREST):ve?B.copyTexSubImage3D(xt,mt,Tt,he,Ve+Te,Et,Vt,_t,ft):B.copyTexSubImage2D(xt,mt,Tt,he,Et,Vt,_t,ft);S.bindFramebuffer(B.READ_FRAMEBUFFER,null),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ve?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(xt,mt,Tt,he,Ve,_t,ft,wt,be,an,Ae.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(xt,mt,Tt,he,Ve,_t,ft,wt,be,Ae.data):B.texSubImage3D(xt,mt,Tt,he,Ve,_t,ft,wt,be,an,Ae):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,Tt,he,_t,ft,be,an,Ae.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,Tt,he,Ae.width,Ae.height,be,Ae.data):B.texSubImage2D(B.TEXTURE_2D,mt,Tt,he,_t,ft,be,an,Ae);S.pixelStorei(B.UNPACK_ROW_LENGTH,pn),S.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ie),S.pixelStorei(B.UNPACK_SKIP_PIXELS,Hn),S.pixelStorei(B.UNPACK_SKIP_ROWS,li),S.pixelStorei(B.UNPACK_SKIP_IMAGES,es),mt===0&&N.generateMipmaps&&B.generateMipmap(xt),S.unbindTexture()},this.initRenderTarget=function(E){G.get(E).__webglFramebuffer===void 0&&Y.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Y.setTextureCube(E,0):E.isData3DTexture?Y.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Y.setTexture2DArray(E,0):Y.setTexture2D(E,0),S.unbindTexture()},this.resetState=function(){H=0,X=0,et=null,S.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Lc=class{constructor(t,e,n){this.w=t;let i=this.group=new Pe;i.name="\u9752\u4E49\u7ADE\u6280\u573A",t.scene.add(i),this.pulse=new Wn(new Float32Array(e.length*4),4),this.clearance=new Wn(new Float32Array(e.length),1),this.time={value:0};let r=new hn(2.94,2.94);r.setAttribute("signals",this.pulse),r.setAttribute("groundBias",this.clearance);let a=new re({transparent:!0,side:xe,forceSinglePass:!0,depthWrite:!1,uniforms:{phase:this.time},vertexShader:`
       attribute vec4 signals;
       attribute float groundBias;
       varying vec4 info;
       varying vec2 p;
       varying vec3 tone;
       void main(){
         info=signals;
         tone=instanceColor;
         p=position.xy;
         vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.0);
         gl_Position=projectionMatrix*eye;
         // Keep the disk anchored to its projected centre. A bounded depth
         // offset clears stair treads, while walls still occlude the field.
         eye.z+=min(groundBias,max(0.,-eye.z-.21));
         vec4 raised=projectionMatrix*eye;
         if(raised.w>.2)gl_Position.z=raised.z*gl_Position.w/raised.w;
       }`,fragmentShader:`
       uniform float phase;
       varying vec4 info;
       varying vec2 p;
       varying vec3 tone;
       void main(){
         float d=length(p);
         if(d>1.42)discard;
         float theta=atan(p.y,p.x);
         float px=max(.002,fwidth(d)*.68);
         float role=floor(info.z);
         float t=phase*(1.32+role*.18+info.w)+fract(info.z)*6.283;
         float arms=role+2.;
         float edge=1.-smoothstep(.022-px,.045+px,abs(d-.982));
         float aura=exp(-9.*abs(d-.98));
         float turn=theta*arms+t*1.43;
         float strand=pow(max(0.,sin(turn-log(d+.045)*21.0)),7.);
         float arc=pow(max(0.,cos(arms*theta-t*2.)),3.);
         float q=1.-smoothstep(.013,.02+px,abs(d-1.19));
         float dash=smoothstep(.43,.49,fract(theta*2.22817+t*.14));
         float shield=step(.5,info.y)*q*dash;
         // Three inward chevrons flag danger. A broken aqua arc indicates prey.
         float danger=step(-1.5,info.y)*(1.-step(-.5,info.y));
         float prey=1.-step(-1.5,info.y);
         float opening=abs(fract(theta*.477465+t*.038)-.5);
         float mark=abs(d-1.128-opening*1.57);
         float threat=danger*(1.-smoothstep(.014,.038+px,mark))*
                      (1.-smoothstep(.056,.076,opening));
         float ready=prey*q*smoothstep(.55,.62,cos(4.*theta-t*.55));
         float lip=smoothstep(.84,1.,d);
         vec3 core=vec3(.0016,.002,.009)+tone*(.012+.077*strand)*d*d;
         vec3 trail=tone*(.23*lip+.53*arc+.67*info.x);
         vec3 c=core+trail*aura+edge*(tone*1.45+vec3(.32))+
             vec3(.78,.96,1.)*shield;
         float a=max(1.-smoothstep(.987,1.+px,d),aura*.92);
         a=max(a,max(shield,max(threat,ready)));
         c+=vec3(1.,.115,.035)*threat+vec3(.055,1.,.83)*ready;
         if(a<.017)discard;
         gl_FragColor=vec4(c,a);
         #include <colorspace_fragment>
       }`}),l=this.disks=new cn(r,a,e.length);this.patterns=e.map((o,c)=>(l.setColorAt(c,new pt(o.color)),["\u91C7\u96C6","\u5DE1\u6E38","\u6E38\u51FB","\u8FFD\u730E"].indexOf(o.style)+c*.731%1)),l.frustumCulled=!1,l.renderOrder=3,l.instanceMatrix.setUsage(qe),i.add(l),this.matrix=new St,this.cloud=this.makeCloud(),n&&(this.line=this.makeBoundary())}makeCloud(){this.dust=[],this.xyz=new Ft(new Float32Array(450),3).setUsage(qe),this.rgb=new Ft(new Float32Array(450),3).setUsage(qe);let e=new kt;e.setAttribute("position",this.xyz),e.setAttribute("color",this.rgb);let n=new re({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Nn,vertexShader:`
       varying vec3 tint;
       void main(){
         tint=color;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
         gl_PointSize=min(7.,max(2.,135./max(1.,gl_Position.w)));
       }`,fragmentShader:`
       varying vec3 tint;
       void main(){
         float f=1.-smoothstep(.13,.48,length(gl_PointCoord-.5));
         gl_FragColor=vec4(tint,f);
       }`}),i=new Pn(e,n);return i.frustumCulled=!1,i.renderOrder=6,this.group.add(i),i}makeBoundary(){this.sections=192,this.coords=new Ft(new Float32Array((this.sections+1)*2*3),3).setUsage(qe);let t=[],e=[];for(let a=0;a<=this.sections;a++){let l=a*2;t.push(a/this.sections,0,a/this.sections,1),a>0&&e.push(l-2,l-1,l,l-1,l,l+1)}let n=new kt;n.setAttribute("position",this.coords),n.setAttribute("uv",new jt(t,2)),n.setIndex(e);let i=new re({side:xe,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{phase:this.time,warning:{value:0}},vertexShader:`
       varying vec2 p;
       void main(){
         p=uv;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:`
       varying vec2 p;
       uniform float phase,warning;
       void main(){
         float band=1.-smoothstep(.025,.048,abs(p.y-.12));
         float stripe=smoothstep(.43,.53,cos(p.x*251.3274+p.y*5.0-phase*1.6));
         float alpha=band*.91+pow(1.-p.y,2.)*(.21+.19*stripe);
         vec3 col=mix(vec3(.07,.92,.82),vec3(1.,.18,.035),warning);
         gl_FragColor=vec4(col+vec3(.72*band),min(1.,alpha));
         #include <colorspace_fragment>
       }`}),r=new te(n,i);return r.frustumCulled=!1,r.renderOrder=5,this.group.add(r),r}spark(t,e,n,i=1){if(this.w.opts?.calm)return;let r=i>1?17:3,a=new pt(t.color);for(let l=0;l<r;l++){let o=(n*173+l*1.61234)%1;this.dust.push({actor:t,col:a,t:n+o*.065,lifetime:.28+.23*o,x:e.x,z:e.z,h:e.y??e.h??t.h,spin:l*2.39996,radius:i*(.18+o*.36)*t.d})}this.dust.length>150&&this.dust.splice(0,this.dust.length-150)}draw(t){let{time:e,bots:n,zone:i}=t;this.time.value=e*(this.w.opts?.calm?.22:1);let r=this.matrix;for(let l=0;l<n.length;l++){let o=n[l];if(!o.alive){this.disks.setMatrixAt(l,r.makeScale(0,0,0));continue}let c=o.d*.5;if(o.slopeX==null||Math.abs(o.x-o.slopeX)+Math.abs(o.z-o.slopeZ)>Math.max(.8,.19*c)||Math.abs(o.slopeR-c)>.7||Math.abs(o.h-o.slopeH)>.16){o.slopeX=o.x,o.slopeZ=o.z,o.slopeR=c,o.slopeH=o.h;let d=this.w.space,u=Math.min(4,c*.8),f=d.height(o.x+u,o.z),p=d.height(o.x-u,o.z),x=d.height(o.x,o.z+u),g=d.height(o.x,o.z-u);o.sx=Kr.clamp((f-p)/(2*u),-.21,.21),o.sz=Kr.clamp((x-g)/(2*u),-.21,.21);let m=Math.max(f-u*o.sx,p+u*o.sx,x-u*o.sz,g+u*o.sz),y=.7071*u;for(let M=-y;M<=y;M+=2*y)for(let _=-y;_<=y;_+=2*y)m=Math.max(m,d.height(o.x+M,o.z+_)-o.sx*M-o.sz*_);this.clearance.setX(l,Math.min(1.25,.46*c,.16+Math.max(0,m-o.h)*1.35))}r.set(c,0,0,o.x,c*o.sx,-c*o.sz,1,o.h+.032+c*.035,0,-c,0,o.z,0,0,0,1),this.disks.setMatrixAt(l,r);let h=o.shield>0?1:o.predator?-1:o.edible?-2:0;this.pulse.setXYZW(l,Math.max(0,1-(e-o.hit)*3.7),h,this.patterns[l],!this.w.opts?.calm&&o.boost?.62:0)}this.clearance.needsUpdate=this.pulse.needsUpdate=!0,this.disks.instanceMatrix.needsUpdate=!0;let a=0;for(let l of this.dust){let o=Math.max(0,(e-l.t)/l.lifetime);if(o>=1)continue;let c=l.actor,h=1-o,d=l.radius*h,u=l.spin+o*3.1,f=4*h*Math.min(1,o*13);this.xyz.setXYZ(a,c.x+(l.x-c.x)*h+d*Math.cos(u),l.h*h+c.h*o+(d*.73+.12)*Math.sin(Math.PI*o)+.08,c.z+(l.z-c.z)*h+d*Math.sin(u)),this.rgb.setXYZ(a,(l.col.r+.35)*f,(l.col.g+.35)*f,(l.col.b+.35)*f),this.dust[a++]=l}if(this.dust.length=a,this.cloud.visible=a>0,this.cloud.geometry.setDrawRange(0,a),this.xyz.needsUpdate=this.rgb.needsUpdate=!0,i&&this.line&&(this.line.material.uniforms.warning.value=i.outside?1:Math.max(0,i.danger-.18),this.nextCircle==null||e>=this.nextCircle)){this.nextCircle=e+.12;let l=Math.min(7,Math.max(3.7,i.r*.045)),o=i.r;for(let c=0;c<=this.sections;c++){let h=Math.PI*2*c/this.sections,d=Math.cos(h),u=Math.sin(h),f=i.x+d*o,p=i.z+u*o,x=this.w.space.height(f,p);this.coords.setXYZ(c*2,f,x-l*.095,p),this.coords.setXYZ(c*2+1,f+d*.27,x+l*.905,p+u*.27)}this.coords.needsUpdate=!0}}dispose(){this.group.removeFromParent();for(let t of this.group.children)t.isInstancedMesh&&t.dispose(),t.geometry.dispose(),t.material.dispose();this.group.clear(),this.dust.length=0}};var tr=s=>s==="arena"||s==="survival",sb=s=>tr(s)?180:0,ji=5.2,Ku=s=>Math.min(18,7.6+Math.sqrt(Math.max(0,s))*1.57),lo=1.12,rb=13,bm=7,Mm=Math.PI*2,Tm=[["\u4F60","#ffd343","\u73A9\u5BB6"],["\u677E\u98CE","#5af7bb","\u91C7\u96C6"],["\u7425\u73C0","#ff8c4b","\u5DE1\u6E38"],["\u6D77\u5C9A","#38d8ff","\u6E38\u51FB"],["\u661F\u8292","#e6b6ff","\u5DE1\u6E38"],["\u8D64\u7130","#ff596c","\u8FFD\u730E"],["\u8584\u8377","#9dff58","\u91C7\u96C6"],["\u6674\u7A7A","#7597ff","\u6E38\u51FB"],["\u66AE\u5149","#cc82ff","\u8FFD\u730E"],["\u843D\u6A31","#ff8ec2","\u91C7\u96C6"],["\u767D\u9E6D","#d3f5ff","\u5DE1\u6E38"],["\u6C99\u68E0","#ffbf62","\u8FFD\u730E"]],ab=[[839,323],[818,336],[825,302],[893,343],[862,377],[758,207],[724,303],[654,318],[770,454],[610,255],[680,174],[591,397]],ob=[...ab,[850,420],[816,556],[529,196],[504,506],[650,112],[580,459],[760,-40],[726,264],[520,75],[662,488],[593,541],[916,317],[808,171],[703,291],[730,334]],zn={x:758,z:320},Sm={easy:{think:.64,pace:.53,sight:51,scan:31,courage:.36,escape:.37,reach:.39,focus:.58,huntAt:31},normal:{think:.39,pace:.68,sight:75,scan:51,courage:.58,escape:.61,reach:.64,focus:.78,huntAt:23},hard:{think:.2,pace:.94,sight:132,scan:122,courage:.95,escape:.96,reach:.96,focus:.99,huntAt:13}},lb={tiny:[.005,1],blossom:[.008,1],grass:[.006,1],pot:[.052,3],fern:[.076,3],bush:[.17,6],ball:[.21,9],bag:[.32,11],cone:[.23,10],bench:[1.36,26],car:[4.26,64],bike:[1.65,29],tree:[5.1,74],lamp:[2.63,40],sign:[1.75,26],seat:[.19,5],plot:[1.75,27],vent:[1.7,22],road:[5.1,73],court:[14,142]},Am=(s,t)=>s*s+t*t,ye=(s,t)=>Am(s.x-t.x,s.z-t.z),ea=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Yu=s=>!!s.ids||s.need>16||s.type==="road";function Dc(s){return lb[s.type]||[Math.min(85,.147*s.need*s.need),Math.min(840,Math.round(27+s.need*10))]}function cb(s){let[t,e,n]=Tm[s];return{id:s,human:s===0,name:t,color:e,style:n,x:0,z:0,h:0,d:ji,target:ji,energy:ji**2,score:0,kills:0,deaths:0,alive:!0,shield:rb,items:0,hit:-10,rank:0,boost:!1,edible:!1,predator:!1,danger:0,combo:0,eliminated:-1,vx:0,vz:0,goal:null,turn:0,detour:0,stuck:0,think:s*.018,aitime:0}}function wm(s){return s<22?265:s<85?265-(s-22)*1.94:s<145?142.78-(s-85)*1.82:Math.max(1.2,33.58-(s-145)*1.01)}var Zu=(s,t)=>s.alive&&t.alive&&!s.shield&&!t.shield,ju=(s,t)=>t.score-s.score||t.kills-s.kills||t.d-s.d||s.deaths-t.deaths,Nc=class{constructor(t,{difficulty:e="normal",seed:n,graphics:i=!0}={}){this.g=t,this.w=t.w,this.map=t.w.space,this.mode=t.run.mode,this.survival=this.mode==="survival",this.duration=this.left=sb(this.mode),this.time=0,this.difficulty=Object.hasOwn(Sm,e)?e:"normal",this.cfg=Sm[this.difficulty],this.seed=n??Math.floor(Math.random()*2147483647),this.random=fr(this.seed),this.zone=this.survival?{...zn,r:wm(0),danger:0,outside:!1}:null,this.all=Tm.map((r,a)=>cb(a)),this.me=this.all[0],this.bots=this.all.slice(1),this.board=this.all.slice(),this.alive=this.all.length,this.claims=new Map,this.foodClock=0,this.result=null,this.message="",this.messageUntil=0,this.pads=ob.map(([r,a])=>this.ground(r,a)),this.spawn={...this.pads[0],yaw:1.529},this.patch=this.catalogue(),this.reserve=this.survival?[]:this.patch.filter(r=>ye(r,zn)>=285**2&&ye(r,zn)<=435**2&&this.map.allowed(r.x,r.z,ji)&&!this.w.geo.water.some(a=>Rn(r.x,-r.z,a))).map(({x:r,z:a})=>({x:r,z:a}));for(let r of this.all)Object.assign(r,this.pads[r.id]),r.direction=this.random()*Mm,r.personality=.86+.27*this.random(),r.preference=.58+.42*this.random(),r.chase=r.style==="\u8FFD\u730E"?1.32:r.style==="\u91C7\u96C6"?.53:1,r.evade=r.style==="\u6E38\u51FB"?1.28:r.style==="\u8FFD\u730E"?.82:1,r.focus=r.style==="\u91C7\u96C6"?1.13:r.style==="\u5DE1\u6E38"?.81:1;this.visual=i&&this.w.scene?new Lc(this.w,this.bots,this.survival):null,this.rank=1,this.threat=null,this.rankings()}ground(t,e){let n=this.map.safe(t,e,ji);if(!n||this.w.geo.water.some(i=>Rn(n.x,-n.z,i)))throw Error("\u7ADE\u6280\u573A\u843D\u70B9\u65E0\u6548 "+[t,e].join("/"));return n}catalogue(){let t=[];for(let e of this.w.grid.values()){let n=e[0];if(!n||ye(n,zn)>590**2)continue;let i=0,r=0;for(let a of e)i+=a.x,r+=a.z;t.push({x:i/e.length,z:r/e.length,list:e})}return t}get notice(){return this.zone?.outside?"\u5708\u5916\u5371\u9669 \xB7 \u7ACB\u523B\u8FD4\u56DE\u5B89\u5168\u533A":this.time<this.messageUntil?this.message:this.me.shield>.01?"\u4FDD\u62A4\u4E2D "+Math.ceil(this.me.shield)+" \u79D2 \xB7 \u62A2\u5148\u541E\u7269\u6210\u957F":this.threat?this.threat.name+" \u6BD4\u4F60\u5927 \xB7 \u6CE8\u610F\u95EA\u907F":this.zone&&ea(this.me,this.zone)>this.zone.r*.81?"\u9760\u8FD1\u5B89\u5168\u533A\u4E2D\u5FC3":this.survival&&this.left<25?"\u51B3\u80DC\u65F6\u523B \xB7 \u4E89\u593A\u5B89\u5168\u533A\u4E2D\u5FC3":""}announce(t,e=2.4){this.message=t,this.messageUntil=this.time+e}draw(){this.visual&&this.visual.draw(this)}dispose(){this.visual?.dispose(),this.visual=null,this.claims.clear()}rankings(){let t=this.survival;this.board.sort((e,n)=>{if(t){if(e.alive!==n.alive)return e.alive?-1:1;if(!e.alive)return e.eliminatedAtRank-n.eliminatedAtRank;if(this.left<=1e-4&&e.alive)return ye(e,zn)-ye(n,zn)||ju(e,n)}return ju(e,n)});for(let e=0;e<this.board.length;e++)this.board[e].rank=e+1;this.rank=this.me.rank}finish(t){this.rankings();let e=this.me,n=this.board.map(({id:r,human:a,name:l,color:o,style:c,rank:h,d,score:u,items:f,kills:p,deaths:x,alive:g})=>({id:r,human:a,name:l,color:o,style:c,rank:h,d,score:u,items:f,kills:p,deaths:x,alive:g})),i=this.rank===1&&(!this.survival||e.alive);return this.result={mode:this.mode,difficulty:this.difficulty,win:i,rank:this.rank,reason:t,alive:this.alive,score:e.score,kills:e.kills,deaths:e.deaths,time:this.time,board:n}}step(t){if(this.result)return this.result;if(t<=0)return null;t=Math.min(t,this.left),this.time=Math.min(this.duration,this.time+t),this.left=Math.max(0,this.duration-this.time),this.left<1e-4&&(this.left=0,this.time=this.duration);let e=this.g,n=this.me;n.x=e.p.x,n.z=e.p.z,n.h=e.p.h,n.d=e.d,n.boost=!!e.hold,this.survival&&(this.zone.r=wm(this.time));for(let i of this.all)i.alive&&(i.shield=Math.max(0,i.shield-t),i.human||this.drive(i,t));if(this.foodClock-=t,this.foodClock<=0&&(this.foodClock+=.066,this.collect()),this.encounters(t),!n.alive&&this.left>0)return this.finish(this.loss);if(this.survival&&this.alive===1)return this.finish(n.alive?"\u7559\u5728\u6700\u540E":this.loss);if(this.left===0){if(this.survival){let i=n.alive?"\u5B89\u5168\u533A\u6536\u675F \xB7 \u8DDD\u4E2D\u5FC3\u6700\u8FD1\u8005\u83B7\u80DC":this.loss;this.rankings();for(let r=this.alive-1;r>0;r--)this.defeat(this.board[r],null);return this.finish(i)}return this.finish("\u65F6\u95F4\u5230 \xB7 \u6309\u5F97\u5206\u6392\u540D")}return this.rankings(),null}collect(){this.claims.clear();for(let t of this.all){if(!t.alive)continue;let e=t.d,n=e*.5,i=(t.boost?1.88:1.035)*n+(t.boost?.206:.039),r=i+2.1,a=Math.floor((t.x-r)/20),l=Math.floor((t.x+r)/20),o=Math.floor((t.z-r)/20),c=Math.floor((t.z+r)/20);t.busy=0;for(let h=o;h<=c;h++)for(let d=a;d<=l;d++){let u=this.w.grid.get(d+2048*h);if(u)for(let f of u){if(f.state||f.need>e+.006||f.type==="vent"&&e<Math.max(14,Math.abs(f.y-t.h)*1.12)||f.type==="seat"&&Math.abs(f.y-t.h)>Math.max(2.1,i))continue;let p=ye(f,t),x=Yu(f);x&&(!t.boost||p>(n*1.34+f.diam*.26)**2)||!x&&p>(i+Math.min(.25*n,f.diam*.25))**2||this.claim(f,t,p)}}if(t.boost&&e>=6.1)for(let h of this.w.giants){if(h.state||h.need>e+.006)continue;let d=ye(h,t);d<=(n*1.34+h.diam*.26)**2&&this.claim(h,t,d)}}for(let[t,{a:e,q:n}]of this.claims)t.state||this.swallow(e,t,Math.sqrt(n))}claim(t,e,n){let i=this.claims.get(t);(!i||n<i.q||n===i.q&&this.random()>.5)&&this.claims.set(t,{a:e,q:n})}grow(t,e,n){if(t.score+=e,t.energy=Math.min(4096,t.energy+n/(1+t.energy/880)),t.target=Math.sqrt(t.energy),t.human){let i=this.g;i.run.energy=t.energy,i.run.score=t.score,i.targetD=t.target}}swallow(t,e,n){let i=this.g,r=this.w,a=i.run,[l,o]=Dc(e),c=Yu(e),h=!t.human||r.active.size>47||t.busy>11;if(t.human?(e.age=0,e.duration=i.opts.calm?.2:c?1.3:e.type==="tree"?.8:tt(.37+e.need*.083,.36,.81),e.vx=(t.x-e.x)/(n||1),e.vz=(t.z-e.z)/(n||1),e.flip=e.order%2?1:-1):this.visual&&t.busy<4&&ye(t,this.me)<180**2&&this.visual.spark(t,e,this.time),r.take(e,h),i.gone.add(e.order),e.children)for(let d of e.children)i.gone.has(d.order)||i.gone.add(d.order);t.combo=this.time-t.hit<2?t.combo+1:1,t.hit=this.time,t.items++,t.busy++,this.grow(t,o,l),t.human&&(a.total++,a.count[e.type]=(a.count[e.type]||0)+1,c&&a.large++,i.streak=t.combo,a.best=Math.max(a.best,t.combo),i.lastName=e.name||"\u6821\u56ED\u7269\u4EF6",i.lastMeal=i.clock,i.pulse=Math.max(i.pulse||0,h?.13:.79),h||(i.foley.bite(e.type,t.combo),i.ui.pop(o,t.combo,e.type)))}drive(t,e){t.d+=(t.target-t.d)*(1-Math.exp(-e*5.5)),t.think-=e,t.aitime+=e,t.think<=0&&(this.think(t),t.think=this.cfg.think*(.78+this.random()*.49));let n=Ku(t.d)*t.pace;if(!n||!Number.isFinite(n))return;let i=1-Math.exp(-e*13);t.vx+=(Math.cos(t.direction)*n-t.vx)*i,t.vz+=(Math.sin(t.direction)*n-t.vz)*i;let r=t.x,a=t.z;this.map.move(t,t.vx*e,t.vz*e,e,t.d),Am(t.x-r,t.z-a)<(n*e*.36)**2?t.stuck+=e:t.stuck=Math.max(0,t.stuck-e*.25),!t.probe||this.time>=t.probe.at?(t.probe&&t.items===t.probe.items&&ye(t,t.probe)<18.49&&(!this.zone||this.zone.r>16)&&this.bypass(t),t.probe={x:t.x,z:t.z,items:t.items,at:this.time+2.75}):t.stuck>.52&&this.bypass(t)}bypass(t){let e=t.goal;e&&(t.blocked={x:e.x,z:e.z,until:this.time+12});let n=e?Math.atan2(e.z-t.z,e.x-t.x):t.direction;t.stuck=0,t.slide=this.random()>.5?1:-1,t.detour=this.time+1.35+this.random()*.7,t.turn=n+t.slide*(1.64+.73*this.random()),t.think=0,t.goal=t.destination=null}think(t){let e=this.random,n=this.cfg,i=this.zone,r=1/0,a=1/0,l=null,o=null;for(let y of this.all){if(t===y||!Zu(t,y))continue;let M=ye(t,y);M>n.sight**2||(y.d>=t.d*lo&&M<r&&(r=M,l=y),t.d>=y.d*lo&&M<a&&(a=M,o=y))}let c=i?ea(t,i):0,h=i&&c>i.r*(i.r<28?.57:.78),d=l&&r<(34+l.d*1.45)**2&&e()<n.escape*t.evade,u=this.time>=n.huntAt&&o&&e()<n.courage*t.personality*t.chase&&a<(n.sight*t.preference)**2,f=t.direction,p=n.pace*t.personality,x=e()<n.reach,g=null;if(h){let y=Math.min(12,i.r*.26);if(f=Math.atan2(i.z-t.z+y*Math.sin(t.id*2.6),i.x-t.x+y*Math.cos(t.id*2.6)),d&&c<i.r*.98){let M=Math.atan2(t.z-l.z,t.x-l.x);f+=tt(Math.sin(M-f)*.92,-.94,.94)}p=c>i.r?1.36:n.pace*1.1,t.plan="\u8FDB\u5708"}else if(d)f=Math.atan2(t.z-l.z,t.x-l.x)+(e()-.5)*.85,p=Math.min(1.38,n.pace*1.53),t.plan="\u907F\u8BA9";else if(u&&t.detour<=this.time){let y=tt(Math.sqrt(a)*.025,.12,.82),M=o.human?this.g.vx||0:o.vx,_=o.human?this.g.vz||0:o.vz;f=Math.atan2(o.z-t.z+_*y,o.x-t.x+M*y),p=n.pace*1.33,t.plan="\u8FFD\u9010"}else if(t.detour>this.time)f=t.turn,t.plan="\u7ED5\u884C";else if(g=e()<n.focus*t.focus?this.search(t):null,g)f=Math.atan2(g.z-t.z,g.x-t.x),x=Yu(g)||e()<n.reach,t.plan="\u89C5\u98DF";else{if(!t.destination||ye(t,t.destination)<110||t.aitime>=4.7)if(t.aitime=0,i){let y=e()*Mm,M=i.r*(.12+.49*e());t.destination={x:i.x+M*Math.cos(y),z:i.z+M*Math.sin(y)}}else t.destination=this.pads[Math.floor(this.pads.length*e())];f=Math.atan2(t.destination.z-t.z,t.destination.x-t.x),t.plan="\u5DE1\u6E38"}!i&&!u&&!d&&!(t.deaths&&t.shield)&&ye(t,zn)>375**2&&(f=Math.atan2(zn.z-t.z,zn.x-t.x),p=1.11),i&&i.r<12&&(p*=tt(c/6,.2,1)),h&&t.detour>this.time&&c<i.r+8&&(f=f*.04+t.turn*.96),t.goal=g;let m=.032+(1-n.pace)*1.05;f+=(e()-.5)*m,t.direction=this.steer(t,f),t.pace=tt(p,.14,1.38),t.boost=x}steer(t,e){let n=Math.max(3.8,Math.min(t.d*.36+5,13)),i=t.slide||(t.id%2===0?1:-1);for(let r of[0,.39,-.39,.88,-.88,1.44,-1.44,2.16,-2.16,Math.PI]){let a=e+r*i,l=Math.cos(a)*n,o=Math.sin(a)*n;if(this.map.allowed(t.x+l*.28,t.z+o*.28,t.d)&&this.map.allowed(t.x+l*.64,t.z+o*.64,t.d)&&this.map.allowed(t.x+l,t.z+o,t.d))return r!==0&&(t.slide=i*Math.sign(r)),a}return e+Math.PI}search(t){let e=t.human?125:this.cfg.scan,n=t.blocked&&t.blocked.until>this.time?t.blocked:null,i=t.deaths&&t.shield?470:354,r=1/0,a=null,l=this.zone;for(let o of this.patch)if(!(ye(o,t)>e*e)&&!(l&&ye(o,l)>(l.r+13)**2))for(let c of o.list){if(c.state||c.need>t.d+.006||c.type==="vent"||c.type==="seat"&&Math.abs(c.y-t.h)>Math.max(2,t.d)||(l?ye(c,l)>(l.r*.89)**2:!t.human&&ye(c,zn)>i**2)||n&&ye(c,n)<27**2)continue;let h=ye(c,t);if(h>e*e)continue;let d=c.type==="tree"?1.5:c.type==="car"?1.3:1,u=Dc(c)[0],f=(h+14)/((.13+Math.sqrt(u))**1.4*d);f<r&&this.map.allowed(c.x,c.z,t.d)&&(r=f,a=c)}if(t.d>9)for(let o of this.w.giants){if(o.state||o.need>t.d+.006||ye(o,t)>e*e||(l?ye(o,l)>(l.r*.91)**2:!t.human&&ye(o,zn)>i**2)||n&&ye(o,n)<27**2)continue;let c=(ye(o,t)+14)/Math.sqrt(Dc(o)[0]);c<r&&this.map.allowed(o.x,o.z,t.d)&&(r=c,a=o)}return a}encounters(t){let e=this.me,n=this.zone;if(n){let a;for(let l of this.all){if(!l.alive)continue;let o=ea(l,n)-n.r;l.danger=tt(l.danger+(o>0?t*(1+Math.min(1.8,o/42))/6:-t*.33)),l.human&&(n.danger=l.danger,n.outside=o>0),l.danger>=1&&(a??=[]).push(l)}if(a){a.sort((l,o)=>ye(o,n)-ye(l,n)||ju(o,l));for(let l of a)this.alive>1&&this.defeat(l,null)}}let i=this.all.filter(a=>a.alive&&!a.shield).sort((a,l)=>l.d-a.d);for(let a=0;a<i.length;a++){let l=i[a];if(!(!l.alive||l.shield))for(let o=a+1;o<i.length;o++){let c=i[o];if(!c.alive||c.shield||l.d<c.d*lo)continue;let h=l.d*.48+c.d*.09;if(ye(l,c)>h*h)continue;let d=Math.ceil(ea(l,c)/2),u=!0;for(let f=1;f<d&&u;f++){let p=f/d;u=this.map.allowed(l.x+(c.x-l.x)*p,l.z+(c.z-l.z)*p,c.d)}u&&this.defeat(c,l)}}this.threat=null;let r=1/0;for(let a of this.bots){if(a.edible=a.alive&&Zu(e,a)&&e.d>=a.d*lo,a.predator=a.alive&&Zu(e,a)&&a.d>=e.d*lo,!a.predator)continue;let l=ye(a,e);l<Math.min((51+a.d*1.2)**2,r)&&(r=l,this.threat=a)}}returnSite(t,e){let n=null,i=r=>{let a=130;for(let g of this.all)g!==t&&g.alive&&(a=Math.min(a,ea(g,r)-(g.d+e)*.5));let l=a>=32;if(!l&&n?.safe)return;let o=0,c=null,h=0,d=Math.floor((r.x-30)/20),u=Math.floor((r.x+30)/20),f=Math.floor((r.z-30)/20),p=Math.floor((r.z+30)/20);for(let g=f;g<=p;g++)for(let m=d;m<=u;m++){let y=this.w.grid.get(m+2048*g);if(y)for(let M of y){if(M.state||M.need>e+.006||M.type==="vent"||M.type==="seat")continue;let _=ye(M,r);if(_>30**2||!this.map.allowed(M.x,M.z,e)||_>9&&(!this.map.allowed((r.x+M.x)*.5,(r.z+M.z)*.5,e)||!this.map.allowed(r.x*.75+M.x*.25,r.z*.75+M.z*.25,e)))continue;let b=(.05+Dc(M)[0])/(1+_/540);o+=b,_>e*e&&b>h&&(c=M,h=b)}}let x=(l?500:0)+(o?160:0)+Math.min(110,a)*.75+Math.min(40,o)*1.26+this.random()*12-.05*ea(r,zn);(!n||x>n.merit)&&(n={p:r,safe:l,merit:x,stock:o,target:c})};for(let r of this.pads)i(r);if(!n.safe||n.stock<1.4)for(let r of this.reserve)i(r);return n}spawnAgain(t){let e=this.g,n=Math.max(ji,.76*t.d),{p:i,target:r}=this.returnSite(t,n);if(Object.assign(t,i),t.h=this.map.height(t.x,t.z),t.d=t.target=n,t.energy=t.d*t.d,t.shield=bm,t.vx=t.vz=t.stuck=t.aitime=t.detour=t.combo=0,t.destination=t.goal=t.probe=t.blocked=null,t.think=0,t.hit=-10,t.human){e.settle(),e.run.energy=t.energy,e.targetD=e.d=t.d,e.streak=0,e.pulse=0;let a=r||zn,l=Math.atan2(t.x-a.x,t.z-a.z);e.place({...i,h:t.h},l,e.view),e.foley.swoop()}}defeat(t,e){let n=this.g;t.deaths++;let i=0;if(e&&(e.kills++,i=400+Math.round(t.d*22),this.grow(e,i,Math.min(88,t.energy*.22)),e.hit=this.time,this.visual&&ye(t,this.me)<200**2&&this.visual.spark(e,t,this.time,1.7),e.human&&(n.foley.unlock(),n.pulse=1,n.ui.toast("\u541E\u4E0B "+t.name,"+"+i+" \u5206 \xB7 \u672C\u5C40\u51FB\u8D25 "+e.kills+" \u540D\u5BF9\u624B",1880),this.announce("\u541E\u4E0B "+t.name+"\u3000+"+i))),this.survival)t.alive=!1,t.eliminated=this.time,t.eliminatedAtRank=this.alive,this.alive--,t.human&&(this.loss=e?"\u88AB "+e.name+" \u541E\u4E0B":"\u79BB\u5F00\u5B89\u5168\u533A\u8FC7\u4E45");else if(this.spawnAgain(t),t.human){let r=e?.name||"\u5BF9\u624B";this.announce("\u88AB "+r+" \u541E\u4E0B\uFF0C\u5DF2\u91CD\u751F"),n.ui.toast("\u91CD\u65B0\u5165\u573A","\u5206\u6570\u4FDD\u7559 \xB7 "+bm+" \u79D2\u62A4\u76FE",1900)}}};var hb=Math.PI,Em=hb*.5,na=s=>Math.atan2(Math.sin(s),Math.cos(s)),Uc=(s,t)=>1-Math.exp(-s*t),vs=(s,t,e)=>s+(t-s)*e,Rm=(s,t)=>tt(s,-t,t),Bc=class{constructor(t){this.g=t,this.hide=t.w.chaseHide=new Set,this.seen=new Set,this.bounds=new WeakMap,this.reset()}reset(){this.clearInput(),this.holdLook=0,this.speed=this.sprint=this.dx=this.dz=0,this.boom=1,this.hiddenUntil=new Map,this.hide.clear(),this.lastView=this.g.view,this.mode=this.g.opts.camera||"follow"}clearInput(){this.source="",this.base=this.heading=this.g.yaw||0,this.raw=this.elapsed=this.velocity=this.slide=0,this.stickTurn=this.steadyRaw=this.steadyTime=0,this.committed=this.rejoin=!1}manual(){this.holdLook=.86,this.velocity=0,this.rejoin=!!this.source}vector(t,e,n,i){let r=this.g,a=r.input.source,l=r.opts.camera||"follow";(l!==this.mode||this.lastView!==r.view)&&this.reset();let o=Math.hypot(t,e);if(this.power=o*n,this.moving=o>.048,r.input.looking?this.manual():this.holdLook=Math.max(0,this.holdLook-i),!this.moving||!a||l!=="follow"||r.view===2)return this.clearInput(),_h(r.yaw,t*n,e*n);let c=t/o,h=e/o,d=a==="stick",u=Math.abs(h)<.18,f=Math.atan2(-c,-h),p=f;Math.abs(p)<(d?.084:.044)?p=0:d&&Math.abs(Math.abs(p)-Em)<.075&&(p=Math.sign(p)*Em);let x=h>.16;if(!this.source||this.source!==a)this.clearInput(),this.source=a,this.base=r.yaw;else if(Math.abs(na(p-this.raw))>1e-5){let g=this.raw,m=x!==this.backward,y=p*g<0&&Math.abs(g)>.12&&Math.abs(p)>.12;m||y?(this.base=r.yaw,this.committed=!1,this.elapsed=0,this.rejoin=!1,this.velocity=this.stickTurn=this.steadyTime=0):d&&this.stickTurn?p*this.stickTurn<=0?(this.base+=this.stickTurn,this.stickTurn=this.elapsed=this.steadyTime=0,this.committed=p===0):Math.abs(p)>Math.abs(this.stickTurn)&&(this.stickTurn=p):!d&&this.committed&&!x&&Math.abs(p)<Math.abs(g)&&(p===0||a==="keys"&&Math.abs(g)>1.54&&Math.abs(p)<.88)?this.base=this.heading-p:(Math.abs(na(p-g))>.26||d&&g===0)&&(this.elapsed=0,this.committed=!1)}return this.raw=p,this.backward=x,this.elapsed+=i,d?(Math.abs(na(f-this.steadyRaw))>.052?(this.steadyRaw=f,this.steadyTime=0):this.steadyTime+=i,!this.stickTurn&&p&&!x&&(this.committed=this.elapsed>=(u?.275:.132)&&this.steadyTime>=.132,this.committed&&Math.abs(p)>.19&&(this.stickTurn=p)),this.heading=this.base+(this.stickTurn||p),[-Math.sin(this.heading)*this.power,-Math.cos(this.heading)*this.power]):(!x&&Math.abs(p)>.044&&this.elapsed>=(u?.275:.105)&&(this.committed=!0),this.heading=this.base+p,_h(this.base,t*n,e*n))}moved(t,e,n){if(!(n>0))return;let i=this.g,r=i.p.x-t,a=i.p.z-e,l=Math.hypot(r,a)/n,o=this.moving?tt(l/Math.max(.15,this.power*.89)):0,c=Uc(8,n);if(this.speed=vs(this.speed,o,c),this.sprint=vs(this.sprint,i.input.shift||i.input.sprint||i.tour&&i.hold?o:0,c),this.dx=vs(this.dx,r/n,c),this.dz=vs(this.dz,a/n,c),!this.source||this.backward||!this.committed&&!this.rejoin||i.input.looking||this.holdLook>0||i.vista||l<.055){this.velocity=0,this.slide=vs(this.slide,0,c);return}let h=na(Math.atan2(-r,-a)-this.heading);this.slide=vs(this.slide,Math.abs(h)<1.4?Rm(h*.36,.19):0,Uc(5,n));let d=tt(Number(i.opts.turnSpeed)||1,.42,2),u=(i.opts.calm?.67:1)*(i.indoor?.84:1)*d,f=na(this.heading+this.slide-i.yaw),p=Rm(f*6.8*u,3.15*u);this.velocity=vs(this.velocity,p,Uc(13,n)),this.velocity*f<0&&(this.velocity=0);let x=this.velocity*n;i.yaw+=Math.abs(x)>Math.abs(f)?f:x,Math.abs(f)<35e-5&&Math.abs(this.slide)<35e-5&&(i.yaw+=na(this.heading-i.yaw),this.velocity=0,this.rejoin=!1)}frame(t,e){let n=this.g,i=n.p;if(this.hide.clear(),!i||n.vista||n.intro||n.view===2)return this.boom=1,this.hiddenUntil.clear(),t;let r=n.opts.camera||"follow",a=r==="map"&&n.view===0,l=Math.sin(t.yaw),o=Math.cos(t.yaw);if(a){let c=tt(1.39+n.tilt*.25,1.16,1.535),h=(n.indoor?4.2:6.15)*(n.zoom||1),d=Math.max(h,t.range*(n.indoor?1.07:1.18)),u=Math.cos(c)*d;t={...t,x:i.x+l*u,z:i.z+o*u,y:i.h+Math.sin(c)*d,tilt:c,range:d}}else if(r==="follow"&&!n.opts.calm&&this.speed>.002){let c=Math.hypot(this.dx,this.dz),h=this.speed,d=(-l*this.dx-o*this.dz)/Math.max(.15,c),f=Math.min(t.range*(n.view===0?.084:.042),.16+c*.18)*h*tt(d/.88);t.x-=f*l,t.z-=f*o,n.view===1&&(t.tilt-=.017*tt(d)*h),t.fov+=this.sprint*3.6+h*1.3}if(!a&&t.range<172?this.constrain(t,Math.min(.18,Math.max(0,e))):this.boom=1,!n.indoor&&t.range<83){let c=n.w.space.height(t.x,t.z);c+.19>t.y&&(t.tilt=tt(t.tilt+Math.atan2(c+.19-t.y,t.range),-.15,1.537),t.y=c+.19),this.clearTrees(t)}else this.hiddenUntil.clear();return t}constrain(t,e){let n=this.g,i=n.p,r=t.x-i.x,a=t.z-i.z,l=Math.hypot(r,a);if(l<.16){this.boom=1;return}let o=i.h+(n.view===0?.01:n.tour?n.indoor?1.42:1.65:Math.min(1.1,n.d*.415+.31)),c=t.y-o,h=n.indoor?this.indoor(i,o,r,c,a,l):this.outside(i,o,r,c,a,l);if(h=tt(h,.007,1),this.boom=h<this.boom?h:vs(this.boom,h,Uc(5.8,e)),this.boom>.999){this.boom=1;return}let d=this.boom;if(t.x=i.x+r*d,t.z=i.z+a*d,n.tour&&n.view===1)t.y=o+c*d,t.range=Math.max(.16,t.range*d);else{let u=Math.max(.26,c*(.91+.09*d),n.tour?0:Math.min(t.range*.84,n.d*1.14)*(1-d));t.y=o+u,t.tilt=tt(t.tilt+Math.atan2(u,l*d)-Math.atan2(c,l),.16,1.55),t.range=Math.max(.25,Math.hypot(l*d,u))}}outside(t,e,n,i,r,a){let l=this.g.w,o=l.space.walls;if(!o?.size)return 1;let c=this.seen;c.clear();let h=1,d=Math.ceil(a/5);for(let u=0;u<=d;u++){let f=t.x+n*u/d,p=t.z+r*u/d,x=Math.floor(f/16),g=Math.floor(p/16);for(let m=g-1;m<=g+1;m++)for(let y=x-1;y<=x+1;y++){let M=y+2048*m;if(c.has(M))continue;c.add(M);let _=o.get(M);if(_)for(let b of _){if(c.has(b))continue;c.add(b);let{id:w,poly:A}=b,v=l.owners.get(w);if(v?.state)continue;let T=w===55?v?.bbox?.[4]:l.geo.bounds[w]?.[4],R=ub(t.x,t.z,n,r,A);R>h||R<0||e+R*i>(T??1/0)+.22||(h=Math.min(h,Math.max(.001,R-.24/a)))}}}return h}indoor(t,e,n,i,r,a){let l=this.g,o=l.w,c=o.space.lib,h=t.h+3.7;if(!c)return 1;let d=1,u=Math.ceil(a/.1);for(let f=1;f<=u;f++){let p=f/u;if(e+i*p>h)break;if(!c.valid(l.floor,t.x+p*n,t.z+p*r)){d=Math.max(.001,p-.16/a);break}}for(let f of o.indoor?.[l.floor]||[]){if(f.state||f.type!=="shelf"&&f.type!=="panel")continue;let p=a+f.diam+1;if(Math.abs(f.x-t.x)>p||Math.abs(f.z-t.z)>p)continue;let x=this.itemBounds(f),g=db(t.x,t.z,n,r,x);g<=0||g>d||e+g*i>f.y+f.height+.11||(d=Math.min(d,Math.max(.001,g-.12/a)))}return d}itemBounds(t){let e=this.bounds.get(t);if(e)return e;let n=1/0,i=1/0,r=-1/0,a=-1/0;for(let{g:o,index:c,start:h,n:d}of t.slices||[]){let u=o.attributes.position.array,f=c.array;for(let p=h;p<h+d;p++){let x=f[p]*3,g=u[x],m=u[x+2];g<n&&(n=g),g>r&&(r=g),m<i&&(i=m),m>a&&(a=m)}}if(!isFinite(n)){let o=Math.min(.44,t.diam*.5);n=t.x-o,r=t.x+o,i=t.z-o,a=t.z+o}let l=[n-.05,i-.05,r+.05,a+.05];return this.bounds.set(t,l),l}clearTrees(t){let e=this.g,n=e.w,i=e.p;if(!n.grid)return;let r=t.x-i.x,a=t.z-i.z,l=i.h+(e.tour?1.1:.07),o=t.y-l,c=Math.max(.001,r*r+a*a),h=Math.floor((Math.min(i.x,t.x)-6)/20),d=Math.floor((Math.max(i.x,t.x)+6)/20),u=Math.floor((Math.min(i.z,t.z)-6)/20),f=Math.floor((Math.max(i.z,t.z)+6)/20),p=e.clock||0;for(let x=h;x<=d;x++)for(let g=u;g<=f;g++){let m=n.grid.get(x+2048*g);if(m)for(let y of m){if(y.state||y.type!=="tree"||y.src==null)continue;let M=tt(((y.x-i.x)*r+(y.z-i.z)*a)/c),_=(i.x+r*M-y.x)**2+(i.z+a*M-y.z)**2,b=l+o*M-y.y;if(b<-.25||b>y.height+.45)continue;let w=tt((b-y.height*.16)/Math.max(.5,y.height*.21)),A=.2+Math.min(y.diam*.58,y.height*.3)*w;_<A*A&&this.hiddenUntil.set(y,p+.2)}}for(let[x,g]of this.hiddenUntil)g<p||x.state?this.hiddenUntil.delete(x):this.hide.add(x)}};function ub(s,t,e,n,i){let r=1/0;for(let a=0,l=i.length-1;a<i.length;l=a++){let o=i[l],c=i[a],h=c[0]-o[0],d=o[1]-c[1],u=e*d-n*h;if(Math.abs(u)<1e-8)continue;let f=o[0]-s,p=-o[1]-t,x=(f*d-p*h)/u;if(x<1e-4||x>1||x>=r)continue;let g=(f*n-p*e)/u;g>=0&&g<=1&&(r=x)}return r}function db(s,t,e,n,i){let r=0,a=1;if(Math.abs(e)<1e-8){if(s<i[0]||s>i[2])return 1/0}else{let l=(i[0]-s)/e,o=(i[2]-s)/e;r=Math.max(r,Math.min(l,o)),a=Math.min(a,Math.max(l,o))}if(Math.abs(n)<1e-8){if(t<i[1]||t>i[3])return 1/0}else{let l=(i[1]-t)/n,o=(i[3]-t)/n;r=Math.max(r,Math.min(l,o)),a=Math.min(a,Math.max(l,o))}return a<r?1/0:r}var fb=[["axis",.7,"\u4ECE\u4E1C\u95E8\u5230\u56FE\u4E66\u9986","steps","gate steps axis light jiuzhou library"],["water",1.6,"\u6CBF\u6E56\u627E\u6559\u5B66\u697C","sihai","east1 east2 east3 east4 sihai deck east8 lotus"],["court",1.7,"\u64CD\u573A\u5230\u751F\u6D3B\u533A","track","east6 parking east7 gym track ball dorm keda"],["ridge",2.3,"\u7A7F\u8FC7\u5317\u5761\u6797\u5730","north","longxi wuzhou middle hill north northwest westfield"],["west",1,"\u897F\u533A\u65E7\u697C\u4E0E\u5EAD\u9662","qinghua","willow qinghua westlib longshan west4 qingfen westdorm friend"],["field",2.3,"\u519C\u56ED\u4E0E\u5357\u5761","farm","east9a east9b complex east5 farm canteen garden courts south"]],kc=fb.map(([s,t,e,n,i])=>({id:s,km:t,name:e,cover:n,stops:i.split(" ").map(r=>Ue.get(r))}));function wi(s){let t=s?.walk&&kc.find(e=>e.id===s.walk);return t&&t.stops[s.step]?.id===s.id?t:null}function Ju(s,t,e){let n=t.stops[e];if(!n)return null;let i=s.safe(n.x,n.z,0);return i?{walk:t.id,step:e,id:n.id,name:n.name,x:i.x,z:i.z}:null}var pb={gate:"\u8BA4\u51C6\u7EA2\u5B57\u6821\u540D\u77F3\uFF0C\u6CBF\u4E2D\u8F74\u5411\u897F\u8D70\u3002",steps:"\u9762\u671D\u897F\uFF0C\u5DE6\u8FB9\u662F\u4E1C\u516D\u697C\uFF0C\u53F3\u8FB9\u662F\u4E1C\u4E03\u697C\u3002",axis:"\u627E\u627E\u5E7F\u573A\u5730\u9762\u4E0A\u7684\u73BB\u7483\u5929\u7A97\u3002",light:"\u56DE\u5934\u671B\u5411\u4E1C\u95E8\uFF0C\u4E24\u6392\u6559\u5B66\u697C\u6B63\u597D\u5728\u4E24\u4FA7\u3002",jiuzhou:"\u5317\u9762\u662F\u56FE\u4E66\u9986\uFF0C\u5F80\u5357\u770B\u662F\u4E1C\u4E94\u884C\u653F\u697C\u3002",library:"\u9760\u8FD1\u5357\u95E8\u53EF\u4EE5\u8FDB\u9986\uFF0C\u62AC\u5934\u770B\u770B\u4E2D\u5EAD\u3002",east8:"\u7ED5\u5230\u5F27\u5F62\u4E3B\u697C\u80CC\u9762\uFF0C\u627E\u627E\u6A59\u8272\u6F14\u64AD\u5385\u3002",lotus:"\u8377\u5858\u628A\u4E1C\u516B\u697C\u548C\u897F\u533A\u9694\u5F00\u3002",westfield:"\u6CBF\u5C71\u5761\u5F80\u5357\u8D70\uFF0C\u53EF\u4EE5\u53BB\u6E05\u534E\u697C\u3002",friend:"\u5F80\u4E1C\u5357\u8D70\uFF0C\u5C71\u5761\u6E10\u6E10\u53D8\u6210\u4E86\u5C0F\u9662\u3002",south:"\u62C9\u8FDC\u955C\u5934\uFF0C\u770B\u770B\u5C71\u6797\u4E0E\u8BD5\u9A8C\u7530\u7684\u5206\u754C\u3002"};function Cm(s){return pb[s.id]||s.text.split("\u3002")[0]+"\u3002"}var fn=3,Be=734,ed=661,ia=Be*ed,er=-1180,_s=-720,Dm=s=>er+s%Be*fn,Nm=s=>_s+Math.floor(s/Be)*fn,Um=(s,t)=>Math.round((s-er)/fn)+Be*Math.round((t-_s)/fn),$u=s=>({x:Dm(s),z:Nm(s)}),mb=[-1,1,Be,-Be,Be-1,Be+1,-Be-1,-Be+1],gb=[92,93,94,99];function Qu(s,t){let e=1/0,n=-1/0;for(let r of s)e=Math.min(e,-r[1]),n=Math.max(n,-r[1]);let i=Math.min(ed-1,Math.floor((n-_s)/fn));for(let r=Math.max(0,Math.ceil((e-_s)/fn));r<=i;r++){let a=-r*fn-_s,l=[];for(let o=0,c=s.length-1;o<s.length;c=o++){let h=s[c],d=s[o];h[1]>a!=d[1]>a&&l.push(h[0]+(d[0]-h[0])*(a-h[1])/(d[1]-h[1]))}l.sort((o,c)=>o-c);for(let o=1;o<l.length;o+=2)t(Math.max(0,Math.ceil((l[o-1]-er)/fn))+Be*r,Math.min(Be,Math.floor((l[o]-er)/fn)+1)+Be*r)}}function Im(s,t,e,n,i,r){let a=Math.max(0,Math.floor((Math.min(s,s+e)-er-i)/fn)),l=Math.min(Be-1,Math.ceil((Math.max(s,s+e)-er+i)/fn)),o=Math.max(0,Math.floor((Math.min(t,t+n)-_s-i)/fn)),c=Math.min(ed-1,Math.ceil((Math.max(t,t+n)-_s+i)/fn)),h=1/Math.max(1e-6,e*e+n*n);for(let d=o;d<=c;d++)for(let u=a;u<=l;u++){let f=er+fn*u-s,p=_s+fn*d-t,x=tt((f*e+p*n)*h),g=(f-e*x)**2+(p-n*x)**2;g<=i*i&&r(d*Be+u,g)}}function Pm(s,t=2.24){let e=new Uint8Array(ia);Qu(s.geo.boundary,(l,o)=>e.fill(19,l,o));for(let[l]of s.geo.walk)Qu(l,(o,c)=>{for(;o<c;o++)e[o]&&(e[o]=12)});for(let[,l,o,c,h]of s.streets)Im(l,o,c,h,7,(d,u)=>{e[d]&&(e[d]=Math.min(e[d],u<=10?8:11))});let n=new Set;for(let l of s.walls.values())for(let o of l)n.add(o);let i=l=>{e[l]=0};function r(l,o){if(!s.w.owners.get(o)?.state&&(Qu(l,(c,h)=>e.fill(0,c,h)),t>0))for(let c=0,h=l.length-1;c<l.length;h=c++){let[d,u]=l[h],[f,p]=l[c];Im(d,-u,f-d,u-p,t,i)}}for(let{poly:l,id:o}of n)r(l,o);let a=new Map(s.geo.names.map((l,o)=>[l,o]));for(let[l,o]of s.geo.objects){let c=l==="\u535A\u96C5\u8F69\u6C34\u6C60"?15:a.get(l);[0,1,2,6,8,10,11,12,14,15,17].includes(c)&&r(o,c)}return s.geo.water.forEach((l,o)=>r(l,gb[o])),e}function Lm(s,t){let e=Um(s.x,s.z);if(t[e])return e;let n=1/0,i=-1;for(let r=1;r<=26;r++){for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){if(Math.max(Math.abs(l),Math.abs(a))!==r)continue;let o=e+a*Be+l;if(!t[o])continue;let c=(Dm(o)-s.x)**2+(Nm(o)-s.z)**2;c<n&&(i=o,n=c)}if(i>=0&&n<(fn*(r+.5))**2)return i}return i}var td=class{constructor(){this.cost=new Int32Array(ia),this.f=new Int32Array(ia),this.from=new Int32Array(ia),this.index=new Int32Array(ia),this.heap=new Int32Array(ia+1)}path(t,e,n){if(e<0||n<0)return null;if(e===n)return[$u(e)];let{cost:i,f:r,from:a,index:l,heap:o}=this;l.fill(0),i.fill(1073741823);let c=n%Be,h=Math.floor(n/Be),d=1;for(o[1]=e,l[e]=1,i[e]=0,r[e]=0;d;){let u=o[1];if(u===n){let p=[$u(n)];for(let x=n;x!==e;)x=a[x],p.push($u(x));return p.reverse()}l[u]=-1;let f=o[d--];if(d){let p=1;for(let x=2;x<=d&&(x<d&&r[o[x+1]]<r[o[x]]&&x++,!(r[f]<=r[o[x]]));x=p*2)o[p]=o[x],l[o[p]]=p,p=x;o[p]=f,l[f]=p}for(let p=0;p<8;p++){let x=u+mb[p];if(!t[x]||l[x]<0||p>=4&&(!t[u+(p%2?1:-1)]||!t[u+(p<6?Be:-Be)]))continue;let g=i[u]+(t[u]+t[x])*(p<4?5:7);if(g>=i[x])continue;i[x]=g,a[x]=u;let m=Math.abs(x%Be-c),y=Math.abs(Math.floor(x/Be)-h);r[x]=g+80*Math.max(m,y)+32*Math.min(m,y);let M=l[x]||++d;for(;M>1&&r[x]<r[o[M>>1]];M>>=1)o[M]=o[M>>1],l[o[M]]=M;o[M]=x,l[x]=M}}return null}};function Bm(s,t,e){let n=Math.ceil(Yt(t,e)/1.15);for(let i=1;i<n;i++)if(!s[Um(t.x+(e.x-t.x)*i/n,t.z+(e.z-t.z)*i/n)])return!1;return!0}function xb(s,t){let e=[s[0]],n=0;for(;n<s.length-1;){let i=n+1;for(let r=i+1;r<s.length;r++){let a=s[n],l=s[r],o=l.x-a.x,c=l.z-a.z,h=3.8*Math.hypot(o,c),d=!0;for(let u=n+1;u<r;u++){let f=s[u];if(Math.abs(o*(f.z-a.z)-c*(f.x-a.x))>h){d=!1;break}}if(!d||!Bm(t,a,l))break;i=r}e.push(s[i]),n=i}return e}function yb(s,t,e){let n=e.x-t.x,i=e.z-t.z,r=tt(((s.x-t.x)*n+(s.z-t.z)*i)/Math.max(.001,n*n+i*i));return{x:t.x+n*r,z:t.z+i*r}}var Fc=class{constructor(t){this.space=t,this.clear()}clear(){this.goal=null,this.points=null,this.turn=null,this.left=0,this.next=0,this.until=0}plan(t,e){if(this.clear(),this.goal=e,!e)return;this.search??=new td;let n=i=>{let r=this.search.path(i,Lm(t,i),Lm(e,i));if(!r)return;let a=xb(r,i);return Yt(a[0],t)<3.5?a[0]={x:t.x,z:t.z}:a.unshift({x:t.x,z:t.z}),a.length>1&&Yt(a.at(-1),e)<3&&a.pop(),a.push({x:e.x,z:e.z}),a};this.points=n(this.mask=Pm(this.space))||n(this.mask=Pm(this.space,.78)),this.next=1,this.update(t,0)}update(t,e){if(!this.goal)return;let n=this.points;if(!n){this.left=Yt(t,this.goal),this.turn=this.goal;return}let i=1/0;for(let r=this.next;r<Math.min(n.length,this.next+6);r++){let a=Yt(t,yb(t,n[r-1],n[r]));a<i&&a<18&&(i=a,this.next=r)}if(i>11&&e>this.until){this.plan(t,this.goal),this.until=e+1.45;return}for(;this.next<n.length-1&&(Yt(t,n[this.next])<2.2||Yt(t,n[this.next])<10&&Yt(t,n[this.next+1])<Yt(n[this.next],n[this.next+1])+1&&Bm(this.mask,t,n[this.next+1]));)this.next++;this.turn=n[this.next],this.left=Yt(t,this.turn);for(let r=this.next+1;r<n.length;r++)this.left+=Yt(n[r-1],n[r])}};function Fm(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},l=s[0].morphTargetsRelative,o=new kt,c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}o.setIndex(d)}for(let h in r){let d=km(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=km(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function km(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new Ft(a,e,n),o=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=o/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);l.setComponent(u+d,p,x)}}else a.set(h.array,o);o+=h.count*e}return i!==void 0&&(l.gpuType=i),l}function nd(s,t){if(t===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===jr||t===io){let e=s.getIndex();if(e===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===jr)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var co=new D;function qn(s,t,e,n,i,r){let a=2*Math.PI*i/4,l=Math.max(r-2*i,0),o=Math.PI/4;co.copy(t),co[n]=0,co.normalize();let c=.5*a/(a+l),h=1-co.angleTo(s)/o;return Math.sign(co[e])===1?h*c:l/(a+l)+c+c*(1-h)}var Oc=class s extends Xn{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new D,g=.5/a;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(o.fromArray(d,m),c.copy(o),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(o.x)+c.x*r,d[m+1]=h.y*Math.sign(o.y)+c.y*r,d[m+2]=h.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[y+0]=qn(x,c,"z","y",r,n),f[y+1]=1-qn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-qn(x,c,"z","y",r,n),f[y+1]=1-qn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-qn(x,c,"x","z",r,t),f[y+1]=qn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-qn(x,c,"x","z",r,t),f[y+1]=1-qn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-qn(x,c,"x","y",r,t),f[y+1]=1-qn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=qn(x,c,"x","y",r,t),f[y+1]=1-qn(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var nr=2*Math.PI,Om=new xn,id=new D,vb=new D,zm=new pt,_b=new ii({name:"game-color",roughness:.78,metalness:.035,vertexColors:!0,side:xe}),ho=class{constructor(){this.list=[]}add(t,e,n,i,r,a=0,l=0,o=0){t.index&&(t=t.toNonIndexed()),t.hasAttribute("uv")&&t.deleteAttribute("uv"),t.rotateX(a),t.rotateY(l),t.rotateZ(o),t.translate(n,i,r),zm.set(e);let c=t.attributes.position.count,h=new Float32Array(3*c);for(let d=0;d<c;d++)zm.toArray(h,d*3);t.setAttribute("color",new Ft(h,3)),this.list.push(t)}box(t,e,n,i,r,a,l,o=0,c=0,h=0){this.add(new Xn(r,a,l),t,e,n,i,o,c,h)}round(t,e,n,i,r,a,l,o,c=0,h=0,d=0){this.add(new Oc(r,a,l,1,o),t,e,n,i,c,h,d)}ball(t,e,n,i,r,a,l,o=0,c=0,h=0,d=9){this.add(new Ws(1,d,Math.max(5,d-3)).scale(r,a,l),t,e,n,i,o,c,h)}cyl(t,e,n,i,r,a,l,o=12,c=0,h=0,d=0){this.add(new Hi(r,a,l,o),t,e,n,i,c,h,d)}beam(t,e,n,i,r,a,l,o,c=o,h=7){id.set(r-e,a-n,l-i);let d=id.length();Om.setFromUnitVectors(vb.set(0,1,0),id.normalize()),this.add(new Hi(c,o,d,h).applyQuaternion(Om),t,(e+r)/2,(n+a)/2,(i+l)/2)}hoop(t,e,n,i,r,a,l=0,o=0,c=0,h=24){this.add(new za(r,a,5,h),t,e,n,i,l,o,c)}make(t=_b){let e=Fm(this.list);for(let n of this.list)n.dispose();return this.list=[],new te(e,t)}};function bb(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t;let i=n.getContext("2d");e(i,s,t);let r=new Ba(n);return r.colorSpace=Ie,r.anisotropy=4,r}var Vm;function Mb(s,t,e,n,i=.001,r=.48){Vm??=bb(128,128,l=>{let o=l.createRadialGradient(64,64,2,64,64,62);o.addColorStop(0,"#242018"),o.addColorStop(.52,"rgba(33,29,21,.66)"),o.addColorStop(1,"rgba(34,29,21,0)"),l.fillStyle=o,l.fillRect(0,0,128,128)});let a=new te(new hn(e,n),new Qe({name:"shade",map:Vm,transparent:!0,opacity:r,depthWrite:!1}));return a.position.set(s,i,t),a.rotation.x=-Math.PI/2,a.renderOrder=1,a}function Vn(s,t,e,n){let i=new ho;e(i);let r=new Pe;r.add(i.make()),n&&r.add(Mb(0,0,n[0],n[1],.002,n[2]??.49)),s.template(t,r)}var ir=(s,t,e)=>An((s-t)/(e-t)),Sb=300;function Hm(s,t,e=!1){let n=0,i=0,r=e?"day":s.sky;if(r==="dusk"&&(n=1),r==="night"&&(i=1),r==="cycle"){let a=t/Sb%1,l=ir(a,.19,.34)*(1-ir(a,.83,.985));i=ir(a,.34,.5)*(1-ir(a,.69,.83)),n=l-i}return{dusk:n,night:i,rain:+(!e&&s.weather==="rain"),mist:+(!e&&s.weather==="mist")}}var wb=[[17,1,187,263,.514],[11,2,101,184,.32],[0,10,14,177,.25],[5,4,10,87,.48],[1,6,10,69,.53],[2,5,10,108,.24],[3,4,94,178,.6],[6,3,9,78,.36],[8,5,10,103,.27],[15,1,15,178,.69],[18,1,293,432,.4],[19,1,13,102,.66]],Ki=.94,uo=Math.PI*Ki;function Tb(s){return wb.map(([t,e,n,i,r],a)=>{let[l,,o]=s.roads[t],[c,h]=o[e-1],d=o[e][0]-c,u=h-o[e][1],f=Math.hypot(d,u),p=d/f,x=u/f,g=i-n;return{name:l,x:c+p*n,z:-h+x*n,ux:p,uz:x,L:g,loop:2*(g+uo),origin:r*g,speed:1.8+.16*(a%5)}})}function sd(s,t){let{L:e,loop:n,x:i,z:r,ux:a,uz:l}=s,o=t%n;o<0&&(o+=n);let c=0,h=-Ki,d=o;return o>=2*e+uo?(c=Math.PI+(o-2*e-uo)/Ki,d=Ki*Math.sin(c),h=-Ki*Math.cos(c)):o>=e+uo?(c=Math.PI,d=2*e+uo-o,h=Ki):o>=e&&(c=(o-e)/Ki,d=e+Ki*Math.sin(c),h=-Ki*Math.cos(c)),{x:i+a*d-l*h,z:r+l*d+a*h,yaw:-Math.atan2(l,a)-c}}function Ab(s){Vn(s,"courier",t=>{t.round(1648178,0,.25,0,1.29,.27,.706,.085),t.round(16186102,-.01,.571,0,1.227,.614,.694,.08),t.round(499102,-.01,.758,0,1.245,.139,.705,.04),t.round(16186102,-.01,.884,0,1.253,.079,.703,.028),t.round(1585475,.608,.592,0,.051,.192,.57,.022),t.cyl(1585475,.32,.949,0,.109,.109,.065),t.cyl(16756264,.32,1.012,0,.072,.072,.062);for(let l of[-1,1]){t.round(8912882,.641,.612,l*.142,.018,.085,.062,.008),t.box(15682103,-.629,.515,l*.216,.022,.083,.072),t.box(1585475,.101,.529,.35*l,.013,.293,.013),t.box(499102,-.253,.554,.352*l,.281,.045,.015),t.box(499102,-.21,.494,.352*l,.196,.033,.015);for(let o of[-1,1])t.cyl(1648178,.41*o,.167,.339*l,.166,.166,.132,15,Math.PI*.5),t.cyl(16186102,.41*o,.167,.407*l,.088,.088,.013,12,Math.PI*.5),t.cyl(1585475,.41*o,.167,.416*l,.043,.043,.017,10,Math.PI*.5)}},[1.87,1.17,.64])}var Gm=(s,t)=>Math.floor(s/20)+2048*Math.floor(t/20),Eb=new St;function Wm(s,t,e){let n=Gm(t.x,t.z),i=Gm(e.x,e.z);if(n!==i&&s.grid){let c=s.grid.get(n),h=c?.indexOf(t)??-1;h>=0&&c.splice(h,1),s.grid.has(i)||s.grid.set(i,[]),s.grid.get(i).push(t)}let r=Math.cos(e.yaw)*.41,a=-Math.sin(e.yaw)*.41,l=s.space.height(e.x+r,e.z+a),o=s.space.height(e.x-r,e.z-a);t.x=e.x,t.z=e.z,t.y=(l+o)*.5+.006,t.base.makeRotationY(e.yaw).multiply(Eb.makeRotationZ(tt(Math.atan2(l-o,.82),-.18,.18))),t.base.setPosition(t.x,t.y,t.z)}var rd=class{constructor(t){Ab(t),this.routes=Tb(t.geo);for(let e of this.routes){let n=sd(e,e.origin);e.it=t.put("delivery-"+e.name,"courier",-1,"delivery",n.x,0,n.z,n.yaw,1,{height:1.05,diam:1.39,range:147,need:1.71,name:e.name+" \xB7 \u914D\u9001\u8F66"})}this.reset(t)}reset(t){for(let e of this.routes)e.s=e.origin,Wm(t,e.it,sd(e,e.s))}update(t,e){if(e>0)for(let n of this.routes){if(n.it.state)continue;let i=n.s%(n.loop*.5),r=n.speed*(.5+.5*ir(Math.min(i,n.L-i),0,3.8));n.s=(n.s+Math.min(.12,e)*r)%n.loop,Wm(t,n.it,sd(n,n.s))}}};function Hc(s,t,e=8){return t.frustumCulled=!1,t.visible=!1,t.renderOrder=e,s.add(t),t}var Vc=s=>{let t=Math.sin(s*7843.71+71.5)*30172.79;return t-Math.floor(t)};function Rb(s){let e=new Float32Array(14400),n=new Float32Array(2400*2);for(let l=0;l<2400;l++){let o=Vc(l*3),c=Vc(l*3+1),h=Vc(l*3+2);e.set([o,c,h,o,c,h],6*l),n[2*l+1]=1}let i=new kt;i.setAttribute("position",new Ft(e,3)),i.setAttribute("tip",new Ft(n,1));let r={clock:{value:0},mistBox:{value:new Xt},alpha:{value:1}},a=new re({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`
    attribute float tip;uniform vec4 mistBox;uniform float clock;varying float opacity;
    void main(){
      float w=mistBox.w;
      float h=.71*w;
      float time=clock*(1.04+.18*position.y);
      vec2 wind=vec2(2.18,.76);
      vec2 rel=mod(position.xy*w+wind*time-mistBox.xz+.5*w,w)-.5*w;
      float t=fract(position.z-time*17./h);
      float drop=tip*(.22+.32*position.z)*clamp(w/25.,.66,4.8);
      vec3 p=mistBox.xyz+vec3(rel.x,t*h-.075*h,rel.y)+vec3(-.128,1.,-.044)*drop;
      vec4 mv=viewMatrix*vec4(p,1.);
      opacity=(1.-smoothstep(.24,.5,length(rel)/w))*smoothstep(.35,1.6,-mv.z);
      opacity*=smoothstep(.055,.105,t)*(1.-smoothstep(.87,.996,t))*(1.-.79*tip);
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying float opacity;uniform float alpha;
    void main(){gl_FragColor=vec4(.79,.90,.98,opacity*alpha);}`});return Hc(s,new Gs(i,a),22)}function Cb(s){let t=s.splits.filter(c=>c.type==="lamp"),e=new kt,n=new Ft(new Float32Array(t.length*3),3).setUsage(qe);e.setAttribute("position",n);let i=new re({transparent:!0,depthWrite:!1,blending:Nn,uniforms:{factor:{value:new Nt}},vertexShader:`
    uniform vec2 factor;varying float glow;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      // The bulb is inside its own casing, so offset the corona towards the lens.
      mv.z+=.39;
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(factor.x/max(.1,-mv.z),3.9,102.);
      glow=factor.y*(1.-smoothstep(125.,394.,-mv.z));
    }`,fragmentShader:`
    varying float glow;
    void main(){
      vec2 xy=gl_PointCoord-.5;
      float r=dot(xy,xy);
      float fac=.52*exp(-r*24.)+1.26*exp(-r*512.);
      gl_FragColor=vec4(1.,.74,.38,clamp(glow*fac,0.,1.));
    }`}),r=Hc(s.scene,new Pn(e,i)),a=new hn(1,1).rotateX(-Math.PI/2),l=Hc(s.scene,new cn(a,new re({transparent:!0,depthWrite:!1,blending:Nn,uniforms:{power:{value:1}},vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`
    varying vec2 p;uniform float power;
    void main(){
      float r=dot(p,p);
      float glow=exp(-r*18.)*(1.-smoothstep(.12,.25,r));
      gl_FragColor=vec4(1.,.71,.35,glow*power);
    }`}),t.length),4);l.instanceMatrix.setUsage(qe);let o=new St;return{bulbs:r,pools:l,show(c,h){let d=0,u=0;if(h>.04)for(let f of t){if(f.state||s.chaseHide?.has(f))continue;let p=(f.x-c.x)**2+(f.z-c.z)**2;p>Math.min(360,Math.max(47,2.04*c.range+22))**2||(n.setXYZ(d++,f.x,f.y+f.height-.21,f.z),!(s.lean||p>94**2||p<(c.r+3.72)**2)&&(o.makeScale(7.4,1,7.4).setPosition(f.x,f.y+.056,f.z),l.setMatrixAt(u++,o)))}r.visible=d>0,l.visible=u>0,d&&(n.needsUpdate=!0,e.setDrawRange(0,d),i.uniforms.factor.value.set(1.18*s.canvas.height/Math.tan(s.cam.fov*Math.PI/360),h)),u&&(l.count=u,l.instanceMatrix.needsUpdate=!0,l.material.uniforms.power.value=h*.25)}}}function Ib(s){let t=[[776,333,51],[523,105,52],[401,-124,45],[204,314,37],[-194,285,45],[-531,128,95],[-765,-116,101],[-506,552,108],[419,539,76],[64,745,62]],e=new kt,n=t.length*6*12,i=new Ft(new Float32Array(n*3),3).setUsage(qe);e.setAttribute("position",i);let r=Hc(s,new te(e,new Qe({color:3359825,side:xe})),2);return{batch:r,spots:t,show(a,l,o){if(r.visible=o,!o)return;let c=0;for(let h=0;h<t.length;h++){let[d,u,f]=t[h];if(!((d-a.x)**2+(u-a.z)**2>325**2))for(let p=0;p<6;p++){let x=l*(.125+.012*(h%3))+h*4.1-p*.046,g=62+(p%2-.5)*p*2.35,m=Math.cos(x),y=Math.sin(x),M=d+m*g,_=f+2.1*Math.sin(x*1.55+p*.64)+1.17*p,b=u+y*g,w=.72+.11*Vc(p+h*7),A=.51*Math.sin(l*13.2+p*1.82)*ir(Math.sin(x*4+p),-.4,.34);for(let v of[-1,1]){let T=w*v;i.setXYZ(c++,M-y*.226,_,b+m*.226),i.setXYZ(c++,M+y*.341,_,b-m*.341),i.setXYZ(c++,M+m*T*.52,_+.114+A*.43,b+y*T*.52),i.setXYZ(c++,M-y*.151,_+.014,b+m*.151),i.setXYZ(c++,M+m*T*.52,_+.114+A*.43,b+y*T*.52),i.setXYZ(c++,M+m*T+y*.31,_+.034+A,b+y*T-m*.31)}}}r.visible=c>0,e.setDrawRange(0,c),i.needsUpdate=!0}}}var Wc=(...s)=>s.map(t=>new pt(t)),Pb=Wc(14281460,16759440,3622762,10467789,14084074),Lb=Wc(16773075,16756594,10603263,11652322,16773598),Db=Wc(15857663,16766646,9681407,13229033,14938874),Nb=Wc(16310217,15510690,6448530,9214109,14142142),zc=(s,t,e,n,i,r)=>{s.copy(t[0]).lerp(t[1],e/Math.max(1e-5,1-n)).lerp(t[2],n),(i||r)&&s.lerp(t[i?3:4],(i?.57:.51)*(1-.88*n))},Ub=new D(.78,1,.41).normalize(),Bb=new D(-.96,.272,.17).normalize(),kb=new D(-.83,.518,-.247).normalize(),Gc=class{constructor(t){this.delivery=new rd(t),this.rain=Rb(t.scene),this.lights=Cb(t),this.birds=Ib(t.scene),this.lastDir=new D,this.heading=t.sky.uniforms.sunTurn.value,this.state=Hm({},0)}reset(t){this.delivery.reset(t),this.delay=0,this.previous=null}draw(t,e,n){let i=t.opts,r=e.floor>=0,a=e.splash||e.atlas||e.ending,l=i.scenery!==!1&&!a&&!r&&!i.calm;this.rate=e.slow&&!a&&!e.tour&&!e.fly?.35:1,this.previous==null||this.previous>e.t?this.delay=0:this.delay+=(e.t-this.previous)*(1-this.rate),this.previous=e.t,this.clock=e.t-this.delay;let o=this.state=Hm(i,e.t,a),{dusk:c,night:h,rain:d,mist:u}=o,f=c*.86+h,p=t.sky.uniforms,x=i.calm||a||i.scenery===!1?0:this.clock;if(p.waveClock.value=i.calm&&!a?0:this.clock,p.climateSW.value.set(c,h,d,u),p.sunTurn.value=this.heading+Math.sin(x*.004)*.17,p.afternoon.value=c,p.skyTint.value.set(15267583),zc(t.haze,Pb,c,h,d,u),t.normalFog.color.copy(t.haze),!r&&(u||d)){let _=u?.0094:.00415;t.normalFog.density=Math.max(t.normalFog.density,Math.min(_,.47/Math.max(1,e.range)))}let g=r?0:c,m=r?0:h,y=r?0:d,M=r?0:u;if(zc(t.sun.color,Lb,g,m,y,M),zc(t.hemi.color,Db,g,m,y,M),zc(t.hemi.groundColor,Nb,g,m,y,M),t.hemi.intensity=r?2.52:2.08-.18*c-.83*h+.19*d+.11*u,t.sun.intensity=r?1.7:(3.08-.99*c-2.32*h)*(1-.77*d-.55*u),t.skyDir.copy(Ub).lerp(Bb,g/Math.max(1e-5,1-m)).lerp(kb,m).normalize(),p.sunDirSW.value.copy(t.skyDir),this.lastDir.distanceToSquared(t.skyDir)>6e-4&&(t.scheduled=!0,this.lastDir.copy(t.skyDir)),t.climate.value.set(g,m,y,M),t.wind.value.set(x,!t.lean&&l&&e.range<135?1+d*.61:0),this.rain.visible=!!(d&&!r&&e.range<181&&!i.calm),this.rain.visible){let _=this.rain,b=_.material.uniforms,w=tt(2.61*e.range+13.7,18,236);b.mistBox.value.set(se(e.x,t.cam.position.x,.32),e.h,se(e.z,t.cam.position.z,.32),w),b.clock.value=this.clock,b.alpha.value=(.55-.13*h)*(1-ir(e.range,119,181)),_.geometry.setDrawRange(0,t.lean?1480:4800)}if(this.birds.show(e,this.clock,!!(l&&!t.lean&&!d&&h<.45&&e.range<178)),this.lights.show(e,r||e.range>286?0:f),l&&e.traffic===!0&&!e.tour&&!e.fly&&(this.delivery.update(t,n*this.rate),i.shadow&&!t.lean&&e.range<75&&e.t-t.lastShadow>.16)){let _=tt(e.range*1.2+5,9,78);for(let{it:b}of this.delivery.routes)if(!b.state&&(b.x-e.x)**2+(b.z-e.z)**2<_**2){t.scheduled=!0;break}}}};var qc=new D,Ss=new St,sa=new St,Xc=(s,t)=>Math.sin(s*t)*Math.sin(s*Math.PI),Le=(s,t,e)=>An((s-t)/(e-t)),Ti=(s,t)=>tt((s-t)/(1-t))**2,Xm=(s,t,e)=>{let n=Math.hypot(t,e);return n>1e-5?s.set(e/n,0,-t/n):s.set(0,0,1)},Fb=s=>["grass","fern","blossom","bush"].includes(s),ld=s=>s==="shelf"||s==="cart"||s==="book",Ob=s=>s==="chair"||s==="bench"||s==="panel"||s==="desk"||s==="seat";function qm(s,t,e,n=!1){let i=tt(s.age/Math.max(.01,s.duration)),r=s.type==="delivery"?"car":s.type,a=s.flip||1,l=s.height,o=s.diam,c=e.x-s.x,h=e.z-s.z,d=s.vx??c,u=s.vz??h,f=Math.hypot(c,h),p=Math.sin(i*Math.PI),x=An(i),g=0,m=0,y=0,M=0,_=.1*o,b=1,w=1-.955*Le(i,.54,1);if(n)M=-l*i*i,_=0,w=1-.99*x;else if(r==="tiny"||r==="ball"){let R=Math.max(.025,(r==="tiny"?.39:.5)*l);y=R;let P=Math.min(10.4,f/R);g=x*P+a*1.9*i*i,M=R*((r==="ball"?1.21:.49)*Math.abs(Math.sin(6.65*i))*p-3.9*Ti(i,.51)),m=.38*a*p,_=R*.55}else if(Fb(r))x=Le(i,.11,1),g=.91*Le(i,0,.43)+.57*i*i,b=1+.18*p,m=i*i*a*2.14,M=l*(.132*p-1.01*Ti(i,.27)),_=.23*o;else if(r==="tree"||r==="lamp"||r==="sign"){let R=r==="tree";x=Le(i,R?.205:.132,1),g=(R?1.14:1.58)*Le(i,.065,.75)+Xc(i,17.5)*(R?.084:.022),m=(R?.26:.135)*i*a,M=l*((R?.055:.028)*p-1.17*Ti(i,.41)),_=.092*o,w=1-.96*Le(i,.63,1)}else r==="car"||r==="bike"?(x=Le(i,.04,1),y=l*(r==="car"?.35:.27),g=Le(i,.15,.84)*(r==="car"?1.17:1.87)+Xc(i,13)*(r==="car"?.051:.11),m=a*(r==="car"?.37:1.1)*x,M=l*(.18*p-1.8*Ti(i,.39)),_=.107*o):ld(r)||Ob(r)?(x=Le(i,ld(r)?.15:.055,1),g=(r==="shelf"?1.37:1.57)*Le(i,.18,.86)+Xc(i,16)*.063,m=a*(r==="shelf"?.34:r==="book"?2.86:.88)*x,M=l*((r==="shelf"?.055:.23)*p-1.29*Ti(i,.26)),_=.11*o):r==="road"||r==="plot"||r==="court"?(g=-.29*Le(i,.06,.78),m=a*.35*x,M=Math.max(l,o*.16)*(.04*p-1.18*Ti(i,.28)),w=1-.97*Le(i,.13,1),_=.018*o):(y=l*.36,g=1.36*Le(i,.08,.9),m=1.49*i*i*a,M=l*(.198*p-1.64*Ti(i,.32)));!n&&e.swirl&&(_+=Math.min(Math.max(.05,e.r)*.67,f*.6));let A=_*p*a,v=se(s.x,e.x,x)+u*A,T=se(s.z,e.z,x)-d*A;return Xm(qc,d,u),t.makeTranslation(-s.x,-s.y-y,-s.z),t.premultiply(Ss.makeScale(w,w*b,w)),t.premultiply(Ss.makeRotationAxis(qc,g)).premultiply(Ss.makeRotationY(m)),t.premultiply(Ss.makeTranslation(v,se(s.y,e.h,x)+M+y*w,T)).multiply(s.base),t}function Ym(s,t,e,n,i=!1){let{x:r,z:a,y:l}=s,o=tt(s.age/Math.max(.01,s.duration)),c=s.type==="water",h=s.type==="building",d=Math.max(s.diam,1),u=Math.max(2.3,s.height,d*.17),f=s.vx??0,p=s.vz??0,x=s.flip||1;Xm(qc,f,p);for(let g of s.ids){let m=e.get(g),y=n[g],M=y?.length?(y[0]+y[3])*.5:r,_=y?.length?(y[2]+y[5])*.5:a,b=((M-r)*f+(_-a)*p)/d,w=s.ids.length>1&&!c&&!i?.22*tt(.5-b)+g%3*.014:0,A=tt((o-w)/(1-w)),v=Ti(A,.2),T=0,R=0,P=0,L=1-.99*Le(A,.24,1),k=An(A),I=r,F=a;if(!i&&c)v=.08*Ti(A,.72),k=Le(A,.47,1),P=x*.22*Le(A,.45,1),L=1-.99*Le(A,.41,1);else if(!i){let X=h?.73:.34;I=se(r,M,X),F=se(a,_,X);let et=Xc(A,35)*Math.exp(-3.4*A),q=Le(A,.07,.83);R=(h?.66:-.44)*q+et*.046,k=Le(A,.11,1),T=u*(.038*Math.sin(A*Math.PI)+.047*et),P=(h?.42:.81)*x*Le(A,.23,1),L=1-.98*Le(A,.36,1),v=1.19*Ti(A,.155)}let H=se(l,t.h,k)+T-u*v;sa.makeTranslation(-I,-l,-F),sa.premultiply(Ss.makeRotationAxis(qc,R)),sa.premultiply(Ss.makeRotationY(P)),sa.premultiply(Ss.makeScale(L,c?1:L,L)),sa.premultiply(Ss.makeTranslation(se(I,t.x,k),H,se(F,t.z,k))),m.matrixAutoUpdate=!1,m.matrix.copy(sa),m.matrixWorldNeedsUpdate=!0,m.visible=A<.995}}var ad=(s,t)=>{let e=Math.sin(s*91.723+89.72*t)*3247.538;return e-Math.floor(e)},zb=[2454928,13190706,16176213,39298,16446415,15370853,11885870],Vb=[15123360,10328455,15985367,12287072,9400417],Hb=[9812023,7185199,4355363,13092955],Gb=[13169919,15399167,8965597,8371397],fo=new de,od=new pt,cd=class{constructor(t){let e=new Xn(1,1,1),n=new fs({emissive:1840905});this.items=new cn(e,n,256),this.items.count=0,this.items.frustumCulled=!1,this.items.instanceMatrix.setUsage(qe),this.items.visible=!1,t.add(this.items)}draw(t,e){let n=this.items,i=0,r=t.lean?56:256;if(!t.opts.calm&&!e.ending&&!e.atlas&&!e.tour&&!e.splash&&e.r>.001)for(let a of t.active){if(i>=r)break;if(a.floor!==e.floor)continue;let l=a.age/a.duration;if(l<.02||l>.935)continue;let o=a.type,c=o==="water",h=o==="tree",d=o==="building",u=ld(o);if(!c&&!h&&!d&&!u||a.diam<e.r*.052)continue;let f=u?zb:h?Hb:c?Gb:Vb,p=c?47:d?41:h?9:o==="book"?3:11,x=t.lean?Math.ceil(p*.46):p,g=(a.order||0)*31;for(let m=0;m<x&&i<r;m++){let y=g+m+7,M=ad(y,3),_=ad(y,4),b=ad(y,5),w=tt((l-.015-M*.2)/(.45+_*.26));if(w<=0||w>=1)continue;let A=An(w),v=Math.sin(Math.PI*w),T=nr*b+(a.flip||1)*A*(c?3.6:1.52),R=(1-A)*a.diam*(c?.37:h?.53:u?.21:.39);R+=v*(Math.min(a.diam,e.r)*.54+.022);let P=se(a.y,e.h,A);c?P+=Math.max(.18,e.r*.23)*(_+.29)*v:P+=a.height*((1-A)*(h?.74:.14)+v*(u?.96:d?.74:1.18)*(.48+_*.65));let L=se(a.x,e.x,A)+Math.cos(T)*R,k=se(a.z,e.z,A)+Math.sin(T)*R,F=(u?.245:h?.047*a.height:c?.017*e.r:Math.min(.092*a.height,.0175*a.diam))*(.6+b*.83)*Math.pow(v,.42);fo.position.set(L,P,k),fo.rotation.set(T*1.38+A*3,b*3.14+A*5,A*9+M),fo.scale.set(F,F*(u?.143:c?.61:h?.21:.35+.38*M),F*(u?.694:c?.66:h?.64:.73+.54*_)),fo.updateMatrix(),n.setMatrixAt(i,fo.matrix),od.set(f[m%f.length]),c&&od.multiplyScalar(1.7),n.setColorAt(i++,od)}}n.visible=i>0,n.count=i,i&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0)}},bs=16762180,Ms=16773829,sr=1189182;var Zm=new ii({metalness:.21,roughness:.34,emissive:1576968,vertexColors:!0,side:xe});Zm.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=max(outgoingLight,diffuseColor.rgb*.69);
#include <opaque_fragment>`)};function Wb(s){let t=new ho;if(s==="duck"){t.ball(16762407,0,-.084,0,.276,.17,.17,0,0,-.14,17),t.ball(16765509,.151,.074,0,.133,.137,.119,0,0,0,16),t.ball(16282920,.278,.041,0,.09,.039,.077),t.ball(bs,-.21,-.028,0,.128,.067,.091,0,0,-.64);for(let e of[-1,1])t.ball(sr,.188,.115,.108*e,.021,.023,.017),t.ball(16772483,-.041,-.054,.125*e,.149,.077,.057,0,0,-.147)}else if(s==="ball"){t.ball(16756003,0,0,0,.25,.25,.25,0,0,0,24);for(let e of[0,Math.PI*.5])t.hoop(sr,0,0,0,.25,.009,e);for(let e of[-1,1])t.hoop(sr,e*.151,0,0,.199,.009,0,Math.PI*.5)}else if(s==="photo"){t.round(sr,0,-.017,0,.543,.284,.159,.043),t.round(bs,0,.122,0,.566,.094,.171,.026),t.round(16040024,0,-.148,0,.543,.05,.161,.021),t.cyl(14042658,-.188,.183,0,.036,.036,.037,10),t.round(sr,.168,.122,.09,.095,.064,.021,.006),t.box(7594991,.168,.129,.105,.072,.039,.01);for(let[e,n,i]of[[.137,.106,bs],[.112,.135,sr],[.092,.157,Ms],[.075,.181,1200758]])t.cyl(i,-.017,-.017,n,e,e,.039,22,Math.PI/2);t.ball(Ms,-.04,.012,.205,.024,.018,.009),t.round(3427934,-.213,-.023,.089,.065,.183,.031,.012),t.box(Ms,.19,.022,.085,.067,.019,.008)}else if(s==="leaf"){for(let e of[-1,1]){t.ball(e>0?16767069:3585912,.106*e,.109,0,.098,.197,.051,0,0,-.78*e,15),t.beam(e>0?10184996:Ms,0,-.01,.046,.196*e,.205,.046,.009);for(let n=0;n<3;n++){let i=.053+.038*n;t.beam(e>0?12023845:13238158,i*e,i,.051,(i-.015)*e,i+.071,.048,.006),t.beam(e>0?12023845:13238158,i*e,i,.051,(i+.066)*e,i-.009,.046,.006)}}t.beam(2854744,0,-.166,0,0,.072,0,.022),t.ball(15179838,0,-.172,0,.12,.104,.113),t.hoop(bs,0,-.162,0,.124,.012,Math.PI/2)}else if(s==="book"){t.round(bs,0,0,0,.589,.382,.043,.021),t.round(Ms,0,0,.019,.559,.352,.023,.011),t.box(11809068,0,.119,.033,.555,.077,.008),t.box(2325124,-.161,-.025,.035,.159,.159,.009),t.ball(Ms,-.16,.002,.043,.039,.039,.009),t.ball(Ms,-.16,-.069,.043,.063,.033,.009),t.box(bs,-.092,.121,.041,.282,.023,.008),t.box(12879922,.096,.028,.041,.223,.021,.009),t.box(14660965,.066,-.022,.041,.167,.017,.009);for(let e=0;e<12;e++)t.box(sr,-.006+.02*e,-.102,.041,e%3===0?.013:.007,.048,.007);t.hoop(bs,.193,.122,.042,.025,.006)}else{for(let e=0;e<5;e++){let n=e*nr/5,i=Math.sin(n),r=Math.cos(n);t.beam(bs,i*.057,r*.057,0,i*.329,r*.329,0,.131,.005,5)}t.ball(Ms,0,0,0,.105,.105,.125,0,0,0,13),t.hoop(16764488,0,0,0,.313,.009,1.19,.17,-.32)}return t.make(Zm)}function Xb(s,t){let e=new Pe,n=Wb(t),i=new te(new hn(1.6,1.6),new re({transparent:!0,depthWrite:!1,side:xe,forceSinglePass:!0,uniforms:{phase:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float phase;
    void main(){
     float r=length(p),a=atan(p.y,p.x);
     float ring=1.-smoothstep(.002,.009+fwidth(r),abs(r-.407));
     float orbit=1.-smoothstep(.001,.009+fwidth(r),abs(r-.445));
     float pulse=exp(-13.*abs(r-.39));
     float glint=pow(.5+.5*cos(a*6.+phase*2.),18.);
     float rim=1.-smoothstep(.007,.021+fwidth(r),abs(r-.407));
     float strength=.18*pulse+.68*rim+.53*ring+orbit*glint;
     vec3 line=mix(vec3(.92,.42,.036),vec3(1.,.925,.64),glint);
     vec3 ink=mix(line,vec3(.23,.089,.025),.76*rim*(1.-ring));
     gl_FragColor=vec4(ink,min(1.,strength));
     #include <colorspace_fragment>
    }`}));i.rotation.x=-Math.PI/2,i.position.y=.045;let r=new te(new hn(1,1),new re({blending:Nn,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);mv.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*mv;}",fragmentShader:`varying vec2 p;
     void main(){
       float halo=exp(-24.*dot(p,p));
       float ray=exp(-2.9*length(p)*4.)*pow(max(0.,1.-min(abs(p.x),abs(p.y))*22.),4.);
       gl_FragColor=vec4(1.,.72,.14,halo*.42+ray*.38);
     }`}));return i.renderOrder=6,r.renderOrder=8,e.add(n,i,r),e.visible=!1,s.add(e),{g:e,m:n,marker:i,corona:r,kind:t}}var Yc=class{constructor(t){this.fragments=new cd(t.scene),this.relics=new Map}draw(t,e){this.fragments.draw(t,e);for(let n of this.relics.values())n.g.visible=!1;if(!(!Array.isArray(e.relics)||e.ending||e.splash||e.atlas))for(let n of e.relics){if(!n||n.found||(n.floor??-1)!==e.floor)continue;let i=n.h??n.y;if(!Number.isFinite(i+n.x+n.z))continue;let r=Math.hypot(n.x-e.x,n.z-e.z);if(r>Math.max(80,Math.min(380,e.range*1.6)))continue;let a=n.kind||n.id,l=this.relics.get(a);l||(l=Xb(t.scene,n.kind),this.relics.set(a,l));let{g:o,m:c,marker:h,corona:d}=l;o.position.set(n.x,i,n.z),o.visible=!0;let u=tt(e.range/64,1,5.9);o.scale.setScalar((n.scale||1)*u);let f=t.opts.calm?.37:t.weather.clock,p=Math.hypot(t.cam.position.x-n.x,t.cam.position.z-n.z,t.cam.position.y-i),x=n.anchor?e.floor>=0?1+.21*Le(p,3,8):1+.76*Le(p,5.5,21):1;c.scale.setScalar(x),c.position.y=x*(.568+.051*Math.sin(f*2.2));let g=Math.atan2(t.cam.position.x-n.x,t.cam.position.z-n.z),m=tt(e.pose.tilt*.47,-.13,.64),y=a==="ball"?f*.85+.56:g+Math.sin(f*1.14)*.48;c.rotation.set(-m-.06,y,.078+.046*Math.cos(f*1.53),"YXZ"),h.material.uniforms.phase.value=f,d.position.y=c.position.y,d.scale.setScalar(tt(r*.064,Math.max(1.32,1.19*x),4.4))}}};function jm(s){let t=[],e=[];function n(o,c,h,d,u){let f=new pt(u);for(let p of[-1,1]){let x=[[0,-d],[p*o,h-.63*o],[p*o,h],[0,.63*o-d]];for(let g of[0,1,2,2,3,0])t.push(x[g][0],c,x[g][1]),e.push(f.r,f.g,f.b)}}n(1,0,.86,.78,1647661),n(.865,.046,.69,.61,16765745);let i=new kt;i.setAttribute("position",new jt(t,3)),i.setAttribute("color",new jt(e,3));let r=new Qe({vertexColors:!0,side:xe,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new cn(i,r,21);a.frustumCulled=!1,a.visible=!1,a.renderOrder=2,s.scene.add(a);let l=new de;return l.rotation.order="YXZ",o=>{let c=o.guide;if(a.visible=!!c?.points&&!o.fly&&!o.ending,!a.visible)return;let h=o.x,d=o.z,u=0,f=o.eye?2.9:tt(o.range*.142,.32,31),p=Math.max(o.r*1.37+.064,o.eye?1.92:f*.83),x=f*.288;for(let g=c.next;g<c.points.length&&u<21;g++){let m=c.points[g],y=Math.hypot(m.x-h,m.z-d);if(y<.001)continue;let M=(m.x-h)/y,_=(m.z-d)/y;for(;p<=y&&u<21;){let b=h+M*p,w=d+_*p,A=s.space.height(b,w),v=s.space.height(b+M*x,w+_*x)-A;l.position.set(b,A+.036+x*.14,w),l.scale.setScalar(x*(1-u*.019)),l.rotation.set(tt(Math.atan2(v,x),-.5,.5),Math.atan2(-M,-_),0,"YXZ"),l.updateMatrix(),a.setMatrixAt(u++,l.matrix),p+=f}p-=y,h=m.x,d=m.z}a.count=u,a.instanceMatrix.needsUpdate=!0}}function Km(s){let t=new Map,e=new Map,n=s.clone();return Jm(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=t.get(i),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return e.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Jm(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Jm(s.children[n],t.children[n],e)}var mo=class extends si{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new gd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new Ad(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new Rd(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new Zc(e,Kt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Zc(e,Kt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cd(e)})}load(t,e,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(t);a=Yi.resolveURL(c,this.path)}else a=Yi.extractUrlBase(t);this.manager.itemStart(t);let l=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},o=new Xs(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,a={},l={},o=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(o.decode(new Uint8Array(t,0,4))===ng){try{a[Kt.KHR_BINARY_GLTF]=new Id(t)}catch(d){i&&i(d);return}r=JSON.parse(a[Kt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Kt.KHR_MATERIALS_UNLIT:a[d]=new pd;break;case Kt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Pd(r,this.dracoLoader);break;case Kt.KHR_TEXTURE_TRANSFORM:a[d]=new Ld;break;case Kt.KHR_MESH_QUANTIZATION:a[d]=new Dd;break;default:u.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function qb(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}function Oe(s,t,e){let n=s.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var Kt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fd=class{constructor(t){this.parser=t,this.name=Kt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new pt(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],$e);let d=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Ys(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Za(h),c.distance=d;break;case"spot":c=new Ya(h),c.distance=d,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Ai(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=e.createUniqueName(o.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(e.cache,l,o)})}},pd=class{constructor(){this.name=Kt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qe}extendParams(t,e,n){let i=[];t.color=new pt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],$e),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ie))}return Promise.all(i)}},md=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},gd=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Nt(r,r)}return Promise.all(i)}},xd=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},yd=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},vd=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new pt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],$e)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ie)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},_d=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},bd=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new pt().setRGB(r[0],r[1],r[2],$e),Promise.all(i)}},Md=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IOR}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Sd=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new pt().setRGB(r[0],r[1],r[2],$e),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ie)),Promise.all(i)}},wd=class{constructor(t){this.parser=t,this.name=Kt.EXT_MATERIALS_BUMP}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},Td=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?Ln:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Ad=class{constructor(t){this.parser=t,this.name=Kt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Ed=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(t,a.source,o)}},Rd=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(t,a.source,o)}},Zc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},Cd=class{constructor(t){this.name=Kt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let p of d){let x=new St,g=new D,m=new xn,y=new D(1,1,1),M=new cn(p.geometry,p.material,u);for(let b=0;b<u;b++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,b),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,b),o.SCALE&&y.fromBufferAttribute(o.SCALE,b),M.setMatrixAt(b,x.compose(g,m,y));let _=null;for(let b in o)if(b==="_COLOR_0"){let w=o[b];M.instanceColor=new Wn(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(_===null){let A=M.geometry;_=new kt,_.name=A.name;for(let v in A.attributes)_.setAttribute(v,A.attributes[v]);for(let v in A.morphAttributes)_.morphAttributes[v]=A.morphAttributes[v];A.index!==null&&_.setIndex(A.index),_.morphTargetsRelative=A.morphTargetsRelative;for(let v of A.groups)_.addGroup(v.start,v.count,v.materialIndex);A.boundingBox!==null&&(_.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(_.boundingSphere=A.boundingSphere.clone()),_.drawRange.start=A.drawRange.start,_.drawRange.count=A.drawRange.count,_.userData=Object.assign({},A.userData),M.geometry=_}let w=o[b];_.setAttribute(b,new Wn(w.array,w.itemSize,w.normalized))}de.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ng="glTF",po=12,$m={JSON:1313821514,BIN:5130562},Id=class{constructor(t){this.name=Kt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,po),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ng)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-po,r=new DataView(t,po),a=0;for(;a<i;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===$m.JSON){let c=new Uint8Array(t,po+a,l);this.content=n.decode(c)}else if(o===$m.BIN){let c=po+a;this.body=t.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pd=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Kt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,l={},o={},c={};for(let h in a){let d=Ud[h]||h.toLowerCase();l[d]=a[h]}for(let h in t.attributes){let d=Ud[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[t.attributes[h]],f=ra[u.componentType];c[d]=f.name,o[d]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=o[p];g!==void 0&&(x.normalized=g)}d(f)},l,c,$e,u)})})}},Ld=class{constructor(){this.name=Kt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Dd=class{constructor(){this.name=Kt.KHR_MESH_QUANTIZATION}},jc=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=i-e,d=(n-e)/h,u=d*d,f=u*d,p=t*c,x=p-c,g=-2*f+3*u,m=f-u,y=1-g,M=m-u+d;for(let _=0;_!==l;_++){let b=a[x+_+l],w=a[x+_+o]*h,A=a[p+_+l],v=a[p+_]*h;r[_]=y*b+M*w+g*A+m*v}return r}},Yb=new xn,Nd=class extends jc{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return Yb.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qm={9728:Fe,9729:ge,9984:Ol,9985:qr,9986:Js,9987:Un},tg={33071:Cn,33648:Lr,10497:fi},hd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zb={CUBICSPLINE:void 0,LINEAR:Os,STEP:Fs},ud={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ii({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_i})),s.DefaultMaterial}function rr(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ai(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Kb(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let d=t[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],l=[],o=[];for(let c=0,h=t.length;c<h;c++){let d=t[c];if(n){let u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):s.attributes.position;a.push(u)}if(i){let u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):s.attributes.normal;l.push(u)}if(r){let u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):s.attributes.color;o.push(u)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function Jb(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $b(s){let t,e=s.extensions&&s.extensions[Kt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+dd(e.attributes):t=s.indices+":"+dd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+dd(s.targets[n]);return t}function dd(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Bd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tM=new St,kd=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new qb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Wa(this.options.manager):this.textureLoader=new ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return rr(r,l,i),Ai(l,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();t(l)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let a=e[i].joints;for(let l=0,o=a.length;l<o;l++)t[a[l]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,h]of a.children.entries())r(h,l.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Kt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Yi.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let a=hd[i.type],l=ra[i.componentType],o=i.normalized===!0,c=new l(i.count*a);return Promise.resolve(new Ft(c,a,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=hd[i.type],c=ra[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*o,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==d){let m=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=e.cache.get(y);M||(x=new c(l,m*f,i.count*f/h),M=new Fr(x,f/h),e.cache.add(y,M)),g=new Or(M,o,u%f/h,p)}else l===null?x=new c(i.count*o):x=new c(l,u,i.count*o),g=new Ft(x,o,p);if(i.sparse!==void 0){let m=hd.SCALAR,y=ra[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new y(a[1],M,i.sparse.count*m),w=new c(a[2],_,i.sparse.count*o);l!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,v=b.length;A<v;A++){let T=b[A];if(g.setX(T,w[A*o]),o>=2&&g.setY(T,w[A*o+1]),o>=3&&g.setZ(T,w[A*o+2]),o>=4&&g.setW(T,w[A*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(t,r,l)}loadTextureImage(t,e,n){let i=this,r=this.json,a=r.textures[t],l=r.images[e],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Qm[u.magFilter]||ge,h.minFilter=Qm[u.minFilter]||Un,h.wrapS=tg[u.wrapS]||fi,h.wrapT=tg[u.wrapT]||fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fe&&h.minFilter!==ge,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let a=i.images[t],l=self.URL||self.webkitURL,o=a.uri||"",c=!1;if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:a.mimeType});return o=l.createObjectURL(u),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(o).then(function(d){return new Promise(function(u,f){let p=u;e.isImageBitmapLoader===!0&&(p=function(x){let g=new Xe(x);g.needsUpdate=!0,u(g)}),e.load(Yi.resolveURL(d,r.path),p,void 0,f)})}).then(function(d){return c===!0&&l.revokeObjectURL(o),Ai(d,a),d.userData.mimeType=a.mimeType||Qb(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Kt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Kt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[Kt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Hr,vn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(t.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Vr,vn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(i||r||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}t.material=n}getMaterialType(){return ii}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],a,l={},o=r.extensions||{},c=[];if(o[Kt.KHR_MATERIALS_UNLIT]){let d=i[Kt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(l,r,e))}else{let d=r.pbrMetallicRoughness||{};if(l.color=new pt(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],$e),l.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(e.assignTexture(l,"map",d.baseColorTexture,Ie)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),c.push(e.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,l)})))}r.doubleSided===!0&&(l.side=xe);let h=r.alphaMode||ud.OPAQUE;if(h===ud.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===ud.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qe&&(c.push(e.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Nt(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;l.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Qe&&(c.push(e.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qe){let d=r.emissiveFactor;l.emissive=new pt().setRGB(d[0],d[1],d[2],$e)}return r.emissiveTexture!==void 0&&a!==Qe&&c.push(e.assignTexture(l,"emissiveMap",r.emissiveTexture,Ie)),Promise.all(c).then(function(){let d=new a(l);return r.name&&(d.name=r.name),Ai(d,r),e.associations.set(d,{materials:t}),r.extensions&&rr(i,d,r),d})}createUniqueName(t){let e=Me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[Kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,e).then(function(o){return eg(o,l,e)})}let a=[];for(let l=0,o=t.length;l<o;l++){let c=t[l],h=$b(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[Kt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=eg(new kt,c,e),c.mode===Yn.TRIANGLE_STRIP?u=u.then(f=>nd(f,io)):c.mode===Yn.TRIANGLE_FAN&&(u=u.then(f=>nd(f,jr))),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let h=a[o].material===void 0?jb(this.cache):this.getDependency("material",a[o].material);l.push(h)}return l.push(e.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,y=c[f];if(g.mode===Yn.TRIANGLES||g.mode===Yn.TRIANGLE_STRIP||g.mode===Yn.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&_?new La(x,y):new te(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Yn.LINES)m=new Gs(x,y);else if(g.mode===Yn.LINE_STRIP)m=new Hs(x,y);else if(g.mode===Yn.LINE_LOOP)m=new Na(x,y);else if(g.mode===Yn.POINTS)m=new Pn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Jb(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Ai(m,r),g.extensions&&rr(i,m,g),e.assignFinalMaterial(m),d.push(m)}for(let f=0,p=d.length;f<p;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return r.extensions&&rr(i,d[0],r),d[0];let u=new Pe;r.extensions&&rr(i,u,r),e.associations.set(u,{meshes:t});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ge(Kr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ms(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ai(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,l=[],o=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){l.push(d);let u=new St;r!==null&&u.fromArray(r.array,c*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Da(l,o)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],l=[],o=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],x=d[3],g=d[4],m=[];for(let M=0,_=u.length;M<_;M++){let b=u[M],w=f[M],A=p[M],v=x[M],T=g[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let R=n._createAnimationTracks(b,w,A,v,T);if(R)for(let P=0;P<R.length;P++)m.push(R[P])}let y=new Ha(r,void 0,m);return Ai(y,i),y})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=i.weights.length;o<c;o++)l.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],l=i.children||[];for(let c=0,h=l.length;c<h;c++)a.push(n.getDependency("node",l[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,tM)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",l=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return o&&l.push(o),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){l.push(c)}),this.nodeCache[t]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new zr:c.length>1?h=new Pe:c.length===1?h=c[0]:h=new de,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Ai(h,r),r.extensions&&rr(n,h,r),r.matrix!==void 0){let d=new St;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new Pe;n.name&&(r.name=i.createUniqueName(n.name)),Ai(r,n),n.extensions&&rr(e,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(i.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let h=0,d=o.length;h<d;h++){let u=o[h];u.parent!==null?r.add(Km(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof vn||u instanceof Xe)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let a=[],l=t.name?t.name:t.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}ws[r.path]===ws.weights?(c(t),t.isGroup&&t.children.forEach(c)):o.push(l);let h;switch(ws[r.path]){case ws.weights:h=Wi;break;case ws.rotation:h=Xi;break;case ws.translation:case ws.scale:h=ps;break;default:n.itemSize===1?h=Wi:h=ps;break}let d=i.interpolation!==void 0?Zb[i.interpolation]:Os,u=this._getArrayFromAccessor(n);for(let f=0,p=o.length;f<p;f++){let x=new h(o[f]+"."+ws[r.path],e.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Bd(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Xi?Nd:jc;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function eM(s,t,e){let n=t.attributes,i=new yn;if(n.POSITION!==void 0){let l=e.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(i.set(new D(o[0],o[1],o[2]),new D(c[0],c[1],c[2])),l.normalized){let h=Bd(ra[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let l=new D,o=new D;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=e.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let x=Bd(ra[u.componentType]);o.multiplyScalar(x)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let a=new Je;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function eg(s,t,e){let n=t.attributes,i=[];function r(a,l){return e.getDependency("accessor",a).then(function(o){s.setAttribute(l,o)})}for(let a in n){let l=Ud[a]||a.toLowerCase();l in s.attributes||i.push(r(n[a],l))}if(t.indices!==void 0&&!s.index){let a=e.getDependency("accessor",t.indices).then(function(l){s.setIndex(l)});i.push(a)}return Wt.workingColorSpace!==$e&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),Ai(s,t),eM(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Kb(s,t.targets,e):s})}var Kc=class extends Ga{constructor(t){super(t),this.type=_n}parse(t){let a=function(v,T){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(T||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(T||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(T||""))}},d=function(v,T,R){T=T||1024;let L=v.pos,k=-1,I=0,F="",H=String.fromCharCode.apply(null,new Uint16Array(v.subarray(L,L+128)));for(;0>(k=H.indexOf(`
`))&&I<T&&L<v.byteLength;)F+=H,I+=H.length,L+=128,H=String.fromCharCode.apply(null,new Uint16Array(v.subarray(L,L+128)));return-1<k?(R!==!1&&(v.pos+=I+k+1),F+H.slice(0,k)):!1},u=function(v){let T=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},F,H;for((v.pos>=v.byteLength||!(F=d(v)))&&a(1,"no header found"),(H=F.match(T))||a(3,"bad initial token"),I.valid|=1,I.programtype=H[1],I.string+=F+`
`;F=d(v),F!==!1;){if(I.string+=F+`
`,F.charAt(0)==="#"){I.comments+=F+`
`;continue}if((H=F.match(R))&&(I.gamma=parseFloat(H[1])),(H=F.match(P))&&(I.exposure=parseFloat(H[1])),(H=F.match(L))&&(I.valid|=2,I.format=H[1]),(H=F.match(k))&&(I.valid|=4,I.height=parseInt(H[1],10),I.width=parseInt(H[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||a(3,"missing format specifier"),I.valid&4||a(3,"missing image size specifier"),I},f=function(v,T,R){let P=T;if(P<8||P>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);P!==(v[2]<<8|v[3])&&a(3,"wrong scanline width");let L=new Uint8Array(4*T*R);L.length||a(4,"unable to allocate buffer space");let k=0,I=0,F=4*P,H=new Uint8Array(4),X=new Uint8Array(F),et=R;for(;et>0&&I<v.byteLength;){I+4>v.byteLength&&a(1),H[0]=v[I++],H[1]=v[I++],H[2]=v[I++],H[3]=v[I++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=P)&&a(3,"bad rgbe scanline format");let q=0,K;for(;q<F&&I<v.byteLength;){K=v[I++];let Mt=K>128;if(Mt&&(K-=128),(K===0||q+K>F)&&a(3,"bad scanline data"),Mt){let yt=v[I++];for(let fe=0;fe<K;fe++)X[q++]=yt}else X.set(v.subarray(I,I+K),q),q+=K,I+=K}let nt=P;for(let Mt=0;Mt<nt;Mt++){let yt=0;L[k]=X[Mt+yt],yt+=P,L[k+1]=X[Mt+yt],yt+=P,L[k+2]=X[Mt+yt],yt+=P,L[k+3]=X[Mt+yt],k+=4}et--}return L},p=function(v,T,R,P){let L=v[T+3],k=Math.pow(2,L-128)/255;R[P+0]=v[T+0]*k,R[P+1]=v[T+1]*k,R[P+2]=v[T+2]*k,R[P+3]=1},x=function(v,T,R,P){let L=v[T+3],k=Math.pow(2,L-128)/255;R[P+0]=us.toHalfFloat(Math.min(v[T+0]*k,65504)),R[P+1]=us.toHalfFloat(Math.min(v[T+1]*k,65504)),R[P+2]=us.toHalfFloat(Math.min(v[T+2]*k,65504)),R[P+3]=us.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;let m=u(g),y=m.width,M=m.height,_=f(g.subarray(g.pos),y,M),b,w,A;switch(this.type){case un:A=_.length/4;let v=new Float32Array(A*4);for(let R=0;R<A;R++)p(_,R*4,v,R*4);b=v,w=un;break;case _n:A=_.length/4;let T=new Uint16Array(A*4);for(let R=0;R<A;R++)x(_,R*4,T,R*4);b=T,w=_n;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:M,data:b,header:m.string,gamma:m.gamma,exposure:m.exposure,type:w,colorSpace:$e,minFilter:ge,magFilter:ge,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var ig=`
uniform sampler2D envDay;
uniform float sunTurn;
uniform vec3 horizonTint;
uniform vec3 skyTint;
uniform float afternoon;
uniform vec3 sunDirSW;
uniform vec4 climateSW;
const float tauSW=6.28318530718;
vec3 airColor(vec3 d){
   vec2 uv = vec2(atan(d.z,d.x)/tauSW+.5+sunTurn,asin(clamp(d.y,-1.,1.))/3.14159265+.5);
   vec2 gx=dFdx(uv),gy=dFdy(uv);
   gx.x-=round(gx.x);gy.x-=round(gy.x);
   vec3 p=min(vec3(20.),textureGrad(envDay,uv,gx,gy).rgb);
   float y=max(0.,d.y);
   float lum=dot(p,vec3(.23,.65,.12));
   p=mix(vec3(lum),p,1.16);
   p=1.-exp(-p*vec3(1.83,2.37,2.95));
   p=max(vec3(0.),p);
   p.g+=.085*(1.-p.g)*clamp(p.b-p.r,0.,1.);
   p=mix(p,p*skyTint,smoothstep(.02,.44,y));
   p=mix(p,p*vec3(1.2,1.,.78)+vec3(.045,.012,.0),afternoon*(1.-smoothstep(.1,.72,y)));
   p=mix(horizonTint,p,smoothstep(-.088,.15,y)*(.74+.26*smoothstep(.1,.35,y)));
   // Use the same sky function for the background, window glass and water.
   float dusk=climateSW.x,night=climateSW.y;
   float storm=climateSW.z,mist=climateSW.w;
   if(dusk+night>.0001){
     float h=smoothstep(.008,.64,y);
     float lumSky=dot(p,vec3(.26,.56,.18));
     float dist=length(d-sunDirSW);
     float halo=exp(-3.32*dist);
     float disk=1.-smoothstep(.018,.024,dist);
     vec3 amber=mix(vec3(1.,.41,.182),vec3(.15,.164,.346),h);
     amber=mix(amber,vec3(1.,.73,.55),smoothstep(0.,.92,lumSky)*(.42-.26*h));
     vec3 evening=amber*(.61+.64*lumSky)+vec3(.82,.369,.078)*(1.51*halo+.81*disk);
     vec3 moonlight=mix(vec3(.040,.062,.137),vec3(.004,.011,.041),h);
     moonlight+=vec3(.069,.087,.141)*lumSky*lumSky;
     moonlight+=vec3(.62,.76,1.)*(.125*halo+.156*exp(-dist*18.)+.84*disk);
     p=mix(p,evening,dusk/max(.001,1.-night));
     p=mix(p,moonlight,night);
   }
   if(storm+mist>.001){
     float tone=dot(p,vec3(.25,.56,.19));
     vec3 cloud=vec3(.74,.841,.893)*tone*.69+horizonTint*.18;
     p=mix(p,cloud,.85*storm);
     p=mix(p,horizonTint,(.28*storm+.82*mist)*(1.-.79*smoothstep(.013,.53,y)));
   }
   return p;
}
`;async function sg(s,t,e,n,i){let r=await t("radiance"),a=new Kc().parse(r),l=new xi(a.data,a.width,a.height,bn,a.type);l.flipY=!0,l.minFilter=Un,l.magFilter=ge,l.wrapS=fi,l.generateMipmaps=!0,l.needsUpdate=!0;let o={climateSW:{value:new Xt(0,0,0,0)},sunDirSW:{value:e.clone()},envDay:{value:l},sunTurn:{value:0},horizonTint:{value:n},skyTint:{value:new pt(15989759)},afternoon:{value:0},birdBlend:{value:0},waveClock:{value:0},pondY:{value:-999},pondMap:{value:null},pondMat:{value:new St},doorMat:{value:new St},doorTex:{value:null},doorV:{value:-999}},c=new re({side:tn,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww;}",fragmentShader:ig+`
    varying vec3 ray;
    uniform float birdBlend;
    float starNoise(vec2 c){
      vec3 p=fract(vec3(c.xyx)*vec3(.1031,.11369,.13787));
      p+=dot(p,p.yzx+19.19);
      return fract((p.x+p.y)*p.z);
    }
    float pointsField(vec2 uv,float f){
       vec2 point=uv*f,cell=floor(point);float id=starNoise(cell);
       vec2 d=fract(point)-.2-.6*vec2(starNoise(cell+16.21),starNoise(cell+10.39));
       float den=dot(d,d);
       return step(.907,id)*(.62*exp(-den*65.)+.15*exp(-den*16.))*pow(id,9.);
    }
    float ridge(vec2 u){return .4*sin(u.x*15.4+u.y*11.3)+.31*cos(u.x*9.5-u.y*7.8)+.16*cos(u.x*33.-u.y*56.)+.13*sin(u.x*71.+u.y*103.)+.078*cos(u.x*301.+u.y*217.);}
    void main(){
      vec3 d=normalize(ray);
      vec3 sky=airColor(d);
      if(climateSW.y>.001){
         vec2 st=d.xz/(1.+abs(d.y));
         float stars=pointsField(st,154.)+.55*pointsField(st,267.);
         sky+=vec3(.65,.79,1.)*stars*smoothstep(.055,.45,d.y)*climateSW.y*(1.-.91*climateSW.z-.81*climateSW.w);
      }
      float v=ridge(d.xz)*.015+.037;
      float w=ridge(d.zx*.84)*.011+.023;
      sky=mix(horizonTint*vec3(.615,.686,.72),sky,smoothstep(v-.0025,v+.003,d.y));
      sky=mix(horizonTint*vec3(.45,.548,.546),sky,smoothstep(w-.003,w+.001,d.y));
      sky=mix(horizonTint*vec3(.552,.656,.665),sky,smoothstep(-.002,.019,d.y));
      sky=mix(sky,mix(horizonTint,vec3(.305,.489,.506),.415*(1.-climateSW.y)),1.-smoothstep(-.046,.003,d.y));
      vec3 bg=mix(vec3(.705,.789,.804),vec3(.339,.514,.621),smoothstep(-1.13,.09,d.y));
      if(birdBlend>.0001){
        vec2 p=d.xz/(1.+abs(d.y));
        float st=pointsField(p,279.)*.56+pointsField(p,118.);
        vec3 night=mix(vec3(.0028,.0042,.017),vec3(.037,.022,.104),1.-smoothstep(.11,.49,length(p)));
        float trail=exp(-abs(p.x*.73+p.y-.15)*14.)*.6;
        night+=vec3(.022,.029,.081)*trail+mix(vec3(.57,.86,1.),vec3(1.,.85,.61),step(.46,starNoise(floor(119.*p))))*st;
        sky=mix(sky,night,birdBlend);
      }
      gl_FragColor=vec4(sky,1.);
      #include <colorspace_fragment>
    }`,uniforms:o}),h=new te(new Ws(4200,30,13),c);h.frustumCulled=!1,h.renderOrder=1e4,s.add(h);function d(){o.sunTurn.value=1218/2048-.5-Math.atan2(e.z,e.x)/(2*Math.PI),o.skyTint.value.set(i.time?15461119:15267583),o.afternoon.value=i.time}return d(),{uniforms:o,m:h,update:d}}var nM=`
  vec2 k=swPos.xz;
  vec2 drawVec=swPos.xz-originBH.xz;
  float drawDist=length(drawVec)/max(.02,originBH.w);
  float drawFlow=drainBH*(1.-smoothstep(.82,2.72,drawDist));
  float drawAngle=atan(drawVec.y,drawVec.x);
  if(drawFlow>.001){
     float bend=drawFlow*.73;
     k=mix(k,originBH.xz+mat2(cos(bend),sin(bend),-sin(bend),cos(bend))*drawVec,drawFlow);
  }
  k+=vec2(sin(k.y*1.85+waveClock*.35),sin(k.x*.84+k.y*.46+waveClock*.42))*.164;
  float wave1=sin(k.x*5.3+k.y*2.+sin(k.y*3.3+k.x*.8)+waveClock*1.41);
  float wave2=sin(k.y*10.5+sin(k.x*3.2+k.y*1.61)+waveClock*1.03);
  float wave3=sin(k.y*12.8+k.x*8.6+sin(k.x*6.2-k.y*8.1)+waveClock*2.43);
  // A shallow ray can cover metres of water in a single screen pixel. Filter out
  // the short waves before they turn into a moving checkerboard at grazing angles.
  float footprint=max(length(dFdx(swPos.xz)),length(dFdy(swPos.xz)));
  float fadeWave=(1.-smoothstep(.082,.52,footprint))*(1.-smoothstep(90.,265.,length(vViewPosition)));
  float swell=sin(swPos.x*.42+swPos.z*.53+waveClock*.64)*cos(swPos.y+swPos.z*.33+waveClock*.28);
  swell*=.47*(1.-smoothstep(.69,3.64,footprint))*(1.-fadeWave);
  float ripple=(.53*wave1+.32*wave2+.15*wave3)*fadeWave+swell;
  if(climateSW.z>.5&&fadeWave>.1){
    vec2 cell=k*3.1;
    float id=fract(sin(dot(floor(cell),vec2(57.3,33.2)))*952.6);
    float t=fract(waveClock*2.06+id);
    vec2 centre=.286+.428*fract(vec2(id*421.39,id*13.147));
    float r=length(fract(cell)-centre);
    float ring=1.-smoothstep(.011,.04+fwidth(r),abs(r-.271*t));
    ripple+=ring*(1.-t)*1.92;
    outgoingLight+=vec3(.056,.081,.102)*(1.-t)*ring*fadeWave;
  }
  vec3 lakeNormal=normalize(vec3(.056*ripple,1.,.043*((wave2-.32*wave3)*fadeWave-swell*.73)));
  vec3 R=reflect(normalize(swPos-cameraPosition),lakeNormal);
  float facing=clamp(dot(normalize(cameraPosition-swPos),lakeNormal),0.,1.);
  float fresnel=.081+.538*pow(1.-facing,3.3);
  vec3 reflected=airColor(R);
  vec3 bank=vec3(.049,.113,.087)+.027*sin(k.x*1.91+k.y*.32+wave1)*fadeWave;
  reflected=mix(bank,reflected,smoothstep(.019,.139,R.y+.031*ripple));
  if(abs(swPos.y-pondY)<.033&&normal.y>-.98){
     vec4 coord=pondMat*vec4(swPos,1.);
     vec2 puv=coord.xy/coord.w;
     float v=clamp(length(vViewPosition)*.03,.15,1.);
     puv+=vec2(.0042*ripple,.012*ripple+.005*(wave3-wave2))*v;
     vec3 realReflection=texture2D(pondMap,clamp(puv,vec2(.001),vec2(.999))).rgb;
     float edge=smoothstep(0.,.032,min(min(puv.x,1.-puv.x),min(puv.y,1.-puv.y)));
     reflected=mix(reflected,realReflection*vec3(.84,.975,.882),edge);
     fresnel=.171+.556*pow(1.-facing,2.8);
  }
  vec3 lightSun=normalize(mix(normalize(vec3(.761,1.,.505)),sunDirSW,climateSW.x+climateSW.y));
  float shine=pow(max(dot(R,lightSun),0.),220.);
  float bioWater=step(2.8,swPos.y)*step(swPos.y,5.96);
  float film=sin(k.x*.37+k.y*.48+.92*sin(k.x*.81+k.y*.25))*.037+.046*sin(k.y*.178+k.x*.053);
  outgoingLight*=mix(vec3(1.),vec3(.773,.924,.639)*(1.+film),bioWater);
  reflected=mix(reflected,reflected*vec3(.917,1.006,.852),bioWater);
  if(swPos.y<4.022 && swPos.y>3.74){
    ripple*=.84;
    outgoingLight+=vec3(.007,.014,.000);
    fresnel*=.831;
  }
  outgoingLight=mix(outgoingLight*vec3(.91,1.053,.969)*(.941+.107*ripple),reflected*vec3(.95,1.,.896),fresnel)+mix(vec3(.94,.85,.72),vec3(.26,.36,.54),climateSW.y)*shine*.57*(1.-.9*climateSW.z-.61*climateSW.w);
  if(drawFlow>.001){
    float rapid=sin(12.*drawAngle+drawDist*24.+waveClock*6.1+.18*wave2);
    float foam=pow(max(0.,rapid),9.)*.84+pow(max(0.,sin(5.*drawAngle+drawDist*33.+waveClock*8.)),13.)*.42;
    outgoingLight=mix(outgoingLight,vec3(.075,.41,.58)+foam*vec3(.6,.87,1.),drawFlow);
  }
`,iM=`
  vec3 swDir=normalize(swPos-cameraPosition);
  vec3 R=reflect(swDir,inverseTransformDirection(normal,viewMatrix));
  vec3 low=vec3(.034,.076,.089)+.029*vec3(.86,.9,.92)*sin(R.x*43.+R.z*24.);
  vec3 reflection=mix(low,airColor(R)*vec3(.76,.894,.94),smoothstep(-.007,.108,R.y));
  float fr=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),4.);
  outgoingLight=mix(outgoingLight,reflection,.17+.43*fr);
  if(doorV>0.&&abs(hLib.y-doorV)<.027&&abs(hLib.x)<14.35&&swPos.y<12.82){
      vec4 glassProjection=doorMat*vec4(swPos,1.);
      vec2 duv=glassProjection.xy/glassProjection.w;
      vec2 ripple=.00079*sin(hLib.x*vec2(13.,7.2)+swPos.y*vec2(3.7,23.));
      float fade=smoothstep(0.,.025,min(min(duv.x,1.-duv.x),min(duv.y,1.-duv.y)));
      vec3 glimpse=texture2D(doorTex,duv+ripple).rgb;
      bool outerPane=doorV<10.;
      float weight=(outerPane?.677:.51)+.217*fr;
      vec3 glass=mix(outgoingLight,glimpse*vec3(.921,.988,1.128),weight);
      outgoingLight=mix(outgoingLight,glass,fade);
      diffuseColor.a=mix(diffuseColor.a,outerPane?.629:.504,fade);
  }
`,sM=`
   vec2 hLib=mat2(.99928,.03797,-.03797,.99928)*vec2(swPos.x-529.9,-swPos.z+185.45);
   float locX=abs(hLib.x);
   if(locX<42.&&hLib.y>7.&&hLib.y<70.8&&swPos.y<33.5&&swPos.y>5.7){
     float portal=smoothstep(7.,17.5,hLib.y)*(1.-smoothstep(54.,70.8,hLib.y));
     float ht=smoothstep(6.,8.99,swPos.y);
     float span=1.-smoothstep(18.5,41.,locX);
     vec2 roofDist=(hLib-vec2(0.,35.6))/vec2(23.,20.);
     float direct=exp(-.688*dot(roofDist,roofDist));
     float skyGrazing=smoothstep(24.,33.,swPos.y);
     float entry=exp(-.007*(hLib.y-12.)*(hLib.y-12.)-.006*hLib.x*hLib.x);
     float soft=span*ht*(.185*portal+.347*direct+.365*skyGrazing+.204*entry);
     vec3 bounce=vec3(.764,.88,1.06)*soft+vec3(.043,.026,.015)*portal;
     // Indirect illumination in the low-ceilinged northern reception room.
       float desk=smoothstep(55.7,59.6,hLib.y)*(1.-smoothstep(69.2,71.65,hLib.y))
                 *(1.-smoothstep(10.5,13.71,locX))*smoothstep(7.9,8.55,swPos.y)*(1.-smoothstep(12.53,12.84,swPos.y));
       float nSky=exp(-.027*locX*locX-.017*pow(abs(hLib.y-71.),2.));
       vec2 pt=hLib-vec2(0.,58.291);
       float qy=abs(mod(pt.y+.718,1.436)-.718);
       float spot=max(0.,.34+.66*cos(4.67*pt.x))*exp(-4.8*qy*qy);
       bounce+=desk*vec3(1.01,1.08,1.14)*(.398+.269*nSky+.15*smoothstep(11.4,12.39,swPos.y)+.211*spot*smoothstep(11.72,12.43,swPos.y));
       outgoingLight+=diffuseColor.rgb*bounce;
   }
`,rM=`
   if(abs(swPos.y-8.587)<.022) {
      float D=length(vViewPosition);
      vec2 p=hLib/.942;
      vec2 g=abs(fract(p+.5)-.5)/max(vec2(.0007),fwidth(p));
      float seams=(1.-smoothstep(.07,.915,min(g.x,g.y)))*(1.-smoothstep(5.,33.,D));
      float tiles=fract(sin(dot(floor(p),vec2(44.73,77.01)))*24832.5);
      vec2 p1=swPos.xz*184.;
      vec2 f=fract(vec2(p1.x,p1.y)*vec2(.12843,.12771));
      f+=dot(f,f.yx+37.134);
      float fleck=fract(f.x*f.y)-.5;
      float grain=.22*fleck*(1.-smoothstep(1.,8.,D));
      outgoingLight*=vec3(.954,.97,1.03)*(1.068+grain+.05*(tiles-.5)-.194*seams);
      if(abs(swPos.y-pondY)<.022){
        vec4 coord=pondMat*vec4(swPos,1.);
        vec2 puv=coord.xy/coord.w;
        float edge=smoothstep(0.,.015,min(min(puv.x,1.-puv.x),min(puv.y,1.-puv.y)));
        float rough=.00242+.00083*sin(hLib.x*.71+hLib.y*.28)+.00216*clamp(D*.11,0.,1.);
        vec2 cr=vec2(.891,.46)*rough;
        vec3 ref=texture2D(pondMap,puv).rgb*.36;
        ref+=.16*(texture2D(pondMap,puv+cr).rgb+texture2D(pondMap,puv-cr).rgb+
             texture2D(pondMap,puv+vec2(-cr.y,cr.x)*1.76).rgb+texture2D(pondMap,puv-vec2(-cr.y,cr.x)*1.76).rgb);
        float fr=.036+.191*pow(1.-clamp((cameraPosition.y-swPos.y)/D,0.,1.),2.);
        outgoingLight=mix(outgoingLight,min(ref,vec3(1.16)),edge*fr*(1.-.59*seams));
        float spill=exp(-.042*hLib.x*hLib.x-.008*(hLib.y-20.)*(hLib.y-20.));
        outgoingLight+=vec3(.85,.94,1.)*spill*(.208+.128*fr)*(.95-.34*seams);
        // Analytic broadening of the south-door highlight across honed stone.
        vec2 eye=mat2(.99928,.03797,-.03797,.99928)*vec2(cameraPosition.x-529.9,-cameraPosition.z+185.45);
        vec2 dr=hLib-eye;
        if(hLib.y>55.45&&hLib.y<70.9&&abs(hLib.x)<12.1&&cameraPosition.y>8.76){
           // Project the reflected ceiling downlights onto the actual floor plane.
           float rh=3.77/(cameraPosition.y-8.587);
           vec2 pL=hLib+dr*rh;
           float ix=abs(pL.x);
           float dx=min(abs(ix-.126),min(abs(ix-1.464),abs(ix-2.687)));
           dx=min(dx,min(abs(ix-5.761),min(abs(ix-8.205),abs(ix-10.491))));
           float dy=pL.y-58.291;
           dy-=clamp(floor(dy/1.436+.5),0.,8.)*1.436;
           float sheen=exp(-7.62*(dx*dx+dy*dy));
           float disk=exp(-34.7*(dx*dx+dy*dy));
           float nL=exp(-.017*pow(abs(hLib.y-67.415),2.)-.04*hLib.x*hLib.x);
           float north=smoothstep(55.45,59.0,hLib.y)*(1.-smoothstep(11.,12.1,abs(hLib.x)));
           outgoingLight+=north*(vec3(.846,.907,1.)*.143*nL+
                vec3(1.,.949,.812)*(.182*sheen+.497*disk))*(1.-.454*seams);
           if(dr.y>.031&&hLib.y<70.75){
              float ixN=(70.75-hLib.y)/dr.y;
              vec2 qN=vec2(hLib.x+ixN*dr.x,ixN*(cameraPosition.y-8.587));
              float fall=exp(-.118*qN.x*qN.x-.33*pow(abs(qN.y-1.4),2.));
              outgoingLight+=north*vec3(.88,.932,1.)*fall*(.176+.043*cos(qN.x*8.4))*(1.-.48*seams);
           }
        }
        if(dr.y<-.021&&hLib.y>15.5){
           float depth=(15.4-hLib.y)/dr.y;
           float litHeight=depth*(cameraPosition.y-swPos.y);
           float xp=hLib.x+depth*dr.x;
           float fx=exp(-.09*xp*xp);
           float fz=exp(-.082*(litHeight-1.6)*(litHeight-1.6));
           float tails=dot(vec3(1.),exp(-vec3(1.27,.82,1.08)*pow(abs(xp+vec3(-2.039,.41,2.42)),vec3(2.))));
           vec3 shine=vec3(.79,.896,1.)*(.498*fx+.196*tails)*fz;
           outgoingLight+=shine*max(.032,1.-.47*seams);
        }
      }
   }
`,aM=`
  vec3 r=reflect(normalize(swPos-cameraPosition),inverseTransformDirection(normal,viewMatrix));
  float sheen=.368+.163*sin((r.x+r.z)*6.)+.133*sin((r.x-r.z)*15.1);
  outgoingLight+=vec3(.84,.92,1.)*diffuseColor.rgb*(.063+sheen*max(.13,r.y*.406+.286));
`,rg=(s,t)=>{let e=s.name.replace("_AO",""),n=["glass","mint","clear","pool","lake"].includes(e),i=["pool","lake"].includes(e),r=["metal","gold","steel"].includes(e),a=["tree","leaflet","leaf","spray","blades"].includes(e),l=a?"outgoingLight=outgoingLight*1.021+diffuseColor.rgb*.082;":e==="steel"?"vec3 polDir=reflect(-normalize(vViewPosition),normal);float swBand=smoothstep(-.1,.17,polDir.y); outgoingLight+=diffuseColor.rgb*mix(vec3(.26,.29,.25),vec3(.73,.84,.94),swBand)*(.8+.26*sin(21.*polDir.x));":r?"outgoingLight+=diffuseColor.rgb*.219;":"",o=e==="marble",c=!a&&!["bark","shade","ground","road","paving","grass","soil","pool","lake","cloud","rock"].includes(e),h=c||n,d=(c?sM:"")+(n?i?nM:iM:o?rM:e==="satin"?aM:l);s.customProgramCacheKey=()=>"pbr"+(i?"water":n?"glass":a?"leaf":o?"floor":e==="satin"?"satin":e==="steel"?"steel":r?"metal":"rest")+(c?"S":"")+"09",s.onBeforeCompile=u=>{h&&(u.vertexShader=`varying vec3 swPos;
`+u.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 here4=vec4(transformed,1.);
#ifdef USE_INSTANCING
here4=instanceMatrix*here4;
#endif
swPos=(modelMatrix*here4).xyz;`),(n||o)&&(Object.assign(u.uniforms,t.uniforms),u.fragmentShader=`uniform float waveClock;uniform float pondY;uniform mat4 pondMat;uniform sampler2D pondMap;uniform mat4 doorMat;uniform float doorV;uniform sampler2D doorTex;
`+ig+u.fragmentShader),u.fragmentShader=`varying vec3 swPos;
`+u.fragmentShader),u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",d+`float swPeak=max(max(outgoingLight.x,outgoingLight.y),outgoingLight.z);if(swPeak>.74){outgoingLight*=(.74+.26*(1.-exp(-3.846*(swPeak-.74))))/swPeak;}
#include <opaque_fragment>`)}};function ag(s,t){let e=t.name.replace("_AO",""),n=e==="pool"||e==="lake",i=["glass","mint","clear"].includes(e),r=n?`
    float sWave=sin(posBH.z*5.2+posBH.x*2.5)*.044+sin(posBH.x*9.7-posBH.z*3.9)*.025;
    sWave*=1.-smoothstep(.09,.56,length(fwidth(posBH.xz)));
    float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    outgoingLight=mix(outgoingLight,vec3(.31,.55,.63),clamp(.2+edge*edge*.64+sWave,0.,1.));
 `:i?`
    float refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix).y;
    outgoingLight=mix(outgoingLight,mix(vec3(.075,.126,.113),vec3(.265,.46,.655),smoothstep(-.07,.31,refl)),.34);
 `:["steel","metal","gold","satin"].includes(e)?"outgoingLight+=diffuseColor.rgb*.18;":"",a=s.fragmentShader.indexOf("#include <lights_physical_fragment>"),l=s.fragmentShader.indexOf("#include <opaque_fragment>");a<0||l<0||(s.fragmentShader=s.fragmentShader.slice(0,a)+`
   vec3 localNormal=inverseTransformDirection(normal,viewMatrix);
   float fac=max(0.,dot(localNormal,vec3(.586,.750,.307)));
   float skyL=localNormal.y*.5+.5;
   vec3 irradiance=mix(vec3(.61,.525,.45),vec3(.59,.628,.68),skyL);
   bool libraryMode=optionsBH.w>0.;
   irradiance+=vec3(1.,.86,.71)*fac*(libraryMode?.42:.83);
   if(libraryMode)irradiance+=vec3(.107,.125,.168);
   vec3 outgoingLight=diffuseColor.rgb*irradiance+totalEmissiveRadiance;
   #ifdef USE_AOMAP
     outgoingLight*=mix(1.,texture2D(aoMap,vAoMapUv).r,aoMapIntensity);
   #endif
   `+r+`
   float swL=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
   if(swL>.78)outgoingLight*=(.78+.22*(1.-exp(-4.54*(swL-.78))))/swL;
 `+s.fragmentShader.slice(l))}function og(s){let e=Math.PI/2-Math.atan(.042),n=82514,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=()=>i()+i()+i()+i()-2,a=[],l=[],o=[],c=(y,M)=>[y*Math.cos(e)-M*Math.sin(e),-y*Math.sin(e)-M*Math.cos(e)],h=(y,M,_,b,w,A,v,T=9.807)=>{let[R,P]=c(y,M),L=Math.sqrt(2*T*_),k=(L+Math.sqrt(L*L+.25*T))/T,[I,F]=c(b/k,w/k);a.push(895+R,.564,326+P),l.push(I,L,F,k),o.push(i(),A,v,T)};for(let y of[-1,1]){for(let M=0;M<1840;M++){let _=2.4*(M%18)+r()*.23,b=M%18<11?1.772+.37*r():.51+.169*r();h(y*10.25+.044*r(),-1.51+.042*r(),M%18<11?1.394+.267*r():2.21+.311*r(),b*Math.cos(_),b*Math.sin(_),.014+i()*.032,0)}for(let M=0;M<13200;M++){let _=M%5,b=i(),w=M%6===0,A=.273*r()+_*.114,v=(_-2)*.153;h(y*(14.918+.028*r()),-4.068+v+.024*r(),7.608+A+.223*y,-y*(23.962+_*.262+r()*.495),.236+r()*.419,w?.22+b*.189:.0057+b**2*.0236,w?4:1)}for(let M=0;M<700;M++){let _=i()*Math.PI*2,b=i()*.89;h(y*10.13+.24*r(),-3.861+.21*r(),.24+.361*i(),b*Math.cos(_),b*Math.sin(_),.009+i()*.024,3)}for(let M of[7.92,10.25,12.58])for(let _=0;_<476;_++){let b=i()*Math.PI*2,w=i()*.815;h(y*M+r()*.077,1.51+.051*r(),.52+i()*.66,w*Math.cos(b),w*Math.sin(b),.016+i()*.026,2)}}let d=new kt;d.setAttribute("position",new jt(a,3)),d.setAttribute("velocity",new jt(l,4)),d.setAttribute("param",new jt(o,4)),d.boundingSphere=new Je(new D(895,4,326),21);let u={seconds:{value:0},zoom:{value:780},warm:{value:0}},f=new re({uniforms:u,depthTest:!0,depthWrite:!1,transparent:!0,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec4 velocity;
    attribute vec4 param;
    uniform float seconds;
    uniform float zoom;
    varying float alpha;
    varying float glare;
    void main(){
       float life=velocity.w;
       float t=fract(seconds/life+param.x);
       float pulse=.5+.5*sin(seconds*.421-2.1);
       bool high=param.z==1.||param.z==4.;
       float scale=high?smoothstep(.256,.874,pulse):1.;
       float gravity=param.w;
       float dur=t*life;
       if(high){
          float vy=velocity.y*sqrt(scale);
          dur=t*(vy+sqrt(vy*vy+.25*gravity))/gravity;
       }
       vec3 pos=position+velocity.xyz*dur;
       pos.y-=.5*gravity*dur*dur;
       float drift=.294*sin(.85*seconds)+.21;
       pos.x+=drift*t*t;
       float tail=smoothstep(.36,.98,t);
       pos.z+=.162*sin(t*4.+param.x*657.2)*tail;
       if(high){
          pos.xz=mix(position.xz,pos.xz,sqrt(scale));
          pos.y+=velocity.y*dur*(sqrt(scale)-1.);
          pos.x+=.103*tail*sin(4.*t+param.x*71.3);
          pos.y+=.053*sin(12.*t+param.x*81.)*tail;
       }
       vec4 view=modelViewMatrix*vec4(pos,1.);
       gl_Position=projectionMatrix*view;
       float size=zoom*param.y*(.85+t*.94)/max(-view.z,.067);
       gl_PointSize=clamp(size,.92,param.z==4.?45.:6.4);
       alpha=clamp(size*1.34,.44,1.)*(.25+.4*param.x)*smoothstep(.016,.26,scale)*(1.-smoothstep(.968,1.,t));
       if(param.z==1.)alpha*=clamp(size*.74,.26,.846);
       if(param.z==4.)alpha*=.014+.044*tail;
       if(param.z==0.)alpha*=1.-.77*smoothstep(.32,.91,pulse);
       if(param.z==3.)alpha*=smoothstep(.4,.84,pulse);
       glare=.86+.352*fract(param.x*241.31+t*2.41);
       #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying float alpha;
    varying float glare;
    uniform float warm;
    void main(){
       vec2 uv=(gl_PointCoord-.5)*2.;
       float r=dot(uv,uv);
       if(r>.999||alpha<.002)discard;
       #include <logdepthbuf_fragment>
       gl_FragColor=vec4(mix(vec3(.81,.937,.991),vec3(.951,.821,.659),warm)*glare,alpha*(1.-r)*(1.-.094*r));
       #include <colorspace_fragment>
    }`}),p=new Pn(d,f);p.renderOrder=14,s.add(p);let x=d.boundingSphere.center.clone(),g=new St,m=new yi;return function(M,_,b,w,A,v){return p.visible=!1,!b||w>180||x.distanceToSquared(M.position)>2e4||(M.updateMatrixWorld(),g.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),m.setFromProjectionMatrix(g),!m.intersectsSphere(d.boundingSphere))?!1:(p.visible=!0,u.seconds.value=_,u.zoom.value=.5*A/Math.tan(M.fov*Math.PI/360),u.warm.value=v,!0)}}var oM=[16764987,16545579,7492335,2456831],lg={solar:[16764987,16677404,16744469,16762666],tide:[5039103,1272319,1326783,437503],jade:[6157237,694089,627529,9760087],rose:[16742040,14889327,13375593,16749965],eclipse:[13604095,10116095,5646028,13798143]},lM={solar:1,tide:2,jade:3,rose:4,eclipse:5},cM=`
 if(themeBH>.5 && r>.56 && r<1.001){
   float belt=smoothstep(.56,.84,r)*(1.-smoothstep(.95,1.01,r));
   float motif=0.;
   if(themeBH<1.5){
      motif=arc(13.*a+3.6*r-t*1.04,.57)*(.48+.52*cos(7.*a+7.*r-t));
   }else if(themeBH<2.5){
      motif=arc(46.*r+3.1*sin(3.*a+t)+3.*t,.42);
   }else if(themeBH<3.5){
      motif=arc(8.*a-7.*r+t*.86,.12)+.47*arc(8.*a-9.*r+1.43+t*.86,.12);
   }else if(themeBH<4.5){
      motif=arc(28.*(r-.74)-1.94*cos(5.*a-t*.73),.29);
   }else{
      motif=.87*arc(3.*a-2.*r+.63*t,.28)*arc(49.*r-1.79*sin(3.*a),.54);
   }
   c+=ion*belt*motif*.17;
 }
 float fx=0.;
 vec3 ink=lip;
 if(r>1. && r<1.656){
   if(leapBH>.001){
     float ringR=1.027+.556*(1.-leapBH);
     fx=(1.-smoothstep(.009,.022+f,abs(r-ringR)))*sqrt(leapBH);
     fx*=.54+.46*arc(6.*a+ringR*4.,1.65);
     ink=vec3(.30,.84,1.);
   }else if(actionBH.x>.5){
     float stripe=1.-smoothstep(.005,.015+f,abs(r-1.103-.015*sin(3.*a+t*2.)));
     float outer=1.-smoothstep(.002,.011+f,abs(r-1.213));
     fx=stripe*arc(3.*a+t*5.4,1.34)+.81*outer*arc(3.*a+t*5.4-1.65,.68);
     ink=mix(lip,vec3(.58,.92,1.),.66);
   }else if(actionBH.y>.5){
     float hand=arc(a+t*1.8,.014)*(1.-smoothstep(.078,.087+f,abs(r-1.146)));
     float dial=arc(12.*a,.152)*(1.-smoothstep(.049,.059+f,abs(r-1.147)));
     float rim=1.-smoothstep(.003,.01+f,abs(r-1.231));
     fx=max(hand,max(dial,rim*.62));
     ink=mix(vec3(.78,.49,.093),vec3(1.,.95,.68),hand);
   }else if(actionBH.z>.5){
     float wave=fract(t*.62);
     float fall=smoothstep(0.,.09,wave)*(1.-smoothstep(.67,1.,wave));
     float waveR=1.014+.55*wave;
     fx=(1.-smoothstep(.003,.016+f,abs(r-waveR)))*fall*(.57+.43*arc(5.*a+2.*t,1.24));
     ink=mix(vec3(1.,.34,.052),vec3(1.,.96,.68),1.-wave);
   }else if(actionBH.w>.5){
     float tooth=abs(fract(a*1.9098593+t*.21)-.5);
     float jaws=1.-smoothstep(.009,.027+f,abs(r-1.073-tooth*.21));
     float rail=1.-smoothstep(.007,.023+f,abs(r-1.205));
     fx=max(jaws*.88,rail*(.5+.5*arc(12.*a+t*1.32,.78)));
     ink=vec3(1.,.39,.073);
   }else if(whirl>.5){
     fx=arc(a*5.+(r-1.)*10.+t*3.1,.126)*(1.-smoothstep(1.119,1.45,r))*.79;
     ink=mix(lip,ionB,.68);
   }
 }
 c+=ink*fx*1.16;
 alpha=max(alpha,min(.96,fx));
`;function hM(s){let n=[],i=[];for(let l=0;l<24;l++)for(let o=0;o<=22;o++){let c=n.length/3;n.push(o/22,-1,l,o/22,1,l),o<22&&i.push(c,c+2,c+3,c,c+3,c+1)}let r=new kt;r.setAttribute("position",new jt(n,3)),r.setIndex(i);let a=new te(r,new re({side:xe,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Nn,uniforms:s,vertexShader:`
     uniform float phase,boost,surge,whirl,reach,rainbow,drain;
     uniform vec3 lip,ionB;
     varying vec4 tint;
     void main(){
       float id=position.z, u=position.x;
       float seed=fract(.34473+id*.381966), dart=fract(id*.52731);
       float age=fract(phase*(.336+seed*.314)+dart);
       float length01=mix(.32,.81,seed);
       float k=clamp((age*(1.+length01)-length01+u*length01),0.,1.);
       float a=id*2.399963+phase*(.19+.18*seed)+k*(.49+whirl*1.77+drain*1.5+seed*.49);
       float w=sin(3.14159*u);
       float width=(.002+.005*seed+.012*drain+.005*rainbow)*w;
       float rad=mix(reach*(.88+.12*dart),.85,k);
       float y=.021+sin(k*3.14159)*(.054+.076*seed+drain*.085);
       vec3 p=vec3(cos(a)*(rad+position.y*width),y,sin(a)*(rad+position.y*width));
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       float kfade=smoothstep(0.,.17,k)*(1.-smoothstep(.79,1.,k));
       float cap=smoothstep(.001,.12,age)*(1.-smoothstep(.87,1.,age));
       float amount=max(boost,max(.75*whirl,max(drain,rainbow)));
       tint=vec4(mix(mix(lip,ionB,seed),vec3(.5,.89,1.),drain),kfade*w*cap*amount*(.48+.34*seed));
     }`,fragmentShader:`
     varying vec4 tint;
     void main(){
       gl_FragColor=tint;
       #include <colorspace_fragment>
     }`}));return a.frustumCulled=!1,a.renderOrder=6,a.visible=!1,a}var Jc=class{constructor(t){this.group=new Pe,t.add(this.group),this.v={themeBH:{value:1},actionBH:{value:new Xt(0,0,0,0)},leapBH:{value:0},phase:{value:0},boost:{value:0},surge:{value:0},whirl:{value:0},rainbow:{value:0},reach:{value:1.88},drain:{value:0},lip:{value:new pt},spark:{value:new pt},ionA:{value:new pt},ionB:{value:new pt}},this.streams=hM(this.v),this.group.add(this.streams),this.setSkin("solar");let e=new re({uniforms:this.v,depthTest:!0,transparent:!0,depthWrite:!0,side:xe,forceSinglePass:!0,vertexShader:"varying vec2 u;void main(){u=(uv-.5)*3.36; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float phase,boost,surge,drain,whirl,rainbow;uniform vec3 lip,spark,ionA,ionB;uniform vec4 actionBH;uniform float themeBH,leapBH;
float arc(float n,float w){return smoothstep(1.-w,1.,cos(n));}
void main(){
float r=length(u),a=atan(u.y,u.x); float t=phase;float f=max(.0015, .63*fwidth(r));
if(r>1.66)discard;
float flicker=sin(3.*a-3.6*t+5.*r)*.006+sin(9.*a+1.3*t)*.003;
float d=r-.984-flicker;
float ring=1.-smoothstep(.016-f,.024+f,abs(d));
float glow=exp(-9.*abs(d));float line=arc(a*2.+r*13.-t*4.,.35);
float inR=pow(clamp(r,0.,1.),4.);vec3 core=mix(vec3(.002,.003,.014),vec3(.035,.014,.115),inR);
float sw=sin(22.*log(r+.01)+a*3.+t*3.);float filament=pow(max(0.,sw),11.)*.24+pow(max(0.,sin(a*5.+38.*r+t*5.)),17.)*.15;
vec3 ion=mix(ionA,ionB,.5+.5*sin(3.*a-4.*r+t));
core+=ion*inR*(filament+exp(-24.*abs(d+.052))*.56); 
vec3 fire=mix(spark,lip,.5+.5*sin(a-5.*r+t*3.));
vec3 c=core+fire*(glow*(.34+line*.84)+.18*boost*glow);c+=ring*(lip+vec3(.23))*(1.+surge);
float spiral=(1.-smoothstep(.004,.012+f,abs(d-.065-.055*sin(a*3.+t*2.))))*arc(a*3.+t*2.3,.78);
float stream=(1.-smoothstep(.002,.01+f,abs(r-1.18-.025*cos(4.*a-t))))*arc(a*4.-t*2.4,.31);
c+=(lip+vec3(.12))*(spiral+.65*stream);c+=ion*boost*.55*inR*step(r,.98)+surge*glow*vec3(.45,.23,.08);
c+=glow*rainbow*(lip*.41+ionB*.28)+whirl*inR*.24*ion*step(r,1.);
float foam=drain*(1.-smoothstep(1.05,1.44,r))*smoothstep(.93,1.09,r)*(.1+.75*pow(max(0.,sin(a*7.+r*18.+4.9*t)),10.));c+=vec3(.58,.88,1.)*foam;
float alpha=1.-smoothstep(-f,.025+f,d);alpha=max(alpha,clamp(.74*glow+.62*spiral+.58*stream,0.,1.));
alpha=max(alpha, .37*(1.-smoothstep(1.,1.34,r)));alpha+=boost*.15*(1.-smoothstep(1.,1.7,r));
`+cM+`alpha=max(alpha,foam);if(alpha<.007)discard;gl_FragColor=vec4(c,clamp(alpha,0.,1.));
#include <colorspace_fragment>
}`});this.disk=new te(new hn(3.36,3.36),e),this.disk.rotation.x=-Math.PI/2,this.disk.renderOrder=4,this.group.add(this.disk);let n=92,i=fr(524),r=new kt,a=new Float32Array(n*4);for(let o=0;o<n*4;o++)a[o]=i();r.setAttribute("position",new Ft(new Float32Array(n*3),3)),r.setAttribute("seeds",new Ft(a,4));let l=new Pn(r,new re({uniforms:this.v,transparent:!0,depthWrite:!1,blending:Nn,vertexShader:"uniform float phase,boost,surge;attribute vec4 seeds;varying float alp;void main(){float p=fract(phase*(.25+seeds.x*.48)+seeds.y);float a=seeds.z*6.283185+p*p*2.8+phase*.62;float r=(.78+pow(1.-p,1.5)*(.7+seeds.w*.55+boost*.75));vec3 v=vec3(cos(a)*r,.01+.18*sin(3.14159*p)*seeds.x,sin(a)*r);gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);gl_PointSize=(1.35+2.8*seeds.w+boost*1.6+surge*.55);alp=sin(3.14159*p)*(.48+boost*.52+surge*.55)*step(seeds.y,.29+boost*.74+surge*.5);}",fragmentShader:"uniform vec3 lip;varying float alp;void main(){gl_FragColor=vec4(sqrt(lip),alp*(1.-smoothstep(.20,.50,length(gl_PointCoord-.5))));}"}));l.frustumCulled=!1,l.renderOrder=7,this.group.add(l)}setSkin(t,e=!1){let n=Object.hasOwn(lg,t)?t:"solar";if(this.skin===n&&this.cover===e)return;this.skin=n,this.cover=e,this.v.themeBH.value=e?0:lM[n];let i=e?oM:lg[n];for(let[r,a]of["lip","spark","ionA","ionB"].entries())this.v[a].value.set(i[r])}draw(t,e,n,i,r,a,l,o,c={},h="solar",d=0){this.setSkin(c.splash?"solar":h,!!c.splash);let u=this.v,f=1-Math.exp(-r*9);u.phase.value+=r*(o?.3:1+u.boost.value*.91),u.boost.value+=((a?1:0)-u.boost.value)*f,u.surge.value=tt(l||0),u.whirl.value=o?0:tt(+c.swirl||0),u.rainbow.value=tt(Math.max(+c.rush||0,+c.overdrive||0));let p=!o&&!c.splash&&!c.ending;u.actionBH.value.set(+(p&&!!c.rush),+(p&&!!c.slow),+(p&&c.skill==="burst"),+(p&&c.skill==="super")),u.leapBH.value=p?tt(+c.leap||0):0,u.drain.value=d,u.reach.value=d>0?2.7:tt(c.pull||1.91,1.42,4.9),this.streams.visible=!o&&!c.ending&&Math.max(u.whirl.value,u.boost.value,u.rainbow.value,d)>.04,this.group.visible=i>1e-4,this.group.position.set(t,e+.002+i*.012,n),this.group.scale.setScalar(Math.max(.001,i))}},$c=class{constructor(t){this.points=[],this.space=t,this.g=new kt,this.n=240,this.a=new Float32Array(this.n*3),this.c=new Float32Array(this.n*3),this.g.setAttribute("position",new Ft(this.a,3)),this.g.setAttribute("color",new Ft(this.c,3)),this.cloud=new Pn(this.g,new re({transparent:!0,vertexColors:!0,depthWrite:!1,blending:Nn,vertexShader:"varying vec3 c;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=1.+4.*min(color.r,1.);c=color;}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c,1.-smoothstep(.25,.5,r));}"})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=8,t.add(this.cloud)}puff(t,e,n,i,r=9){for(let a=0;a<r;a++){let l=Math.random()*6.283,o=Math.random()*.79;this.points.push({x:t,y:e,z:n,r:i,t:0,b:.36+Math.random()*.5,dx:Math.cos(l),dz:Math.sin(l),k:o})}this.points.length>this.n&&this.points.splice(0,this.points.length-this.n)}draw(t){let e=0;for(let n of this.points){n.t+=t;let i=n.t/n.b;if(i>=1)continue;this.points[e]=n;let r=e++*3;this.a[r]=n.x+n.dx*n.r*(.42+i*(.8+n.k)),this.a[r+1]=n.y+n.r*.72*Math.sin(i*3.14)*(n.k+.35),this.a[r+2]=n.z+n.dz*n.r*(.42+i*(.8+n.k)),this.c[r]=1-i*i,this.c[r+1]=.78*(1-i),this.c[r+2]=.27*(1-i)}this.points.length=e,this.g.setDrawRange(0,e),this.cloud.visible=e>0,this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=!0}};var oa={tiny:"\u5C0F\u77F3\u5B50",blossom:"\u5C0F\u82B1",grass:"\u8349\u53F6",pot:"\u4E00\u4E32\u7EA2\u82B1\u76C6",fern:"\u4F4E\u77EE\u690D\u7269",bush:"\u82B1\u704C\u6728",tree:"\u6811\u6728",ball:"\u7BEE\u7403",bag:"\u4E66\u5305",cone:"\u8DEF\u9525",bike:"\u5355\u8F66",car:"\u6C7D\u8F66",bench:"\u957F\u6905",seat:"\u770B\u53F0\u5EA7\u6905",delivery:"\u914D\u9001\u8F66",road:"\u8DEF\u6BB5",lamp:"\u8DEF\u706F",sign:"\u6307\u793A\u724C",plot:"\u8BD5\u9A8C\u7530",vent:"\u901A\u98CE\u7BB1",desk:"\u9605\u89C8\u684C",chair:"\u9605\u89C8\u6905",shelf:"\u4E66\u67B6",panel:"\u5C55\u677F",book:"\u56FE\u4E66",cart:"\u4E66\u8F66",court:"\u7403\u573A",shed:"\u6E29\u5BA4",icon:"\u6821\u56ED\u666F\u89C2",building:"\u697C\u5B87",water:"\u6C34\u57DF",field:"\u8FD0\u52A8\u573A",plaza:"\u5E7F\u573A"};var aa=(s,t)=>Array.from({length:t-s+1},(e,n)=>s+n);function cg(s){let{geo:t}=s;for(let[a,l]of Object.entries(s.seed)){let o=+a,c=t.names[o].split(" \xB7 ").at(-1).replace(/(山林|行道树)/,"").replace(/\s?[0-9]$/,"");for(let h of l){let[d,u,f,p]=h,x=h.slice(4,8),g=h.slice(8,11),m;o<=22?m=["pot",.47,.56,.45,94]:o<=126?m=["seat",.75,.65,.6,170]:o===327?m=["vent",14,1.3,1.6,194]:o<=331?m=["plot",4.2,.92,5,194]:o<=347?m=["car",4.35,1.52,4.52,182]:o<=352?m=["bike",1.52,1.28,1.8,125]:o<=359?m=["fern",tt(.19*g[0],.155,.44),tt(.38*g[1],.29,1.05),.6,52]:o<=367?m=["bush",tt(.53*g[0],.53,1.46),Math.max(.34,g[1]),g[0],89]:m=["tree",tt(2.5+g[1]*.32,3.6,9.8),g[1],Math.min(g[0],5),465];let[y,M,_,b,w]=m;s.put(o+"-"+d,"orig"+o,-1,y,u,f,p,x,g,{height:_,diam:b,range:w,need:M,src:o,name:o>=329&&o<=331?"\u519C\u56ED\u8BD5\u9A8C\u7530":c})}}let e=s.splits=t.parts.map(([a,l,o,c,h,d,u,f,p,x],g)=>{let m={id:"p"+g,type:l,src:a,x:c,y:h,z:d,height:u,diam:f,floor:o,need:p,state:0,base:new St,slices:[],name:x?x+" \xB7 \u8DEF\u9762":oa[l]};return l==="lamp"&&(m.need=tt(p,2.45,5.1)),l==="court"&&(m.name="\u8FD0\u52A8\u573A\u5730"),l==="tree"&&(m.name="\u6E56\u5CB8\u5782\u67F3"),s.byId.set(m.id,m),m});for(let{m:a,id:l,near:o}of s.statics){let c=t.slices[l+"_"+a.material.name];if(!c)continue;let h=o.index.clone();for(let[d,u,f]of c)e[d].slices.push({g:o,index:h,m:a,start:u,n:f})}let n=s.owners=new Map,i=(a,l,o="building",c=0)=>{typeof a=="number"&&(a=[a]);let h=a.map(M=>t.bounds[M]).filter(Boolean),d=[0,1,2].map(M=>Math.min(...h.map(_=>_[M]))),u=[3,4,5].map(M=>Math.max(...h.map(_=>_[M]))),f=(d[0]+u[0])*.5,p=(d[2]+u[2])*.5,x=d[1],g=u[1]-d[1],m=Math.max(u[0]-d[0],u[2]-d[2]),y={id:"b"+a[0],ids:a,name:l,x:f,y:x,z:p,type:o,height:g,diam:m,need:c||tt(.69*m+g*.18,12,139),floor:-1,state:0,bbox:[...d,...u]};for(let M of a)n.set(M,y);s.byId.set(y.id,y)};i(0,"\u4E1C\u95E8\u77F3\u6865","plaza",86),i([1,2,3],"\u4E1C\u95E8\u82B1\u5883\u4E0E\u55B7\u6CC9","icon",24),i(4,"\u6821\u540D\u77F3","icon",10.8),i([5,6],"\u4E1C\u95E8\u5357\u4FA7\u95E8\u697C","building",17),i([7,8],"\u4E1C\u95E8\u5317\u4FA7\u95E8\u697C","building",17),i(9,"\u6CBB\u5B66\u8DEF\u5165\u53E3","plaza",94),i(10,"\u53E0\u6C34\u5927\u53F0\u9636","plaza",34),i(11,"\u5357\u4FA7\u95E8\u5ECA","building",39),i(12,"\u5317\u4FA7\u95E8\u5ECA","building",39),i([13,15],"\u4E2D\u8F74\u6B65\u884C\u5E7F\u573A","plaza",94),i(14,"\u73BB\u7483\u5929\u7A97","icon",40),i(16,"\u6247\u5F62\u5E7F\u573A","plaza",63),i([17,18],"\u79D1\u6280\u4E4B\u5149","icon",18),i(aa(23,38),"\u4E1C\u516D\u697C","building",116),i(aa(39,54),"\u4E1C\u4E03\u697C","building",116),i([...aa(55,91),354],"\u9038\u592B\u56FE\u4E66\u9986","building",85),i(92,"\u4E5D\u6D32\u6E56","water",135),i(93,"\u56DB\u6D77\u6E56","water",205),i([94,95],"\u67F3\u6C60","water",49),i(96,"\u67F3\u6C60\u767D\u4EAD","icon",6.2),i(97,"\u67F3\u6C60\u897F\u4EAD","icon",7.1),i(98,"\u67F3\u6C60\u68CB\u684C\u5E7F\u573A","plaza",22),i([99,104],"\u8377\u5858","water",93),i(100,"\u4E34\u6C34\u8FDE\u5ECA","icon",123),i(102,"\u56DB\u6D77\u6E56\u897F\u89C2\u666F\u53F0","icon",22),i(103,"\u56DB\u6D77\u6E56\u4E1C\u89C2\u666F\u53F0","icon",22);for(let a=106;a<=114;a++)i(a,t.names[a].split(" \xB7 ").at(-1));i(aa(115,121),"\u4E1C\u516B\u697C","building",132),i(122,"\u6E56\u7554\u73BB\u7483\u5706\u5385","building",24),i([123,124],"\u8377\u5858\u5E73\u53F0","plaza",125),i([127,130],"\u4E1C\u533A\u8FD0\u52A8\u573A","field",120),i(128,"\u4E1C\u533A\u897F\u770B\u53F0","building",76),i(129,"\u4E1C\u533A\u4E1C\u770B\u53F0","building",76),i(131,"\u897F\u533A\u8FD0\u52A8\u573A","field",110),i(132,"\u4E2D\u533A\u8FD0\u52A8\u573A","field",70),i(aa(133,137),"\u4E1C\u533A\u4F53\u80B2\u9986","building",100),i(138,"\u5317\u4FA7\u8FD0\u52A8\u573A\u9986","building",88);for(let a=140;a<=325;a++){if(a===214){i(aa(214,221),"\u6E05\u534E\u697C"),a=221;continue}let o=t.names[a].split(" \xB7 ").slice(1).join(" ").replace(/\s\d{7,}/,"");(a===148||a===142)&&(o="\u4E1C\u4E5D\u697C "+o),i(a,o)}i(328,"\u4E1C\u4E5D\u5165\u53E3\u5E7F\u573A","plaza",175),i(332,"\u519C\u56ED\u5730\u5757","plaza",125),i(339,"\u897F\u533A\u73AF\u5C9B","icon",14),i(342,"\u4E1C\u516D\u4E1C\u4E03\u505C\u8F66\u533A","plaza",107);let r=[...new Set(n.values())].filter(a=>a.type==="building");for(let a of s.byId.values()){if(a.type==="seat"&&(a.parent=n.get(a.x<763?128:129)),a.type==="vent"){let l=1/0;for(let o of r){let c=o.bbox,h=Math.hypot(a.x-tt(a.x,c[0],c[3]),a.z-tt(a.z,c[2],c[5]),.08*(a.y-c[4]));h<l&&(l=h,a.parent=o)}}a.floor>=0?a.parent=n.get(55):a.slices&&n.has(a.src)&&(a.parent=n.get(a.src))}}function hg(s){s.grid=new Map,s.indoor=[[],[],[],[],[]],s.giants=[];for(let t of s.byId.values()){if(t.order=s.list.length,s.list.push(t),t.parent&&(t.parent.children??=[]).push(t),t.floor>=0){s.indoor[t.floor].push(t);continue}if(t.ids||t.need>17){s.giants.push(t);continue}let e=Math.floor(t.x/20)+2048*Math.floor(t.z/20);s.grid.has(e)||s.grid.set(e,[]),s.grid.get(e).push(t)}}var uM=new Set([3,4,6,8,56,58,61,65,67,68,77,78,79,80,90,101,105,341,353,354]);function ug(s){let t=new Map,e=[],n=new Pe;s.scene.add(n);for(let i of s.statics){let{m:r,id:a,far:l}=i;if(!l?.index||uM.has(a)||s.geo.slices[a+"_"+r.material.name]||a>=334&&a<=340||a>=393)continue;let o=l.boundingSphere.center,c=Math.floor((o.x+195)/508)+":"+Math.floor((o.z+154)/492)+":"+r.material.name+":"+Object.keys(l.attributes).sort().join(",");t.has(c)||t.set(c,{members:[],mat:r.material}),t.get(c).members.push(i)}for(let{members:i,mat:r}of t.values()){if(i.length<2)continue;let a=i.map(f=>f.far),l=fM(a),o=new te(l,r);o.matrixAutoUpdate=!1,o.receiveShadow=!1,o.castShadow=!1,n.add(o);let c=l.index.array.slice(),h=[],d=dM(l,c,r.name);l.index.setUsage(qe);let u=0;for(let f of i){f.baked=!0;let p=s.owners.get(f.id),x=f.far.index.count;h.push({it:p,s:f.s,offset:u,count:x,active:!1}),u+=x}e.push({base:c,entries:h,geo:l,mesh:o,far:d,coarse:null})}return(i,r,a,l)=>{if(n.visible=i,!!i)for(let o of e){let{base:c,entries:h,geo:d,mesh:u,far:f}=o,p=!!f&&a>390;if(!l&&!r.intersectsSphere(d.boundingSphere)){u.visible=!1;continue}let x=o.coarse!==p;for(let g of h){let m=!g.it?.state&&(l||r.intersectsSphere(g.s));g.active!==m&&(g.active=m,x=!0)}if(x){let g=d.index,m=0;for(let y of h)if(y.active)if(!p)g.array.set(c.subarray(y.offset,y.offset+y.count),m),m+=y.count;else{let M=(y.offset+y.count)/3;for(let _=y.offset/3;_<M;_++){if(!f[_])continue;let b=_*3;g.array[m++]=c[b],g.array[m++]=c[b+1],g.array[m++]=c[b+2]}}o.coarse=p,d.setDrawRange(0,m),g.clearUpdateRanges(),m&&(g.addUpdateRange(0,m),g.needsUpdate=!0)}u.visible=d.drawRange.count!==0}}}function dM(s,t,e){let n={fine:.59,metal:1.06,plain:.66,glass:.124,tile:.125,tree:.18,steel:.77,ceramic:.44,satin:.76,leaflet:.22,truss:.58,pearl:.45,timber:.56}[e.replace("_AO","")];if(!n)return null;let i=s.attributes.position.array,r=new Uint8Array(t.length/3),a=4*n*n;for(let l=0;l<t.length;l+=3){let o=3*t[l],c=3*t[l+1],h=3*t[l+2],d=i[c]-i[o],u=i[c+1]-i[o+1],f=i[c+2]-i[o+2],p=i[h]-i[o],x=i[h+1]-i[o+1],g=i[h+2]-i[o+2],m=u*g-f*x,y=f*p-d*g,M=d*x-u*p;r[l/3]=m*m+y*y+M*M>=a?1:0}return r}function fM(s){let t=new kt,e=[],n=0,i=0;for(let l of s){let o=l.index.array,c=new Int32Array(l.attributes.position.count),h=[];for(let d=0;d<o.length;d++){let u=o[d];c[u]===0&&(c[u]=++n,h.push(u))}e.push({src:l,remap:c,back:h}),i+=o.length}let r=n>65534?new Uint32Array(i):new Uint16Array(i),a=0;for(let{src:l,remap:o}of e){let c=l.index.array;for(let h=0;h<c.length;h++)r[a++]=o[c[h]]-1}t.setIndex(new Ft(r,1));for(let[l,o]of Object.entries(s[0].attributes)){let c=o.itemSize,h=new o.array.constructor(n*c),d=0;for(let{src:u,back:f}of e){let p=u.attributes[l].array;for(let x=0;x<f.length;x++){let g=f[x]*c;for(let m=0;m<c;m++)h[d++]=p[g+m]}}t.setAttribute(l,new Ft(h,c,o.normalized))}return t.computeBoundingSphere(),t}var Od=1201,Fd=Od*1261,dg=[45,465,928,1375,1808],th=[56,58,61,65,67],zd=[55,57,60,63,66],fg=["\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"],go=["\u4E2D\u90E8","\u897F\u7FFC","\u4E1C\u7FFC","\u5317\u4FA7"],pM=[[[534.5,161,.06],[496,144,-.31],[560.6,146.5,-.038],[532.6,122.6,3.102]],[[530.6,164.4,-.038],[501,146.5,-1.61],[562,146.5,1.53],[512,122.6,-1.609]],[[507.6,157.4,-.038],[494,137,3.103],[571,144,-.038],[530,122.5,1.53]],[[507.7,157.5,-.04],[498,142,-1.69],[562,146.5,1.53],[532.6,122.6,3.102]],[[530.6,172.57,1.54],[498,142,-1.69],[562,146.5,1.53],[532.6,122.6,3.102]]],Qc=class{constructor(t,e,n){this.nav=t,this.geo=e,this.mask=new Uint8Array(n,Fd*10),this.grid=new Int16Array(n,0,Fd*5),this.heights=dg.map(i=>e.lib.origin[2]+i*.01),this.ports=pM.map((i,r)=>i.map(([a,l,o])=>{let c=this.near(r,a,l,!0);return c?{...c,yaw:o}:null}))}valid(t,e,n){if(e<484||e>581||n<111.8||n>181.8)return!1;let[i,r]=this.nav.toLib(e,-n),a=Math.round(i*10+600),l=Math.round(r*10+560);if(a<0||a>=Od||l<0||l>=1261)return!1;let o=a+l*Od,c=this.grid[t*Fd+o];return!(Math.abs(c-dg[t])>3||t===1&&(this.mask[o]||this.geo.lib.extra?.some(h=>Rn(e,-n,h))))}near(t,e,n,i=!1){for(let r=0;r<34;r+=i?.43:.26){let a=1+Math.ceil(7*r/(i?.45:.33));for(let l=0;l<a;l++){let o=e+r*Math.sin(l*6.283/a),c=n+r*Math.cos(l*6.283/a);if(this.valid(t,o,c)&&!(i&&r<23&&(!this.valid(t,o+.72,c)||!this.valid(t,o-.72,c)||!this.valid(t,o,c-.8)||!this.valid(t,o,c+.8))))return{x:o,z:c,h:this.heights[t]}}}return null}move(t,e,n,i){let r=Math.ceil(Math.hypot(e,n)/.078);e/=r,n/=r;for(let a=0;a<r;a++)if(this.valid(i,t.x+e,t.z+n))t.x+=e,t.z+=n;else if(e&&this.valid(i,t.x+e,t.z))t.x+=e;else if(n&&this.valid(i,t.x,t.z+n))t.z+=n;else break;t.h=this.heights[i]}};var pg=(s,t,e=16)=>Math.floor(s/e)+2048*Math.floor(t/e);function mg(s,t,e,n=16){let[i,r,a,l]=t;for(let o=Math.floor(i/n);o<=Math.floor(a/n);o++)for(let c=Math.floor(r/n);c<=Math.floor(l/n);c++){let h=o+c*2048;s.has(h)||s.set(h,[]),s.get(h).push(e)}}var mM=/^(?:paving|road|plain|tile|bricks|pearl|grass|lake|pool|stone|fine|soil)(?:_AO)?$/,gM=new Set([0,1,9,10,13,15,16,36,37,52,53,81,86,89,91,92,93,94,95,98,99,100,102,103,104,105,123,124,127,130,131,132,133,139,221,326,328,332,334,335,336,337,338,339,340,342,354]),gg=[92,93,94,99],eh=class{constructor(t,e,n,i){this.geo=e,this.w=t,this.nav=_f(e,n),this.lib=new Qc(this.nav,e,i),this.walls=new Map,this.ground=new Map;for(let{id:l,near:o,m:c}of t.statics){if((!gM.has(l)||!mM.test(c.material.name))&&!/^paving/.test(c.material.name))continue;let h=o.attributes.position.array,d=o.index.array;for(let u=0;u<d.length;u+=3){let f=3*d[u],p=3*d[u+1],x=3*d[u+2],g=h[f],m=h[f+1],y=h[f+2],M=h[p]-g,_=h[p+2]-y,b=h[x]-g,w=h[x+2]-y,A=M*w-_*b;if(Math.abs(A)<.027)continue;let v=((h[p+1]-m)*w-(h[x+1]-m)*_)/A,T=(M*(h[x+1]-m)-b*(h[p+1]-m))/A;v*v+T*T>.75||mg(this.ground,[g+Math.min(M,b,0),y+Math.min(_,w,0),g+Math.max(M,b,0),y+Math.max(_,w,0)],[g,m,y,w/A,-b/A,-_/A,M/A,v,T,l],8)}}let r=new Map(e.names.map((l,o)=>[l,o]));r.set("\u4F53\u80B2\u9986",134),r.set("\u8FD0\u52A8\u573A\u5317\u9986",138),r.set("\u4F53\u80B2\u9986\u5165\u53E3",137);let a=(l,o)=>{let c=l.map(d=>d[0]),h=l.map(d=>-d[1]);mg(this.walls,[Math.min(...c),Math.min(...h),Math.max(...c),Math.max(...h)],{poly:l,id:o})};for(let[l,o]of e.objects){let c=r.get(l);if(c==null||c<23&&![5,7].includes(c)||c>=55&&c<=105||c>325||[36,37,38,52,53,54,123,124,127,130,131,132,133,139,221].includes(c))continue;let h=0;for(let d=0,u=o.length-1;d<o.length;u=d++)h+=o[u][0]*o[d][1]-o[u][1]*o[d][0];Math.abs(h)>22&&a(o,c)}a([[892.7,-319.5],[897,-319.5],[897.4,-332.6],[892,-332.6]],4),a([[487,-112],[578,-115],[576,-175],[485,-171]],55),this.streets=[];for(let[l,o]of e.streets)for(let c=1;c<o.length;c++){let[h,d]=o[c-1],u=o[c][0]-h,f=d-o[c][1];this.streets.push([l,h,-d,u,f,1/Math.max(.01,u*u+f*f)])}}street(t,e){let n="",i=625;for(let[r,a,l,o,c,h]of this.streets){let d=tt(((t-a)*o+(e-l)*c)*h),u=(t-a-o*d)**2+(e-l-c*d)**2;u<i&&(n=r,i=u)}return n}height(t,e){let n=this.nav.height(t,-e)??this.nav.ground(t,-e)+.076,i=-1e5,r=this.ground.get(pg(t,e,8));if(r)for(let a of r){let l=t-a[0],o=e-a[2],c=a[3]*l+a[4]*o;if(c<-1e-4||c>1.0001)continue;let h=a[5]*l+a[6]*o;if(h<-1e-4||c+h>1.0001)continue;let d=a[1]+a[7]*l+a[8]*o;d>i&&d<n+1.06&&d>n-1.4&&this.w.owners?.get(a[9])?.state!==2&&(i=d)}if(i>-1e4)return i+.008;if(t>886&&Math.abs(e-326.36)<18&&t<942)return .015;for(let a=0;a<4;a++)if(Rn(t,-e,this.geo.water[a])&&this.w.owners?.get(gg[a])?.state!==2)return this.geo.bounds[gg[a]][4]+.03;return n-.029}inside(t,e){return Rn(t,-e,this.geo.boundary)}allowed(t,e,n=0){if(!this.inside(t,e))return!1;let i=this.walls.get(pg(t,e));if(i)for(let{poly:r,id:a}of i){let l=this.w.owners?.get(a);if(!(l&&(l.state||n>=l.need))&&Rn(t,-e,r))return!1}return!0}safe(t,e,n=0){if(this.allowed(t,e,n))return{x:t,z:e,h:this.height(t,e)};for(let i=.7;i<137;i+=i<6?.63:i<38?1.52:3.6){let r=Math.floor(i*2.85+15);for(let a=0;a<r;a++){let l=a*6.283185/r,o=t+Math.sin(l)*i,c=e+Math.cos(l)*i;if(this.allowed(o,c,n))return{x:o,z:c,h:this.height(o,c)}}}return null}move(t,e,n,i,r){let a=Math.max(1,Math.ceil(Math.hypot(e,n)/Math.max(.42,r*.055)));e/=a,n/=a;for(let o=0;o<a;o++)if(this.allowed(t.x+e,t.z+n,r))t.x+=e,t.z+=n;else if(e&&this.allowed(t.x+e,t.z,r))t.x+=e;else if(n&&this.allowed(t.x,t.z+n,r))t.z+=n;else break;let l=this.height(t.x,t.z);t.h+=tt(l-t.h,-.08*Math.max(1,r),.08*Math.max(1,r))*(1-Math.exp(-i*54)),Math.abs(t.h-l)>.17+.18*r&&(t.h=l)}};function xM(s){let t=new Uint32Array(s),e=new Map;for(let n=0;n<t.length;){let i=t[n++],r=t[n++];e.set(i,t.subarray(n,n+r)),n+=r}return e}function nh(s,t){let e=new kt;return e.attributes=s.attributes,e.setIndex(new Ft(t,1)),e.boundingSphere=s.boundingSphere,e.boundingBox=s.boundingBox,e}function yM(s,t){let e=s.attributes.position.array,n=s.index.array,i=new Map;for(let c=0;c<n.length;c+=3){let h=n[c]*3,d=n[c+1]*3,u=n[c+2]*3,f=Math.floor((e[h]+e[d]+e[u])/(3*t)),p=Math.floor((e[h+2]+e[d+2]+e[u+2])/(3*t)),x=f+4096*p,g=i.get(x);g||(g={offsets:[],box:new yn,on:!1},i.set(x,g)),g.offsets.push(c);let{min:m,max:y}=g.box;m.x=Math.min(m.x,e[h],e[d],e[u]),y.x=Math.max(y.x,e[h],e[d],e[u]),m.y=Math.min(m.y,e[h+1],e[d+1],e[u+1]),y.y=Math.max(y.y,e[h+1],e[d+1],e[u+1]),m.z=Math.min(m.z,e[h+2],e[d+2],e[u+2]),y.z=Math.max(y.z,e[h+2],e[d+2],e[u+2])}if(i.size<3)return null;let r=[...i.values()];for(let c of r)c.offsets=Uint32Array.from(c.offsets);let a=new n.constructor(n.length),l=nh(s,a);l.index.setUsage(qe),l.setDrawRange(0,0);let o=-1;return(c,h,d,u,f)=>{let p=o!==s.index.version;for(let x of r){let g=x.box.max.y>=u&&x.box.min.y<=f&&c.intersectsBox(x.box)&&x.box.distanceToPoint(h)<d;x.on!==g&&(x.on=g,p=!0)}if(p){o=s.index.version;let x=0;for(let g of r)if(g.on){let m=g.offsets;for(let y=0;y<m.length;y++){let M=m[y];a[x++]=n[M],a[x++]=n[M+1],a[x++]=n[M+2]}}l.setDrawRange(0,x),x&&(l.index.clearUpdateRanges(),l.index.addUpdateRange(0,x),l.index.needsUpdate=!0)}return l.drawRange.count?l:null}}var vM=new Set([0,9,10,13,16,36,37,52,53,91,98,100,101,105,123,124,127,129,130,131,132,133,138,139,326,328,332,333,334,335,336,337,338,340,341,342,353,354,393,394]),_M=new Map([[4,"rock"],[6,"fine"],[8,"fine"],[393,"ground_AO"]]);function xg(s,t){let e=xM(t);for(let n of s.statics){let{id:i,near:r,m:a}=n;a.material.name===_M.get(i)&&(n.far=nh(r,e.get(i)));let l=i>=55&&i<=90;!(l||vM.has(i))||r.index.count<3600||(n.tiles=yM(r,l?13:i===393?32:38))}}function yg(s){let t=+s.slice(4);return s.startsWith("orig")?t<=22?6.7:t>=343&&t<=352?t>=348?27:42:t>=356&&t<=359?10:t>=360&&t<=367?4.5:t>=368?t>=376?48:76:1/0:1/0}function vg(s,t,e){if(t>=368){if(e==="tree"){let n=s.index.array,i=Math.floor(n.length/6),r=t>=376?24:13,a=Math.min(i,r),l=new n.constructor(a*6);for(let o=0;o<a;o++){let c=Math.floor((o+.5)*i/a);l.set(n.subarray(c*6,c*6+6),o*6)}return nh(s,l)}return e==="bark"&&t<=375,null}if(t>=360&&t<=367)return["shade","grass","leaflet","fine"].includes(e)?s:null;if(t>=343&&t<=352)return["enamel","glass","shade"].includes(e)?s:null;if(t>=356&&t<=359)return null;if(t>=19&&t<=22){if(e==="fine"||e==="leaflet"||e==="soil")return s;if(e==="enamel"){let n=s.index.array,i=new n.constructor(Math.floor(n.length/30)*6);for(let r=0;r<i.length/6;r++)i.set(n.subarray(r*30,r*30+6),r*6);return nh(s,i)}return null}return s}var bM=new Set(["metal","plain","lights","ceramic","enamel","steel","truss","satin","fine","fine_AO","spray","timber","lights","leaf","leaflet","grass","stone","pearl","wall","steel","gold","bricks","tree","tile"]);function _g(s,t){let e=s.geometry,n=s.material.name;if(!e.index||!bM.has(n)||t===4||t===6||t===8||t===393)return e;if(e.index.count<45&&["metal","plain","fine","lights","gold","pearl","enamel"].includes(n))return null;let i=e.attributes.position.array,r=e.index.array,a=[],l=n==="tile"||n==="bricks"||n==="wall"||n==="grass"?.001:n==="leaflet"||n==="tree"?.014:n==="fine"||n==="stone"?.061:.24;for(let c=0;c<r.length;c+=3){let h=r[c]*3,d=r[c+1]*3,u=r[c+2]*3,f=i[d]-i[h],p=i[d+1]-i[h+1],x=i[d+2]-i[h+2],g=i[u]-i[h],m=i[u+1]-i[h+1],y=i[u+2]-i[h+2],M=p*y-x*m,_=x*g-f*y,b=f*m-p*g;M*M+_*_+b*b>l&&a.push(r[c],r[c+1],r[c+2])}if(a.length<6)return null;if(a.length>r.length*.925)return e;let o=new kt;return o.attributes=e.attributes,o.setIndex(a),o.boundingSphere=e.boundingSphere,o.boundingBox=e.boundingBox,o}var Vd=[2317190,13915445,14595137,3378818,15127467,7488851,1921893,7572324],Ji=3359568,bg=12174276,Ee=fr(2000908),ih=s=>s[Math.floor(Ee()*s.length)];function MM(s,t,e,n,i=.045,r=.26,a=.18,l=ih(Vd),o=0){s.box(l,t,e+i/2,n,r,i,a,0,o);let c=.005;s.box(16774356,t+Math.cos(o)*c,e+i/2,n-Math.sin(o)*c,r-.008,i*.71,a+.002,0,o)}function SM(s){for(let t=0;t<3;t++)Vn(s,"books"+t,e=>{for(let n=0;n<5+t;n++)MM(e,0,n*.071,0,.071,.39,.27,ih(Vd),Ee()*.5);e.box(16773057,.034,.071*(5+t)+.001,.02,.21,.002,.134,0,.3)},[.66,.55]);Vn(s,"cart",t=>{for(let e of[-1,1]){for(let n of[-1,1])t.beam(bg,e*.512,.08,n*.24,e*.512,1.064,n*.24,.023),t.cyl(Ji,e*.512,.085,n*.24,.083,.083,.054,11,Math.PI*.5),t.cyl(bg,e*.512,.085,n*.24,.039,.04,.059,9,Math.PI*.5);t.beam(Ji,e*.512,1.063,-.24,e*.512,1.063,.24,.027)}for(let e=0;e<3;e++){let n=.172+.314*e;t.box(1470078,0,n,0,1.048,.058,.512);for(let i=-5;i<=5;i++){let r=.2+Ee()*.066;t.box(ih(Vd),i*.084,n+.027+r/2,.061,.079,r,.246)}}},[1.75,1.25]);for(let t=0;t<5;t++){let e=s.space.lib,n=e.ports[t];for(let i=0;i<n.length;i++){let r=n[i];if(r)for(let a=0;a<19;a++){let l=a*2.39996,o=1+.46*a,c=r.x+o*Math.sin(l),h=r.z+o*Math.cos(l);if(!e.valid(t,c,h))continue;let d=a%6===4,u=d?1:.38+a%5*.15;s.put("read"+t+"-"+i+"-"+a,d?"cart":"books"+a%3,-1,d?"cart":"book",c,r.h+.018,h,l,u,{height:d?1.15:.49*u,diam:d?1.21:.43*u,need:d?1.03:u*.36,floor:t})}}}}function wM(s){for(let e=0;e<4;e++)Vn(s,"rock"+e,n=>{let i=new Oa(.053,0),r=i.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),o=r.getZ(a),c=r.getY(a);r.setXYZ(a,l*(1+.13*Math.sin(o*114)),Math.max(-.019,.67*c),o*.85)}i.computeVertexNormals(),n.add(i,[9996407,7370105,11176042,8616042][e],0,.02,0,0,Ee()*nr,0);for(let a=0;a<3;a++)n.ball(14206892,.05*Ee()-.02,.045+Ee()*.004,.034*Ee()-.019,.005,.002,.003,0,Ee(),0,6)},[.152,.118,.55]);for(let e=0;e<3;e++)Vn(s,"sprig"+e,n=>{for(let i=0;i<14;i++){let r=Ee()*nr,a=.064+.082*Ee(),l=.024+Ee()*.051,o=Math.cos(r)*l,c=Math.sin(r)*l,h=new Fa(.014,a,4),d=h.attributes.position;for(let u=0;u<d.count;u++){let f=Math.max(0,d.getY(u)/a+.5);d.setX(u,d.getX(u)+o*f**1.6),d.setZ(u,d.getZ(u)+c*f**1.6)}h.computeVertexNormals(),n.add(h,ih([4882717,6986791,3959579,10074420]),o*.18,a/2,c*.18)}},[.21,.175]),Vn(s,"bloom"+e,n=>{let i=[16762651,16707550,16741271][e];for(let r=0;r<3;r++){let a=r*2.1,l=Math.cos(a)*.046,o=Math.sin(a)*.042,c=.107+Ee()*.094;n.beam(4685861,0,0,0,l,c,o,.004,.0034),n.ball(6788646,l,.065,o,.015,.046,.025,.84,a);for(let h=0;h<8;h++){let d=nr*h/8;n.ball(i,l+Math.sin(d)*.026,c,o+Math.cos(d)*.026,.012,.006,.026,-.21,d,0,7)}n.ball(15178252,l,c+.009,o,.018,.014,.018)}},[.225,.215,.36]);Vn(s,"lily",e=>{e.cyl(5933356,.003,.006,-.008,.074,.069,.01,13),e.cyl(8955716,-.034,.013,.022,.041,.035,.006,10);for(let n=0;n<11;n++){let i=n*2.39996,r=n<7?.027:.014;e.ball(n<7?16755137:16772075,Math.sin(i)*r,n<7?.027:.038,Math.cos(i)*r,.012,.007,n<7?.031:.024,n<7?-.36:-.78,i,0,7)}e.ball(16757521,0,.046,0,.012,.014,.012)});let t=(e,n,i,r)=>{let a=r%7===4||r%7===0?"bloom"+r%3:r%3===0?"sprig"+r%3:"rock"+r%4,l=.75+Ee()*.43;s.put("spr"+e,a,-1,a.startsWith("bloom")?"blossom":a.startsWith("sprig")?"grass":"tiny",n,.017+(Math.abs(n-905.38+.042*(i-326))<.138?.024:0),i,Ee()*6.28,l,{height:a.startsWith("rock")?.064:.14,diam:.125*l,need:.153})};for(let e=0;e<15;e++)t("line"+e,906.62-e*.098,326.356+.087*Math.sin(.78*e),e+1);for(let e=0;e<62;e++){let n=(e-31)*.259;t("s"+e,905.33+.16*Math.sin(e)+.16*Ee()-n*.042,326.34+n,e),Math.abs(n)>.42&&t("m"+e,906.8-.042*n+.37*Math.sin(.95*n),326.48+n+.13*Ee(),e+4)}for(let e=0;e<68;e++){let n=907.45+Ee()*3.76,i=317+Ee()*18;t("far"+e,n,i,e)}}function TM(s){for(let t=0;t<3;t++)Vn(s,"bag"+t,e=>{let n=[6069138,14192179,3361648][t];e.round(n,0,.254,0,.415,.491,.23,.081),e.round(3490644,0,.196,.125,.373,.244,.122,.05),e.box(16173927,.043,.222,.19,.085,.034,.013),e.hoop(Ji,0,.477,0,.061,.015);for(let i of[-1,1])e.hoop(Ji,.108*i,.252,-.106,.142,.021,0,Math.PI/2)},[.8,.7]);Vn(s,"cone",t=>{t.round(3685177,0,.038,0,.508,.078,.508,.018),t.cyl(16405530,0,.416,0,.045,.213,.704,16);for(let e of[.34,.62])t.cyl(16514031,0,e,0,.215-(e+.065-.066)*.239,.215-(e-.065-.066)*.239,.13,16);t.cyl(8010015,0,.77,0,.038,.039,.005)},[.88,.84]),Vn(s,"ball",t=>{t.ball(13855270,0,.145,0,.145,.145,.145,0,0,0,18);for(let e of[0,Math.PI*.5])t.hoop(Ji,0,.145,0,.145,.0036,e);for(let e of[-1,1])t.hoop(Ji,e*.084,.145,0,.118,.004,0,Math.PI*.5)},[.45,.48]),Vn(s,"bench",t=>{for(let e=-2;e<=2;e++)t.round(11492136,0,.438,e*.107,1.85,.062,.095,.015);for(let e=0;e<3;e++)t.round(12084527,0,.6+e*.129,-.218-.031*e,1.85,.1,.054,.014);for(let e of[-1,1]){t.box(Ji,e*.672,.392,0,.069,.082,.563),t.beam(Ji,e*.672,.39,-.203,e*.672,.895,-.297,.032);for(let n of[-1,1])t.box(Ji,e*.672,.19,n*.2,.079,.38,.077)}},[2.35,.98])}function AM(s){let t=s.space,e=1,n=(r,a,l,o,c,h,d,u,f,p=55)=>{if(!t.allowed(l,o)||Math.abs(l-906)<4.3&&Math.abs(o-326)<9)return;let x=t.height(l,o),g=s.geo.water.findIndex(m=>Rn(l,-o,m));if(g>=0){let m=[92,93,94,99][g],y=s.geo.bounds[m][4];if(x<y+.19){if(d>.16)return;s.put("g."+e++,"lily",-1,"blossom",l,y+.015,o,c,h,{height:.064*h,diam:.146*h,need:d,range:p,parent:s.owners.get(m)});return}}s.put("g."+e++,r,-1,a,l,x+.008,o,c,h,{height:u*h,diam:f*h,need:d,range:p})},i=(r,a,l,o=0)=>{for(let c=0;c<13;c++){let h=Ee(),d=.76+.39*Ee(),u=c*2.31;n(h<.3?"bloom"+c%3:h<.5?"rock"+c%4:"sprig"+c%3,h<.3?"blossom":h<.5?"tiny":"grass",r+Math.sin(u)*c*.143,a+Math.cos(u)*c*.116,u,d,.126,.124,.14,26)}(o===1||o===3)&&n("bench","bench",r,a,l,1,1.62,1,1.84,98),(o===0||o===3)&&n("orig"+(348+e%5),"bike",r+1.1,a+1.26,l-.1,1,1.5,1.3,1.7,105),(o===2||o===1)&&n("bag"+e%3,"bag",r+.91,a+.48,l,1,.441,.521,.47);for(let c=0;c<3;c++)n(c===2?"ball":"cone",c===2?"ball":"cone",r-1.16-.72*c,a-.53*Math.sin(c),l,1,c===2?.274:.47,c===2?.31:.76,.49)};for(let[r,a,l]of s.geo.roads){let o=9;for(let c=1;c<l.length;c++){let[h,d]=l[c-1],u=l[c][0]-h,f=d-l[c][1],p=Math.hypot(u,f),x=Math.atan2(-f,u);if(p){for(;o<p;){let g=o/p,m=(Ee()>.5?1:-1)*(4.75+Ee());i(h+u*g-f/p*m,-d+f*g+u/p*m,x,Math.floor(Ee()*4)),o+=35+24*Ee()}o-=p}}}for(let[r,a]of[[905.1,337],[905.9,315],[895,344],[895,308],[782,463],[763,463],[860,388],[530,195],[584,294],[622,339],[733,-46],[-795,99],[247,298],[-770,353],[-568,127],[757,212],[707,248],[409,199],[525,109],[498,412],[271,686],[-233,114],[-662,309],[301,139]])i(r,a,.022,3);for(let[r,a]of[[764,-42],[-565,124],[-257,134],[781,464],[852,369]])for(let l=0;l<26;l++){let o=l*.59,c=3+.42*l,h=r+Math.cos(o)*c,d=a+Math.sin(o)*c;l%3===2?n("ball","ball",h,d,o,1.12,.28,.31,.31):l%3===1?n("bag"+l%3,"bag",h,d,o,1,.45,.51,.47):n("cone","cone",h,d,o,1,.47,.775,.51)}for(let r of Gt){if(r.id==="gate")continue;let a=Math.sin(r.yaw),l=Math.cos(r.yaw);for(let o=0;o<15;o++){let c=r.x-a*(.24+o*.128)+l*Math.sin(o*.56)*.067,h=r.z-l*(.24+o*.128)-a*Math.sin(o*.56)*.067,d=o%4===2?"bloom":o%3===1?"rock":"sprig";n(d+o%3,d==="bloom"?"blossom":d==="sprig"?"grass":"tiny",c,h,o*.51,.82+Ee()*.32,.127,.115,.123,25)}if(r.id==="lotus"){i(-136-a*3,332-l*3,r.yaw,1);continue}i(r.x-a*3,r.z-l*3,r.yaw,1);for(let o=0;o<6;o++){let c=r.x-a*(4.1+o*.5),h=r.z-l*(4.1+o*.5);n("orig"+(19+o%4),"pot",c,h,o*.43,.94,.46,.58,.46,46)}}for(let r of[-1,1])for(let a=0;a<7;a++){let l=529.74+r*(1.61+1.15*Math.sin(.58*a));n("orig"+(348+a%5),"bike",l,202.45-a*1.91,r*.24,1.03,1.5,1.35,1.84,100)}}function Mg(s){wM(s),TM(s),SM(s),AM(s)}function EM(s,t,e,n){let i=n*n;for(let r=0,a=s.length-1;r<s.length;a=r++){let l=s[a][0],o=-s[a][1],c=s[r][0]-l,h=-s[r][1]-o,d=t-l,u=e-o,f=tt((d*c+u*h)/(c*c+h*h||1));if((d-f*c)**2+(u-f*h)**2<i)return!0}return!1}var xo=()=>new Promise(s=>requestAnimationFrame(s)),Ts=new de,Sg=new St,DT=new St,NT=new D,RM=new St,sh=new yi,CM=new St,Hd=new Je,UT=new D,BT=new D,kT=new D(0,1,0);function ar(s,t,e,n,i,r,a=51){let l=r*Math.cos(i);return{x:s+l*Math.sin(n),z:e+l*Math.cos(n),y:t+r*Math.sin(i),yaw:n,tilt:i,fov:a,range:r}}var IM=`
 #ifdef USE_INSTANCING
  if(windBH.y>.001){
    vec3 rootBH=(modelMatrix*instanceMatrix[3]).xyz;
    float nearBH=1.-smoothstep(30.,126.,length(cameraPosition-rootBH));
    float stemBH=clamp((posBH.y-rootBH.y)*.173,0.,1.);
    float breezeBH=sin(1.73*windBH.x+.18*rootBH.x+.094*rootBH.z)+.45*sin(2.62*windBH.x-.173*posBH.z-.68*posBH.y);
    posBH.xz+=vec2(.11,.048)*nearBH*stemBH*stemBH*breezeBH*windBH.y;
    mvPosition=viewMatrix*vec4(posBH,1.);gl_Position=projectionMatrix*mvPosition;
  }
 #endif
`;function Tg(s,t){let e=s.geometry;if(!["glass","clear","mint"].includes(s.material.name)||e.attributes.homeBH)return;let n=e.attributes.position,i=new Uint8Array(n.count);if(t>=23&&t<=325&&!s.isInstancedMesh){let r=n.array;for(let a=0;a+3<n.count;a+=4){let l=a*3,o=0,c=0,h=0,d=1/0,u=-1/0;for(let m=l;m<l+12;m+=3)o+=r[m],c+=r[m+1],h+=r[m+2],d=Math.min(d,r[m+1]),u=Math.max(u,r[m+1]);if(u-d<.17||u-d>12)continue;let f=Math.floor(.07*(o+h)),p=Math.floor(.062*c),x=Math.sin(f*183.31+p*7.612+t*37.13)*5597.31,g=x-Math.floor(x);if(!(g<.614))for(let m=0;m<4;m++){let y=(r[l+m*3+1]-d)/(u-d);i[a+m]=Math.round(138+71*(g-.614)*2.5+44*y)}}}e.setAttribute("homeBH",new Ft(i,1,!0))}var PM=`
 if(paneBH>.01&&(climateBH.x+climateBH.y)>.02 && optionsBH.w<=0.){
   vec3 paneNormal=inverseTransformDirection(normal,viewMatrix);
   float wallBH=1.-smoothstep(.15,.69,abs(paneNormal.y));
   float glowBH=paneBH*wallBH*(.43*climateBH.x+.97*climateBH.y);
   vec3 lightBH=mix(vec3(.93,.52,.172),vec3(.91,.809,.615),smoothstep(.65,.96,paneBH));
   outgoingLight=mix(outgoingLight,lightBH,.83*glowBH);
 }
`,LM=`
 if(optionsBH.w<=0.){
   vec3 tintBH=vec3(1.)-climateBH.x*vec3(.066,.359,.542)-climateBH.y*vec3(.91,.819,.664);
   outgoingLight*=tintBH*(1.-.38*climateBH.z-.19*climateBH.w);
 }
`,DM=`
 if(climateBH.z>.5&&optionsBH.w<=0.){
   float slopeBH=clamp(inverseTransformDirection(normal,viewMatrix).y,0.,1.);
   float wetBH=smoothstep(.91,.996,slopeBH);
   float grazingBH=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.);
   vec3 glintBH=vec3(.41,.5,.59)*(1.-.76*climateBH.y);
   vec2 waterBH=posBH.xz;
   float puddleBH=sin(dot(waterBH,vec2(.76,.23))+.73*sin(waterBH.y*1.82))+sin(waterBH.y*1.02-waterBH.x*.485);
   float patchBH=.42+.56*smoothstep(.36,1.24,puddleBH);
   outgoingLight=mix(outgoingLight,outgoingLight*.76+glintBH*(.014+pow(grazingBH,2.31)*.38*patchBH),wetBH);
 }
`;function Gd(s,t,e=0){if(s.userData.swEffects)return;s.userData.swEffects=!0,t.shaders.add(s),s.map&&(s.map.anisotropy=Math.min(4,t.renderer.capabilities.getMaxAnisotropy())),s.name==="shade"&&(s.depthWrite=!1,s.polygonOffset=!0,s.polygonOffsetFactor=-1,s.polygonOffsetUnits=-1,s.forceSinglePass=!0),["clear","mint","thin","mist"].includes(s.name)&&(s.depthWrite=!1,s.forceSinglePass=!0),["tree","leaflet","spray","leaf","blades"].includes(s.name)&&(s.forceSinglePass=!0,s.shadowSide=xe),s.isMeshStandardMaterial&&s.name&&!s.name.startsWith("game")&&rg(s,t.sky);let n=s.customProgramCacheKey(),i=s.onBeforeCompile,r=["tree","leaflet","bark","blades"].includes(s.name),a=s.isMeshStandardMaterial&&["glass","clear","mint"].includes(s.name),l=s.isMeshStandardMaterial&&/^(paving|road|stone|tile|bricks)(?:_AO)?$/.test(s.name);s.customProgramCacheKey=()=>n+"-sw25-"+(r?"C":a?"G":l?"W":"N")+(t.lean?"lite":"full"),s.onBeforeCompile=function(o,c){t.lean&&s.isMeshStandardMaterial?ag(o,s):i.call(this,o,c),o.uniforms.originBH=t.holeValue,o.uniforms.optionsBH=t.flags,o.uniforms.drainBH=t.drain,o.uniforms.climateBH=t.climate,o.uniforms.windBH=t.wind,o.vertexShader=`uniform vec2 windBH;uniform vec4 originBH;uniform vec4 optionsBH;varying vec3 posBH;
`+o.vertexShader.replace("#include <project_vertex>",`vec4 vertexBH=vec4(transformed,1.);
#ifdef USE_INSTANCING
 vertexBH=instanceMatrix*vertexBH;
#endif
posBH=(modelMatrix*vertexBH).xyz;
#include <project_vertex>
`+(r&&!t.lean?IM:"")+`if(optionsBH.z>111.){
vec3 dp=posBH-originBH.xyz;float rr=length(dp.xz);float radius=originBH.w;
float u=(1.-smoothstep(radius*.96,radius*1.65+44.,rr))*smoothstep(160.,610.,radius);
float angle=u*u*.17;float cs=cos(angle),sn=sin(angle);
dp.xz=mat2(cs,sn,-sn,cs)*dp.xz*(1.-u*.093);
dp.y+=(.042*sin(3.14159*u)-.158*u*u)*min(950.,radius);
posBH=originBH.xyz+dp;mvPosition=viewMatrix*vec4(posBH,1.);gl_Position=projectionMatrix*mvPosition;
}
`),a&&(o.vertexShader=`attribute float homeBH;varying float paneBH;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
paneBH=homeBH;`),o.fragmentShader=`varying float paneBH;
`+o.fragmentShader);let h=(t.lean?LM:"")+(a?PM:l&&!t.lean?DM:"");h&&(o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",h+`
#include <opaque_fragment>`)),o.fragmentShader=`uniform vec4 climateBH;uniform float drainBH;varying vec3 posBH;
uniform vec4 originBH;uniform vec4 optionsBH;
`+o.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float br=originBH.w;vec3 bp=posBH-originBH.xyz;float hr=length(bp.xz);
if(optionsBH.x>0. && posBH.y>optionsBH.x)discard;
if(optionsBH.w>0. && posBH.y<optionsBH.w)discard;
if(br>0. && hr<br*1.014 && bp.y<.048+br*.235+optionsBH.z)discard;
if(optionsBH.y>.5 && bp.y>max(.12,br*.21)){
vec3 way=cameraPosition-originBH.xyz;float span=max(.01,length(way));vec3 along=way/span;float proj=dot(bp,along);float rView=max(max(.29,br*1.36),min(span*.13,1.65));
float occl=1.-smoothstep(rView*.61,rView*1.26,length(bp-along*proj));
if(proj>max(.12,br*.19)&&proj<span&&fract(dot(floor(gl_FragCoord.xy),vec2(.75488,.56984)))<occl)discard;}
`)},s.needsUpdate=!0}function wg(s,t,e){Tg(s,e);let n=s.material;Gd(n,t),s.castShadow=!["shade","clear","thin","mist","lake","pool","glass"].includes(n.name),s.receiveShadow=!["shade","clear","thin","mist"].includes(n.name)}var NM=new Set([...th,77,78,79,80,90]);var rh=class{constructor(t,e){this.canvas=t,this.opts=e,this.shaders=new Set,this.lean=!1,this.slow=0,this.good=0,this.gap=0;let n=this.renderer=new Cc({canvas:t,antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.outputColorSpace=Ie,n.shadowMap.enabled=!!e.shadow,n.shadowMap.type=Zs,n.shadowMap.autoUpdate=!1,n.info.autoReset=!0,this.scene=new Ca,this.cam=new Ge(52,1,.045,1450),this.haze=new pt(14281460),this.normalFog=this.scene.fog=new Ea(this.haze,.00185),this.farFog=new Ra(13032673,314,703),this.skyDir=new D(.68,1,.45).normalize(),this.sun=new Ys(16773075,3.04),this.hemi=new Xa(15857663,16310217,1.96);let i=this.sun;i.castShadow=!0,i.shadow.mapSize.set(1536,1536),i.shadow.camera.near=.25,i.shadow.camera.far=830,i.shadow.bias=-17e-5,i.shadow.normalBias=.025,this.scene.add(this.hemi,i,i.target),this.holeValue={value:new Xt(0,0,0,0)},this.flags={value:new Xt(0,0,0,0)},this.treeMap=new Map,this.parts=new Map,this.statics=[],this.byId=new Map,this.groups=new Map,this.list=[],this.moving=new Set,this.chunks=new Map,this.templ=new Map,this.active=new Set,this.vortex=new Jc(this.scene),this.puffs=new $c(this.scene),this.feast=new Yc(this),this.drain={value:0},this.climate={value:new Xt(0,0,0,0)},this.wind={value:new Nt},this.scheduled=!0,this.shadowCenter=new D(1e5,1e5,1e5),this.lastShadow=0,this.lastAngle=-1,this.prevStage=-5,this.smRadius=0,this.sunPos=new D,this.jet=og(this.scene),this.waymarks=jm(this),this.setSize()}setSize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight,n=(this.opts.ratio||1)*(this.opts.auto&&this.liveScale||1);this.renderer.setPixelRatio(Math.min(Math.min(devicePixelRatio||1,1.75),Math.sqrt(186e4/(t*e)))*n),this.renderer.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}setLean(t){if(this.lean!==t){this.lean=t;for(let e of this.shaders)e.needsUpdate=!0;this.scheduled=!0}}resetTuning(){this.slow=this.good=this.frameTime=this.steps=0,this.liveScale=1,this.setLean(!1),this.setSize()}adapt(t){if(!this.opts.auto||t<=0||this.gap>0){this.gap=Math.max(0,this.gap-1);return}let e=Math.min(.28,t);this.slow=e>.079?this.slow+1:Math.max(0,this.slow-2),this.frameTime=(this.frameTime||0)+e,this.steps=(this.steps||0)+1;let n=this.slow>=5;if(!n&&(this.frameTime<1.35||this.steps<12))return;let i=this.frameTime*1e3/this.steps;n=n||i>79,this.frameTime=0,this.steps=0,this.slow=0;let r=this.liveScale||1,a=this.lean;n&&(a=!0),this.good=i<24&&r>=.9?this.good+1:0,this.good>2&&(a=!1,this.good=0);let l=Math.min(1,(a?.48:.65)/this.opts.ratio),o=tt(n?r*Math.sqrt(34/Math.max(60,i)):i>58?r-.17:i>46?r-.1:i<30?r+.105:r,l,1);this.lean!==a&&(this.setLean(a),this.gap=3),Math.abs(o-r)>.021&&(this.liveScale=o,this.setSize(),this.gap=3)}async load(t){let e=await pf(t);t(76,"\u94FA\u5F00\u6821\u56ED"),await xo();let[n,i,r,a,l,o,c,h]=await Promise.all([e("campus"),sg(this.scene,e,this.skyDir,this.haze,{time:0}),e("plants"),e("horizon"),e("geo"),e("heights"),e("floors"),e("levels")]);this.sky=i,i.update(),this.geo=JSON.parse(new TextDecoder().decode(l)),t(78,"\u94FA\u8BBE\u9053\u8DEF\u548C\u6E56\u5CB8"),await xo();let d=await mf(new mo,n),u=JSON.parse(new TextDecoder().decode(r));t(86,"\u8212\u5C55\u6821\u56ED\u91CC\u7684\u6811\u51A0"),await xo();for(let f of[...d.scene.children]){let p=f.userData.index0??parseInt(f.name.slice(1));if(u[p]){this.template("orig"+p,f);continue}this.parts.set(p,f),f.traverse(x=>{x.isMesh&&(wg(x,this,p),x.geometry.boundingSphere||x.geometry.computeBoundingSphere(),this.statics.push({m:x,id:p,s:x.geometry.boundingSphere,near:x.geometry,far:this.geo.slices[p+"_"+x.material.name]?x.geometry:_g(x,p),cast:x.castShadow}))}),this.scene.add(f)}this.horizon=(await new mo().parseAsync(a,"")).scene,this.horizon.traverse(f=>{f.isMesh&&(f.isInstancedMesh?f.visible=!1:(Tg(f),Gd(f.material,this),f.castShadow=!1,f.receiveShadow=!1))}),this.scene.add(this.horizon),xg(this,h),this.seed=u,this.space=new eh(this,this.geo,o,c),cg(this),t(92,"\u68C0\u67E5\u56FE\u4E66\u9986\u4E94\u5C42\u901A\u8DEF"),await xo(),Mg(this),this.weather=new Gc(this),hg(this),this.aerial=ug(this),this.seed=null,this.compileBatches(),this.scene.updateMatrixWorld(!0),this.camera({x:910,y:1.65,z:326,yaw:1.525,tilt:-.03,fov:55,range:10}),this.lastS=-10,t(97,"\u51C6\u5907\u7B2C\u4E00\u53E3"),await xo()}template(t,e){let n=[];e.updateMatrixWorld(!0),e.traverse(i=>{i.isMesh&&n.push({geo:i.geometry,mat:i.material,orig:i.matrixWorld.clone()})}),this.templ.set(t,n)}put(t,e,n,i,r,a,l,o=0,c=1,h={}){if(!this.templ.has(e))throw Error("Unknown model "+e);if(this.byId.has(t))throw Error("Duplicate "+t);Ts.position.set(r,a,l),Ts.quaternion.identity(),Array.isArray(o)?Ts.quaternion.fromArray(o):Ts.rotation.y=o,Array.isArray(c)?Ts.scale.fromArray(c):Ts.scale.setScalar(c),Ts.updateMatrix();let d={id:t,floor:-1,type:i,x:r,y:a,z:l,model:e,base:Ts.matrix.clone(),height:1,range:62,diam:.5,state:0,age:0,aux:!1,...h};return this.byId.set(t,d),this.groups.has(e)||this.groups.set(e,{items:[],pieces:[],key:e}),this.groups.get(e).items.push(d),d}compileBatches(){let t=this.list.reduce((e,n)=>e+(n.src>=368&&n.type==="tree"?1:0),0);this.stems=new cn(new Hi(.014,.033,.742,5,1,!0).translate(0,.29,0),new fs({name:"game-stems",color:5981234}),t),this.stems.instanceMatrix.setUsage(qe),this.stems.visible=!1,this.stems.count=0,this.stems.frustumCulled=!1,Gd(this.stems.material,this),this.scene.add(this.stems),this.facades=this.giants.filter(e=>e.type==="building"&&e.bbox),this.revealed=new Set;for(let e of this.groups.values()){let n=this.templ.get(e.key),i=e.items.length;e.detail=yg(e.key),e.light=[];let r=(a,l,o)=>{let c=new cn(l,o.mat,i);c.instanceMatrix.setUsage(qe),c.count=0,c.frustumCulled=!1,c.visible=!1,wg(c,this),this.scene.add(c),a.push({m:c,origin:o.orig,identity:o.orig.equals(new St)})};for(let a of n)if(r(e.pieces,a.geo,a),Number.isFinite(e.detail)){let l=vg(a.geo,+e.key.slice(4),a.mat.name);l&&r(e.light,l,a)}}}sync(t){this.active.clear(),this.weather.reset(this);for(let e of this.list){let n=t.has(e.order)||e.parent&&t.has(e.parent.order),i=n?2:0;e.slices&&i!==e.state&&this.cut(e,n,!1),e.state=i,e.age=0,e.chunk&&(e.chunk.visible=!1)}for(let[e,n]of this.parts)n.matrixAutoUpdate=!0,n.matrix.identity(),n.position.set(0,0,0),n.quaternion.identity(),n.scale.setScalar(1),n.visible=!this.owners.get(e)?.state,n.matrixWorldNeedsUpdate=!0;this.puffs.points.length=0,this.scheduled=!0}cut(t,e,n){for(let{g:i,index:r,start:a,n:l}of t.slices)e?i.index.array.fill(0,a,a+l):i.index.array.set(r.array.subarray(a,a+l),a),i.index.addUpdateRange(a,l),i.index.needsUpdate=!0;if(n&&!t.chunk){let i=new Pe;i.matrixAutoUpdate=!1;for(let{g:r,m:a,index:l,start:o,n:c}of t.slices){let h=new kt;h.attributes=r.attributes,h.setIndex(l),h.setDrawRange(o,c);let d=new te(h,a.material);d.frustumCulled=!1,d.receiveShadow=!0,d.matrixAutoUpdate=!1,i.add(d)}t.chunk=i,this.scene.add(i)}t.chunk&&(t.chunk.visible=n)}take(t,e=!1){if(t.state=e?2:1,t.slices&&this.cut(t,!0,!e),e||this.active.add(t),t.children)for(let n of t.children)n.state||this.take(n,!0);if(e&&t.ids)for(let n of t.ids)this.parts.get(n).visible=!1}finish(t){if(t.state=2,this.active.delete(t),t.chunk&&(t.chunk.visible=!1),t.ids)for(let e of t.ids)this.parts.get(e).visible=!1;this.scheduled=!0}impact(t,e){Ym(t,e,this.parts,this.geo.bounds,this.opts.calm)}camera(t){let e=this.cam;e.position.set(t.x,t.y,t.z),e.rotation.set(-t.tilt,t.yaw,0,"YXZ"),e.fov=t.fov,e.near=Math.max(.025,Math.min(7,t.range*.007)),e.far=Math.max(1320,t.range*2.8+650),e.updateProjectionMatrix(),e.updateMatrixWorld()}animateObj(t,e,n){return qm(t,e,n,this.opts.calm)}showItems(t){let e=this.cam,n=t.range>65,i=t.range>180,r=this.lean&&!t.atlas&&!t.splash,a=t.atlas?2650:t.splash?223:t.low||t.tour||this.levelView?Math.max(r?94:134,t.range*(r?1.8:2.1)):tt(t.range*2.12+10,14,r?440:550),l=t.floor,o=t.range>91||t.atlas,c=0,h=this.levelView&&t.range<142;for(let d of this.groups.values()){let u=0,f=0;if(l===d.items[0].floor||d.items[0].floor>=0&&l>=0)for(let p of d.items){if(p.state===2||p.floor!==l||(t.tour||t.atlas)&&p.src==null||t.splash&&p.type==="delivery"||!p.state&&!t.fly&&!t.atlas&&!t.splash&&!t.ending&&!t.eye&&this.chaseHide?.has(p))continue;let x=p.x-t.x,g=p.z-t.z,m=x*x+g*g,y=Math.min(p.type==="delivery"?Math.max(42,a):a,p.range);if(p.src>=368&&i&&(y=t.atlas?2450:Math.min(r?495:605,a)),p.state!==1&&m>y*y||(p.src>=356&&p.src<=367||p.src<23)&&n)continue;if(p.src>=368&&p.state===0&&!t.fly&&!n){let w=p.x-e.position.x,A=p.z-e.position.z;if(w*w+A*A<Math.min(8,p.height**2*.088)&&p.height+p.y>e.position.y-1.1)continue}if(!p.state&&(Hd.center.set(p.x,p.y+p.height*.52,p.z),Hd.radius=Math.max(.31,p.height*.84,p.diam*.81),!sh.intersectsSphere(Hd)||p.height<1.35&&!p.src&&p.type!=="delivery"&&m>Math.max(10,t.range*1.05+6)**2))continue;let M=p.state===1?this.animateObj(p,Sg,t):p.base,_=!t.splash&&Number.isFinite(d.detail)&&!p.state&&(o||m>d.detail*d.detail*(r?.6:1));_&&h&&p.src>=368&&p.type==="tree"&&this.stems.setMatrixAt(c++,M);let b=_?f++:u++;for(let{m:w,origin:A,identity:v}of _?d.light:d.pieces)w.setMatrixAt(b,v?M:RM.multiplyMatrices(M,A))}for(let p=0;p<2;p++){let x=p?f:u;for(let{m:g}of p?d.light:d.pieces)g.visible=x>0,g.count=x,g.castShadow=g.visible&&!o&&(!p||t.splash||t.atlas)&&!["shade","glass"].includes(g.material.name),x&&(g.instanceMatrix.clearUpdateRanges(),g.instanceMatrix.addUpdateRange(0,x*16),g.instanceMatrix.needsUpdate=!0)}}if(this.stems.count=c,this.stems.visible=c>0,c){let d=this.stems.instanceMatrix;d.clearUpdateRanges(),d.addUpdateRange(0,c*16),d.needsUpdate=!0}}lighting(t){let e=this.renderer,n=this.sun,i=n.shadow.camera;e.shadowMap.enabled=!!this.opts.shadow&&!this.lean;let r=t.floor>=0,a=t.splash?58:r?21:Math.max(9,Math.min(285,t.range*1.22+5)),l=2.6*a+98;t.atlas&&(a=1140,l=2350),this.sunPos.set(t.x,t.h,t.z),(this.prevStage!==t.floor||this.shadowCenter.distanceToSquared(this.sunPos)>(a*.17)**2||Math.abs(a-this.smRadius)>a*.13||this.scheduled||this.active.size>0)&&(t.t-this.lastShadow>(t.range>116?.55:.12)||this.prevStage!==t.floor||this.scheduled)&&(this.shadowCenter.copy(this.sunPos),this.smRadius=a,n.position.copy(this.skyDir).multiplyScalar(l).add(this.sunPos),n.target.position.copy(this.sunPos),i.left=-a,i.right=a,i.top=a,i.bottom=-a,i.far=l+a*2,i.near=Math.max(.2,l-a*2-50),i.updateProjectionMatrix(),n.shadow.normalBias=a>.1?tt(.0012*a,.004,.24):.024,n.updateMatrixWorld(),n.target.updateMatrixWorld(),e.shadowMap.needsUpdate=!0,this.lastShadow=t.t,this.prevStage=t.floor,this.scheduled=!1)}draw(t,e=.016){let n=t.floor>=0,i=t.floor,r=n?this.space.lib.heights[t.floor]:0;this.levelView=!n&&!t.atlas&&!t.splash&&!t.ending&&t.pose?.tilt<.336,this.horizon.visible=!n&&!t.atlas&&!t.ending&&(t.range>47||t.low||t.fly||t.tour||this.levelView||EM(this.geo.boundary,t.x,t.z,66+t.range*2.6)),t.atlas||this.camera(t.pose),this.sky.m.position.copy(this.cam.position),this.sky.m.visible=!t.atlas,this.sky.uniforms.waveClock.value=t.t,this.sky.uniforms.birdBlend.value=t.cosmos||0,this.scene.fog=t.atlas?null:this.normalFog,this.normalFog.density=n?.005:t.splash?.0018:tt(1/(465+t.range*2.8),21e-5,.0022),this.weather.draw(this,t,e);let a=e*this.weather.rate;this.holeValue.value.set(t.x,t.h+.001,t.z,t.r);let l=n&&(t.low||t.tour)&&t.pose.y<r+3.7,o=n&&!l?r+3.71:0;if(this.flags.value.set(o,t.r>.001&&!t.splash&&!t.fly&&!t.atlas&&!t.tour&&!t.eye&&!t.ending?1:0,t.ending?this.opts.calm?109:120:n?.006:.062,n?r-.165:0),this.drain.value=0,!this.opts.calm&&!t.ending&&!t.tour&&t.r>0)for(let f of this.active)f.type==="water"&&(this.drain.value=Math.max(this.drain.value,Math.sin(tt(f.age/f.duration)*Math.PI)));this.vortex.draw(t.x,t.h,t.z,t.r,a,t.boost,t.pulse,this.opts.calm,t,t.skin||this.opts.skin,this.drain.value),this.feast.draw(this,t),this.puffs.draw(a);let c=this.cam;sh.setFromProjectionMatrix(CM.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));let h=t.atlas?4250:t.splash?365:t.tour||t.low||this.levelView?Math.max(this.lean?196:253,t.range*2.3):t.fly?555:Math.min(3600,Math.max(35,t.range*2.5)),d=t.range>174&&!t.atlas&&!n,u=this.levelView&&!d;if(this.revealed.clear(),u){let f=c.position,p=h+(this.lean?13:30);for(let x of this.facades){let g=x.bbox;Math.max(g[0]-f.x,f.x-g[3],0)**2+Math.max(g[2]-f.z,f.z-g[5],0)**2<p**2&&this.revealed.add(x)}}this.aerial(d,sh,t.range,t.ending);for(let{id:f,m:p,s:x,near:g,far:m,cast:y,tiles:M,baked:_}of this.statics){let b=this.owners.get(f),w=b?.state!==2,A=b?.state===1;if(d&&!A&&(_||f>=334&&f<=337&&p.material.name==="plain_AO"||f===336)){p.visible=!1;continue}let v=x.center.distanceTo(c.position)-x.radius;w&&n?(w=f>=55&&f<=90,w&&th.includes(f)&&f!==th[i]&&(w=!1),w&&i!==1&&(f===78||f===90)&&(w=!1),w&&!l&&zd.includes(f)&&zd.indexOf(f)>i&&(w=!1),w&&i===0&&f>=69&&f<=80&&(w=!1)):w&&!A&&(w=u&&b?.type==="building"?this.revealed.has(b):v<h,NM.has(f)&&(w=!1),(f===4||f===6||f===8)&&(v>83||t.atlas)&&(w=!1),t.range>240&&[3,101,105,341,353,354].includes(f)&&(w=!1));let T=!n&&(v>(this.lean?46:73)||t.range>(this.lean?86:102)||t.atlas)&&!A;if((f===4||f===6||f===8)&&(T=v>2.15||t.range>12),T&&!m&&(w=!1),w&&n&&(x.center.y+x.radius<r-.22||o&&x.center.y-x.radius>o)&&(w=!1),w){let P=M&&!A&&!t.atlas&&!(f===393&&t.range>80)&&(!T||t.range<156||m===g&&t.range<342)?M(sh,c.position,f>=393?3800:n?111:u&&b?.type==="building"?h+165:h,n?r-.2:-100,o||200):T?m:g;if(!P){p.visible=!1;continue}p.geometry=P,p.castShadow=y&&(t.atlas||!T&&v<80),p.visible=!0}else p.visible=!1}for(let f of this.active)f.ids?this.impact(f,t):f.chunk&&(f.chunk.matrix.copy(this.animateObj(f,Sg,t)),f.chunk.matrixWorldNeedsUpdate=!0,f.chunk.visible=t.floor===f.floor);this.showItems(t),this.lighting(t),this.jet(this.cam,this.weather.clock,!n&&!t.ending&&!this.owners.get(3)?.state,t.range,this.canvas.height,this.weather.state.dusk),this.waymarks(t),this.renderer.render(this.scene,this.cam)}};var Ag={sound:!0,auto:!0,labels:!0,shadow:!0,ratio:1,calm:matchMedia("(prefers-reduced-motion:reduce)").matches,follow:!0,camera:"follow",turnSpeed:1,lookSpeed:1,ambient:!0,sky:"day",weather:"clear",skill:"burst",skin:"solar",scenery:!0,difficulty:"easy",drama:!0},or="bite-swust.v3.web.",lr=or+"options";var yo=230,ah=new D,oh=new Map;function _o(s,t=null){try{return JSON.parse(oh.has(s)?oh.get(s):localStorage.getItem(s))??t}catch{return t}}function As(s,t){let e=JSON.stringify(t);try{return t===null?localStorage.removeItem(s):localStorage.setItem(s,e),oh.delete(s),!0}catch{return oh.set(s,e),!1}}function vo(s="free"){let t=_o(or+s);return t?.version!==3||t.finished||Ps(s)||t.mode!==s||!Array.isArray(t.gone)||!Number.isFinite(t.position?.x)||!Number.isFinite(t.energy)?null:t}function UM(){let s=_o(or+"archive",{});return bf(s)}var BM=s=>({version:3,mode:s,energy:(s==="sandbox"?8:.16)**2,diameter:s==="sandbox"?8:.16,gone:[],count:{},total:0,large:0,score:0,best:0,time:0,position:null,target:null,finished:!1});function Wd(s,t,e,n){let i=Math.atan2(Math.sin(t.yaw-s.yaw),Math.cos(t.yaw-s.yaw));return{x:se(s.x,t.x,e),z:se(s.z,t.z,e),y:se(s.y,t.y,e)+n,tilt:se(s.tilt,t.tilt,e),yaw:s.yaw+i*e,fov:se(s.fov,t.fov,e),range:se(s.range,t.range,e)+n}}var kM={road:13,tiny:.0165,blossom:.0175,grass:.0185,fern:.025,pot:.023,bush:.082,ball:.118,bag:.18,cone:.178,bench:1.4,car:6.7,bike:1.63,tree:8.4,lamp:3.7,sign:2.56,book:.078,chair:.45,shelf:3.2,desk:1.28,panel:1.36,cart:.79,delivery:2.3,seat:.24,plot:2.4,vent:2.05},FM=s=>s.name||oa[s.type],lh=class{constructor(t,e,n,i){Object.assign(this,{w:t,ui:e,foley:n,opts:i}),this.clock=0,this.playing=!1,this.input={x:0,z:0},this.chase=new Bc(this),this.book=UM(),this.guide=new Fc(t.space),this.adventure=new Do(this),this.home()}get tour(){return No(this.run?.mode)||this.preview}get locked(){return Ps(this.run?.mode)}get sandbox(){return this.run?.mode==="sandbox"}get indoor(){return this.floor>=0}get maxSize(){return this.sandbox?320:Math.min(320,Math.sqrt(this.run.energy))}get ceiling(){return this.indoor?Math.min(4.8,this.maxSize):this.maxSize}get goal(){return this.run?.target||null}get endAllowed(){return!this.locked&&!this.indoor&&!this.tour&&this.targetD>=yo-.01}get nearLibrary(){return!this.locked&&!this.indoor&&!this.w.owners.get(55)?.state&&Math.abs(this.p.x-531)<58&&this.p.z>85&&this.p.z<215}home(){this.arena?.dispose(),this.arena=null,this.tempSkin=null,this.tempSkill=null,this.run=null,this.paused=!1,this.phase="home",this.playing=!1,this.preview=!1,this.floor=-1,this.homeTime=0,this.w.resetTuning(),this.input.lock?.(),this.w.sync(new Set),this.ui.home(vo(),this.book),this.foley.rest(),this.tickHome(.016)}tickHome(t){this.homeTime+=t;let e=this.opts.calm?0:Math.sin(this.homeTime*.245),n=this.w.cam.aspect<1.06,i=n?{x:917.6,y:2.66,z:326.46,yaw:1.53+e*.006,tilt:.071,fov:50,range:12}:{x:916.24+e*.17,y:2.95,z:326.33+e*.32,yaw:1.777+e*.011,tilt:.139,fov:49,range:12},r=n?908.05:907.36,a=n?326.41:324.81,l={floor:-1,t:this.clock,splash:!0,x:r,h:.015,z:a,r:n?1.14:1.82,range:12,pose:i,boost:!1,pulse:.12};this.lastPose=i,this.w.draw(l,t)}start(t="free",e=!1,n=null){this.arena?.dispose(),this.arena=null,this.tempSkin=null,this.ui.close(),this.paused=!1,this.phase="play",this.playing=!0,this.zone=0,this.bigKick=0;let i=e?null:n||vo(t),r=this.run=i||BM(t);if(tr(t)&&(r.diameter=ji,r.energy=ji**2),this.preview=!No(t)&&!this.locked&&!!r.preview,this.gone=new Set(r.gone),this.w.sync(this.preview?new Set:this.gone),this.labelOverride=null,this.returnPos=r.returnPos,this.foley.start(),this.foley.wind(0),this.floor=r.position?.floor??-1,this.zone=r.position?.zone??0,this.outdoorD=r.outer||0,this.targetD=tt(r.diameter,.16,this.ceiling),this.d=this.targetD,this.maxed=r.maxed??!this.sandbox,this.streak=0,this.vx=0,this.vz=0,this.hold=!1,this.pulse=0,this.insideTime=0,this.busy=0,this.failedSave=!1,this.saveTick=0,this.lastMeal=-100,this.lastPop=-100,this.lastAlert=-100,this.lastDiscovery=-100,this.checkAt=0,this.hint=null,this.candidate=null,this.scanAt=0,this.moveTime=0,this.lastD=this.d,this.where="",this.route="",this.lastPlace=null,this.near=null,this.localLabel="",this.adventure.start(),this.tempSkill=null,i&&!this.locked)for(let c of r.visiting||[])this.adventure.activeVisits.add(c);tr(t)&&(this.arena=new Nc(this,{difficulty:this.opts.difficulty})),this.input.lock(),this.ui.begin(this);let a=Ue.get("gate"),l=this.arena?.spawn||r.position;this.indoor&&(!this.w.space.lib.valid(this.floor,l.x,l.z)||this.w.owners.get(55).state)&&(this.floor=-1);let o=this.indoor?{x:l.x,z:l.z,h:this.w.space.lib.heights[this.floor]}:this.w.space.safe(l?.x??a.x,l?.z??a.z,this.tour?0:this.targetD);this.place(o||this.w.space.safe(a.x,a.z),l?.yaw??a.yaw,tt(l?.view??(this.tour?1:0),0,this.tour?2:1)),!i&&t==="free"&&!this.opts.calm&&(this.intro={pose:this.lastPose,t:0}),this.preview&&this.ui.toast("\u539F\u8C8C\u6F2B\u6E38","\u5DF2\u6682\u505C\u541E\u566C\uFF0C\u70B9\u300C\u56DE\u6E38\u620F\u300D\u53EF\u7EE7\u7EED\u8FD9\u4E00\u5C40",3100),!i&&t==="sandbox"&&this.ui.toast("\u6C99\u76D2\u5DF2\u5F00\u542F","\u7528\u4E0B\u65B9\u6ED1\u6746\u8C03\u6574\u76F4\u5F84\uFF0C\u6253\u5F00\u624B\u518C\u53EF\u8BD5\u7528\u5168\u90E8\u6280\u80FD",3200),!i&&t==="tour"&&this.ui.toast("\u6821\u56ED\u6F2B\u6E38","\u6CA1\u6709\u541E\u566C\uFF0C\u653E\u5FC3\u9760\u8FD1\u3002\u5207\u6362\u89C6\u89D2\u53EF\u4EE5\u8D34\u5730\u89C2\u5BDF\u3002",3100),this.record(),this.draw(0),t==="welcome"||t==="hunt"?this.ui.plus.quest():this.arena?this.ui.toast(hi[t]+"\u3000\xB7\u3000\u957F\u6309\u5438\u529B\u952E\u62A2\u5148\u6210\u957F","\u9752\u8272\u5F27\u7EBF\u8868\u793A\u53EF\u541E\uFF0C\u9047\u5230\u7EA2\u8272\u5C16\u89D2\u53CA\u65F6\u8EB2\u5F00",3e3):t==="race"&&this.ui.toast("\u4E94\u5206\u949F\u6311\u6218","\u6CBF\u8DEF\u8FDE\u541E\u62FF\u9AD8\u5206\uFF0C\u6309\u4F4F\u5438\u529B\u952E\u541E\u4E0B\u697C\u5B87",2600)}finishChallenge(t){this.input.lock(),this.foley.rest(),t.stored=this.saveBook(),this.locked||As(or+this.run.mode,null),this.paused=!0,this.phase="won",this.playing=!1,this.ui.plus.end(t)}place(t,e,n=0,i=null){this.vista=null,this.p={x:t.x,h:t.h,z:t.z},this.resetYaw=e,this.yaw=e,this.tilt=0,this.zoom=1,this.view=n,this.aim={...this.p},this.opts.camera==="map"&&(this.view=0),this.intro=null,this.blend=null,this.highlight=null,this.vx=this.vz=0,this.hold=!1,this.streak=0,this.lastName="",this.lastMeal=this.clock,this.scanAt=-1,this.hint=this.candidate=null,this.checkAt=0,this.moveTime=0,this.w.scheduled=!0,this.lastPlace=null,this.grace=.44,this.input.lock(),this.chase.reset(),this.range=this.cameraDistance(),this.guide.clear(),this.locate(!0,i),this.ui.view(this)}record(){if(!this.playing||!this.run||this.phase!=="play")return;if(this.locked){this.saveTick=0,this.saveBook();return}let t=this.p,e=this.run;e.cooldown=this.adventure.cooldown,e.visiting=[...this.adventure.activeVisits];let n=this.adventure.running;e.effect=n?{id:n.id,left:n.left}:null,e.position={x:t.x,z:t.z,floor:this.floor,yaw:this.yaw,view:this.view,zone:this.zone},e.gone=Array.from(this.gone),e.diameter=this.targetD,e.maxed=this.maxed,e.preview=this.preview,e.outer=this.outdoorD,e.returnPos=this.returnPos;let i=As(or+e.mode,e);!i&&!this.failedSave&&this.ui.flash("\u6D4F\u89C8\u5668\u65E0\u6CD5\u5199\u5165\u672C\u5730\u5B58\u6863\uFF0C\u8BF7\u5141\u8BB8\u672C\u5730\u5B58\u50A8"),this.failedSave=!i,this.saveBook(),this.saveTick=0}saveBook(){return this.bookFailed=!As(or+"archive",this.book),!this.bookFailed}pause(t=!0){!this.playing||this.phase!=="play"||(this.paused=!0,this.input.lock(),this.foley.rest(),this.record(),t&&this.ui.pause(this))}resume(){this.ui.close(),this.paused=!1,this.input.lock(),this.w.scheduled=!0}settle(){for(let t of this.w.active)this.w.finish(t);this.w.puffs.points.length=0}power(t){this.hold=t,t&&this.forceReady()}forceReady(){this.grace=0,this.intro&&(this.intro.t=Math.max(.82,this.intro.t))}setDiameter(t,e=!1){if(this.tour||this.locked)return;let n=this.targetD;if(this.maxed=!this.sandbox&&(t>=this.ceiling-.001||e),this.targetD=tt(t,.16,this.ceiling),this.targetD<n&&!this.indoor&&!this.w.space.allowed(this.p.x,this.p.z,this.targetD)){let i=this.w.space.safe(this.p.x,this.p.z,this.targetD);i&&this.place(i,this.yaw,this.view)}Math.abs(this.targetD-n)>.01&&(this.grace=.29),this.scanAt=0,this.ui.view(this)}resize(t){this.tour||this.locked||(this.setDiameter(t===0?this.ceiling:t>0?this.targetD*1.66:this.targetD/1.66,t===0),this.tour||this.ui.flash("\u76F4\u5F84 "+En(this.targetD)+(this.targetD<this.ceiling?"    \u53EF\u6062\u590D\u81F3 "+En(this.ceiling):"")))}togglePreview(){if(No(this.run.mode)||this.locked||this.phase!=="play")return;this.preview&&this.indoor&&this.gone.has(this.w.owners.get(55).order)&&this.leave(),this.labelOverride=null,this.preview=!this.preview,this.settle(),this.w.sync(this.preview?new Set:this.gone);let t=this.indoor?this.p:this.w.space.safe(this.p.x,this.p.z,this.tour?0:this.targetD);this.place(t||this.p,this.yaw,this.preview?1:0),this.ui.toast(this.preview?"\u539F\u8C8C\u6F2B\u6E38":"\u7EE7\u7EED\u541E\u566C",this.preview?"\u541E\u566C\u5DF2\u6682\u505C\uFF0C\u8DB3\u8FF9\u4F1A\u7EE7\u7EED\u4FDD\u5B58":"\u5DF2\u6062\u590D\u8FD9\u4E00\u5C40\u7684\u6821\u56ED\u72B6\u6001",2100),this.ui.view(this),this.record()}toggleLabels(){this.labelOverride=!(this.labelOverride??(this.tour&&this.opts.labels)),this.ui.flash(this.labelOverride?"\u9644\u8FD1\u5730\u6807\u5DF2\u663E\u793A":"\u5DF2\u6536\u8D77\u5730\u6807")}releaseView(){this.vista&&(!this.opts.calm&&this.lastPose&&(this.blend={from:this.lastPose,t:0,dur:.85}),this.vista=null,this.zoom=1,this.tilt=0,this.view=this.opts.camera==="map"?0:1,this.chase.reset(),this.ui.view(this))}landmarkView(t){if(!this.tour||!t?.id||this.indoor||t.id==="gate"||this.opts.camera==="map")return;let e=Co(this.w,t);e?.range&&(this.vista={...e,id:t.id},this.yaw=e.yaw,this.zoom=1,this.tilt=0,this.chase.reset(),this.ui.view(this))}cameraMode(t){if(!["follow","free","map"].includes(t))return;let e=this.opts.camera;this.opts.camera=t,As(lr,this.opts),this.playing&&(this.vista&&this.releaseView(),!this.opts.calm&&this.lastPose&&(this.blend={from:this.lastPose,t:0,dur:.48}),this.zoom=1,this.tilt=0,t==="map"?this.view=0:e==="map"&&(this.view=this.tour?1:0),this.chase.reset(),this.w.scheduled=!0,this.ui.view(this))}changeView(t=!1){if(this.opts.camera==="map"&&!t){this.cameraMode("follow"),this.view=1,this.chase.reset(),this.ui.view(this);return}if(this.vista&&!t){this.releaseView();return}this.vista=null,t?(this.zoom=1,this.tilt=0,this.yaw=this.resetYaw,this.view=this.tour&&this.opts.camera!=="map"?1:0,this.chase.reset()):(this.view=(this.view+1)%(this.tour?3:2),this.zoom=1,this.tilt=0),!this.opts.calm&&this.lastPose&&(this.blend={from:this.lastPose,t:0}),this.w.scheduled=!0,this.ui.view(this)}go(t,e=null){if(!t||this.locked)return!1;if(!this.w.space.inside(t.x,t.z))return this.ui.flash("\u8BF7\u5728\u9752\u4E49\u6821\u533A\u8303\u56F4\u5185\u9009\u62E9\u843D\u70B9"),!1;let n=this.w.space.safe(t.x,t.z,this.tour?0:this.targetD);if(!n)return this.ui.flash("\u8FD9\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u843D\u70B9\uFF0C\u8BD5\u8BD5\u65C1\u8FB9\u7684\u8DEF\u9762"),!1;this.settle(),this.out();let i=e||wi(this.goal);this.run.target=e?Ju(this.w.space,e,0):i&&t.id===this.goal?.id?this.goal:null;let r=!!this.goal;return this.ui.hideToasts(),this.resume(),this.place(n,t.yaw??this.yaw,this.tour?1:0,t.id),this.landmarkView(t),this.foley.swoop(),r||this.ui.arrival(t.name||"\u81EA\u9009\u5730\u70B9",this.route||"\u9752\u4E49\u6821\u533A"),this.record(),this.draw(0),!0}direct(t){if(this.locked)return;let e=t&&this.w.space.safe(t.x,t.z,0);if(t&&!e){this.ui.flash("\u8FD9\u91CC\u6CA1\u6709\u53EF\u7528\u901A\u8DEF\uFF0C\u8BD5\u8BD5\u65C1\u8FB9\u7684\u8DEF\u9762");return}t&&this.indoor&&this.leave(),this.run.target=t?{x:e.x,z:e.z,name:t.name,id:t.id}:null,this.guide.clear(),this.resume(),this.locate(!0),this.record(),this.draw(0),t?this.goal&&this.ui.flash((this.guide.points?"\u6CBF\u7EBF\u524D\u5F80 ":"\u76F4\u7EBF\u6307\u5411 ")+t.name+" \xB7 \u7EA6 "+Math.round(this.guide.left)+" \u7C73"):this.ui.flash("\u5DF2\u53D6\u6D88\u5F15\u5BFC")}enter(t=1,e=0,n=!1){if(this.locked||!(this.nearLibrary||this.indoor||n)||this.w.owners.get(55).state)return!1;let i=this.w.space.lib.ports[t]?.[e];return i?(this.settle(),this.indoor||(this.returnPos=n?{x:530,z:196,yaw:-.038}:{...this.p,yaw:this.yaw},this.outdoorD=this.targetD),this.floor=t,this.zone=e,this.insideTime=0,this.run.target=null,this.book.floors.includes(t)||this.book.floors.push(t),this.adventure.visit(Ue.get("library"),!0),this.remember(Ue.get("library"),!0),this.targetD=this.d=tt(this.targetD,.16,this.ceiling),this.resume(),this.place(i,i.yaw,this.tour?1:0),this.ui.arrival("\u9038\u592B\u56FE\u4E66\u9986 \xB7 "+fg[t],go[e]+"  /  "+this.book.floors.length+" \u5C42\u5DF2\u5230\u8BBF"),this.foley.swoop(),this.record(),this.draw(0),!0):!1}out(){this.indoor&&(this.floor=-1,this.targetD=this.d=this.maxed?this.ceiling:tt(Math.max(this.outdoorD,this.targetD),.16,this.ceiling),this.outdoorD=0)}leave(){let t=this.returnPos||Ue.get("library");this.go({...t,name:"\u9038\u592B\u56FE\u4E66\u9986\u5916"})}action(){this.indoor?this.leave():this.nearLibrary?this.enter():this.endAllowed?this.ui.finalQuestion():this.goal?this.direct(null):this.ui.map()}remember(t,e){this.locked||this.book.seen.includes(t.id)||(this.book.seen.push(t.id),this.saveBook(),!e&&this.clock-this.lastDiscovery>2.2&&(this.lastDiscovery=this.clock,this.foley.unlock(),this.ui.arrival(t.name,"\u65B0\u8DB3\u8FF9  /  "+this.book.seen.length+" \xB7 "+Gt.length)))}locate(t=!1,e=null){let n=this.p;if(this.indoor){this.localLabel="",this.where="\u9038\u592B\u56FE\u4E66\u9986 \xB7 "+(this.floor+1)+"F",this.route=go[this.zone??0],this.near=Ue.get("library");return}let{near:i,d:r}=mn(n);if(this.near=i,this.route=this.w.space.street(n.x,n.z),!this.locked)for(let h of Gt){let d=Yt(n,h),u=Math.min(h.radius,51);d<u?(this.adventure.visit(h,!0),this.remember(h,t||h!==i)):d>u+7&&this.adventure.visit(h,!1)}let a=r<i.radius+6?i.name:"",l=24,o=null;for(let h of this.w.giants){if(!h.bbox||h.type!=="building")continue;let[d,,u,f,,p]=h.bbox,x=Math.hypot(n.x-tt(n.x,d,f),n.z-tt(n.z,u,p));x<l&&(l=x,o=h.name)}this.where=a||o||this.route||"\u9752\u4E49\u6821\u533A",this.localLabel=this.route&&this.where!==this.route?this.route:!a&&o&&o!==this.where?o:"";let c=this.goal;if(c&&(Yt(n,c)<(c.id?14:6)||e&&e===c.id)){let h=wi(c);if(this.run.target=null,h){let d=h.stops[c.step],u=c.step+1;this.remember(d,!0),this.run.target=Ju(this.w.space,h,u),this.run.target||this.adventure.walked(h);let f=d.id==="library"&&this.w.owners.get(55).state?"\u6309\u300C\u770B\u539F\u8C8C\u300D\u53EF\u4EE5\u91CD\u65B0\u8FDB\u9986\u3002":Cm(d),p=d.name+"\u3000\xB7\u3000"+(this.goal?u+" / "+h.stops.length:"\u8DEF\u7EBF\u5B8C\u6210");this.ui.toast(p,f,3260),this.lastDiscovery=this.clock+1}else this.ui.toast("\u5DF2\u62B5\u8FBE "+c.name,this.route||this.where);this.foley.unlock()}this.goal?this.guide.goal!==this.goal?this.guide.plan(n,this.goal):this.guide.update(n,this.clock):this.guide.clear(),this.lastPlace=i.id}eat(t,e,n){if(t.state||this.tour)return;let i=this.run,r=!!t.ids||t.need>16||t.type==="road",a=FM(t),l=t.type,o=["tiny","blossom","grass"].includes(l)&&this.maxSize>.5?.003:kM[l]??Math.max(.26,t.need**2*(l==="water"?.39:.36));if(!this.sandbox){let h=this.maxSize;i.energy=Math.min(320*320,i.energy+o),this.maxed&&(this.targetD=this.ceiling);for(let[d,u]of[[.47,"\u82B1\u76C6"],[1.52,"\u5355\u8F66\u548C\u957F\u6905"],[4.35,"\u6C7D\u8F66"],[7,"\u5927\u7247\u6811\u6728"],[10.8,"\u4E1C\u95E8\u6821\u540D\u77F3"],[24,"\u5C0F\u578B\u697C\u5B87"],[85,"\u9038\u592B\u56FE\u4E66\u9986"],[116,"\u4E1C\u516D\u697C\u548C\u4E1C\u4E03\u697C"],[205,"\u56DB\u6D77\u6E56"],[yo,"\u6574\u5EA7\u6821\u56ED"]])h<d&&this.maxSize>=d&&this.ui.toast("\u53EF\u4EE5\u541E\u4E0B"+u+"\u4E86",d===yo?"\u53EF\u7EE7\u7EED\u63A2\u7D22\uFF0C\u4E5F\u53EF\u4EE5\u9009\u62E9\u6700\u540E\u4E00\u53E3":this.indoor&&d>4.8?"\u79BB\u9986\u540E\u6062\u590D\u5BA4\u5916\u5C3A\u5BF8":"\u76F4\u5F84\u5DF2\u8FBE "+En(this.maxSize),1960)}if(t.age=0,t.duration=this.opts.calm?.2:{water:2.12,building:1.83,plaza:1.52,shelf:1.02,tree:1.08,car:.94,bike:.82,lamp:.9,book:.51,chair:.73,desk:.91}[l]||(r?1.33:tt(.37+t.need*.083,.36,.81)),t.vx=(this.p.x-t.x)/(e||1),t.vz=(this.p.z-t.z)/(e||1),t.flip=t.order%2?1:-1,this.w.take(t,n),this.gone.add(t.order),t.children)for(let h of t.children)this.gone.has(h.order)||(this.gone.add(h.order),i.total++,i.count[h.type]=(i.count[h.type]||0)+1);this.streak=this.clock-this.lastMeal<(this.adventure.is("slow")?5:2)?this.streak+1:1,i.best=Math.max(i.best,this.streak),i.total++,i.count[l]=(i.count[l]||0)+1,r&&i.large++;let c=Math.ceil(8+Math.sqrt(o)*32)*(1+Math.min(3,Math.floor(this.streak/9)))*(this.adventure.is("slow")?2:1);i.score+=c,this.lastMeal=this.clock,this.lastName=a,this.pulse=Math.max(this.pulse,n?.13:.79),this.adventure.ate(t),i.mode==="free"&&!this.book.found.includes(l)&&this.book.found.push(l),l==="building"&&!i.firstBuilding&&(i.firstBuilding=!0,!this.opts.calm&&this.opts.drama&&this.opts.camera==="follow"&&!this.indoor&&(this.highlight={start:this.clock,span:t.duration})),r&&l!=="road"&&(this.foley.heavy(l),this.ui.toast("\u541E\u4E0B\u4E86"+a,"+"+c.toLocaleString("zh-CN")+" \u5206",1730),this.bigKick=1),n||(this.foley.bite(l,this.streak),this.ui.pop(c,this.streak,l))}forItems(t,e){if(this.indoor){for(let c of this.w.indoor[this.floor])e(c);return}let{x:n,z:i}=this.p,r=Math.floor((n-t)/20),a=Math.floor((n+t)/20),l=Math.floor((i-t)/20),o=Math.floor((i+t)/20);for(let c=l;c<=o;c++)for(let h=r;h<=a;h++){let d=this.w.grid.get(h+2048*c);if(d)for(let u of d)e(u)}for(let c of this.w.giants)e(c)}feed(){let t=this.adventure,e=this.p,n=Math.min(this.d,this.targetD),i=n*(t.is("super")?1.35:1),r=n*.5,a=t.boost,l=((a?1.88:1.035)*r+(a?.206:.039))*t.pull,o=0,c=0,h=0,d=null,u=1/0;if(this.forItems(l+2.1,f=>{if(f.state)return;let p=f.x-e.x,x=f.z-e.z,g=p*p+x*x,m=!!f.ids||f.need>16||f.type==="road";if(m&&g>Math.max(58,l+f.diam*.48)**2||!m&&(g>(l+1.8)**2||o>=95))return;let y=Math.sqrt(g);if(m){let _=Math.max(0,y-f.diam*.32)+(f.type==="road"?7:0),b=i+.007>=f.need;if((f.type!=="road"||i>14)&&_<u&&y<Math.max(14,r*1.58+f.diam*.28)&&(i>3||f.need<18||this.tour)&&(d=f,u=_),!b||!a||y>r*1.34*Math.min(1.5,t.pull)+f.diam*.26||(f.type==="road"?h>2:c>=2))return;f.type==="road"?h++:c++}else if(f.need>i+.006||y>l+Math.min(.25*r,f.diam*.25)||f.type==="vent"&&i<Math.max(14,Math.abs(f.y-e.h)*1.12)||f.type==="seat"&&Math.abs(f.y-e.h)>Math.max(2.1,l*2.15))return;o++;let M=f.type==="road"&&this.w.active.size>24||!m&&(this.w.active.size>(this.d>50?59:90)||f.need<i*.047&&o>8);this.eat(f,y,M)}),this.candidate=d&&!d.state?d:null,this.clock>=this.scanAt){this.scanAt=this.clock+.33;let f=1/0,p=null,x=this.d<.45?24:this.d<2?50:Math.min(270,70+this.d*1.35);this.forItems(x,g=>{if(g.state||g.need>i+.006||g.type==="vent"&&i<27)return;let m=Yt(g,e);if(m>x)return;let y=m*(1+tt(1-g.need/i)*1.34)+(g.ids&&!a?4:0);y<f&&(f=y,p=g)}),this.hint=p}}updateMovement(t){let{x:e,z:n}=this.input,i=Math.hypot(e,n),r=this.d<1,a=this.input.shift||this.input.sprint||this.tour&&this.hold,l=this.arena?Ku(this.d):this.indoor?this.tour?3.8:tt(1.5+this.d,1.65,5.3):this.tour?this.view===2?5.1:10.8:tt(1.04+Math.pow(this.d,.82)*2.02,1.42,85),o=a?this.arena?1.38:this.indoor?1.6:r&&!this.tour?5.6:2.55:1,c=(this.adventure.is("dash")?Math.max(o*1.42,2.5):o)*(this.hold&&!this.tour&&!this.arena?.86:1)*l/Math.max(1,i),[h,d]=this.chase.vector(e,n,c,t),u=1-Math.exp(-t*(i?14:26));this.vx=se(this.vx,h,u),this.vz=se(this.vz,d,u),i>.06&&(this.moveTime+=t,this.releaseView());let f=this.vx*t,p=this.vz*t,x=this.p,g=x.x,m=x.z;this.indoor?this.w.space.lib.move(x,f,p,this.floor):this.w.space.move(x,f,p,t,this.tour?0:this.d),this.chase.moved(g,m,t),this.blockTime=i&&Math.hypot(x.x-g,x.z-m)<.02*Math.hypot(f,p)?(this.blockTime||0)+t:0,this.blockTime>.88&&this.clock-this.lastAlert>4.5&&(this.lastAlert=this.clock,this.ui.flash(this.indoor?"\u524D\u65B9\u6CA1\u6709\u901A\u884C\u9762\uFF0C\u53EF\u5207\u6362\u9986\u5185\u4F4D\u7F6E":this.w.space.inside(g+f*8,m+p*8)?"\u524D\u65B9\u662F\u697C\u4F53\uFF0C\u6CBF\u5916\u5899\u7ED5\u884C":"\u5DF2\u5230\u6821\u533A\u8FB9\u754C\uFF0C\u8F6C\u4E2A\u65B9\u5411\u5427"))}beginEnd(){this.endAllowed&&(this.resume(),this.record(),this.settle(),this.phase="ending",this.endTime=0,this.endPose=this.lastPose,this.foley.rest(),this.foley.roar(),this.ui.cinema())}finalStep(t){this.endTime+=t;let e=this.endTime/(this.opts.calm?2.2:6.2),n=An(e/.61),i=An((e-.24)/.73),r=se(this.p.x,-80,n),a=se(this.p.z,265,n),l=se(this.p.h,46,n),o=2280*Math.max(1,1/this.w.cam.aspect),c=ar(-80,42,260,0,Math.PI*.496,o,54),h=Wd(this.endPose,c,n,0),d=se(this.d*.5,Math.max(o,2500)*.95,i*i);this.w.draw({x:r,z:a,h:l,r:d,range:h.range,t:this.clock,floor:-1,pose:h,ending:!0,cosmos:An((e-.04)/.39),pulse:1,boost:!0},t),this.ui.darkness(An((e-.85)/.14)),e>=1&&(this.phase="won",this.playing=!1,this.paused=!0,this.sandbox||(this.book.best=Math.max(this.run.score,this.book.best),this.run.credited||(this.book.wins++,this.run.credited=!0),this.adventure.check(!0)),this.failedSave=!As(or+this.run.mode,this.run),this.saveBook(),this.ui.finish(this))}step(t,e=!1){if(this.clock+=t,this.phase==="home"){this.tickHome(t);return}if(this.phase==="ending"){this.finalStep(t);return}if(this.phase!=="play"||this.paused)return;let n=this.run;if(n.time+=t,this.saveTick+=t,this.grace-=t,this.intro&&!this.hold&&!this.input.x&&!this.input.z){this.draw(t);return}this.d=se(this.d,this.targetD,1-Math.exp(-t*5.5)),Math.abs(this.targetD-this.d)<.002&&(this.d=this.targetD),this.adventure.tick(t),this.updateMovement(t),this.pulse*=Math.exp(-t*4.8),this.bigKick=(this.bigKick||0)*Math.exp(-t*2.4);for(let i of this.w.active)i.age+=t*(this.adventure.is("slow")?.35:1),i.age>=i.duration&&(i.diam>this.d*.025&&this.w.puffs.puff(this.p.x,this.p.h,this.p.z,this.d*.45,i.ids?38:7),this.w.finish(i));if(this.arena){let i=this.arena.step(t);if(i){this.adventure.endAdventure(i);return}}else this.grace<=0&&!this.tour&&this.feed();this.clock>this.checkAt&&(this.checkAt=this.clock+.19,this.locate()),this.adventure.update(),!(this.phase!=="play"||this.paused)&&(this.saveTick>=4.5&&this.record(),this.foley.scenery(this),this.foley.wind(this.adventure.boost?this.tour?.21:.96:this.w.active.size?.28:.03),e||this.draw(t))}cameraDistance(){let t=this.w.cam.aspect,e=tt(.77/t,1,1.68);if(this.arena)return Math.max(48,4.8*this.d)*this.zoom*e;if(this.tour)return(this.indoor?8.9:40)*this.zoom*e;let n=this.d;return(n<1?1.01+3.19*n:3.01*n+1.19)*this.zoom*e}draw(t){if(!this.p||this.phase!=="play")return;let e=this.p,n=this.tour?0:this.d,i=this.yaw,r=this.cameraDistance();this.range=se(this.range,r,1-Math.exp(-t*6.6)),this.range<n*1.8&&(this.range=n*1.8);let a=this.aim,l=this.opts.calm?1:1-Math.exp(-t*18),o=this.tour?0:Math.min(n*.33,this.range*.13);a.x=se(a.x,e.x-o*Math.sin(i),l),a.z=se(a.z,e.z-o*Math.cos(i),l),a.h=se(a.h,e.h,l),(Math.hypot(a.x-e.x,a.z-e.z)>this.range*.29||Math.abs(a.h-e.h)>.15*this.range)&&Object.assign(a,e);let c=this.w.cam.aspect,h=tt((this.indoor?1.078:this.tour?.825:.921+tt((n-12)/120)*.116)+this.tilt,.19,1.545),d=ar(a.x,a.h,a.z,i,h,this.range,52);if(this.view===1){let x=(this.tour?this.indoor?2.55:8.8:Math.max(2.28,2.58+n*1.72))*this.zoom*tt(.67/c,1,1.42),g=tt((this.tour?this.indoor?.087:.21:this.indoor?.36:.29)+this.tilt,-.11,1.42),m=this.tour?this.indoor?1.42:1.65:Math.min(1.1,n*.415+.31);d=ar(e.x,e.h+m,e.z,i,g,x,this.indoor?69:61),this.indoor&&!this.tour&&d.y>e.h+3.42&&(d.tilt=Math.max(.4,d.tilt))}else this.view===2&&this.tour&&(d={x:e.x,y:e.h+1.66,z:e.z,yaw:i,tilt:tt(this.tilt-.042,-1.11,1.21),range:.3,fov:tt(71*this.zoom,37,93)});if(this.vista){let p=this.vista;d=ar(p.x,p.h,p.z,i,tt(p.tilt+this.tilt,.115,1.55),p.range*tt(this.zoom,.42,3.3)*tt(.79/c,1,1.61),52)}if(!this.indoor&&this.view!==2&&d.range<75){let p=this.w.space.height(d.x,d.z);if(d.y<p+.24){let x=p+.24-d.y;d.y+=x,d.tilt=tt(d.tilt+Math.atan2(x,d.range),-.15,1.52)}}if(d=this.chase.frame(d,t),this.blend){let p=this.blend;p.t+=t,d=Wd(p.from,d,An(p.t/(p.dur||.38)),0),p.t>(p.dur||.38)&&(this.blend=null)}if(this.intro&&(this.intro.t+=t,d=Wd(this.intro.pose,d,An(this.intro.t/1.15),Math.sin(this.intro.t*2.73)*.58),this.intro.t>=1.15&&(this.intro=null)),!this.opts.calm&&this.bigKick>.04&&(d.y+=Math.sin(this.clock*32)*this.bigKick*n*.007),this.highlight){let p=(this.clock-this.highlight.start)/this.highlight.span;p>=1||this.indoor||this.vista||this.opts.calm||this.input.looking||this.opts.camera!=="follow"?this.highlight=null:d.fov+=Math.sin(p*Math.PI)**2*7}this.lastPose=d;let u=this.vista||e,f=this.adventure;this.arena?.draw(),this.w.draw({skin:this.tempSkin,leap:f.playable&&!this.opts.calm?f.leap:0,skill:f.playable?f.running?.id:null,relics:f.relics,pull:f.pull,swirl:f.is("vortex"),overdrive:f.is("super")||f.is("burst"),rush:f.is("dash"),slow:f.is("slow"),traffic:!this.indoor&&!this.tour&&!this.locked&&this.opts.scenery,x:u.x,z:u.z,h:u.h,r:n/2,range:d.range,t:this.clock,floor:this.floor,pose:d,guide:!this.paused&&this.goal?this.guide:null,fly:!!this.vista,low:this.view!==0&&!this.vista,eye:this.view===2,tour:this.tour,pulse:this.pulse,boost:f.boost&&!this.tour},t),this.ui.live(this)}project(t,e,n){return ah.set(t,e,n).project(this.w.cam),{x:(ah.x+1)*.5*innerWidth,y:(1-ah.y)*.5*innerHeight,behind:ah.z>=1}}};var ch=class{constructor(t){this.opts=t,this.last=0}start(){if(this.opts.sound)try{if(!this.c){let t=this.c=new AudioContext;this.mix=t.createGain(),this.bus=t.createDynamicsCompressor(),this.bus.connect(t.destination),this.mix.connect(this.bus),this.mix.gain.value=.38;let e=this.noise=t.createBuffer(1,2*t.sampleRate,t.sampleRate),n=e.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;let i=t.createBufferSource();i.buffer=e,i.loop=!0,this.ambient=t.createGain(),this.ambient.gain.value=0,this.rain=t.createBiquadFilter(),this.rain.type="bandpass",this.rain.Q.value=.54,this.rain.frequency.value=1800,i.connect(this.rain),this.rain.connect(this.ambient),this.ambient.connect(this.mix),this.air=t.createGain(),this.air.gain.value=0,this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=280,i.connect(this.filter),this.filter.connect(this.air),this.air.connect(this.mix),i.start()}this.c.state!=="running"&&this.c.resume().catch(()=>{}),this.mix.gain.setTargetAtTime(.38,this.c.currentTime,.04)}catch{}}mute(){this.mix&&this.mix.gain.setTargetAtTime(0,this.c.currentTime,.015),this.rest()}rest(){this.ambient&&this.ambient.gain.setTargetAtTime(0,this.c.currentTime,.058),this.wind(0)}scenery(t){if(!this.c||!this.opts.sound||this.opts.ambient===!1||!t.playing||t.paused){this.rest();return}let e=this.c.currentTime;if(e<(this.nextBackground||0))return;this.nextBackground=e+.22;let n=t.near?.id||"",i=this.opts.weather==="rain"&&!t.indoor,r=/^(sihai|jiuzhou|lotus|deck|willow)$/.test(n)&&!t.indoor,a=/^(track|ball|westfield|middle|gym|northwest)$/.test(n);if(this.ambient.gain.setTargetAtTime(t.indoor?.003:i?.052:r?.029:.018,e,.34),this.rain.frequency.setTargetAtTime(i?1840:r?732:t.indoor?110:376,e,.37),e<(this.nextNature||0))return;let l=Math.random,o=t.tour?.8:.56;if(this.nextNature=e+1.6+l()*3.4,i)this.rush(4800,.052,.21),this.click(1030,745,.017,.074,.37);else if(t.indoor)Math.hypot(t.vx,t.vz)>.2&&(this.rush(1180,.048,.19),this.rush(670,.054,.26,.29));else if(a)for(let c=0;c<3;c++)this.click(115,54,.106/(1+c*.5),.2,[0,.47,.81][c]);else if(r)this.rush(1720,.064,.97,0,420),this.rush(1050,.037,.54,.34,108);else if(this.opts.sky!=="night"&&l()<.81){let c=1600+l()*940;this.click(c,c*1.44,o*.035,.118),this.click(c*1.42,c*.79,o*.04,.14,.086),l()<.48&&this.click(c*1.16,c*.92,o*.032,.17,.38)}}heavy(t){if(!(!this.c||!this.opts.sound||this.c.currentTime<(this.nextHeavy||0)))if(this.nextHeavy=this.c.currentTime+.47,t==="water"){this.rush(2700,.39,1.77,.08,136);for(let e=0;e<6;e++)this.click(190+Math.random()*220,871,.125,.15,.054+Math.random()*1.1)}else{this.rush(1300,.62,1.49,.02,72),this.click(170,25,.54,.89);for(let e=0;e<4;e++)this.rush(1150+e*263,.17,.27,.26+e*.146,66)}}wind(t=0){if(!this.c||!this.opts.sound)return;let e=this.c.currentTime;this.air.gain.setTargetAtTime(Math.min(.55,t*.31),e,.061),this.filter.frequency.setTargetAtTime(130+t*485,e,.08)}click(t,e,n=.3,i=.14,r=0,a="sine"){if(!this.c||!this.opts.sound)return;let l=this.c,o=l.createOscillator(),c=l.createGain(),h=l.currentTime+r;o.type=a,o.frequency.setValueAtTime(t,h),o.frequency.exponentialRampToValueAtTime(e,h+i),c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(n,h+.008),c.gain.exponentialRampToValueAtTime(1e-4,h+i),o.connect(c),c.connect(this.mix),o.start(h),o.stop(h+i+.02)}rush(t,e,n,i=0,r=50){if(!this.c||!this.opts.sound)return;let a=this.c,l=a.createBufferSource(),o=a.createGain(),c=a.currentTime+i;l.buffer=this.noise,l.loop=!0;let h=a.createBiquadFilter();h.type="lowpass",h.Q.value=1.15,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(r,c+n),o.gain.setValueAtTime(1e-4,c),o.gain.exponentialRampToValueAtTime(e,c+n*.125),o.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h),h.connect(o),o.connect(this.mix),l.start(c,Math.random()),l.stop(c+n+.03)}bite(t,e){if(!this.c||!this.opts.sound)return;let n=this.c.currentTime;if(t==="coin"){this.click(1150,2660,.24,.18),this.click(2545,2735,.099,.31,.063);return}if(n-this.last<.047)return;this.last=n;let i=Math.min(780,258+Math.min(20,e)*15);t==="book"||t==="grass"||t==="blossom"?(this.rush(t==="book"?3140:5090,.184,.15),this.click(456,265,.08,.064)):t==="bike"||t==="lamp"?(this.rush(2260,.31,.28),this.click(740,439,.24,.22),this.click(266,88,.14,.19,.18)):t==="tiny"?(this.click(171,346,.18,.052),this.click(425,142,.087,.082,.042)):t==="car"||t==="tree"||t==="shelf"?(this.rush(t==="tree"?4400:1800,.59,.54),this.click(144,31,.76,.47),this.click(101,48,.56,.38,.118)):((t==="desk"||t==="chair"||t==="cart")&&this.rush(1370,.23,.17),this.click(i*.66,i*1.41,.36,.125),this.click(170,65,.22,.089,.018))}unlock(){this.rush(975,.17,.46),this.click(251,784,.28,.3),this.click(1125,1684,.12,.22,.113)}swoop(){this.rush(2500,.46,.87,.01,112),this.click(74,193,.26,.65,.04)}roar(){this.rush(1450,1.04,2.5,0,78),this.click(166,32,.75,2),this.rush(2900,.66,1.7,.87),this.click(113,29,.85,1.1,1.11)}};var Xd="https://chengdu.baogaosu.com/xinwen/\u54C1\u8BFB\u8DEF\u724C\u80CC\u540E\u7684\u897F\u5357\u79D1\u5927\u6545\u4E8B/87623450/",bo={gate:{title:"\u811A\u6B65\u91CF\u51FA\u7684\u6CBB\u5B66\u8DEF",text:"\u4ECE\u4E1C\u5927\u95E8\u8FDB\u6821\uFF0C\u8FCE\u9762\u90A3\u6761\u5357\u5317\u5411\u7684\u5927\u9053\u53EB\u6CBB\u5B66\u8DEF\u30022020 \u5E74\uFF0C\u6821\u62A5\u8BB0\u8005\u82B1\u4E86\u4E00\u4E2A\u6708\u8D70\u8BBF\u6821\u56ED\u5404\u6761\u9053\u8DEF\uFF0C\u8BB0\u4E0B\u6CBB\u5B66\u8DEF\u5168\u957F 452 \u7C73\u3002",url:Xd,credit:"\u897F\u5357\u79D1\u6280\u5927\u5B66\u6821\u62A5 \xB7 \u6CBB\u5B66\u8DEF\uFF08\u8F6C\u8F7D\uFF09"},light:{title:"\u96D5\u5851\u91CC\u7684 0 \u548C 1",text:"2021 \u5E74\uFF0C\u5B66\u6821\u7528\u4E00\u5C01\u5F55\u53D6\u901A\u77E5\u4E66\u4E32\u8D77\u6821\u56ED\u5BFC\u89C8\u3002\u8BF4\u5230\u79D1\u6280\u4E4B\u5149\uFF0C\u5BFC\u89C8\u7279\u522B\u63D0\u8D77\u94F6\u8272\u96D5\u5851\u4E0A\u53D8\u6362\u7684\u4E24\u4E2A\u6570\u5B57\uFF0C0 \u548C 1\u3002",url:"https://app.gaokaozhitongche.com/newsguide/h/jNvZj2Nm",credit:"\u897F\u5357\u79D1\u6280\u5927\u5B66 \xB7 2021 \u5E74\u6821\u56ED\u5BFC\u89C8\uFF08\u8F6C\u8F7D\uFF09"},library:{title:"\u4E66\u67B6\u4E0A\u770B\u4E0D\u89C1\u7684\u4E66",text:"2023 \u5E74\u6821\u5E86\u65F6\uFF0C\u5B66\u6821\u516C\u5E03\u4E86\u5168\u6821\u56FE\u4E66\u9986\u7684\u5BB6\u5E95\u3002\u7EB8\u8D28\u85CF\u4E66\u6709 253 \u4E07\u4F59\u518C\uFF0C\u7535\u5B50\u56FE\u4E66\u8FD8\u6709 756 \u4E07\u4F59\u518C\u3002",url:"https://xyh.univs.cn/a/xyh_xyh_xnkjdx/231016/1862970.shtml",credit:"\u897F\u5357\u79D1\u6280\u5927\u5B66 \xB7 \u4E2D\u56FD\u5927\u5B66\u751F\u5728\u7EBF\u6821\u56ED\u53F7"},jiuzhou:{title:"\u5341\u4E8C\u6708\u7684\u79CB\u8272",text:"2025 \u5E74 12 \u6708\uFF0C\u5B66\u6821\u53D1\u51FA\u4E86\u4E00\u5C01\u6444\u5F71\u7248\u7684\u79CB\u65E5\u6765\u4FE1\u3002\u5728\u738B\u4E3D\u660E\u62CD\u4E0B\u7684\u4E5D\u6D32\u6E56\u4E0A\uFF0C\u5CB8\u8FB9\u7684\u79CB\u8272\u968F\u7740\u5012\u5F71\u94FA\u5230\u4E86\u6C34\u4E2D\u592E\u3002",url:"https://xyh.univs.cn/a/xyh_xyh_xnkjdx/251203/2026209.shtml?source=xyh",credit:"\u897F\u5357\u79D1\u6280\u5927\u5B66\u515A\u59D4\u5BA3\u4F20\u90E8 \xB7 \u6821\u56ED\u53F7"},sihai:{title:"\u6E56\u7554\u7684\u8DEF\u56E0\u6811\u5F97\u540D",text:"2020 \u5E74\u7684\u6821\u62A5\u628A\u8FD9\u91CC\u79F0\u4F5C\u201C\u4E2D\u5FC3\u6E56\u201D\u3002\u6E56\u897F\u5CB8\u6CBF\u6C34\u683D\u4E86\u94F6\u674F\uFF0C\u6BCF\u5230\u79CB\u5929\uFF0C\u843D\u53F6\u628A\u8349\u576A\u67D3\u6210\u91D1\u8272\uFF0C\u5CB8\u8FB9\u7684\u8DEF\u4FBF\u6709\u4E86\u201C\u94F6\u674F\u8DEF\u201D\u8FD9\u4E2A\u540D\u5B57\u3002",url:Xd,credit:"\u897F\u5357\u79D1\u6280\u5927\u5B66\u6821\u62A5 \xB7 \u94F6\u674F\u8DEF\uFF08\u8F6C\u8F7D\uFF09"},track:{title:"\u8DD1\u9053\u5916\u7684 328 \u7C73",text:"\u4ECE\u4E1C\u533A\u8FD0\u52A8\u573A\u5916\u7684\u5927\u94C1\u95E8\u8FDB\u6765\uFF0C\u5148\u9047\u5230\u6821\u53CB\u6797\u3002\u987A\u7740\u6811\u836B\u5F80\u4E0A\uFF0C\u98CE\u534E\u8DEF\u6CBF\u7740\u8FD0\u52A8\u573A\u3001\u7F51\u7403\u573A\u548C\u7BEE\u7403\u573A\u5EF6\u4F38\uFF0C\u5168\u957F 328 \u7C73\u3002",url:Xd,credit:"\u897F\u5357\u79D1\u6280\u5927\u5B66\u6821\u62A5 \xB7 \u98CE\u534E\u8DEF\uFF08\u8F6C\u8F7D\uFF09"},qinghua:{title:"\u6E05\u534E\u697C\u7684\u6765\u5386",text:"\u8FD9\u91CC\u66FE\u662F\u6E05\u534E\u5927\u5B66\u7EF5\u9633\u5206\u6821\u7684\u6559\u5B66\u79D1\u7814\u697C\u4E4B\u4E00\u30022019 \u5E74\uFF0C\u5206\u6821\u5E08\u751F\u8FD4\u4EAC\u56DB\u5341\u5468\u5E74\uFF0C\u8BB0\u5F55\u4ED6\u4EEC\u5F53\u5E74\u5982\u4F55\u5EFA\u6821\u7684\u5C55\u89C8\u5C31\u5728\u8FD9\u680B\u697C\u4E09\u5C42\u5C55\u51FA\u3002",url:"https://dag.tsinghua.edu.cn/info/1059/2412.htm",credit:"\u6E05\u534E\u5927\u5B66\u6863\u6848\u9986 \xB7 \u7EF5\u9633\u5206\u6821\u5386\u53F2\u5C55"},farm:{title:"\u4E00\u7C92\u7A3B\u7C73\u8D70\u8FDB\u8BBA\u6587",text:"2021 \u5E74\uFF0C\u519C\u56ED\u6536\u83B7\u4E86\u201C\u897F\u79D1\u7CEF1\u53F7\u201D\u7B49\u56DB\u79CD\u7A3B\u7C73\u3002\u5B66\u6821\u7684\u7814\u7A76\u4EBA\u5458\u628A\u5B83\u4EEC\u548C\u9AD8\u7CB1\u642D\u914D\uFF0C\u6BD4\u8F83\u4E0D\u540C\u5927\u7C73\u917F\u51FA\u7684\u9152\u9999\u6709\u4EC0\u4E48\u533A\u522B\u3002",url:"https://manu61.magtech.com.cn/zgnz/fileup/0254-5071/HTML/20240228ZNGZ202401015.html",credit:"\u897F\u5357\u79D1\u6280\u5927\u5B66\u5F20\u56FD\u8C6A\u7B49 \xB7 \u300A\u4E2D\u56FD\u917F\u9020\u300B"}};var zt=s=>document.getElementById(s),Ri=s=>Math.round(s||0).toLocaleString("zh-CN"),Mn=(s,t)=>{let e=zt(s);e.textContent!==String(t)&&(e.textContent=t)},$i=(s,t)=>{let e=zt(s);e.hidden===!!t&&(e.hidden=!t)},la=(s,t)=>{let e=zt(s);e&&(e.onclick=()=>{e.blur(),t()})},Ei=(s,t)=>document.querySelectorAll("#body [data-"+s+"]").forEach(e=>e.onclick=()=>t(e.dataset[s],e)),cr=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>',Mo=s=>window.cards[s]||window.atlasArt,Eg={easy:"\u8F7B\u677E",normal:"\u6807\u51C6",hard:"\u9AD8\u624B"},Yd=[["arena","steps","12 \u4EBA  /  3 \u5206\u949F","\u5403\u5F97\u591A\uFF0C\u51B2\u4E0A\u699C\u9996","\u4E0E 11 \u540D\u7535\u8111\u5BF9\u624B\u4E89\u593A\u5730\u9762\u7269\u4EF6\uFF0C3 \u5206\u949F\u540E\u6309\u5F97\u5206\u6392\u540D\u3002\u76F4\u5F84\u5927 12% \u5C31\u80FD\u541E\u5BF9\u624B\u3002\u88AB\u541E\u540E\u4F53\u578B\u7F29\u5C0F\uFF0C\u4FDD\u7559\u5206\u6570\u5E76\u83B7\u5F97 7 \u79D2\u91CD\u751F\u4FDD\u62A4\u3002"],["survival","light","12 \u4EBA  /  \u7F29\u5708","\u5B88\u4F4F\u6700\u540E\u4E00\u5757\u5B89\u5168\u5730\u5E26","\u4E0E 11 \u540D\u7535\u8111\u5BF9\u624B\u540C\u573A\u3002\u76F4\u5F84\u5927 12% \u5373\u53EF\u541E\u5BF9\u624B\uFF0C\u51FA\u5C40\u4E0D\u80FD\u590D\u6D3B\u3002\u9752\u8272\u5B89\u5168\u533A\u5728 3 \u5206\u949F\u5185\u7F29\u81F3\u4E2D\u5FC3\uFF0C\u5708\u5916\u505C\u7559\u8FC7\u4E45\u4F1A\u51FA\u5C40\u3002\u82E5\u575A\u6301\u5230\u6700\u540E\u4E00\u523B\uFF0C\u79BB\u4E2D\u5FC3\u66F4\u8FD1\u8005\u4F18\u5148\u3002"],["race","axis","\u5355\u4EBA  /  5 \u5206\u949F","\u4ECE 16 \u5398\u7C73\u5F00\u59CB\u51B2\u5206","\u4ECE\u4E1C\u5927\u95E8\u51FA\u53D1\u3002\u4FDD\u6301\u8FDE\u541E\uFF0C\u5F97\u5206\u500D\u7387\u6700\u9AD8 4 \u500D\u3002\u6309\u4F4F\u5438\u529B\u952E\u541E\u697C\uFF0C\u65F6\u95F4\u5230\u540E\u7ED3\u7B97\u6700\u9AD8\u5206\u3002\u4E0D\u53EF\u4F20\u9001\u6216\u8C03\u6574\u4F53\u578B\u3002"],["welcome","gate","\u770B\u56FE\u8BA4\u8DEF  /  6 \u7AD9","\u8DDF\u7740\u7EBF\u7D22\u53BB\u62A5\u5230","\u6839\u636E\u7167\u7247\u548C\u7EBF\u7D22\u731C\u51FA\u5730\u6807\uFF0C\u518D\u4EB2\u81EA\u524D\u5F80\uFF0C\u6536\u96C6\u516D\u4E2A\u5230\u8BBF\u5370\u7AE0\u3002\u53EF\u6CBF\u8DEF\u63A2\u7D22\uFF0C\u4E5F\u53EF\u8DF3\u5230\u76EE\u7684\u5730\u3002\u6CA1\u6709\u5012\u8BA1\u65F6\u3002"],["hunt","library","\u81EA\u7531\u63A2\u7D22  /  6 \u4EF6","\u627E\u9F50\u6563\u843D\u7684\u91D1\u8272\u7EAA\u5FF5\u7269","\u9009\u4E00\u6761\u7EBF\u7D22\uFF0C\u7559\u610F\u573A\u666F\u91CC\u7684\u91D1\u8272\u7269\u4EF6\u3002\u9760\u8FD1\u81EA\u52A8\u6536\u85CF\uFF0C\u987A\u5E8F\u4E0D\u9650\u3002\u672C\u8F6E\u4ECE\u96F6\u5F00\u59CB\uFF0C\u627E\u5230\u7684\u7269\u54C1\u4E5F\u4F1A\u6536\u5165\u6C38\u4E45\u6536\u85CF\u3002"]].map(([s,t,e,n,i])=>({id:s,pic:t,tag:e,lead:n,desc:i})),OM={medals:"\u52CB\u7AE0",finds:"\u5BFB\u5B9D",skills:"\u6280\u80FD",skins:"\u5916\u89C2",stories:"\u6545\u4E8B"},zM=s=>Ls.map((t,e)=>{let n=s.badges.includes(t.id),i=Math.min(t.goal,t.value(s));return'<button class="badgeItem '+(n?"earned":"")+(t.id===s.title?" chosen":"")+'" data-badge="'+t.id+'" '+(n?"":"disabled")+'><div class="metal">'+cr(n?"medal":"locked")+"</div><div><b>"+t.name+"</b><span>"+t.text+'</span><div class="progressLine"><i style="width:'+100*i/t.goal+'%"></i></div></div><small>'+(n?t.id===s.title?"\u4F69\u6234\u4E2D":"\u4F69\u6234":Ri(i)+" / "+Ri(t.goal))+"</small></button>"}).join(""),Rg=(s,t)=>s==="welcome"?t.welcome?"\u62A5\u5230\u5B8C\u6210 \xB7 6 \u679A\u5370\u7AE0":"":t.scores[s]?Ps(s)?"\u6700\u9AD8 "+Ri(t.scores[s])+" \u5206":"\u6700\u5FEB "+Pi(t.scores[s]):"",Cg=s=>window.features?.[s]||Mo(Yd.find(t=>t.id===s).pic),VM=s=>'<nav class="bookTabs">'+Object.entries(OM).map(([t,e])=>'<button data-tab="'+t+'" aria-pressed="'+(s===t)+'">'+e+"</button>").join("")+"</nav>",qd=()=>matchMedia("(pointer:coarse)").matches,Ig=s=>Ls.find(t=>t.id===s.title)?.name,hh=class{constructor(t){this.ui=t,la("challengeBtn",()=>this.menu()),la("bookBtn",()=>this.album()),la("questBtn",()=>this.quest()),la("abilityBtn",()=>this.g.adventure.use()),la("cycleBtn",()=>this.g.adventure.cycle()),la("rushBtn",()=>{}),zt("rushBtn").addEventListener("pointerdown",e=>{e.preventDefault(),zt("rushBtn").setPointerCapture(e.pointerId),this.g.input.sprint=!0});for(let e of["pointerup","pointercancel","lostpointercapture"])zt("rushBtn").addEventListener(e,()=>{this.g&&(this.g.input.sprint=!1)});this.tags=Array.from({length:5},()=>{let e=document.createElement("span");return e.hidden=!0,zt("rivalTags").append(e),e})}get g(){return this.ui.game}back(t){return t==="matchEnd"||t==="questEnd"?(this.g.home(),!0):t==="setup"?(this.menu(),!0):t==="challenge"?(this.ui.close(),!0):t==="album3"?(this.returnBook(),!0):t==="story"?(this.storyBack(),!0):t==="compare"?(this.compareBack(),!0):t==="quest"||t==="board"?(this.g.resume(),!0):!1}home(t){Mn("bookShort",t.badges.length?Ig(t)||"\u6211\u7684\u6536\u85CF":"\u6210\u957F\u624B\u518C"),Mn("bookCount",t.badges.length+" / "+Ls.length),zt("award").classList.remove("on")}begin(t){let e=t.run.mode,n=!!t.arena;zt("target").classList.remove("goldMark"),zt("play").dataset.playing=e,$i("raceClock",t.locked),$i("rivalTags",n),$i("danger",n),$i("raceNote",n),$i("rushBtn",!t.tour&&qd());for(let i of this.tags)i.hidden=!0;zt("danger").style.opacity=0,zt("raceNote").textContent="",zt("award").classList.remove("on"),zt("minibtn").querySelector("span").innerHTML=cr(t.locked?"cup":"locs")+(n?" \u6392\u540D":e==="race"?" \u5F97\u5206":" \u5730\u56FE")+" <kbd>M</kbd>";for(let i of["task","minibtn","mapBtn"]){let r=t.locked?n?"\u672C\u573A\u6392\u540D":"\u6311\u6218\u8BB0\u5F55":"\u6821\u56ED\u5730\u56FE\u4E0E\u8DB3\u8FF9";zt(i).setAttribute("aria-label",r),zt(i).title=r+" \xB7 M"}zt("mapBtn").innerHTML=cr(t.locked?"cup":"locs"),Mn("questLabel",e==="welcome"?"\u62A5\u5230\u5361":e==="hunt"?"\u5BFB\u5B9D\u7EBF\u7D22":"\u6210\u957F\u624B\u518C"),$i("questBtn",!t.locked),this.lastClock=null,this.lastAbility=""}award(t,e){Mn("awardName",t.name),Mn("awardSub",e?"\u89E3\u9501\u6280\u80FD \xB7 "+e.name:"\u65B0\u52CB\u7AE0  \xB7  "+this.g.book.badges.length+" / "+Ls.length);let n=zt("award");n.classList.add("on"),clearTimeout(this.tx),this.tx=setTimeout(()=>n.classList.remove("on"),3e3)}menu(){let t=this.g.book,e='<div id="modeGrid">'+Yd.map(n=>{let i=vo(n.id)?"\u7EE7\u7EED\u63A2\u7D22":Rg(n.id,t);return'<button data-mode="'+n.id+'"><img src="'+Cg(n.id)+'" alt=""><span>'+n.tag+"</span><div><b>"+hi[n.id]+cr("next")+"</b><small>"+(i||n.lead)+"</small></div></button>"}).join("")+'</div><p class="sub">\u7ADE\u6280\u3001\u751F\u5B58\u4E3A\u672C\u673A\u5BF9\u6218\u3002\u5404\u6A21\u5F0F\u72EC\u7ACB\u8BB0\u5F55\u3002</p>';this.ui.panel("challenge","\u4E00\u53E3\u897F\u79D1\u3000/\u3000V3.1","\u9009\u4E2A\u6311\u6218",e,[],!0),Ei("mode",n=>this.setup(n))}setup(t){let e=Yd.find(h=>h.id===t),n=this.g,i=tr(t),r=vo(t),a=i?'<div class="levelPick"><span>\u5BF9\u624B\u96BE\u5EA6</span>'+Object.entries(Eg).map(([h,d])=>'<button data-level="'+h+'" aria-pressed="'+(n.opts.difficulty===h)+'">'+d+"</button>").join("")+'</div><p class="sub">\u524D 13 \u79D2\u53CC\u65B9\u6709\u62A4\u76FE\u3002'+(qd()?"\u957F\u6309\u53F3\u4E0B\u5438\u529B\u952E\u6269\u5927\u541E\u566C\u8303\u56F4\uFF0C\u7528\u51B2\u523A\u952E\u8FFD\u51FB\u3002":"\u957F\u6309\u7A7A\u683C\u6269\u5927\u541E\u566C\u8303\u56F4\uFF0C\u6309\u4F4F Shift \u51B2\u523A\u3002")+"</p>":"",l='<div class="brief"><img alt="" src="'+Cg(t)+'"><div><b>'+e.lead+"</b><p>"+e.desc+"</p></div></div>"+a,o=Rg(t,n.book),c=[[r?"\u7EE7\u7EED\u63A2\u7D22":i?"\u8FDB\u5165\u5BF9\u5C40":"\u5F00\u59CB\u6311\u6218",()=>n.start(t,!r),"primary","playI"]];r&&c.push(["\u91CD\u65B0\u5F00\u59CB",()=>this.ui.confirmNew(t)]),c.push(["\u5176\u4ED6\u6311\u6218",()=>this.menu()]),this.ui.panel("setup",e.tag+(o?"\u3000\xB7\u3000"+o:""),hi[t],l,c,!0),Ei("level",(h,d)=>{n.opts.difficulty=h,this.ui.saveOptions();for(let u of document.querySelectorAll("[data-level]"))u.setAttribute("aria-pressed",String(u===d))})}quest(){let t=this.g,e=t.run;if(!t.playing)return;if(t.locked){this.board();return}if(t.paused||t.pause(!1),e.mode==="hunt"){this.finds(!0);return}if(e.mode!=="welcome"){this.album("medals",!1,"play");return}let n=e.checks,i=Di[n],r=e.answer===i.id,a=n?'<aside class="postmark">\u2713 '+Di[n-1].site.name+"\u3000"+Di[n-1].note+"</aside>":"",l='<div class="quiz">'+i.options.map(c=>'<button data-answer="'+c.id+'">'+c.name+"</button>").join("")+'</div><div id="quizNote" aria-live="polite">\u9009\u51FA\u56FE\u4E2D\u7684\u5730\u70B9\uFF0C\u518D\u53BB\u90A3\u91CC\u62A5\u5230\u3002</div>',o=a+'<div class="question"><img src="'+Mo(i.id)+'" alt="\u7B2C'+(n+1)+'\u7AD9\u7684\u6821\u56ED\u6A21\u578B\u666F\u89C2"><div><b>'+i.question+"</b>"+(r?'<p class="correct">\u7B54\u5BF9\u4E86\uFF01\u4E0B\u4E00\u7AD9\u662F'+i.site.name+"\u3002</p><p>"+i.site.text+"</p>":l)+"</div></div>";this.ui.panel("quest","\u65B0\u751F\u62A5\u5230\u3000/\u3000"+(n+1)+" \xB7 6",r?"\u53BB"+i.site.name:"\u731C\u731C\u8FD9\u662F\u54EA\u91CC",o,r?[["\u6CBF\u8DEF\u8FC7\u53BB",()=>t.direct(i.site),"primary","pointer"],["\u76F4\u63A5\u5230\u8FBE",()=>{t.go(i.site),t.adventure.update()}]]:[["\u5148\u968F\u5904\u8D70\u8D70",()=>t.resume()]],!0),Ei("answer",(c,h)=>{i.id===c?(e.answer=c,t.foley.unlock(),t.record(),this.quest()):(h.classList.add("wrong"),h.disabled=!0,Mn("quizNote","\u518D\u770B\u770B\uFF0C"+Ue.get(c).name+"\u5728\u53E6\u4E00\u5904\u3002\u518D\u9009\u4E00\u6B21\u5427\u3002"))})}findGrid(t){let e=this.g,n=e.adventure,i=t?e.run.trinkets:e.book.trinkets;return'<div class="treasures">'+Uo.map(r=>{let a=i.includes(r.id),l=t||e.playing&&n.collecting&&!a,o=a?"\u5DF2\u6536\u85CF":r.site.name;return'<div class="treasure '+(a?"got":"")+'"><span>'+cr("gift-"+r.id)+"</span><div><b>"+r.name+"</b><small>"+o+"</small><p>"+r.tip+"</p></div>"+(l&&!a?'<div class="findActions"><button data-seek="'+r.id+'">\u6CBF\u8DEF\u627E</button><button data-hop="'+r.id+'">'+(r.id==="book"?"\u53BB\u56DB\u5C42":"\u53BB\u9644\u8FD1")+cr("next")+"</button></div>":"")+"</div>"}).join("")+"</div>"}findEvents(){Ei("seek",t=>this.g.adventure.seek(t)),Ei("hop",t=>this.g.adventure.seek(t,!0))}finds(){this.ui.panel("quest","\u6821\u56ED\u5BFB\u5B9D\u3000/\u3000"+this.g.run.trinkets.length+" \xB7 6","\u91D1\u8272\u7EAA\u5FF5\u7269",this.findGrid(!0)+'<p class="sub">\u53BB\u9644\u8FD1\u540E\uFF0C\u671D\u91D1\u5149\u518D\u8D70\u51E0\u6B65\u3002\u6BCF\u6B21\u6536\u96C6\u540E\u70B9\u300C\u5BFB\u5B9D\u7EBF\u7D22\u300D\u9009\u62E9\u4E0B\u4E00\u5904\u3002</p>',[["\u7EE7\u7EED\u63A2\u7D22",()=>this.g.resume(),"primary"],["\u6821\u56ED\u5730\u56FE",()=>this.ui.map()]],!0),this.findEvents()}album(t="medals",e=!1,n=null){let i=this.g,r=i.book;e||(this.fromBook=n||(this.ui.mode==="pause"?"pause":i.playing?"play":"home")),i.playing&&!i.paused&&i.pause(!1),this.activeTab=t;let a="",l="",o=i.playing&&i.sandbox,c=Ig(r);if(t==="medals")l=(c?"\u5F53\u524D\u79F0\u53F7 \xB7 "+c+"\u3000/\u3000":"")+"\u5728\u5DF2\u70B9\u4EAE\u7684\u52CB\u7AE0\u4E2D\u9009\u4E00\u4E2A\uFF0C\u4F5C\u4E3A\u4E3B\u9875\u79F0\u53F7\u3002",a='<div class="badgeList">'+zM(r)+"</div>";else if(t==="finds")l="\u6C38\u4E45\u6536\u85CF\u3000"+r.trinkets.length+" / 6\u3000 \xB7\u3000\u81EA\u7531\u541E\u566C\u3001\u6F2B\u6E38\u4E0E\u5BFB\u5B9D\u5171\u4EAB\u3002",a=this.findGrid(!1);else if(t==="skins")l=o?"\u672C\u6B21\u6C99\u76D2\u91CC\u6240\u6709\u5916\u89C2\u90FD\u53EF\u8BD5\u7528\u3002":"\u5916\u89C2\u53EA\u6539\u53D8\u9ED1\u6D1E\u7684\u989C\u8272\u548C\u5149\u6548\u3002",a='<div class="wardrobe">'+bh.map(d=>{let u=(i.tempSkin||i.opts.skin)===d.id,f=o||Mh(d,r),p=window.features?.[d.id];return'<button class="'+(u?"equipped":"")+'" data-skin="'+d.id+'" style="--tone:'+d.color+'" '+(f?"":"disabled")+">"+(p?'<img src="'+p+'" alt="">':"<i></i>")+"<b>"+d.name+"</b><small>"+(u?"\u4F7F\u7528\u4E2D":f?"\u9009\u62E9\u5916\u89C2":d.tip)+"</small></button>"}).join("")+"</div>";else if(t==="skills"){l=o?"\u6C99\u76D2\u5185\u7F6E\u5168\u90E8\u6280\u80FD\u3002\u4E00\u6B21\u88C5\u5907\u4E00\u4E2A\u4E3B\u52A8\u6280\u80FD\u3002":"\u52CB\u7AE0\u8D8A\u591A\uFF0C\u53EF\u7528\u7684\u6280\u80FD\u8D8A\u591A\u3002\u4EC5\u5728\u81EA\u7531\u541E\u566C\u548C\u6C99\u76D2\u751F\u6548\u3002";let d=o||r.badges.length>=12?3:r.badges.length>=6?2:r.badges.length>=2?1:0;a='<div class="passive">'+cr("vortex")+"<b>\u5E38\u9A7B\u5F15\u529B\u3000"+d+" / 3</b><span>\u5438\u5F15\u8303\u56F4 +"+d*6.5+'%\u3000\xB7\u30002 / 6 / 12 \u679A\u52CB\u7AE0\u63D0\u5347</span></div><div class="skillGrid">'+pr.map(u=>{let f=i.tempSkill||i.opts.skill,p=o||r.badges.length>=u.stars,x=f===u.id&&p||u.id==="burst"&&!pr.some(g=>g.id===f&&(o||r.badges.length>=g.stars));return'<button data-skill="'+u.id+'" class="'+(x?"equipped":"")+'" '+(p?"":"disabled")+"><div><b>"+u.name+"</b><small>"+(u.time?u.time+" \u79D2 \xB7 ":"")+"\u51B7\u5374 "+u.cool+" \u79D2</small></div><span>"+u.text+"</span><strong>"+(x?"\u5DF2\u88C5\u5907":p?"\u88C5\u5907":u.stars+" \u679A\u52CB\u7AE0\u89E3\u9501")+"</strong></button>"}).join("")+"</div>"}else l="\u8BFB\u6821\u53F2\uFF0C\u627E\u539F\u5740\u3002\u4E0B\u65B9\u5C01\u9762\u53D6\u81EA\u6821\u56ED\u6A21\u578B\uFF0C\u5B9E\u62CD\u53E6\u6709\u6807\u6CE8\u3002",a='<div class="storyGrid">'+Object.entries(bo).filter(([d])=>Ue.has(d)).map(([d,u])=>{let f=Ue.get(d);return'<button data-story="'+d+'"><img src="'+Mo(d)+'" alt=""><div><small>'+f.name+(r.seen.includes(d)?" \xB7 \u5DF2\u5230\u8BBF":"")+"</small><b>"+u.title+"</b></div></button>"}).join("")+"</div>";this.ui.panel("album3","\u4E2A\u4EBA\u8DB3\u8FF9\u3000/\u3000"+r.seen.length+" \u5904\u5730\u6807\u3000 \xB7\u3000"+r.badges.length+" \u679A\u52CB\u7AE0","\u6210\u957F\u624B\u518C",VM(t)+'<div class="albumLead">'+l+"</div>"+a,[],!0),Ei("tab",d=>this.album(d,!0));let h=()=>{let d=zt("body").scrollTop;this.album(t,!0),zt("body").scrollTop=d};Ei("badge",d=>{r.title=r.title===d?"":d,i.saveBook(),this.home(r),h()}),Ei("skill",d=>{i.playing?i.adventure.select(d):(i.opts.skill=d,this.ui.saveOptions()),h()}),Ei("skin",d=>{let u=bh.find(f=>f.id===d);Mh(u,r)?(i.tempSkin=null,i.opts.skin=d,this.ui.saveOptions()):o&&(i.tempSkin=d),i.playing&&i.draw(0),h()}),Ei("story",d=>this.story(d)),t==="finds"&&this.findEvents()}returnBook(){this.fromBook==="pause"?this.ui.pause(this.g):this.g.playing?(this.g.resume(),this.hud(this.g)):this.ui.close()}mapLayer(t){return zt("atlas").hidden=!0,()=>{this.ui.mode="map",zt("modal").hidden=!0,zt("atlas").hidden=!1;let e=this.ui.atlas;(e.canvas.clientWidth!==e.k.w||e.canvas.clientHeight!==e.k.h)&&e.fit(),zt(t).focus({preventScroll:!0})}}story(t,e=!1){let n=zt("body").scrollTop;this.storyBack=e?this.mapLayer("cardStory"):()=>{this.album("stories",!0),zt("body").scrollTop=n};let i=this.g,r=i.book,a=Ue.get(t),l=bo[t],o=(x,g)=>'<a rel="noopener noreferrer" target="_blank" href="'+x+'">'+g+" \u2197</a>",c=t==="library"&&window.features.real,h=(x,g)=>'<figure><img src="'+x+'" alt="'+g+'"><figcaption>'+g+"</figcaption></figure>",d='<div class="readImgs">'+h(Mo(t),a.name+" \xB7 \u6821\u56ED\u6A21\u578B")+(c?h(c,"2013 \u5E74\u5B9E\u62CD \xB7 Kxy3y16r"):"")+"</div>",u=c?"<small>\u7167\u7247\u3000"+o("https://commons.wikimedia.org/wiki/File:\u9038\u592B\u56FE\u4E66\u9986-\u897F\u5357\u79D1\u6280\u5927\u5B66SWUST.jpg","Kxy3y16r \u539F\u56FE")+"\u3000"+o("https://creativecommons.org/licenses/by-sa/3.0/","CC BY-SA 3.0")+"\u3000\u672A\u4FEE\u6539</small>":"",f=[[e?"\u8FD4\u56DE\u5730\u56FE":"\u8FD4\u56DE\u6545\u4E8B",()=>this.storyBack()]];i.locked||f.unshift([i.playing?"\u524D\u5F80\u8FD9\u91CC":"\u6F2B\u6E38\u5230\u8FD9\u91CC",()=>{i.playing||i.start("tour"),i.go(a)},"primary","pin"]);let p=(r.visits[t]?"\u5230\u8BBF "+r.visits[t]+" \u6B21":"\u672A\u5230\u8BBF")+(r.swallowed.includes(t)?"\u3000\xB7\u3000\u66FE\u7ECF\u541E\u4E0B":"");this.ui.panel("story",a.name+"\u3000/\u3000"+p,l.title,d+'<div class="readText"><p>'+l.text+"</p><small>\u8D44\u6599\u6765\u81EA "+o(l.url,l.credit)+"</small>"+u+"</div>",f,!0)}boards(t){return'<div id="boardList">'+t.board.map((n,i)=>'<div class="'+(n.human?"you":"")+(n.alive?"":" out")+'"><span>'+(i+1)+'</span><b style="--rankColor:'+n.color+'">'+n.name+"</b><span>"+(n.alive?En(n.d):"\u51FA\u5C40")+"</span><span>"+n.kills+" \u51FB\u8D25</span><b>"+Ri(n.score)+" \u5206</b></div>").join("")+"</div>"}board(){let t=this.g,e=t.run,n=t.arena;t.pause(!1);let i=n?this.boards(n):this.resultStats();this.ui.panel("board",hi[e.mode]+"\u3000/\u3000\u5269\u4F59 "+Pi(Math.ceil(n?n.left:mr-e.time)),n?"\u672C\u573A\u6392\u540D":"\u6311\u6218\u8BB0\u5F55",i,[["\u7EE7\u7EED\u6E38\u620F",()=>t.resume(),"primary","playI"],["\u4E3B\u83DC\u5355",()=>t.home()]],!0)}resultStats(){let t=this.g.run;return'<div class="records">'+[["\u5F97\u5206",Ri(t.score)],["\u541E\u4E0B",Ri(t.total)+" \u4EF6"],["\u8FDE\u541E",Ri(t.best)],["\u76F4\u5F84",En(this.g.d)]].map(([e,n])=>"<div>"+e+"<strong>"+n+"</strong></div>").join("")+"</div>"}end(t){let e=this.g,n=t.mode,i=tr(n),r=i?t.win?n==="arena"?"\u62FF\u4E0B\u699C\u9996\uFF01":"\u7559\u5230\u6700\u540E\uFF01":"\u672C\u573A\u7B2C "+t.rank+" \u540D":n==="welcome"?"\u62A5\u5230\u5B8C\u6210\uFF01":n==="hunt"?"\u516D\u4EF6\u7EAA\u5FF5\u7269\uFF0C\u96C6\u9F50\u4E86\uFF01":"\u65F6\u95F4\u5230\uFF01",a=i?t.reason+"\u3000\xB7\u3000\u51FB\u8D25 "+t.kills+"\u3000\xB7\u3000"+Pi(t.time):n==="race"?"\u4E94\u5206\u949F\u7ED3\u675F\u3000/\u3000"+Ri(e.run.score)+" \u5206":n==="hunt"?Pi(e.run.time)+"\u3000/\u3000\u6C38\u4E45\u6536\u85CF\u5DF2\u66F4\u65B0":"\u4ECE\u4E1C\u95E8\u5230\u897F\u533A\u3000\xB7\u3000\u516D\u7AD9\u8DB3\u8FF9\u5DF2\u76D6\u7AE0",l=(t.stored===!1?'<p class="saveProblem">\u6D4F\u89C8\u5668\u672A\u80FD\u4FDD\u5B58\u6210\u7EE9\uFF0C\u8BB0\u5F55\u53EA\u5728\u672C\u7A97\u53E3\u6709\u6548\u3002</p>':"")+'<p class="finishTop">'+a+(t.record&&t.old?"\u3000<b>\u4E2A\u4EBA\u65B0\u7EAA\u5F55</b>":i?"\u3000<b>"+Ri(t.score)+" \u5206</b>":"")+"</p>"+(n==="survival"&&!t.win?'<div class="atExit">\u4EE5\u4E0B\u4E3A\u4F60\u51FA\u5C40\u65F6\u7684\u573A\u4E0A\u6392\u540D</div>':""),o=i?this.boards(t):n==="race"?this.resultStats():n==="welcome"?"<p>"+Di.at(-1).note+'</p><div class="postcards">'+Di.map(c=>'<div><img src="'+Mo(c.id)+'"><small>'+c.site.name+"</small></div>").join("")+"</div>":this.findGrid(!0);zt("play").hidden=!0,zt("tools").hidden=!0,this.ui.hideToasts(),e.foley.unlock(),this.ui.panel(i?"matchEnd":"questEnd",hi[n]+(i?" / "+Eg[t.difficulty]:""),r,l+o,[["\u518D\u6765\u4E00\u5C40",()=>e.start(n,!0),"primary","redo"],["\u5176\u4ED6\u6311\u6218",()=>{e.home(),this.menu()}],["\u4E3B\u83DC\u5355",()=>e.home()]],!0,!1)}hud(t){let e=t.run,n=e.mode,i=t.adventure,r=t.arena;if($i("abilities",i.playable),$i("rushBtn",!t.tour&&qd()),i.playable){let a=i.running,l=a||i.selected,o=a?.left||i.cooldown,c=i.unlocked.length+"-"+l.id+"-"+Math.ceil(o)+"-"+(a?"1":"0")+"-"+i.selected.id;c!==this.lastAbility&&(this.lastAbility=c,Mn("skillName",l.name+(o>0?" "+Math.ceil(o)+"s":"")),zt("abilityBtn").classList.toggle("casting",!!a),zt("abilityBtn").classList.toggle("cooling",!a&&o>0),zt("abilityBtn").setAttribute("aria-label","\u91CA\u653E"+i.selected.name+(o>0?"\uFF0C\u51B7\u5374\u4E2D":"")),zt("cycleBtn").hidden=i.unlocked.length===1),zt("abilityBtn").style.setProperty("--left",(100*tt(1-o/(a?l.time:l.cool))).toFixed(1)+"%")}if(t.locked){let a=Math.ceil(r?r.left:Math.max(0,mr-e.time));if(a!==this.lastClock&&(this.lastClock=a,Mn("raceClock",Pi(a)),zt("raceClock").classList.toggle("soon",a<=20)),Mn("goal",r?r.survival?"\u573A\u4E0A\u5B58\u6D3B":"\u5F53\u524D\u6392\u540D":"\u672C\u5C40\u5DF2\u541E"),Mn("amount",r?(r.survival?r.alive:r.rank)+" / 12":Ri(e.total)+" \u4EF6"),zt("stepbar").style.width=(r?(r.survival?r.alive:13-r.rank)/12:1-e.time/mr)*100+"%",r){$i("lesson",!1),Mn("raceNote",r.notice||""),zt("raceNote").classList.toggle("warning",!!(r.threat||r.zone?.outside)),zt("danger").style.opacity=r.zone?.outside?(.4+r.zone.danger*.6).toFixed(2):r.threat?".32":0;let l=r.zone;l&&Yt(t.p,l)>l.r*.8?this.ui.arrow(t,l,"\u5B89\u5168\u533A\u4E2D\u5FC3  "+Math.ceil(Yt(t.p,l))+" m"):r.threat?this.ui.arrow(t,r.threat,"\u5371\u9669  "+r.threat.name):this.ui.arrow(t,null,""),this.tagsView(t,r)}}else{if(n==="welcome"||n==="hunt"){n==="hunt"&&Mn("questLabel","\u5BFB\u5B9D\u7EBF\u7D22");let a=n==="welcome"?e.checks:e.trinkets.length;Mn("goal",n==="welcome"?e.answer?Ue.get(e.answer).name:"\u6253\u5F00\u62A5\u5230\u5361":"\u672C\u8F6E\u6536\u85CF"),Mn("amount",a+" / 6"),zt("stepbar").style.width=a*100/6+"%"}if(!t.goal&&!t.vista){let a=i.near||i.sought;if(a){let l=a.floor===t.floor,o=l?a:a.site;if(!l&&t.indoor)n==="hunt"&&Mn("questLabel",a.floor>=0?"\u53BB 4F \u897F\u7FFC":"\u4E0B\u4E00\u7AD9 \xB7 \u9986\u5916");else{let c=l?a.name:"\u56DB\u5C42\u897F\u7FFC";this.ui.arrow(t,o,c+"  "+Math.ceil(Yt(t.p,o))+" m"),zt("target").classList.add("goldMark")}}else zt("target").classList.remove("goldMark")}else zt("target").classList.remove("goldMark")}}tagsView(t,e){let n=innerWidth,i=innerHeight,r=n<580?3:5,a=0;for(let l of e.bots.filter(o=>o.alive).sort((o,c)=>Yt(t.p,o)-Yt(t.p,c))){if(a===r||Yt(t.p,l)>Math.max(125,t.range*1.6))break;let o=t.project(l.x,l.h+Math.max(1.6,.42*l.d),l.z);if(o.behind||o.x<55||o.x>n-55||o.y<Math.min(i*.3,129)||o.y>i-57||o.x<n*.15&&o.y>i*.63||o.x>n-88&&o.y>i*.58||Math.abs(o.x-n*.5)<39&&Math.abs(o.y-i*.56)<23)continue;let c=!1;for(let u=0;u<a;u++)Math.abs(o.x-this.tags[u].x)<89&&Math.abs(o.y-this.tags[u].y)<27&&(c=!0);if(c)continue;let h=this.tags[a++];h.x=o.x,h.y=o.y,h.hidden=!1,h.style.left=Math.round(o.x)+"px",h.style.top=Math.round(o.y)+"px",h.style.setProperty("--rankColor",l.color),h.className=l.edible?"prey":l.predator?"predator":"";let d=(l.shield?"\u62A4 ":l.predator?"\u907F ":l.edible?"\u541E ":"")+l.name+" "+Math.round(l.d)+"m";h.textContent!==d&&(h.textContent=d)}for(;a<this.tags.length;)this.tags[a++].hidden=!0}};var HM=atob("/+EDAWh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8APHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyI+PHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj48cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnhtcFJpZ2h0cz0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3JpZ2h0cy8iPjxkYzpjcmVhdG9yPjxyZGY6U2VxPjxyZGY6bGk+6KW/56eR5aSn6L6w6L2pPC9yZGY6bGk+PC9yZGY6U2VxPjwvZGM6Y3JlYXRvcj48ZGM6c291cmNlPmh0dHBzOi8vcHF4LTY2Ni5naXRodWIuaW8veWlrb3Utc3d1c3QvPC9kYzpzb3VyY2U+PGRjOmlkZW50aWZpZXI+WUszMS0yZTBjODJmOThjM2IvcGxheWVyLWNhcHR1cmU8L2RjOmlkZW50aWZpZXI+PGRjOnJpZ2h0cz48cmRmOkFsdD48cmRmOmxpIHhtbDpsYW5nPSJ4LWRlZmF1bHQiPuS4gOWPo+ilv+enkSBWMy4xIMK3IOa4uOaIj+WItuS9nCDCqSAyMDI2IOilv+enkeWkp+i+sOi9qeOAguesrOS4ieaWueWGheWuueiuuOWPr+WNleeLrOmAgueUqOOAgjwvcmRmOmxpPjwvcmRmOkFsdD48L2RjOnJpZ2h0cz48eG1wUmlnaHRzOldlYlN0YXRlbWVudCByZGY6cmVzb3VyY2U9Imh0dHBzOi8vcHF4LTY2Ni5naXRodWIuaW8veWlrb3Utc3d1c3QvY3JlZGl0cy5odG1sIi8+PC9yZGY6RGVzY3JpcHRpb24+PC9yZGY6UkRGPjwveDp4bXBtZXRhPiAg");function uh(s,t){let e=s.toDataURL("image/jpeg",t),n=e.indexOf(",")+1;if(!e.startsWith("data:image/jpeg;"))return e;let i=atob(e.slice(n,n+28)),r=i.charCodeAt(2)===255&&i.charCodeAt(3)===224?4+(i.charCodeAt(4)<<8)+i.charCodeAt(5):2,a=r<=i.length?r:2;return e.slice(0,n)+btoa(i.slice(0,a)+HM+i.slice(a))+e.slice(n+28)}function Pg(s){let t=s.getContext("2d"),e=s.width,n=s.height,i=Math.max(13,Math.round(Math.min(e,n)*.021)),r=Math.round(i*1.15);t.save(),t.font="600 "+i+'px "Microsoft YaHei UI","Microsoft YaHei",sans-serif',t.textAlign="right",t.textBaseline="bottom",t.fillStyle="rgba(255,255,255,.88)",t.shadowColor="rgba(10,16,22,.95)",t.shadowBlur=i*.26,t.shadowOffsetY=1,t.fillText("\u4E00\u53E3\u897F\u79D1  /  \u897F\u79D1\u5927\u8FB0\u8F69",e-r,n-r),t.restore()}var Zd=s=>String(s).padStart(2,"0"),Lg=(s,t)=>{let e=document.createElement("canvas");return e.width=s,e.height=t,e};function GM(s){let t=s.w,e=t.canvas,n=t.renderer,i=Math.min(2.3,Math.sqrt(2073600/(e.clientWidth*e.clientHeight)),2160/Math.max(e.clientWidth,e.clientHeight)),r=t.lean,a;try{t.setLean(!1),n.setPixelRatio(i),t.scheduled=!0,s.draw(0),a=Lg(e.width,e.height),a.getContext("2d",{alpha:!1}).drawImage(e,0,0)}finally{t.setLean(r),t.setSize(),s.draw(0)}return a}function WM(s,t,e){let n=t.width/t.height<.83,i=t.width/(n?890:1480),r=n?950:1540,a=t.height/i,l=a+(n?241:215),o=Lg(Math.round(r*i),Math.round(l*i)),c=o.getContext("2d",{alpha:!1});c.scale(i,i);let h="#132335",d="#f9c32d",u="#18726e";c.fillStyle="#faf6e8",c.fillRect(0,0,r,l),c.drawImage(t,30,30,r-60,a);let f=30+a,p=f+63,x=(b,w,A,v,T=h,R=1.4)=>{c.beginPath(),c.moveTo(b,w),c.lineTo(A,v),c.strokeStyle=T,c.lineWidth=R,c.stroke()},g=(b,w,A,v,T,R,P=1400,L='"Microsoft YaHei UI","Microsoft YaHei",sans-serif')=>{c.fillStyle=R,c.font=T+" "+v+"px "+L,c.fillText(b,w,A,P)},m=(b,w)=>{c.save(),c.translate(b,w),c.rotate(-.153);for(let A of[62,54])c.beginPath(),c.arc(0,0,A,0,Math.PI*2),c.strokeStyle=u,c.lineWidth=A===62?3.8:1.4,c.stroke();c.textAlign="center",g("\u9752 \u4E49",0,-19,21,800,u),x(-49,-11,49,-11,u,1.7),x(-49,18,49,18,u,1.7),g(e,0,10,17,800,u,97,"Arial"),g("SWUST",0,39,15,800,u,70,"Arial"),c.restore()};c.save(),c.translate(72,p+7),c.rotate(-.5),c.fillStyle=h,c.beginPath(),c.arc(0,0,28,0,Math.PI*2),c.fill(),c.lineWidth=6,c.strokeStyle=d,c.beginPath(),c.ellipse(0,0,40,12,0,0,Math.PI*2),c.stroke(),c.restore();let y=s.where||"\u9752\u4E49\u6821\u533A",M=s.indoor?s.route:ci[mn(s.p).near.area];return s.where===M&&(M="\u9752\u4E49\u6821\u533A"),g(y,130,p+24,n?45:52,850,h,n?568:861),g("\u897F\u5357\u79D1\u6280\u5927\u5B66   /   \u9752\u4E49\u6821\u533A",43,p+(n?101:77),n?24:23,700,h),g(M,392,p+(n?101:77),n?23:22,650,u,n?266:500),n||(x(r-546,p-18,r-546,p+78,"#9ca8a3"),g("\u4E00\u53E3\u897F\u79D1",r-507,p+15,33,850,h),g("\u6821\u56ED\u8DB3\u8FF9    "+Zd(s.book.seen.length)+"   /   "+Gt.length,r-507,p+62,23,650,u)),m(r-113,p+(n?42:28)),o}function Dg(s){let t=s.game;if(t.phase!=="play")return;let e=s.mode==="pause";t.pause(!1),s.hideToasts();try{let n=GM(t);Pg(n);let i=new Date,r=[i.getFullYear(),Zd(i.getMonth()+1),Zd(i.getDate())].join("."),a=WM(t,n,r),l=!0,o=()=>{document.getElementById("film").replaceChildren(l?a:n),document.querySelector("#actions button:nth-child(2)").textContent=l?"\u53EA\u7559\u753B\u9762":"\u52A0\u4E0A\u76F8\u6846"},c=()=>{let h=document.createElement("a");h.href=uh(l?a:n,.96),h.download="\u4E00\u53E3\u897F\u79D1-"+(t.where||"\u9752\u4E49\u6821\u533A").replace(/[\\/:*?"<>|]/g,"")+"-"+r+(l?"-\u660E\u4FE1\u7247":"")+".jpg",h.click()};s.panel("photo","QINGYI\u3000 /\u3000 CAMPUS POSTCARD","\u6821\u56ED\u7559\u5F71",'<div id="film"></div>',[["\u4FDD\u5B58\u56FE\u7247",c,"primary"],["\u53EA\u7559\u753B\u9762",()=>{l=!l,o()}],["\u7EE7\u7EED\u6E38\u73A9",()=>t.resume()]],!0),s.photoBack=()=>{e?s.pause(t):t.resume()},o()}catch{e?s.pause(t):t.resume(),s.flash("\u8FD9\u6B21\u6CA1\u80FD\u751F\u6210\u7559\u5F71\uFF0C\u8BF7\u5148\u964D\u4F4E\u753B\u8D28\u518D\u8BD5\u4E00\u6B21")}}var ca=s=>document.getElementById(s),So=720,wo=426;function XM(s,t){let e=s.w,{sky:n,weather:i,shadow:r}=e.opts,a=Co(e,t),{x:l,h:o,z:c,yaw:h,tilt:d,range:u}=a,f=a.pose||ar(l,o,c,h,d,u,51),p=document.createElement("canvas");p.width=So,p.height=wo;let x=e.lean;try{Object.assign(e.opts,{sky:"day",weather:"clear",shadow:!0}),e.setLean(!1),e.renderer.setPixelRatio(1),e.renderer.setSize(So,wo,!1),e.cam.aspect=So/wo,e.scheduled=!0,e.draw({...a,pose:f,r:0,t:1.3,floor:-1,boost:!1,pulse:0,traffic:!1},0),p.getContext("2d",{alpha:!1}).drawImage(e.canvas,0,0,So,wo)}finally{Object.assign(e.opts,{sky:n,weather:i,shadow:r}),e.setLean(x),e.setSize(),e.scheduled=!0,s.draw(0)}return p}function qM(s,t,e){let n=document.createElement("canvas");n.width=1512,n.height=592;let i=n.getContext("2d",{alpha:!1});i.fillStyle="#f9f6ec",i.fillRect(0,0,1512,592),i.fillStyle="#152032",i.font='bold 36px "Microsoft YaHei UI",sans-serif',i.fillText(s.name,28,60),i.fillStyle="#576671",i.font='600 21px "Microsoft YaHei UI",sans-serif',i.textAlign="right",i.fillText("\u4E00\u53E3\u897F\u79D1\u3000/\u3000\u9752\u4E49\u6821\u533A\u3000\xB7\u3000"+ci[s.area],1482,58);for(let[a,l]of[t,e].entries()){let o=a===0?24:768;i.drawImage(l,o,86,So,wo),i.fillStyle=a?"#daa21d":"#208b7a",i.fillRect(o+5,537,6,28),i.fillStyle="#1d2a3d",i.font='bold 22px "Microsoft YaHei UI",sans-serif',i.textAlign="left",i.fillText(a?"\u541E\u566C\u4E4B\u540E \xB7 \u672C\u5C40\u573A\u666F":"\u541E\u566C\u4E4B\u524D \xB7 \u6821\u56ED\u6A21\u578B",o+24,560)}i.textAlign="right",i.font='600 19px "Microsoft YaHei UI",sans-serif',i.fillStyle="#18726e",i.fillText("\u4E00\u53E3\u897F\u79D1  \xB7  \u897F\u79D1\u5927\u8FB0\u8F69",1482,560);let r=document.createElement("a");r.href=uh(n,.95),r.download="\u4E00\u53E3\u897F\u79D1-"+s.name+"-\u541E\u566C\u524D\u540E.jpg",r.click()}function Ng(s,t){let e=s.game;if(e.tour||e.locked||!window.cards[t.id])return;let n;try{e.w.active.size&&e.settle(),n=XM(e,t)}catch{s.flash("\u8FD9\u6B21\u6CA1\u80FD\u751F\u6210\u5BF9\u7167\u56FE\uFF0C\u8BF7\u5C1D\u8BD5\u964D\u4F4E\u753B\u8D28");return}let i=s.plus.mapLayer("cardCompare");s.plus.compareBack=i,s.panel("compare","\u9752\u4E49\u6821\u533A\u3000/\u3000\u5DE6\u53F3\u62D6\u52A8\u770B\u53D8\u5316",t.name,'<div id="comparePair"><div id="curtain"><img id="beforeGame" alt="\u5B8C\u6574\u7684\u6821\u56ED\u6A21\u578B"><div id="currentGame"></div><i></i><b>\u539F\u8C8C</b><b>\u672C\u5C40</b><input type="range" id="splitAt" min="0" max="100" value="50" aria-label="\u5DE6\u53F3\u62D6\u52A8\uFF0C\u5BF9\u6BD4\u541E\u566C\u524D\u540E" aria-valuetext="\u539F\u8C8C\u5360 50%"></div></div>',[["\u4FDD\u5B58\u5BF9\u7167\u56FE",()=>qM(t,ca("beforeGame"),n),"primary","gift-photo"],["\u8FD4\u56DE\u5730\u56FE",()=>i()]],!0);let a=ca("beforeGame"),l=ca("splitAt"),o=ca("curtain");a.src=window.cards[t.id];let c=ca("actions").firstElementChild;c.disabled=!a.complete,a.onload=()=>{c.disabled=!1},ca("currentGame").append(n);let h=u=>{let f=Math.max(0,Math.min(100,Math.round(u)));l.value=String(f),l.setAttribute("aria-valuetext","\u539F\u8C8C\u5360 "+f+"%"),o.style.setProperty("--split",f+"%")};l.oninput=()=>h(+l.value);let d=u=>{let f=o.getBoundingClientRect();h((u.clientX-f.left)*100/f.width)};l.onpointerdown=u=>{u.preventDefault(),l.setPointerCapture(u.pointerId),l.focus({preventScroll:!0}),d(u)},l.onpointermove=u=>{l.hasPointerCapture(u.pointerId)&&d(u)}}var De=s=>document.getElementById(s),dh=s=>String(s).padStart(2,"0"),jd=(s,t,e)=>{let n=document.createElement("button");return n.className=t,n.onclick=e,s.append(n),n},en=(s,t,e)=>{let n=document.createElement(t);return n.textContent=e,s.append(n),n},fh=class{constructor(t){this.atlas=t,this.ui=t.ui,this.screen=De("journal"),De("archiveBtn").onclick=()=>this.open(),De("journalBack").onclick=()=>this.back(),De("journalNext").onclick=()=>this.pick(this.next),De("nextStop").onclick=()=>this.pick(this.next)}update(t){this.g=t;let e=Gt.filter(r=>!t.book.seen.includes(r.id)),n=wi(t.goal);this.next=n?n.stops[t.goal.step]:mn(t.p,e).near,!this.next&&t.book.floors.length<5&&(this.next=Ue.get("library"));let i=De("nextStop");i.hidden=!this.next,this.next&&(i.textContent=e.length||n?"\u4E0B\u4E00\u7AD9 \xB7 "+this.next.name+"  \u2197":"\u53BB\u56FE\u4E66\u9986\u8865\u8DB3\u8FF9  \u2197")}open(){let t=this.g,e=t.book;De("atlas").inert=!0,this.ui.mode="album",this.screen.hidden=!1,this.tab="all";let n=e.seen.length===Gt.length;De("journalHeading").textContent=n?"\u8D70\u904D\u9752\u4E49\u6821\u533A":"\u6821\u56ED\u8DB3\u8FF9\u518C",De("journalTotal").textContent=dh(e.seen.length),De("journalMax").textContent=" / "+Gt.length,De("journalNext").hidden=!this.next,this.next&&(De("journalNext").textContent="\u4E0B\u4E00\u7AD9 \xB7 "+this.next.name+"  \u2197");let i=De("floorStamps");i.replaceChildren(),en(i,"span","\u9038\u592B\u56FE\u4E66\u9986");for(let l=0;l<5;l++){let o=en(i,"b",l+1+"F");o.classList.toggle("lit",e.floors.includes(l)),o.title=l+1+" \u697C"+(e.floors.includes(l)?"\u5DF2\u5230\u8BBF":"\u5C1A\u672A\u5230\u8BBF")}i.onclick=()=>this.pick(Ue.get("library"));let r=De("journalTabs");r.replaceChildren();let a=(l,o,c)=>{let h=jd(r,"",()=>{this.tab=l,this.show(),h.scrollIntoView({block:"nearest",inline:"nearest"})});h.setAttribute("data-tab",l),en(h,"span",o),en(h,"small",c)};a("all","\u5168\u90E8",Gt.length),a("walks","\u4E3B\u9898\u8DEF\u7EBF",kc.length),a("unseen","\u672A\u5230\u8BBF",Gt.length-e.seen.length),a("seen","\u5DF2\u5230\u8BBF",e.seen.length),ci.forEach((l,o)=>{let c=Gt.filter(h=>h.area===o);a(o,l,c.filter(h=>e.seen.includes(h.id)).length+"/"+c.length)}),this.show(),r.scrollLeft=0,De("journalBack").focus({preventScroll:!0})}show(){let t=this.g,e=t.book.seen,n=this.tab;for(let o of De("journalTabs").children)o.setAttribute("aria-pressed",String(o.dataset.tab===String(n)));let i=De("journalGrid");i.replaceChildren(),i.classList.toggle("walkGrid",n==="walks");let r=this.screen.querySelector("footer>span");if(r.textContent=n==="walks"?"\u70B9\u8DEF\u7EBF\u76F4\u8FBE\u8D77\u70B9\u3002\u8DDF\u7BAD\u5934\u8D70\uFF0C\u6216\u5728\u5730\u56FE\u70B9\u300C\u53BB\u8FD9\u91CC\u300D\u9010\u7AD9\u8DF3\u8F6C\u3002":"\u70B9\u56FE\u7247\u56DE\u5230\u5730\u56FE\uFF0C\u67E5\u770B\u4ECB\u7ECD\u6216\u524D\u5F80\u5730\u6807",De("journalNext").hidden=n==="walks"||!this.next,n==="walks"){this.walks(i);return}let a=Gt.filter(o=>n==="all"||n==="seen"&&e.includes(o.id)||n==="unseen"&&!e.includes(o.id)||o.area===n);n==="seen"&&a.sort((o,c)=>e.indexOf(o.id)-e.indexOf(c.id)),n==="unseen"&&a.sort((o,c)=>Math.hypot(o.x-t.p.x,o.z-t.p.z)-Math.hypot(c.x-t.p.x,c.z-t.p.z)),a.length||en(i,"p",n==="unseen"?"46 \u5904\u5730\u6807\u90FD\u5DF2\u5230\u8BBF\u3002\u9009\u300C\u5DF2\u5230\u8BBF\u300D\u53EF\u4EE5\u6309\u8DB3\u8FF9\u987A\u5E8F\u91CD\u6E38\u3002":"\u9760\u8FD1\u5730\u6807\u6216\u4ECE\u5730\u56FE\u524D\u5F80\uFF0C\u5373\u53EF\u70B9\u4EAE\u76F8\u5E94\u7684\u8DB3\u8FF9\u3002");let l=t.p;for(let o of a){let c=e.indexOf(o.id),h=jd(i,"jTile"+(c>=0?" visited":""),()=>this.pick(o));h.dataset.landmark=o.id;let d=document.createElement("img");d.draggable=!1,d.alt="",d.src=window.cards[o.id]||window.atlasArt,h.append(d),en(h,"i",c>=0?"\u2713  "+dh(c+1):dh(o.i+1)),en(h,"b",o.name),en(h,"small",ci[o.area]+"   /   "+Math.round(Math.hypot(o.x-l.x,o.z-l.z))+" m"),h.setAttribute("aria-label",o.name+"\uFF0C"+(c>=0?"\u7B2C "+(c+1)+" \u5904\u5230\u8BBF":"\u672A\u5230\u8BBF")+"\uFF0C\u5728\u5730\u56FE\u4E2D\u67E5\u770B")}i.scrollTop=0}walks(t){let e=this.g,n=wi(e.goal);kc.forEach((i,r)=>{let a=n===i,l=i.stops,o=l.filter(x=>e.book.seen.includes(x.id)).length,c=jd(t,"walkCard"+(a?" current":""),()=>{if(a){e.resume();return}e.go(l[0],i)});c.dataset.walk=i.id;let h=en(c,"span",""),d=document.createElement("img");d.alt="",d.draggable=!1,d.src=window.cards[i.cover],h.append(d),en(h,"i",(a?"\u5F15\u5BFC\u4E2D":"\u8DEF\u7EBF "+dh(r+1))+"\u3000\u7EA6 "+i.km+" km");let u=en(c,"div",""),f=en(u,"div","");en(f,"strong",i.name),en(f,"small",o===l.length?"\u5DF2\u8D70\u904D":"\u8DB3\u8FF9 "+o+" / "+l.length);let p=en(u,"p","");for(let x of l)en(p,"span",x.name);en(u,"b",a?"\u7EE7\u7EED\u53BB"+l[e.goal.step].name+"\u3000\u2192":"\u4ECE"+l[0].name+"\u51FA\u53D1\u3000\u2192")}),t.scrollTop=0}pick(t){t&&(this.back(),De("search").value="",this.atlas.select(t,!0),De("cardActions").querySelector("button").focus({preventScroll:!0}))}back(){this.hide(),this.ui.mode="map",De("archiveBtn").focus({preventScroll:!0})}hide(){this.screen.hidden=!0,De("atlas").inert=!1,De("journalGrid").replaceChildren()}};var _e=s=>document.getElementById(s),ha="#ffd23c",Ci="#fffef5",Es="#101824",YM=' "Microsoft YaHei UI","Microsoft YaHei",sans-serif',Kd={x:-1180,z:-720,w:2200,h:1980},Qi=(s,t,e)=>[(s.x-e.x)*t+e.w/2,(s.z-e.z)*t+e.h/2],Ug=(s,t,e,n,i)=>{s.save(),s.translate(t,e),s.rotate(-n),s.shadowColor="#0012",s.shadowBlur=9,s.fillStyle=Ci,s.strokeStyle=Es,s.lineWidth=i*.24,s.lineJoin="round",s.beginPath(),s.moveTo(0,-i*1.23),s.lineTo(i*.85,i*.84),s.lineTo(0,i*.49),s.lineTo(-i*.85,i*.84),s.closePath(),s.stroke(),s.fill(),s.fillStyle="#1689bb",s.scale(.52,.52),s.fill(),s.restore()};function ts(s,t,e,n,i,r=null,a=1.5){s.beginPath(),s.arc(t,e,n,0,Math.PI*2),s.fillStyle=i,s.fill(),r&&(s.strokeStyle=r,s.lineWidth=a,s.stroke())}var Jd=(s,t,e,n,i,r="#ffe878",a=2)=>{s.strokeStyle=r,s.lineWidth=a,s.beginPath(),s.moveTo(t,e),s.lineTo(n,i),s.stroke()};function Bg(s,t,e,n,i,r,a){s.beginPath(),s.roundRect(t,e,n,i,r),s.fillStyle=a,s.fill()}function kg(s,t,e,n){s.fillStyle="#234130",s.fillRect(0,0,e.w,e.h);let[i,r]=Qi(Kd,n,e);t.complete&&t.naturalWidth&&s.drawImage(t,i,r,n*Kd.w,n*Kd.h)}function Fg(s,t,e,n){s.fillStyle=Ci,s.font="900 "+n+"px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText("N",t,e),s.beginPath(),s.moveTo(t,e+n*.55),s.lineTo(t+n*.33,e+n*1.65),s.lineTo(t,e+n*1.48),s.lineTo(t-n*.33,e+n*1.65),s.fill()}function Og(s,t,e,n,i=!1){let r=t.guide;if(!t.goal)return;let a=h=>Qi(h,n,e),l=r.points?.slice(r.next)||[t.goal],o=a(t.p),c=a(t.goal);s.save(),s.beginPath(),s.moveTo(...o);for(let h of l)s.lineTo(...a(h));if(s.lineCap="round",s.lineJoin="round",s.lineWidth=i?13:6.8,s.strokeStyle="#101724c9",s.stroke(),s.lineWidth=i?7:3.9,s.strokeStyle="#ffda43",r.points||s.setLineDash([6,6]),s.stroke(),s.setLineDash([]),i){let[h,d]=a(r.turn||t.goal),u=Math.max(1,Math.hypot(h-o[0],d-o[1])/(e.w*.5-27));c=[o[0]+(h-o[0])/u,o[1]+(d-o[1])/u]}else r.turn&&ts(s,...a(r.turn),5,"white",Es,1.7);ts(s,...c,i?11:8,ha,Es,i?3:2),s.restore()}var ZM=s=>s.name,ph=class{constructor(t){this.ui=t,this.canvas=_e("carto"),this.mini=_e("mini"),this.img=new Image,this.img.onload=()=>this.render(),this.prev=-1,this.maps=[],this.touches=new Map,this.init()}init(){let t=this.canvas;_e("atlasClose").onclick=()=>this.ui.back(),_e("zoomIn").onclick=()=>this.zoomAt(1.5),_e("zoomOut").onclick=()=>this.zoomAt(1/1.5),_e("fitMap").onclick=()=>this.fit(),_e("followMap").onclick=()=>{this.k.x=this.g.p.x,this.k.z=this.g.p.z,this.k.scale=Math.max(1.6,this.k.scale),this.render()},_e("search").oninput=()=>this.list(),_e("search").onkeydown=n=>{n.code==="Enter"&&_e("placeList").querySelector("button")?.click()},this.journal=new fh(this),t.onwheel=n=>{n.preventDefault(),this.zoomAt(Math.exp(-n.deltaY*.0014),n.offsetX,n.offsetY)};let e=()=>{let n=[...this.touches.values()];return n.length>1?Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y):0};t.onpointerdown=n=>{n.preventDefault(),t.setPointerCapture(n.pointerId),this.touches.set(n.pointerId,{x:n.offsetX,y:n.offsetY}),this.down={x:n.offsetX,y:n.offsetY,moved:this.touches.size>1}},t.onpointermove=n=>{let i=this.touches.get(n.pointerId);if(!i||!this.down)return;let r=n.offsetX,a=n.offsetY,l=e();Math.hypot(r-this.down.x,a-this.down.y)>6&&(this.down.moved=!0),this.touches.set(n.pointerId,{x:r,y:a}),this.touches.size>1?l>3&&this.zoomAt(e()/l,r,a):this.down.moved&&(this.k.x-=(r-i.x)/this.k.scale,this.k.z-=(a-i.y)/this.k.scale,this.render())},t.onpointerup=n=>{this.down&&(this.touches.delete(n.pointerId),this.down.moved||this.pick(n.offsetX,n.offsetY),this.touches.size||(this.down=null))},t.onpointercancel=n=>{this.touches.delete(n.pointerId),this.down=null},window.addEventListener("resize",()=>{["map","album"].includes(this.ui.mode)&&this.fit()})}index(){if(this.catalog)return;let t=this.g.w,e=[];for(let n of t.giants)if(!(!n.ids||Gt.some(i=>i.body===n.ids[0]))&&!/^(坡顶住宅|院落|西区 [0-9]|高层住宅|校内楼栋)/.test(n.name)&&(n.type==="plaza"||n.type==="icon"||n.type==="building")){let i=mn(n).near.area,r=n.bbox,a=t.space.safe(n.x,r[5]+5)||t.space.safe(n.x,n.z);a&&e.push({...a,area:i,name:n.name,body:n.ids[0],text:"\u5728"+mn(n).near.name+"\u9644\u8FD1\u3002\u53EF\u76F4\u63A5\u5230\u697C\u5916\u89C2\u5BDF\u5468\u8FB9\u3002",yaw:0})}for(let[n,i,r]of t.geo.roads){if(e.some(u=>u.name===n)||Gt.some(u=>u.name===n))continue;let a=Math.floor(r.length/2),l=r[a-1],o=r[a],c=(l[0]+o[0])/2,h=-(l[1]+o[1])/2;if(!t.space.inside(c,h))continue;let d=mn({x:c,z:h}).near;e.push({name:n,x:c,z:h,area:d.area,text:"\u6B64\u6BB5\u9053\u8DEF\u9760\u8FD1"+d.name+"\u3002\u5728\u8DEF\u4E0A\u79FB\u52A8\u65F6\uFF0C\u5DE6\u4E0A\u89D2\u4F1A\u663E\u793A\u9644\u8FD1\u7684\u697C\u540D\u3002",yaw:Math.atan2(l[0]-o[0],o[1]-l[1])})}this.catalog=[...Gt,...e]}open(t){this.g=t,this.index(),this.journal.update(t),this.down=null,this.touches.clear(),_e("atlas").hidden=!1,_e("search").value="",_e("visited").textContent="\u8DB3\u8FF9  "+t.book.seen.length+" / "+Gt.length+"\u3000\xB7\u3000\u9986\u5185 "+t.book.floors.length+" / 5 \u5C42",this.sel=t.indoor?Gt.find(e=>e.id==="library"):t.goal?Gt.find(e=>e.id===t.goal.id)||t.goal:mn(t.p).near,this.fit(),this.select(this.sel),_e("atlasClose").focus({preventScroll:!0})}close(){this.journal.hide(),this.touches.clear(),_e("atlas").hidden=!0}fit(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight,n=Math.min(t/2260,e/2040);this.k={x:-80,z:270,w:t,h:e,scale:n,min:n*.89},this.render()}zoomAt(t,e=this.k.w/2,n=this.k.h/2){let i=this.k,r=i.scale;i.scale=tt(r*t,i.min,6),i.x+=(e-i.w*.5)*(1/r-1/i.scale),i.z+=(n-i.h*.5)*(1/r-1/i.scale),this.render()}pick(t,e){let n=[...this.hits].reverse().find(([c,h,d,u,f])=>t>=c&&t<=d&&e>=h&&e<=u);if(n){this.select(n[4]);return}let i=this.k,r=i.x+(t-i.w*.5)/i.scale,a=i.z+(e-i.h*.5)/i.scale,l=this.g.w.space;if(!l.inside(r,a)){this.ui.flash("\u8BF7\u5728\u6821\u56ED\u8F6E\u5ED3\u5185\u9009\u62E9\u843D\u70B9");return}let o=mn({x:r,z:a}).near;this.select({x:r,z:a,name:l.street(r,a)||"\u81EA\u9009\u5730\u70B9",area:o.area,text:"\u9760\u8FD1"+o.name+"\u3002\u843D\u70B9\u9047\u5230\u697C\u4F53\u65F6\uFF0C\u4F1A\u81EA\u52A8\u8C03\u6574\u5230\u9644\u8FD1\u7684\u7A7A\u5730\u3002"})}list(){let t=_e("placeList"),e=_e("search").value.trim().replace(/\s/g,"").replace("\u4E5D\u5DDE\u6E56","\u4E5D\u6D32\u6E56").toLowerCase(),n=this.g.book.seen,i=(e?this.catalog:Gt).filter(r=>!e||(r.name+ci[r.area]).toLowerCase().replace(/\s/g,"").includes(e));if(t.replaceChildren(),!i.length){t.textContent="\u6CA1\u627E\u5230\uFF0C\u8BD5\u8BD5\u201C\u56FE\u4E66\u9986\u201D\u6216\u201C\u4E1C\u82D1\u201D";return}for(let r of i){let a=document.createElement("button");a.className=(this.sel===r?"selected ":"")+(n.includes(r.id)?"visited":""),a.dataset.id=r.id||r.name;let l=document.createElement("b");l.textContent=ZM(r),a.append(l);let o=document.createElement("small");o.textContent=Math.round(Yt(r,this.g.p))+" m",a.append(o),a.onclick=()=>this.select(r,!0),t.append(a)}}select(t,e=!1){this.sel=t;let n=_e("placeList").scrollTop;this.list();let i=_e("placeList").querySelector(".selected");i?i.scrollIntoView({block:"nearest",inline:"nearest"}):_e("placeList").scrollTop=n,e&&(this.k.x=t.x,this.k.z=t.z,this.k.scale=Math.max(this.k.scale,.74));let r=_e("mapCard"),a=_e("cardCover"),l=this.g.w,o=mn(t).near.id,c=l.owners.get(t.body),h=window.cards[t.id||o]||window.atlasArt;a.style.backgroundImage='url("'+h+'")',a.querySelector("span").textContent=t.id?this.g.book.seen.includes(t.id)?"\u2713 \u5DF2\u5230\u8BBF "+(this.g.book.visits[t.id]||1)+" \u6B21"+(this.g.book.swallowed.includes(t.id)?"\u3000\xB7\u3000\u66FE\u541E\u4E0B":""):"\u672A\u5230\u8BBF":"\u5468\u8FB9 \xB7 "+mn(t).near.name,_e("cardCompare").hidden=!(t.id&&c?.state&&!this.g.tour),_e("cardCompare").onclick=()=>Ng(this.ui,t),_e("cardStory").hidden=!bo[t.id],_e("cardStory").onclick=()=>this.ui.plus.story(t.id,!0),r.querySelector("h3").textContent=t.name;let d=this.g.goal,u=d&&(t.id?d.id===t.id:!d.id&&Yt(t,d)<1),f=u&&wi(d);f&&(a.querySelector("span").textContent=f.name+"  \xB7  "+(d.step+1)+"/"+f.stops.length);let p=u&&this.g.guide.points,x=ci[t.area??mn(t).near.area]+"\u3000\xB7\u3000"+(p?"\u6CBF\u7EBF "+Math.round(this.g.guide.left):"\u76F4\u7EBF "+Math.round(Yt(t,this.g.p)))+" m",g=document.createElement("small");g.textContent=x+(c&&!this.g.tour?c.state?"\u3000\u5DF2\u541E\u566C":"\u3000\u9700 "+En(c.need):""),r.querySelector("h3").append(g),r.querySelector("p").textContent=t.id==="library"&&c?.state&&!this.g.tour?"\u672C\u5C40\u5DF2\u541E\u4E0B\u56FE\u4E66\u9986\u3002\u70B9\u300C\u5BF9\u7167\u300D\u770B\u53D8\u5316\uFF0C\u5173\u5730\u56FE\u540E\u70B9\u300C\u770B\u539F\u8C8C\u300D\u53EF\u91CD\u65B0\u8FDB\u9986\u3002":t.text||"\u4F60\u5728\u5730\u56FE\u4E0A\u6807\u8BB0\u4E86\u8FD9\u4E2A\u4F4D\u7F6E\u3002";let m=_e("cardActions");m.replaceChildren();let y=(M,_,b="secondary")=>{let w=document.createElement("button");w.textContent=M,w.className=b,w.onclick=_,m.append(w)};y("\u53BB\u8FD9\u91CC",()=>this.g.go(t),"primary"),y(u?f?"\u7ED3\u675F\u8DEF\u7EBF":"\u53D6\u6D88\u5F15\u5BFC":this.g.indoor?"\u51FA\u9986\u5F15\u5BFC":"\u8DEF\u7EBF\u5F15\u5BFC",()=>this.g.direct(u?null:t)),t.id==="library"&&!c.state&&y("\u8FDB\u9986",()=>this.g.enter(1,0,!0),"libraryEntry"),this.render()}render(){if(!this.k||_e("atlas").hidden)return;let{canvas:t,k:e,g:n}=this,i=tt(window.devicePixelRatio||1,1,2),{w:r,h:a,scale:l}=e;e.x=tt(e.x,-1130,960),e.z=tt(e.z,-660,1225),(t.width!==Math.round(r*i)||t.height!==Math.round(a*i))&&(t.width=Math.round(r*i),t.height=Math.round(a*i));let o=t.getContext("2d");o.setTransform(i,0,0,i,0,0),kg(o,this.img,e,l),o.fillStyle="#03162138",o.fillRect(0,0,r,a),o.strokeStyle="#e8fbc67a",o.lineWidth=1.1,o.beginPath();let c=b=>Qi(b,l,e);for(let[b,w]of n.w.geo.boundary)o.lineTo(...c({x:b,z:-w}));o.closePath(),o.stroke();let[h,d]=c(n.p);Og(o,n,e,l),this.hits=[];let u=[],f=r<640||a<440,p=l>.73,x=f?11:p?14:12;o.font="bold "+x+"px"+YM,o.textBaseline="middle",o.textAlign="center";let g=(b,w=!1)=>{let[A,v]=c(b);if(A<0||A>r||v<0||v>a)return;let T=n.book.seen.includes(b.id),R=Ro.includes(b.id),P=b.name.replace("\u6559\u5B66\u697C","").replace("\u884C\u653F\u697C","").replace("\u897F\u89C2\u666F\u53F0","\u897F\u5CB8").replace("\u697C A \u5EA7","\u697C").replace("\u56FE\u4E66\u9986","\u56FE\u4E66\u9986"),L=o.measureText(P).width+14,k=R||p||w,I=[A-L/2,v-x-19,A+L/2,v-6,b];!w&&(I[0]<5||I[2]>r-5||I[1]<2||u.some(([F,H,X,et])=>F<I[2]+4&&X>I[0]-4&&H<I[3]+3&&et>I[1]-3))&&(k=!1),w&&ts(o,A,v,15,"#ffce3577",ha,1.2),ts(o,A,v,w?6:R?4.5:3.3,T||w?ha:Ci,Es,1.7),this.hits.push([A-10,v-10,A+10,v+10,b]),k&&(u.push(I),this.hits.push(I),Bg(o,I[0],I[1],L,x+10,6,w?ha:"#101724de"),o.fillStyle=w?Es:T?ha:Ci,o.fillText(P,A,I[1]+x*.5+5))};for(let b of Gt)Ro.includes(b.id)&&b!==this.sel&&g(b);for(let b of Gt)!Ro.includes(b.id)&&b!==this.sel&&g(b);this.sel&&g(this.sel,!0),Ug(o,h,d,n.yaw,11),(h<0||h>r||d<0||d>a)&&ts(o,tt(h,9,r-9),tt(d,9,a-9),5,"#7dc3ff",Ci),Fg(o,r-30,26,13);let m=l<.38?200:l<.85?100:l<3?50:20,y=m*l,M=18,_=a-22;Bg(o,M-6,_-23,y+12,33,4,"#1223329a"),Jd(o,M,_,M+y,_,Ci,1.5),Jd(o,M,_,M,_-4,Ci,1.5),Jd(o,M+y,_,M+y,_-4,Ci,1.5),o.fillStyle=Ci,o.fillText(m+" m",M+y/2,_-11)}floorImage(t,e){if(this.maps[e])return this.maps[e];let n=document.createElement("canvas");n.width=288,n.height=237;let i=n.getContext("2d");i.fillStyle="#182738",i.fillRect(0,0,288,237),i.fillStyle="#afbaa4";let r=t.space.lib;for(let a=0;a<n.height;a++)for(let l=0;l<n.width;l++)r.valid(e,l/3+484,a/3+107)&&i.fillRect(l,a,1,1);return this.maps[e]=n,n}radar(t,e=!1){if(!e&&t.clock-this.prev<.1&&this.floor===t.floor)return;this.prev=t.clock,this.floor=t.floor;let n=this.mini.getContext("2d"),i=this.mini.width,r=i/2,a=t.p,l=t.indoor?3:tt(i/Math.max(t.d*4,260),.29,1.26),o={x:a.x,z:a.z,w:i,h:i};if(t.indoor){o.x=532,o.z=146,n.fillStyle="#182738",n.fillRect(0,0,i,i),n.drawImage(this.floorImage(t.w,t.floor),20,47);for(let u of t.w.indoor[t.floor])if(!u.state&&u.slices){let[f,p]=Qi(u,l,o);n.fillStyle=u.type==="shelf"?"#246454":"#586b68",n.fillRect(f-2,p-2,Math.max(u.diam*1.4,4),4)}}else{kg(n,this.img,o,l);for(let u of Gt){let[f,p]=Qi(u,l,o);Math.hypot(r-f,r-p)<r-10&&ts(n,f,p,7,t.book.seen.includes(u.id)?ha:Ci,Es,3)}Og(n,t,o,l,!0)}if(t.arena){let u=t.arena.zone;if(u){let[f,p]=Qi(u,l,o);n.save(),n.beginPath(),n.arc(f,p,u.r*l,0,Math.PI*2),n.strokeStyle="#70ffd7",n.lineWidth=5,n.stroke(),n.fillStyle="#45ffcd20",n.fill(),n.restore(),ts(n,f,p,6,"#98fadd",Es,3)}for(let f of t.arena.bots){if(!f.alive)continue;let[p,x]=Qi(f,l,o);Math.hypot(r-p,r-x)<r-10&&ts(n,p,x,tt(f.d*.44*l,9,18),f.predator?"#ff5956":f.edible?"#68ffc2":f.color,Es,3)}}else for(let u of t.adventure?.relics||[]){if(u.floor!==t.floor||Yt(u,t.p)>75)continue;let[f,p]=Qi(u,l,o);n.save(),n.translate(f,p),n.rotate(.7854),n.fillStyle="#ffe367",n.strokeStyle="#9a5f21",n.lineWidth=3,n.fillRect(-10,-10,20,20),n.strokeRect(-10,-10,20,20),n.restore()}let[h,d]=Qi(a,l,o);ts(n,h,d,24,"#111b2966"),Ug(n,h,d,t.yaw,19),Fg(n,r,21,22)}};var mh=class{constructor(t){this.ui=t,this.root=document.getElementById("landmarkLabels"),this.buttons=new Map,this.visible=[],this.items=null,this.prev=-10}build(t){this.items=Gt.map(e=>{let n=t.w.owners.get(e.body),i=n&&(n.type==="building"||n.type==="icon"),r=i?n.bbox[4]+1.7:t.w.space.height(e.x,e.z)+3,a=i?n.x:e.x,l=i?n.z:e.z;return{it:n,x:a,y:r,z:l,p:e}})}tick(t){let e=(t.labelOverride??(t.tour&&t.opts.labels))&&!t.indoor&&!t.intro;if(this.root.hidden=!e,!e)return;this.items||this.build(t);let n=innerWidth,i=innerHeight,r=n<770,a=[],l=r?2:4,o=Math.max(250,t.range*1.64);for(let h of this.items){let{it:d,p:u,x:f,y:p,z:x}=h;if(d?.state)continue;let g=Math.hypot(f-t.p.x,x-t.p.z);if(g<Math.max(12,t.range*.12)||g>o)continue;let m=t.project(f,p,x);m.behind||!isFinite(m.x)||m.x<79||m.x>n-82||m.y<(r?136:112)||m.y>i*.82||m.x>n-180&&m.y>i-225||m.x<182&&m.y>i-250||g>105&&m.y>i*.7||!t.tour&&Math.hypot(m.x-n*.5,m.y-i*.5)<Math.min(i*.26,n*.29)||a.push({pt:m,p:u,d:g})}a.sort((h,d)=>h.d-d.d);let c=[];for(let h of a)if(!c.some(d=>Math.abs(h.pt.x-d.pt.x)<(r?128:148)&&Math.abs(h.pt.y-d.pt.y)<65)&&(c.push(h),c.length>=l))break;for(let h of this.visible)c.some(d=>d.p.id===h)||(this.buttons.get(h).hidden=!0);this.visible=[];for(let{p:h,pt:d,d:u}of c){let f=this.buttons.get(h.id);if(!f){f=document.createElement("button"),f.type="button",f.title="\u6253\u5F00"+h.name+"\u56FE\u9274";let x=document.createElement("b");x.textContent=h.name,f.append(x,document.createElement("small")),f.onclick=()=>{this.ui.map(),this.ui.atlas.select(h,!0)},this.buttons.set(h.id,f),this.root.append(f)}f.hidden=!1,f.classList.toggle("seen",t.book.seen.includes(h.id));let p=Math.round(u)+" m";f.lastChild.textContent!==p&&(f.lastChild.textContent=p),f.style.transform="translate("+Math.round(d.x)+"px,"+Math.round(d.y)+"px) translate(-50%,-100%)",this.visible.push(h.id)}}};var rt=s=>document.getElementById(s),ua=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>',nn=(s,t)=>{let e=rt(s);e.textContent!==String(t)&&(e.textContent=t)},ne=(s,t)=>{let e=rt(s);e.hidden===!!t&&(e.hidden=!t)};function Ne(s,t){rt(s).addEventListener("click",e=>{e.preventDefault(),t(e),e.detail&&rt(s).blur()})}var Zn=s=>s.toLocaleString("zh-CN");var sn=matchMedia("(pointer:coarse)").matches,jM=sn?"<span>\u5DE6\u4FA7\u79FB\u52A8</span><span>\u53F3\u4FA7\u6ED1\u52A8\u770B\u56DB\u5468</span><span>\u957F\u6309\u5438\u529B\u952E</span>":"<span><kbd>WASD</kbd> \u79FB\u52A8</span><span><kbd>\u7A7A\u683C</kbd> \u5F3A\u5438</span><span><kbd>M</kbd> \u6821\u56ED\u5730\u56FE</span><span><kbd>Q</kbd> \u6362\u89C6\u89D2</span>",Sn=(s,t,e="")=>'<button data-set="'+s+'"><span>'+t+(e?"<br><small>"+e+"</small>":"")+"</span><strong></strong></button>",To={sky:[["day","\u6674\u663C"],["dusk","\u9EC4\u660F"],["night","\u591C\u665A"],["cycle","\u81EA\u52A8\u6D41\u901D"]],weather:[["clear","\u6674\u6717"],["rain","\u7EC6\u96E8"],["mist","\u8584\u96FE"]],difficulty:[["easy","\u8F7B\u677E"],["normal","\u6807\u51C6"],["hard","\u9AD8\u624B"]],camera:[["follow","\u8DDF\u968F"],["free","\u81EA\u7531"],["map","\u6218\u7565"]],turnSpeed:[[.65,"\u8212\u7F13"],[1,"\u6807\u51C6"],[1.4,"\u7075\u654F"]],lookSpeed:[[.65,"\u6162"],[1,"\u6807\u51C6"],[1.4,"\u5FEB"]]},zg=(s,t)=>To[s]?.find(e=>e[0]===t)?.[1]||"",$d=[1,.83,.68],Vg=s=>Math.log(s/.16)/Math.log(320/.16),gh=class{constructor(t){this.opts=t,this.game=null,this.mode="",this.toastTimer=0,this.arrTimer=0,this.lastPop=-1,this.plus=new hh(this),this.atlas=new ph(this),this.labels=new mh(this),this.soundState(),rt("hintBar").innerHTML=jM,rt("runningKeys").innerHTML="<span><kbd>WASD</kbd> \u79FB\u52A8</span><span><kbd>Shift</kbd> \u75BE\u884C</span><span>\u53F3\u952E\u65CB\u8F6C</span><span>\u6EDA\u8F6E\u7F29\u653E</span>",Ne("reload",()=>location.reload()),Ne("vol",()=>this.set("sound")),Ne("how",()=>{this.game&&this.instructions()}),Ne("mapBtn",()=>this.map()),Ne("minibtn",()=>this.map()),Ne("task",()=>this.map()),rt("task").onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),r.stopPropagation(),this.map())},Ne("cameraBtn",()=>this.set("camera")),Ne("settingsBtn",()=>{this.game&&this.settings()});let e=-1;rt("changeView").onpointerdown=r=>{e=r.pointerType==="touch"?performance.now():-1},rt("changeView").onpointercancel=()=>{e=-1},Ne("changeView",()=>{let r=e>=0&&performance.now()-e>490;e=-1,this.game.changeView(r),r&&this.flash("\u955C\u5934\u5DF2\u590D\u4F4D")}),Ne("preview",()=>this.game.togglePreview()),Ne("pauseBtn",()=>this.game.pause()),Ne("cancelMark",()=>this.game.direct(null)),Ne("shrink",()=>this.game.resize(-1)),Ne("enlarge",()=>this.game.resize(1)),Ne("restoreSize",()=>this.game.resize(0)),Ne("finalBtn",()=>this.finalQuestion()),rt("sizeRange").oninput=()=>this.game.setDiameter(.16*(320/.16)**(+rt("sizeRange").value/1e3)),rt("sizeRange").onchange=()=>{rt("sizeRange").blur()};let n=(r,a,l)=>a.forEach((o,c)=>{let h=document.createElement("button");h.textContent=o,h.onclick=()=>{l(c),h.blur()},rt(r).append(h)});n("floorBar",["1F","2F","3F","4F","5F"],r=>this.game.enter(r,this.game.zone??0)),n("zoneBar",go,r=>this.game.enter(this.game.floor,r)),Ne("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{this.flash("\u53EF\u4F7F\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u529F\u80FD")}}),document.addEventListener("fullscreenchange",()=>{let r=!!document.fullscreenElement;rt("full").innerHTML=ua(r?"contract":"expand"),rt("full").title=r?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",rt("full").setAttribute("aria-label",rt("full").title)}),Ne("startBtn",()=>this.game.start("free")),Ne("practiceBtn",()=>this.game.start("tour")),Ne("sandBtn",()=>this.game.start("sandbox")),Ne("fresh",()=>this.confirmNew("free")),Ne("close",()=>this.back()),Ne("action",()=>this.game.action());let i=rt("suck");i.addEventListener("pointerdown",r=>{this.game.paused||(r.preventDefault(),i.setPointerCapture(r.pointerId),this.game.foley.start(),this.game.power(!0))});for(let r of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(r,()=>this.game?.power(!1));rt("modal").addEventListener("click",r=>{r.target===rt("modal")&&this.mode!=="won"&&this.back()})}progress(t,e){nn("loadMsg",e),nn("pct",t+"%"),rt("loadbar").style.width=t+"%"}fail(t){ne("title",!0),ne("load",!0),ne("launchReady",!1),ne("play",!1),ne("reload",!0),this.progress(0,t)}reset(){this.lastSig="",this.lastMarks="",this.lastAct="",this.lastPop=-1,this.note="",this.told=!1}ready(){ne("launchReady",!0),ne("load",!1),document.body.classList.remove("waiting")}soundState(){let t=this.opts.sound;rt("vol").innerHTML=ua(t?"sound":"silent"),rt("vol").title=t?"\u5173\u95ED\u97F3\u6548":"\u6253\u5F00\u97F3\u6548",rt("vol").setAttribute("aria-label",rt("vol").title)}saveOptions(){As(lr,this.opts)}set(t){if(To[t]){let e=To[t],n=e[(e.findIndex(i=>i[0]===this.opts[t])+1)%e.length][0];t==="camera"?(this.game?.cameraMode(n),this.mode||this.flash({follow:"\u667A\u80FD\u8DDF\u968F \xB7 \u6301\u7EED\u79FB\u52A8\u65F6\u8F6C\u5411",free:"\u81EA\u7531\u73AF\u7ED5 \xB7 \u62D6\u52A8\u8C03\u6574\u671D\u5411",map:"\u6218\u7565\u4FEF\u89C6 \xB7 \u4FDD\u6301\u671D\u5411"}[n])):this.opts[t]=n}else t==="ratio"?(this.opts.ratio=$d[($d.indexOf(this.opts.ratio)+1)%$d.length],this.game?.w.setSize()):this.opts[t]=!this.opts[t];As(lr,this.opts),(t==="auto"||t==="ratio")&&this.game.w.resetTuning(),t==="sound"&&(this.soundState(),this.opts.sound?(this.game?.foley.start(),this.game?.foley.bite("tiny",1)):this.game?.foley.mute()),this.game&&(this.game.w.scheduled=!0,this.game.playing&&this.game.paused&&this.game.p&&this.game.draw(0)),this.settingsState()}settingsState(){document.querySelectorAll("[data-set]").forEach(t=>{let e=t.dataset.set,n=this.opts[e];t.querySelector("strong").textContent=To[e]?zg(e,n):e==="ratio"?Math.round(n*100)+"%":n?"\u5F00\u542F":"\u5173\u95ED",!To[e]&&e!=="ratio"&&t.setAttribute("aria-pressed",n)})}flash(t){clearTimeout(this.ft),nn("flash",t),rt("flash").classList.add("on"),this.ft=setTimeout(()=>rt("flash").classList.remove("on"),2300)}hideToasts(){clearTimeout(this.arrTimer),clearTimeout(this.toastTimer),clearTimeout(this.ft),rt("flash").classList.remove("on"),rt("msg").classList.remove("on"),rt("arrive").classList.remove("on")}toast(t,e,n=1830){this.hideToasts(),sn&&e&&(e=e.replaceAll("\u6309\u4F4F\u7A7A\u683C","\u957F\u6309\u5438\u529B\u952E").replaceAll("\u6309 E","\u70B9\u51FB\u6309\u94AE")),rt("msg").querySelector("b").textContent=t,rt("msg").querySelector("span").textContent=e||"",rt("msg").classList.add("on"),this.toastTimer=setTimeout(()=>rt("msg").classList.remove("on"),n)}pop(t,e,n){if(this.opts.calm||this.game.clock-this.lastPop<.136)return;let i=this.game,r=i.project(i.p.x,i.p.h,i.p.z);if(r.behind)return;this.lastPop=this.game.clock;let a=document.createElement("i");a.textContent="+"+Zn(t),a.style.left=Math.floor(r.x-32+Math.random()*42)+"px",a.style.top=r.y-tt(innerHeight*.09,42,100)+"px",a.addEventListener("animationend",()=>a.remove(),{once:!0}),rt("scoreFx").append(a)}arrival(t,e){this.hideToasts();let n=rt("arrive");n.querySelector("small").textContent=e,n.querySelector("b").textContent=t,n.classList.add("on"),this.arrTimer=setTimeout(()=>n.classList.remove("on"),this.opts.calm?920:1850)}home(t,e){this.reset(),this.close(),this.hideToasts(),this.darkness(0),this.plus.home(e),document.body.dataset.page="home",ne("tools",!0),ne("play",!1),ne("title",!0),ne("mapBtn",!1),ne("pauseBtn",!1),ne("settingsBtn",!0),ne("fresh",!!t),nn("startLabel",t?"\u7EE7\u7EED\u541E\u566C":"\u81EA\u7531\u541E\u566C"),nn("saveLabel",t?"\u76F4\u5F84 "+En(t.diameter)+"\u3000/\u3000\u5DF2\u541E "+Zn(t.total)+" \u4EF6":""),nn("highscore",e.seen.length?"\u8DB3\u8FF9 "+e.seen.length+" / "+Gt.length:"")}begin(t){this.reset(),this.close(),this.hideToasts(),this.darkness(0),document.body.dataset.page="game",this.plus.begin(t),ne("settingsBtn",!1),ne("title",!1),ne("play",!0),ne("tools",!0),ne("mapBtn",!0),ne("pauseBtn",!0),rt("scoreFx").replaceChildren(),rt("combo").classList.remove("active"),rt("target").hidden=!0,rt("scene").focus({preventScroll:!0}),this.atlas.prev=-1}view(t){rt("cameraBtn").querySelector("span").textContent=zg("camera",t.opts.camera),rt("changeView").querySelector("span").textContent=t.opts.camera==="map"?"\u8FD1\u666F":t.vista?"\u8D70\u8FD1":(t.tour?["\u8FD1\u666F","\u4EBA\u773C","\u4FEF\u89C6"]:["\u8FD1\u666F","\u4FEF\u89C6"])[t.view],ne("preview",!t.locked&&(!t.tour||t.preview)),rt("preview").querySelector("span").textContent=t.preview?"\u56DE\u6E38\u620F":"\u770B\u539F\u8C8C",rt("preview").classList.toggle("active",t.preview),ne("scaleBox",!t.locked&&!t.tour&&(t.sandbox||t.ceiling>.31)),ne("floorBox",t.indoor),t.indoor&&(Array.from(rt("floorBar").children).forEach((e,n)=>e.classList.toggle("active",t.floor===n)),Array.from(rt("zoneBar").children).forEach((e,n)=>e.classList.toggle("active",(t.zone??0)===n))),nn("suckText",t.tour?"\u75BE\u884C":"\u5438\u529B"),nn("round",t.preview?"\u539F\u8C8C":{free:"\u81EA\u7531",sandbox:"\u6C99\u76D2",tour:"\u6F2B\u6E38",hunt:"\u5BFB\u5B9D",welcome:"\u62A5\u5230",race:"\u8BA1\u65F6",arena:"\u7ADE\u6280",survival:"\u751F\u5B58"}[t.run.mode]),this.atlas.radar(t,!0)}panel(t,e,n,i,r,a=!1,l=!0){if(this.mode=t,this.hideToasts(),ne("modal",!0),ne("close",l),nn("modalTitle",n),nn("modalTag",e),["pause","won","questEnd","matchEnd"].includes(t)){let h=document.createElement("span");h.className="gameByline",h.textContent="\u897F\u79D1\u5927\u8FB0\u8F69 \u5236\u4F5C",rt("modalTag").append(h)}let o=rt("panel");o.dataset.screen=t,o.classList.toggle("wide",a),o.scrollTop=0,rt("body").innerHTML=i,rt("body").scrollTop=0;let c=rt("actions");c.replaceChildren();for(let[h,d,u="secondary",f=null]of r){let p=document.createElement("button");p.className=u,p.innerHTML=(f?ua(f):"")+h,p.onclick=d,c.append(p)}o.querySelectorAll("[data-set]").forEach(h=>{h.onclick=()=>this.set(h.dataset.set)}),this.settingsState(),setTimeout(()=>{this.mode===t&&(rt("actions").querySelector("button.primary")||o.querySelector("button:not([hidden])"))?.focus({preventScroll:!0})},30)}close(){this.mode==="photo"&&(rt("body").replaceChildren(),rt("actions").replaceChildren(),this.photoBack=null),ne("modal",!1),this.atlas.close(),this.mode=""}back(){let t=this.game;if(!this.plus.back(this.mode)){if(this.mode==="won"){t.home();return}if(this.mode==="photo"){this.photoBack?.();return}if(this.mode==="album"){this.atlas.journal.back();return}if(this.mode==="map"){t.resume();return}if(this.mode==="pause"||this.mode==="end"){t.resume();return}if(t.playing&&t.paused){this.pause(t);return}this.close()}}settings(){let t=this.game;t.playing&&t.pause(!1),this.panel("settings","OPTIONS\u3000/\u3000\u504F\u597D\u8BBE\u7F6E","\u955C\u5934\u4E0E\u73AF\u5883",'<div class="prefGroup"><h3>\u955C\u5934\u63A7\u5236</h3><div class="prefs">'+Sn("camera","\u955C\u5934\u6A21\u5F0F","\u8DDF\u968F\u884C\u8FDB\u65B9\u5411\uFF0C\u4E5F\u53EF\u9009\u81EA\u7531\u6216\u6218\u7565")+Sn("turnSpeed","\u8DDF\u968F\u901F\u5EA6")+Sn("lookSpeed","\u73AF\u987E\u7075\u654F\u5EA6")+Sn("calm","\u51CF\u5C11\u52A8\u6548","\u5F31\u5316\u9707\u52A8\u3001\u8DF3\u8FC7\u5F00\u573A")+Sn("drama","\u9996\u6B21\u541E\u697C\u7279\u5199")+'</div></div><div class="prefGroup"><h3>\u6821\u56ED\u73AF\u5883</h3><div class="prefs">'+Sn("sky","\u65F6\u95F4")+Sn("weather","\u5929\u6C14")+Sn("scenery","\u52A8\u6001\u666F\u7269")+Sn("sound","\u97F3\u6548")+Sn("ambient","\u73AF\u5883\u58F0","\u968F\u5730\u70B9\u3001\u5929\u6C14\u53D8\u5316")+'</div></div><div class="prefGroup"><h3>\u753B\u9762\u4E0E\u63D0\u793A</h3>'+this.prefs()+"</div>",[["\u5B8C\u6210",()=>this.back(),"primary"]],!0)}prefs(){return'<div class="prefs">'+Sn("shadow","\u5B9E\u65F6\u9634\u5F71","\u5361\u987F\u65F6\u53EF\u5148\u5173\u95ED")+Sn("auto","\u81EA\u9002\u5E94\u753B\u8D28","\u7E41\u5FD9\u65F6\u7B80\u5316\u5149\u7167\u3001\u964D\u4F4E\u5206\u8FA8\u7387")+Sn("ratio","\u5206\u8FA8\u7387\u4E0A\u9650","\u70B9\u51FB\u5728\u4E09\u6863\u4E4B\u95F4\u5207\u6362")+Sn("labels","\u6F2B\u6E38\u65F6\u663E\u793A\u9644\u8FD1\u5730\u6807","L \u53EF\u5728\u672C\u5C40\u5F00\u5173\u5730\u6807")+Sn("follow","\u63D0\u793A\u9644\u8FD1\u80FD\u541E\u7684\u7269\u54C1")+"</div>"}instructions(){let t=this.game;t.playing&&t.pause(!1);let e=[[sn?"\u5DE6\u4FA7\u62D6\u52A8":"WASD / \u65B9\u5411\u952E / \u5DE6\u952E\u62D6\u52A8","\u79FB\u52A8\uFF0C\u9760\u8FD1\u5C0F\u7269\u4EF6\u81EA\u52A8\u541E\u566C"],[sn?"\u53F3\u4FA7\u6ED1\u52A8 / \u53F3\u4FA7\u53CC\u6307\u7F29\u653E":"\u53F3\u952E\u62D6\u52A8 / \u6EDA\u8F6E","\u73AF\u987E\u56DB\u5468\u3001\u8C03\u6574\u955C\u5934"],[sn?"\u957F\u6309\u5438\u529B":"\u6309\u4F4F\u7A7A\u683C","\u589E\u5F3A\u5438\u529B\uFF0C\u591F\u5927\u65F6\u541E\u697C\u548C\u6E56"],[sn?"\u955C\u5934\u6A21\u5F0F":"B","\u667A\u80FD\u8DDF\u968F\u3001\u81EA\u7531\u73AF\u7ED5\u3001\u6218\u7565\u4FEF\u89C6"],[sn?"\u6280\u80FD\u6309\u94AE":"X / Z / J","\u91CA\u653E\u3001\u5207\u6362\u6280\u80FD\u3001\u6253\u5F00\u624B\u518C\u6216\u4EFB\u52A1"],[sn?"\u5207\u6362\u89C6\u89D2":"Q / R",sn?"\u70B9\u6309\u5207\u6362\uFF0C\u957F\u6309\u590D\u4F4D\uFF0C\u6F2B\u6E38\u53EF\u5207\u6362\u4EBA\u773C\u89C6\u89D2":"\u6362\u89C6\u89D2 / \u590D\u4F4D\uFF0C\u6F2B\u6E38\u53EF\u7528\u4EBA\u773C\u89C6\u89D2"],[sn?"\u5730\u56FE":"M / Shift","\u4F20\u9001\u3001\u8DEF\u7EBF\u5F15\u5BFC\u3001\u8DB3\u8FF9\u518C / \u75BE\u884C"],[sn?"\u9986\u5185\u697C\u5C42\u952E":"E / 1 \u81F3 5","\u56FE\u4E66\u9986\u9644\u8FD1\u8FDB\u51FA\uFF0C\u8FDB\u9986\u540E\u9009\u697C\u5C42"],[sn?"\u76F4\u5F84\u6ED1\u6746":"\u2212\u3000+\u30000","\u7F29\u5C0F\u3001\u653E\u5927\u3001\u6062\u590D\u6700\u5927\u76F4\u5F84"],[sn?"\u6682\u505C \u203A \u7559\u5F71":"C","\u62CD\u4E0B\u5F53\u524D\u89C6\u91CE\uFF0C\u53EF\u4EE5\u4FDD\u5B58\u65E0\u754C\u9762\u56FE\u6216\u660E\u4FE1\u7247"],[sn?"\u770B\u539F\u8C8C":"T","\u4E34\u65F6\u770B\u5B8C\u6574\u6821\u56ED\uFF0C\u518D\u6B21\u5207\u56DE\u7EE7\u7EED\u541E\u566C"]];this.panel("help","HOW TO PLAY","\u600E\u4E48\u73A9","<p>\u4ECE\u4E1C\u95E8\u7684\u77F3\u5B50\u548C\u82B1\u8349\u5F00\u59CB\u3002\u60F3\u53BB\u54EA\u513F\u90FD\u884C\uFF0C\u6253\u5F00\u5730\u56FE\u5C31\u80FD\u5230\u8FBE\u3002\u8D70\u5230\u5730\u6807\u4F1A\u7559\u4E0B\u8DB3\u8FF9\uFF0C\u541E\u6389\u5B83\u4E5F\u4E0D\u4F1A\u4E22\u5931\u4ECB\u7ECD\u3002</p>"+e.map(([n,i])=>'<div class="line"><b>'+n+"</b><span>"+i+"</span></div>").join("")+'<p class="muted">\u81EA\u7531\u541E\u566C\u8FBE\u5230 '+yo+" \u7C73\u540E\uFF0C\u53EF\u9009\u62E9\u541E\u4E0B\u5168\u6821\u3002\u6C99\u76D2\u80FD\u76F4\u63A5\u8C03\u6574\u76F4\u5F84\u3002\u4E94\u79CD\u63A2\u7D22\u4E0E\u6210\u957F\u73A9\u6CD5\u5206\u522B\u5B58\u6863\u3002\u8BA1\u65F6\u4E0E\u5BF9\u6218\u53EA\u8BB0\u5F55\u6210\u7EE9\uFF0CM \u67E5\u770B\u672C\u5C40\u3002"+(sn?"":" L \u5730\u6807\u540D\uFF0CV \u97F3\u6548\uFF0CF \u5168\u5C4F\uFF0CEsc \u6682\u505C\u3002")+"</p>",[["\u77E5\u9053\u4E86",()=>t.playing?t.resume():this.close(),"primary"]],!0)}confirmNew(t){this.panel("reset","NEW GAME","\u91CD\u65B0\u5F00\u59CB"+hi[t]+"\uFF1F","\u4EC5\u91CD\u7F6E\u8FD9\u4E2A\u6A21\u5F0F\u7684\u8FDB\u5EA6\u3002\u5176\u4ED6\u6A21\u5F0F\u3001\u5DF2\u5230\u8BBF\u7684\u5730\u6807\u548C\u56FE\u9274\u4FDD\u7559\u3002",[["\u53D6\u6D88",()=>this.back(),"primary"],["\u91CD\u65B0\u5F00\u59CB",()=>this.game.start(t,!0)]])}map(){if(this.game.phase==="play"){if(this.game.locked){this.plus.board();return}this.game.pause(!1),this.close(),this.hideToasts(),this.mode="map",this.atlas.open(this.game)}}pause(t){this.panel("pause",(t.locked?"\u672C\u5C40\u5DF2\u6682\u505C":t.failedSave||t.bookFailed?"\u5B58\u6863\u5931\u8D25 \xB7 \u4EC5\u672C\u6B21\u6709\u6548":"\u5DF2\u81EA\u52A8\u4FDD\u5B58")+"\u3000 /\u3000"+hi[t.run.mode],"\u6B47\u4E00\u4F1A\u513F",'<div class="summary">'+t.where+"\u3000\xB7\u3000\u8DB3\u8FF9 "+t.book.seen.length+" / "+Gt.length+"\u3000\xB7\u3000\u5DF2\u541E\u566C "+Zn(t.run.total)+' \u4EF6</div><div class="links"><button id="history">\u8BB0\u5F55</button><button id="photoBtn">\u7559\u5F71</button><button id="how2">\u73A9\u6CD5</button><button id="newAgain">\u91CD\u5F00</button><button id="prefsBtn">\u8BBE\u7F6E</button></div>'+(t.locked?"":'<button id="manualLink">'+ua("medal")+"\u6210\u957F\u624B\u518C<span>"+t.book.badges.length+" \u679A\u52CB\u7AE0</span>"+ua("next")+"</button>")+'<button id="cameraRow" data-set="camera"><span>\u955C\u5934\u6A21\u5F0F\u3000<kbd>B</kbd></span><strong></strong></button>',[["\u7EE7\u7EED",()=>t.resume(),"primary","playI"],[t.locked?t.arena?"\u6392\u540D":"\u5F97\u5206":"\u5730\u56FE",()=>this.map(),"secondary",t.locked?"cup":"locs"],["\u4E3B\u83DC\u5355",()=>t.home(),"secondary","exit"]]),rt("manualLink")&&(rt("manualLink").onclick=()=>this.plus.album()),rt("prefsBtn").onclick=()=>this.settings(),rt("newAgain").onclick=()=>this.confirmNew(t.run.mode),rt("photoBtn").onclick=()=>this.photo(),rt("how2").onclick=()=>this.instructions(),rt("history").onclick=()=>this.collection()}photo(){Dg(this)}collection(){let t=this.game,e=t.run,n=Object.entries(e.count).sort((i,r)=>r[1]-i[1]);this.panel("history","\u672C\u5C40\u3000/\u3000"+Pi(e.time),"\u541E\u566C\u8BB0\u5F55","<p>\u5F97\u5206 "+Zn(e.score)+"\u3000\xB7\u3000\u6700\u9AD8\u8FDE\u541E "+Zn(e.best)+"\u3000\xB7\u3000\u5927\u578B\u7269\u4EF6 "+e.large+"</p>"+(n.length?'<div class="counts">'+n.map(([i,r])=>"<div>"+oa[i]+"<b>"+Zn(r)+"</b></div>").join("")+"</div>":"\u672C\u5C40\u6682\u65F6\u6CA1\u6709\u541E\u566C\u8BB0\u5F55\u3002")+"<p>\u6821\u56ED\u8DB3\u8FF9 "+t.book.seen.length+" / "+Gt.length+"\u3000\xB7\u3000\u56FE\u4E66\u9986 "+t.book.floors.length+" / 5 \u5C42</p>",[["\u8FD4\u56DE",()=>this.back(),"primary"],[t.locked?t.arena?"\u672C\u573A\u6392\u540D":"\u6311\u6218\u8BB0\u5F55":"\u6821\u56ED\u56FE\u9274",()=>this.map()]],!0)}finalQuestion(){let t=this.game;t.endAllowed&&(t.pause(!1),this.panel("end","\u9752\u4E49\u6821\u533A\u3000/\u3000\u6700\u540E\u4E00\u53E3","\u541E\u4E0B\u6574\u4E2A\u6821\u56ED\uFF1F","\u9ED1\u6D1E\u4F1A\u541E\u4E0B\u5269\u4F59\u7684\u5EFA\u7B51\u3001\u6797\u5730\u548C\u9053\u8DEF\u3002\u7ED3\u7B97\u540E\u53EF\u4EE5\u56DE\u5230\u8FD9\u4E00\u523B\uFF0C\u7EE7\u7EED\u6536\u96C6\u6821\u56ED\u8DB3\u8FF9\u3002",[["\u541E\u4E0B\u5168\u6821",()=>t.beginEnd(),"primary","vortex"],["\u518D\u901B\u901B",()=>t.resume()]]))}cinema(){ne("tools",!1),ne("play",!1),this.hideToasts()}darkness(t){rt("veil").style.opacity=t}finish(t){let e=t.run;this.darkness(.67),this.panel("won",(t.sandbox?"\u6C99\u76D2\u7ED3\u5C40":"\u81EA\u7531\u541E\u566C \xB7 \u901A\u5173")+"\u3000/\u3000"+Pi(e.time),"\u4E00\u53E3\uFF0C\u5403\u904D\u897F\u79D1\u3002",(t.failedSave||t.bookFailed?'<p class="saveProblem">\u672C\u6B21\u8FDB\u5EA6\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\uFF0C\u4ECD\u53EF\u56DE\u5230\u7EC8\u5C40\u524D\u3002</p>':"")+"<p>\u9752\u4E49\u6821\u533A\u5DF2\u88AB\u6574\u4E2A\u541E\u4E0B\u3002\u6700\u540E\u4E00\u53E3\u4E4B\u524D\uFF0C\u4F60\u541E\u4E86 "+Zn(e.total)+" \u4EF6\u7269\u54C1\uFF0C\u5176\u4E2D\u5305\u62EC "+Zn(e.large)+' \u4E2A\u5927\u578B\u76EE\u6807\u3002</p><div class="counts"><div>\u672C\u5C40\u5F97\u5206<b>'+Zn(e.score)+"</b></div><div>\u6700\u9AD8\u8FDE\u541E<b>"+Zn(e.best)+"</b></div><div>\u6821\u56ED\u8DB3\u8FF9<b>"+t.book.seen.length+" / "+Gt.length+"</b></div><div>\u9986\u5185\u63A2\u7D22<b>"+t.book.floors.length+" / 5</b></div></div>",[["\u56DE\u5230\u7EC8\u5C40\u524D",()=>t.start(e.mode,!1,e),"primary"],["\u6821\u56ED\u6F2B\u6E38",()=>t.start("tour")],["\u4E3B\u83DC\u5355",()=>t.home()]],!0,!1)}arrow(t,e,n){if(ne("target",!!e),!e)return;let i=e.x-t.p.x,r=e.z-t.p.z,a=Math.cos(t.yaw),l=Math.sin(t.yaw),o=i*a-r*l,c=i*l+r*a,h=Math.atan2(c,o),d=Math.min(innerWidth*.35,innerWidth*.5-Math.min(106,innerWidth*.28)),u=Math.max(55,innerHeight*.31),f=rt("target");f.style.left=innerWidth*.5+d*Math.cos(h)+"px",f.style.top=innerHeight*.5+u*Math.sin(h)+"px",rt("ti").style.transform="rotate("+(h+Math.PI/2)+"rad)",f.querySelector("span").textContent=n}live(t){let e=t.run,n=rt("sizeRange");if(this.mode||t.phase!=="play")return;let i=t.clock-t.lastMeal;nn("place",t.where),nn("goal",t.indoor?t.route+" \xB7 \u697C\u5C42\u8DB3\u8FF9":t.localLabel||"\u6821\u56ED\u8DB3\u8FF9"),nn("amount",t.indoor?t.book.floors.length+" / 5":t.book.seen.length+" / "+Gt.length),rt("stepbar").style.width=(t.indoor?t.book.floors.length/5:t.book.seen.length/Gt.length)*100+"%",nn("meter",t.vista?"\u5730\u6807\u5168\u666F":t.tour?["\u4FEF\u77B0\u6821\u56ED","\u8FD1\u666F\u6F2B\u6E38","\u4EBA\u773C\u89C6\u89D2"][t.view]:En(t.d)),nn("scorenum",t.tour?"":Zn(e.total)+" \u4EF6\u3000\xB7\u3000"+Zn(e.score)+" \u5206"),ne("scaleBox",!t.locked&&!t.tour&&(t.sandbox||t.ceiling>.31));let r=Math.max(1,Math.round(Vg(t.ceiling)*1e3));+n.max!==r&&(n.max=String(r));let a=Math.round(Vg(t.targetD)*1e3);+n.value!==a&&(n.value=String(a)),rt("shrink").disabled=t.targetD<=.1601,rt("enlarge").disabled=t.targetD>=t.ceiling-.002,rt("restoreSize").disabled=t.targetD>=t.ceiling-.002,rt("suck").classList.toggle("on",t.hold),ne("finalBtn",t.endAllowed);let l=t.indoor?"\u79BB\u5F00\u56FE\u4E66\u9986":t.nearLibrary?"\u8FDB\u5165\u9038\u592B\u56FE\u4E66\u9986":"";if(ne("action",!!l),l&&l!==this.lastAct&&(rt("action").innerHTML=ua(t.indoor?"exit":"next")+l+"<kbd>E</kbd>",this.lastAct=l),i<1.72&&t.streak>=3&&!t.tour){let u="<strong>\xD7"+t.streak+"</strong> "+t.lastName;this.combo!==u&&(rt("combo").innerHTML=u,this.combo=u),rt("combo").classList.add("active")}else rt("combo").classList.remove("active");let o=t.goal;if(ne("cancelMark",!!o),o){let u=wi(o);nn("cancelMark",u?o.step+1+"/"+u.stops.length+"\u3000\u7ED3\u675F\u8DEF\u7EBF \xD7":"\u53D6\u6D88\u5F15\u5BFC\u3000\xD7")}let c="",h=null,d=t.candidate;!t.tour&&!l&&!o&&!t.endAllowed&&(d&&t.d>=d.need?c=(sn?"\u957F\u6309\u5438\u529B\u952E":"\u6309\u4F4F\u7A7A\u683C")+"\u541E\u4E0B"+d.name:t.targetD<.46&&e.total<8?c=sn?"\u5411\u524D\u6ED1\u52A8\uFF0C\u9760\u8FD1\u82B1\u8349\u81EA\u52A8\u541E\u566C":"\u5411\u524D\u79FB\u52A8\uFF0C\u9760\u8FD1\u82B1\u8349\u81EA\u52A8\u541E\u566C":d&&t.d>2&&i>1.6?c=d.name+"\u3000\u9700\u8981 "+En(d.need):t.targetD<t.ceiling*.86&&!t.sandbox&&(c="\u5DF2\u7F29\u5C0F \xB7 \u53EF\u6062\u590D\u81F3 "+En(t.ceiling))),ne("lesson",!!c),c&&nn("lesson",c),o?this.arrow(t,t.guide.turn||o,o.name+"\u3000"+Math.ceil(t.guide.left||Yt(o,t.p))+" m"):(this.opts.follow&&!t.tour&&i>3.2&&t.hint&&!t.hint.state&&!l&&Yt(t.hint,t.p)>Math.max(.45,t.d*.75)&&(h=t.hint),this.arrow(t,h,h?(h.name||oa[h.type])+"\u3000"+Math.ceil(Yt(h,t.p))+" m":"")),this.plus.hud(t),this.atlas.radar(t),this.labels.tick(t)}};var Cs={...Ag,..._o(lr,{})};!_o(lr)&&matchMedia("(pointer:coarse)").matches&&(Cs.ratio=.83,Cs.shadow=!1);var le=new gh(Cs),wn=null,Rs,Gg=!1;function KM(s){let t=new Set,e=rt("scene"),n=null,i=null,r=null,a=0,l=0,o=()=>s.playing&&s.phase==="play"&&!s.paused&&!le.mode;function c(){n=null,i=null,r=null,a=0,l=0,rt("joystick").style.display="none"}s.input.lock=()=>{t.clear(),c(),s.chase?.clearInput(),s.hold=!1,s.input.sprint=!1,s.input.x=s.input.z=0,s.input.source="",s.input.looking=!1,s.input.shift=!1},s.input.poll=()=>{let u=(x,g)=>t.has(x)||t.has(g)?1:0,f=u("KeyD","ArrowRight")-u("KeyA","ArrowLeft"),p=u("KeyS","ArrowDown")-u("KeyW","ArrowUp");s.input.source=f||p?"keys":n?.touch?"stick":n?"mouse":"",s.input.looking=!!i,!f&&!p&&(f=a,p=l),s.input.x=f,s.input.z=p,s.input.shift=t.has("ShiftLeft")||t.has("ShiftRight")},document.addEventListener("keydown",u=>{if(u.ctrlKey||u.metaKey||u.altKey)return;let f=u.code;if(f==="Escape"){if(u.preventDefault(),u.repeat)return;le.mode?le.back():s.playing&&s.pause();return}if(!(u.target.tagName==="INPUT"&&["search","text","color","number","file"].includes(u.target.type))){if(f==="KeyM"&&!u.repeat&&s.playing){le.mode==="map"||le.mode==="album"||le.mode==="board"?le.back():(!le.mode||le.mode==="pause")&&le.map();return}if(f==="KeyJ"&&!u.repeat&&s.playing&&["quest","album3","board"].includes(le.mode)){le.back();return}if(le.mode){if(f==="KeyP"&&!u.repeat&&le.mode==="pause"){le.back();return}if(f==="Tab"){let x=[...rt(le.mode==="map"?"atlas":le.mode==="album"?"journal":"panel").querySelectorAll("button:not([hidden]):not(:disabled),input:not([hidden]):not(:disabled),a[href]")].filter(g=>g.getClientRects().length);u.shiftKey&&document.activeElement===x[0]?(u.preventDefault(),x.at(-1)?.focus()):!u.shiftKey&&document.activeElement===x.at(-1)&&(u.preventDefault(),x[0]?.focus())}return}if(f==="KeyV"&&!u.repeat){le.set("sound");return}if(f==="KeyF"&&!u.repeat){rt("full").click();return}if(s.phase==="home"&&f==="Enter"&&!u.repeat&&document.activeElement.tagName!=="BUTTON"){u.preventDefault(),rt("startBtn").click();return}if(o()&&!(u.target.matches?.("button,a,input")&&["Enter","Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(f))&&!(u.repeat&&!t.has(f))){if(f==="ShiftLeft"||f==="ShiftRight"){t.add(f);return}if(!u.repeat){if(/^Digit[1-5]$/.test(f)&&s.indoor){s.enter(+f.at(-1)-1,s.zone??0);return}if(f==="KeyJ"){le.plus.quest();return}if(f==="KeyX"){s.adventure.use();return}if(f==="KeyZ"){s.adventure.cycle();return}if(f==="KeyB"){le.set("camera");return}if(f==="KeyL"){s.toggleLabels();return}if(f==="KeyC"){le.photo();return}if(f==="KeyT"){s.togglePreview();return}if(f==="Minus"||f==="NumpadSubtract"){s.resize(-1);return}if(f==="Equal"||f==="NumpadAdd"){s.resize(1);return}if(f==="Digit0"){s.resize(0);return}if(f==="KeyG"&&s.endAllowed){le.finalQuestion();return}}if(["ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Space","KeyW","KeyA","KeyS","KeyD","Enter","KeyE","KeyR","KeyP","KeyQ"].includes(f)){if(u.preventDefault(),f==="Space"){u.repeat||s.power(!0);return}if(f==="KeyE"||f==="Enter"){u.repeat||s.action();return}if(f==="KeyP"){u.repeat||s.pause();return}if(f==="KeyQ"){u.repeat||s.changeView();return}if(f==="KeyR"){s.changeView(!0);return}t.add(f),u.repeat||s.forceReady()}}}}),document.addEventListener("keyup",u=>{t.delete(u.code),u.code==="Space"&&s.power(!1)});let h=u=>{s.zoom=tt(u,.57,s.indoor?1.82:s.tour?7.4:4.2)};function d(u){if(!o())return;if(r&&i&&(u.pointerId===i.id||u.pointerId===r.id)){let y=u.pointerId===i.id?i:r;y.px=u.clientX,y.py=u.clientY,h(r.zoom*r.distance/Math.max(10,Math.hypot(i.px-r.px,i.py-r.py)));return}if(i?.id===u.pointerId){i.px=u.clientX,i.py=u.clientY,s.yaw=i.start-(u.clientX-i.x)*.0051*(s.opts.lookSpeed||1),s.tilt=tt(i.tilt+(u.clientY-i.y)*.0044*(s.opts.lookSpeed||1),-1.25,1.28),s.chase.manual();return}if(n?.id!==u.pointerId)return;let f=u.clientX-n.x,p=u.clientY-n.y;if(!n.touch){let y=s.project(s.p.x,s.p.h,s.p.z);f=u.clientX-y.x,p=u.clientY-y.y}let x=Math.hypot(f,p),g=n.touch?43:57,m=tt((x-5)/g);a=x?f/x*m:0,l=x?p/x*m:0,n.touch&&(rt("nub").style.transform="translate(calc(-50% + "+a*34+"px),calc(-50% + "+l*34+"px))")}e.addEventListener("pointerdown",u=>{if(o()){if(u.preventDefault(),e.focus({preventScroll:!0}),s.foley.start(),e.setPointerCapture(u.pointerId),u.button===2||u.pointerType!=="mouse"&&u.clientX>innerWidth*.53){if(i&&u.pointerType==="touch"){r||(r={px:u.clientX,py:u.clientY,id:u.pointerId,distance:Math.max(10,Math.hypot(i.px-u.clientX,i.py-u.clientY)),zoom:s.zoom});return}s.chase.manual(),i={x:u.clientX,y:u.clientY,px:u.clientX,py:u.clientY,id:u.pointerId,start:s.yaw,tilt:s.tilt};return}s.forceReady(),!n&&(n={id:u.pointerId,x:u.clientX,y:u.clientY,touch:u.pointerType!=="mouse"},n.touch&&Object.assign(rt("joystick").style,{display:"block",left:n.x+"px",top:n.y+"px"}),d(u))}}),e.addEventListener("pointermove",d);for(let u of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(u,f=>{if(r&&i&&(r.id===f.pointerId||i.id===f.pointerId)){let p=i.id===f.pointerId?r:i;i={...p,x:p.px,y:p.py,start:s.yaw,tilt:s.tilt},r=null}else i?.id===f.pointerId&&(i=null);n?.id===f.pointerId&&(n=null,a=l=0,rt("joystick").style.display="none")});e.addEventListener("contextmenu",u=>u.preventDefault()),e.addEventListener("wheel",u=>{u.preventDefault(),o()&&h(s.zoom*Math.exp(u.deltaY*7e-4))},{passive:!1}),window.addEventListener("blur",()=>{s.input.lock(),o()&&s.pause()}),window.addEventListener("pagehide",()=>s.record()),document.addEventListener("visibilitychange",()=>{document.hidden&&(s.input.lock(),o()&&s.pause())}),window.addEventListener("resize",()=>{Rs.setSize(),s.paused&&s.playing&&s.draw(0)}),e.addEventListener("webglcontextlost",u=>{u.preventDefault(),s.record(),o()&&s.pause(),le.flash("\u663E\u5B58\u4E0D\u8DB3\uFF0C\u8FDB\u5EA6\u5DF2\u4FDD\u5B58\u3002\u5C1D\u8BD5\u5207\u6362\u5230\u6D41\u7545\u6863\u3002")}),e.addEventListener("webglcontextrestored",()=>{Cs.ratio=.68,Cs.shadow=!1,Rs.setSize(),Rs.scheduled=!0})}var xh=0,Hg=0,JM=0;function Wg(s){if(!Gg)return;if(requestAnimationFrame(Wg),document.hidden||wn.paused||wn.phase==="won"){xh=0;return}if(wn.phase==="home"&&s-Hg<70)return;Hg=s;let t=xh?tt((s-xh)*.001,.001,.32):.016,e=Math.min(.18,t);if(xh=s,wn.phase==="play"&&!wn.intro&&!wn.blend&&wn.grace<=0&&Rs.adapt(t),wn.input.poll(),wn.phase==="play"&&!wn.intro&&e>.07){let n=Math.ceil(e/.061);for(let i=0;i<n;i++)wn.step(e/n,i<n-1)}else wn.step(e);JM++}async function $M(){try{await ff(),le.progress(1,"\u51C6\u5907\u4E09\u7EF4\u573A\u666F"),Rs=new rh(rt("scene"),Cs),le.atlas.img.src=window.atlasArt,await Rs.load((t,e)=>le.progress(t,e));let s=new ch(Cs);wn=new lh(Rs,le,s,Cs),le.game=wn,KM(wn),le.progress(100,"\u51C6\u5907\u597D\u4E86"),Gg=!0,requestAnimationFrame(Wg),requestAnimationFrame(()=>{le.ready(),window.ready=!0})}catch(s){console.error(s),document.body.classList.add("waiting"),le.fail(/^(校园|请用新版)/.test(s.message)?s.message:Rs?"\u52A0\u8F7D\u65F6\u9047\u5230\u95EE\u9898\uFF0C\u8BD5\u8BD5\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u91CD\u65B0\u52A0\u8F7D\u3002":"\u9700\u8981 WebGL 2\uFF0C\u8BF7\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u6216\u6362\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u3002"),window.failed=String(s?.stack||s)}}df()&&$M();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
