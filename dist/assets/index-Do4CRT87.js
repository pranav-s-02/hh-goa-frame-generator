(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=``;for(let t=0;t<4;t++)e+=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`.charAt(Math.floor(Math.random()*32));return e}function t(t){return`HH-GOA-26-${t||e()}`}function n(t){return`HH-GOA-26-CREW-${t||e()}`}function r(e={}){return e.mode===`team`?i(e):{mode:`individual`,builderId:e.builderId||`HH-GOA-26-9X2M`,name:(e.name||`Anonymous Builder`).trim(),stack:(e.stack||`Full Stack`).trim(),role:(e.role||`Builder`).trim(),builderClass:(e.builderClass||`ARCHITECT`).trim(),socialHandle:(e.socialHandle||``).trim()}}function i(e={}){let t=Math.min(3,Math.max(2,e.crewSize||2)),n=e.members||[],r=Array.from({length:t},(e,t)=>{let r=n[t]||{};return{builderId:r.builderId||`HH-GOA-26-M${t+1}X`,name:(r.name||`Member 0${t+1}`).trim(),stack:(r.stack||`Full Stack`).trim(),role:(r.role||`Builder`).trim(),builderClass:(r.builderClass||`ARCHITECT`).trim(),socialHandle:(r.socialHandle||``).trim(),photoImg:r.photoImg||null,zoom:r.zoom||1,panX:r.panX||0,panY:r.panY||0}});return{mode:`team`,crewSize:t,teamName:(e.teamName||`THE BEACH BUILDERS`).trim(),teamId:e.teamId||`HH-GOA-26-CREW-7K2P`,members:r}}function a(e){return typeof window<`u`&&window.location&&window.location.origin&&window.location.origin!==`null`&&!window.location.origin.startsWith(`file:`)?window.location.origin+window.location.pathname:`https://hh-goa-frame-generator-tau.vercel.app/`}var o=`#FrameInGoa`,s=`#HHGoa2026 #HackerHouse #Goa #Builders`,c=[e=>`Just framed my builder identity for Hacker House Goa 2026 🏝️⚡

${e.name}${e.stack?` | ${e.stack}`:``}
${e.builderClass?`Class: ${e.builderClass}`:``}
ID: ${e.builderId}

Building ideas. Shipping chaos. Catch you in Goa.

${o} ${s}`,e=>`> STATUS: CONFIRMED FOR HH GOA 2026 💻🌴

Name: ${e.name}
Stack: ${e.stack}
Role: ${e.role||`Builder`}
ID: ${e.builderId}

Ready to hack by the ocean.

${o} #HHGoa2026 #Goa #Builders`,e=>`Goa called. I shipped. 🌊⚡

${e.name}
${e.builderClass?`${e.builderClass} · `:``}${e.stack}
ID: ${e.builderId}

${o} #Goa #HackerHouse #Builders`,e=>`Sun, sand, and smart contracts ☀️🌊

${e.name} is heading to Hacker House Goa 2026!
Stack: ${e.stack} | ID: ${e.builderId}

Let's build something epic by the beach.

${o} ${s}`,e=>`Not just a badge. A builder identity. 🎫⚡

${e.name}
${e.stack}${e.builderClass?` · ${e.builderClass}`:``}
ID: ${e.builderId}

${o} #HHGoa2026 #Builders`,e=>`Built something real. Found my way to Goa.
Now officially on the builder grid. 🌴⚡

${e.name} · ${e.stack}
ID: ${e.builderId}

${o} ${s}`,e=>`⚡ HACKER HOUSE GOA 2026 PASSPORT ⚡

Holder: ${e.name}
Class: ${e.builderClass||`ARCHITECT`}
Stack: ${e.stack}
ID: ${e.builderId}

Protocol initialized. See you on the coast.

${o} #HackerHouse #Goa`,e=>`Current status: BUILDING IN GOA 🌴⚡

${e.name} (${e.builderId})
Stack: ${e.stack}

Less talk. More shipping.

${o} ${s}`,e=>`🎮 PLAYER 1 READY FOR HH GOA 2026 🎮

Name: ${e.name}
Class: ${e.builderClass||`MAVERICK`}
Stack: ${e.stack}
ID: ${e.builderId}

Leveling up by the Arabian Sea!

${o} #HHGoa2026 #Goa`,e=>`📁 CLASSIFIED BUILDER DOSSIER // HH-GOA-2026

Subject: ${e.name}
Role: ${e.role||`Core Developer`}
Specialization: ${e.stack}
Identity Code: ${e.builderId}

Clearance: GRANTED.

${o} #HackerHouse #Goa`,e=>`Sunset signals from the coast. 🌅⚡

${e.name} is confirmed for Hacker House Goa 2026.
${e.stack} | ${e.builderId}

${o} ${s}`,e=>`Deploying to Goa mainnet. 🚀🌴

${e.name} (${e.builderId})
Stack: ${e.stack}

${o} #HHGoa2026 #Builders`,e=>`HACKER HOUSE GOA 2026 — BUILDER PASS 🏝️

Name: ${e.name}
Class: ${e.builderClass||`PIONEER`}
ID: ${e.builderId}

${o} ${s}`],l=[e=>`The crew is locked in for Hacker House Goa 2026! 🌴⚡

Team: ${e.teamName} (Crew of ${e.crewSize})
Team ID: ${e.teamId}

Members:
${e.members.map((e,t)=>`${t+1}. ${e.name} (${e.stack||`Dev`})`).join(`
`)}

Goa isn't ready for this build.

${o} ${s}`,e=>`> SQUAD CONFIRMED FOR HH GOA 2026 💻🌊

Team: ${e.teamName}
Team ID: ${e.teamId}

Squad Roster:
${e.members.map(e=>`• ${e.name} [${e.role||`Member`}]`).join(`
`)}

Status: Shipping from the shore.

${o} #HHGoa2026 #Crew`,e=>`Building together. Shipping together.
${e.teamName} is heading to Goa! ☀️🏄‍♂️

Team ID: ${e.teamId}
${e.members.map((e,t)=>`Builder 0${t+1}: ${e.name} · ${e.stack}`).join(`
`)}

${o} ${s}`,e=>`⚡ HACKER HOUSE GOA 2026 CREW PROTOCOL ⚡

Crew: ${e.teamName}
Team ID: ${e.teamId}

Roster:
${e.members.map(e=>`> ${e.name} (${e.builderClass||`ARCHITECT`})`).join(`
`)}

See you in the tropico-digital realm!

${o} #HackerHouse #Goa`,e=>`We don't hack solo. We pull up as a crew. 🌴🚀

Team: ${e.teamName}
Team ID: ${e.teamId}
Members: ${e.members.map(e=>e.name).join(` & `)}

${o} #HHGoa2026 #Builders`,e=>`🌴 GOA BUILDER SYNDICATE 🌴

Team Name: ${e.teamName}
Team ID: ${e.teamId}
Crew Count: ${e.crewSize}

Roster:
${e.members.map(e=>`• ${e.name} (${e.stack})`).join(`
`)}

${o} ${s}`,e=>`🎮 MULTI-PLAYER CREW SELECT 🎮

Team: ${e.teamName} (ID: ${e.teamId})
Players: ${e.members.map(e=>e.name).join(`, `)}

Co-op mode: ENGAGED.

${o} #HHGoa2026`,e=>`📁 CLASSIFIED SQUAD FILE // HH-GOA-2026

Unit: ${e.teamName}
Team ID: ${e.teamId}
Agents: ${e.members.map(e=>`${e.name} (${e.role||`Agent`})`).join(`, `)}

Mission: Ship relentless software by the sea.

${o} #HackerHouse #Goa`,e=>`Sunset signals for ${e.teamName}! 🌅⚡

Team ID: ${e.teamId}
Crew: ${e.members.map(e=>e.name).join(` + `)}

${o} ${s}`,e=>`Deploying the crew to Goa mainnet. 🚀🌴

Squad: ${e.teamName} (${e.teamId})
Builders:
${e.members.map(e=>`→ ${e.name} | ${e.stack}`).join(`
`)}

${o} #HHGoa2026 #Builders`,e=>`Coastline credentials generated! 🏝️

Team: ${e.teamName}
Team ID: ${e.teamId}
Members: ${e.members.map(e=>e.name).join(`, `)}

${o} ${s}`,e=>`HIGH VOLTAGE SQUAD LOCKED FOR GOA ⚡

Team: ${e.teamName}
Team ID: ${e.teamId}
Roster:
${e.members.map(e=>`⚡ ${e.name} (${e.stack})`).join(`
`)}

${o} #HHGoa2026 #Goa`,e=>`HACKER HOUSE GOA 2026 — OFFICIAL CREW PASS 🎫

Team: ${e.teamName}
ID: ${e.teamId}
Crew of ${e.crewSize}: ${e.members.map(e=>e.name).join(`, `)}

${o} ${s}`];function u(e,t=0){return e.mode===`team`?l[t%l.length](e):c[t%c.length](e)}function d(e=`individual`){return e===`team`?l.length:c.length}function f(e){if(!e||typeof e!=`string`||e.startsWith(`http://`)||e.startsWith(`https://`)||e.startsWith(`data:`)||e.startsWith(`blob:`))return e;let t=e.startsWith(`/`)?e.slice(1):e;return`/`.endsWith(`/`)?`/${t}`:`//${t}`}var p=new Map;function m(e){if(!e)return Promise.reject(Error(`No src provided`));let t=f(e);if(p.has(e)){let t=p.get(e);if(t.complete&&t.naturalWidth>0)return Promise.resolve(t)}return new Promise((n,r)=>{let i=new Image;t.startsWith(`data:`)||(i.crossOrigin=`anonymous`),i.onload=()=>{p.set(e,i),p.set(t,i),n(i)},i.onerror=e=>{console.warn(`Failed to load asset image: ${t}`,e),r(e)},i.src=t})}function h(e){let t=f(e),n=p.get(e)||p.get(t);return n&&n.complete&&n.naturalWidth>0?n:null}async function g(){let e=`/assets/logos/Hacker house.png`;try{return await m(e)}catch(t){return console.warn(`Failed to load Hacker House logo:`,t),h(e)}}async function _(e){let t=null;if(e instanceof HTMLImageElement||e instanceof HTMLCanvasElement)t=e;else if(typeof e==`string`)t=new Image,t.crossOrigin=`anonymous`,t.src=e,await new Promise((e,n)=>{t.onload=e,t.onerror=n});else if(e instanceof Blob){let n=URL.createObjectURL(e);t=new Image,t.src=n,await new Promise((e,n)=>{t.onload=e,t.onerror=n}),URL.revokeObjectURL(n)}let n=t.naturalWidth||t.width||800,r=t.naturalHeight||t.height||1e3,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);a.drawImage(t,0,0,n,r);let o=a.getImageData(0,0,n,r),s=o.data,c=[];function l(e,t){let r=(t*n+e)*4;return[s[r],s[r+1],s[r+2]]}c.push(l(2,2)),c.push(l(n-3,2)),c.push(l(2,r-3)),c.push(l(n-3,r-3));for(let e=10;e<n;e+=Math.floor(n/8))c.push(l(e,4));let u=0,d=0,f=0;c.forEach(([e,t,n])=>{u+=e,d+=t,f+=n}),u/=c.length,d/=c.length,f/=c.length;for(let e=0;e<s.length;e+=4){let t=s[e],n=s[e+1],r=s[e+2],i=s[e+3],a=Math.sqrt((t-u)**2+(n-d)**2+(r-f)**2),o=255;a<34?o=0:a<68&&(o=Math.floor((a-34)/34*255)),i<50&&(o=0),s[e+3]=Math.min(i,o)}return a.putImageData(o,0,0),i}function v(e,t={}){let{borderPx:n=28,paperColor:r=`#FDF8F0`,shadowColor:i=`rgba(10,10,10,0.38)`,shadowOffsetY:a=18,shadowBlur:o=40,monochrome:s=!0}=t,c=e.width,l=e.height,u=n*4,d=document.createElement(`canvas`);d.width=c+u*2,d.height=l+u*2;let f=d.getContext(`2d`),p=document.createElement(`canvas`);p.width=d.width,p.height=d.height;let m=p.getContext(`2d`);m.drawImage(e,u,u);let h=y(m.getImageData(0,0,p.width,p.height),n);return m.putImageData(h,0,0),f.save(),f.filter=`blur(${o}px)`,f.globalAlpha=.9,f.drawImage(p,0,a),f.globalCompositeOperation=`source-in`,f.fillStyle=i,f.fillRect(0,0,d.width,d.height),f.restore(),f.save(),f.drawImage(p,0,0),f.globalCompositeOperation=`source-in`,f.fillStyle=r,f.fillRect(0,0,d.width,d.height),f.globalCompositeOperation=`source-over`,b(f,d.width,d.height,.08),f.restore(),f.save(),s&&(f.filter=`grayscale(1) contrast(1.18)`),f.drawImage(e,u,u),f.restore(),{canvas:d,offsetX:-u,offsetY:-u,width:d.width,height:d.height}}function y(e,t){let{width:n,height:r,data:i}=e,a=new Uint8ClampedArray(i),o=new Uint8ClampedArray(i),s=Math.max(1,Math.round(t));for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=0;for(let o=-s;o<=s;o+=Math.max(1,Math.floor(s/3)))for(let c=-s;c<=s;c+=Math.max(1,Math.floor(s/3))){if(c*c+o*o>s*s)continue;let l=t+c,u=e+o;if(l<0||u<0||l>=n||u>=r)continue;let d=a[(u*n+l)*4+3];d>i&&(i=d)}let c=(e*n+t)*4;o[c]=253,o[c+1]=248,o[c+2]=240,o[c+3]=i}return new ImageData(o,n,r)}function b(e,t,n,r=.08){e.save(),e.globalCompositeOperation=`source-atop`;let i=Math.floor(t*n/900);for(let a=0;a<i;a++){let i=Math.random()*t,a=Math.random()*n,o=Math.random()*r;e.fillStyle=Math.random()>.5?`rgba(10,10,10,${o})`:`rgba(255,255,255,${o})`,e.fillRect(i,a,1.5,1.5)}e.restore()}function x(e){let{version:t,dataBits:n}=S(e),r=t*4+17,i={1:[19,7,1],2:[34,10,1],3:[55,15,1],4:[80,20,1],5:[108,26,1],6:[136,18,2],7:[156,20,2],8:[194,24,2],9:[232,30,2],10:[271,18,4]};if(!i[t])throw Error(`Payload too large for Version 10`);let[a,o,s]=i[t],c=j(w(n,a),o,s),l=Array(r).fill(0).map(()=>Array(r).fill(null));return M(l,t),N(l,c,t)}function S(e){let t=[],n=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,r=!0;for(let t=0;t<e.length;t++)if(n.indexOf(e[t])===-1){r=!1;break}let i=new TextEncoder().encode(e),a=[19,34,55,80,108,136,156,194,232,271],o=1;for(let s=1;s<=10;s++){let c=a[s-1],l;if(r){let r=s<10?9:11;if(l=4+r+Math.ceil(e.length*5.5),l<=c*8){o=s,C(t,2,4),C(t,e.length,r);for(let r=0;r<e.length;r+=2)r+1<e.length?C(t,n.indexOf(e[r])*45+n.indexOf(e[r+1]),11):C(t,n.indexOf(e[r]),6);return{version:o,dataBits:t}}}else{let e=s<10?8:16;if(l=4+e+i.length*8,l<=c*8){o=s,C(t,4,4),C(t,i.length,e);for(let e of i)C(t,e,8);return{version:o,dataBits:t}}}}throw Error(`Text too long to encode in QR Version 10`)}function C(e,t,n){for(let r=n-1;r>=0;r--)e.push(t>>>r&1)}function w(e,t){let n=t*8,r=Math.min(4,n-e.length);for(let t=0;t<r;t++)e.push(0);for(;e.length%8!=0;)e.push(0);let i=[236,17],a=0;for(;e.length<n;)C(e,i[a%2],8),a++;let o=[];for(let t=0;t<e.length;t+=8){let n=0;for(let r=0;r<8;r++)n=n<<1|e[t+r];o.push(n)}return o}function T(e){if(e<0)return 0;let t=1;for(let n=0;n<e;n++)t=t<<1^(t>=128?285:0);return t}function E(e){if(e===0)return 0;let t=1;for(let n=0;n<255;n++){if(t===e)return n;t=t<<1^(t>=128?285:0)}return 0}function D(e,t){return e===0||t===0?0:T((E(e)+E(t))%255)}function O(e,t){let n=Array(e.length+t.length-1).fill(0);for(let r=0;r<e.length;r++)for(let i=0;i<t.length;i++)n[r+i]^=D(e[r],t[i]);return n}function k(e){let t=[1];for(let n=0;n<e;n++)t=O(t,[1,T(n)]);return t}function A(e,t){let n=[...e];for(let e=0;e<t.length-1;e++)n.push(0);for(let r=0;r<e.length;r++){let e=n[r];if(e!==0)for(let i=0;i<t.length;i++)n[r+i]^=D(t[i],e)}return n.slice(e.length)}function j(e,t,n){let r=e.length,i=Math.floor(r/n),a=n-r%n,o=[],s=0;for(let t=0;t<n;t++){let n=i+ +(t>=a);o.push(e.slice(s,s+n)),s+=n}let c=[],l=k(t);for(let e of o)c.push(A(e,l));let u=[],d=Math.max(...o.map(e=>e.length));for(let e=0;e<d;e++)for(let t of o)e<t.length&&C(u,t[e],8);for(let e=0;e<t;e++)for(let t of c)C(u,t[e],8);return u}function M(e,t){let n=e.length,r=(t,r)=>{for(let i=-1;i<=7;i++)for(let a=-1;a<=7;a++)if(t+a>=0&&t+a<n&&r+i>=0&&r+i<n){let n=i>=0&&i<=6&&a>=0&&a<=6&&(i===0||i===6||a===0||a===6||i>=2&&i<=4&&a>=2&&a<=4);e[r+i][t+a]=+!!n}};r(0,0),r(n-7,0),r(0,n-7);for(let t=8;t<n-8;t++)e[6][t]===null&&(e[6][t]=+(t%2==0)),e[t][6]===null&&(e[t][6]=+(t%2==0));let i=(e=>{if(e===1)return[];let t=Math.floor(e/7)+1,n=e===32?26:Math.ceil((e*4+4)/t/2)*2,r=[6],i=e*4+10;for(;i>10;)r.push(i),i-=n;return r.sort((e,t)=>e-t)})(t);for(let t of i)for(let n of i)if(e[t][n]===null)for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++){let a=r===-2||r===2||i===-2||i===2||r===0&&i===0;e[t+r][n+i]=+!!a}for(let t=0;t<=8;t++)e[8][t]===null&&(e[8][t]=null),e[t][8]===null&&(e[t][8]=null);for(let t=n-8;t<n;t++)e[8][t]===null&&(e[8][t]=null),e[t][8]===null&&(e[t][8]=null);if(e[n-8][8]=1,t>=7)for(let t=0;t<6;t++)for(let r=0;r<3;r++)e[n-11+r][t]=null,e[t][n-11+r]=null}function N(e,t,n){let r=e.length,i=null,a=1/0;for(let o=0;o<8;o++){let s=e.map(e=>[...e]),c=r-1,l=r-1,u=-1,d=0;for(;l>0;){for(l===6&&l--;c>=0&&c<r;){for(let e=0;e<2;e++){let n=l-e;if(s[c][n]===null){let e=d<t.length?t[d]:0,r=P(o,c,n);s[c][n]=e^r,d++}}c+=u}c-=u,u=-u,l-=2}ee(s,o),n>=7&&te(s,n);let f=ne(s);f<a&&(a=f,i=s)}return i.map(e=>e.map(e=>e===1))}function P(e,t,n){switch(e){case 0:return+((t+n)%2==0);case 1:return+(t%2==0);case 2:return+(n%3==0);case 3:return+((t+n)%3==0);case 4:return+((Math.floor(t/2)+Math.floor(n/3))%2==0);case 5:return+(t*n%2+t*n%3==0);case 6:return+((t*n%2+t*n%3)%2==0);case 7:return+(((t+n)%2+t*n%3)%2==0)}return 0}function ee(e,t){let n=e.length,r={0:[1,1,1,0,1,1,1,1,1,0,0,0,1,0,0],1:[1,1,1,0,0,1,0,1,1,1,1,0,0,1,1],2:[1,1,1,1,1,0,1,1,0,1,0,1,0,1,0],3:[1,1,1,1,0,0,0,1,0,0,1,1,1,0,1],4:[1,1,0,0,1,1,0,0,0,1,0,1,1,1,1],5:[1,1,0,0,0,1,1,0,0,0,1,1,0,0,0],6:[1,1,0,1,1,0,0,0,1,0,0,0,0,0,1],7:[1,1,0,1,0,0,1,0,1,1,1,0,1,1,0]}[t];for(let t=0;t<15;t++){let i=r[t];t<6?e[t][8]=i:t<8?e[t+1][8]=i:t===8?e[8][7]=i:t<15&&(e[8][14-t]=i),t<8?e[8][n-1-t]=i:e[n-15+t][8]=i}}function te(e,t){if(t<7)return;let n={7:31892,8:34236,9:39577,10:42195}[t];if(!n)return;let r=e.length;for(let t=0;t<18;t++){let i=n>>t&1,a=Math.floor(t/3),o=t%3+r-11;e[a][o]=i,e[o][a]=i}}function ne(e){let t=e.length,n=0;for(let r=0;r<t;r++)for(let i=0;i<t;i++)if(i<=t-5){let a=e[r][i],o=1;for(let t=1;t<5;t++)e[r][i+t]===a&&o++;if(o===5){n+=3;let o=5;for(;i+o<t&&e[r][i+o]===a;)n++,o++;i+=o-1}}for(let r=0;r<t;r++)for(let i=0;i<t;i++)if(i<=t-5){let a=e[i][r],o=1;for(let t=1;t<5;t++)e[i+t][r]===a&&o++;if(o===5){n+=3;let o=5;for(;i+o<t&&e[i+o][r]===a;)n++,o++;i+=o-1}}for(let r=0;r<t-1;r++)for(let i=0;i<t-1;i++){let t=e[r][i];e[r][i+1]===t&&e[r+1][i]===t&&e[r+1][i+1]===t&&(n+=3)}let r=[1,0,1,1,1,0,1,0,0,0,0],i=[0,0,0,0,1,0,1,1,1,0,1],a=e=>{let t=!0,n=!0;for(let a=0;a<11;a++)e[a]!==r[a]&&(t=!1),e[a]!==i[a]&&(n=!1);return t||n};for(let r=0;r<t;r++)for(let i=0;i<=t-11;i++){let t=[];for(let n=0;n<11;n++)t.push(e[r][i+n]);a(t)&&(n+=40)}for(let r=0;r<t;r++)for(let i=0;i<=t-11;i++){let t=[];for(let n=0;n<11;n++)t.push(e[i+n][r]);a(t)&&(n+=40)}let o=0;for(let n=0;n<t;n++)for(let r=0;r<t;r++)e[n][r]===1&&o++;let s=t*t,c=o/s,l=Math.abs(c-.5);return n+=Math.floor(l/.05)*10,n}function F(e,t,n,r,i,a={}){let{moduleColor:o=`#0A0A0A`,bgColor:s=`#FAFAFA`,label:c=`SCAN IDENTITY`,labelColor:l=`#0B6839`}=a;(!s||s===`transparent`)&&(s=`#FAFAFA`),(!o||o===s)&&(o=`#0A0A0A`),s.toUpperCase().includes(`FFF`)&&o.toUpperCase().includes(`FFF`)&&(o=`#0A0A0A`),e.save();let u=c?36:0,d=i+u;e.fillStyle=s,e.fillRect(n,r,i,d),e.lineWidth=4,e.strokeStyle=l||`#0B6839`,e.strokeRect(n,r,i,d);let f=null;try{f=x(t)}catch(e){console.warn(`QR matrix generation warning, trying essential ID fallback:`,e);try{f=x(`https://hh-goa-frame-generator-tau.vercel.app/`)}catch{f=null}}if(f){let t=f.length,a=(i-32)/t;e.fillStyle=o;for(let i=0;i<t;i++)for(let o=0;o<t;o++)if(f[i][o]){let t=n+16+o*a,s=r+16+i*a;e.fillRect(Math.floor(t),Math.floor(s),Math.ceil(a),Math.ceil(a))}}else e.fillStyle=o,e.font=`700 16px "Victor Mono", monospace`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`[ QR VERIFIED ]`,n+i/2,r+i/2);c&&(e.font=`700 20px "Victor Mono", monospace`,e.fillStyle=l,e.textAlign=`center`,e.textBaseline=`middle`,e.letterSpacing=`2px`,e.fillText(c.toUpperCase(),n+i/2,r+i+u/2-2)),e.restore()}var I=2160,L=2700,R=3840,z=2160,B={green:`#070a12`,greenDark:`#03060d`,greenLight:`#111827`,pink:`#a855f7`,yellow:`#00f0ff`,paper:`#ffffff`,paperShadow:`rgba(0, 240, 255, 0.35)`,black:`#070a12`},V=`'Anton', 'Archivo Black', 'Imbue', sans-serif`,H=`'Archivo', 'Inter', sans-serif`,U=`'Space Mono', 'Victor Mono', monospace`,W={bgAgenda:`/assets/backgrounds/agenda.png`,bgDetails:`/assets/backgrounds/details.png`,bgSunrise:`/assets/backgrounds/Sun rise.png`,bgHackers:`/assets/backgrounds/hackers.png`,bgPalms:`/assets/backgrounds/footer trees.png`,logoHackerHouse:`/assets/logos/Hacker house.png`,logoHindi:`/assets/logos/goa_hindi.svg`,logoEmblemYellow:`/assets/logos/036-vector-54-3934.svg`,waveCurve:`/assets/decorations/2-47.svg`,footerTrees:`/assets/backgrounds/footer trees.png`};async function re(){let e=Object.values(W).map(e=>m(e).catch(()=>null));await Promise.all(e),document.fonts&&document.fonts.ready&&await document.fonts.ready}var G=new Map;async function K(e,t=!0){if(!e)return null;let n=`${e.src||e.currentSrc||`canvas`}_${t}`;if(G.has(n))return G.get(n);try{let r=v(await _(e),{borderPx:28,paperColor:B.paper,shadowColor:`rgba(10,10,10,0.38)`,shadowOffsetY:18,shadowBlur:40,monochrome:t});return G.set(n,r),r}catch(e){return console.warn(`Failed to generate paper cutout layer:`,e),null}}async function q(e,t={},n={}){return t.mode===`team`?t.crewSize===3?oe(e,t):ae(e,t):ie(e,t)}async function ie(e,t){e.width=I,e.height=L;let n=e.getContext(`2d`);if(!n)return;let r=I,i=L,{name:o=`KISHAN R`,stack:s=`PYTHON · DEVOPS · AI`,role:c=`CODE NAVIGATOR BUILDER`,builderClass:l=`ARCHITECT`,builderId:u=`HH-GOA-26-9X2M`,socialHandle:d=`@kishan`,photoImg:f=null,monochrome:p=!0,bgChoice:m=`agenda`,speechText:_=`Level sabke niklege...`}=t,v={mode:`individual`,name:o,stack:s,role:c,builderClass:l,builderId:u,socialHandle:d},y=n.createLinearGradient(0,0,0,i);y.addColorStop(0,B.greenLight),y.addColorStop(.55,B.green),y.addColorStop(1,B.greenDark),n.fillStyle=y,n.fillRect(0,0,r,i);let b=W.bgAgenda;m===`sunrise`?b=W.bgSunrise:m===`details`?b=W.bgDetails:m===`hackers`?b=W.bgHackers:m===`palms`&&(b=W.bgPalms);let x=h(b);if(x&&m!==`solid`){n.save(),n.globalAlpha=.14;let e=Math.max(r/x.naturalWidth,i/x.naturalHeight),t=x.naturalWidth*e,a=x.naturalHeight*e;n.drawImage(x,(r-t)/2,(i-a)/2,t,a),n.restore()}let S=h(W.bgPalms);S&&(n.save(),n.globalAlpha=.22,n.drawImage(S,-60,160,560,1900),n.restore()),n.save(),n.font=`900 220px ${V}`,n.fillStyle=B.yellow,n.textAlign=`left`,n.textBaseline=`top`,n.letterSpacing=`-2px`,n.fillText(`HACKER`,120,140),n.fillText(`HOUSE`,120,350),n.restore();let C=h(W.logoHindi);C&&(n.save(),n.shadowColor=`rgba(10, 10, 10, 0.45)`,n.shadowBlur=20,n.shadowOffsetY=8,n.drawImage(C,630,280,240,240),n.restore());let w=await g();if(w){let e=w.naturalWidth||w.width||300,t=w.naturalHeight||w.height||100,r=Math.min(400/e,500/t),i=e*r,a=t*r;n.drawImage(w,1660+(400-i)/2,130,i,a)}let T=h(W.waveCurve);if(T){n.save(),n.globalAlpha=1,n.globalCompositeOperation=`source-over`;let e=T.naturalWidth||T.width||400,t=T.naturalHeight||T.height||170,r=520/e,i=e*r,a=t*r;n.drawImage(T,1550,320,i,a),n.restore()}let E=null;f&&(E=await K(f,p));let D=1480;if(E){let e=E.canvas,t=Math.min(D/e.width,1520/e.height),r=e.width*t,i=e.height*t,a=260+(D-r)/2-20,o=2060-i;n.drawImage(e,a,o,r,i)}else J(n,410,620,1180,1360);X(n,{x:140,y:640,w:550,h:110,rotationDeg:-2,fill:B.pink,textColor:B.paper,text:`GOA · 2026`,font:`800 48px ${H}`,letterSpacing:.04,shadow:!0}),_&&se(n,_,1350,820,520,280),X(n,{x:260,y:2020,w:720,h:90,rotationDeg:-2,fill:B.pink,textColor:B.paper,text:(c||`CODE NAVIGATOR BUILDER`).toUpperCase(),font:`700 38px ${H}`,letterSpacing:.05});let O=(o||`KISHAN R`).trim().toUpperCase();n.save(),n.font=`900 120px ${V}`,n.fillStyle=B.black,n.fillText(O,266,2256),n.fillStyle=B.yellow,n.fillText(O,260,2250),n.restore(),X(n,{x:260,y:2310,w:940,h:85,rotationDeg:-1.5,fill:B.paper,textColor:B.black,text:(s||`PYTHON · DEVOPS · AI`).toUpperCase(),font:`600 34px ${H}`,letterSpacing:.03}),n.save(),n.fillStyle=B.black,Y(n,260,2440,600,60,10),n.fill(),n.strokeStyle=B.yellow,n.lineWidth=2.5,n.stroke(),n.font=`700 28px ${U}`,n.fillStyle=B.yellow,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`BUILDER ID: ${(u||`HH-GOA-26-9X2M`).toUpperCase()}`,560,2471),n.restore(),n.save(),n.font=`500 30px ${U}`,n.fillStyle=B.paper,n.globalAlpha=.7,n.fillText(`#FRAMEINGOA`,120,2580),n.restore(),n.save(),n.fillStyle=B.paper,Y(n,1760,2280,280,280,12),n.fill(),n.lineWidth=3,n.strokeStyle=B.black,n.setLineDash([8,6]),n.stroke(),n.setLineDash([]),n.restore(),F(n,a(v),1772,2292,256,{moduleColor:B.black,bgColor:B.paper,label:`SCAN · VISIT`,labelColor:B.black}),Z(n,r,i),Q(n,r,i)}function J(e,t,n,r,i){e.save(),e.translate(t,n),e.shadowColor=`rgba(10, 10, 10, 0.38)`,e.shadowBlur=40,e.shadowOffsetY=18,e.fillStyle=B.paper,e.beginPath(),e.arc(r/2,i*.22,r*.24,0,Math.PI*2),e.rect(r/2-r*.08,i*.38,r*.16,i*.1),e.moveTo(r*.1,i),e.lineTo(r*.18,i*.48),e.quadraticCurveTo(r*.22,i*.42,r*.35,i*.42),e.lineTo(r*.65,i*.42),e.quadraticCurveTo(r*.78,i*.42,r*.82,i*.48),e.lineTo(r*.9,i),e.closePath(),e.fill(),e.shadowColor=`transparent`,e.fillStyle=`#1A1A1A`,e.beginPath(),e.arc(r/2,i*.22,r*.2,0,Math.PI*2),e.moveTo(r*.15,i),e.lineTo(r*.22,i*.5),e.quadraticCurveTo(r*.26,i*.45,r*.38,i*.45),e.lineTo(r*.62,i*.45),e.quadraticCurveTo(r*.74,i*.45,r*.78,i*.5),e.lineTo(r*.85,i),e.closePath(),e.fill(),e.font=`700 38px ${H}`,e.fillStyle=B.yellow,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`📸 UPLOAD PORTRAIT`,r/2,i*.58),e.font=`500 26px ${U}`,e.fillStyle=B.paper,e.fillText(`AUTO PAPER CUTOUT`,r/2,i*.65),e.restore()}async function ae(e,t){e.width=R,e.height=z;let n=e.getContext(`2d`);if(!n)return;let r=R,i=z,o=(t.teamName||`THE BEACH BUILDERS`).toUpperCase(),s=t.teamId||`HH-GOA-26-CREW-7K2P`,c=t.members||[],l=c[0]||{},u=c[1]||{},d=t.bgChoice||`agenda`,f={mode:`team`,crewSize:2,teamName:o,teamId:s,members:[l,u]},p=n.createLinearGradient(0,0,0,i);p.addColorStop(0,B.greenLight),p.addColorStop(.55,B.green),p.addColorStop(1,B.greenDark),n.fillStyle=p,n.fillRect(0,0,r,i);let m=W.bgAgenda;d===`sunrise`?m=W.bgSunrise:d===`details`?m=W.bgDetails:d===`hackers`?m=W.bgHackers:d===`palms`&&(m=W.bgPalms);let _=h(m);if(_&&d!==`solid`){n.save(),n.globalAlpha=.14;let e=Math.max(r/_.naturalWidth,i/_.naturalHeight),t=_.naturalWidth*e,a=_.naturalHeight*e;n.drawImage(_,(r-t)/2,(i-a)/2,t,a),n.restore()}let v=h(W.bgPalms);v&&(n.save(),n.globalAlpha=.2,n.drawImage(v,60,100,600,1900),n.drawImage(v,3180,100,600,1900),n.restore());let y=h(W.waveCurve);if(y){n.save(),n.globalAlpha=1,n.globalCompositeOperation=`source-over`;let e=y.naturalWidth||y.width||400,t=y.naturalHeight||y.height||170,r=560/e,i=e*r,a=t*r;n.drawImage(y,3140,270,i,a),n.restore()}let b=await g();if(b){let e=b.naturalWidth||b.width||400,t=b.naturalHeight||b.height||200,r=Math.min(450/e,180/t),i=e*r,a=t*r;n.drawImage(b,3290+(450-i)/2,100,i,a)}let x=h(W.logoHindi);x&&n.drawImage(x,140,80,300,260),n.save(),n.font=`900 190px ${V}`,n.fillStyle=B.yellow,n.textAlign=`center`,n.textBaseline=`top`,n.fillText(`HACKER HOUSE GOA 2026`,r/2,130),n.restore(),X(n,{x:r/2-450,y:330,w:1e3,h:90,rotationDeg:0,fill:B.pink,textColor:B.paper,text:o,font:`800 70px ${H}`,letterSpacing:.04});let S=1100,C=1150,w=r/2-S-70;async function T(e,r,i,a){let o=null;if(e.photoImg&&(o=await K(e.photoImg,t.monochrome!==!1)),o){let e=o.canvas,t=Math.min(S/e.width,C/e.height),a=e.width*t,s=e.height*t,c=r+(S-a)/2,l=i+C-s;n.drawImage(e,c,l,a,s)}else J(n,r+100,i+50,900,1050);let s=i+C+15;n.save(),n.font=`900 64px ${V}`,n.fillStyle=B.yellow,n.textAlign=`center`,n.textBaseline=`top`,X(n,{x:r+150,y:s+-90,w:800,h:85,rotationDeg:-1.5,fill:B.pink,textColor:B.paper,text:(e.stack||`BUILDER`).toUpperCase(),font:`700 50px ${H}`,letterSpacing:.04,shadow:!1}),n.restore()}await T(l,w,500,`MEMBER 01`),await T(u,1990,500,`MEMBER 02`),n.save(),n.fillStyle=B.black,Y(n,1420,1820,1e3,130,12),n.fill(),n.strokeStyle=B.yellow,n.lineWidth=3,n.stroke(),n.font=`700 42px ${U}`,n.fillStyle=B.yellow,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`TEAM ID: ${(s||`HH-GOA-26-CREW-7K2P`).toUpperCase()}`,1920,1885),n.restore(),F(n,a(f),3400,1660,320,{moduleColor:B.black,bgColor:B.paper,label:`CREW IDENTITY`,labelColor:B.black}),Z(n,r,i),Q(n,r,i)}async function oe(e,t){e.width=R,e.height=z;let n=e.getContext(`2d`);if(!n)return;let r=R,i=z,o=(t.teamName||`THE BEACH BUILDERS`).toUpperCase(),s=t.teamId||`HH-GOA-26-CREW-7K2P`,c=t.members||[],l=c[0]||{},u=c[1]||{},d=c[2]||{},f=t.bgChoice||`agenda`,p={mode:`team`,crewSize:3,teamName:o,teamId:s,members:[l,u,d]},m=n.createLinearGradient(0,0,0,i);m.addColorStop(0,B.greenLight),m.addColorStop(.55,B.green),m.addColorStop(1,B.greenDark),n.fillStyle=m,n.fillRect(0,0,r,i);let _=W.bgAgenda;f===`sunrise`?_=W.bgSunrise:f===`details`?_=W.bgDetails:f===`hackers`?_=W.bgHackers:f===`palms`&&(_=W.bgPalms);let v=h(_);if(v&&f!==`solid`){n.save(),n.globalAlpha=.14;let e=Math.max(r/v.naturalWidth,i/v.naturalHeight),t=v.naturalWidth*e,a=v.naturalHeight*e;n.drawImage(v,(r-t)/2,(i-a)/2,t,a),n.restore()}let y=h(W.bgPalms);y&&(n.save(),n.globalAlpha=.2,n.drawImage(y,60,100,600,1900),n.drawImage(y,3180,100,600,1900),n.restore());let b=h(W.waveCurve);if(b){n.save(),n.globalAlpha=1,n.globalCompositeOperation=`source-over`;let e=b.naturalWidth||b.width||400,t=b.naturalHeight||b.height||170,r=560/e,i=e*r,a=t*r;n.drawImage(b,3140,270,i,a),n.restore()}let x=await g();if(x){let e=x.naturalWidth||x.width||400,t=x.naturalHeight||x.height||200,r=Math.min(450/e,180/t),i=e*r,a=t*r;n.drawImage(x,3290+(450-i)/2,100,i,a)}let S=h(W.logoHindi);S&&n.drawImage(S,140,80,300,260),n.save(),n.font=`900 190px ${V}`,n.fillStyle=B.yellow,n.textAlign=`center`,n.textBaseline=`top`,n.fillText(`HACKER HOUSE GOA 2026`,r/2,130),n.restore(),X(n,{x:r/2-450,y:330,w:1e3,h:90,rotationDeg:0,fill:B.pink,textColor:B.paper,text:o,font:`800 70px ${H}`,letterSpacing:.04});let C=1050,w=1150;async function T(e,r,i,a){let o=null;if(e.photoImg&&(o=await K(e.photoImg,t.monochrome!==!1)),o){let e=o.canvas,t=Math.min(C/e.width,w/e.height),a=e.width*t,s=e.height*t,c=r+(C-a)/2,l=i+w-s;n.drawImage(e,c,l,a,s)}else J(n,r+100,i+50,850,1050);let s=i+w+15;n.save(),n.font=`900 64px ${V}`,n.fillStyle=B.yellow,n.textAlign=`center`,n.textBaseline=`top`,X(n,{x:r+150,y:s+-90,w:750,h:85,rotationDeg:-1.5,fill:B.pink,textColor:B.paper,text:(e.stack||`BUILDER`).toUpperCase(),font:`700 50px ${H}`,letterSpacing:.04,shadow:!1}),n.restore()}await T(l,315,500,`MEMBER 01`),await T(u,1395,500,`MEMBER 02`),await T(d,2475,500,`MEMBER 03`),n.save(),n.fillStyle=B.black,Y(n,1420,1820,1e3,130,12),n.fill(),n.strokeStyle=B.yellow,n.lineWidth=3,n.stroke(),n.font=`700 42px ${U}`,n.fillStyle=B.yellow,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`TEAM ID: ${(s||`HH-GOA-26-CREW-7K2P`).toUpperCase()}`,1920,1885),n.restore(),F(n,a(p),3400,1660,320,{moduleColor:B.black,bgColor:B.paper,label:`CREW IDENTITY`,labelColor:B.black}),Z(n,r,i),Q(n,r,i)}function Y(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.lineTo(t+r-o,n),e.quadraticCurveTo(t+r,n,t+r,n+o),e.lineTo(t+r,n+i-o),e.quadraticCurveTo(t+r,n+i,t+r-o,n+i),e.lineTo(t+o,n+i),e.quadraticCurveTo(t,n+i,t,n+i-o),e.lineTo(t,n+o),e.quadraticCurveTo(t,n,t+o,n),e.closePath()}function X(e,{x:t,y:n,w:r,h:i,rotationDeg:a,fill:o,textColor:s,text:c,font:l,letterSpacing:u=0,shadow:d=!1}){e.save(),e.translate(t+r/2,n+i/2),e.rotate(a*Math.PI/180),d&&(e.shadowColor=`rgba(10, 10, 10, 0.45)`,e.shadowBlur=20,e.shadowOffsetY=8),Y(e,-r/2,-i/2,r,i,12),e.fillStyle=o,e.fill(),e.shadowColor=`transparent`,e.font=l,e.fillStyle=s,e.textAlign=`center`,e.textBaseline=`middle`,e.letterSpacing!==void 0&&(e.letterSpacing=`${u*100}%`),e.fillText(c,0,3),e.restore()}function se(e,t,n,r,i,a){e.save(),e.translate(n,r),e.beginPath(),e.moveTo(20,10),e.bezierCurveTo(i*.3,2,i*.7,4,i-10,15),e.bezierCurveTo(i,a*.4,i-2,a*.7,i-15,a-10),e.bezierCurveTo(i*.6,a-2,i*.3,a+4,15,a-12),e.bezierCurveTo(0,a*.6,2,a*.3,20,10),e.closePath(),e.shadowColor=`rgba(10, 10, 10, 0.35)`,e.shadowBlur=24,e.shadowOffsetY=10,e.fillStyle=B.paper,e.fill(),e.shadowColor=`transparent`,e.lineWidth=6,e.strokeStyle=B.black,e.stroke(),e.beginPath(),e.moveTo(60,a-4),e.lineTo(-25,a+50),e.lineTo(120,a-4),e.closePath(),e.fillStyle=B.paper,e.fill(),e.stroke(),e.font=`italic 600 44px ${H}`,e.fillStyle=B.black,e.textAlign=`center`,e.textBaseline=`middle`,ce(e,`"${t}"`,i/2,a/2,i-80,52),e.restore()}function ce(e,t,n,r,i,a){let o=t.split(` `),s=[],c=``;for(let t of o){let n=c+t+` `;e.measureText(n).width>i&&c?(s.push(c.trim()),c=t+` `):c=n}s.push(c.trim());let l=r-(s.length-1)*a/2;s.forEach((t,r)=>{e.fillText(t,n,l+r*a)})}function Z(e,t,n){e.save(),e.globalAlpha=.04,e.globalCompositeOperation=`overlay`;let r=Math.floor(t*n/120);for(let i=0;i<r;i++){let r=Math.random()*t,i=Math.random()*n;e.fillStyle=Math.random()>.5?`#000000`:`#FFFFFF`,e.fillRect(r,i,1.5,1.5)}e.restore()}function Q(e,t,n){e.save(),e.strokeStyle=B.yellow,e.lineWidth=4,e.strokeRect(48,48,t-96,n-96),e.fillStyle=B.yellow;for(let r=48;r<t-48;r+=56)e.fillRect(r,42,28,6),e.fillRect(r,n-48,28,6);for(let r=48;r<n-48;r+=56)e.fillRect(42,r,6,28),e.fillRect(t-48,r,6,28);e.restore()}var le=[`ARCHITECT`,`PIONEER`,`VOYAGER`,`MAVERICK`,`ALCHEMIST`,`SENTINEL`],ue=[{id:`agenda`,name:`Goa Villa`,thumb:f(`/assets/backgrounds/agenda.png`),previewColor:`#070a12`},{id:`details`,name:`Coastal Sand`,thumb:f(`/assets/backgrounds/details.png`),previewColor:`#0f172a`},{id:`sunrise`,name:`Goa Sunrise`,thumb:f(`/assets/backgrounds/Sun rise.png`),previewColor:`#1e1b4b`},{id:`hackers`,name:`Hacker Room`,thumb:f(`/assets/backgrounds/hackers.png`),previewColor:`#0a0a0a`},{id:`palms`,name:`Tropical Palms`,thumb:f(`/assets/backgrounds/footer trees.png`),previewColor:`#064e3b`}];function $(e,t){let n=e.querySelector(`#toast-notification`);n||(n=document.createElement(`div`),n.id=`toast-notification`,n.className=`toast-notification`,e.appendChild(n)),n.innerHTML=t.replace(/\n/g,`<br/>`),n.classList.add(`is-visible`);let r=t.includes(`
`)?3500:2500;setTimeout(()=>n.classList.remove(`is-visible`),r)}async function de(e,a=`individual`){let s={mode:a,crewSize:2,bgChoice:`agenda`,activeTab:`info`,individual:{name:`KISHAN R`,stack:`PYTHON · DEVOPS · AI`,role:`CODE NAVIGATOR BUILDER`,builderClass:`ARCHITECT`,builderId:t(),socialHandle:`@kishan`,photoImg:null,monochrome:!0,speechText:`Level sabke niklege...`},team:{teamName:`THE BEACH BUILDERS`,teamId:n(),members:[{builderId:t(),name:`Alice Nakamoto`,stack:`Solana / Rust`,role:`Lead Architect`,builderClass:`ARCHITECT`,socialHandle:`@alice`,photoImg:null},{builderId:t(),name:`Bob Finney`,stack:`React / Move`,role:`Frontend Dev`,builderClass:`MAVERICK`,socialHandle:`@bob`,photoImg:null},{builderId:t(),name:`Charlie Szabo`,stack:`Smart Contracts`,role:`Protocol Engineer`,builderClass:`PIONEER`,socialHandle:`@charlie`,photoImg:null}]},captionTemplateIndex:0};function c(){return s.mode===`team`?i({mode:`team`,crewSize:s.crewSize,teamName:s.team.teamName,teamId:s.team.teamId,members:s.team.members.slice(0,s.crewSize)}):r({mode:`individual`,builderId:s.individual.builderId,name:s.individual.name,stack:s.individual.stack,role:s.individual.role,builderClass:s.individual.builderClass,socialHandle:s.individual.socialHandle})}e.innerHTML=`
    <div class="editor-container">
      <!-- Top Navigation -->
      <nav class="editor-nav">
        <div class="editor-nav-brand">
          <img src="${f(`/assets/logos/Hacker house.png`)}" alt="HH Logo" class="editor-nav-logo" />
          <span class="editor-nav-title">POSTER STUDIO</span>
        </div>

        <!-- Mode Toggle: SOLO vs CREW -->
        <div class="mode-tabs-wrap">
          <button class="mode-tab ${s.mode===`individual`?`is-active`:``}" id="tab-individual" type="button">
            Solo Pass
          </button>
          <button class="mode-tab ${s.mode===`team`?`is-active`:``}" id="tab-crew" type="button">
            Crew Syndicate
          </button>
        </div>

        <button class="editor-nav-back" id="btn-back-home" type="button" aria-label="Back to Landing Page">
          ← Exit
        </button>
      </nav>

      <!-- Main Editor Layout -->
      <div class="editor-layout">

        <!-- Left Preview Area -->
        <section class="editor-preview-area" aria-label="Live Frame Canvas Preview">
          <div class="preview-status-pill">
            <span class="live-dot"></span>
            <span>LIVE RENDER · ${s.mode===`team`?`CREW`:`SOLO`}</span>
          </div>

          <div class="card-canvas-wrapper" id="canvas-wrapper">
            <canvas class="card-preview-canvas" id="preview-canvas"></canvas>
            <div class="canvas-loading-overlay" id="loading-overlay">
              <div class="loading-spinner"></div>
              <span>Initializing Studio Assets...</span>
            </div>
          </div>
        </section>

        <!-- Right Controls Panel -->
        <aside class="editor-controls-panel">
          
          <!-- Streamlined 3 Subtabs -->
          <div class="studio-subtabs-wrap" id="subtab-bar">
            <button class="subtab-btn ${s.activeTab===`info`?`is-active`:``}" id="subtab-info" type="button">
              1. Identity
            </button>
            <button class="subtab-btn ${s.activeTab===`bg`?`is-active`:``}" id="subtab-bg" type="button">
              2. Vibe & BG
            </button>
            <button class="subtab-btn ${s.activeTab===`social`?`is-active`:``}" id="subtab-social" type="button">
              3. Share & Export
            </button>
          </div>

          <div class="controls-body" id="controls-body">
            <!-- Dynamic Subtab Content -->
          </div>

          <!-- Download Action Footer -->
          <footer class="controls-footer">
            <button class="btn-export-glow" id="btn-download" type="button">
              <span id="export-label">⬇ Download Identity Frame</span>
            </button>
          </footer>

        </aside>
      </div>
    </div>
  `;let l=e.querySelector(`#preview-canvas`),p=e.querySelector(`#canvas-wrapper`),m=e.querySelector(`#loading-overlay`),h=e.querySelector(`#controls-body`);m?.classList.add(`is-active`),await re(),m?.classList.remove(`is-active`);function g(){let e={bgChoice:s.bgChoice,monochrome:s.individual.monochrome,speechText:s.individual.speechText};return s.mode===`team`?{...e,mode:`team`,crewSize:s.crewSize,teamName:s.team.teamName,teamId:s.team.teamId,members:s.team.members.slice(0,s.crewSize)}:{...e,mode:`individual`,name:s.individual.name,stack:s.individual.stack,role:s.individual.role,builderClass:s.individual.builderClass,builderId:s.individual.builderId,socialHandle:s.individual.socialHandle,photoImg:s.individual.photoImg}}let _=null,v=null;async function y(){try{let e=await k();if(e&&e.size>0){v=e;let t=N();_=new File([e],t,{type:`image/png`})}}catch{_=null,v=null}}async function b(){s.mode===`team`?p?.classList.add(`is-landscape`):p?.classList.remove(`is-landscape`),await q(l,g(),{isExport:!1});let t=e.querySelector(`#caption-preview`);t&&(t.value=u(c(),s.captionTemplateIndex)),y()}function x(){if(h){if([`info`,`bg`,`social`].forEach(t=>{let n=e.querySelector(`#subtab-${t}`);n&&(s.activeTab===t?n.classList.add(`is-active`):n.classList.remove(`is-active`))}),s.activeTab===`info`)s.mode===`individual`?(h.innerHTML=`
          <!-- Photo Upload Card -->
          <div class="control-card">
            <div class="card-title-row">
              <span class="card-title-text">📸 Portrait & Cutout</span>
              <span class="card-pill-tag">AUTO CUTOUT</span>
            </div>
            <p class="card-subtitle">Upload any photo. Background is automatically converted to a paper cutout silhouette outline.</p>

            <div class="photo-upload-zone" id="upload-zone">
              <div class="photo-upload-icon">${s.individual.photoImg?`✅`:`✂️`}</div>
              <div class="photo-upload-prompt">${s.individual.photoImg?`Change Portrait Photo`:`Drop portrait photo here or click to browse`}</div>
              <input type="file" class="photo-file-input" id="photo-input" accept="image/*" />
            </div>

            ${s.individual.photoImg?`
              <div class="cutout-style-row">
                <span class="style-label">Cutout Color Mode</span>
                <button class="btn-toggle-style" id="btn-toggle-mono" type="button">
                  ${s.individual.monochrome?`Monochrome Black/White`:`Full Color`}
                </button>
              </div>
            `:``}

            <label class="form-label" style="margin-top: 14px;">Speech Callout</label>
            <input type="text" class="form-input" id="input-speech" value="${s.individual.speechText}" placeholder="e.g. Level sabke niklege..." maxlength="40" />
          </div>

          <!-- Builder Profile Fields -->
          <div class="control-card">
            <div class="card-title-row">
              <span class="card-title-text">👤 Builder Profile</span>
            </div>

            <label class="form-label">Full Name *</label>
            <input type="text" class="form-input" id="input-name" value="${s.individual.name}" maxlength="30" placeholder="e.g. KISHAN R" />

            <label class="form-label">Skills & Tech Stack *</label>
            <input type="text" class="form-input" id="input-stack" value="${s.individual.stack}" maxlength="35" placeholder="e.g. PYTHON · DEVOPS · AI" />

            <label class="form-label">Role / Title</label>
            <input type="text" class="form-input" id="input-role" value="${s.individual.role}" maxlength="35" placeholder="e.g. CODE NAVIGATOR BUILDER" />

            <label class="form-label">Builder Class</label>
            <select class="form-select" id="select-class">
              ${le.map(e=>`<option value="${e}" ${e===s.individual.builderClass?`selected`:``}>${e}</option>`).join(``)}
            </select>

            <label class="form-label">Social Handle</label>
            <input type="text" class="form-input" id="input-handle" value="${s.individual.socialHandle}" placeholder="@handle" maxlength="30" />
          </div>

          <!-- Builder ID Card -->
          <div class="control-card">
            <div class="card-title-row">
              <span class="card-title-text">🆔 Unique Builder Pass ID</span>
            </div>
            <div class="id-input-wrap">
              <input type="text" class="form-input id-display-input" id="input-builder-id" value="${s.individual.builderId}" readonly />
              <button class="btn-secondary-cyan" id="btn-new-id" type="button">🔄 New ID</button>
            </div>
          </div>
        `,T()):(h.innerHTML=`
          <div class="control-card">
            <div class="card-title-row">
              <span class="card-title-text">👥 Crew Composition</span>
            </div>
            <div class="crew-tabs-wrap">
              <button class="crew-tab ${s.crewSize===2?`is-active`:``}" id="tab-crew-2" type="button">Crew of 2 (16:9)</button>
              <button class="crew-tab ${s.crewSize===3?`is-active`:``}" id="tab-crew-3" type="button">Crew of 3 (4:5)</button>
            </div>
          </div>

          <div class="control-card">
            <div class="card-title-row">
              <span class="card-title-text">🏷️ Team Identity</span>
            </div>
            <label class="form-label">Team Name *</label>
            <input type="text" class="form-input" id="input-team-name" value="${s.team.teamName}" placeholder="e.g. THE BEACH BUILDERS" maxlength="32" />

            <label class="form-label" style="margin-top: 10px;">Team ID</label>
            <div class="id-input-wrap">
              <input type="text" class="form-input id-display-input" id="input-team-id" value="${s.team.teamId}" readonly />
              <button class="btn-secondary-cyan" id="btn-new-team-id" type="button">🔄 New ID</button>
            </div>
          </div>

          ${Array.from({length:s.crewSize},(e,t)=>S(t)).join(``)}
        `,E());else if(s.activeTab===`bg`)h.innerHTML=`
        <div class="control-card">
          <div class="card-title-row">
            <span class="card-title-text">🌆 Backdrop Vibe</span>
          </div>
          <p class="card-subtitle">Select a tropical Goa cyber background wallpaper.</p>
          <div class="bg-picker-grid">
            ${ue.map(e=>`
              <button class="bg-option-card ${s.bgChoice===e.id?`is-active`:``}" data-bg-id="${e.id}" type="button">
                <div class="bg-thumb-wrap" style="background-color: ${e.previewColor};">
                  ${e.thumb?`<img src="${e.thumb}" alt="${e.name}" class="bg-thumb-img" />`:``}
                </div>
                <span class="bg-name-text">${e.name}</span>
              </button>
            `).join(``)}
          </div>
        </div>
      `,e.querySelectorAll(`.bg-option-card`).forEach(e=>{e.addEventListener(`click`,e=>{s.bgChoice=e.currentTarget.dataset.bgId,x(),b()})});else if(s.activeTab===`social`){h.innerHTML=`
        <div class="control-card">
          <div class="card-title-row">
            <span class="card-title-text">💬 Social Caption Generator</span>
            <span class="hashtag-badge">${o} Included</span>
          </div>
          <p class="card-subtitle">Dynamic hacker captions tailored for your ${s.mode} card.</p>

          <div class="caption-box-wrap">
            <textarea class="caption-textarea" id="caption-preview" readonly></textarea>
            <div class="caption-actions">
              <button class="btn-caption-action" id="btn-rotate-caption" type="button">↻ Next Caption</button>
              <button class="btn-caption-action btn-copy" id="btn-copy-caption" type="button">📋 Copy Text</button>
            </div>
          </div>
        </div>

        <div class="control-card">
          <div class="card-title-row">
            <span class="card-title-text">🚀 Share To Social Platforms</span>
          </div>
          <p class="card-subtitle">One-tap share on mobile. Auto-downloads frame + copies caption on desktop.</p>
          <div class="share-buttons-grid">
            <button class="btn-share btn-x" id="btn-share-x" type="button">𝕏 Share</button>
            <button class="btn-share btn-whatsapp" id="btn-share-wa" type="button">WhatsApp</button>
            <button class="btn-share btn-instagram" id="btn-share-ig" type="button">Instagram</button>
            <button class="btn-share btn-native" id="btn-share-native" type="button">Share Sheet...</button>
          </div>
        </div>
      `,M();let t=e.querySelector(`#caption-preview`);t&&(t.value=u(c(),s.captionTemplateIndex))}}}function S(e){let t=s.team.members[e]||{};return`
      <div class="control-card member-card-box">
        <div class="card-title-row">
          <span class="card-title-text">MEMBER 0${e+1}</span>
          <span class="member-id-tag">ID: ${t.builderId}</span>
        </div>

        <div class="photo-upload-zone" id="upload-zone-m${e}">
          <div class="photo-upload-icon">${t.photoImg?`✅`:`✂️`}</div>
          <div class="photo-upload-prompt">${t.photoImg?`Change Member Photo`:`Upload Member 0${e+1} Photo`}</div>
          <input type="file" class="photo-file-input" id="photo-input-m${e}" accept="image/*" />
        </div>

        <label class="form-label">Full Name *</label>
        <input type="text" class="form-input input-name-m" data-idx="${e}" value="${t.name||``}" placeholder="Teammate Name" maxlength="26" />

        <label class="form-label">Stack / Skills *</label>
        <input type="text" class="form-input input-stack-m" data-idx="${e}" value="${t.stack||``}" placeholder="Skills" maxlength="30" />

        <label class="form-label">Role</label>
        <input type="text" class="form-input input-role-m" data-idx="${e}" value="${t.role||``}" placeholder="Role" maxlength="30" />
      </div>
    `}[`info`,`bg`,`social`].forEach(t=>{e.querySelector(`#subtab-${t}`)?.addEventListener(`click`,()=>{s.activeTab=t,x(),b()})});let C=e.querySelector(`#tab-individual`),w=e.querySelector(`#tab-crew`);C?.addEventListener(`click`,()=>{s.mode=`individual`,s.captionTemplateIndex=0,C.classList.add(`is-active`),w?.classList.remove(`is-active`),x(),b()}),w?.addEventListener(`click`,()=>{s.mode=`team`,s.captionTemplateIndex=0,w.classList.add(`is-active`),C?.classList.remove(`is-active`),x(),b()});function T(){e.querySelector(`#input-name`)?.addEventListener(`input`,e=>{s.individual.name=e.target.value,b()}),e.querySelector(`#input-stack`)?.addEventListener(`input`,e=>{s.individual.stack=e.target.value,b()}),e.querySelector(`#input-role`)?.addEventListener(`input`,e=>{s.individual.role=e.target.value,b()}),e.querySelector(`#select-class`)?.addEventListener(`change`,e=>{s.individual.builderClass=e.target.value,b()}),e.querySelector(`#input-handle`)?.addEventListener(`input`,e=>{s.individual.socialHandle=e.target.value,b()}),e.querySelector(`#input-speech`)?.addEventListener(`input`,e=>{s.individual.speechText=e.target.value,b()});let n=e.querySelector(`#btn-new-id`),r=e.querySelector(`#input-builder-id`);n?.addEventListener(`click`,()=>{s.individual.builderId=t(),r&&(r.value=s.individual.builderId),b(),$(e,`NEW ID GENERATED ✓`)}),e.querySelector(`#photo-input`)?.addEventListener(`change`,t=>{let n=t.target.files?.[0];if(!n)return;let r=new FileReader;r.onload=t=>{let n=new Image;n.onload=()=>{s.individual.photoImg=n,x(),b(),$(e,`PHOTO CUTOUT PROCESSED ✓`)},n.src=t.target.result},r.readAsDataURL(n)}),e.querySelector(`#btn-toggle-mono`)?.addEventListener(`click`,()=>{s.individual.monochrome=!s.individual.monochrome,x(),b()})}function E(){e.querySelector(`#tab-crew-2`)?.addEventListener(`click`,()=>{s.crewSize=2,x(),b()}),e.querySelector(`#tab-crew-3`)?.addEventListener(`click`,()=>{s.crewSize=3,x(),b()}),e.querySelector(`#input-team-name`)?.addEventListener(`input`,e=>{s.team.teamName=e.target.value,b()});let t=e.querySelector(`#btn-new-team-id`),r=e.querySelector(`#input-team-id`);t?.addEventListener(`click`,()=>{s.team.teamId=n(),r&&(r.value=s.team.teamId),b(),$(e,`NEW TEAM ID GENERATED ✓`)}),e.querySelectorAll(`.input-name-m`).forEach(e=>{e.addEventListener(`input`,e=>{let t=parseInt(e.target.dataset.idx,10);s.team.members[t].name=e.target.value,b()})}),e.querySelectorAll(`.input-stack-m`).forEach(e=>{e.addEventListener(`input`,e=>{let t=parseInt(e.target.dataset.idx,10);s.team.members[t].stack=e.target.value,b()})}),e.querySelectorAll(`.input-role-m`).forEach(e=>{e.addEventListener(`input`,e=>{let t=parseInt(e.target.dataset.idx,10);s.team.members[t].role=e.target.value,b()})}),Array.from({length:s.crewSize}).forEach((t,n)=>{e.querySelector(`#photo-input-m${n}`)?.addEventListener(`change`,t=>{let r=t.target.files?.[0];if(!r)return;let i=new FileReader;i.onload=t=>{let r=new Image;r.onload=()=>{s.team.members[n].photoImg=r,x(),b(),$(e,`MEMBER 0${n+1} CUTOUT PROCESSED ✓`)},r.src=t.target.result},i.readAsDataURL(r)})})}function D(e){try{let t=e.toDataURL(`image/png`);if(!t||!t.startsWith(`data:image/png`))return null;let n=t.split(`,`),r=n[0].match(/:(.*?);/)[1],i=atob(n[1]),a=i.length,o=new Uint8Array(a);for(;a--;)o[a]=i.charCodeAt(a);return new Blob([o],{type:r})}catch(e){return console.warn(`dataUrlToBlob failed:`,e),null}}function O(e){return new Promise(t=>{if(!e)return t(null);try{e.toBlob?e.toBlob(n=>{n&&n.size>0?t(n):t(D(e))},`image/png`):t(D(e))}catch(n){console.warn(`getBlobFromCanvas failed:`,n),t(D(e))}})}async function k(){try{let e=document.createElement(`canvas`);await q(e,g(),{isExport:!0});let t=await O(e);if(t&&t.size>0)return t}catch(e){console.warn(`Failed exportCanvas render, falling back to previewCanvas:`,e)}try{if(l){let e=await O(l);if(e&&e.size>0)return e}}catch(e){console.error(`Failed previewCanvas blob fallback:`,e)}return null}function A(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),5e3)}function j(e,t){if(!e||!e.startsWith(`data:image/`))return!1;try{let n=document.createElement(`a`);return n.href=e,n.download=t,document.body.appendChild(n),n.click(),document.body.removeChild(n),!0}catch(e){return console.error(`DataURL download link failed:`,e),!1}}function M(){let t=e.querySelector(`#caption-preview`);function n(){return t&&t.value?t.value:u(c(),s.captionTemplateIndex)}e.querySelector(`#btn-rotate-caption`)?.addEventListener(`click`,()=>{let n=d(s.mode);s.captionTemplateIndex=(s.captionTemplateIndex+1)%n,t&&(t.value=u(c(),s.captionTemplateIndex)),$(e,`Caption template changed ↻`)}),e.querySelector(`#btn-copy-caption`)?.addEventListener(`click`,async()=>{let t=n();if(navigator.clipboard)try{await navigator.clipboard.writeText(t);let n=e.querySelector(`#btn-copy-caption`);n&&(n.classList.add(`is-copied`),n.textContent=`COPIED ✓`),$(e,`CAPTION COPIED ✓`),setTimeout(()=>{n&&(n.classList.remove(`is-copied`),n.textContent=`📋 Copy Text`)},2e3)}catch{$(e,`⚠ COPY FAILED. Select text to copy.`)}});let r=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768&&`ontouchstart`in window;async function i(){if(_&&v)return{file:_,blob:v};let e=await k();if(!e)return{file:null,blob:null};let t=N();return{file:new File([e],t,{type:`image/png`}),blob:e}}async function a(t){if(!navigator.share||!navigator.canShare)return!1;let{file:n}=await i();if(!n)return!1;if(navigator.canShare({files:[n]}))try{return await navigator.share({title:`Hacker House Goa 2026 Identity Pass`,text:t,files:[n]}),$(e,`✓ Frame shared natively`),!0}catch(e){if(e?.name===`AbortError`)return!0}return!1}function o(){let e=n();navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(e).catch(()=>{})}async function f(){try{let e=N();if(v&&v.size>0)return A(v,e),!0;let t=await k();if(t&&t.size>0)return A(t,e),!0;if(l){let t=l.toDataURL(`image/png`);if(t&&t.length>100)return j(t,e),!0}}catch(e){console.error(`Frame download error:`,e)}return!1}async function p(t,i){let s=n();r&&await a(s)||(await f(),o(),t&&window.open(t,`_blank`),$(e,`📸 Frame downloaded\n📝 Caption copied — attach image to your ${i||`post`}.`))}async function m(){let e=n();p(`https://x.com/intent/post?text=${encodeURIComponent(e)}`,`𝕏 post`)}async function h(){let e=n();p(`https://api.whatsapp.com/send?text=${encodeURIComponent(e)}`,`WhatsApp message`)}async function g(){p(`https://www.instagram.com/`,`Instagram post`)}async function y(){await a(n())||(await f(),o(),$(e,`📸 Frame downloaded
📝 Caption copied to clipboard`))}e.querySelector(`#btn-share-x`)?.addEventListener(`click`,e=>{e.preventDefault(),m()}),e.querySelector(`#btn-share-wa`)?.addEventListener(`click`,e=>{e.preventDefault(),h()}),e.querySelector(`#btn-share-ig`)?.addEventListener(`click`,e=>{e.preventDefault(),g()}),e.querySelector(`#btn-share-native`)?.addEventListener(`click`,e=>{e.preventDefault(),y()})}function N(){return s.mode===`team`?`hh-goa-2026-team-${(s.team.teamName||`team`).toLowerCase().trim().replace(/[^a-z0-9]+/g,`-`)||`crew`}.png`:`hh-goa-2026-${(s.individual.name||`builder`).toLowerCase().trim().replace(/[^a-z0-9]+/g,`-`)||`frame`}.png`}async function P(){try{if(!await downloadIdentityFrame()){$(e,`⚠ EXPORT FAILED. Please try again.`);return}$(e,`IDENTITY FRAME DOWNLOADED ✓`)}catch(t){console.error(`Export error caught:`,t),$(e,`⚠ EXPORT FAILED. Please try again.`)}}e.querySelector(`#btn-download`)?.addEventListener(`click`,P),e.querySelector(`#btn-back-home`)?.addEventListener(`click`,()=>{pe(e)}),x(),b()}function fe(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function pe(e){let t=fe();e.innerHTML=`
    <main class="landing" role="main">

      <!-- Ambient Glow Orbs -->
      <div class="ambient-glow glow-1" aria-hidden="true"></div>
      <div class="ambient-glow glow-2" aria-hidden="true"></div>
      <div class="ambient-glow glow-3" aria-hidden="true"></div>

      <!-- Cyber Grid Overlay -->
      <div class="cyber-grid-overlay" aria-hidden="true"></div>

      <!-- Hero Video Background -->
      <div class="hero-video-wrap ${t?`is-hidden`:``}" aria-hidden="true">
        <video
          class="hero-video"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
        >
          <source src="${f(`/assets/video/Prehype.mp4`)}" type="video/mp4" />
        </video>
      </div>

      <!-- Static fallback for reduced motion -->
      <div class="hero-static-bg ${t?`is-active`:``}" aria-hidden="true"></div>

      <!-- Overlay & Vignette -->
      <div class="hero-overlay" aria-hidden="true"></div>

      <!-- Top Header Bar -->
      <header class="landing-header">
        <div class="brand-pill">
          <img
            class="brand-logo-img"
            src="${f(`/assets/logos/Hacker house.png`)}"
            alt="Hacker House"
          />
          <div class="brand-divider"></div>
          <div class="brand-event-tag">
            <span class="pulse-dot"></span>
            <span>GOA 2026</span>
          </div>
        </div>

        <div class="header-right">
          <span class="no-login-badge">CLIENT-SIDE · NO LOGIN REQUIRED</span>
        </div>
      </header>

      <!-- Center Hero Content -->
      <section class="hero-content">
        <div class="hero-badge-wrap">
          <img
            class="hero-hindi-svg"
            src="${f(`/assets/logos/goa_hindi.svg`)}"
            alt="Goa"
            width="32"
            height="32"
          />
          <span class="hero-badge-text">BUILDER IDENTITY POSTER STUDIO</span>
        </div>

        <h1 class="hero-headline">
          BUILD YOUR <br /><span class="cyan-gradient-text">GOA IDENTITY</span>
        </h1>

        <p class="hero-sub">
          Create your collectible <strong>Hacker House Goa 2026</strong> builder pass.
          Solo or Crew — customize your frame, embed live QR, download HD PNG & share.
        </p>

        <!-- CTAs for Solo & Crew -->
        <div class="cta-actions-wrap">
          <button class="cta-primary-glow" id="cta-solo" type="button" aria-label="Build Solo Card">
            <span class="cta-label">Create Solo Card</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </button>

          <button class="cta-purple-glass" id="cta-crew" type="button" aria-label="Build Crew Card">
            <span class="cta-label">Create Crew Card</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </button>
        </div>

        <!-- 4 Steps Banner -->
        <div class="four-steps-bar">
          <div class="step-item"><span class="step-num">01</span> Upload Photo</div>
          <div class="step-item"><span class="step-num">02</span> Build Identity</div>
          <div class="step-item"><span class="step-num">03</span> Download HD</div>
          <div class="step-item"><span class="step-num">04</span> Share Frame</div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="landing-footer">
        <p>Hacker House Goa 2026 · Built for Hackers & Creators</p>
      </footer>

    </main>
  `;let n=(t=`individual`)=>{de(e,t)};e.querySelector(`#cta-solo`)?.addEventListener(`click`,()=>n(`individual`)),e.querySelector(`#cta-crew`)?.addEventListener(`click`,()=>n(`team`)),window.matchMedia(`(prefers-reduced-motion: reduce)`).addEventListener(`change`,t=>{let n=e.querySelector(`.hero-video-wrap`),r=e.querySelector(`.hero-static-bg`),i=e.querySelector(`.hero-video`);t.matches?(n?.classList.add(`is-hidden`),r?.classList.add(`is-active`),i?.pause()):(n?.classList.remove(`is-hidden`),r?.classList.remove(`is-active`),i?.play())}),document.addEventListener(`visibilitychange`,()=>{let t=e.querySelector(`.hero-video`);t&&(document.hidden?t.pause():fe()||t.play())})}function me(){let e=document.getElementById(`app`);e&&pe(e)}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,me):me();