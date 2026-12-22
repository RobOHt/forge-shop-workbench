(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Th=!1,wh=(n,e)=>n===e,Ga=Symbol("solid-proxy"),cu=typeof Proxy=="function",Ah=Symbol("solid-track"),Va={equals:wh};let du=gu;const qi=1,Wa=2,uu={owned:null,cleanups:null,context:null,owner:null};var Pn=null;let Da=null,Ch=null,En=null,zn=null,Ri=null,ao=0;function Na(n,e){const t=En,i=Pn,r=n.length===0,s=e===void 0?i:e,a=r?uu:{owned:null,cleanups:null,context:s?s.context:null,owner:s},o=r?n:()=>n(Rh(a));Pn=a,En=null;try{return Xs(o,!0)}finally{En=t,Pn=i}}function Rh(n){return()=>ri(()=>Us(n))}function et(n,e){e=e?Object.assign({},Va,e):Va;const t={value:n,observers:null,observerSlots:null,comparator:e.equals||void 0},i=r=>(typeof r=="function"&&(r=r(t.value)),mu(t,r));return[pu.bind(t),i]}function qe(n,e,t){const i=hc(n,e,!1,qi);Ws(i)}function wi(n,e,t){du=Dh;const i=hc(n,e,!1,qi);i.user=!0,Ri?Ri.push(i):Ws(i)}function Qe(n,e,t){t=t?Object.assign({},Va,t):Va;const i=hc(n,e,!0,0);return i.observers=null,i.observerSlots=null,i.comparator=t.equals||void 0,Ws(i),pu.bind(i)}function ri(n){if(En===null)return n();const e=En;En=null;try{return n()}finally{En=e}}function hu(n){wi(()=>ri(n))}function uc(n){return Pn===null||(Pn.cleanups===null?Pn.cleanups=[n]:Pn.cleanups.push(n)),n}function Ph(n){const e=Qe(n),t=Qe(()=>ol(e()));return t.toArray=()=>{const i=t();return Array.isArray(i)?i:i!=null?[i]:[]},t}function fu(n){n.observerSlots=n.observers.map((e,t)=>{const i=e.sources;if(!i)return-1;for(let r=i.length-1;r>=0;r--)if(i[r]===n&&e.sourceSlots&&e.sourceSlots[r]===t)return r;return i.lastIndexOf(n)})}function pu(){if(this.sources&&this.state)if(this.state===qi)Ws(this);else{const n=zn;zn=null,Xs(()=>qa(this),!1),zn=n}if(En){const n=this.observers;if(!n||n[n.length-1]!==En){const e=n?n.length:0;if(En.sources)En.sources.push(this),En.sourceSlots.push(e);else{const t=[this],i=[e];En.sources=t,En.sourceSlots=i}if(n)(!this.observerSlots||this.observerSlots.length!==n.length)&&fu(this),n.push(En),this.observerSlots.push(En.sources.length-1);else{const t=[En],i=[En.sources.length-1];this.observers=t,this.observerSlots=i}}}return this.value}function mu(n,e,t){let i=n.value;return(!n.comparator||!n.comparator(i,e))&&(n.value=e,n.observers&&n.observers.length&&Xs(()=>{for(let r=0;r<n.observers.length;r+=1){const s=n.observers[r],a=Da&&Da.running;a&&Da.disposed.has(s),(a?!s.tState:!s.state)&&(s.pure?zn.push(s):Ri.push(s),s.observers&&xu(s)),a||(s.state=qi)}if(zn.length>1e6)throw zn=[],new Error},!1)),e}function Ws(n){if(!n.fn)return;Us(n,!0);const e=ao;Ih(n,n.value,e)}function Ih(n,e,t){let i;const r=Pn,s=En;En=Pn=n;try{i=n.fn(e)}catch(a){return n.pure&&(n.state=qi,n.owned&&n.owned.forEach(o=>Us(o)),n.owned=null),n.updatedAt=t+1,_u(a)}finally{En=s,Pn=r}(!n.updatedAt||n.updatedAt<=t)&&(n.updatedAt!=null&&"observers"in n?mu(n,i):n.value=i,n.updatedAt=t)}function hc(n,e,t,i=qi,r){const s={fn:n,state:i,updatedAt:null,owned:null,sources:null,sourceSlots:null,cleanups:null,value:e,owner:Pn,context:Pn?Pn.context:null,pure:t};return Pn===null||Pn!==uu&&(Pn.owned?Pn.owned.push(s):Pn.owned=[s]),s}function Xa(n){if(n.state===0)return;if(n.state===Wa)return qa(n);if(n.suspense&&ri(n.suspense.inFallback))return n.suspense.effects.push(n);const e=[n];for(;(n=n.owner)&&(!n.updatedAt||n.updatedAt<ao);)n.state&&e.push(n);for(let t=e.length-1;t>=0;t--)if(n=e[t],n.state===qi)Ws(n);else if(n.state===Wa){const i=zn;zn=null,Xs(()=>qa(n,e[0]),!1),zn=i}}function Xs(n,e){if(zn)return n();let t=!1;e||(zn=[]),Ri?t=!0:Ri=[],ao++;try{const i=n();return Lh(t),i}catch(i){t||(Ri=null),zn=null,_u(i)}}function Lh(n){if(zn&&(gu(zn),zn=null),n)return;const e=Ri;Ri=null,e.length&&Xs(()=>du(e),!1)}function gu(n){for(let e=0;e<n.length;e++)Xa(n[e])}function Dh(n){let e,t=0;for(e=0;e<n.length;e++){const i=n[e];i.user?n[t++]=i:Xa(i)}for(e=0;e<t;e++)Xa(n[e])}function qa(n,e){n.state=0;for(let t=0;t<n.sources.length;t+=1){const i=n.sources[t];if(i.sources){const r=i.state;r===qi?i!==e&&(!i.updatedAt||i.updatedAt<ao)&&Xa(i):r===Wa&&qa(i,e)}}}function xu(n){for(let e=0;e<n.observers.length;e+=1){const t=n.observers[e];t.state||(t.state=Wa,t.pure?zn.push(t):Ri.push(t),t.observers&&xu(t))}}function Us(n,e){let t;if(n.sources)for(;n.sources.length;){const i=n.sources.pop(),r=n.sourceSlots.pop(),s=i.observers;if(s&&s.length){(!i.observerSlots||i.observerSlots.length!==s.length)&&fu(i);const a=s.pop(),o=i.observerSlots.pop();r<s.length&&(a.sourceSlots[o]=r,s[r]=a,i.observerSlots[r]=o)}!e&&(!s||s.length)}if(n.tOwned){for(t=n.tOwned.length-1;t>=0;t--)Us(n.tOwned[t]);delete n.tOwned}if(n.owned){for(t=n.owned.length-1;t>=0;t--)Us(n.owned[t]);n.owned=null}if(n.cleanups){for(t=n.cleanups.length-1;t>=0;t--)n.cleanups[t]();n.cleanups=null}n.state=0}function Nh(n){return n instanceof Error?n:new Error(typeof n=="string"?n:"Unknown error",{cause:n})}function _u(n,e=Pn){throw Nh(n)}function ol(n){if(typeof n=="function"&&!n.length)return ol(n());if(Array.isArray(n)){const e=[];for(let t=0;t<n.length;t++){const i=ol(n[t]);if(Array.isArray(i))if(i.length<32768)e.push.apply(e,i);else for(let r=0;r<i.length;r++)e.push(i[r]);else e.push(i)}return e}return n}const Uh=Symbol("fallback");function Nc(n){for(let e=0;e<n.length;e++)n[e]()}function Fh(n,e,t={}){let i=[],r=[],s=[],a=0,o=e.length>1?[]:null;return uc(()=>Nc(s)),()=>{let l=n()||[],c=l.length,d,u;return l[Ah],ri(()=>{let p,g,x,m,f,w,M,_,C;if(c===0)a!==0&&(Nc(s),s=[],i=[],r=[],a=0,o&&(o=[])),t.fallback&&(i=[Uh],r[0]=Na(R=>(s[0]=R,t.fallback())),a=1);else if(a===0){for(r=new Array(c),u=0;u<c;u++)i[u]=l[u],r[u]=Na(h);a=c}else{for(x=new Array(c),m=new Array(c),o&&(f=new Array(c)),w=0,M=Math.min(a,c);w<M&&i[w]===l[w];w++);for(M=a-1,_=c-1;M>=w&&_>=w&&i[M]===l[_];M--,_--)x[_]=r[M],m[_]=s[M],o&&(f[_]=o[M]);for(p=new Map,g=new Array(_+1),u=_;u>=w;u--)C=l[u],d=p.get(C),g[u]=d===void 0?-1:d,p.set(C,u);for(d=w;d<=M;d++)C=i[d],u=p.get(C),u!==void 0&&u!==-1?(x[u]=r[d],m[u]=s[d],o&&(f[u]=o[d]),u=g[u],p.set(C,u)):s[d]();for(u=w;u<c;u++)u in x?(r[u]=x[u],s[u]=m[u],o&&(o[u]=f[u],o[u](u))):r[u]=Na(h);r=r.slice(0,a=c),i=l.slice(0)}return r});function h(p){if(s[u]=p,o){const[g,x]=et(u);return o[u]=x,e(l[u],g)}return e(l[u])}}}function N(n,e){return ri(()=>n(e||{}))}function ea(){return!0}const ll={get(n,e,t){return e===Ga?t:n.get(e)},has(n,e){return e===Ga?!0:n.has(e)},set:ea,deleteProperty:ea,getOwnPropertyDescriptor(n,e){return{configurable:!0,enumerable:!0,get(){return n.get(e)},set:ea,deleteProperty:ea}},ownKeys(n){return n.keys()}};function po(n){return(n=typeof n=="function"?n():n)?n:{}}function Oh(){for(let n=0,e=this.length;n<e;++n){const t=this[n]();if(t!==void 0)return t}}function gt(...n){let e=!1;for(let a=0;a<n.length;a++){const o=n[a];e=e||!!o&&Ga in o,n[a]=typeof o=="function"?(e=!0,Qe(o)):o}if(cu&&e)return new Proxy({get(a){for(let o=n.length-1;o>=0;o--){const l=po(n[o])[a];if(l!==void 0)return l}},has(a){for(let o=n.length-1;o>=0;o--)if(a in po(n[o]))return!0;return!1},keys(){const a=[];for(let o=0;o<n.length;o++)a.push(...Object.keys(po(n[o])));return[...new Set(a)]}},ll);const t={},i=Object.create(null);for(let a=n.length-1;a>=0;a--){const o=n[a];if(!o)continue;const l=Object.getOwnPropertyNames(o);for(let c=l.length-1;c>=0;c--){const d=l[c];if(d==="__proto__"||d==="constructor")continue;const u=Object.getOwnPropertyDescriptor(o,d);if(!i[d])i[d]=u.get?{enumerable:!0,configurable:!0,get:Oh.bind(t[d]=[u.get.bind(o)])}:u.value!==void 0?u:void 0;else{const h=t[d];h&&(u.get?h.push(u.get.bind(o)):u.value!==void 0&&h.push(()=>u.value))}}}const r={},s=Object.keys(i);for(let a=s.length-1;a>=0;a--){const o=s[a],l=i[o];l&&l.get?Object.defineProperty(r,o,l):r[o]=l?l.value:void 0}return r}function vu(n,...e){const t=e.length;if(cu&&Ga in n){const r=t>1?e.flat():e[0],s=new Set,a=e.map(o=>{const l=o.filter(c=>!s.has(c)&&(s.add(c),!0));return new Proxy({get(c){return l.includes(c)?n[c]:void 0},has(c){return l.includes(c)&&c in n},keys(){return l.filter(c=>c in n)}},ll)});return a.push(new Proxy({get(o){return r.includes(o)?void 0:n[o]},has(o){return r.includes(o)?!1:o in n},keys(){return Object.keys(n).filter(o=>!r.includes(o))}},ll)),a}const i=[];for(let r=0;r<=t;r++)i[r]={};for(const r of Object.getOwnPropertyNames(n)){let s=t;for(let l=0;l<e.length;l++)if(e[l].includes(r)){s=l;break}const a=Object.getOwnPropertyDescriptor(n,r);!a.get&&!a.set&&a.enumerable&&a.writable&&a.configurable?i[s][r]=a.value:Object.defineProperty(i[s],r,a)}return i}const bu=n=>`Stale read from <${n}>.`;function an(n){const e="fallback"in n&&{fallback:()=>n.fallback};return Qe(Fh(()=>n.each,n.children,e||void 0))}function Xe(n){const e=n.keyed,t=Qe(()=>n.when,void 0,void 0),i=e?t:Qe(t,void 0,{equals:(r,s)=>!r==!s});return Qe(()=>{const r=i();if(r){const s=n.children;return typeof s=="function"&&s.length>0?ri(()=>s(e?r:()=>{if(!ri(i))throw bu("Show");return t()})):s}return n.fallback},void 0,void 0)}function $h(n){const e=Ph(()=>n.children),t=Qe(()=>{const i=e(),r=Array.isArray(i)?i:[i];let s=()=>{};for(let a=0;a<r.length;a++){const o=a,l=r[a],c=s,d=Qe(()=>c()?void 0:l.when,void 0,void 0),u=l.keyed?d:Qe(d,void 0,{equals:(h,p)=>!h==!p});s=()=>c()||(u()?[o,d,l]:void 0)}return s});return Qe(()=>{const i=t()();if(!i)return n.fallback;const[r,s,a]=i,o=a.children;return typeof o=="function"&&o.length>0?ri(()=>o(a.keyed?s():()=>{if(ri(t)()?.[0]!==r)throw bu("Match");return s()})):o},void 0,void 0)}function ta(n){return n}const kh=["allowfullscreen","async","alpha","autofocus","autoplay","checked","controls","default","disabled","formnovalidate","hidden","indeterminate","inert","ismap","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","seamless","selected","adauctionheaders","browsingtopics","credentialless","defaultchecked","defaultmuted","defaultselected","defer","disablepictureinpicture","disableremoteplayback","preservespitch","shadowrootclonable","shadowrootcustomelementregistry","shadowrootdelegatesfocus","shadowrootserializable","sharedstoragewritable"],Bh=new Set(["className","value","readOnly","noValidate","formNoValidate","isMap","noModule","playsInline","adAuctionHeaders","allowFullscreen","browsingTopics","defaultChecked","defaultMuted","defaultSelected","disablePictureInPicture","disableRemotePlayback","preservesPitch","shadowRootClonable","shadowRootCustomElementRegistry","shadowRootDelegatesFocus","shadowRootSerializable","sharedStorageWritable",...kh]),zh=new Set(["innerHTML","textContent","innerText","children"]),Hh=Object.assign(Object.create(null),{className:"class",htmlFor:"for"}),Gh=Object.assign(Object.create(null),{class:"className",novalidate:{$:"noValidate",FORM:1},formnovalidate:{$:"formNoValidate",BUTTON:1,INPUT:1},ismap:{$:"isMap",IMG:1},nomodule:{$:"noModule",SCRIPT:1},playsinline:{$:"playsInline",VIDEO:1},readonly:{$:"readOnly",INPUT:1,TEXTAREA:1},adauctionheaders:{$:"adAuctionHeaders",IFRAME:1},allowfullscreen:{$:"allowFullscreen",IFRAME:1},browsingtopics:{$:"browsingTopics",IMG:1},defaultchecked:{$:"defaultChecked",INPUT:1},defaultmuted:{$:"defaultMuted",AUDIO:1,VIDEO:1},defaultselected:{$:"defaultSelected",OPTION:1},disablepictureinpicture:{$:"disablePictureInPicture",VIDEO:1},disableremoteplayback:{$:"disableRemotePlayback",AUDIO:1,VIDEO:1},preservespitch:{$:"preservesPitch",AUDIO:1,VIDEO:1},shadowrootclonable:{$:"shadowRootClonable",TEMPLATE:1},shadowrootdelegatesfocus:{$:"shadowRootDelegatesFocus",TEMPLATE:1},shadowrootserializable:{$:"shadowRootSerializable",TEMPLATE:1},sharedstoragewritable:{$:"sharedStorageWritable",IFRAME:1,IMG:1}});function Vh(n,e){const t=Gh[n];return typeof t=="object"?t[e]?t.$:void 0:t}const Wh=new Set(["beforeinput","click","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"]),Xh=new Set(["altGlyph","altGlyphDef","altGlyphItem","animate","animateColor","animateMotion","animateTransform","circle","clipPath","color-profile","cursor","defs","desc","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","font","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignObject","g","glyph","glyphRef","hkern","image","line","linearGradient","marker","mask","metadata","missing-glyph","mpath","path","pattern","polygon","polyline","radialGradient","rect","set","stop","svg","switch","symbol","text","textPath","tref","tspan","use","view","vkern"]),qh={xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace"},Vn=n=>Qe(()=>n());function Yh(n,e,t){let i=t.length,r=e.length,s=i,a=0,o=0,l=e[r-1].nextSibling,c=null;for(;a<r||o<s;){if(e[a]===t[o]){a++,o++;continue}for(;e[r-1]===t[s-1];)r--,s--;if(r===a){const d=s<i?o?t[o-1].nextSibling:t[s-o]:l;for(;o<s;)n.insertBefore(t[o++],d)}else if(s===o)for(;a<r;)(!c||!c.has(e[a]))&&e[a].remove(),a++;else if(e[a]===t[s-1]&&t[o]===e[r-1]){const d=e[--r].nextSibling;n.insertBefore(t[o++],e[a++].nextSibling),n.insertBefore(t[--s],d),e[r]=t[s]}else{if(!c){c=new Map;let u=o;for(;u<s;)c.set(t[u],u++)}const d=c.get(e[a]);if(d!=null)if(o<d&&d<s){let u=a,h=1,p;for(;++u<r&&u<s&&!((p=c.get(e[u]))==null||p!==d+h);)h++;if(h>d-o){const g=e[a];for(;o<d;)n.insertBefore(t[o++],g)}else n.replaceChild(t[o++],e[a++])}else a++;else e[a++].remove()}}}const Uc="_$DX_DELEGATE";function jh(n,e,t,i={}){let r;return Na(s=>{r=s,e===document?n():y(e,n(),e.firstChild?null:void 0,t)},i.owner),()=>{r(),e.textContent=""}}function Ne(n,e,t,i){let r;const s=()=>{const o=document.createElement("template");return o.innerHTML=n,o.content.firstChild},a=()=>(r||(r=s())).cloneNode(!0);return a.cloneNode=a,a}function _r(n,e=window.document){const t=e[Uc]||(e[Uc]=new Set);for(let i=0,r=n.length;i<r;i++){const s=n[i];t.has(s)||(t.add(s),e.addEventListener(s,nf))}}function Jr(n,e,t){t==null?n.removeAttribute(e):n.setAttribute(e,t)}function Zh(n,e,t,i){i==null?n.removeAttributeNS(e,t):n.setAttributeNS(e,t,i)}function Kh(n,e,t){t?n.setAttribute(e,""):n.removeAttribute(e)}function sn(n,e){e==null?n.removeAttribute("class"):n.className=e}function Jh(n,e,t,i){if(i)Array.isArray(t)?(n[`$$${e}`]=t[0],n[`$$${e}Data`]=t[1]):n[`$$${e}`]=t;else if(Array.isArray(t)){const r=t[0];n.addEventListener(e,t[0]=s=>r.call(n,t[1],s))}else n.addEventListener(e,t,typeof t!="function"&&t)}function fn(n,e,t={}){const i=Object.keys(e||{}),r=Object.keys(t);let s,a;for(s=0,a=r.length;s<a;s++){const o=r[s];!o||o==="undefined"||e[o]||(Fc(n,o,!1),delete t[o])}for(s=0,a=i.length;s<a;s++){const o=i[s],l=!!e[o];!o||o==="undefined"||t[o]===l||!l||(Fc(n,o,!0),t[o]=l)}return t}function Qh(n,e,t){if(!e)return t?Jr(n,"style"):e;const i=n.style;if(typeof e=="string")return i.cssText=e;typeof t=="string"&&(i.cssText=t=void 0),t||(t={}),e||(e={});let r,s;for(s in t)e[s]==null&&i.removeProperty(s),delete t[s];for(s in e)r=e[s],r!==t[s]&&(i.setProperty(s,r),t[s]=r);return t}function Ya(n,e,t){t!=null?n.style.setProperty(e,t):n.style.removeProperty(e)}function Mu(n,e={},t,i){const r={};return i||qe(()=>r.children=Os(n,e.children,r.children)),qe(()=>typeof e.ref=="function"&&Fs(e.ref,n)),qe(()=>ef(n,e,t,!0,r,!0)),r}function Fs(n,e,t){return ri(()=>n(e,t))}function y(n,e,t,i){if(t!==void 0&&!i&&(i=[]),typeof e!="function")return Os(n,e,i,t);qe(r=>Os(n,e(),r,t),i)}function ef(n,e,t,i,r={},s=!1){e||(e={});for(const a in r)if(!(a in e)){if(a==="children")continue;r[a]=Oc(n,a,null,r[a],t,s,e)}for(const a in e){if(a==="children")continue;const o=e[a];r[a]=Oc(n,a,o,r[a],t,s,e)}}function tf(n){return n.toLowerCase().replace(/-([a-z])/g,(e,t)=>t.toUpperCase())}function Fc(n,e,t){const i=e.trim().split(/\s+/);for(let r=0,s=i.length;r<s;r++)n.classList.toggle(i[r],t)}function Oc(n,e,t,i,r,s,a){let o,l,c,d,u;if(e==="style")return Qh(n,t,i);if(e==="classList")return fn(n,t,i);if(t===i)return i;if(e==="ref")s||t(n);else if(e.slice(0,3)==="on:"){const h=e.slice(3);i&&n.removeEventListener(h,i,typeof i!="function"&&i),t&&n.addEventListener(h,t,typeof t!="function"&&t)}else if(e.slice(0,10)==="oncapture:"){const h=e.slice(10);i&&n.removeEventListener(h,i,!0),t&&n.addEventListener(h,t,!0)}else if(e.slice(0,2)==="on"){const h=e.slice(2).toLowerCase(),p=Wh.has(h);if(!p&&i){const g=Array.isArray(i)?i[0]:i;n.removeEventListener(h,g)}(p||t)&&(Jh(n,h,t,p),p&&_r([h]))}else if(e.slice(0,5)==="attr:")Jr(n,e.slice(5),t);else if(e.slice(0,5)==="bool:")Kh(n,e.slice(5),t);else if((u=e.slice(0,5)==="prop:")||(c=zh.has(e))||!r&&((d=Vh(e,n.tagName))||(l=Bh.has(e)))||(o=n.nodeName.includes("-")||"is"in a))u&&(e=e.slice(5),l=!0),e==="class"||e==="className"?sn(n,t):o&&!l&&!c?n[tf(e)]=t:(e==="value"||e==="defaultValue")&&(n.nodeName==="INPUT"||n.nodeName==="TEXTAREA")?n[d||e]=t??"":n[d||e]=t;else{const h=r&&e.indexOf(":")>-1&&qh[e.split(":")[0]];h?Zh(n,h,e,t):Jr(n,Hh[e]||e,t)}return t}function nf(n){let e=n.target;const t=`$$${n.type}`,i=n.target,r=n.currentTarget,s=l=>Object.defineProperty(n,"target",{configurable:!0,value:l}),a=()=>{const l=e[t];if(l&&!e.disabled){const c=e[`${t}Data`];if(c!==void 0?l.call(e,c,n):l.call(e,n),n.cancelBubble)return}return e.host&&typeof e.host!="string"&&!e.host._$host&&e.contains(n.target)&&s(e.host),!0},o=()=>{for(;a()&&(e=e._$host||e.parentNode||e.host););};Object.defineProperty(n,"currentTarget",{configurable:!0,get(){return e||document}});try{if(n.composedPath){const l=n.composedPath();s(l[0]);for(let c=0;c<l.length-2&&(e=l[c],!!a());c++){if(e._$host){e=e._$host,o();break}if(e.parentNode===r)break}}else o();s(i)}finally{n=e=null}}function Os(n,e,t,i,r){for(;typeof t=="function";)t=t();if(e===t)return t;const s=typeof e,a=i!==void 0;if(n=a&&t[0]&&t[0].parentNode||n,s==="string"||s==="number"){if(s==="number"&&(e=e.toString(),e===t))return t;if(a){let o=t[0];o&&o.nodeType===3?o.data!==e&&(o.data=e):o=document.createTextNode(e),t=Mr(n,t,i,o)}else t!==""&&typeof t=="string"?t=n.firstChild.data=e:t=n.textContent=e}else if(e==null||s==="boolean")t=Mr(n,t,i);else{if(s==="function")return qe(()=>{let o=e();for(;typeof o=="function";)o=o();t=Os(n,o,t,i)}),()=>t;if(Array.isArray(e)){const o=[],l=t&&Array.isArray(t);if(cl(o,e,t,r))return qe(()=>t=Os(n,o,t,i,!0)),()=>t;if(o.length===0){if(t=Mr(n,t,i),a)return t}else l?t.length===0?$c(n,o,i):Yh(n,t,o):(t&&Mr(n),$c(n,o));t=o}else if(e.nodeType){if(Array.isArray(t)){if(a)return t=Mr(n,t,i,e);Mr(n,t,null,e)}else t==null||t===""||!n.firstChild?n.appendChild(e):n.replaceChild(e,n.firstChild);t=e}}return t}function cl(n,e,t,i){let r=!1;for(let s=0,a=e.length;s<a;s++){let o=e[s],l=t&&t[n.length],c;if(!(o==null||o===!0||o===!1))if((c=typeof o)=="object"&&o.nodeType)n.push(o);else if(Array.isArray(o))r=cl(n,o,l)||r;else if(c==="function")if(i){for(;typeof o=="function";)o=o();r=cl(n,Array.isArray(o)?o:[o],Array.isArray(l)?l:[l])||r}else n.push(o),r=!0;else{const d=String(o);l&&l.nodeType===3&&l.data===d?n.push(l):n.push(document.createTextNode(d))}}return r}function $c(n,e,t=null){for(let i=0,r=e.length;i<r;i++)n.insertBefore(e[i],t)}function Mr(n,e,t,i){if(t===void 0)return n.textContent="";const r=i||document.createTextNode("");if(e.length){let s=!1;for(let a=e.length-1;a>=0;a--){const o=e[a];if(r!==o){const l=o.parentNode===n;!s&&!a?l?n.replaceChild(r,o):n.insertBefore(r,t):l&&o.remove()}else s=!0}}else n.insertBefore(r,t);return[r]}const rf="http://www.w3.org/2000/svg";function sf(n,e=!1,t=void 0){return e?document.createElementNS(rf,n):document.createElement(n,{is:t})}function af(n,e){const t=Qe(n);return Qe(()=>{const i=t();switch(typeof i){case"function":return ri(()=>i(e));case"string":const r=Xh.has(i),s=sf(i,r,ri(()=>e.is));return Mu(s,e,r),s}})}function of(n){const[,e]=vu(n,["component"]);return af(()=>n.component,e)}/**
* @license lucide-solid v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var lf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},yr=lf,cf=Ne("<svg>"),df=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),uf=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim(),hf=n=>{const[e,t]=vu(n,["color","size","strokeWidth","children","class","name","iconNode","absoluteStrokeWidth"]);return(()=>{var i=cf();return Mu(i,gt(yr,{get width(){return e.size??yr.width},get height(){return e.size??yr.height},get stroke(){return e.color??yr.stroke},get"stroke-width"(){return Vn(()=>!!e.absoluteStrokeWidth)()?Number(e.strokeWidth??yr["stroke-width"])*24/Number(e.size):Number(e.strokeWidth??yr["stroke-width"])},get class(){return uf("lucide","lucide-icon",e.name!=null?`lucide-${df(e?.name)}`:void 0,e.class!=null?e.class:"")}},t),!0,!0),y(i,N(an,{get each(){return e.iconNode},children:([r,s])=>N(of,gt({component:r},s))})),i})()},vt=hf,ff=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],pf=n=>N(vt,gt(n,{name:"Activity",iconNode:ff})),fc=pf,mf=[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]],gf=n=>N(vt,gt(n,{name:"ArrowUpDown",iconNode:mf})),kc=gf,xf=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],_f=n=>N(vt,gt(n,{name:"Box",iconNode:xf})),vf=_f,bf=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Mf=n=>N(vt,gt(n,{name:"Check",iconNode:bf})),yf=Mf,Sf=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Ef=n=>N(vt,gt(n,{name:"ChevronDown",iconNode:Sf})),Tf=Ef,wf=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Af=n=>N(vt,gt(n,{name:"ChevronRight",iconNode:wf})),Cf=Af,Rf=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Pf=n=>N(vt,gt(n,{name:"CircleCheck",iconNode:Rf})),$s=Pf,If=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Lf=n=>N(vt,gt(n,{name:"CircleX",iconNode:If})),Ts=Lf,Df=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Nf=n=>N(vt,gt(n,{name:"Clock",iconNode:Df})),Uf=Nf,Ff=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],Of=n=>N(vt,gt(n,{name:"CodeXml",iconNode:Ff})),$f=Of,kf=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Bf=n=>N(vt,gt(n,{name:"Copy",iconNode:kf})),zf=Bf,Hf=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],Gf=n=>N(vt,gt(n,{name:"Cpu",iconNode:Hf})),pc=Gf,Vf=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],Wf=n=>N(vt,gt(n,{name:"Crosshair",iconNode:Vf})),Xf=Wf,qf=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],Yf=n=>N(vt,gt(n,{name:"Download",iconNode:qf})),jf=Yf,Zf=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Kf=n=>N(vt,gt(n,{name:"ExternalLink",iconNode:Zf})),Jf=Kf,Qf=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],ep=n=>N(vt,gt(n,{name:"Eye",iconNode:Qf})),tp=ep,np=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],ip=n=>N(vt,gt(n,{name:"FileCode2",iconNode:np})),rp=ip,sp=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],ap=n=>N(vt,gt(n,{name:"Flame",iconNode:sp})),op=ap,lp=[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]],cp=n=>N(vt,gt(n,{name:"GitBranch",iconNode:lp})),dp=cp,up=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],hp=n=>N(vt,gt(n,{name:"Layers",iconNode:up})),yu=hp,fp=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],pp=n=>N(vt,gt(n,{name:"LockOpen",iconNode:fp})),Bc=pp,mp=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],gp=n=>N(vt,gt(n,{name:"Lock",iconNode:mp})),ms=gp,xp=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],_p=n=>N(vt,gt(n,{name:"Play",iconNode:xp})),Su=_p,vp=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],bp=n=>N(vt,gt(n,{name:"RefreshCw",iconNode:vp})),mc=bp,Mp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],yp=n=>N(vt,gt(n,{name:"RotateCcw",iconNode:Mp})),Eu=yp,Sp=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"7g6ntu"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"ijws7r"}],["path",{d:"M7 21h10",key:"1b0cd5"}],["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",key:"3gwbw2"}]],Ep=n=>N(vt,gt(n,{name:"Scale",iconNode:Sp})),Tp=Ep,wp=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Ap=n=>N(vt,gt(n,{name:"ShieldAlert",iconNode:wp})),Tu=Ap,Cp=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Rp=n=>N(vt,gt(n,{name:"ShieldCheck",iconNode:Cp})),ws=Rp,Pp=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],Ip=n=>N(vt,gt(n,{name:"SlidersVertical",iconNode:Pp})),Lp=Ip,Dp=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Np=n=>N(vt,gt(n,{name:"Sparkles",iconNode:Dp})),zc=Np,Up=[["path",{d:"M16 3h5v5",key:"1806ms"}],["path",{d:"M8 3H3v5",key:"15dfkv"}],["path",{d:"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3",key:"1qrqzj"}],["path",{d:"m15 9 6-6",key:"ko1vev"}]],Fp=n=>N(vt,gt(n,{name:"Split",iconNode:Up})),Op=Fp,$p=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],kp=n=>N(vt,gt(n,{name:"Terminal",iconNode:$p})),Bp=kp,zp=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Hp=n=>N(vt,gt(n,{name:"Trash2",iconNode:zp})),Gp=Hp,Vp=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]],Wp=n=>N(vt,gt(n,{name:"TrendingUp",iconNode:Vp})),Xp=Wp,qp=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Yp=n=>N(vt,gt(n,{name:"TriangleAlert",iconNode:qp})),sr=Yp,jp=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],Zp=n=>N(vt,gt(n,{name:"Undo2",iconNode:jp})),Kp=Zp,Jp=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]],Qp=n=>N(vt,gt(n,{name:"Upload",iconNode:Jp})),em=Qp,tm=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],nm=n=>N(vt,gt(n,{name:"WifiOff",iconNode:tm})),Hc=nm,im=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],rm=n=>N(vt,gt(n,{name:"Wifi",iconNode:im})),Gc=rm,sm=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],am=n=>N(vt,gt(n,{name:"Wrench",iconNode:sm})),wu=am,om=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],lm=n=>N(vt,gt(n,{name:"Zap",iconNode:om})),Au=lm;const ur={minMm:[3.175,3.175,3.175],aboutMaxMm:[609.6,304.8,101.6],submitErrorMaxMm:[609.6,355.6,101.6],heavyShippingThresholdLb:150,heavyShippingFeeUsd:500,partMarkingUsdPerUnit:2},ar=[{id:"em-3xd-1_32",series:"3xD",fractional:'1/32"',diameterIn:.0313,reachIn:.093,diameterMm:.79,reachMm:2.36,flutes:3,cycleMultiplier:1},{id:"em-3xd-1_16",series:"3xD",fractional:'1/16"',diameterIn:.0625,reachIn:.187,diameterMm:1.59,reachMm:4.75,flutes:3,cycleMultiplier:1},{id:"em-3xd-5_64",series:"3xD",fractional:'5/64"',diameterIn:.0781,reachIn:.25,diameterMm:1.98,reachMm:6.35,flutes:3,cycleMultiplier:1},{id:"em-3xd-3_32",series:"3xD",fractional:'3/32"',diameterIn:.0938,reachIn:.344,diameterMm:2.38,reachMm:8.74,flutes:3,cycleMultiplier:1},{id:"em-3xd-1_8",series:"3xD",fractional:'1/8"',diameterIn:.125,reachIn:.5,diameterMm:3.18,reachMm:12.7,flutes:3,cycleMultiplier:1},{id:"em-3xd-3_16",series:"3xD",fractional:'3/16"',diameterIn:.1875,reachIn:.625,diameterMm:4.76,reachMm:15.88,flutes:3,cycleMultiplier:1},{id:"em-3xd-1_4",series:"3xD",fractional:'1/4"',diameterIn:.25,reachIn:.75,diameterMm:6.35,reachMm:19.05,flutes:3,cycleMultiplier:1},{id:"em-3xd-3_8",series:"3xD",fractional:'3/8"',diameterIn:.375,reachIn:.875,diameterMm:9.53,reachMm:22.23,flutes:3,cycleMultiplier:1},{id:"em-3xd-1_2",series:"3xD",fractional:'1/2"',diameterIn:.5,reachIn:1.25,diameterMm:12.7,reachMm:31.75,flutes:3,cycleMultiplier:1}],or=[{id:"em-5xd-1_32",series:"5xD",fractional:'1/32"',diameterIn:.031,reachIn:.156,diameterMm:.79,reachMm:3.96,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-1_16",series:"5xD",fractional:'1/16"',diameterIn:.063,reachIn:.312,diameterMm:1.6,reachMm:7.92,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-5_64",series:"5xD",fractional:'5/64"',diameterIn:.078,reachIn:.406,diameterMm:1.98,reachMm:10.31,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-3_32",series:"5xD",fractional:'3/32"',diameterIn:.094,reachIn:.5,diameterMm:2.39,reachMm:12.7,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-1_8",series:"5xD",fractional:'1/8"',diameterIn:.125,reachIn:.75,diameterMm:3.18,reachMm:19.05,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-3_16",series:"5xD",fractional:'3/16"',diameterIn:.188,reachIn:1,diameterMm:4.78,reachMm:25.4,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-1_4",series:"5xD",fractional:'1/4"',diameterIn:.25,reachIn:1.375,diameterMm:6.35,reachMm:34.93,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-3_8",series:"5xD",fractional:'3/8"',diameterIn:.375,reachIn:2.125,diameterMm:9.53,reachMm:53.98,flutes:3,cycleMultiplier:1.45},{id:"em-5xd-1_2",series:"5xD",fractional:'1/2"',diameterIn:.5,reachIn:2.75,diameterMm:12.7,reachMm:69.85,flutes:3,cycleMultiplier:1.45}],pi=[{id:"em-8xd-1_32",series:"8xD",fractional:'1/32"',diameterIn:.031,reachIn:.25,diameterMm:.79,reachMm:6.35,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-1_16",series:"8xD",fractional:'1/16"',diameterIn:.063,reachIn:.5,diameterMm:1.6,reachMm:12.7,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-5_64",series:"8xD",fractional:'5/64"',diameterIn:.078,reachIn:.625,diameterMm:1.98,reachMm:15.88,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-3_32",series:"8xD",fractional:'3/32"',diameterIn:.094,reachIn:.75,diameterMm:2.39,reachMm:19.05,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-1_8",series:"8xD",fractional:'1/8"',diameterIn:.125,reachIn:1,diameterMm:3.18,reachMm:25.4,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-3_16",series:"8xD",fractional:'3/16"',diameterIn:.188,reachIn:1.5,diameterMm:4.78,reachMm:38.1,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-1_4",series:"8xD",fractional:'1/4"',diameterIn:.25,reachIn:2.125,diameterMm:6.35,reachMm:53.98,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-3_8",series:"8xD",fractional:'3/8"',diameterIn:.375,reachIn:3.125,diameterMm:9.53,reachMm:79.38,flutes:3,cycleMultiplier:2.15},{id:"em-8xd-1_2",series:"8xD",fractional:'1/2"',diameterIn:.5,reachIn:4.25,diameterMm:12.7,reachMm:107.95,flutes:3,cycleMultiplier:2.15}],Ua=[...ar,...or,...pi],Sr={minDiameterMm:.5,maxDiameterMm:10,maxDepthRatio:8},Ss={minDiameterIn:.0585,maxDiameterIn:.5,stepIn:5e-4,maxDiameterMm:12.7},ja=[{size:"M1.6",label:"M1.6 x 0.35mm",nominalMm:1.6,pitchMm:.35,tapDrillMm:1.25,maxDepthMm:4.8},{size:"M2",label:"M2 x 0.4mm",nominalMm:2,pitchMm:.4,tapDrillMm:1.6,maxDepthMm:6},{size:"M3",label:"M3 x 0.5mm",nominalMm:3,pitchMm:.5,tapDrillMm:2.5,maxDepthMm:9},{size:"M4",label:"M4 x 0.7mm",nominalMm:4,pitchMm:.7,tapDrillMm:3.3,maxDepthMm:12},{size:"M5",label:"M5 x 0.8mm",nominalMm:5,pitchMm:.8,tapDrillMm:4.2,maxDepthMm:15},{size:"M6",label:"M6 x 1.0mm",nominalMm:6,pitchMm:1,tapDrillMm:5,maxDepthMm:18},{size:"M8",label:"M8 x 1.25mm",nominalMm:8,pitchMm:1.25,tapDrillMm:6.8,maxDepthMm:24},{size:"M10",label:"M10 x 1.5mm",nominalMm:10,pitchMm:1.5,tapDrillMm:8.5,maxDepthMm:30},{size:"M12",label:"M12 x 1.75mm",nominalMm:12,pitchMm:1.75,tapDrillMm:10.25,maxDepthMm:36}],dl=[{id:"alum6061",label:"6061 Aluminum",shortLabel:"6061 Alum",category:"aluminum",trueDensityGPerMm3:.0027,forgeLiveDensityGPerMm3:.0027,sfm:900,machinabilityFactor:1},{id:"alum7075",label:"7075 Aluminum",shortLabel:"7075 Alum",category:"aluminum",trueDensityGPerMm3:.00281,forgeLiveDensityGPerMm3:.00281,sfm:800,machinabilityFactor:.92},{id:"alummic6",label:"MIC-6 Aluminum",shortLabel:"MIC-6 Alum",category:"aluminum",trueDensityGPerMm3:.0027,forgeLiveDensityGPerMm3:.0027,sfm:850,machinabilityFactor:.95},{id:"ssteel303",label:"303 SUS",shortLabel:"303 SUS",category:"stainless",trueDensityGPerMm3:.008,forgeLiveDensityGPerMm3:.008,sfm:320,machinabilityFactor:.48},{id:"ssteel304",label:"304 SUS",shortLabel:"304 SUS",category:"stainless",trueDensityGPerMm3:.00793,forgeLiveDensityGPerMm3:.00793,sfm:240,machinabilityFactor:.36},{id:"ssteel316",label:"316 SUS",shortLabel:"316 SUS",category:"stainless",trueDensityGPerMm3:.008,forgeLiveDensityGPerMm3:.008,sfm:220,machinabilityFactor:.34},{id:"ssteel174h900",label:"17-4 Stainless, H900",shortLabel:"17-4 H900",category:"stainless",trueDensityGPerMm3:.00781,forgeLiveDensityGPerMm3:.00781,sfm:180,machinabilityFactor:.28},{id:"steel4140ph",label:"4140 Steel, Prehard",shortLabel:"4140 PH",category:"steel",trueDensityGPerMm3:.00785,forgeLiveDensityGPerMm3:.00785,sfm:280,machinabilityFactor:.42},{id:"brass360",label:"360 Brass",shortLabel:"360 Brass",category:"copper_brass",trueDensityGPerMm3:.0085,forgeLiveDensityGPerMm3:.0085,sfm:750,machinabilityFactor:1.15},{id:"abs",label:"ABS",shortLabel:"ABS",category:"plastic",trueDensityGPerMm3:.0011,forgeLiveDensityGPerMm3:.0011,sfm:1e3,machinabilityFactor:1.2},{id:"acetal",label:"Acetal (Delrin / POM)",shortLabel:"Acetal",category:"plastic",trueDensityGPerMm3:.00141,forgeLiveDensityGPerMm3:83e-5,sfm:1e3,machinabilityFactor:1.25},{id:"peek",label:"PEEK",shortLabel:"PEEK",category:"plastic",trueDensityGPerMm3:.00126,forgeLiveDensityGPerMm3:.00126,sfm:650,machinabilityFactor:.85}],cm=[{id:"iso",name:"ISO Anodizing",processes:["Black Ano II","Clear Ano II","Black Ano III","Red Ano II"],cutoffHourLocal:15},{id:"west_tech",name:"West Tech",processes:["Chem Film - Clear","Chem Film - Yellow","Passivated"],cutoffHourLocal:14},{id:"ampere",name:"Ampere Finishing",processes:["Electroless Nickel","Black Oxide"],cutoffHourLocal:15},{id:"en_tech",name:"EN Technologies",processes:["Electroless Nickel","Black Ano III + PTFE"],cutoffHourLocal:16}];function fr(n){return dl.find(e=>e.id===n)??dl[0]}function Cu(n){const e={id:"deep_pocket_dfm_test",name:n?"Deep Pocket DFM Test (Auto-Fixed)":"Deep Pocket DFM Test",fileName:n?"deep_pocket_dfm_test_fixed.step":"deep_pocket_dfm_test.step",sourceNote:n?'Auto-fixed geometry: added R2.5mm pocket corner fillets (3/16" 8xD reachable), widened slot to 3.2×12×12mm (1/8" 3xD), and capped M3 blind hole depth to 8.5mm (<= 9.0mm 3xD limit).':"Live-tested on forgejobshop.com — Auto-quoted $208.15 (PASS) with zero warnings, cheaper than motor_mount_bracket ($214.18) despite 3 physically unmachinable DFM violations.",materialId:"alum6061",finishId:"As Machined",bboxMm:[80,50,35],volumeMm3:n?109412.4:108977.83,observedForgeQuoteUsd:208.15,observedForgeStatus:"PASS",features:[{id:"dp-body",faceId:"FACE_DP_BODY",name:"Outer Billet Block (80×50×35)",kind:"flange",surfaceType:"SurfaceType.PLANE",lengthMm:80,widthMm:50,depthMm:35,setup:"OP1_Z_PLUS",centerMm:[0,0,17.5],sizeMm:[80,50,35]},{id:"dp-deep-pocket",faceId:"FACE_DEEP_POCKET",name:n?"Deep Pocket (34×30×30, R2.5 Fillet)":"Deep Pocket (34×30×30, R0.0 Sharp Corners)",kind:"pocket",surfaceType:"SurfaceType.PLANE",lengthMm:34,widthMm:30,depthMm:30,cornerRadiusMm:n?2.5:0,setup:"OP1_Z_PLUS",centerMm:[-14,0,20],sizeMm:[34,30,30]},{id:"dp-narrow-slot",faceId:"FACE_NARROW_SLOT",name:n?'Relief Slot (3.2×12×12, 1/8" 3xD)':"Deep Narrow Slot (1.5×12×18)",kind:"slot",surfaceType:"SurfaceType.PLANE",widthMm:n?3.2:1.5,lengthMm:12,depthMm:n?12:18,cornerRadiusMm:n?1.6:.75,setup:"OP1_Z_PLUS",centerMm:[19,8,n?29:26],sizeMm:[12,n?3.2:1.5,n?12:18]},{id:"dp-m3-blind",faceId:"FACE_M3_BLIND_HOLE",name:n?"Blind M3 Tap Hole (Ø2.5 × 8.5)":"Blind M3 Tap Hole (Ø2.5 × 20.0)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:2.5,depthMm:n?8.5:20,throughHole:!1,setup:"OP1_Z_PLUS",centerMm:[22,-12,n?30.75:25]}]};return n||(e.autoFixDescription='Add R2.5mm internal fillets to the 30mm deep pocket (machinable with Forge 3/16" 8xD endmill), widen narrow slot to 3.2×12×12mm (1/8" 3xD), and reduce blind M3 tap-drill depth to 8.5mm (<= 9.0mm 3xD limit).',e.applyAutoFix=()=>Cu(!0)),e}const er=[{id:"motor_mount_bracket",name:"Motor Mount Bracket",fileName:"motor_mount_bracket.step",sourceNote:"Live-tested STEP on forgejobshop.com — Standard Qty 1 quoted $214.18 (PASS). All pockets, bores, and tap-drill holes clear Forge 3xD standard tooling.",materialId:"alum6061",finishId:"As Machined",bboxMm:[100,60,22],volumeMm3:80187.54,observedForgeQuoteUsd:214.18,observedForgeStatus:"PASS",features:[{id:"mmb-flange",faceId:"FACE_FLANGE",name:"Base Mounting Flange (100×60×12)",kind:"flange",surfaceType:"SurfaceType.PLANE",lengthMm:100,widthMm:60,depthMm:12,setup:"OP1_Z_PLUS",centerMm:[0,0,6],sizeMm:[100,60,12]},{id:"mmb-boss",faceId:"FACE_CENTRAL_BOSS",name:"Central Raised Boss (48×42×22)",kind:"boss",surfaceType:"SurfaceType.PLANE",lengthMm:48,widthMm:42,depthMm:10,setup:"OP1_Z_PLUS",centerMm:[0,0,17],sizeMm:[48,42,10]},{id:"mmb-central-bore",faceId:"FACE_CENTRAL_BORE",name:"Central Motor Pilot Bore (Ø22.0 Thru)",kind:"bore",surfaceType:"SurfaceType.CYLINDER",diameterMm:22,depthMm:22,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[0,0,11]},{id:"mmb-m6-1",faceId:"FACE_HOLE_M6_FL",name:"Flange Hole FL (Ø5.0 Thru / M6 Tap)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:5,depthMm:12,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[-38,-20,6]},{id:"mmb-m6-2",faceId:"FACE_HOLE_M6_FR",name:"Flange Hole FR (Ø5.0 Thru / M6 Tap)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:5,depthMm:12,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[38,-20,6]},{id:"mmb-m6-3",faceId:"FACE_HOLE_M6_RL",name:"Flange Hole RL (Ø5.0 Thru / M6 Tap)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:5,depthMm:12,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[-38,20,6]},{id:"mmb-m6-4",faceId:"FACE_HOLE_M6_RR",name:"Flange Hole RR (Ø5.0 Thru / M6 Tap)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:5,depthMm:12,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[38,20,6]},{id:"mmb-m4-1",faceId:"FACE_HOLE_M4_L",name:"Boss Blind Hole L (Ø3.3 × 10 / M4 Tap)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:3.3,depthMm:10,throughHole:!1,setup:"OP1_Z_PLUS",centerMm:[-16,0,17]},{id:"mmb-m4-2",faceId:"FACE_HOLE_M4_R",name:"Boss Blind Hole R (Ø3.3 × 10 / M4 Tap)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:3.3,depthMm:10,throughHole:!1,setup:"OP1_Z_PLUS",centerMm:[16,0,17]},{id:"mmb-side-pocket",faceId:"FACE_SIDE_POCKET",name:"Side Relief Pocket (16×26×6, R2.0)",kind:"pocket",surfaceType:"SurfaceType.PLANE",widthMm:16,lengthMm:26,depthMm:6,cornerRadiusMm:2,setup:"OP1_Z_PLUS",centerMm:[36,0,9],sizeMm:[16,26,6]}]},Cu(!1),{id:"robotics_joint_4axis",name:"Robotics Joint (4-Axis)",fileName:"robotics_joint_4axis.step",sourceNote:'7075-T6 Black Ano II multi-axis actuator housing: exercises 5xD & 8xD reach cycle-time penalties, ±0.0005" reamer bearing bore, and OP3 4th-axis indexed M8 holes.',materialId:"alum7075",finishId:"Black Ano II",bboxMm:[120,74,48],volumeMm3:162400,observedForgeStatus:"N/A",features:[{id:"rj-body",faceId:"FACE_RJ_BODY",name:"Joint Housing Block (120×74×48)",kind:"flange",surfaceType:"SurfaceType.PLANE",lengthMm:120,widthMm:74,depthMm:48,setup:"OP1_Z_PLUS",centerMm:[0,0,24],sizeMm:[120,74,48]},{id:"rj-top-pocket",faceId:"FACE_RJ_TOP_POCKET",name:"3-Axis Top Pocket (36×44×22, R2.0)",kind:"pocket",surfaceType:"SurfaceType.PLANE",lengthMm:36,widthMm:44,depthMm:22,cornerRadiusMm:2,setup:"OP1_Z_PLUS",centerMm:[-32,0,37],sizeMm:[36,44,22]},{id:"rj-clevis-pocket",faceId:"FACE_RJ_CLEVIS_POCKET",name:"Deep Clevis Pocket (42×44×40, R3.2)",kind:"pocket",surfaceType:"SurfaceType.PLANE",lengthMm:42,widthMm:44,depthMm:40,cornerRadiusMm:3.2,setup:"OP1_Z_PLUS",centerMm:[30,0,28],sizeMm:[42,44,40]},{id:"rj-bearing-bore",faceId:"FACE_RJ_BEARING_BORE",name:'Precision Bearing Bore (Ø12.0 ±0.0005")',kind:"bore",surfaceType:"SurfaceType.CYLINDER",diameterMm:12,depthMm:26,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[0,0,35]},{id:"rj-m5-1",faceId:"FACE_RJ_M5_1",name:"Top Flange Hole 1 (Ø4.2 Thru / M5)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:4.2,depthMm:14,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[-53,-29,41]},{id:"rj-m5-2",faceId:"FACE_RJ_M5_2",name:"Top Flange Hole 2 (Ø4.2 Thru / M5)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:4.2,depthMm:14,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[-53,29,41]},{id:"rj-m5-3",faceId:"FACE_RJ_M5_3",name:"Top Flange Hole 3 (Ø4.2 Thru / M5)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:4.2,depthMm:14,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[53,-29,41]},{id:"rj-m5-4",faceId:"FACE_RJ_M5_4",name:"Top Flange Hole 4 (Ø4.2 Thru / M5)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:4.2,depthMm:14,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[53,29,41]},{id:"rj-m8-4axis-1",faceId:"FACE_RJ_M8_CROSS_A",name:"OP3 4th-Axis Clevis Hole A (Ø6.8 / M8)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:6.8,depthMm:18,throughHole:!0,setup:"OP3_4TH_AXIS",centerMm:[30,-29,24]},{id:"rj-m8-4axis-2",faceId:"FACE_RJ_M8_CROSS_B",name:"OP3 4th-Axis Clevis Hole B (Ø6.8 / M8)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:6.8,depthMm:18,throughHole:!0,setup:"OP3_4TH_AXIS",centerMm:[30,29,24]}]},{id:"oversized_rail",name:"Oversized Linear Rail",fileName:"oversized_rail.step",sourceNote:'Live-tested on forgejobshop.com — Rejected TOO_BIG (700mm = 27.56" > 24.00" max X). Also highlights Forge envelope contradiction: /about lists 24"×12"×4" while /submit rejection lists 24"×14"×4".',materialId:"alum6061",finishId:"As Machined",bboxMm:[700,80,20],volumeMm3:112e4,observedForgeStatus:"TOO_BIG",features:[{id:"or-envelope",faceId:"FACE_RAIL_ENVELOPE",name:"Linear Rail Envelope (700×80×20)",kind:"envelope",surfaceType:"SurfaceType.PLANE",lengthMm:700,widthMm:80,depthMm:20,setup:"OP1_Z_PLUS",centerMm:[0,0,10],sizeMm:[700,80,20]},{id:"or-channel",faceId:"FACE_RAIL_CHANNEL",name:"Rail Guide Channel (640×24×6, R4.0)",kind:"pocket",surfaceType:"SurfaceType.PLANE",lengthMm:640,widthMm:24,depthMm:6,cornerRadiusMm:4,setup:"OP1_Z_PLUS",centerMm:[0,0,17],sizeMm:[640,24,6]},{id:"or-m8-1",faceId:"FACE_RAIL_M8_1",name:"Rail Mount Hole 1 (Ø6.8 Thru / M8)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:6.8,depthMm:20,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[-260,0,10]},{id:"or-m8-2",faceId:"FACE_RAIL_M8_2",name:"Rail Mount Hole 2 (Ø6.8 Thru / M8)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:6.8,depthMm:20,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[-90,0,10]},{id:"or-m8-3",faceId:"FACE_RAIL_M8_3",name:"Rail Mount Hole 3 (Ø6.8 Thru / M8)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:6.8,depthMm:20,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[90,0,10]},{id:"or-m8-4",faceId:"FACE_RAIL_M8_4",name:"Rail Mount Hole 4 (Ø6.8 Thru / M8)",kind:"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:6.8,depthMm:20,throughHole:!0,setup:"OP1_Z_PLUS",centerMm:[260,0,10]}]}],hr="[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?",mo=new RegExp(`#(\\d+)\\s*=\\s*CARTESIAN_POINT\\s*\\(\\s*'[^']*'\\s*,\\s*\\(\\s*(${hr})\\s*,\\s*(${hr})\\s*,\\s*(${hr})\\s*\\)\\s*\\)`,"gi"),go=new RegExp(`CARTESIAN_POINT\\s*\\(\\s*'[^']*'\\s*,\\s*\\(\\s*(${hr})\\s*,\\s*(${hr})\\s*,\\s*(${hr})\\s*\\)\\s*\\)`,"gi"),xo=/#(\d+)\s*=\s*AXIS2_PLACEMENT_3D\s*\(\s*'[^']*'\s*,\s*#(\d+)/gi,_o=new RegExp(`CYLINDRICAL_SURFACE\\s*\\(\\s*'[^']*'\\s*,\\s*#(\\d+)\\s*,\\s*(${hr})\\s*\\)`,"gi");function $n(n){return Math.round(n*100)/100}function dm(n){return/CONVERSION_BASED_UNIT\s*\(\s*'INCH'/i.test(n)?{scale:25.4,unitLabel:"in -> mm"}:/SI_UNIT\s*\(\s*\$\s*,\s*\.METRE\.\s*\)/i.test(n)?{scale:1e3,unitLabel:"m -> mm"}:{scale:1,unitLabel:"mm"}}function um(n,e){const t=e.trim();if(!t)throw new Error(`STEP file "${n}" is empty.`);if(!(/ISO-10303-21/i.test(t)||/DATA\s*;/i.test(t)||/CARTESIAN_POINT/i.test(t)))throw new Error(`File "${n}" does not appear to be an ISO-10303-21 ASCII STEP file (missing ISO-10303-21 / DATA / CARTESIAN_POINT entities).`);const{scale:r,unitLabel:s}=dm(t),a=new Map,o=[];mo.lastIndex=0;let l=mo.exec(t);for(;l!==null;){const D=l[1],W=Number.parseFloat(l[2])*r,z=Number.parseFloat(l[3])*r,ne=Number.parseFloat(l[4])*r;if(Number.isFinite(W)&&Number.isFinite(z)&&Number.isFinite(ne)){const xe=[W,z,ne];a.set(D,xe),o.push(xe)}l=mo.exec(t)}if(o.length===0){go.lastIndex=0;let D=go.exec(t);for(;D!==null;){const W=Number.parseFloat(D[1])*r,z=Number.parseFloat(D[2])*r,ne=Number.parseFloat(D[3])*r;Number.isFinite(W)&&Number.isFinite(z)&&Number.isFinite(ne)&&o.push([W,z,ne]),D=go.exec(t)}}if(o.length<2)throw new Error(`STEP file "${n}" contains insufficient CARTESIAN_POINT geometry (${o.length} found).`);let c=1/0,d=-1/0,u=1/0,h=-1/0,p=1/0,g=-1/0;for(const[D,W,z]of o)D<c&&(c=D),D>d&&(d=D),W<u&&(u=W),W>h&&(h=W),z<p&&(p=z),z>g&&(g=z);const x=$n(d-c),m=$n(h-u),f=$n(g-p);if(x<=.01&&m<=.01&&f<=.01)throw new Error(`STEP file "${n}" has a degenerate zero-size bounding box ([${x}, ${m}, ${f}] mm).`);const w=Math.max(x,.5),M=Math.max(m,.5),_=Math.max(f,.5),C=(c+d)/2,R=(u+h)/2,I=new Map;xo.lastIndex=0;let L=xo.exec(t);for(;L!==null;)I.set(L[1],L[2]),L=xo.exec(t);const E=[];_o.lastIndex=0;let v=_o.exec(t);for(;v!==null;){const D=v[1],W=Number.parseFloat(v[2])*r;if(Number.isFinite(W)&&W>.1){const z=I.get(D),ne=z?a.get(z):void 0,xe=ne?[$n(ne[0]-C),$n(ne[1]-R),$n(ne[2]-p)]:null;E.push({axisRefId:D,radiusMm:W,centerMm:xe})}v=_o.exec(t)}const P=(t.match(/ADVANCED_FACE\s*\(/gi)??[]).length,k=(t.match(/PLANE\s*\(/gi)??[]).length,G=Math.min(w,M)*.85,K=[];for(const D of E){const W=$n(D.radiusMm*2);if(W<.5||W>G)continue;const z=D.centerMm?D.centerMm[0]:0,ne=D.centerMm?D.centerMm[1]:0;if(Math.abs(z)>w*.52||Math.abs(ne)>M*.52)continue;const xe=K.find(Y=>Math.abs(Y.diameterMm-W)<=.08&&Math.abs(Y.centerMm[0]-z)<=.75&&Math.abs(Y.centerMm[1]-ne)<=.75);xe?xe.count+=1:K.push({diameterMm:W,centerMm:[$n(z),$n(ne),$n(_/2)],count:1})}const se=K.filter(D=>D.centerMm[0]===0&&D.centerMm[1]===0).length,X=[{id:"step-body",faceId:"FACE_STEP_BODY",name:`Imported Solid Body (${w}×${M}×${_})`,kind:"flange",surfaceType:"SurfaceType.PLANE",lengthMm:w,widthMm:M,depthMm:_,setup:"OP1_Z_PLUS",centerMm:[0,0,$n(_/2)],sizeMm:[w,M,_]}];let ue=0;const J=K.slice(0,24);J.forEach((D,W)=>{const z=D.diameterMm>=12,ne=$n(z?_:Math.min(_,Math.max(6,D.diameterMm*2.4))),xe=ne>=_-.25;let Y=D.centerMm;if(se>1&&Y[0]===0&&Y[1]===0){const me=w*.3,te=J.length>1?-me+2*me*W/(J.length-1):0;Y=[$n(te),0,$n(_-ne/2)]}else Y=[Y[0],Y[1],$n(xe?_/2:_-ne/2)];ue+=Math.PI*(D.diameterMm/2)**2*ne,X.push({id:`step-cyl-${W+1}`,faceId:`FACE_STEP_CYL_${W+1}`,name:`${z?"Parsed Bore":"Parsed Hole"} #${W+1} (Ø${D.diameterMm.toFixed(2)}${xe?" Thru":` × ${ne}`})`,kind:z?"bore":"hole",surfaceType:"SurfaceType.CYLINDER",diameterMm:D.diameterMm,depthMm:ne,throughHole:xe,setup:"OP1_Z_PLUS",centerMm:Y})});const be=w*M*_,we=P>6?Math.max(.55,Math.min(.92,1-(P-6)*.008)):.96,Te=$n(Math.max(be*.2,be*we-ue)),ze=n.replace(/\.(step|stp)$/i,"");return{id:`step_${ze.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"uploaded_step"}_${Date.now().toString(36)}`,name:ze||"Uploaded STEP Part",fileName:n,sourceNote:`Parsed ISO-10303-21 STEP (${s}): ${o.length} CARTESIAN_POINTs, ${P} ADVANCED_FACEs, ${k} PLANEs, ${J.length} unique cylindrical features.`,materialId:"alum6061",finishId:"As Machined",bboxMm:[w,M,_],volumeMm3:Te,observedForgeStatus:"N/A",features:X}}function pn(n){return Math.round(n*100)/100}function gs(n){return`${(n/25.4).toFixed(2)}"`}function vo(n,e){const t={pass:0,warn:1,fail:2};return n?t[e]>t[n]?e:n:e}function zi(n){return`${n.series} ${n.fractional} Flat (Ø${n.diameterMm.toFixed(2)}mm, ${n.reachMm.toFixed(1)}mm reach)`}function Vr(n,e,t){return n.filter(r=>r.diameterMm<=e+.005&&r.reachMm>=t-.01).sort((r,s)=>s.diameterMm-r.diameterMm)[0]??null}function hm(n,e){return n.filter(i=>i.diameterMm<=e+.005).sort((i,r)=>r.diameterMm-i.diameterMm)[0]??null}function fm(n,e,t,i){const r=[...n].sort((g,x)=>x-g),[s,a,o]=r,[l,c,d]=ur.submitErrorMaxMm,[,u]=ur.aboutMaxMm,h=ur.minMm[0],p=[];if(o<h)return p.push({id:`dfm-env-small-${e}`,featureId:e,faceId:t,featureName:i,severity:"fail",code:"ENVELOPE_TOO_SMALL",title:"Part Below Minimum Workholding Envelope",detail:`Minimum dimension ${o.toFixed(2)}mm (${gs(o)}) is below Forge's 0.125" (3.18mm) minimum stock envelope.`,cycleTimeMultiplier:1,recommendation:'Increase minimum stock thickness to >= 3.2mm (0.125") or design carrier tabs.'}),p;if(s>l||a>c||o>d){const g=[];return s>l&&g.push(`X=${s.toFixed(1)}mm (${gs(s)}) > 24.00" (609.6mm)`),a>c&&g.push(`Y=${a.toFixed(1)}mm (${gs(a)}) > 14.00" (355.6mm)`),o>d&&g.push(`Z=${o.toFixed(1)}mm (${gs(o)}) > 4.00" (101.6mm)`),p.push({id:`dfm-env-big-${e}`,featureId:e,faceId:t,featureName:i,severity:"fail",code:"ENVELOPE_TOO_BIG",title:"Exceeds Forge Mill Envelope (TOO_BIG)",detail:`Bounding box exceeds Forge CNC envelope: ${g.join("; ")}. Note: forgejobshop.com/about states 24"×12"×4" while /submit rejection states 24"×14"×4".`,cycleTimeMultiplier:1,recommendation:'Split into bolted sub-assemblies <= 609.6mm (24") or route to large-format bridge mill.'}),p}return a>u&&a<=c&&p.push({id:`dfm-env-y-conflict-${e}`,featureId:e,faceId:t,featureName:i,severity:"warn",code:"ENVELOPE_Y_CONFLICT",title:'Forge Y-Envelope Contradiction (12" vs 14")',detail:`Part Y-span is ${a.toFixed(1)}mm (${gs(a)}), which exceeds the 12.00" (304.8mm) limit published on /about but falls inside the 14.00" (355.6mm) limit shown on /submit TOO_BIG errors.`,cycleTimeMultiplier:1,recommendation:'Confirm Y-travel vise clearance on assigned mill cell or trim Y <= 304.8mm (12.00") to guarantee automated quoting.'}),p}function Wr(n){let e=null,t=1/0;for(const i of ja){const r=Math.abs(i.tapDrillMm-n);r<=.15&&r<t&&(e=i,t=r)}return e}function pm(n,e,t,i,r){const s=Wr(n),a=ja.find(c=>c.size===i);if(!a)return{valid:!1,error:`Thread size "${i}" is not in Forge's Standard Metric Thread Mill library (M1.6–M12).`,suggestedSize:s?.size};const o=Math.abs(n-a.tapDrillMm);if(o>.15){const c=n<a.tapDrillMm?"undersized":"oversized";return{valid:!1,error:`${a.size} requires a Ø${a.tapDrillMm.toFixed(2)} mm tap drill, but the selected hole is Ø${n.toFixed(2)} mm (${c} by ${o.toFixed(2)} mm).${s?` Use ${s.size} (Ø${s.tapDrillMm.toFixed(2)} mm tap drill) instead.`:" Resize hole geometry to match a standard Forge tap drill."}`,suggestedSize:s?.size,maxAllowedDepthMm:a.maxDepthMm}}if(!t&&r>e+.05)return{valid:!1,error:`Thread depth (${r.toFixed(1)} mm) exceeds physical blind hole depth (${e.toFixed(1)} mm).`,suggestedSize:a.size,maxAllowedDepthMm:Math.min(a.maxDepthMm,e)};const l=t?e:r;return l>a.maxDepthMm+.05?t&&l<=a.maxDepthMm*1.8?{valid:!0,warning:`Through-hole depth (${e.toFixed(1)} mm) exceeds single-side 3xD reach (${a.maxDepthMm.toFixed(1)} mm); requires dual-side OP1/OP2 thread milling.`,suggestedSize:a.size,maxAllowedDepthMm:a.maxDepthMm}:{valid:!1,error:`${a.size} thread depth (${l.toFixed(1)} mm) exceeds Forge's 3xD thread-mill limit (${a.maxDepthMm.toFixed(1)} mm max). Reduce depth to <= ${a.maxDepthMm.toFixed(1)} mm.`,suggestedSize:a.size,maxAllowedDepthMm:a.maxDepthMm}:!t&&e-r<a.pitchMm*1.5?{valid:!0,warning:`Only ${(e-r).toFixed(2)} mm clearance at blind hole bottom; allow >= ${(a.pitchMm*1.5).toFixed(1)} mm below thread engagement for chamfer/chips.`,suggestedSize:a.size,maxAllowedDepthMm:a.maxDepthMm}:{valid:!0,suggestedSize:a.size,maxAllowedDepthMm:a.maxDepthMm}}function mm(n,e,t){const i=pn(Math.abs(e)+Math.abs(t)),r=i/25.4,s=n/25.4;if(r>=.008)return{method:"standard_mill",totalBandMm:i,totalBandIn:Number(r.toFixed(4)),note:'Within Forge standard ±0.005" (±0.127 mm) CNC milling tolerance — no secondary reaming or bore-mic inspection required.'};if(s>=Ss.minDiameterIn&&s<=Ss.maxDiameterIn){const o=`${(Math.round(s/Ss.stepIn)*Ss.stepIn).toFixed(4)}"`;return{method:"reamer",matchedReamerIn:o,totalBandMm:i,totalBandIn:Number(r.toFixed(4)),note:`Tight bore Ø${n.toFixed(3)} mm (${s.toFixed(4)}") falls within Forge's chucking reamer range (0.0585"–0.5000" in 0.0005" steps) -> matched ${o} carbide reamer.`}}return{method:"bore_interpolate_mic",totalBandMm:i,totalBandIn:Number(r.toFixed(4)),note:`Tight bore Ø${n.toFixed(3)} mm (${s.toFixed(4)}") exceeds 0.5000" reamer ceiling -> requires helical bore interpolation, spring finish pass, and 3-point bore-mic verification.`}}function gm(n){const e=n.depthMm??0,t=n.widthMm??0,i=n.lengthMm??t,r=n.cornerRadiusMm;if(n.kind==="pocket"&&r!==void 0&&r<=0){const x=ar.find(_=>_.reachMm>=e),m=or.find(_=>_.reachMm>=e),f=pi.find(_=>_.reachMm>=e),w=x??m??f,M=w?pn(w.diameterMm/2+.1):2.5;return{id:`dfm-sharp-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"fail",code:"SHARP_INTERNAL_CORNER",title:"Physically Impossible Sharp 90° Vertical Corner",detail:`Pocket specifies R0.00 mm internal vertical corners at ${e.toFixed(1)} mm depth. Rotating cylindrical CNC endmills cannot cut zero-radius interior corners.`,cycleTimeMultiplier:1,recommendation:w?`Add internal vertical corner fillet >= R${M.toFixed(1)} mm to clear Forge ${w.series} ${w.fractional} endmill (${w.reachMm.toFixed(1)} mm reach), or specify dogbone relief / EDM.`:"Add >= R2.5 mm internal corner fillets or route to sinker/wire EDM."}}const s=r!==void 0&&r>0?r*2:1/0,a=n.kind==="slot"?Math.min(t,s):Math.min(t||1/0,i||1/0,s),o=Vr(ar,a,e);if(o)return{id:`dfm-ok-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"pass",code:"OK_3XD",title:"Standard 3xD Endmill Cleared",detail:`${n.kind==="slot"?"Slot":"Pocket"} (${t}×${i}×${e} mm${r?`, R${r}`:""}) clears Forge standard 3xD tooling at high MRR.`,matchedTool:zi(o),reachRatio:pn(e/o.diameterMm),cycleTimeMultiplier:o.cycleMultiplier};const l=Vr(or,a,e);if(l){const x=ar.find(m=>m.reachMm>=e);return{id:`dfm-5xd-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"warn",code:"REACH_5XD_PENALTY",title:"5xD Extended-Reach Tooling Penalty (+45% Cycle)",detail:`Depth ${e.toFixed(1)} mm with max tool Ø${a.toFixed(2)} mm exceeds 3xD reach and requires a 5xD endmill (${pn(e/l.diameterMm)}xD), reducing stepdown & feed.`,matchedTool:zi(l),reachRatio:pn(e/l.diameterMm),cycleTimeMultiplier:l.cycleMultiplier,recommendation:x?`Open corner radius to >= R${pn(x.diameterMm/2+.1)} mm to step up to 3xD ${x.fractional} (${x.reachMm.toFixed(1)} mm reach) and eliminate the 1.45x cycle penalty.`:`Reduce pocket depth <= ${(l.diameterMm*3).toFixed(1)} mm to return to 3xD rigid tooling.`}}const c=Vr(pi,a,e);if(c){const x=or.find(m=>m.reachMm>=e);return{id:`dfm-8xd-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"warn",code:"REACH_8XD_PENALTY",title:"8xD Long-Reach Tooling Penalty (+115% Cycle)",detail:`Depth ${e.toFixed(1)} mm with max tool Ø${a.toFixed(2)} mm forces an 8xD long-reach 3-flute endmill (${pn(e/c.diameterMm)}xD), carrying chatter risk and a 2.15x cycle-time multiplier.`,matchedTool:zi(c),reachRatio:pn(e/c.diameterMm),cycleTimeMultiplier:c.cycleMultiplier,recommendation:x?`Increase corner radius to >= R${pn(x.diameterMm/2+.1)} mm to step up to 5xD ${x.fractional} (${x.reachMm.toFixed(1)} mm reach), cutting cycle multiplier from 2.15x to 1.45x.`:"Reduce cavity depth or split access from OP2 (Z-) to avoid 8xD deflection."}}const d=hm(pi,a),u=pi.find(x=>x.id==="em-8xd-1_16"),h=d?`Largest fitting tool is ${zi(d)}`:`No Forge endmill fits <= ${a.toFixed(2)} mm`,p=u&&a<u.diameterMm+.2?` (even Forge's 1/16" 8xD endmill maxes out at ${u.reachMm.toFixed(2)} mm reach)`:"",g=ar.find(x=>x.reachMm>=e)??or.find(x=>x.reachMm>=e)??pi.find(x=>x.reachMm>=e);return{id:`dfm-reach-fail-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"fail",code:n.kind==="slot"?"SLOT_REACH_EXCEEDED":"POCKET_REACH_EXCEEDED",title:n.kind==="slot"?"Slot Depth Exceeds Forge 8xD Endmill Reach":"Pocket Depth Exceeds Forge 8xD Endmill Reach",detail:`Required depth ${e.toFixed(1)} mm with max cutter Ø${a.toFixed(2)} mm is unreachable. ${h}${p}.`,matchedTool:d?`Max available: ${zi(d)}`:void 0,reachRatio:d?pn(e/d.diameterMm):void 0,cycleTimeMultiplier:1,recommendation:g?`Widen ${n.kind} to >= ${pn(g.diameterMm+.05)} mm (for ${g.series} ${g.fractional}) or reduce depth to <= ${(d?.reachMm??6.35).toFixed(1)} mm.`:"Widen geometry and reduce depth to fit within Forge 3xD–8xD flat endmill catalog."}}function xm(n){const e=n.diameterMm??0,t=n.depthMm??0,i=!!n.throughHole,r=Wr(e);if(!i&&r&&t>r.maxDepthMm+.05)return{id:`dfm-thread-depth-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"fail",code:"THREAD_DEPTH_EXCEEDED",title:`Blind ${r.size} Hole Exceeds 3xD Thread-Mill Limit`,detail:`Ø${e.toFixed(2)} mm blind hole matches Forge ${r.size} tap drill (Ø${r.tapDrillMm.toFixed(2)} mm), but depth ${t.toFixed(1)} mm exceeds Forge's ${r.maxDepthMm.toFixed(1)} mm (3xD) thread-mill reach limit (${pn(t/r.nominalMm)}xD).`,matchedTool:`${r.size} Thread Mill (max ${r.maxDepthMm.toFixed(1)} mm / 3xD)`,reachRatio:pn(t/r.nominalMm),cycleTimeMultiplier:1,recommendation:`Reduce blind hole depth to <= ${r.maxDepthMm.toFixed(1)} mm (recommended ${(r.maxDepthMm-.5).toFixed(1)} mm) or convert to a through-hole.`};if(e>=Sr.minDiameterMm&&e<=Sr.maxDiameterMm){const c=t/e;return c>Sr.maxDepthRatio+.05?{id:`dfm-drill-fail-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"fail",code:"DRILL_DEPTH_EXCEEDED",title:"Hole Depth Exceeds 8xD Standard Drill Limit",detail:`Ø${e.toFixed(2)} mm hole at ${t.toFixed(1)} mm depth (${pn(c)}xD) exceeds Forge's ${Sr.maxDepthRatio}xD standard carbide drill limit (max ${(e*Sr.maxDepthRatio).toFixed(1)} mm).`,matchedTool:`Ø${e.toFixed(1)}mm Carbide Drill (max ${(e*Sr.maxDepthRatio).toFixed(1)}mm)`,reachRatio:pn(c),cycleTimeMultiplier:1,recommendation:`Reduce depth to <= ${(e*5).toFixed(1)} mm (5xD) or increase hole diameter.`}:c>5?{id:`dfm-drill-warn-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"warn",code:"REACH_5XD_PENALTY",title:"Deep Peck-Drilling Cycle (>5xD)",detail:`Ø${e.toFixed(2)} mm × ${t.toFixed(1)} mm (${pn(c)}xD) requires parabolic deep-peck cycle with chip evacuation retracts.`,matchedTool:`Ø${e.toFixed(1)}mm Parabolic Drill${r?` (${r.size} Tap Drill)`:""}`,reachRatio:pn(c),cycleTimeMultiplier:1.35,recommendation:`Keep blind/through hole depth <= ${(e*5).toFixed(1)} mm where design permits.`}:{id:`dfm-drill-ok-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"pass",code:"OK_3XD",title:r?`Standard Drill Cleared (${r.size} Tap Ready)`:"Standard Drill Cleared",detail:`Ø${e.toFixed(2)} mm × ${t.toFixed(1)} mm (${pn(c)}xD${i?" through":" blind"}) clears Forge 0.5–10.0 mm drill library${r?` and ${r.size} 3xD thread-mill spec`:""}.`,matchedTool:`Ø${e.toFixed(1)}mm Carbide Drill${r?` + ${r.size} Thread Mill`:""}`,reachRatio:pn(c),cycleTimeMultiplier:1}}const s=e*.75,a=Vr(ar,s,t);if(a)return{id:`dfm-bore-ok-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"pass",code:"OK_3XD",title:"Helical Bore Interpolation Cleared (3xD)",detail:`Ø${e.toFixed(2)} mm × ${t.toFixed(1)} mm bore interpolates cleanly with standard 3xD endmill.`,matchedTool:zi(a),reachRatio:pn(t/a.diameterMm),cycleTimeMultiplier:1};const o=Vr(or,s,t);if(o)return{id:`dfm-bore-5xd-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"warn",code:"REACH_5XD_PENALTY",title:"Bore Requires 5xD Extended-Reach Interpolation",detail:`Ø${e.toFixed(2)} mm × ${t.toFixed(1)} mm bore exceeds 3xD reach and requires 5xD helical interpolation (+45% cycle time).`,matchedTool:zi(o),reachRatio:pn(t/o.diameterMm),cycleTimeMultiplier:o.cycleMultiplier,recommendation:e<=Ss.maxDiameterMm?'Follow with Forge chucking reamer for ±0.0005" bearing fit.':"Add spring finish pass and verify with 3-point bore micrometer."};const l=Vr(pi,s,t);return l?{id:`dfm-bore-8xd-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"warn",code:"REACH_8XD_PENALTY",title:"Bore Requires 8xD Long-Reach Interpolation",detail:`Ø${e.toFixed(2)} mm × ${t.toFixed(1)} mm bore requires 8xD endmill (+115% cycle time).`,matchedTool:zi(l),reachRatio:pn(t/l.diameterMm),cycleTimeMultiplier:l.cycleMultiplier,recommendation:"Machine from both OP1 and OP2 or reduce bore depth."}:{id:`dfm-bore-fail-${n.id}`,featureId:n.id,faceId:n.faceId,featureName:n.name,severity:"fail",code:"POCKET_REACH_EXCEEDED",title:"Bore Depth Exceeds Forge Tool Reach",detail:`Ø${e.toFixed(2)} mm × ${t.toFixed(1)} mm bore exceeds maximum 8xD flat endmill reach.`,cycleTimeMultiplier:1,recommendation:"Reduce bore depth or enlarge bore diameter to permit a larger rigid cutter."}}function _m(n){const e=[],t={};for(const C of n.features)t[C.faceId]="pass";const i=n.features.find(C=>C.kind==="envelope")??n.features.find(C=>C.kind==="flange")??n.features[0],r=fm(n.bboxMm,i?.id??"envelope",i?.faceId??"FACE_ENVELOPE",i?.name??n.name);for(const C of r)e.push(C),t[C.faceId]=vo(t[C.faceId],C.severity);for(const C of n.features)if(C.kind==="pocket"||C.kind==="slot"){const R=gm(C);e.push(R),t[C.faceId]=vo(t[C.faceId],R.severity)}else if(C.kind==="hole"||C.kind==="bore"){const R=xm(C);e.push(R),t[C.faceId]=vo(t[C.faceId],R.severity)}const s={fail:0,warn:1,pass:2};e.sort((C,R)=>s[C.severity]-s[R.severity]);let a=0,o=0,l=0;for(const C of e)C.severity==="fail"?l+=1:C.severity==="warn"?o+=1:a+=1;const c=fr(n.materialId),d=n.bboxMm[0]*n.bboxMm[1]*n.bboxMm[2],u=Math.max(4,(d-n.volumeMm3)/1e3),h=new Set(n.features.map(C=>C.setup)).size,p=n.features.filter(C=>C.kind!=="flange"&&C.kind!=="envelope"),g=u/(14*c.machinabilityFactor)*.9,x=h*2.4,m=p.length*(.85/c.machinabilityFactor),f=pn(g+x+m);let w=0;for(const C of e)if(C.cycleTimeMultiplier>1){const R=2.1/c.machinabilityFactor;w+=R*(C.cycleTimeMultiplier-1)}const M=pn(f+w),_=l>0?"fail":o>0?"warn":"pass";return{partId:n.id,partName:n.name,overall:_,passCount:a,warnCount:o,failCount:l,estimatedCycleMinutes:M,baseCycleMinutes:f,findings:e,faceSeverityMap:t}}function Je(n){return Math.round(n*100)/100}function Lt(n){return Math.round(n*1e3)/1e3}function vm(n,e){if(e){const t=e.features.find(i=>i.id===n);if(t)return t}for(const t of er){const i=t.features.find(r=>r.id===n);if(i)return i}}function bo(n,e){const t=s=>s.filter(a=>a.diameterMm<=n+.005&&a.reachMm>=e-.01).sort((a,o)=>o.diameterMm-a.diameterMm)[0],i=t(ar)??t(or)??t(pi);return i||(pi.filter(s=>s.diameterMm<=n+.005).sort((s,a)=>a.diameterMm-s.diameterMm)[0]??pi[0])}function bm(n,e){const t=Math.max(e,.79),i=Math.round(n*304.8/(Math.PI*t));return Math.max(1200,Math.min(15e3,i))}function Mm(n){return n==="8xD"?.52:n==="5xD"?.74:1}function tr(n,e,t,i=!1){const r=fr(e),s=Ua.find(P=>P.id===n.toolId),a=s?s.diameterMm:n.toolDiameterMm,o=s?s.reachMm:n.toolReachMm,l=s?s.series:n.toolClass,c=s?`${s.series} ${s.fractional} Flat (Ø${s.diameterMm}mm)`:n.toolLabel,d=s?s.flutes:n.opType==="face_mill"?5:n.opType==="peck_drill"?2:3,u=s!==void 0&&Math.abs(s.diameterMm-n.toolDiameterMm)>.01,h=i||u||n.spindleRpm<=0?bm(r.sfm,a):Math.max(500,Math.min(24e3,Math.round(n.spindleRpm))),p=Mm(l),x=(n.opType==="face_mill"?.09:n.opType==="peck_drill"?Math.max(.018,a*.012):n.opType==="helical_thread_mill"?.025:Math.min(.075,Math.max(.008,a*.009)))*r.machinabilityFactor*p,m=Math.max(40,Math.round(h*d*x)),f=Math.max(.1,n.stepdownMm),w=Math.max(5,Math.min(100,n.stepoverPct));let M;if(n.opType==="peck_drill"){const P=Math.PI*(a/2)**2;M=Je(P*m/1e3)}else{const P=a*(w/100);M=Je(f*P*m/1e3)}const _=vm(n.targetFeatureId,t);let C=4500;if(n.opType==="face_mill"&&t)C=t.bboxMm[0]*t.bboxMm[1]*1.2;else if(_)if(_.kind==="pocket"||_.kind==="slot")C=(_.lengthMm??20)*(_.widthMm??10)*(_.depthMm??10);else if(_.kind==="hole"||_.kind==="bore"){const P=(_.diameterMm??6)/2;C=Math.PI*P*P*(_.depthMm??12)}else _.sizeMm&&(C=_.sizeMm[0]*_.sizeMm[1]*1.5);const R=M>0?C/1e3/M:1,I=n.opType==="peck_drill"?.35:n.opType==="helical_thread_mill"?.45:.65,E=Je(Math.max(.25,R*(l==="8xD"?1.45:l==="5xD"?1.2:1)+I)),v=[];if(_){const P=_.depthMm??0;n.opType!=="face_mill"&&P>0&&o<P-.05&&v.push(`Holder collision: tool reach (${o.toFixed(1)}mm) < feature depth (${P.toFixed(1)}mm).`),_.kind==="slot"&&_.widthMm&&a>_.widthMm+.02&&v.push(`Overcut risk: tool Ø${a.toFixed(2)}mm > slot width ${_.widthMm.toFixed(2)}mm.`),_.kind==="pocket"&&(_.widthMm&&a>_.widthMm+.02&&v.push(`Tool Ø${a.toFixed(2)}mm exceeds pocket width ${_.widthMm.toFixed(2)}mm.`),_.cornerRadiusMm!==void 0&&(_.cornerRadiusMm<=0?v.push(`Pocket has R0.00mm sharp corners — Ø${a.toFixed(2)}mm cutter leaves R${(a/2).toFixed(2)}mm uncut corner radii.`):a>_.cornerRadiusMm*2+.05&&v.push(`Tool radius R${(a/2).toFixed(2)}mm > pocket corner R${_.cornerRadiusMm.toFixed(2)}mm (leaves uncut corner stock).`))),(_.kind==="bore"||_.kind==="hole")&&n.opType!=="peck_drill"&&n.opType!=="helical_thread_mill"&&_.diameterMm&&a>=_.diameterMm-.2&&v.push(`Endmill Ø${a.toFixed(2)}mm is too large to helically interpolate Ø${_.diameterMm.toFixed(2)}mm bore.`)}return n.opType!=="face_mill"&&f>a*1.5&&v.push(`Aggressive axial DOC (${f.toFixed(2)}mm > 1.5×D): risk of chatter/tool breakage.`),h>15e3&&v.push(`Spindle ${h} RPM exceeds standard 15,000 RPM Haas VF-class spindle.`),{...n,toolLabel:c,toolDiameterMm:a,toolReachMm:o,toolClass:l,spindleRpm:h,feedMmMin:m,stepdownMm:f,stepoverPct:w,estimatedMinutes:E,mrrCm3Min:M,warning:v.length>0?v.join(" "):void 0}}function Vc(n,e){const t=[];let i=1;const r=n.features.find(o=>o.kind==="flange"||o.kind==="envelope")??n.features[0];r&&(t.push(tr({id:`cam-op-${i}`,order:i,name:"Face Mill Top Datum",setup:"OP1_Z_PLUS",opType:"face_mill",targetFeatureId:r.id,faceId:r.faceId,toolId:"fm-2in-5fl",toolLabel:'2.0" Indexable Face Mill (Ø50.8mm)',toolDiameterMm:50.8,toolReachMm:40,toolClass:"face_mill",spindleRpm:0,feedMmMin:0,stepdownMm:1,stepoverPct:68,enabled:!0,estimatedMinutes:0,mrrCm3Min:0},n.materialId,n,!0)),i+=1);const s={OP1_Z_PLUS:0,OP2_Z_MINUS:1,OP3_4TH_AXIS:2},a=[...n.features].filter(o=>o.kind!=="flange"&&o.kind!=="envelope"&&o.kind!=="boss").sort((o,l)=>s[o.setup]-s[l.setup]);for(const o of a)if(o.kind==="pocket"){const l=o.depthMm??10,c=Math.min(o.widthMm??20,o.lengthMm??20,o.cornerRadiusMm&&o.cornerRadiusMm>0?o.cornerRadiusMm*2:6.35),d=bo(c,l),u=d.series==="8xD"?Je(d.diameterMm*.25):d.series==="5xD"?Je(d.diameterMm*.45):Je(d.diameterMm*.8);t.push(tr({id:`cam-op-${i}`,order:i,name:`Adaptive Clear: ${o.name}`,setup:o.setup,opType:"adaptive_pocket",targetFeatureId:o.id,faceId:o.faceId,toolId:d.id,toolLabel:`${d.series} ${d.fractional} Flat (Ø${d.diameterMm}mm)`,toolDiameterMm:d.diameterMm,toolReachMm:d.reachMm,toolClass:d.series,spindleRpm:0,feedMmMin:0,stepdownMm:Math.max(.4,u),stepoverPct:d.series==="8xD"?18:28,enabled:!0,estimatedMinutes:0,mrrCm3Min:0},n.materialId,n,!0)),i+=1}else if(o.kind==="slot"){const l=o.depthMm??10,c=o.widthMm??3.2,d=bo(c,l);t.push(tr({id:`cam-op-${i}`,order:i,name:`Slot Mill: ${o.name}`,setup:o.setup,opType:"slot_mill",targetFeatureId:o.id,faceId:o.faceId,toolId:d.id,toolLabel:`${d.series} ${d.fractional} Flat (Ø${d.diameterMm}mm)`,toolDiameterMm:d.diameterMm,toolReachMm:d.reachMm,toolClass:d.series,spindleRpm:0,feedMmMin:0,stepdownMm:Math.max(.25,Je(d.diameterMm*.3)),stepoverPct:100,enabled:!0,estimatedMinutes:0,mrrCm3Min:0},n.materialId,n,!0)),i+=1}else if(o.kind==="bore"){const l=o.diameterMm??16,c=o.depthMm??15,d=bo(l*.75,c);t.push(tr({id:`cam-op-${i}`,order:i,name:`Helical Bore: ${o.name}`,setup:o.setup,opType:"contour_finish",targetFeatureId:o.id,faceId:o.faceId,toolId:d.id,toolLabel:`${d.series} ${d.fractional} Flat (Ø${d.diameterMm}mm)`,toolDiameterMm:d.diameterMm,toolReachMm:d.reachMm,toolClass:d.series,spindleRpm:0,feedMmMin:0,stepdownMm:Math.max(.5,Je(d.diameterMm*.35)),stepoverPct:22,enabled:!0,estimatedMinutes:0,mrrCm3Min:0},n.materialId,n,!0)),i+=1}else if(o.kind==="hole"){const l=o.diameterMm??5,c=o.depthMm??10,d=Wr(l);t.push(tr({id:`cam-op-${i}`,order:i,name:`Peck Drill: ${o.name}`,setup:o.setup,opType:"peck_drill",targetFeatureId:o.id,faceId:o.faceId,toolId:`drill-${l.toFixed(1)}mm`,toolLabel:`Ø${l.toFixed(1)}mm Carbide Drill (8xD)`,toolDiameterMm:l,toolReachMm:Je(l*8),toolClass:"drill",spindleRpm:0,feedMmMin:0,stepdownMm:Math.max(1,Je(l*.75)),stepoverPct:100,enabled:!0,estimatedMinutes:0,mrrCm3Min:0},n.materialId,n,!0)),i+=1,d&&(o.throughHole||c<=d.maxDepthMm)&&(t.push(tr({id:`cam-op-${i}`,order:i,name:`Thread Mill (${d.size}): ${o.name}`,setup:o.setup,opType:"helical_thread_mill",targetFeatureId:o.id,faceId:o.faceId,toolId:`tm-${d.size.toLowerCase()}`,toolLabel:`${d.size} Solid Carbide Thread Mill`,toolDiameterMm:Je(d.tapDrillMm*.72),toolReachMm:d.maxDepthMm,toolClass:"thread_mill",spindleRpm:0,feedMmMin:0,stepdownMm:d.pitchMm,stepoverPct:15,enabled:!0,estimatedMinutes:0,mrrCm3Min:0},n.materialId,n,!0)),i+=1)}return t}function ym(n,e){const t=[],[i,r,s]=n.bboxMm,a=Je(s+10);for(const o of e){if(!o.enabled)continue;const l=n.features.find(d=>d.id===o.targetFeatureId),c=[];if(o.opType==="face_mill"){const d=Math.max(8,Math.min(r/2,o.toolDiameterMm*(o.stepoverPct/100))),u=Je(s+.4),h=-i/2-8,p=i/2+8;let g=-r/2+6,x=1;c.push([h,g,a]),c.push([h,g,u]);let m=0;for(;g<=r/2-2&&m<16;)c.push([x>0?p:h,Je(g),u]),g+=d,g<=r/2-2&&c.push([x>0?p:h,Je(g),u]),x*=-1,m+=1;const f=c[c.length-1];c.push([f[0],f[1],a])}else if(o.opType==="adaptive_pocket"&&l){const[d,u,h]=l.centerMm,p=l.sizeMm?.[0]??l.lengthMm??20,g=l.sizeMm?.[1]??l.widthMm??20,x=l.depthMm??l.sizeMm?.[2]??10,m=Je(h+x/2),f=Math.min(Math.min(p,g)*.35,o.toolDiameterMm/2),w=Math.max(1.5,p/2-f),M=Math.max(1.5,g/2-f),_=Math.max(1,Math.min(5,Math.ceil(x/Math.max(o.stepdownMm,1))));c.push([d,u,a]);for(let C=1;C<=_;C+=1){const R=Je(m-x*C/_),I=w*.45,L=M*.45;c.push([Je(d-I),Je(u-L),R]),c.push([Je(d+I),Je(u-L),R]),c.push([Je(d+I),Je(u+L),R]),c.push([Je(d-I),Je(u+L),R]),c.push([Je(d-w),Je(u-M),R]),c.push([Je(d+w),Je(u-M),R]),c.push([Je(d+w),Je(u+M),R]),c.push([Je(d-w),Je(u+M),R]),c.push([Je(d-w),Je(u-M),R])}c.push([d,u,a])}else if(o.opType==="slot_mill"&&l){const[d,u,h]=l.centerMm,p=l.sizeMm?.[0]??l.lengthMm??12,g=l.depthMm??l.sizeMm?.[2]??10,x=Je(h+g/2),m=Math.max(1,p/2-o.toolDiameterMm/2),f=Math.max(2,Math.min(6,Math.ceil(g/Math.max(o.stepdownMm,.5))));c.push([Je(d-m),u,a]);for(let w=1;w<=f;w+=1){const M=Je(x-g*w/f),_=w%2===1?d-m:d+m,C=w%2===1?d+m:d-m;c.push([Je(_),u,M]),c.push([Je(C),u,M])}c.push([d,u,a])}else if((o.opType==="contour_finish"||o.opType==="helical_thread_mill")&&l){const[d,u,h]=l.centerMm,p=l.diameterMm??12,g=l.depthMm??12,x=Math.max(.5,(p-o.toolDiameterMm)/2),m=o.opType==="helical_thread_mill"?3:Math.max(2,Math.min(5,Math.ceil(g/Math.max(o.stepdownMm,1.5)))),f=12;if(l.setup==="OP3_4TH_AXIS"){const w=u>=0?1:-1,M=w*(r/2+8),_=w*(r/2),C=_-w*g;c.push([d,M,h]);for(let R=0;R<=m*f;R+=1){const I=R/(m*f),L=I*m*Math.PI*2,E=Je(_+(C-_)*I);c.push([Je(d+Math.cos(L)*x),E,Je(h+Math.sin(L)*x)])}c.push([d,M,h])}else{const w=Je(h+g/2),M=Je(h-g/2);c.push([d,u,a]);for(let _=0;_<=m*f;_+=1){const C=_/(m*f),R=C*m*Math.PI*2,I=Je(w+(M-w)*C);c.push([Je(d+Math.cos(R)*x),Je(u+Math.sin(R)*x),I])}c.push([d,u,a])}}else if(o.opType==="peck_drill"&&l){const[d,u,h]=l.centerMm,p=l.depthMm??10;if(l.setup==="OP3_4TH_AXIS"){const g=u>=0?1:-1,x=g*(r/2+10),m=g*(r/2),f=m-g*p;c.push([d,x,h]),c.push([d,Je((m+f)/2),h]),c.push([d,Je(m+g*2),h]),c.push([d,Je(f),h]),c.push([d,x,h])}else{const g=Je(h+p/2),x=Je(h-p/2);c.push([d,u,a]),c.push([d,u,Je(g-p*.5)]),c.push([d,u,Je(g+2)]),c.push([d,u,x]),c.push([d,u,a])}}c.length>=2&&t.push({opId:o.id,opType:o.opType,points:c})}return t}function Sm(n,e){const t=fr(n.materialId),i=e.filter(c=>c.enabled),r=Je(i.reduce((c,d)=>c+d.estimatedMinutes,0)),[s,a,o]=n.bboxMm,l=["%",`O1001 (${n.fileName.replace(/[^A-Za-z0-9._-]/g,"_").toUpperCase()})`,"(FORGE AUTOMATION CAM POST - HAAS / FANUC 3+1 AXIS)",`(PART: ${n.name.toUpperCase()} | BBOX: ${s} x ${a} x ${o} MM)`,`(MATERIAL: ${t.label.toUpperCase()} | OPS: ${i.length} | EST CYCLE: ${r.toFixed(2)} MIN)`,"G90 G17 G21 G40 G49 G80 G54",""];return i.forEach((c,d)=>{const u=d+1,h=n.features.find(M=>M.id===c.targetFeatureId),[p,g,x]=h?.centerMm??[0,0,o/2],m=h?.depthMm??10,f=Lt(Math.min(o,x+m/2)),w=Lt(Math.max(0,f-m));if(l.push(`(OP ${c.order}: ${c.name.toUpperCase()})`),l.push(`(SETUP: ${c.setup} | TOOL: ${c.toolLabel} | MRR: ${c.mrrCm3Min} CM3/MIN)`),c.warning&&l.push(`(*** CAM WARNING: ${c.warning.toUpperCase()} ***)`),c.setup==="OP3_4TH_AXIS"?l.push(`G00 A${g>=0?"90.000":"-90.000"} (INDEX 4TH AXIS)`):c.setup==="OP2_Z_MINUS"&&l.push("M00 (FLIP PART TO OP2 Z- DATUM)"),l.push(`T${u.toString().padStart(2,"0")} M06`),l.push(`S${c.spindleRpm} M03`),l.push("M08"),l.push(`G00 G90 G54 X${Lt(p)} Y${Lt(g)}`),l.push(`G43 H${u.toString().padStart(2,"0")} Z${Lt(o+15)}`),c.opType==="face_mill"){const M=Lt(-s/2-12),_=Lt(s/2+12),C=Lt(-a/4),R=Lt(a/4);l.push(`G00 X${M} Y${C}`),l.push(`G01 Z${Lt(o)} F${Math.round(c.feedMmMin*.5)}`),l.push(`G01 X${_} F${c.feedMmMin}`),l.push(`G01 Y${R}`),l.push(`G01 X${M}`)}else if(c.opType==="peck_drill"){const M=Lt(Math.max(1,c.stepdownMm));l.push(`G83 X${Lt(p)} Y${Lt(g)} Z${w} R${Lt(f+3)} Q${M} F${c.feedMmMin}`),l.push("G80")}else if(c.opType==="slot_mill"){const M=Math.max(1,(h?.lengthMm??12)/2-c.toolDiameterMm/2),_=Lt(p-M),C=Lt(p+M),R=Math.max(1,Math.min(4,Math.ceil(m/Math.max(c.stepdownMm,.5))));l.push(`G00 X${_} Y${Lt(g)}`);for(let I=1;I<=R;I+=1){const L=Lt(f-m*I/R);l.push(`G01 Z${L} F${Math.round(c.feedMmMin*.4)}`),l.push(`G01 X${I%2===1?C:_} F${c.feedMmMin}`)}}else if(c.opType==="contour_finish"||c.opType==="helical_thread_mill"){const M=h?.diameterMm??12,_=Lt(Math.max(.4,(M-c.toolDiameterMm)/2));l.push(`G01 Z${Lt(f+1)} F${Math.round(c.feedMmMin*.5)}`),l.push(`G01 X${Lt(p+_)} Y${Lt(g)} F${c.feedMmMin}`),l.push(`G03 I${Lt(-_)} J0.000 Z${w} F${c.feedMmMin}`),l.push(`G03 I${Lt(-_)} J0.000 (SPRING FINISH PASS)`),l.push(`G01 X${Lt(p)} Y${Lt(g)}`)}else{const M=h?.sizeMm?.[0]??h?.lengthMm??20,_=h?.sizeMm?.[1]??h?.widthMm??20,C=Lt(Math.max(1,M/2-c.toolDiameterMm/2)),R=Lt(Math.max(1,_/2-c.toolDiameterMm/2)),I=Math.max(1,Math.min(4,Math.ceil(m/Math.max(c.stepdownMm,1))));for(let L=1;L<=I;L+=1){const E=Lt(f-m*L/I);l.push(`G01 X${Lt(p-C)} Y${Lt(g-R)} Z${E} F${Math.round(c.feedMmMin*.55)}`),l.push(`G01 X${Lt(p+C)} F${c.feedMmMin}`),l.push(`G01 Y${Lt(g+R)}`),l.push(`G01 X${Lt(p-C)}`),l.push(`G01 Y${Lt(g-R)}`)}}l.push(`G00 Z${Lt(o+25)}`),l.push("M09"),l.push("M05"),l.push("")}),l.push("G28 G91 Z0."),l.push("G90"),l.push("M30"),l.push("%"),l.join(`
`)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gc="171",Xr={ROTATE:0,DOLLY:1,PAN:2},zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Em=0,Wc=1,Tm=2,Ru=1,wm=2,Ti=3,Wi=0,jn=1,di=2,Gi=0,qr=1,Xc=2,qc=3,Yc=4,Am=5,ir=100,Cm=101,Rm=102,Pm=103,Im=104,Lm=200,Dm=201,Nm=202,Um=203,ul=204,hl=205,Fm=206,Om=207,$m=208,km=209,Bm=210,zm=211,Hm=212,Gm=213,Vm=214,fl=0,pl=1,ml=2,Qr=3,gl=4,xl=5,_l=6,vl=7,Pu=0,Wm=1,Xm=2,Vi=0,qm=1,Ym=2,jm=3,Iu=4,Zm=5,Km=6,Jm=7,Lu=300,es=301,ts=302,bl=303,Ml=304,oo=306,yl=1e3,lr=1001,Sl=1002,hi=1003,Qm=1004,na=1005,mi=1006,Mo=1007,cr=1008,Ii=1009,Du=1010,Nu=1011,ks=1012,xc=1013,pr=1014,Ai=1015,qs=1016,_c=1017,vc=1018,ns=1020,Uu=35902,Fu=1021,Ou=1022,ui=1023,$u=1024,ku=1025,Yr=1026,is=1027,Bu=1028,bc=1029,zu=1030,Mc=1031,yc=1033,Fa=33776,Oa=33777,$a=33778,ka=33779,El=35840,Tl=35841,wl=35842,Al=35843,Cl=36196,Rl=37492,Pl=37496,Il=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,$l=37815,kl=37816,Bl=37817,zl=37818,Hl=37819,Gl=37820,Vl=37821,Ba=36492,Wl=36494,Xl=36495,Hu=36283,ql=36284,Yl=36285,jl=36286,e0=3200,t0=3201,Gu=0,n0=1,Hi="",ti="srgb",rs="srgb-linear",Za="linear",jt="srgb",Er=7680,jc=519,i0=512,r0=513,s0=514,Vu=515,a0=516,o0=517,l0=518,c0=519,Zc=35044,Kc="300 es",Ci=2e3,Ka=2001;class vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],As=Math.PI/180,Zl=180/Math.PI;function as(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function At(n,e,t){return Math.max(e,Math.min(t,n))}function d0(n,e){return(n%e+e)%e}function yo(n,e,t){return(1-t)*n+t*e}function xs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const u0={DEG2RAD:As};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,i,r,s,a,o,l,c){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],p=i[5],g=i[8],x=r[0],m=r[3],f=r[6],w=r[1],M=r[4],_=r[7],C=r[2],R=r[5],I=r[8];return s[0]=a*x+o*w+l*C,s[3]=a*m+o*M+l*R,s[6]=a*f+o*_+l*I,s[1]=c*x+d*w+u*C,s[4]=c*m+d*M+u*R,s[7]=c*f+d*_+u*I,s[2]=h*x+p*w+g*C,s[5]=h*m+p*M+g*R,s[8]=h*f+p*_+g*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*s,p=c*s-a*l,g=t*u+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(r*c-d*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const So=new _t;function Wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){const n=Ja("canvas");return n.style.display="block",n}const Jc={};function kr(n){n in Jc||(Jc[n]=!0,console.warn(n))}function f0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function p0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qc=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){const n={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===jt&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?Za:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rs]:{primaries:e,whitePoint:i,transfer:Za,toXYZ:Qc,fromXYZ:ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:Qc,fromXYZ:ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}const Ht=g0();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Tr;class x0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Tr===void 0&&(Tr=Ja("canvas")),Tr.width=e.width,Tr.height=e.height;const i=Tr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Tr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ja("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Pi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pi(t[i]/255)*255):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _0=0;class Xu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Eo(r[a].image)):s.push(Eo(r[a]))}else s=Eo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Eo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?x0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let v0=0;class Zn extends vr{constructor(e=Zn.DEFAULT_IMAGE,t=Zn.DEFAULT_MAPPING,i=lr,r=lr,s=mi,a=cr,o=ui,l=Ii,c=Zn.DEFAULT_ANISOTROPY,d=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=as(),this.name="",this.source=new Xu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yl:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yl:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Lu;Zn.DEFAULT_ANISOTROPY=1;class Mn{constructor(e=0,t=0,i=0,r=1){Mn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(p+1)/2,C=(f+1)/2,R=(d+h)/4,I=(u+x)/4,L=(g+m)/4;return M>_&&M>C?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=R/i,s=I/i):_>C?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=R/r,s=L/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=I/s,r=L/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(h-d)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class b0 extends vr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mn(0,0,e,t),this.scissorTest=!1,this.viewport=new Mn(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Zn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mr extends b0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qu extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class M0 extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3];const h=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==h||c!==p||d!==g){let m=1-o;const f=l*h+c*p+d*g+u*x,w=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const C=Math.sqrt(M),R=Math.atan2(C,f*w);m=Math.sin(m*R)/C,o=Math.sin(o*R)/C}const _=o*w;if(l=l*m+h*_,c=c*m+p*_,d=d*m+g*_,u=u*m+x*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=C,c*=C,d*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+d*u+l*p-c*h,e[t+1]=l*g+d*h+c*u-o*p,e[t+2]=c*g+d*p+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),u=o(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,i=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-s*u,this.z=r+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(At(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(At(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const To=new $,td=new gr;class Ys{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(s,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),ra.subVectors(this.max,_s),wr.subVectors(e.a,_s),Ar.subVectors(e.b,_s),Cr.subVectors(e.c,_s),Di.subVectors(Ar,wr),Ni.subVectors(Cr,Ar),Yi.subVectors(wr,Cr);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Yi.z,Yi.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Yi.z,0,-Yi.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Yi.y,Yi.x,0];return!wo(t,wr,Ar,Cr,ra)||(t=[1,0,0,0,1,0,0,0,1],!wo(t,wr,Ar,Cr,ra))?!1:(sa.crossVectors(Di,Ni),t=[sa.x,sa.y,sa.z],wo(t,wr,Ar,Cr,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new $,new $,new $,new $,new $,new $,new $,new $],si=new $,ia=new Ys,wr=new $,Ar=new $,Cr=new $,Di=new $,Ni=new $,Yi=new $,_s=new $,ra=new $,sa=new $,ji=new $;function wo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ji.fromArray(n,s);const o=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),d=i.dot(ji);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const y0=new Ys,vs=new $,Ao=new $;class lo{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):y0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);const t=vs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(vs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Ao)),this.expandByPoint(vs.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new $,Co=new $,aa=new $,Ui=new $,Ro=new $,oa=new $,Po=new $;class co{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Co.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Co);const s=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=Ui.dot(this.direction),l=-Ui.dot(aa),c=Ui.lengthSq(),d=Math.abs(1-a*a);let u,h,p,g;if(d>0)if(u=a*l-o,h=a*o-l,g=s*d,u>=0)if(h>=-g)if(h<=g){const x=1/d;u*=x,h*=x,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Co).addScaledVector(aa,h),p}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,r,s){Ro.subVectors(t,e),oa.subVectors(i,e),Po.crossVectors(Ro,oa);let a=this.direction.dot(Po),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ui.subVectors(this.origin,e);const l=o*this.direction.dot(oa.crossVectors(Ui,oa));if(l<0)return null;const c=o*this.direction.dot(Ro.cross(Ui));if(c<0||l+c>a)return null;const d=-o*Ui.dot(Po);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class un{constructor(e,t,i,r,s,a,o,l,c,d,u,h,p,g,x,m){un.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,d,u,h,p,g,x,m)}set(e,t,i,r,s,a,o,l,c,d,u,h,p,g,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new un().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),a=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=a*d,p=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,p=l*u,g=c*d,x=c*u;t[0]=h+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,p=l*u,g=c*d,x=c*u;t[0]=h-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,p=a*u,g=o*d,x=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=h-x*u}else if(e.order==="XZY"){const h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,E0)}lookAt(e,t,i){const r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Fi.crossVectors(i,Kn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Fi.crossVectors(i,Kn)),Fi.normalize(),la.crossVectors(Kn,Fi),r[0]=Fi.x,r[4]=la.x,r[8]=Kn.x,r[1]=Fi.y,r[5]=la.y,r[9]=Kn.y,r[2]=Fi.z,r[6]=la.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],w=i[3],M=i[7],_=i[11],C=i[15],R=r[0],I=r[4],L=r[8],E=r[12],v=r[1],P=r[5],k=r[9],G=r[13],K=r[2],se=r[6],X=r[10],ue=r[14],J=r[3],be=r[7],we=r[11],Te=r[15];return s[0]=a*R+o*v+l*K+c*J,s[4]=a*I+o*P+l*se+c*be,s[8]=a*L+o*k+l*X+c*we,s[12]=a*E+o*G+l*ue+c*Te,s[1]=d*R+u*v+h*K+p*J,s[5]=d*I+u*P+h*se+p*be,s[9]=d*L+u*k+h*X+p*we,s[13]=d*E+u*G+h*ue+p*Te,s[2]=g*R+x*v+m*K+f*J,s[6]=g*I+x*P+m*se+f*be,s[10]=g*L+x*k+m*X+f*we,s[14]=g*E+x*G+m*ue+f*Te,s[3]=w*R+M*v+_*K+C*J,s[7]=w*I+M*P+_*se+C*be,s[11]=w*L+M*k+_*X+C*we,s[15]=w*E+M*G+_*ue+C*Te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*l*u-r*c*u-s*o*h+i*c*h+r*o*p-i*l*p)+x*(+t*l*p-t*c*h+s*a*h-r*a*p+r*c*d-s*l*d)+m*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*d-i*c*d)+f*(-r*o*d-t*l*u+t*o*h+r*a*u-i*a*h+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*c-x*h*c+x*l*p-o*m*p-u*l*f+o*h*f,M=g*h*c-d*m*c-g*l*p+a*m*p+d*l*f-a*h*f,_=d*x*c-g*u*c+g*o*p-a*x*p-d*o*f+a*u*f,C=g*u*l-d*x*l-g*o*h+a*x*h+d*o*m-a*u*m,R=t*w+i*M+r*_+s*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return e[0]=w*I,e[1]=(x*h*s-u*m*s-x*r*p+i*m*p+u*r*f-i*h*f)*I,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*f+i*l*f)*I,e[3]=(u*l*s-o*h*s-u*r*c+i*h*c+o*r*p-i*l*p)*I,e[4]=M*I,e[5]=(d*m*s-g*h*s+g*r*p-t*m*p-d*r*f+t*h*f)*I,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*f-t*l*f)*I,e[7]=(a*h*s-d*l*s+d*r*c-t*h*c-a*r*p+t*l*p)*I,e[8]=_*I,e[9]=(g*u*s-d*x*s-g*i*p+t*x*p+d*i*f-t*u*f)*I,e[10]=(a*x*s-g*o*s+g*i*c-t*x*c-a*i*f+t*o*f)*I,e[11]=(d*o*s-a*u*s-d*i*c+t*u*c+a*i*p-t*o*p)*I,e[12]=C*I,e[13]=(d*x*r-g*u*r+g*i*h-t*x*h-d*i*m+t*u*m)*I,e[14]=(g*o*r-a*x*r-g*i*l+t*x*l+a*i*m-t*o*m)*I,e[15]=(a*u*r-d*o*r+d*i*l-t*u*l-a*i*h+t*o*h)*I,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,u=o+o,h=s*c,p=s*d,g=s*u,x=a*d,m=a*u,f=o*u,w=l*c,M=l*d,_=l*u,C=i.x,R=i.y,I=i.z;return r[0]=(1-(x+f))*C,r[1]=(p+_)*C,r[2]=(g-M)*C,r[3]=0,r[4]=(p-_)*R,r[5]=(1-(h+f))*R,r[6]=(m+w)*R,r[7]=0,r[8]=(g+M)*I,r[9]=(m-w)*I,r[10]=(1-(h+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Rr.set(r[0],r[1],r[2]).length();const a=Rr.set(r[4],r[5],r[6]).length(),o=Rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ai.copy(this);const c=1/s,d=1/a,u=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Ci){const l=this.elements,c=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),h=(i+r)/(i-r);let p,g;if(o===Ci)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Ka)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ci){const l=this.elements,c=1/(t-e),d=1/(i-r),u=1/(a-s),h=(t+e)*c,p=(i+r)*d;let g,x;if(o===Ci)g=(a+s)*u,x=-2*u;else if(o===Ka)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Rr=new $,ai=new un,S0=new $(0,0,0),E0=new $(1,1,1),Fi=new $,la=new $,Kn=new $,nd=new un,id=new gr;class xi{constructor(e=0,t=0,i=0,r=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Sc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let T0=0;const rd=new $,Pr=new gr,yi=new un,ca=new $,bs=new $,w0=new $,A0=new gr,sd=new $(1,0,0),ad=new $(0,1,0),od=new $(0,0,1),ld={type:"added"},C0={type:"removed"},Ir={type:"childadded",child:null},Io={type:"childremoved",child:null};class Nn extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const e=new $,t=new xi,i=new gr,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new un},normalMatrix:{value:new _t}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ca.copy(e):ca.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(bs,ca,this.up):yi.lookAt(ca,bs,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),Pr.setFromRotationMatrix(yi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,w0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Nn.DEFAULT_UP=new $(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new $,Si=new $,Lo=new $,Ei=new $,Lr=new $,Dr=new $,cd=new $,Do=new $,No=new $,Uo=new $,Fo=new Mn,Oo=new Mn,$o=new Mn;class ii{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),oi.subVectors(e,t),r.cross(oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){oi.subVectors(r,t),Si.subVectors(i,t),Lo.subVectors(e,t);const a=oi.dot(oi),o=oi.dot(Si),l=oi.dot(Lo),c=Si.dot(Si),d=Si.dot(Lo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,g=(a*d-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Fo.setScalar(0),Oo.setScalar(0),$o.setScalar(0),Fo.fromBufferAttribute(e,t),Oo.fromBufferAttribute(e,i),$o.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fo,s.x),a.addScaledVector(Oo,s.y),a.addScaledVector($o,s.z),a}static isFrontFacing(e,t,i,r){return oi.subVectors(i,t),Si.subVectors(e,t),oi.cross(Si).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),oi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ii.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Lr.subVectors(r,i),Dr.subVectors(s,i),Do.subVectors(e,i);const l=Lr.dot(Do),c=Dr.dot(Do);if(l<=0&&c<=0)return t.copy(i);No.subVectors(e,r);const d=Lr.dot(No),u=Dr.dot(No);if(d>=0&&u<=d)return t.copy(r);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(Lr,a);Uo.subVectors(e,s);const p=Lr.dot(Uo),g=Dr.dot(Uo);if(g>=0&&p<=g)return t.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Dr,o);const m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return cd.subVectors(s,r),o=(u-d)/(u-d+(p-g)),t.copy(r).addScaledVector(cd,o);const f=1/(m+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(Lr,a).addScaledVector(Dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},da={h:0,s:0,l:0};function ko(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ht.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ht.workingColorSpace){if(e=d0(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ko(a,s,e+1/3),this.g=ko(a,s,e),this.b=ko(a,s,e-1/3)}return Ht.toWorkingColorSpace(this,r),this}setStyle(e,t=ti){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const i=Yu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Ht.fromWorkingColorSpace(Bn.copy(this),e),Math.round(At(Bn.r*255,0,255))*65536+Math.round(At(Bn.g*255,0,255))*256+Math.round(At(Bn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Bn.copy(this),t);const i=Bn.r,r=Bn.g,s=Bn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ti){Ht.fromWorkingColorSpace(Bn.copy(this),e);const t=Bn.r,i=Bn.g,r=Bn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(da);const i=yo(Oi.h,da.h,t),r=yo(Oi.s,da.s,t),s=yo(Oi.l,da.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Nt;Nt.NAMES=Yu;let R0=0;class os extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=as(),this.name="",this.type="Material",this.blending=qr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=hl,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ul&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cs extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const An=new $,ua=new Le;class gi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zc,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),r=qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),r=qn(r,this.array),s=qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zc&&(e.usage=this.usage),e}}class ju extends gi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Zu extends gi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _n extends gi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let P0=0;const Qn=new un,Bo=new Nn,Nr=new $,Jn=new Ys,Ms=new Ys,Dn=new $;class Hn extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?Zu:ju)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new _t().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _n(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(Jn.min,Ms.min),Jn.expandByPoint(Dn),Dn.addVectors(Jn.max,Ms.max),Jn.expandByPoint(Dn)):(Jn.expandByPoint(Ms.min),Jn.expandByPoint(Ms.max))}Jn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Dn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Dn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Dn.fromBufferAttribute(o,c),l&&(Nr.fromBufferAttribute(e,c),Dn.add(Nr)),r=Math.max(r,i.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gi(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new $,l[L]=new $;const c=new $,d=new $,u=new $,h=new Le,p=new Le,g=new Le,x=new $,m=new $;function f(L,E,v){c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,v),h.fromBufferAttribute(s,L),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,v),d.sub(c),u.sub(c),p.sub(h),g.sub(h);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),o[L].add(x),o[E].add(x),o[v].add(x),l[L].add(m),l[E].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,E=w.length;L<E;++L){const v=w[L],P=v.start,k=v.count;for(let G=P,K=P+k;G<K;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const M=new $,_=new $,C=new $,R=new $;function I(L){C.fromBufferAttribute(r,L),R.copy(C);const E=o[L];M.copy(E),M.sub(C.multiplyScalar(C.dot(E))).normalize(),_.crossVectors(R,E);const P=_.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,E=w.length;L<E;++L){const v=w[L],P=v.start,k=v.count;for(let G=P,K=P+k;G<K;G+=3)I(e.getX(G+0)),I(e.getX(G+1)),I(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new $,s=new $,a=new $,o=new $,l=new $,c=new $,d=new $,u=new $;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new gi(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Hn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],u=s[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dd=new un,Zi=new co,ha=new lo,ud=new $,fa=new $,pa=new $,ma=new $,zo=new $,ga=new $,hd=new $,xa=new $;class Fn extends Nn{constructor(e=new Hn,t=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ga.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],u=s[l];d!==0&&(zo.fromBufferAttribute(u,e),a?ga.addScaledVector(zo,d):ga.addScaledVector(zo.sub(t),d))}t.add(ga)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(ha.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ha,ud)===null||Zi.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(dd.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(dd),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,C=M;_<C;_+=3){const R=o.getX(_),I=o.getX(_+1),L=o.getX(_+2);r=_a(this,f,e,i,c,d,u,R,I,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const w=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);r=_a(this,a,e,i,c,d,u,w,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,C=M;_<C;_+=3){const R=_,I=_+1,L=_+2;r=_a(this,f,e,i,c,d,u,R,I,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const w=m,M=m+1,_=m+2;r=_a(this,a,e,i,c,d,u,w,M,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function I0(n,e,t,i,r,s,a,o){let l;if(e.side===jn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Wi,o),l===null)return null;xa.copy(o),xa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:n}}function _a(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,fa),n.getVertexPosition(l,pa),n.getVertexPosition(c,ma);const d=I0(n,e,t,i,fa,pa,ma,hd);if(d){const u=new $;ii.getBarycoord(hd,fa,pa,ma,u),r&&(d.uv=ii.getInterpolatedAttribute(r,o,l,c,u,new Le)),s&&(d.uv1=ii.getInterpolatedAttribute(s,o,l,c,u,new Le)),a&&(d.normal=ii.getInterpolatedAttribute(a,o,l,c,u,new $),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new $,materialIndex:0};ii.getNormal(fa,pa,ma,h.normal),d.face=h,d.barycoord=u}return d}class ls extends Hn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(d,3)),this.setAttribute("uv",new _n(u,2));function g(x,m,f,w,M,_,C,R,I,L,E){const v=_/I,P=C/L,k=_/2,G=C/2,K=R/2,se=I+1,X=L+1;let ue=0,J=0;const be=new $;for(let we=0;we<X;we++){const Te=we*P-G;for(let ze=0;ze<se;ze++){const tt=ze*v-k;be[x]=tt*w,be[m]=Te*M,be[f]=K,c.push(be.x,be.y,be.z),be[x]=0,be[m]=0,be[f]=R>0?1:-1,d.push(be.x,be.y,be.z),u.push(ze/I),u.push(1-we/L),ue+=1}}for(let we=0;we<L;we++)for(let Te=0;Te<I;Te++){const ze=h+Te+se*we,tt=h+Te+se*(we+1),D=h+(Te+1)+se*(we+1),W=h+(Te+1)+se*we;l.push(ze,tt,W),l.push(tt,D,W),J+=6}o.addGroup(p,J,E),p+=J,h+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=ss(n[t]);for(const r in i)e[r]=i[r]}return e}function L0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ku(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}const D0={clone:ss,merge:Gn};var N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ju extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new $,fd=new Le,pd=new Le;class ni extends Ju{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,fd,pd),t.subVectors(pd,fd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(As*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ur=-90,Fr=1;class F0 extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ni(Ur,Fr,e,t);r.layers=this.layers,this.add(r);const s=new ni(Ur,Fr,e,t);s.layers=this.layers,this.add(s);const a=new ni(Ur,Fr,e,t);a.layers=this.layers,this.add(a);const o=new ni(Ur,Fr,e,t);o.layers=this.layers,this.add(o);const l=new ni(Ur,Fr,e,t);l.layers=this.layers,this.add(l);const c=new ni(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Qu extends Zn{constructor(e,t,i,r,s,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:es,super(e,t,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class O0 extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ls(5,5,5),s=new Xi({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:Gi});s.uniforms.tEquirect.value=t;const a=new Fn(r,s),o=t.minFilter;return t.minFilter===cr&&(t.minFilter=mi),new F0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class $0 extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ho=new $,k0=new $,B0=new _t;class Bi{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ho.subVectors(i,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ho),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||B0.getNormalMatrix(e),r=this.coplanarPoint(Ho).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new lo,va=new $;class Ec{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,s=new Bi,a=new Bi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],u=r[6],h=r[7],p=r[8],g=r[9],x=r[10],m=r[11],f=r[12],w=r[13],M=r[14],_=r[15];if(i[0].setComponents(l-s,h-c,m-p,_-f).normalize(),i[1].setComponents(l+s,h+c,m+p,_+f).normalize(),i[2].setComponents(l+a,h+d,m+g,_+w).normalize(),i[3].setComponents(l-a,h-d,m-g,_-w).normalize(),i[4].setComponents(l-o,h-u,m-x,_-M).normalize(),t===Ci)i[5].setComponents(l+o,h+u,m+x,_+M).normalize();else if(t===Ka)i[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(va.x=r.normal.x>0?e.max.x:e.min.x,va.y=r.normal.y>0?e.max.y:e.min.y,va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rs extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qa=new $,eo=new $,md=new un,ys=new co,ba=new lo,Go=new $,gd=new $;class to extends Nn{constructor(e=new Hn,t=new Rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Qa.fromBufferAttribute(t,r-1),eo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Qa.distanceTo(eo);e.setAttribute("lineDistance",new _n(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),ba.radius+=s,e.ray.intersectsSphere(ba)===!1)return;md.copy(r).invert(),ys.copy(e.ray).applyMatrix4(md);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const f=d.getX(x),w=d.getX(x+1),M=Ma(this,e,ys,l,f,w);M&&t.push(M)}if(this.isLineLoop){const x=d.getX(g-1),m=d.getX(p),f=Ma(this,e,ys,l,x,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const f=Ma(this,e,ys,l,x,x+1);f&&t.push(f)}if(this.isLineLoop){const x=Ma(this,e,ys,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ma(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(Qa.fromBufferAttribute(a,r),eo.fromBufferAttribute(a,s),t.distanceSqToSegment(Qa,eo,Go,gd)>i)return;Go.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Go);if(!(l<e.near||l>e.far))return{distance:l,point:gd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const xd=new $,_d=new $;class Tc extends to{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)xd.fromBufferAttribute(t,r),_d.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+xd.distanceTo(_d);e.setAttribute("lineDistance",new _n(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ci extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class eh extends Zn{constructor(e,t,i,r,s,a,o,l,c,d=Yr){if(d!==Yr&&d!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Yr&&(i=pr),i===void 0&&d===is&&(i=ns),super(null,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:hi,this.minFilter=l!==void 0?l:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const d=i[r],h=i[r+1]-d,p=(a-d)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Le:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new $,r=[],s=[],a=[],o=new $,l=new un;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new $)}s[0]=new $,a[0]=new $;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(At(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(At(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class wc extends _i{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class z0 extends wc{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ac(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,d,u){let h=(a-s)/c-(o-s)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,p*=d,r(a,o,h,p)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const ya=new $,Vo=new Ac,Wo=new Ac,Xo=new Ac;class H0 extends _i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new $){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%s]:(ya.subVectors(r[0],r[1]).add(r[0]),c=ya);const u=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?d=r[(o+2)%s]:(ya.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=ya),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(d),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vo.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,x,m),Wo.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,x,m),Xo.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Wo.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Xo.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return i.set(Vo.calc(l),Wo.calc(l),Xo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new $().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vd(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function G0(n,e){const t=1-n;return t*t*e}function V0(n,e){return 2*(1-n)*n*e}function W0(n,e){return n*n*e}function Ps(n,e,t,i){return G0(n,e)+V0(n,t)+W0(n,i)}function X0(n,e){const t=1-n;return t*t*t*e}function q0(n,e){const t=1-n;return 3*t*t*n*e}function Y0(n,e){return 3*(1-n)*n*n*e}function j0(n,e){return n*n*n*e}function Is(n,e,t,i,r){return X0(n,e)+q0(n,t)+Y0(n,i)+j0(n,r)}class th extends _i{constructor(e=new Le,t=new Le,i=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Le){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Is(e,r.x,s.x,a.x,o.x),Is(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Z0 extends _i{constructor(e=new $,t=new $,i=new $,r=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new $){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Is(e,r.x,s.x,a.x,o.x),Is(e,r.y,s.y,a.y,o.y),Is(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nh extends _i{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K0 extends _i{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ih extends _i{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ps(e,r.x,s.x,a.x),Ps(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class J0 extends _i{constructor(e=new $,t=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new $){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ps(e,r.x,s.x,a.x),Ps(e,r.y,s.y,a.y),Ps(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rh extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],d=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(vd(o,l.x,c.x,d.x,u.x),vd(o,l.y,c.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Le().fromArray(r))}return this}}var Kl=Object.freeze({__proto__:null,ArcCurve:z0,CatmullRomCurve3:H0,CubicBezierCurve:th,CubicBezierCurve3:Z0,EllipseCurve:wc,LineCurve:nh,LineCurve3:K0,QuadraticBezierCurve:ih,QuadraticBezierCurve3:J0,SplineCurve:rh});class Q0 extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Kl[r.type]().fromJSON(r))}return this}}class bd extends Q0{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new nh(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new ih(this.currentPoint.clone(),new Le(e,t),new Le(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new th(this.currentPoint.clone(),new Le(e,t),new Le(i,r),new Le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new rh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new wc(e,t,i,r,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bs extends Hn{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],u=[],h=[],p=[];let g=0;const x=[],m=i/2;let f=0;w(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new _n(u,3)),this.setAttribute("normal",new _n(h,3)),this.setAttribute("uv",new _n(p,2));function w(){const _=new $,C=new $;let R=0;const I=(t-e)/i;for(let L=0;L<=s;L++){const E=[],v=L/s,P=v*(t-e)+e;for(let k=0;k<=r;k++){const G=k/r,K=G*l+o,se=Math.sin(K),X=Math.cos(K);C.x=P*se,C.y=-v*i+m,C.z=P*X,u.push(C.x,C.y,C.z),_.set(se,I,X).normalize(),h.push(_.x,_.y,_.z),p.push(G,1-v),E.push(g++)}x.push(E)}for(let L=0;L<r;L++)for(let E=0;E<s;E++){const v=x[E][L],P=x[E+1][L],k=x[E+1][L+1],G=x[E][L+1];(e>0||E!==0)&&(d.push(v,P,G),R+=3),(t>0||E!==s-1)&&(d.push(P,k,G),R+=3)}c.addGroup(f,R,0),f+=R}function M(_){const C=g,R=new Le,I=new $;let L=0;const E=_===!0?e:t,v=_===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,m*v,0),h.push(0,v,0),p.push(.5,.5),g++;const P=g;for(let k=0;k<=r;k++){const K=k/r*l+o,se=Math.cos(K),X=Math.sin(K);I.x=E*X,I.y=m*v,I.z=E*se,u.push(I.x,I.y,I.z),h.push(0,v,0),R.x=se*.5+.5,R.y=X*.5*v+.5,p.push(R.x,R.y),g++}for(let k=0;k<r;k++){const G=C+k,K=P+k;_===!0?d.push(K,K+1,G):d.push(K+1,K,G),L+=3}c.addGroup(f,L,_===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class no extends Bs{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new no(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Sa=new $,Ea=new $,qo=new $,Ta=new ii;class eg extends Hn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(As*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],u=new Array(3),h={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:x,b:m,c:f}=Ta;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Ta.getNormal(qo),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){const M=(w+1)%3,_=u[w],C=u[M],R=Ta[d[w]],I=Ta[d[M]],L=`${_}_${C}`,E=`${C}_${_}`;E in h&&h[E]?(qo.dot(h[E].normal)<=s&&(p.push(R.x,R.y,R.z),p.push(I.x,I.y,I.z)),h[E]=null):L in h||(h[L]={index0:c[w],index1:c[M],normal:qo.clone()})}}for(const g in h)if(h[g]){const{index0:x,index1:m}=h[g];Sa.fromBufferAttribute(o,x),Ea.fromBufferAttribute(o,m),p.push(Sa.x,Sa.y,Sa.z),p.push(Ea.x,Ea.y,Ea.z)}this.setAttribute("position",new _n(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class sh extends bd{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new bd().fromJSON(r))}return this}}const tg={triangulate:function(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=ah(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,d,u,h,p;if(i&&(s=ag(n,e,s,t)),n.length>80*t){o=c=n[0],l=d=n[1];for(let g=t;g<r;g+=t)u=n[g],h=n[g+1],u<o&&(o=u),h<l&&(l=h),u>c&&(c=u),h>d&&(d=h);p=Math.max(c-o,d-l),p=p!==0?32767/p:0}return zs(s,a,t,o,l,p,0),a}};function ah(n,e,t,i,r){let s,a;if(r===xg(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Md(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Md(s,n[s],n[s+1],a);return a&&uo(a,a.next)&&(Gs(a),a=a.next),a}function xr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(uo(t,t.next)||xn(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zs(n,e,t,i,r,s,a){if(!n)return;!a&&s&&ug(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?ig(n,i,r,s):ng(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Gs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=rg(xr(n),e,t),zs(n,e,t,i,r,s,2)):a===2&&sg(n,e,t,i,r,s):zs(xr(n),e,t,i,r,s,1);break}}}function ng(n){const e=n.prev,t=n,i=n.next;if(xn(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,h=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=p&&Hr(r,o,s,l,a,c,g.x,g.y)&&xn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ig(n,e,t,i){const r=n.prev,s=n,a=n.next;if(xn(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,d=r.y,u=s.y,h=a.y,p=o<l?o<c?o:c:l<c?l:c,g=d<u?d<h?d:h:u<h?u:h,x=o>l?o>c?o:c:l>c?l:c,m=d>u?d>h?d:h:u>h?u:h,f=Jl(p,g,e,t,i),w=Jl(x,m,e,t,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=f&&_&&_.z<=w;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Hr(o,d,l,u,c,h,M.x,M.y)&&xn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Hr(o,d,l,u,c,h,_.x,_.y)&&xn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Hr(o,d,l,u,c,h,M.x,M.y)&&xn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=w;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Hr(o,d,l,u,c,h,_.x,_.y)&&xn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rg(n,e,t){let i=n;do{const r=i.prev,s=i.next.next;!uo(r,s)&&oh(r,i,i.next,s)&&Hs(r,s)&&Hs(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Gs(i),Gs(i.next),i=n=s),i=i.next}while(i!==n);return xr(i)}function sg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pg(a,o)){let l=lh(a,o);a=xr(a,a.next),l=xr(l,l.next),zs(a,e,t,i,r,s,0),zs(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function ag(n,e,t,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=ah(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(fg(c));for(r.sort(og),s=0;s<r.length;s++)t=lg(r[s],t);return t}function og(n,e){return n.x-e.x}function lg(n,e){const t=cg(n,e);if(!t)return e;const i=lh(t,n);return xr(i,i.next),xr(t,t.next)}function cg(n,e){let t=e,i=-1/0,r;const s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=s&&h>i&&(i=h,r=t.x<t.next.x?t:t.next,h===s))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let d=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Hr(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(s-t.x),Hs(t,n)&&(u<d||u===d&&(t.x>r.x||t.x===r.x&&dg(r,t)))&&(r=t,d=u)),t=t.next;while(t!==o);return r}function dg(n,e){return xn(n.prev,n,e.prev)<0&&xn(e.next,n,n.next)<0}function ug(n,e,t,i){let r=n;do r.z===0&&(r.z=Jl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,hg(r)}function hg(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function Jl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hr(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function pg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!mg(n,e)&&(Hs(n,e)&&Hs(e,n)&&gg(n,e)&&(xn(n.prev,n,e.prev)||xn(n,e.prev,e))||uo(n,e)&&xn(n.prev,n,n.next)>0&&xn(e.prev,e,e.next)>0)}function xn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function uo(n,e){return n.x===e.x&&n.y===e.y}function oh(n,e,t,i){const r=Aa(xn(n,e,t)),s=Aa(xn(n,e,i)),a=Aa(xn(t,i,n)),o=Aa(xn(t,i,e));return!!(r!==s&&a!==o||r===0&&wa(n,t,e)||s===0&&wa(n,i,e)||a===0&&wa(t,n,i)||o===0&&wa(t,e,i))}function wa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Aa(n){return n>0?1:n<0?-1:0}function mg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&oh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Hs(n,e){return xn(n.prev,n,n.next)<0?xn(n,e,n.next)>=0&&xn(n,n.prev,e)>=0:xn(n,e,n.prev)<0||xn(n,n.next,e)<0}function gg(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lh(n,e){const t=new Ql(n.i,n.x,n.y),i=new Ql(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Md(n,e,t,i){const r=new Ql(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Gs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xg(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class Ls{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ls.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];yd(e),Sd(i,e);let a=e.length;t.forEach(yd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Sd(i,t[l]);const o=tg.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function yd(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Cc extends Hn{constructor(e=new sh([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new _n(r,3)),this.setAttribute("uv",new _n(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:_g;let M,_=!1,C,R,I,L;f&&(M=f.getSpacedPoints(d),_=!0,h=!1,C=f.computeFrenetFrames(d,!1),R=new $,I=new $,L=new $),h||(m=0,p=0,g=0,x=0);const E=o.extractPoints(c);let v=E.shape;const P=E.holes;if(!Ls.isClockWise(v)){v=v.reverse();for(let O=0,q=P.length;O<q;O++){const T=P[O];Ls.isClockWise(T)&&(P[O]=T.reverse())}}const G=Ls.triangulateShape(v,P),K=v;for(let O=0,q=P.length;O<q;O++){const T=P[O];v=v.concat(T)}function se(O,q,T){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(q,T)}const X=v.length,ue=G.length;function J(O,q,T){let ge,oe,ve;const re=O.x-q.x,Ae=O.y-q.y,pe=T.x-O.x,A=T.y-O.y,b=re*re+Ae*Ae,H=re*A-Ae*pe;if(Math.abs(H)>Number.EPSILON){const le=Math.sqrt(b),ie=Math.sqrt(pe*pe+A*A),ae=q.x-Ae/le,Ie=q.y+re/le,V=T.x-A/ie,Q=T.y+pe/ie,Ee=((V-ae)*A-(Q-Ie)*pe)/(re*A-Ae*pe);ge=ae+re*Ee-O.x,oe=Ie+Ae*Ee-O.y;const fe=ge*ge+oe*oe;if(fe<=2)return new Le(ge,oe);ve=Math.sqrt(fe/2)}else{let le=!1;re>Number.EPSILON?pe>Number.EPSILON&&(le=!0):re<-Number.EPSILON?pe<-Number.EPSILON&&(le=!0):Math.sign(Ae)===Math.sign(A)&&(le=!0),le?(ge=-Ae,oe=re,ve=Math.sqrt(b)):(ge=re,oe=Ae,ve=Math.sqrt(b/2))}return new Le(ge/ve,oe/ve)}const be=[];for(let O=0,q=K.length,T=q-1,ge=O+1;O<q;O++,T++,ge++)T===q&&(T=0),ge===q&&(ge=0),be[O]=J(K[O],K[T],K[ge]);const we=[];let Te,ze=be.concat();for(let O=0,q=P.length;O<q;O++){const T=P[O];Te=[];for(let ge=0,oe=T.length,ve=oe-1,re=ge+1;ge<oe;ge++,ve++,re++)ve===oe&&(ve=0),re===oe&&(re=0),Te[ge]=J(T[ge],T[ve],T[re]);we.push(Te),ze=ze.concat(Te)}for(let O=0;O<m;O++){const q=O/m,T=p*Math.cos(q*Math.PI/2),ge=g*Math.sin(q*Math.PI/2)+x;for(let oe=0,ve=K.length;oe<ve;oe++){const re=se(K[oe],be[oe],ge);ne(re.x,re.y,-T)}for(let oe=0,ve=P.length;oe<ve;oe++){const re=P[oe];Te=we[oe];for(let Ae=0,pe=re.length;Ae<pe;Ae++){const A=se(re[Ae],Te[Ae],ge);ne(A.x,A.y,-T)}}}const tt=g+x;for(let O=0;O<X;O++){const q=h?se(v[O],ze[O],tt):v[O];_?(I.copy(C.normals[0]).multiplyScalar(q.x),R.copy(C.binormals[0]).multiplyScalar(q.y),L.copy(M[0]).add(I).add(R),ne(L.x,L.y,L.z)):ne(q.x,q.y,0)}for(let O=1;O<=d;O++)for(let q=0;q<X;q++){const T=h?se(v[q],ze[q],tt):v[q];_?(I.copy(C.normals[O]).multiplyScalar(T.x),R.copy(C.binormals[O]).multiplyScalar(T.y),L.copy(M[O]).add(I).add(R),ne(L.x,L.y,L.z)):ne(T.x,T.y,u/d*O)}for(let O=m-1;O>=0;O--){const q=O/m,T=p*Math.cos(q*Math.PI/2),ge=g*Math.sin(q*Math.PI/2)+x;for(let oe=0,ve=K.length;oe<ve;oe++){const re=se(K[oe],be[oe],ge);ne(re.x,re.y,u+T)}for(let oe=0,ve=P.length;oe<ve;oe++){const re=P[oe];Te=we[oe];for(let Ae=0,pe=re.length;Ae<pe;Ae++){const A=se(re[Ae],Te[Ae],ge);_?ne(A.x,A.y+M[d-1].y,M[d-1].x+T):ne(A.x,A.y,u+T)}}}D(),W();function D(){const O=r.length/3;if(h){let q=0,T=X*q;for(let ge=0;ge<ue;ge++){const oe=G[ge];xe(oe[2]+T,oe[1]+T,oe[0]+T)}q=d+m*2,T=X*q;for(let ge=0;ge<ue;ge++){const oe=G[ge];xe(oe[0]+T,oe[1]+T,oe[2]+T)}}else{for(let q=0;q<ue;q++){const T=G[q];xe(T[2],T[1],T[0])}for(let q=0;q<ue;q++){const T=G[q];xe(T[0]+X*d,T[1]+X*d,T[2]+X*d)}}i.addGroup(O,r.length/3-O,0)}function W(){const O=r.length/3;let q=0;z(K,q),q+=K.length;for(let T=0,ge=P.length;T<ge;T++){const oe=P[T];z(oe,q),q+=oe.length}i.addGroup(O,r.length/3-O,1)}function z(O,q){let T=O.length;for(;--T>=0;){const ge=T;let oe=T-1;oe<0&&(oe=O.length-1);for(let ve=0,re=d+m*2;ve<re;ve++){const Ae=X*ve,pe=X*(ve+1),A=q+ge+Ae,b=q+oe+Ae,H=q+oe+pe,le=q+ge+pe;Y(A,b,H,le)}}}function ne(O,q,T){l.push(O),l.push(q),l.push(T)}function xe(O,q,T){me(O),me(q),me(T);const ge=r.length/3,oe=w.generateTopUV(i,r,ge-3,ge-2,ge-1);te(oe[0]),te(oe[1]),te(oe[2])}function Y(O,q,T,ge){me(O),me(q),me(ge),me(q),me(T),me(ge);const oe=r.length/3,ve=w.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);te(ve[0]),te(ve[1]),te(ve[3]),te(ve[1]),te(ve[2]),te(ve[3])}function me(O){r.push(l[O*3+0]),r.push(l[O*3+1]),r.push(l[O*3+2])}function te(O){s.push(O.x),s.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vg(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Kl[r.type]().fromJSON(r)),new Cc(i,e.options)}}const _g={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],d=e[r*3+1];return[new Le(s,a),new Le(o,l),new Le(c,d)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],h=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Le(a,1-l),new Le(c,1-u),new Le(h,1-g),new Le(x,1-f)]:[new Le(o,1-l),new Le(d,1-u),new Le(p,1-g),new Le(m,1-f)]}};function vg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ho extends Hn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,u=e/o,h=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<d;f++){const w=f*h-a;for(let M=0;M<c;M++){const _=M*u-s;g.push(_,-w,0),x.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){const M=w+c*f,_=w+c*(f+1),C=w+1+c*(f+1),R=w+1+c*f;p.push(M,_,R),p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(x,3)),this.setAttribute("uv",new _n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.width,e.height,e.widthSegments,e.heightSegments)}}class io extends Hn{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/r,p=new $,g=new Le;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}u+=h}for(let x=0;x<r;x++){const m=x*(i+1);for(let f=0;f<i;f++){const w=f+m,M=w,_=w+i+1,C=w+i+2,R=w+1;o.push(M,_,R),o.push(_,C,R)}}this.setIndex(o),this.setAttribute("position",new _n(l,3)),this.setAttribute("normal",new _n(c,3)),this.setAttribute("uv",new _n(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Rc extends Hn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new $,h=new $,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const w=[],M=f/i;let _=0;f===0&&a===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){const R=C/t;u.x=-e*Math.cos(r+R*s)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(r+R*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(R+_,1-M),w.push(c++)}d.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){const M=d[f][w+1],_=d[f][w],C=d[f+1][w],R=d[f+1][w+1];(f!==0||a>0)&&p.push(M,_,R),(f!==i-1||l<Math.PI)&&p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(x,3)),this.setAttribute("uv",new _n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yo extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gu,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bg extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mg extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ch extends Nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yg extends ch{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const jo=new un,Ed=new $,Td=new $;class Sg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dh extends Ju{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Eg extends Sg{constructor(){super(new dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wd extends ch{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Eg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Tg extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Ad=new un;class wg{constructor(e,t,i=0,r=1/0){this.ray=new co(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ad.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ad),this}intersectObject(e,t=!0,i=[]){return ec(e,this,i,t),i.sort(Cd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ec(e[r],this,i,t);return i.sort(Cd),i}}function Cd(n,e){return n.distance-e.distance}function ec(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)ec(s[a],e,t,!0)}}class Rd{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=At(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(At(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Pd extends Tc{constructor(e=10,t=10,i=4473924,r=8947848){i=new Nt(i),r=new Nt(r);const s=t/2,a=e/t,o=e/2,l=[],c=[];for(let h=0,p=0,g=-o;h<=t;h++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const x=h===s?i:r;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}const d=new Hn;d.setAttribute("position",new _n(l,3)),d.setAttribute("color",new _n(c,3));const u=new Rs({vertexColors:!0,toneMapped:!1});super(d,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Ag extends vr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Id(n,e,t,i){const r=Cg(i);switch(t){case Fu:return n*e;case $u:return n*e;case ku:return n*e*2;case Bu:return n*e/r.components*r.byteLength;case bc:return n*e/r.components*r.byteLength;case zu:return n*e*2/r.components*r.byteLength;case Mc:return n*e*2/r.components*r.byteLength;case Ou:return n*e*3/r.components*r.byteLength;case ui:return n*e*4/r.components*r.byteLength;case yc:return n*e*4/r.components*r.byteLength;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Al:return Math.max(n,16)*Math.max(e,8)/4;case El:case wl:return Math.max(n,8)*Math.max(e,8)/2;case Cl:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ba:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hu:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(n){switch(n){case Ii:case Du:return{byteLength:1,components:1};case ks:case Nu:case qs:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case pr:case xc:case Ai:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Rg(n){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const d=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){const g=u[h],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Vg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,yx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,p_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,Z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K_=`#define PHONG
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
}`,J_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Q_=`#define STANDARD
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
}`,ev=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,iv=`uniform float size;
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
}`,rv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ov=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Ug,aomap_fragment:Fg,aomap_pars_fragment:Og,batching_pars_vertex:$g,batching_vertex:kg,begin_vertex:Bg,beginnormal_vertex:zg,bsdfs:Hg,iridescence_fragment:Gg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Yg,color_fragment:jg,color_pars_fragment:Zg,color_pars_vertex:Kg,color_vertex:Jg,common:Qg,cube_uv_reflection_fragment:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:rx,emissivemap_pars_fragment:sx,colorspace_fragment:ax,colorspace_pars_fragment:ox,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:dx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:yx,envmap_vertex:hx,fog_vertex:fx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:_x,lights_lambert_fragment:vx,lights_lambert_pars_fragment:bx,lights_pars_begin:Mx,lights_toon_fragment:Sx,lights_toon_pars_fragment:Ex,lights_phong_fragment:Tx,lights_phong_pars_fragment:wx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Cx,lights_fragment_begin:Rx,lights_fragment_maps:Px,lights_fragment_end:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ux,map_fragment:Fx,map_pars_fragment:Ox,map_particle_fragment:$x,map_particle_pars_fragment:kx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Hx,morphcolor_vertex:Gx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:Yx,normal_pars_fragment:jx,normal_pars_vertex:Zx,normal_vertex:Kx,normalmap_pars_fragment:Jx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:r_,premultiplied_alpha_fragment:s_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:h_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:x_,skinnormal_vertex:__,specularmap_fragment:v_,specularmap_pars_fragment:b_,tonemapping_fragment:M_,tonemapping_pars_fragment:y_,transmission_fragment:S_,transmission_pars_fragment:E_,uv_pars_fragment:T_,uv_pars_vertex:w_,uv_vertex:A_,worldpos_vertex:C_,background_vert:R_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:L_,cube_vert:D_,cube_frag:N_,depth_vert:U_,depth_frag:F_,distanceRGBA_vert:O_,distanceRGBA_frag:$_,equirect_vert:k_,equirect_frag:B_,linedashed_vert:z_,linedashed_frag:H_,meshbasic_vert:G_,meshbasic_frag:V_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:j_,meshnormal_frag:Z_,meshphong_vert:K_,meshphong_frag:J_,meshphysical_vert:Q_,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:rv,shadow_vert:sv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},ke={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},fi={basic:{uniforms:Gn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Gn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Gn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Gn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Gn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Gn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Gn([ke.points,ke.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Gn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Gn([ke.common,ke.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Gn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Gn([ke.sprite,ke.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Gn([ke.common,ke.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Gn([ke.lights,ke.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};fi.physical={uniforms:Gn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const Ca={r:0,b:0,g:0},Ji=new xi,cv=new un;function dv(n,e,t,i,r,s,a){const o=new Nt(0);let l=s===!0?0:1,c,d,u=null,h=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1;const C=g(M);C===null?f(o,l):C&&C.isColor&&(f(C,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===oo)?(d===void 0&&(d=new Fn(new ls(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:ss(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Ji.copy(_.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(Ji)),d.material.toneMapped=Ht.getTransfer(C.colorSpace)!==jt,(u!==C||h!==C.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=C,h=C.version,p=n.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Fn(new ho(2,2),new Xi({name:"BackgroundMaterial",uniforms:ss(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(C.colorSpace)!==jt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||h!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=C,h=C.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(Ca,Ku(n)),i.buffers.color.setClear(Ca.r,Ca.g,Ca.b,_,a)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:x,addToRenderList:m,dispose:w}}function uv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(v,P,k,G,K){let se=!1;const X=u(G,k,P);s!==X&&(s=X,c(s.object)),se=p(v,G,k,K),se&&g(v,G,k,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(se||a)&&(a=!1,_(v,P,k,G),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function d(v){return n.deleteVertexArray(v)}function u(v,P,k){const G=k.wireframe===!0;let K=i[v.id];K===void 0&&(K={},i[v.id]=K);let se=K[P.id];se===void 0&&(se={},K[P.id]=se);let X=se[G];return X===void 0&&(X=h(l()),se[G]=X),X}function h(v){const P=[],k=[],G=[];for(let K=0;K<t;K++)P[K]=0,k[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:G,object:v,attributes:{},index:null}}function p(v,P,k,G){const K=s.attributes,se=P.attributes;let X=0;const ue=k.getAttributes();for(const J in ue)if(ue[J].location>=0){const we=K[J];let Te=se[J];if(Te===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(Te=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(Te=v.instanceColor)),we===void 0||we.attribute!==Te||Te&&we.data!==Te.data)return!0;X++}return s.attributesNum!==X||s.index!==G}function g(v,P,k,G){const K={},se=P.attributes;let X=0;const ue=k.getAttributes();for(const J in ue)if(ue[J].location>=0){let we=se[J];we===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(we=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(we=v.instanceColor));const Te={};Te.attribute=we,we&&we.data&&(Te.data=we.data),K[J]=Te,X++}s.attributes=K,s.attributesNum=X,s.index=G}function x(){const v=s.newAttributes;for(let P=0,k=v.length;P<k;P++)v[P]=0}function m(v){f(v,0)}function f(v,P){const k=s.newAttributes,G=s.enabledAttributes,K=s.attributeDivisors;k[v]=1,G[v]===0&&(n.enableVertexAttribArray(v),G[v]=1),K[v]!==P&&(n.vertexAttribDivisor(v,P),K[v]=P)}function w(){const v=s.newAttributes,P=s.enabledAttributes;for(let k=0,G=P.length;k<G;k++)P[k]!==v[k]&&(n.disableVertexAttribArray(k),P[k]=0)}function M(v,P,k,G,K,se,X){X===!0?n.vertexAttribIPointer(v,P,k,K,se):n.vertexAttribPointer(v,P,k,G,K,se)}function _(v,P,k,G){x();const K=G.attributes,se=k.getAttributes(),X=P.defaultAttributeValues;for(const ue in se){const J=se[ue];if(J.location>=0){let be=K[ue];if(be===void 0&&(ue==="instanceMatrix"&&v.instanceMatrix&&(be=v.instanceMatrix),ue==="instanceColor"&&v.instanceColor&&(be=v.instanceColor)),be!==void 0){const we=be.normalized,Te=be.itemSize,ze=e.get(be);if(ze===void 0)continue;const tt=ze.buffer,D=ze.type,W=ze.bytesPerElement,z=D===n.INT||D===n.UNSIGNED_INT||be.gpuType===xc;if(be.isInterleavedBufferAttribute){const ne=be.data,xe=ne.stride,Y=be.offset;if(ne.isInstancedInterleavedBuffer){for(let me=0;me<J.locationSize;me++)f(J.location+me,ne.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let me=0;me<J.locationSize;me++)m(J.location+me);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let me=0;me<J.locationSize;me++)M(J.location+me,Te/J.locationSize,D,we,xe*W,(Y+Te/J.locationSize*me)*W,z)}else{if(be.isInstancedBufferAttribute){for(let ne=0;ne<J.locationSize;ne++)f(J.location+ne,be.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ne=0;ne<J.locationSize;ne++)m(J.location+ne);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let ne=0;ne<J.locationSize;ne++)M(J.location+ne,Te/J.locationSize,D,we,Te*W,Te/J.locationSize*ne*W,z)}}else if(X!==void 0){const we=X[ue];if(we!==void 0)switch(we.length){case 2:n.vertexAttrib2fv(J.location,we);break;case 3:n.vertexAttrib3fv(J.location,we);break;case 4:n.vertexAttrib4fv(J.location,we);break;default:n.vertexAttrib1fv(J.location,we)}}}}w()}function C(){L();for(const v in i){const P=i[v];for(const k in P){const G=P[k];for(const K in G)d(G[K].object),delete G[K];delete P[k]}delete i[v]}}function R(v){if(i[v.id]===void 0)return;const P=i[v.id];for(const k in P){const G=P[k];for(const K in G)d(G[K].object),delete G[K];delete P[k]}delete i[v.id]}function I(v){for(const P in i){const k=i[P];if(k[v.id]===void 0)continue;const G=k[v.id];for(const K in G)d(G[K].object),delete G[K];delete k[v.id]}}function L(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function hv(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,i,1)}function l(c,d,u,h){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],d[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==ui&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const L=I===qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ii&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ai&&!L)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:R}}function pv(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Bi,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||i!==0||r;return r=h,i=u.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{const w=s?0:i,M=w*4;let _=f.clippingState||null;l.value=_,_=d(g,h,M,p);for(let C=0;C!==M;++C)_[C]=t[C];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=p;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(w,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function mv(n){let e=new WeakMap;function t(a,o){return o===bl?a.mapping=es:o===Ml&&(a.mapping=ts),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===bl||o===Ml)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new O0(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Gr=4,Ld=[.125,.215,.35,.446,.526,.582],rr=20,Zo=new dh,Dd=new Nt;let Ko=null,Jo=0,Qo=0,el=!1;const nr=(1+Math.sqrt(5))/2,Or=1/nr,Nd=[new $(-nr,Or,0),new $(nr,Or,0),new $(-Or,0,nr),new $(Or,0,nr),new $(0,nr,-Or),new $(0,nr,Or),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)];class Ud{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ko,Jo,Qo),this._renderer.xr.enabled=el,e.scissorTest=!1,Ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:qs,format:ui,colorSpace:rs,depthBuffer:!1},r=Fd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gv(s)),this._blurMaterial=xv(s,e,t)}return r}_compileMaterial(e){const t=new Fn(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,i,r){const o=new ni(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(Dd),d.toneMapping=Vi,d.autoClear=!1;const p=new Cs({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),g=new Fn(new ls,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Dd),x=!0);for(let f=0;f<6;f++){const w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;Ra(r,w*M,f>2?M:0,M,M),d.setRenderTarget(r),x&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===es||e.mapping===ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Od());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Fn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ra(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Zo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Nd[(r-s-1)%Nd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new Fn(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*rr-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):rr;m>rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);const f=[];let w=0;for(let I=0;I<rr;++I){const L=I/x,E=Math.exp(-L*L/2);f.push(E),I===0?w+=E:I<m&&(w+=2*E)}for(let I=0;I<f.length;I++)f[I]=f[I]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;const _=this._sizeLods[r],C=3*_*(r>M-Gr?r-M+Gr:0),R=4*(this._cubeSize-_);Ra(t,C,R,3*_,2*_),l.setRenderTarget(t),l.render(u,Zo)}}function gv(n){const e=[],t=[],i=[];let r=n;const s=n-Gr+1+Ld.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Gr?l=Ld[a-n+Gr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),M=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let R=0;R<p;R++){const I=R%3*2/3-1,L=R>2?0:-1,E=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];w.set(E,x*g*R),M.set(h,m*g*R);const v=[R,R,R,R,R,R];_.set(v,f*g*R)}const C=new Hn;C.setAttribute("position",new gi(w,x)),C.setAttribute("uv",new gi(M,m)),C.setAttribute("faceIndex",new gi(_,f)),e.push(C),r>Gr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fd(n,e,t){const i=new mr(n,e,t);return i.texture.mapping=oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ra(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function xv(n,e,t){const i=new Float32Array(rr),r=new $(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Od(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function $d(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _v(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===bl||l===Ml,d=l===es||l===ts;if(c||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ud(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new Ud(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function vv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&kr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function bv(n,e,t,i){const r={},s=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(u){const h=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const w=p.array;x=p.version;for(let M=0,_=w.length;M<_;M+=3){const C=w[M+0],R=w[M+1],I=w[M+2];h.push(C,R,R,I,I,C)}}else if(g!==void 0){const w=g.array;x=g.version;for(let M=0,_=w.length/3-1;M<_;M+=3){const C=M+0,R=M+1,I=M+2;h.push(C,R,R,I,I,C)}}else return;const m=new(Wu(h)?Zu:ju)(h,1);m.version=x;const f=s.get(u);f&&e.remove(f),s.set(u,m)}function d(u){const h=s.get(u);if(h){const p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function Mv(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*a),t.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,h*a,g),t.update(p,i,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(h,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function yv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Sv(n,e,t){const i=new WeakMap,r=new Mn;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let v=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var p=v;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const I=new Float32Array(C*R*4*u),L=new qu(I,C,R,u);L.type=Ai,L.needsUpdate=!0;const E=_*4;for(let P=0;P<u;P++){const k=f[P],G=w[P],K=M[P],se=C*R*4*P;for(let X=0;X<k.count;X++){const ue=X*E;g===!0&&(r.fromBufferAttribute(k,X),I[se+ue+0]=r.x,I[se+ue+1]=r.y,I[se+ue+2]=r.z,I[se+ue+3]=0),x===!0&&(r.fromBufferAttribute(G,X),I[se+ue+4]=r.x,I[se+ue+5]=r.y,I[se+ue+6]=r.z,I[se+ue+7]=0),m===!0&&(r.fromBufferAttribute(K,X),I[se+ue+8]=r.x,I[se+ue+9]=r.y,I[se+ue+10]=r.z,I[se+ue+11]=K.itemSize===4?r.w:1)}}h={count:u,texture:L,size:new Le(C,R)},i.set(o,h),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Ev(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const hh=new Zn,kd=new eh(1,1),fh=new qu,ph=new M0,mh=new Qu,Bd=[],zd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function cs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Bd[r];if(s===void 0&&(s=new Float32Array(r),Bd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fo(n,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function Cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function Rv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),Ln(t,i)}}function Pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Gd.set(i),n.uniformMatrix3fv(this.addr,!1,Gd),Ln(t,i)}}function Iv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Hd.set(i),n.uniformMatrix4fv(this.addr,!1,Hd),Ln(t,i)}}function Lv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function Fv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function $v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function Bv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kd.compareFunction=Vu,s=kd):s=hh,t.setTexture2D(e||s,r)}function zv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ph,r)}function Hv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||mh,r)}function Gv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fh,r)}function Vv(n){switch(n){case 5126:return Tv;case 35664:return wv;case 35665:return Av;case 35666:return Cv;case 35674:return Rv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return $v;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(n,e){n.uniform1fv(this.addr,e)}function Xv(n,e){const t=cs(e,this.size,2);n.uniform2fv(this.addr,t)}function qv(n,e){const t=cs(e,this.size,3);n.uniform3fv(this.addr,t)}function Yv(n,e){const t=cs(e,this.size,4);n.uniform4fv(this.addr,t)}function jv(n,e){const t=cs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zv(n,e){const t=cs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kv(n,e){const t=cs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jv(n,e){n.uniform1iv(this.addr,e)}function Qv(n,e){n.uniform2iv(this.addr,e)}function eb(n,e){n.uniform3iv(this.addr,e)}function tb(n,e){n.uniform4iv(this.addr,e)}function nb(n,e){n.uniform1uiv(this.addr,e)}function ib(n,e){n.uniform2uiv(this.addr,e)}function rb(n,e){n.uniform3uiv(this.addr,e)}function sb(n,e){n.uniform4uiv(this.addr,e)}function ab(n,e,t){const i=this.cache,r=e.length,s=fo(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||hh,s[a])}function ob(n,e,t){const i=this.cache,r=e.length,s=fo(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ph,s[a])}function lb(n,e,t){const i=this.cache,r=e.length,s=fo(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||mh,s[a])}function cb(n,e,t){const i=this.cache,r=e.length,s=fo(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fh,s[a])}function db(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return jv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return Jv;case 35667:case 35671:return Qv;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return rb;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}class ub{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}}class hb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=db(t.type)}}class fb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function Wd(n,e){n.seq.push(e),n.map[e.id]=e}function pb(n,e,t){const i=n.name,r=i.length;for(tl.lastIndex=0;;){const s=tl.exec(i),a=tl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Wd(t,c===void 0?new ub(o,n,e):new hb(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new fb(o),Wd(t,u)),t=u}}}class za{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);pb(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Xd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const mb=37297;let gb=0;function xb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const qd=new _t;function _b(n){Ht._getMatrix(qd,Ht.workingColorSpace,n);const e=`mat3( ${qd.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(n)){case Za:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+xb(n.getShaderSource(e),a)}else return r}function vb(n,e){const t=_b(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bb(n,e){let t;switch(e){case qm:t="Linear";break;case Ym:t="Reinhard";break;case jm:t="Cineon";break;case Iu:t="ACESFilmic";break;case Km:t="AgX";break;case Jm:t="Neutral";break;case Zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pa=new $;function Mb(){Ht.getLuminanceCoefficients(Pa);const n=Pa.x.toFixed(4),e=Pa.y.toFixed(4),t=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Sb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Eb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Es(n){return n!==""}function jd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(n){return n.replace(Tb,Ab)}const wb=new Map;function Ab(n,e){let t=Et[e];if(t===void 0){const i=wb.get(e);if(i!==void 0)t=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return tc(t)}const Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(n){return n.replace(Cb,Rb)}function Rb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Ib(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ts:e="ENVMAP_MODE_REFRACTION";break}return e}function Db(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pu:e="ENVMAP_BLENDING_MULTIPLY";break;case Wm:e="ENVMAP_BLENDING_MIX";break;case Xm:e="ENVMAP_BLENDING_ADD";break}return e}function Nb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ub(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Pb(t),c=Ib(t),d=Lb(t),u=Db(t),h=Nb(t),p=yb(t),g=Sb(s),x=r.createProgram();let m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Es).join(`
`),f.length>0&&(f+=`
`)):(m=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),f=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Et.tonemapping_pars_fragment:"",t.toneMapping!==Vi?bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,vb("linearToOutputTexel",t.outputColorSpace),Mb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Es).join(`
`)),a=tc(a),a=jd(a,t),a=Zd(a,t),o=tc(o),o=jd(o,t),o=Zd(o,t),a=Kd(a),o=Kd(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=w+m+a,_=w+f+o,C=Xd(r,r.VERTEX_SHADER,M),R=Xd(r,r.FRAGMENT_SHADER,_);r.attachShader(x,C),r.attachShader(x,R),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(P){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(x).trim(),G=r.getShaderInfoLog(C).trim(),K=r.getShaderInfoLog(R).trim();let se=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,C,R);else{const ue=Yd(r,C,"vertex"),J=Yd(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ue+`
`+J)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||K==="")&&(X=!1);X&&(P.diagnostics={runnable:se,programLog:k,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:f}})}r.deleteShader(C),r.deleteShader(R),L=new za(r,x),E=Eb(r,x)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,mb)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=R,this}let Fb=0;class Ob{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $b(e),t.set(e,i)),i}}class $b{constructor(e){this.id=Fb++,this.code=e,this.usedTimes=0}}function kb(n,e,t,i,r,s,a){const o=new Sc,l=new Ob,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,v,P,k,G){const K=k.fog,se=G.geometry,X=E.isMeshStandardMaterial?k.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),J=ue&&ue.mapping===oo?ue.image.height:null,be=g[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const we=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Te=we!==void 0?we.length:0;let ze=0;se.morphAttributes.position!==void 0&&(ze=1),se.morphAttributes.normal!==void 0&&(ze=2),se.morphAttributes.color!==void 0&&(ze=3);let tt,D,W,z;if(be){const bt=fi[be];tt=bt.vertexShader,D=bt.fragmentShader}else tt=E.vertexShader,D=E.fragmentShader,l.update(E),W=l.getVertexShaderID(E),z=l.getFragmentShaderID(E);const ne=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Y=G.isInstancedMesh===!0,me=G.isBatchedMesh===!0,te=!!E.map,O=!!E.matcap,q=!!ue,T=!!E.aoMap,ge=!!E.lightMap,oe=!!E.bumpMap,ve=!!E.normalMap,re=!!E.displacementMap,Ae=!!E.emissiveMap,pe=!!E.metalnessMap,A=!!E.roughnessMap,b=E.anisotropy>0,H=E.clearcoat>0,le=E.dispersion>0,ie=E.iridescence>0,ae=E.sheen>0,Ie=E.transmission>0,V=b&&!!E.anisotropyMap,Q=H&&!!E.clearcoatMap,Ee=H&&!!E.clearcoatNormalMap,fe=H&&!!E.clearcoatRoughnessMap,ye=ie&&!!E.iridescenceMap,$e=ie&&!!E.iridescenceThicknessMap,je=ae&&!!E.sheenColorMap,Be=ae&&!!E.sheenRoughnessMap,ht=!!E.specularMap,nt=!!E.specularColorMap,Rt=!!E.specularIntensityMap,F=Ie&&!!E.transmissionMap,De=Ie&&!!E.thicknessMap,ce=!!E.gradientMap,he=!!E.alphaMap,Fe=E.alphaTest>0,Ue=!!E.alphaHash,it=!!E.extensions;let Dt=Vi;E.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Dt=n.toneMapping);const Kt={shaderID:be,shaderType:E.type,shaderName:E.name,vertexShader:tt,fragmentShader:D,defines:E.defines,customVertexShaderID:W,customFragmentShaderID:z,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:me,batchingColor:me&&G._colorsTexture!==null,instancing:Y,instancingColor:Y&&G.instanceColor!==null,instancingMorph:Y&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:rs,alphaToCoverage:!!E.alphaToCoverage,map:te,matcap:O,envMap:q,envMapMode:q&&ue.mapping,envMapCubeUVHeight:J,aoMap:T,lightMap:ge,bumpMap:oe,normalMap:ve,displacementMap:h&&re,emissiveMap:Ae,normalMapObjectSpace:ve&&E.normalMapType===n0,normalMapTangentSpace:ve&&E.normalMapType===Gu,metalnessMap:pe,roughnessMap:A,anisotropy:b,anisotropyMap:V,clearcoat:H,clearcoatMap:Q,clearcoatNormalMap:Ee,clearcoatRoughnessMap:fe,dispersion:le,iridescence:ie,iridescenceMap:ye,iridescenceThicknessMap:$e,sheen:ae,sheenColorMap:je,sheenRoughnessMap:Be,specularMap:ht,specularColorMap:nt,specularIntensityMap:Rt,transmission:Ie,transmissionMap:F,thicknessMap:De,gradientMap:ce,opaque:E.transparent===!1&&E.blending===qr&&E.alphaToCoverage===!1,alphaMap:he,alphaTest:Fe,alphaHash:Ue,combine:E.combine,mapUv:te&&x(E.map.channel),aoMapUv:T&&x(E.aoMap.channel),lightMapUv:ge&&x(E.lightMap.channel),bumpMapUv:oe&&x(E.bumpMap.channel),normalMapUv:ve&&x(E.normalMap.channel),displacementMapUv:re&&x(E.displacementMap.channel),emissiveMapUv:Ae&&x(E.emissiveMap.channel),metalnessMapUv:pe&&x(E.metalnessMap.channel),roughnessMapUv:A&&x(E.roughnessMap.channel),anisotropyMapUv:V&&x(E.anisotropyMap.channel),clearcoatMapUv:Q&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:je&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(E.sheenRoughnessMap.channel),specularMapUv:ht&&x(E.specularMap.channel),specularColorMapUv:nt&&x(E.specularColorMap.channel),specularIntensityMapUv:Rt&&x(E.specularIntensityMap.channel),transmissionMapUv:F&&x(E.transmissionMap.channel),thicknessMapUv:De&&x(E.thicknessMap.channel),alphaMapUv:he&&x(E.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(ve||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!se.attributes.uv&&(te||he),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xe,skinning:G.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:ze,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dt,decodeVideoTexture:te&&E.map.isVideoTexture===!0&&Ht.getTransfer(E.map.colorSpace)===jt,decodeVideoTextureEmissive:Ae&&E.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(E.emissiveMap.colorSpace)===jt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===di,flipSided:E.side===jn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:it&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&E.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function f(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)v.push(P),v.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(w(v,E),M(v,E),v.push(n.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function w(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function M(E,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),E.push(o.mask)}function _(E){const v=g[E.type];let P;if(v){const k=fi[v];P=D0.clone(k.uniforms)}else P=E.uniforms;return P}function C(E,v){let P;for(let k=0,G=d.length;k<G;k++){const K=d[k];if(K.cacheKey===v){P=K,++P.usedTimes;break}}return P===void 0&&(P=new Ub(n,v,E,s),d.push(P)),P}function R(E){if(--E.usedTimes===0){const v=d.indexOf(E);d[v]=d[d.length-1],d.pop(),E.destroy()}}function I(E){l.remove(E)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:C,releaseProgram:R,releaseShaderCache:I,programs:d,dispose:L}}function Bb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function zb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function eu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,h,p,g,x,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,h,p,g,x,m){const f=a(u,h,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,h,p,g,x,m){const f=a(u,h,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,h){t.length>1&&t.sort(u||zb),i.length>1&&i.sort(h||Qd),r.length>1&&r.sort(h||Qd)}function d(){for(let u=e,h=n.length;u<h;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Hb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new eu,n.set(i,[a])):r>=s.length?(a=new eu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Nt};break;case"SpotLight":t={position:new $,direction:new $,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function Vb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Wb=0;function Xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qb(n){const e=new Gb,t=Vb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);const r=new $,s=new un,a=new un;function o(c){let d=0,u=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,M=0,_=0,C=0,R=0,I=0;c.sort(Xb);for(let E=0,v=c.length;E<v;E++){const P=c[E],k=P.color,G=P.intensity,K=P.distance,se=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=k.r*G,u+=k.g*G,h+=k.b*G;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],G);I++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ue=P.shadow,J=t.get(P);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=se,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=X,p++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(G),X.distance=K,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;const ue=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,ue.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=ue.matrix,P.castShadow){const J=t.get(P);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=se,_++}x++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(k).multiplyScalar(G),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=X,m++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const ue=P.shadow,J=t.get(P);J.shadowIntensity=ue.intensity,J.shadowBias=ue.bias,J.shadowNormalBias=ue.normalBias,J.shadowRadius=ue.radius,J.shadowMapSize=ue.mapSize,J.shadowCameraNear=ue.camera.near,J.shadowCameraFar=ue.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=X,g++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(G),X.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[f]=X,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==C||L.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=C,L.numLightProbes=I,i.version=Wb++)}function l(c,d){let u=0,h=0,p=0,g=0,x=0;const m=d.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const M=c[f];if(M.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=i.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function tu(n){const e=new qb(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Yb(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new tu(n),e.set(r,[o])):s>=a.length?(o=new tu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Kb(n,e,t){let i=new Ec;const r=new Le,s=new Le,a=new Mn,o=new bg({depthPacking:t0}),l=new Mg,c={},d=t.maxTextureSize,u={[Wi]:jn,[jn]:Wi,[di]:di},h=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:jb,fragmentShader:Zb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Hn;g.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Fn(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let f=this.type;this.render=function(R,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const E=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Gi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=f!==Ti&&this.type===Ti,K=f===Ti&&this.type!==Ti;for(let se=0,X=R.length;se<X;se++){const ue=R[se],J=ue.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);const be=J.getFrameExtents();if(r.multiply(be),s.copy(J.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/be.x),r.x=s.x*be.x,J.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/be.y),r.y=s.y*be.y,J.mapSize.y=s.y)),J.map===null||G===!0||K===!0){const Te=this.type!==Ti?{minFilter:hi,magFilter:hi}:{};J.map!==null&&J.map.dispose(),J.map=new mr(r.x,r.y,Te),J.map.texture.name=ue.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const we=J.getViewportCount();for(let Te=0;Te<we;Te++){const ze=J.getViewport(Te);a.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),k.viewport(a),J.updateMatrices(ue,Te),i=J.getFrustum(),_(I,L,J.camera,ue,this.type)}J.isPointLightShadow!==!0&&this.type===Ti&&w(J,L),J.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(E,v,P)};function w(R,I){const L=e.update(x);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new mr(r.x,r.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(I,null,L,h,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(I,null,L,p,x,null)}function M(R,I,L,E){let v=null;const P=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)v=P;else if(v=L.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const k=v.uuid,G=I.uuid;let K=c[k];K===void 0&&(K={},c[k]=K);let se=K[G];se===void 0&&(se=v.clone(),K[G]=se,I.addEventListener("dispose",C)),v=se}if(v.visible=I.visible,v.wireframe=I.wireframe,E===Ti?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=n.properties.get(v);k.light=L}return v}function _(R,I,L,E,v){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Ti)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const G=e.update(R),K=R.material;if(Array.isArray(K)){const se=G.groups;for(let X=0,ue=se.length;X<ue;X++){const J=se[X],be=K[J.materialIndex];if(be&&be.visible){const we=M(R,be,E,v);R.onBeforeShadow(n,R,I,L,G,we,J),n.renderBufferDirect(L,null,G,we,R,J),R.onAfterShadow(n,R,I,L,G,we,J)}}}else if(K.visible){const se=M(R,K,E,v);R.onBeforeShadow(n,R,I,L,G,se,null),n.renderBufferDirect(L,null,G,se,R,null),R.onAfterShadow(n,R,I,L,G,se,null)}}const k=R.children;for(let G=0,K=k.length;G<K;G++)_(k[G],I,L,E,v)}function C(R){R.target.removeEventListener("dispose",C);for(const L in c){const E=c[L],v=R.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const Jb={[fl]:pl,[ml]:_l,[gl]:vl,[Qr]:xl,[pl]:fl,[_l]:ml,[vl]:gl,[xl]:Qr};function Qb(n,e){function t(){let F=!1;const De=new Mn;let ce=null;const he=new Mn(0,0,0,0);return{setMask:function(Fe){ce!==Fe&&!F&&(n.colorMask(Fe,Fe,Fe,Fe),ce=Fe)},setLocked:function(Fe){F=Fe},setClear:function(Fe,Ue,it,Dt,Kt){Kt===!0&&(Fe*=Dt,Ue*=Dt,it*=Dt),De.set(Fe,Ue,it,Dt),he.equals(De)===!1&&(n.clearColor(Fe,Ue,it,Dt),he.copy(De))},reset:function(){F=!1,ce=null,he.set(-1,0,0,0)}}}function i(){let F=!1,De=!1,ce=null,he=null,Fe=null;return{setReversed:function(Ue){if(De!==Ue){const it=e.get("EXT_clip_control");De?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);const Dt=Fe;Fe=null,this.setClear(Dt)}De=Ue},getReversed:function(){return De},setTest:function(Ue){Ue?ne(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Ue){ce!==Ue&&!F&&(n.depthMask(Ue),ce=Ue)},setFunc:function(Ue){if(De&&(Ue=Jb[Ue]),he!==Ue){switch(Ue){case fl:n.depthFunc(n.NEVER);break;case pl:n.depthFunc(n.ALWAYS);break;case ml:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case gl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case _l:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Ue}},setLocked:function(Ue){F=Ue},setClear:function(Ue){Fe!==Ue&&(De&&(Ue=1-Ue),n.clearDepth(Ue),Fe=Ue)},reset:function(){F=!1,ce=null,he=null,Fe=null,De=!1}}}function r(){let F=!1,De=null,ce=null,he=null,Fe=null,Ue=null,it=null,Dt=null,Kt=null;return{setTest:function(bt){F||(bt?ne(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(bt){De!==bt&&!F&&(n.stencilMask(bt),De=bt)},setFunc:function(bt,Ce,xt){(ce!==bt||he!==Ce||Fe!==xt)&&(n.stencilFunc(bt,Ce,xt),ce=bt,he=Ce,Fe=xt)},setOp:function(bt,Ce,xt){(Ue!==bt||it!==Ce||Dt!==xt)&&(n.stencilOp(bt,Ce,xt),Ue=bt,it=Ce,Dt=xt)},setLocked:function(bt){F=bt},setClear:function(bt){Kt!==bt&&(n.clearStencil(bt),Kt=bt)},reset:function(){F=!1,De=null,ce=null,he=null,Fe=null,Ue=null,it=null,Dt=null,Kt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,M=null,_=null,C=null,R=null,I=new Nt(0,0,0),L=0,E=!1,v=null,P=null,k=null,G=null,K=null;const se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ue=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ue>=1):J.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ue>=2);let be=null,we={};const Te=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),tt=new Mn().fromArray(Te),D=new Mn().fromArray(ze);function W(F,De,ce,he){const Fe=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(F,Ue),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<ce;it++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(De,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(De+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return Ue}const z={};z[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(Qr),oe(!1),ve(Wc),ne(n.CULL_FACE),T(Gi);function ne(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function xe(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function Y(F,De){return u[F]!==De?(n.bindFramebuffer(F,De),u[F]=De,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=De),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=De),!0):!1}function me(F,De){let ce=p,he=!1;if(F){ce=h.get(De),ce===void 0&&(ce=[],h.set(De,ce));const Fe=F.textures;if(ce.length!==Fe.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,it=Fe.length;Ue<it;Ue++)ce[Ue]=n.COLOR_ATTACHMENT0+Ue;ce.length=Fe.length,he=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,he=!0);he&&n.drawBuffers(ce)}function te(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const O={[ir]:n.FUNC_ADD,[Cm]:n.FUNC_SUBTRACT,[Rm]:n.FUNC_REVERSE_SUBTRACT};O[Pm]=n.MIN,O[Im]=n.MAX;const q={[Lm]:n.ZERO,[Dm]:n.ONE,[Nm]:n.SRC_COLOR,[ul]:n.SRC_ALPHA,[Bm]:n.SRC_ALPHA_SATURATE,[$m]:n.DST_COLOR,[Fm]:n.DST_ALPHA,[Um]:n.ONE_MINUS_SRC_COLOR,[hl]:n.ONE_MINUS_SRC_ALPHA,[km]:n.ONE_MINUS_DST_COLOR,[Om]:n.ONE_MINUS_DST_ALPHA,[zm]:n.CONSTANT_COLOR,[Hm]:n.ONE_MINUS_CONSTANT_COLOR,[Gm]:n.CONSTANT_ALPHA,[Vm]:n.ONE_MINUS_CONSTANT_ALPHA};function T(F,De,ce,he,Fe,Ue,it,Dt,Kt,bt){if(F===Gi){x===!0&&(xe(n.BLEND),x=!1);return}if(x===!1&&(ne(n.BLEND),x=!0),F!==Am){if(F!==m||bt!==E){if((f!==ir||_!==ir)&&(n.blendEquation(n.FUNC_ADD),f=ir,_=ir),bt)switch(F){case qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,M=null,C=null,R=null,I.set(0,0,0),L=0,m=F,E=bt}return}Fe=Fe||De,Ue=Ue||ce,it=it||he,(De!==f||Fe!==_)&&(n.blendEquationSeparate(O[De],O[Fe]),f=De,_=Fe),(ce!==w||he!==M||Ue!==C||it!==R)&&(n.blendFuncSeparate(q[ce],q[he],q[Ue],q[it]),w=ce,M=he,C=Ue,R=it),(Dt.equals(I)===!1||Kt!==L)&&(n.blendColor(Dt.r,Dt.g,Dt.b,Kt),I.copy(Dt),L=Kt),m=F,E=!1}function ge(F,De){F.side===di?xe(n.CULL_FACE):ne(n.CULL_FACE);let ce=F.side===jn;De&&(ce=!ce),oe(ce),F.blending===qr&&F.transparent===!1?T(Gi):T(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const he=F.stencilWrite;o.setTest(he),he&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function ve(F){F!==Em?(ne(n.CULL_FACE),F!==P&&(F===Wc?n.cullFace(n.BACK):F===Tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),P=F}function re(F){F!==k&&(X&&n.lineWidth(F),k=F)}function Ae(F,De,ce){F?(ne(n.POLYGON_OFFSET_FILL),(G!==De||K!==ce)&&(n.polygonOffset(De,ce),G=De,K=ce)):xe(n.POLYGON_OFFSET_FILL)}function pe(F){F?ne(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function A(F){F===void 0&&(F=n.TEXTURE0+se-1),be!==F&&(n.activeTexture(F),be=F)}function b(F,De,ce){ce===void 0&&(be===null?ce=n.TEXTURE0+se-1:ce=be);let he=we[ce];he===void 0&&(he={type:void 0,texture:void 0},we[ce]=he),(he.type!==F||he.texture!==De)&&(be!==ce&&(n.activeTexture(ce),be=ce),n.bindTexture(F,De||z[F]),he.type=F,he.texture=De)}function H(){const F=we[be];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $e(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function je(F){tt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),tt.copy(F))}function Be(F){D.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),D.copy(F))}function ht(F,De){let ce=c.get(De);ce===void 0&&(ce=new WeakMap,c.set(De,ce));let he=ce.get(F);he===void 0&&(he=n.getUniformBlockIndex(De,F.name),ce.set(F,he))}function nt(F,De){const he=c.get(De).get(F);l.get(De)!==he&&(n.uniformBlockBinding(De,he,F.__bindingPointIndex),l.set(De,he))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},be=null,we={},u={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,M=null,_=null,C=null,R=null,I=new Nt(0,0,0),L=0,E=!1,v=null,P=null,k=null,G=null,K=null,tt.set(0,0,n.canvas.width,n.canvas.height),D.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:xe,bindFramebuffer:Y,drawBuffers:me,useProgram:te,setBlending:T,setMaterial:ge,setFlipSided:oe,setCullFace:ve,setLineWidth:re,setPolygonOffset:Ae,setScissorTest:pe,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:le,compressedTexImage3D:ie,texImage2D:ye,texImage3D:$e,updateUBOMapping:ht,uniformBlockBinding:nt,texStorage2D:Ee,texStorage3D:fe,texSubImage2D:ae,texSubImage3D:Ie,compressedTexSubImage2D:V,compressedTexSubImage3D:Q,scissor:je,viewport:Be,reset:Rt}}function e1(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,d=new WeakMap;let u;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):Ja("canvas")}function x(A,b,H){let le=1;const ie=pe(A);if((ie.width>H||ie.height>H)&&(le=H/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ae=Math.floor(le*ie.width),Ie=Math.floor(le*ie.height);u===void 0&&(u=g(ae,Ie));const V=b?g(ae,Ie):u;return V.width=ae,V.height=Ie,V.getContext("2d").drawImage(A,0,0,ae,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ae+"x"+Ie+")."),V}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,b,H,le,ie=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ae=b;if(b===n.RED&&(H===n.FLOAT&&(ae=n.R32F),H===n.HALF_FLOAT&&(ae=n.R16F),H===n.UNSIGNED_BYTE&&(ae=n.R8)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.R8UI),H===n.UNSIGNED_SHORT&&(ae=n.R16UI),H===n.UNSIGNED_INT&&(ae=n.R32UI),H===n.BYTE&&(ae=n.R8I),H===n.SHORT&&(ae=n.R16I),H===n.INT&&(ae=n.R32I)),b===n.RG&&(H===n.FLOAT&&(ae=n.RG32F),H===n.HALF_FLOAT&&(ae=n.RG16F),H===n.UNSIGNED_BYTE&&(ae=n.RG8)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.RG8UI),H===n.UNSIGNED_SHORT&&(ae=n.RG16UI),H===n.UNSIGNED_INT&&(ae=n.RG32UI),H===n.BYTE&&(ae=n.RG8I),H===n.SHORT&&(ae=n.RG16I),H===n.INT&&(ae=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),H===n.UNSIGNED_INT&&(ae=n.RGB32UI),H===n.BYTE&&(ae=n.RGB8I),H===n.SHORT&&(ae=n.RGB16I),H===n.INT&&(ae=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),H===n.UNSIGNED_INT&&(ae=n.RGBA32UI),H===n.BYTE&&(ae=n.RGBA8I),H===n.SHORT&&(ae=n.RGBA16I),H===n.INT&&(ae=n.RGBA32I)),b===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),b===n.RGBA){const Ie=ie?Za:Ht.getTransfer(le);H===n.FLOAT&&(ae=n.RGBA32F),H===n.HALF_FLOAT&&(ae=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ae=Ie===jt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(A,b){let H;return A?b===null||b===pr||b===ns?H=n.DEPTH24_STENCIL8:b===Ai?H=n.DEPTH32F_STENCIL8:b===ks&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===pr||b===ns?H=n.DEPTH_COMPONENT24:b===Ai?H=n.DEPTH_COMPONENT32F:b===ks&&(H=n.DEPTH_COMPONENT16),H}function C(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==hi&&A.minFilter!==mi?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function R(A){const b=A.target;b.removeEventListener("dispose",R),L(b),b.isVideoTexture&&d.delete(b)}function I(A){const b=A.target;b.removeEventListener("dispose",I),v(b)}function L(A){const b=i.get(A);if(b.__webglInit===void 0)return;const H=A.source,le=h.get(H);if(le){const ie=le[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(A),Object.keys(le).length===0&&h.delete(H)}i.remove(A)}function E(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const H=A.source,le=h.get(H);delete le[b.__cacheKey],a.memory.textures--}function v(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let ie=0;ie<b.__webglFramebuffer[le].length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[le][ie]);else n.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)n.deleteFramebuffer(b.__webglFramebuffer[le]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let le=0,ie=H.length;le<ie;le++){const ae=i.get(H[le]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(H[le])}i.remove(A)}let P=0;function k(){P=0}function G(){const A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function K(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function se(A,b){const H=i.get(A);if(A.isVideoTexture&&re(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const le=A.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(H,A,b);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function X(A,b){const H=i.get(A);if(A.version>0&&H.__version!==A.version){D(H,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function ue(A,b){const H=i.get(A);if(A.version>0&&H.__version!==A.version){D(H,A,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function J(A,b){const H=i.get(A);if(A.version>0&&H.__version!==A.version){W(H,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}const be={[yl]:n.REPEAT,[lr]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},we={[hi]:n.NEAREST,[Qm]:n.NEAREST_MIPMAP_NEAREST,[na]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[Mo]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},Te={[i0]:n.NEVER,[c0]:n.ALWAYS,[r0]:n.LESS,[Vu]:n.LEQUAL,[s0]:n.EQUAL,[l0]:n.GEQUAL,[a0]:n.GREATER,[o0]:n.NOTEQUAL};function ze(A,b){if(b.type===Ai&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mi||b.magFilter===Mo||b.magFilter===na||b.magFilter===cr||b.minFilter===mi||b.minFilter===Mo||b.minFilter===na||b.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,be[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,be[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,be[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,we[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,we[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hi||b.minFilter!==na&&b.minFilter!==cr||b.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function tt(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",R));const le=b.source;let ie=h.get(le);ie===void 0&&(ie={},h.set(le,ie));const ae=K(b);if(ae!==A.__cacheKey){ie[ae]===void 0&&(ie[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[ae].usedTimes++;const Ie=ie[A.__cacheKey];Ie!==void 0&&(ie[A.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(b)),A.__cacheKey=ae,A.__webglTexture=ie[ae].texture}return H}function D(A,b,H){let le=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=n.TEXTURE_3D);const ie=tt(A,b),ae=b.source;t.bindTexture(le,A.__webglTexture,n.TEXTURE0+H);const Ie=i.get(ae);if(ae.version!==Ie.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);const V=Ht.getPrimaries(Ht.workingColorSpace),Q=b.colorSpace===Hi?null:Ht.getPrimaries(b.colorSpace),Ee=b.colorSpace===Hi||V===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let fe=x(b.image,!1,r.maxTextureSize);fe=Ae(b,fe);const ye=s.convert(b.format,b.colorSpace),$e=s.convert(b.type);let je=M(b.internalFormat,ye,$e,b.colorSpace,b.isVideoTexture);ze(le,b);let Be;const ht=b.mipmaps,nt=b.isVideoTexture!==!0,Rt=Ie.__version===void 0||ie===!0,F=ae.dataReady,De=C(b,fe);if(b.isDepthTexture)je=_(b.format===is,b.type),Rt&&(nt?t.texStorage2D(n.TEXTURE_2D,1,je,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,je,fe.width,fe.height,0,ye,$e,null));else if(b.isDataTexture)if(ht.length>0){nt&&Rt&&t.texStorage2D(n.TEXTURE_2D,De,je,ht[0].width,ht[0].height);for(let ce=0,he=ht.length;ce<he;ce++)Be=ht[ce],nt?F&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Be.width,Be.height,ye,$e,Be.data):t.texImage2D(n.TEXTURE_2D,ce,je,Be.width,Be.height,0,ye,$e,Be.data);b.generateMipmaps=!1}else nt?(Rt&&t.texStorage2D(n.TEXTURE_2D,De,je,fe.width,fe.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe.width,fe.height,ye,$e,fe.data)):t.texImage2D(n.TEXTURE_2D,0,je,fe.width,fe.height,0,ye,$e,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){nt&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,je,ht[0].width,ht[0].height,fe.depth);for(let ce=0,he=ht.length;ce<he;ce++)if(Be=ht[ce],b.format!==ui)if(ye!==null)if(nt){if(F)if(b.layerUpdates.size>0){const Fe=Id(Be.width,Be.height,b.format,b.type);for(const Ue of b.layerUpdates){const it=Be.data.subarray(Ue*Fe/Be.data.BYTES_PER_ELEMENT,(Ue+1)*Fe/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Ue,Be.width,Be.height,1,ye,it)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Be.width,Be.height,fe.depth,ye,Be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,je,Be.width,Be.height,fe.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Be.width,Be.height,fe.depth,ye,$e,Be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,je,Be.width,Be.height,fe.depth,0,ye,$e,Be.data)}else{nt&&Rt&&t.texStorage2D(n.TEXTURE_2D,De,je,ht[0].width,ht[0].height);for(let ce=0,he=ht.length;ce<he;ce++)Be=ht[ce],b.format!==ui?ye!==null?nt?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Be.width,Be.height,ye,Be.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,je,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?F&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Be.width,Be.height,ye,$e,Be.data):t.texImage2D(n.TEXTURE_2D,ce,je,Be.width,Be.height,0,ye,$e,Be.data)}else if(b.isDataArrayTexture)if(nt){if(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,je,fe.width,fe.height,fe.depth),F)if(b.layerUpdates.size>0){const ce=Id(fe.width,fe.height,b.format,b.type);for(const he of b.layerUpdates){const Fe=fe.data.subarray(he*ce/fe.data.BYTES_PER_ELEMENT,(he+1)*ce/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,fe.width,fe.height,1,ye,$e,Fe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ye,$e,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,fe.width,fe.height,fe.depth,0,ye,$e,fe.data);else if(b.isData3DTexture)nt?(Rt&&t.texStorage3D(n.TEXTURE_3D,De,je,fe.width,fe.height,fe.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ye,$e,fe.data)):t.texImage3D(n.TEXTURE_3D,0,je,fe.width,fe.height,fe.depth,0,ye,$e,fe.data);else if(b.isFramebufferTexture){if(Rt)if(nt)t.texStorage2D(n.TEXTURE_2D,De,je,fe.width,fe.height);else{let ce=fe.width,he=fe.height;for(let Fe=0;Fe<De;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,je,ce,he,0,ye,$e,null),ce>>=1,he>>=1}}else if(ht.length>0){if(nt&&Rt){const ce=pe(ht[0]);t.texStorage2D(n.TEXTURE_2D,De,je,ce.width,ce.height)}for(let ce=0,he=ht.length;ce<he;ce++)Be=ht[ce],nt?F&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ye,$e,Be):t.texImage2D(n.TEXTURE_2D,ce,je,ye,$e,Be);b.generateMipmaps=!1}else if(nt){if(Rt){const ce=pe(fe);t.texStorage2D(n.TEXTURE_2D,De,je,ce.width,ce.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,$e,fe)}else t.texImage2D(n.TEXTURE_2D,0,je,ye,$e,fe);m(b)&&f(le),Ie.__version=ae.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function W(A,b,H){if(b.image.length!==6)return;const le=tt(A,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);const ae=i.get(ie);if(ie.version!==ae.__version||le===!0){t.activeTexture(n.TEXTURE0+H);const Ie=Ht.getPrimaries(Ht.workingColorSpace),V=b.colorSpace===Hi?null:Ht.getPrimaries(b.colorSpace),Q=b.colorSpace===Hi||Ie===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,fe=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let he=0;he<6;he++)!Ee&&!fe?ye[he]=x(b.image[he],!0,r.maxCubemapSize):ye[he]=fe?b.image[he].image:b.image[he],ye[he]=Ae(b,ye[he]);const $e=ye[0],je=s.convert(b.format,b.colorSpace),Be=s.convert(b.type),ht=M(b.internalFormat,je,Be,b.colorSpace),nt=b.isVideoTexture!==!0,Rt=ae.__version===void 0||le===!0,F=ie.dataReady;let De=C(b,$e);ze(n.TEXTURE_CUBE_MAP,b);let ce;if(Ee){nt&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ht,$e.width,$e.height);for(let he=0;he<6;he++){ce=ye[he].mipmaps;for(let Fe=0;Fe<ce.length;Fe++){const Ue=ce[Fe];b.format!==ui?je!==null?nt?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Ue.width,Ue.height,je,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,ht,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Ue.width,Ue.height,je,Be,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,ht,Ue.width,Ue.height,0,je,Be,Ue.data)}}}else{if(ce=b.mipmaps,nt&&Rt){ce.length>0&&De++;const he=pe(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ht,he.width,he.height)}for(let he=0;he<6;he++)if(fe){nt?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ye[he].width,ye[he].height,je,Be,ye[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,ye[he].width,ye[he].height,0,je,Be,ye[he].data);for(let Fe=0;Fe<ce.length;Fe++){const it=ce[Fe].image[he].image;nt?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,it.width,it.height,je,Be,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,ht,it.width,it.height,0,je,Be,it.data)}}else{nt?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,je,Be,ye[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,je,Be,ye[he]);for(let Fe=0;Fe<ce.length;Fe++){const Ue=ce[Fe];nt?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,je,Be,Ue.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,ht,je,Be,Ue.image[he])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),ae.__version=ie.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function z(A,b,H,le,ie,ae){const Ie=s.convert(H.format,H.colorSpace),V=s.convert(H.type),Q=M(H.internalFormat,Ie,V,H.colorSpace),Ee=i.get(b),fe=i.get(H);if(fe.__renderTarget=b,!Ee.__hasExternalTextures){const ye=Math.max(1,b.width>>ae),$e=Math.max(1,b.height>>ae);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ae,Q,ye,$e,b.depth,0,Ie,V,null):t.texImage2D(ie,ae,Q,ye,$e,0,Ie,V,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ve(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,fe.__webglTexture,0,oe(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,fe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(A,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const le=b.depthTexture,ie=le&&le.isDepthTexture?le.type:null,ae=_(b.stencilBuffer,ie),Ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=oe(b);ve(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,V,ae,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,V,ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,A)}else{const le=b.textures;for(let ie=0;ie<le.length;ie++){const ae=le[ie],Ie=s.convert(ae.format,ae.colorSpace),V=s.convert(ae.type),Q=M(ae.internalFormat,Ie,V,ae.colorSpace),Ee=oe(b);H&&ve(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Q,b.width,b.height):ve(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=i.get(b.depthTexture);le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),se(b.depthTexture,0);const ie=le.__webglTexture,ae=oe(b);if(b.depthTexture.format===Yr)ve(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(b.depthTexture.format===is)ve(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Y(A){const b=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const le=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=le}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");xe(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=n.createRenderbuffer(),ne(b.__webglDepthbuffer[le],A,!1);else{const ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ne(b.__webglDepthbuffer,A,!1);else{const le=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(A,b,H){const le=i.get(A);b!==void 0&&z(le.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Y(A)}function te(A){const b=A.texture,H=i.get(A),le=i.get(b);A.addEventListener("dispose",I);const ie=A.textures,ae=A.isWebGLCubeRenderTarget===!0,Ie=ie.length>1;if(Ie||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=b.version,a.memory.textures++),ae){H.__webglFramebuffer=[];for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[V]=[];for(let Q=0;Q<b.mipmaps.length;Q++)H.__webglFramebuffer[V][Q]=n.createFramebuffer()}else H.__webglFramebuffer[V]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let V=0;V<b.mipmaps.length;V++)H.__webglFramebuffer[V]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let V=0,Q=ie.length;V<Q;V++){const Ee=i.get(ie[V]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let V=0;V<ie.length;V++){const Q=ie[V];H.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[V]);const Ee=s.convert(Q.format,Q.colorSpace),fe=s.convert(Q.type),ye=M(Q.internalFormat,Ee,fe,Q.colorSpace,A.isXRRenderTarget===!0),$e=oe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,ye,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,H.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),ze(n.TEXTURE_CUBE_MAP,b);for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)z(H.__webglFramebuffer[V][Q],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q);else z(H.__webglFramebuffer[V],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);m(b)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let V=0,Q=ie.length;V<Q;V++){const Ee=ie[V],fe=i.get(Ee);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture),ze(n.TEXTURE_2D,Ee),z(H.__webglFramebuffer,A,Ee,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,0),m(Ee)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let V=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(V=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,le.__webglTexture),ze(V,b),b.mipmaps&&b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)z(H.__webglFramebuffer[Q],A,b,n.COLOR_ATTACHMENT0,V,Q);else z(H.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,V,0);m(b)&&f(V),t.unbindTexture()}A.depthBuffer&&Y(A)}function O(A){const b=A.textures;for(let H=0,le=b.length;H<le;H++){const ie=b[H];if(m(ie)){const ae=w(A),Ie=i.get(ie).__webglTexture;t.bindTexture(ae,Ie),f(ae),t.unbindTexture()}}}const q=[],T=[];function ge(A){if(A.samples>0){if(ve(A)===!1){const b=A.textures,H=A.width,le=A.height;let ie=n.COLOR_BUFFER_BIT;const ae=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(A),V=b.length>1;if(V)for(let Q=0;Q<b.length;Q++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Q=0;Q<b.length;Q++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Q]);const Ee=i.get(b[Q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,H,le,0,0,H,le,ie,n.NEAREST),l===!0&&(q.length=0,T.length=0,q.push(n.COLOR_ATTACHMENT0+Q),A.depthBuffer&&A.resolveDepthBuffer===!1&&(q.push(ae),T.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let Q=0;Q<b.length;Q++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Q]);const Ee=i.get(b[Q]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function oe(A){return Math.min(r.maxSamples,A.samples)}function ve(A){const b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function re(A){const b=a.render.frame;d.get(A)!==b&&(d.set(A,b),A.update())}function Ae(A,b){const H=A.colorSpace,le=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==rs&&H!==Hi&&(Ht.getTransfer(H)===jt?(le!==ui||ie!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function pe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=se,this.setTexture2DArray=X,this.setTexture3D=ue,this.setTextureCube=J,this.rebindTextures=me,this.setupRenderTarget=te,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ve}function t1(n,e){function t(i,r=Hi){let s;const a=Ht.getTransfer(r);if(i===Ii)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.BYTE;if(i===Nu)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===pr)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===qs)return n.HALF_FLOAT;if(i===Fu)return n.ALPHA;if(i===Ou)return n.RGB;if(i===ui)return n.RGBA;if(i===$u)return n.LUMINANCE;if(i===ku)return n.LUMINANCE_ALPHA;if(i===Yr)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===Bu)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===zu)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===Fa||i===Oa||i===$a||i===ka)if(a===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Tl||i===wl||i===Al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===El)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Rl||i===Pl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Cl||i===Rl)return a===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Pl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===$l||i===kl||i===Bl||i===zl||i===Hl||i===Gl||i===Vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Il)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ba||i===Wl||i===Xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ba)return a===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hu||i===ql||i===Yl||i===jl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ba)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const n1={type:"move"};class nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`;class s1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Zn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xi({vertexShader:i1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fn(new ho(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends vr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null;const x=new s1,m=t.getContextAttributes();let f=null,w=null;const M=[],_=[],C=new Le;let R=null;const I=new ni;I.viewport=new Mn;const L=new ni;L.viewport=new Mn;const E=[I,L],v=new Tg;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=M[D];return W===void 0&&(W=new nl,M[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=M[D];return W===void 0&&(W=new nl,M[D]=W),W.getGripSpace()},this.getHand=function(D){let W=M[D];return W===void 0&&(W=new nl,M[D]=W),W.getHandSpace()};function G(D){const W=_.indexOf(D.inputSource);if(W===-1)return;const z=M[W];z!==void 0&&(z.update(D.inputSource,D.frame,c||a),z.dispatchEvent({type:D.type,data:D.inputSource}))}function K(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",se);for(let D=0;D<M.length;D++){const W=_[D];W!==null&&(_[D]=null,M[D].disconnect(W))}P=null,k=null,x.reset(),e.setRenderTarget(f),p=null,h=null,u=null,r=null,w=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){s=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(D){if(r=D,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",K),r.addEventListener("inputsourceschange",se),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){const W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,W),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new mr(p.framebufferWidth,p.framebufferHeight,{format:ui,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,z=null,ne=null;m.depth&&(ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=m.stencil?is:Yr,z=m.stencil?ns:pr);const xe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(xe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new mr(h.textureWidth,h.textureHeight,{format:ui,type:Ii,depthTexture:new eh(h.textureWidth,h.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),tt.setContext(r),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function se(D){for(let W=0;W<D.removed.length;W++){const z=D.removed[W],ne=_.indexOf(z);ne>=0&&(_[ne]=null,M[ne].disconnect(z))}for(let W=0;W<D.added.length;W++){const z=D.added[W];let ne=_.indexOf(z);if(ne===-1){for(let Y=0;Y<M.length;Y++)if(Y>=_.length){_.push(z),ne=Y;break}else if(_[Y]===null){_[Y]=z,ne=Y;break}if(ne===-1)break}const xe=M[ne];xe&&xe.connect(z)}}const X=new $,ue=new $;function J(D,W,z){X.setFromMatrixPosition(W.matrixWorld),ue.setFromMatrixPosition(z.matrixWorld);const ne=X.distanceTo(ue),xe=W.projectionMatrix.elements,Y=z.projectionMatrix.elements,me=xe[14]/(xe[10]-1),te=xe[14]/(xe[10]+1),O=(xe[9]+1)/xe[5],q=(xe[9]-1)/xe[5],T=(xe[8]-1)/xe[0],ge=(Y[8]+1)/Y[0],oe=me*T,ve=me*ge,re=ne/(-T+ge),Ae=re*-T;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Ae),D.translateZ(re),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),xe[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const pe=me+re,A=te+re,b=oe-Ae,H=ve+(ne-Ae),le=O*te/A*pe,ie=q*te/A*pe;D.projectionMatrix.makePerspective(b,H,le,ie,pe,A),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function be(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(r===null)return;let W=D.near,z=D.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&(z=x.depthFar)),v.near=L.near=I.near=W,v.far=L.far=I.far=z,(P!==v.near||k!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,k=v.far),I.layers.mask=D.layers.mask|2,L.layers.mask=D.layers.mask|4,v.layers.mask=I.layers.mask|L.layers.mask;const ne=D.parent,xe=v.cameras;be(v,ne);for(let Y=0;Y<xe.length;Y++)be(xe[Y],ne);xe.length===2?J(v,I,L):v.projectionMatrix.copy(I.projectionMatrix),we(D,v,ne)};function we(D,W,z){z===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(z.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Zl*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(D){l=D,h!==null&&(h.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Te=null;function ze(D,W){if(d=W.getViewerPose(c||a),g=W,d!==null){const z=d.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ne=!1;z.length!==v.cameras.length&&(v.cameras.length=0,ne=!0);for(let Y=0;Y<z.length;Y++){const me=z[Y];let te=null;if(p!==null)te=p.getViewport(me);else{const q=u.getViewSubImage(h,me);te=q.viewport,Y===0&&(e.setRenderTargetTextures(w,q.colorTexture,h.ignoreDepthValues?void 0:q.depthStencilTexture),e.setRenderTarget(w))}let O=E[Y];O===void 0&&(O=new ni,O.layers.enable(Y),O.viewport=new Mn,E[Y]=O),O.matrix.fromArray(me.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(me.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(te.x,te.y,te.width,te.height),Y===0&&(v.matrix.copy(O.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ne===!0&&v.cameras.push(O)}const xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")){const Y=u.getDepthInformation(z[0]);Y&&Y.isValid&&Y.texture&&x.init(e,Y,r.renderState)}}for(let z=0;z<M.length;z++){const ne=_[z],xe=M[z];ne!==null&&xe!==void 0&&xe.update(ne,W,c||a)}Te&&Te(D,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}const tt=new uh;tt.setAnimationLoop(ze),this.setAnimationLoop=function(D){Te=D},this.dispose=function(){}}}const Qi=new xi,o1=new un;function l1(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Ku(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,w,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===jn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===jn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=e.get(f),M=w.envMap,_=w.envMapRotation;M&&(m.envMap.value=M,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(Qi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===jn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function c1(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){const _=M.program;i.uniformBlockBinding(w,_)}function c(w,M){let _=r[w.id];_===void 0&&(g(w),_=d(w),r[w.id]=_,w.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(w,C);const R=e.render.frame;s[w.id]!==R&&(h(w),s[w.id]=R)}function d(w){const M=u();w.__bindingPointIndex=M;const _=n.createBuffer(),C=w.__size,R=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const M=r[w.id],_=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,I=_.length;R<I;R++){const L=Array.isArray(_[R])?_[R]:[_[R]];for(let E=0,v=L.length;E<v;E++){const P=L[E];if(p(P,R,E,C)===!0){const k=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let K=0;for(let se=0;se<G.length;se++){const X=G[se],ue=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,k+K,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,K),K+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,M,_,C){const R=w.value,I=M+"_"+_;if(C[I]===void 0)return typeof R=="number"||typeof R=="boolean"?C[I]=R:C[I]=R.clone(),!0;{const L=C[I];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return C[I]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(w){const M=w.uniforms;let _=0;const C=16;for(let I=0,L=M.length;I<L;I++){const E=Array.isArray(M[I])?M[I]:[M[I]];for(let v=0,P=E.length;v<P;v++){const k=E[v],G=Array.isArray(k.value)?k.value:[k.value];for(let K=0,se=G.length;K<se;K++){const X=G[K],ue=x(X),J=_%C,be=J%ue.boundary,we=J+be;_+=be,we!==0&&C-we<ue.storage&&(_+=C-we),k.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=ue.storage}}}const R=_%C;return R>0&&(_+=C-R),w.__size=_,w.__cache={},this}function x(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){const M=w.target;M.removeEventListener("dispose",m);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class d1{constructor(e={}){const{canvas:t=h0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=Vi,this.toneMappingExposure=1;const _=this;let C=!1,R=0,I=0,L=null,E=-1,v=null;const P=new Mn,k=new Mn;let G=null;const K=new Nt(0);let se=0,X=t.width,ue=t.height,J=1,be=null,we=null;const Te=new Mn(0,0,X,ue),ze=new Mn(0,0,X,ue);let tt=!1;const D=new Ec;let W=!1,z=!1;const ne=new un,xe=new un,Y=new $,me=new Mn,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let O=!1;function q(){return L===null?J:1}let T=i;function ge(S,U){return t.getContext(S,U)}try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gc}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),T===null){const U="webgl2";if(T=ge(U,S),T===null)throw ge(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let oe,ve,re,Ae,pe,A,b,H,le,ie,ae,Ie,V,Q,Ee,fe,ye,$e,je,Be,ht,nt,Rt,F;function De(){oe=new vv(T),oe.init(),nt=new t1(T,oe),ve=new fv(T,oe,e,nt),re=new Qb(T,oe),ve.reverseDepthBuffer&&h&&re.buffers.depth.setReversed(!0),Ae=new yv(T),pe=new Bb,A=new e1(T,oe,re,pe,ve,nt,Ae),b=new mv(_),H=new _v(_),le=new Rg(T),Rt=new uv(T,le),ie=new bv(T,le,Ae,Rt),ae=new Ev(T,ie,le,Ae),je=new Sv(T,ve,A),fe=new pv(pe),Ie=new kb(_,b,H,oe,ve,Rt,fe),V=new l1(_,pe),Q=new Hb,Ee=new Yb(oe),$e=new dv(_,b,H,re,ae,p,l),ye=new Kb(_,ae,ve),F=new c1(T,Ae,ve,re),Be=new hv(T,oe,Ae),ht=new Mv(T,oe,Ae),Ae.programs=Ie.programs,_.capabilities=ve,_.extensions=oe,_.properties=pe,_.renderLists=Q,_.shadowMap=ye,_.state=re,_.info=Ae}De();const ce=new a1(_,T);this.xr=ce,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const S=oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(X,ue,!1))},this.getSize=function(S){return S.set(X,ue)},this.setSize=function(S,U,Z=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,ue=U,t.width=Math.floor(S*J),t.height=Math.floor(U*J),Z===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(X*J,ue*J).floor()},this.setDrawingBufferSize=function(S,U,Z){X=S,ue=U,J=Z,t.width=Math.floor(S*Z),t.height=Math.floor(U*Z),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(Te)},this.setViewport=function(S,U,Z,j){S.isVector4?Te.set(S.x,S.y,S.z,S.w):Te.set(S,U,Z,j),re.viewport(P.copy(Te).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(ze)},this.setScissor=function(S,U,Z,j){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,U,Z,j),re.scissor(k.copy(ze).multiplyScalar(J).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(S){re.setScissorTest(tt=S)},this.setOpaqueSort=function(S){be=S},this.setTransparentSort=function(S){we=S},this.getClearColor=function(S){return S.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(S=!0,U=!0,Z=!0){let j=0;if(S){let B=!1;if(L!==null){const _e=L.texture.format;B=_e===yc||_e===Mc||_e===bc}if(B){const _e=L.texture.type,Re=_e===Ii||_e===pr||_e===ks||_e===ns||_e===_c||_e===vc,Oe=$e.getClearColor(),Pe=$e.getClearAlpha(),He=Oe.r,Ze=Oe.g,Ge=Oe.b;Re?(g[0]=He,g[1]=Ze,g[2]=Ge,g[3]=Pe,T.clearBufferuiv(T.COLOR,0,g)):(x[0]=He,x[1]=Ze,x[2]=Ge,x[3]=Pe,T.clearBufferiv(T.COLOR,0,x))}else j|=T.COLOR_BUFFER_BIT}U&&(j|=T.DEPTH_BUFFER_BIT),Z&&(j|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),$e.dispose(),Q.dispose(),Ee.dispose(),pe.dispose(),b.dispose(),H.dispose(),ae.dispose(),Rt.dispose(),F.dispose(),Ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Jt),ce.removeEventListener("sessionend",yn),Vt.stop()};function he(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=Ae.autoReset,U=ye.enabled,Z=ye.autoUpdate,j=ye.needsUpdate,B=ye.type;De(),Ae.autoReset=S,ye.enabled=U,ye.autoUpdate=Z,ye.needsUpdate=j,ye.type=B}function Ue(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function it(S){const U=S.target;U.removeEventListener("dispose",it),Dt(U)}function Dt(S){Kt(S),pe.remove(S)}function Kt(S){const U=pe.get(S).programs;U!==void 0&&(U.forEach(function(Z){Ie.releaseProgram(Z)}),S.isShaderMaterial&&Ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Z,j,B,_e){U===null&&(U=te);const Re=B.isMesh&&B.matrixWorld.determinant()<0,Oe=It(S,U,Z,j,B);re.setMaterial(j,Re);let Pe=Z.index,He=1;if(j.wireframe===!0){if(Pe=ie.getWireframeAttribute(Z),Pe===void 0)return;He=2}const Ze=Z.drawRange,Ge=Z.attributes.position;let pt=Ze.start*He,ft=(Ze.start+Ze.count)*He;_e!==null&&(pt=Math.max(pt,_e.start*He),ft=Math.min(ft,(_e.start+_e.count)*He)),Pe!==null?(pt=Math.max(pt,0),ft=Math.min(ft,Pe.count)):Ge!=null&&(pt=Math.max(pt,0),ft=Math.min(ft,Ge.count));const $t=ft-pt;if($t<0||$t===1/0)return;Rt.setup(B,j,Oe,Z,Pe);let Bt,Me=Be;if(Pe!==null&&(Bt=le.get(Pe),Me=ht,Me.setIndex(Bt)),B.isMesh)j.wireframe===!0?(re.setLineWidth(j.wireframeLinewidth*q()),Me.setMode(T.LINES)):Me.setMode(T.TRIANGLES);else if(B.isLine){let Se=j.linewidth;Se===void 0&&(Se=1),re.setLineWidth(Se*q()),B.isLineSegments?Me.setMode(T.LINES):B.isLineLoop?Me.setMode(T.LINE_LOOP):Me.setMode(T.LINE_STRIP)}else B.isPoints?Me.setMode(T.POINTS):B.isSprite&&Me.setMode(T.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Me.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Me.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Se=B._multiDrawStarts,lt=B._multiDrawCounts,Ke=B._multiDrawCount,ct=Pe?le.get(Pe).bytesPerElement:1,wt=pe.get(j).currentProgram.getUniforms();for(let ot=0;ot<Ke;ot++)wt.setValue(T,"_gl_DrawID",ot),Me.render(Se[ot]/ct,lt[ot])}else if(B.isInstancedMesh)Me.renderInstances(pt,$t,B.count);else if(Z.isInstancedBufferGeometry){const Se=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,lt=Math.min(Z.instanceCount,Se);Me.renderInstances(pt,$t,lt)}else Me.render(pt,$t)};function bt(S,U,Z){S.transparent===!0&&S.side===di&&S.forceSinglePass===!1?(S.side=jn,S.needsUpdate=!0,Ct(S,U,Z),S.side=Wi,S.needsUpdate=!0,Ct(S,U,Z),S.side=di):Ct(S,U,Z)}this.compile=function(S,U,Z=null){Z===null&&(Z=S),f=Ee.get(Z),f.init(U),M.push(f),Z.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==Z&&S.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const j=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const _e=B.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){const Oe=_e[Re];bt(Oe,Z,B),j.add(Oe)}else bt(_e,Z,B),j.add(_e)}),M.pop(),f=null,j},this.compileAsync=function(S,U,Z=null){const j=this.compile(S,U,Z);return new Promise(B=>{function _e(){if(j.forEach(function(Re){pe.get(Re).currentProgram.isReady()&&j.delete(Re)}),j.size===0){B(S);return}setTimeout(_e,10)}oe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ce=null;function xt(S){Ce&&Ce(S)}function Jt(){Vt.stop()}function yn(){Vt.start()}const Vt=new uh;Vt.setAnimationLoop(xt),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(S){Ce=S,ce.setAnimationLoop(S),S===null?Vt.stop():Vt.start()},ce.addEventListener("sessionstart",Jt),ce.addEventListener("sessionend",yn),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,U,L),f=Ee.get(S,M.length),f.init(U),M.push(f),xe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),D.setFromProjectionMatrix(xe),z=this.localClippingEnabled,W=fe.init(this.clippingPlanes,z),m=Q.get(S,w.length),m.init(),w.push(m),ce.enabled===!0&&ce.isPresenting===!0){const _e=_.xr.getDepthSensingMesh();_e!==null&&mn(_e,U,-1/0,_.sortObjects)}mn(S,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(be,we),O=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,O&&$e.addToRenderList(m,S),this.info.render.frame++,W===!0&&fe.beginShadows();const Z=f.state.shadowsArray;ye.render(Z,S,U),W===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,B=m.transmissive;if(f.setupLights(),U.isArrayCamera){const _e=U.cameras;if(B.length>0)for(let Re=0,Oe=_e.length;Re<Oe;Re++){const Pe=_e[Re];Sn(j,B,S,Pe)}O&&$e.render(S);for(let Re=0,Oe=_e.length;Re<Oe;Re++){const Pe=_e[Re];on(m,S,Pe,Pe.viewport)}}else B.length>0&&Sn(j,B,S,U),O&&$e.render(S),on(m,S,U);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(_,S,U),Rt.resetDefaultState(),E=-1,v=null,M.pop(),M.length>0?(f=M[M.length-1],W===!0&&fe.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function mn(S,U,Z,j){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||D.intersectsSprite(S)){j&&me.setFromMatrixPosition(S.matrixWorld).applyMatrix4(xe);const Re=ae.update(S),Oe=S.material;Oe.visible&&m.push(S,Re,Oe,Z,me.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||D.intersectsObject(S))){const Re=ae.update(S),Oe=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),me.copy(S.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),me.copy(Re.boundingSphere.center)),me.applyMatrix4(S.matrixWorld).applyMatrix4(xe)),Array.isArray(Oe)){const Pe=Re.groups;for(let He=0,Ze=Pe.length;He<Ze;He++){const Ge=Pe[He],pt=Oe[Ge.materialIndex];pt&&pt.visible&&m.push(S,Re,pt,Z,me.z,Ge)}}else Oe.visible&&m.push(S,Re,Oe,Z,me.z,null)}}const _e=S.children;for(let Re=0,Oe=_e.length;Re<Oe;Re++)mn(_e[Re],U,Z,j)}function on(S,U,Z,j){const B=S.opaque,_e=S.transmissive,Re=S.transparent;f.setupLightsView(Z),W===!0&&fe.setGlobalState(_.clippingPlanes,Z),j&&re.viewport(P.copy(j)),B.length>0&&ee(B,U,Z),_e.length>0&&ee(_e,U,Z),Re.length>0&&ee(Re,U,Z),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Sn(S,U,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new mr(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?qs:Ii,minFilter:cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));const _e=f.state.transmissionRenderTarget[j.id],Re=j.viewport||P;_e.setSize(Re.z,Re.w);const Oe=_.getRenderTarget();_.setRenderTarget(_e),_.getClearColor(K),se=_.getClearAlpha(),se<1&&_.setClearColor(16777215,.5),_.clear(),O&&$e.render(Z);const Pe=_.toneMapping;_.toneMapping=Vi;const He=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),W===!0&&fe.setGlobalState(_.clippingPlanes,j),ee(S,Z,j),A.updateMultisampleRenderTarget(_e),A.updateRenderTargetMipmap(_e),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ge=0,pt=U.length;Ge<pt;Ge++){const ft=U[Ge],$t=ft.object,Bt=ft.geometry,Me=ft.material,Se=ft.group;if(Me.side===di&&$t.layers.test(j.layers)){const lt=Me.side;Me.side=jn,Me.needsUpdate=!0,rt($t,Z,j,Bt,Me,Se),Me.side=lt,Me.needsUpdate=!0,Ze=!0}}Ze===!0&&(A.updateMultisampleRenderTarget(_e),A.updateRenderTargetMipmap(_e))}_.setRenderTarget(Oe),_.setClearColor(K,se),He!==void 0&&(j.viewport=He),_.toneMapping=Pe}function ee(S,U,Z){const j=U.isScene===!0?U.overrideMaterial:null;for(let B=0,_e=S.length;B<_e;B++){const Re=S[B],Oe=Re.object,Pe=Re.geometry,He=j===null?Re.material:j,Ze=Re.group;Oe.layers.test(Z.layers)&&rt(Oe,U,Z,Pe,He,Ze)}}function rt(S,U,Z,j,B,_e){S.onBeforeRender(_,U,Z,j,B,_e),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(_,U,Z,j,S,_e),B.transparent===!0&&B.side===di&&B.forceSinglePass===!1?(B.side=jn,B.needsUpdate=!0,_.renderBufferDirect(Z,U,j,B,S,_e),B.side=Wi,B.needsUpdate=!0,_.renderBufferDirect(Z,U,j,B,S,_e),B.side=di):_.renderBufferDirect(Z,U,j,B,S,_e),S.onAfterRender(_,U,Z,j,B,_e)}function Ct(S,U,Z){U.isScene!==!0&&(U=te);const j=pe.get(S),B=f.state.lights,_e=f.state.shadowsArray,Re=B.state.version,Oe=Ie.getParameters(S,B.state,_e,U,Z),Pe=Ie.getProgramCacheKey(Oe);let He=j.programs;j.environment=S.isMeshStandardMaterial?U.environment:null,j.fog=U.fog,j.envMap=(S.isMeshStandardMaterial?H:b).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",it),He=new Map,j.programs=He);let Ze=He.get(Pe);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===Re)return at(S,Oe),Ze}else Oe.uniforms=Ie.getUniforms(S),S.onBeforeCompile(Oe,_),Ze=Ie.acquireProgram(Oe,Pe),He.set(Pe,Ze),j.uniforms=Oe.uniforms;const Ge=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=fe.uniform),at(S,Oe),j.needsLights=Tn(S),j.lightsStateVersion=Re,j.needsLights&&(Ge.ambientLightColor.value=B.state.ambient,Ge.lightProbe.value=B.state.probe,Ge.directionalLights.value=B.state.directional,Ge.directionalLightShadows.value=B.state.directionalShadow,Ge.spotLights.value=B.state.spot,Ge.spotLightShadows.value=B.state.spotShadow,Ge.rectAreaLights.value=B.state.rectArea,Ge.ltc_1.value=B.state.rectAreaLTC1,Ge.ltc_2.value=B.state.rectAreaLTC2,Ge.pointLights.value=B.state.point,Ge.pointLightShadows.value=B.state.pointShadow,Ge.hemisphereLights.value=B.state.hemi,Ge.directionalShadowMap.value=B.state.directionalShadowMap,Ge.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ge.spotShadowMap.value=B.state.spotShadowMap,Ge.spotLightMatrix.value=B.state.spotLightMatrix,Ge.spotLightMap.value=B.state.spotLightMap,Ge.pointShadowMap.value=B.state.pointShadowMap,Ge.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=Ze,j.uniformsList=null,Ze}function Tt(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=za.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function at(S,U){const Z=pe.get(S);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function It(S,U,Z,j,B){U.isScene!==!0&&(U=te),A.resetTextureUnits();const _e=U.fog,Re=j.isMeshStandardMaterial?U.environment:null,Oe=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rs,Pe=(j.isMeshStandardMaterial?H:b).get(j.envMap||Re),He=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,ft=!!Z.morphAttributes.color;let $t=Vi;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&($t=_.toneMapping);const Bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Me=Bt!==void 0?Bt.length:0,Se=pe.get(j),lt=f.state.lights;if(W===!0&&(z===!0||S!==v)){const Ft=S===v&&j.id===E;fe.setState(j,S,Ft)}let Ke=!1;j.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==lt.state.version||Se.outputColorSpace!==Oe||B.isBatchedMesh&&Se.batching===!1||!B.isBatchedMesh&&Se.batching===!0||B.isBatchedMesh&&Se.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Se.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Se.instancing===!1||!B.isInstancedMesh&&Se.instancing===!0||B.isSkinnedMesh&&Se.skinning===!1||!B.isSkinnedMesh&&Se.skinning===!0||B.isInstancedMesh&&Se.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Se.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Se.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Se.instancingMorph===!1&&B.morphTexture!==null||Se.envMap!==Pe||j.fog===!0&&Se.fog!==_e||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==fe.numPlanes||Se.numIntersection!==fe.numIntersection)||Se.vertexAlphas!==He||Se.vertexTangents!==Ze||Se.morphTargets!==Ge||Se.morphNormals!==pt||Se.morphColors!==ft||Se.toneMapping!==$t||Se.morphTargetsCount!==Me)&&(Ke=!0):(Ke=!0,Se.__version=j.version);let ct=Se.currentProgram;Ke===!0&&(ct=Ct(j,U,B));let wt=!1,ot=!1,zt=!1;const dt=ct.getUniforms(),Pt=Se.uniforms;if(re.useProgram(ct.program)&&(wt=!0,ot=!0,zt=!0),j.id!==E&&(E=j.id,ot=!0),wt||v!==S){re.buffers.depth.getReversed()?(ne.copy(S.projectionMatrix),p0(ne),m0(ne),dt.setValue(T,"projectionMatrix",ne)):dt.setValue(T,"projectionMatrix",S.projectionMatrix),dt.setValue(T,"viewMatrix",S.matrixWorldInverse);const de=dt.map.cameraPosition;de!==void 0&&de.setValue(T,Y.setFromMatrixPosition(S.matrixWorld)),ve.logarithmicDepthBuffer&&dt.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&dt.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,ot=!0,zt=!0)}if(B.isSkinnedMesh){dt.setOptional(T,B,"bindMatrix"),dt.setOptional(T,B,"bindMatrixInverse");const Ft=B.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),dt.setValue(T,"boneTexture",Ft.boneTexture,A))}B.isBatchedMesh&&(dt.setOptional(T,B,"batchingTexture"),dt.setValue(T,"batchingTexture",B._matricesTexture,A),dt.setOptional(T,B,"batchingIdTexture"),dt.setValue(T,"batchingIdTexture",B._indirectTexture,A),dt.setOptional(T,B,"batchingColorTexture"),B._colorsTexture!==null&&dt.setValue(T,"batchingColorTexture",B._colorsTexture,A));const Ut=Z.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&je.update(B,Z,ct),(ot||Se.receiveShadow!==B.receiveShadow)&&(Se.receiveShadow=B.receiveShadow,dt.setValue(T,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Pt.envMap.value=Pe,Pt.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&U.environment!==null&&(Pt.envMapIntensity.value=U.environmentIntensity),ot&&(dt.setValue(T,"toneMappingExposure",_.toneMappingExposure),Se.needsLights&&qt(Pt,zt),_e&&j.fog===!0&&V.refreshFogUniforms(Pt,_e),V.refreshMaterialUniforms(Pt,j,J,ue,f.state.transmissionRenderTarget[S.id]),za.upload(T,Tt(Se),Pt,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(za.upload(T,Tt(Se),Pt,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&dt.setValue(T,"center",B.center),dt.setValue(T,"modelViewMatrix",B.modelViewMatrix),dt.setValue(T,"normalMatrix",B.normalMatrix),dt.setValue(T,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ft=j.uniformsGroups;for(let de=0,Ve=Ft.length;de<Ve;de++){const st=Ft[de];F.update(st,ct),F.bind(st,ct)}}return ct}function qt(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Tn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,U,Z){pe.get(S.texture).__webglTexture=U,pe.get(S.depthTexture).__webglTexture=Z;const j=pe.get(S);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const Z=pe.get(S);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Z=0){L=S,R=U,I=Z;let j=!0,B=null,_e=!1,Re=!1;if(S){const Pe=pe.get(S);if(Pe.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(T.FRAMEBUFFER,null),j=!1;else if(Pe.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Pe.__hasExternalTextures)A.rebindTextures(S,pe.get(S.texture).__webglTexture,pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ge=S.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&pe.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Re=!0);const Ze=pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ze[U])?B=Ze[U][Z]:B=Ze[U],_e=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?B=pe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ze)?B=Ze[Z]:B=Ze,P.copy(S.viewport),k.copy(S.scissor),G=S.scissorTest}else P.copy(Te).multiplyScalar(J).floor(),k.copy(ze).multiplyScalar(J).floor(),G=tt;if(re.bindFramebuffer(T.FRAMEBUFFER,B)&&j&&re.drawBuffers(S,B),re.viewport(P),re.scissor(k),re.setScissorTest(G),_e){const Pe=pe.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,Z)}else if(Re){const Pe=pe.get(S.texture),He=U||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Pe.__webglTexture,Z||0,He)}E=-1},this.readRenderTargetPixels=function(S,U,Z,j,B,_e,Re){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){re.bindFramebuffer(T.FRAMEBUFFER,Oe);try{const Pe=S.texture,He=Pe.format,Ze=Pe.type;if(!ve.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-j&&Z>=0&&Z<=S.height-B&&T.readPixels(U,Z,j,B,nt.convert(He),nt.convert(Ze),_e)}finally{const Pe=L!==null?pe.get(L).__webglFramebuffer:null;re.bindFramebuffer(T.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,U,Z,j,B,_e,Re){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){const Pe=S.texture,He=Pe.format,Ze=Pe.type;if(!ve.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-j&&Z>=0&&Z<=S.height-B){re.bindFramebuffer(T.FRAMEBUFFER,Oe);const Ge=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ge),T.bufferData(T.PIXEL_PACK_BUFFER,_e.byteLength,T.STREAM_READ),T.readPixels(U,Z,j,B,nt.convert(He),nt.convert(Ze),0);const pt=L!==null?pe.get(L).__webglFramebuffer:null;re.bindFramebuffer(T.FRAMEBUFFER,pt);const ft=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await f0(T,ft,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ge),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,_e),T.deleteBuffer(Ge),T.deleteSync(ft),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,Z=0){S.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const j=Math.pow(2,-Z),B=Math.floor(S.image.width*j),_e=Math.floor(S.image.height*j),Re=U!==null?U.x:0,Oe=U!==null?U.y:0;A.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,Z,0,0,Re,Oe,B,_e),re.unbindTexture()};const Mt=T.createFramebuffer(),Gt=T.createFramebuffer();this.copyTextureToTexture=function(S,U,Z=null,j=null,B=0,_e=null){S.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,S=arguments[1],U=arguments[2],_e=arguments[3]||0,Z=null),_e===null&&(B!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=B,B=0):_e=0);let Re,Oe,Pe,He,Ze,Ge,pt,ft,$t;const Bt=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(Z!==null)Re=Z.max.x-Z.min.x,Oe=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,Ze=Z.min.y,Ge=Z.isBox3?Z.min.z:0;else{const Ut=Math.pow(2,-B);Re=Math.floor(Bt.width*Ut),Oe=Math.floor(Bt.height*Ut),S.isDataArrayTexture?Pe=Bt.depth:S.isData3DTexture?Pe=Math.floor(Bt.depth*Ut):Pe=1,He=0,Ze=0,Ge=0}j!==null?(pt=j.x,ft=j.y,$t=j.z):(pt=0,ft=0,$t=0);const Me=nt.convert(U.format),Se=nt.convert(U.type);let lt;U.isData3DTexture?(A.setTexture3D(U,0),lt=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),lt=T.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),lt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);const Ke=T.getParameter(T.UNPACK_ROW_LENGTH),ct=T.getParameter(T.UNPACK_IMAGE_HEIGHT),wt=T.getParameter(T.UNPACK_SKIP_PIXELS),ot=T.getParameter(T.UNPACK_SKIP_ROWS),zt=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Bt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Bt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,He),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ze),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ge);const dt=S.isDataArrayTexture||S.isData3DTexture,Pt=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const Ut=pe.get(S),Ft=pe.get(U),de=pe.get(Ut.__renderTarget),Ve=pe.get(Ft.__renderTarget);re.bindFramebuffer(T.READ_FRAMEBUFFER,de.__webglFramebuffer),re.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let st=0;st<Pe;st++)dt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pe.get(S).__webglTexture,B,Ge+st),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pe.get(U).__webglTexture,_e,$t+st)),T.blitFramebuffer(He,Ze,Re,Oe,pt,ft,Re,Oe,T.DEPTH_BUFFER_BIT,T.NEAREST);re.bindFramebuffer(T.READ_FRAMEBUFFER,null),re.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||pe.has(S)){const Ut=pe.get(S),Ft=pe.get(U);re.bindFramebuffer(T.READ_FRAMEBUFFER,Mt),re.bindFramebuffer(T.DRAW_FRAMEBUFFER,Gt);for(let de=0;de<Pe;de++)dt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ut.__webglTexture,B,Ge+de):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ut.__webglTexture,B),Pt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ft.__webglTexture,_e,$t+de):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ft.__webglTexture,_e),B!==0?T.blitFramebuffer(He,Ze,Re,Oe,pt,ft,Re,Oe,T.COLOR_BUFFER_BIT,T.NEAREST):Pt?T.copyTexSubImage3D(lt,_e,pt,ft,$t+de,He,Ze,Re,Oe):T.copyTexSubImage2D(lt,_e,pt,ft,He,Ze,Re,Oe);re.bindFramebuffer(T.READ_FRAMEBUFFER,null),re.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Pt?S.isDataTexture||S.isData3DTexture?T.texSubImage3D(lt,_e,pt,ft,$t,Re,Oe,Pe,Me,Se,Bt.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(lt,_e,pt,ft,$t,Re,Oe,Pe,Me,Bt.data):T.texSubImage3D(lt,_e,pt,ft,$t,Re,Oe,Pe,Me,Se,Bt):S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,_e,pt,ft,Re,Oe,Me,Se,Bt.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,_e,pt,ft,Bt.width,Bt.height,Me,Bt.data):T.texSubImage2D(T.TEXTURE_2D,_e,pt,ft,Re,Oe,Me,Se,Bt);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ke),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ct),T.pixelStorei(T.UNPACK_SKIP_PIXELS,wt),T.pixelStorei(T.UNPACK_SKIP_ROWS,ot),T.pixelStorei(T.UNPACK_SKIP_IMAGES,zt),_e===0&&U.generateMipmaps&&T.generateMipmap(lt),re.unbindTexture()},this.copyTextureToTexture3D=function(S,U,Z=null,j=null,B=0){return S.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,S=arguments[2],U=arguments[3],B=arguments[4]||0),kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,Z,j,B)},this.initRenderTarget=function(S){pe.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),re.unbindTexture()},this.resetState=function(){R=0,I=0,L=null,re.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}}const nu={type:"change"},Ic={type:"start"},gh={type:"end"},Ia=new co,iu=new Bi,u1=Math.cos(70*u0.DEG2RAD),Rn=new $,Yn=2*Math.PI,Zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},il=1e-6;class h1 extends Ag{constructor(e,t=null){super(e,t),this.state=Zt.NONE,this.enabled=!0,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xr.ROTATE,MIDDLE:Xr.DOLLY,RIGHT:Xr.PAN},this.touches={ONE:zr.ROTATE,TWO:zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new gr,this._lastTargetPosition=new $,this._quat=new gr().setFromUnitVectors(e.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rd,this._sphericalDelta=new Rd,this._scale=1,this._panOffset=new $,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new $,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=p1.bind(this),this._onPointerDown=f1.bind(this),this._onPointerUp=m1.bind(this),this._onContextMenu=y1.bind(this),this._onMouseWheel=_1.bind(this),this._onKeyDown=v1.bind(this),this._onTouchStart=b1.bind(this),this._onTouchMove=M1.bind(this),this._onMouseDown=g1.bind(this),this._onMouseMove=x1.bind(this),this._interceptControlDown=S1.bind(this),this._interceptControlUp=E1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nu),this.update(),this.state=Zt.NONE}update(e=null){const t=this.object.position;Rn.copy(t).sub(this.target),Rn.applyQuaternion(this._quat),this._spherical.setFromVector3(Rn),this.autoRotate&&this.state===Zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Yn:i>Math.PI&&(i-=Yn),r<-Math.PI?r+=Yn:r>Math.PI&&(r-=Yn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Rn.setFromSpherical(this._spherical),Rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Rn.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new $(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new $(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ia.origin.copy(this.object.position),Ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ia.direction))<u1?this.object.lookAt(this.target):(iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ia.intersectPlane(iu,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>il||8*(1-this._lastQuaternion.dot(this.object.quaternion))>il||this._lastTargetPosition.distanceToSquared(this.target)>il?(this.dispatchEvent(nu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yn/60*this.autoRotateSpeed*e:Yn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rn.setFromMatrixColumn(t,0),Rn.multiplyScalar(-e),this._panOffset.add(Rn)}_panUp(e,t){this.screenSpacePanning===!0?Rn.setFromMatrixColumn(t,1):(Rn.setFromMatrixColumn(t,0),Rn.crossVectors(this.object.up,Rn)),Rn.multiplyScalar(e),this._panOffset.add(Rn)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Rn.copy(r).sub(this.target);let s=Rn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function f1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function p1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function m1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gh),this.state=Zt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function g1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Zt.DOLLY;break;case Xr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Zt.ROTATE}break;case Xr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Zt.PAN}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(Ic)}function x1(n){switch(this.state){case Zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Zt.NONE||(n.preventDefault(),this.dispatchEvent(Ic),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gh))}function v1(n){this.enabled!==!1&&this._handleKeyDown(n)}function b1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case zr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Zt.TOUCH_ROTATE;break;case zr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Zt.TOUCH_PAN;break;default:this.state=Zt.NONE}break;case 2:switch(this.touches.TWO){case zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Zt.TOUCH_DOLLY_PAN;break;case zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Zt.TOUCH_DOLLY_ROTATE;break;default:this.state=Zt.NONE}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(Ic)}function M1(n){switch(this._trackPointer(n),this.state){case Zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Zt.NONE}}function y1(n){this.enabled!==!1&&n.preventDefault()}function S1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function E1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var T1=Ne('<div class="h-full w-full">'),w1=Ne('<div class="relative h-full w-full overflow-hidden rounded border border-forge-border bg-[#eaf0f7] select-none"><div class="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded border border-slate-300/90 bg-white/90 px-2.5 py-1 font-mono text-[11px] text-slate-700 shadow-sm backdrop-blur-sm"><span class="font-bold text-forge-navy"></span><span class=text-slate-300>|</span><span>×<!>×<!> mm</span></div><div class="absolute right-3 top-3 flex flex-wrap items-center gap-1.5"><button type=button title="Reset Isometric Camera"class="cad-bevel flex items-center gap-1 rounded bg-white/95 px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-50">Reset View</button><button type=button title="Toggle Wireframe / X-Ray Stock View">X-Ray</button><button type=button title="Toggle 3D CAM Toolpath Preview">Toolpaths</button><button type=button title="Toggle DFM Severity Heatmap">DFM Heatmap</button></div><div class="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2.5 rounded border border-slate-300/90 bg-white/90 px-2.5 py-1 font-mono text-[10px] text-slate-600 shadow-sm"><span class="flex items-center gap-1">Click any face to inspect</span><span class="flex items-center gap-1"><span class="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>3xD Pass</span><span class="flex items-center gap-1"><span class="inline-block h-2 w-2 rounded-full bg-amber-500"></span>5xD/8xD Warn</span><span class="flex items-center gap-1"><span class="inline-block h-2 w-2 rounded-full bg-red-500"></span>DFM Fail'),A1=Ne('<div class="flex h-full flex-col items-center justify-center gap-3 p-6 text-center"><div class="font-mono text-sm font-bold text-forge-navy">3D WebGL Context Unavailable — Engineering Geometry Fallback</div><p class="max-w-md text-xs text-slate-600"></p><div class="grid grid-cols-2 gap-2 text-left font-mono text-xs">'),C1=Ne('<button type=button><div class=font-bold></div><div class="truncate text-[11px]">'),R1=Ne('<div class="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded border border-slate-300 bg-white/95 px-2.5 py-1.5 font-mono text-xs shadow-sm backdrop-blur-sm"><span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600"></span><span class="font-bold text-forge-navy"></span><span class=text-slate-400>·</span><span class=text-slate-600></span><span class=text-slate-400>·</span><span>');function ru(n,e,t){const i=n/2,r=e/2,s=Math.max(0,Math.min(t,i*.48,r*.48)),a=new sh;return s<=.01?(a.moveTo(-i,-r),a.lineTo(i,-r),a.lineTo(i,r),a.lineTo(-i,r),a.closePath(),a):(a.moveTo(-i+s,-r),a.lineTo(i-s,-r),a.absarc(i-s,-r+s,s,-Math.PI/2,0,!1),a.lineTo(i,r-s),a.absarc(i-s,r-s,s,0,Math.PI/2,!1),a.lineTo(-i+s,r),a.absarc(-i+s,r-s,s,Math.PI/2,Math.PI,!1),a.lineTo(-i,-r+s),a.absarc(-i+s,-r+s,s,Math.PI,3*Math.PI/2,!1),a.closePath(),a)}function La(n){n.traverse(e=>{if(e instanceof Fn||e instanceof to||e instanceof Tc){e.geometry.dispose();const t=e.material;Array.isArray(t)?t.forEach(i=>i.dispose()):t.dispose()}})}function P1(n,e,t){return t?e==="fail"?15680580:e==="warn"?16096779:n.kind==="flange"||n.kind==="envelope"?13358561:n.kind==="boss"?9741240:1096065:n.kind==="flange"||n.kind==="envelope"?12766425:n.kind==="boss"?11845840:n.kind==="pocket"||n.kind==="slot"?9083309:6583435}function I1(n){let e;const[t,i]=et(!1),[r,s]=et(!0),[a,o]=et(!0),[l,c]=et(null),[d,u]=et(null),h=()=>n.showToolpaths!==void 0?n.showToolpaths:a(),p=()=>{n.onToggleToolpaths?n.onToggleToolpaths():o(D=>!D)};let g=null,x=null,m=null,f=null,w=null,M=null,_=null,C=null,R=null,I=null,L=null,E=null,v=[],P=[],k=0;const G=new wg,K=new Le;let se=null;const X=D=>{if(!m||!f)return;const[W,z,ne]=D.bboxMm,xe=Math.max(W,z,ne,30),Y=xe*1.48;if(m.position.set(Y*.82,Y*.72,Y*.92),m.near=Math.max(.5,xe*.005),m.far=Math.max(4e3,xe*20),m.updateProjectionMatrix(),f.target.set(0,ne*.45,0),f.update(),R&&x){x.remove(R),R.geometry.dispose();const me=R.material;Array.isArray(me)?me.forEach(O=>O.dispose()):me.dispose();const te=Math.max(240,Math.ceil(xe*2.2/40)*40);R=new Pd(te,24,9741240,13950183),R.position.y=-.15,x.add(R)}},ue=()=>{const D=n.selectedFaceId,W=l()?.faceId??null,z=n.dfmReport.faceSeverityMap,ne=t(),xe=r();for(const Y of v){const me=Y.feature.faceId,te=z[me]??"pass",O=D===me,q=W===me;if(O)Y.material.color.setHex(2450411),Y.material.emissive.setHex(1920728),Y.material.emissiveIntensity=.28;else{const T=P1(Y.feature,te,xe);Y.material.color.setHex(T),q?(Y.material.emissive.setHex(3900150),Y.material.emissiveIntensity=.22):xe&&te==="fail"?(Y.material.emissive.setHex(10033947),Y.material.emissiveIntensity=.14):(Y.material.emissive.setHex(0),Y.material.emissiveIntensity=0)}Y.isOuterBody?(Y.material.wireframe=ne,Y.material.transparent=!0,Y.material.opacity=ne?.18:.74,Y.material.depthWrite=!1):(Y.material.wireframe=!1,Y.material.transparent=ne,Y.material.opacity=ne?.82:.96,Y.material.depthWrite=!0),Y.material.needsUpdate=!0,Y.edgeMaterial&&(O?(Y.edgeMaterial.color.setHex(16436245),Y.edgeMaterial.opacity=1):q?(Y.edgeMaterial.color.setHex(2450411),Y.edgeMaterial.opacity=.95):xe&&te==="fail"?(Y.edgeMaterial.color.setHex(8330525),Y.edgeMaterial.opacity=.9):(Y.edgeMaterial.color.setHex(3359061),Y.edgeMaterial.opacity=Y.isOuterBody?.65:.78))}},J=D=>{if(!M)return;La(M),M.clear(),v=[];const[,W]=D.bboxMm;for(const z of D.features){const[ne,xe,Y]=z.centerMm,me=z.kind==="flange"||z.kind==="envelope",te=new Yo({color:13358561,roughness:me?.36:.44,metalness:me?.28:.18,transparent:me,opacity:me?.74:.96,depthWrite:!me,polygonOffset:!0,polygonOffsetFactor:me?2:-1,polygonOffsetUnits:me?2:-1});let O,q=0;if(z.kind==="hole"||z.kind==="bore"){const re=Math.max(.4,(z.diameterMm??4)/2),Ae=Math.max(1,z.depthMm??10);O=new Bs(re,re,Ae,32,1,!1),z.setup!=="OP3_4TH_AXIS"&&(q=Math.PI/2)}else if(z.kind==="pocket"||z.kind==="slot"){const re=z.sizeMm?.[0]??z.lengthMm??16,Ae=z.sizeMm?.[1]??z.widthMm??12,pe=z.sizeMm?.[2]??z.depthMm??8,A=z.cornerRadiusMm??0,b=ru(re,Ae,A),H=new Cc(b,{depth:pe,bevelEnabled:!1,curveSegments:16});H.translate(0,0,-pe/2),O=H}else{const re=z.sizeMm?.[0]??z.lengthMm??D.bboxMm[0],Ae=z.sizeMm?.[1]??z.widthMm??D.bboxMm[1],pe=z.sizeMm?.[2]??z.depthMm??D.bboxMm[2];O=new ls(re,Ae,pe)}const T=new Fn(O,te);T.position.set(ne,xe,Y),T.rotation.x=q,T.userData={faceId:z.faceId,featureId:z.id,isOuterBody:me},T.renderOrder=me?2:1,M.add(T);const ge=new eg(O,24),oe=new Rs({color:3359061,transparent:!0,opacity:me?.65:.8}),ve=new Tc(ge,oe);if(ve.position.copy(T.position),ve.rotation.copy(T.rotation),ve.renderOrder=3,M.add(ve),z.kind==="hole"||z.kind==="bore"){const re=Math.max(.4,(z.diameterMm??4)/2),Ae=Math.max(1,z.depthMm??10),pe=new io(re*.88,re+.55,32),A=new Cs({color:1976635,side:di}),b=new Fn(pe,A);if(z.setup==="OP3_4TH_AXIS"){const H=xe>=0?1:-1;b.position.set(ne,H*(W/2+.18),Y),b.rotation.x=Math.PI/2}else b.position.set(ne,xe,Y+Ae/2+.16);b.userData={faceId:z.faceId,featureId:z.id,isOuterBody:!1},M.add(b)}else if(z.kind==="pocket"||z.kind==="slot"){const re=z.sizeMm?.[0]??z.lengthMm??16,Ae=z.sizeMm?.[1]??z.widthMm??12,pe=z.sizeMm?.[2]??z.depthMm??8,A=z.cornerRadiusMm??0,H=ru(re,Ae,A).getPoints(32).map(Ie=>new $(Ie.x,Ie.y,0));H.push(H[0].clone());const le=new Hn().setFromPoints(H),ie=new Rs({color:988970}),ae=new to(le,ie);ae.position.set(ne,xe,Y+pe/2+.2),ae.renderOrder=4,M.add(ae)}v.push({mesh:T,material:te,edgeLine:ve,edgeMaterial:oe,feature:z,isOuterBody:me})}ue()},be=(D,W)=>{if(!_)return;La(_),_.clear();const[,z,ne]=D.bboxMm,xe=Math.max(10,Math.min(24,ne*.55));for(const Y of W){const me=D.features.find(Q=>Q.faceId===Y.faceId);if(!me)continue;const[te,O,q]=me.centerMm,T=me.depthMm??12,ge=Math.max(1.2,(me.diameterMm??4)/2),oe=new ci;oe.name=`ARROW_${Y.faceId}`;const ve=Y.validation.valid?14427686:16711731,re=xe*.68,Ae=xe*.34,pe=Math.max(.45,Math.min(1.15,ge*.28)),A=pe*2.4,b=new Yo({color:ve,emissive:10033947,emissiveIntensity:Y.validation.valid?.25:.55,roughness:.3}),H=new Fn(new Bs(pe,pe,re,16),b),le=new Fn(new no(A,Ae,18),b);H.position.y=Ae+re/2,le.position.y=Ae/2,le.rotation.z=Math.PI;const ie=new ci;if(ie.add(H),ie.add(le),me.setup==="OP3_4TH_AXIS"){const Q=O>=0?1:-1,Ee=Q*(z/2+1.5);oe.position.set(te,Ee,q),Q>0?(ie.rotation.z=Y.flippedDirection?Math.PI:0,Y.flippedDirection&&(ie.position.y=re+Ae)):(ie.rotation.z=Y.flippedDirection?0:Math.PI,Y.flippedDirection||(ie.position.y=-(re+Ae)))}else{const Q=q+T/2+1.5;oe.position.set(te,O,Q),ie.rotation.x=Y.flippedDirection?-Math.PI/2:Math.PI/2,Y.flippedDirection&&(ie.position.z=re+Ae)}oe.add(ie);const ae=new io(ge+.5,ge+1.4,28),Ie=new Cs({color:ve,side:di}),V=new Fn(ae,Ie);if(me.setup==="OP3_4TH_AXIS"){const Q=O>=0?1:-1;V.position.set(te,Q*(z/2+.25),q),V.rotation.x=Math.PI/2}else V.position.set(te,O,q+T/2+.24);_.add(V),_.add(oe)}},we=(D,W,z)=>{if(!C||(La(C),C.clear(),P=[],k=0,I&&(I.visible=!1),!z||D.length===0))return;const ne=W?D.filter(Y=>Y.opId===W):D,xe=ne.length>0?ne:D;for(const Y of D){if(Y.points.length<2)continue;const me=!!(W&&Y.opId===W),te=Y.points.map(([oe,ve,re])=>new $(oe,ve,re)),O=new Hn().setFromPoints(te);let q=165063;(Y.opType==="contour_finish"||Y.opType==="peck_drill")&&(q=366185),Y.opType==="helical_thread_mill"&&(q=8141549),Y.opType==="slot_mill"&&(q=14251782),me&&(q=959977);const T=new Rs({color:q,transparent:!0,opacity:W?me?1:.26:.82}),ge=new to(O,T);ge.renderOrder=5,C.add(ge)}for(const Y of xe)for(const[me,te,O]of Y.points)P.push(new $(me,te,O));I&&P.length>=2&&(I.visible=!0,I.position.copy(P[0]))},Te=(D,W)=>{if(!e||!m||!M)return null;const z=e.getBoundingClientRect();if(z.width<=0||z.height<=0)return null;K.x=(D-z.left)/z.width*2-1,K.y=-((W-z.top)/z.height)*2+1,G.setFromCamera(K,m);const ne=G.intersectObjects(M.children,!1);if(ne.length===0)return null;const xe=ne.find(me=>me.object.userData.faceId&&!me.object.userData.isOuterBody)??ne.find(me=>!!me.object.userData.faceId);if(!xe)return null;const Y=xe.object.userData.faceId;return n.part.features.find(me=>me.faceId===Y)??null};hu(()=>{if(!e)return;try{g=new d1({antialias:!0,alpha:!1})}catch(re){u(re instanceof Error?re.message:"WebGL rendering context is unavailable.");return}g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.setClearColor(15397111,1),g.toneMapping=Iu,g.toneMappingExposure=1.08;const D=Math.max(100,e.clientWidth),W=Math.max(100,e.clientHeight);g.setSize(D,W),e.appendChild(g.domElement),x=new $0,m=new ni(40,D/W,.5,4e3),f=new h1(m,g.domElement),f.enableDamping=!0,f.dampingFactor=.08,f.maxPolarAngle=Math.PI*.495;const z=new yg(16777215,9741240,.95);x.add(z);const ne=new wd(16777215,1.15);ne.position.set(160,240,180),x.add(ne);const xe=new wd(13358561,.65);xe.position.set(-180,110,-140),x.add(xe),R=new Pd(320,24,9741240,13950183),R.position.y=-.15,x.add(R),w=new ci,w.rotation.x=-Math.PI/2,x.add(w),M=new ci,_=new ci,C=new ci,w.add(M),w.add(_),w.add(C),I=new ci;const Y=new Fn(new no(1.7,7.5,16),new Yo({color:165063,emissive:223649,emissiveIntensity:.4,metalness:.5,roughness:.25}));Y.rotation.x=-Math.PI/2,Y.position.z=3.75;const me=new Fn(new Rc(.9,12,12),new Cs({color:3718648}));I.add(Y),I.add(me),I.visible=!1,w.add(I);const te=g.domElement,O=re=>{se={x:re.clientX,y:re.clientY}},q=re=>{const Ae=Te(re.clientX,re.clientY),pe=l();Ae?.faceId!==pe?.faceId&&(c(Ae),te.style.cursor=Ae?"pointer":"grab",ue())},T=re=>{if(!se)return;const Ae=Math.hypot(re.clientX-se.x,re.clientY-se.y);if(se=null,Ae<5){const pe=Te(re.clientX,re.clientY);n.onSelectFace(pe?pe.faceId:null)}},ge=()=>{l()!==null&&(c(null),ue())};te.addEventListener("pointerdown",O),te.addEventListener("pointermove",q),te.addEventListener("pointerup",T),te.addEventListener("pointerleave",ge),E=new ResizeObserver(re=>{const Ae=re[0];if(!Ae||!g||!m)return;const pe=Math.max(100,Ae.contentRect.width),A=Math.max(100,Ae.contentRect.height);m.aspect=pe/A,m.updateProjectionMatrix(),g.setSize(pe,A)}),E.observe(e),J(n.part),X(n.part),be(n.part,n.threadAnnotations),we(n.toolpaths,n.activeOpId,h());let oe=performance.now();const ve=re=>{L=requestAnimationFrame(ve);const Ae=Math.min(.05,(re-oe)/1e3);if(oe=re,I&&I.visible&&P.length>=2){const pe=P.length-1;k=(k+Ae*Math.max(2.5,pe*.14))%pe;const A=Math.floor(k),b=k-A,H=P[A],le=P[Math.min(A+1,pe)];I.position.lerpVectors(H,le,b)}f?.update(),g&&x&&m&&g.render(x,m)};L=requestAnimationFrame(ve),uc(()=>{L!==null&&cancelAnimationFrame(L),E?.disconnect(),te.removeEventListener("pointerdown",O),te.removeEventListener("pointermove",q),te.removeEventListener("pointerup",T),te.removeEventListener("pointerleave",ge),f?.dispose(),x&&La(x),g?.dispose(),te.parentNode===e&&e?.removeChild(te)})});let ze="";wi(()=>{const D=n.part;M&&(J(D),D.id!==ze&&(ze=D.id,X(D)))}),wi(()=>{n.selectedFaceId,n.dfmReport,t(),r(),ue()}),wi(()=>{be(n.part,n.threadAnnotations)}),wi(()=>{we(n.toolpaths,n.activeOpId,h())});const tt=()=>{const D=l();if(D)return{feature:D,mode:"HOVER"};if(n.selectedFaceId){const W=n.part.features.find(z=>z.faceId===n.selectedFaceId);if(W)return{feature:W,mode:"SELECTED"}}return null};return(()=>{var D=w1(),W=D.firstChild,z=W.firstChild,ne=z.nextSibling,xe=ne.nextSibling,Y=xe.firstChild,me=Y.nextSibling,te=me.nextSibling,O=te.nextSibling;O.nextSibling;var q=W.nextSibling,T=q.firstChild,ge=T.firstChild,oe=T.nextSibling,ve=oe.firstChild,re=oe.nextSibling,Ae=re.firstChild,pe=re.nextSibling,A=pe.firstChild,b=q.nextSibling,H=b.firstChild,le=H.firstChild;return y(D,N(Xe,{get when(){return!d()},get fallback(){return(()=>{var ie=A1(),ae=ie.firstChild,Ie=ae.nextSibling,V=Ie.nextSibling;return y(Ie,d),y(V,()=>n.part.features.map(Q=>{const Ee=n.dfmReport.faceSeverityMap[Q.faceId]??"pass";return(()=>{var fe=C1(),ye=fe.firstChild,$e=ye.nextSibling;return fe.$$click=()=>n.onSelectFace(Q.faceId),y(ye,()=>Q.faceId),y($e,()=>Q.name),qe(()=>sn(fe,`rounded border px-2 py-1 text-left ${n.selectedFaceId===Q.faceId?"border-blue-600 bg-blue-50 text-blue-900":Ee==="fail"?"border-red-300 bg-red-50 text-red-800":Ee==="warn"?"border-amber-300 bg-amber-50 text-amber-800":"border-slate-300 bg-white text-slate-700"}`)),fe})()})),ie})()},get children(){var ie=T1(),ae=e;return typeof ae=="function"?Fs(ae,ie):e=ie,ie}}),W),y(z,()=>n.part.fileName),y(xe,()=>n.part.bboxMm[0],Y),y(xe,()=>n.part.bboxMm[1],me),y(xe,()=>n.part.bboxMm[2],O),T.$$click=()=>X(n.part),y(T,N(Eu,{class:"h-3.5 w-3.5 text-forge-navy"}),ge),oe.$$click=()=>i(ie=>!ie),y(oe,N(tp,{class:"h-3.5 w-3.5"}),ve),re.$$click=p,y(re,N(Su,{class:"h-3.5 w-3.5"}),Ae),pe.$$click=()=>s(ie=>!ie),y(pe,N(op,{class:"h-3.5 w-3.5"}),A),y(D,N(Xe,{get when(){return tt()},children:ie=>{const ae=()=>n.dfmReport.faceSeverityMap[ie().feature.faceId]??"pass";return(()=>{var Ie=R1(),V=Ie.firstChild,Q=V.nextSibling,Ee=Q.nextSibling,fe=Ee.nextSibling,ye=fe.nextSibling,$e=ye.nextSibling;return y(Ie,N(Xf,{class:"h-3.5 w-3.5 text-blue-600"}),V),y(V,()=>ie().mode),y(Q,()=>ie().feature.faceId),y(fe,()=>ie().feature.surfaceType),y($e,ae),qe(()=>sn($e,`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${ae()==="fail"?"bg-red-100 text-red-700":ae()==="warn"?"bg-amber-100 text-amber-800":"bg-emerald-100 text-emerald-700"}`)),Ie})()}}),b),y(H,N(yu,{class:"h-3 w-3 text-slate-500"}),le),qe(ie=>{var ae=`flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${t()?"cad-bevel-active bg-forge-navy text-white":"cad-bevel bg-white/95 text-slate-700 hover:bg-slate-50"}`,Ie=`flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${h()?"cad-bevel-active bg-sky-700 text-white":"cad-bevel bg-white/95 text-slate-700 hover:bg-slate-50"}`,V=`flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] font-semibold transition ${r()?"cad-bevel-active bg-forge-navy text-white":"cad-bevel bg-white/95 text-slate-700 hover:bg-slate-50"}`;return ae!==ie.e&&sn(oe,ie.e=ae),Ie!==ie.t&&sn(re,ie.t=Ie),V!==ie.a&&sn(pe,ie.a=V),ie},{e:void 0,t:void 0,a:void 0}),D})()}_r(["click"]);var L1=Ne('<div><div class="flex items-start gap-2"><div class=text-xs><div class="font-mono font-bold"></div><div class="text-[11px] opacity-90"></div></div></div><button type=button>'),D1=Ne('<span class="rounded bg-blue-100 px-1.5 text-[10px] text-blue-700">'),N1=Ne('<div class="flex flex-1 flex-col overflow-hidden"><div class="grid grid-cols-4 gap-1.5 border-b border-forge-border bg-slate-50/70 p-2.5 font-mono text-xs"><div class="rounded border border-red-200 bg-red-50 px-2 py-1 text-center"><div class="text-[10px] font-semibold text-red-600">FAIL</div><div class="text-base font-bold text-red-700"></div></div><div class="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-center"><div class="text-[10px] font-semibold text-amber-700">WARN</div><div class="text-base font-bold text-amber-800"></div></div><div class="rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-center"><div class="text-[10px] font-semibold text-emerald-700">PASS</div><div class="text-base font-bold text-emerald-800"></div></div><div class="rounded border border-slate-200 bg-white px-2 py-1 text-center"><div class="text-[10px] font-semibold text-slate-500">CYCLE EST</div><div class="text-sm font-bold text-forge-navy">m</div><div class="text-[10px] text-slate-400">base <!>m</div></div></div><div class="flex-1 space-y-2 overflow-y-auto p-2.5">'),U1=Ne('<div class="flex flex-1 flex-col gap-3 overflow-y-auto p-3"><div><div class="mb-1.5 flex items-center justify-between"><span class="font-mono text-[11px] font-bold uppercase text-slate-500">1. Select Hole / Bore (or Click in 3D)</span><span class="font-mono text-[10px] text-slate-400"> cylindrical features</span></div><div class="grid max-h-28 grid-cols-1 gap-1 overflow-y-auto pr-1">'),F1=Ne('<div class="flex flex-1 flex-col overflow-hidden"><div class="flex items-center justify-between border-b border-forge-border bg-slate-50 px-3 py-2 font-mono text-xs"><div><span class="font-bold text-forge-navy"> Active Ops</span><span class="mx-1.5 text-slate-300">|</span><span class="font-bold text-sky-800">Total: <!> min</span></div><button type=button class="flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100">Auto-CAM Reset</button></div><div class="flex flex-1 flex-col gap-2.5 overflow-y-auto p-2.5"><div class=space-y-1></div><div class="flex flex-col overflow-hidden rounded border border-slate-800 bg-slate-950"><div class="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-300"><span class="font-bold text-sky-400">O1001.NC (<!> lines)</span><div class="flex items-center gap-1.5"><button type=button class="flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-200 hover:bg-slate-700"></button><button type=button class="flex items-center gap-1 rounded bg-sky-700 px-2 py-0.5 text-[10px] font-semibold text-white hover:bg-sky-600">.NC</button></div></div><pre class="max-h-48 overflow-auto p-2.5 font-mono text-[11px] leading-relaxed text-emerald-300">'),O1=Ne('<div class="flex h-full min-h-[680px] flex-col gap-3"><div class="flex flex-wrap items-center justify-between gap-2 rounded border border-forge-border bg-white px-3 py-2 shadow-sm"><div class="flex flex-wrap items-center gap-1.5"><span class="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">CAD Part:</span><input type=file accept=.step,.stp,.STEP,.STP class=hidden><button type=button class="cad-bevel ml-1 flex items-center gap-1 rounded bg-white px-2.5 py-1 font-mono text-xs font-semibold text-forge-navy hover:bg-slate-50">Upload .STEP</button></div><div class="flex flex-wrap items-center gap-2"><label class="flex items-center gap-1.5 font-mono text-xs text-slate-600"><span class="font-semibold uppercase text-slate-500">Material:</span><select class="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-mono text-xs font-semibold text-forge-navy focus:border-forge-navy focus:outline-none"></select></label><div></div></div></div><div class="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-12"><div class="flex min-h-[540px] flex-col gap-2.5 lg:col-span-7 xl:col-span-8"><div class="relative flex-1 min-h-[430px]"></div><div class="grid grid-cols-2 gap-2 rounded border border-forge-border bg-white px-3 py-2 font-mono text-xs sm:grid-cols-4"><div><div class="text-[10px] uppercase text-slate-400">Envelope (mm / in)</div><div class="font-bold text-forge-navy">×<!>×<!> mm</div><div class="text-[10px] text-slate-500">"×<!>"×<!>"</div></div><div><div class="text-[10px] uppercase text-slate-400">Part Volume &amp; Mass</div><div class="font-bold text-forge-navy"> cm³</div><div class="text-[10px] text-slate-500"> g (<!> lb)</div></div><div><div class="text-[10px] uppercase text-slate-400">Material &amp; Finish</div><div class="font-bold text-forge-navy"></div><div class="text-[10px] text-slate-500"> · <!> SFM</div></div><div><div class="text-[10px] uppercase text-slate-400">Source Benchmark</div><div class="truncate font-bold text-slate-700"></div><div class="truncate text-[10px] text-slate-500"></div></div></div></div><div class="flex min-h-[540px] flex-col overflow-hidden rounded border border-forge-border bg-white shadow-sm lg:col-span-5 xl:col-span-4"><div class="grid grid-cols-3 border-b border-forge-border bg-slate-50 font-mono text-xs"><button type=button>DFM Findings<span></span></button><button type=button>3D Annotate</button><button type=button>CAM &amp; G-Code'),$1=Ne("<button type=button>"),k1=Ne("<button type=button>STEP: "),su=Ne("<option>"),B1=Ne('<div class="flex items-center justify-between rounded border border-red-300 bg-red-50 px-3 py-2 font-mono text-xs text-red-800"><span class="flex items-center gap-2"></span><button type=button class="font-bold underline">Dismiss'),z1=Ne('<span class="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">Tool: '),H1=Ne('<span class="rounded bg-slate-100 px-1.5 py-0.5 font-bold text-slate-700">L/D: <!>×'),G1=Ne('<span class="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800">× cycle'),V1=Ne('<div class="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">'),W1=Ne('<div class="mt-1.5 rounded border border-slate-200/80 bg-white/80 px-2 py-1 text-[11px] text-slate-700"><span class="font-mono font-bold text-forge-navy">Fix: '),X1=Ne('<button type=button><div class="flex items-start justify-between gap-2"><div class="flex items-center gap-1.5"><span class="font-mono text-xs font-bold text-slate-900"></span></div><span class="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600"></span></div><div class="mt-1 font-mono text-[11px] font-semibold text-forge-navy"> <span class="font-normal text-slate-400">(<!>)</span></div><p class="mt-1 text-xs leading-snug text-slate-600">'),q1=Ne('<button type=button><span class="truncate font-semibold"></span><span class="ml-2 shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-forge-navy">Ø'),Y1=Ne('<div class="rounded border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">No cylindrical hole features found on this part.'),j1=Ne('<div class="rounded border border-forge-border bg-slate-50/70 p-2.5"><div class="flex items-center justify-between"><span class="font-mono text-xs font-bold text-forge-navy">2. Smart Thread Annotator (Forge Metric)</span><span class="font-mono text-[10px] text-slate-500">Hole Ø<!> × <!>mm</span></div><div class="mt-2 grid grid-cols-2 gap-2 font-mono text-xs"><label class="flex flex-col gap-1"><span class="text-[10px] font-bold uppercase text-slate-500">Thread Size (Test M12!)</span><select class="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs font-bold text-forge-navy"></select></label><label class="flex flex-col gap-1"><span class="text-[10px] font-bold uppercase text-slate-500">Depth Mode &amp; Value (mm)</span><div class="flex items-center gap-1"><button type=button></button><input type=number step=0.5 min=1 max=60 class="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs disabled:bg-slate-100 disabled:text-slate-400"></div></label></div><div class="mt-2.5 flex items-center gap-2"><button type=button class="flex-1 rounded bg-forge-navy px-2.5 py-1.5 font-mono text-xs font-bold text-white hover:bg-forge-navyDark">Apply Thread Callout to 3D</button><button type=button class="cad-bevel flex items-center gap-1 rounded bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-red-700 hover:bg-red-50">Flip Arrow (<!>)'),Z1=Ne('<div class=space-y-1><div class="font-mono text-[10px] font-bold uppercase text-slate-500">Active 3D Thread Callouts (<!>)'),K1=Ne('<div class="rounded border border-forge-border bg-slate-50/70 p-2.5"><div class="font-mono text-xs font-bold text-forge-navy">3. Tight Tolerance &amp; Reamer Matcher</div><div class="mt-1.5 flex flex-wrap gap-1"><button type=button class="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold hover:bg-slate-100">Std ±0.005" (±0.127mm)</button><button type=button class="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold hover:bg-slate-100">Tight ±0.001" (±0.025mm)</button><button type=button class="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold hover:bg-slate-100">Bearing ±0.0005" (±0.013mm)</button></div><div class="mt-2 grid grid-cols-2 gap-2 font-mono text-xs"><label class="flex flex-col gap-0.5"><span class="text-[10px] text-slate-500">+Tol (mm)</span><input type=number step=0.005 min=0.002 max=0.5 class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"></label><label class="flex flex-col gap-0.5"><span class="text-[10px] text-slate-500">-Tol (mm)</span><input type=number step=0.005 min=0.002 max=0.5 class="rounded border border-slate-300 bg-white px-2 py-1 text-xs">'),J1=Ne("<option> (Drill Ø<!>mm / max <!>mm)"),Q1=Ne('<button type=button class="mt-1.5 rounded bg-red-700 px-2 py-0.5 font-mono text-[11px] font-bold text-white hover:bg-red-800">Apply Suggested '),eM=Ne('<div class="rounded border border-red-300 bg-red-50 p-2 text-xs text-red-800"><div class="flex items-start gap-1.5"><div><div class="font-mono font-bold">Thread Tap-Drill / Depth Mismatch (Selection Preserved)</div><p class="mt-0.5 leading-snug">'),tM=Ne('<div class="flex items-start gap-1.5 rounded border border-amber-300 bg-amber-50 p-2 text-xs text-amber-900"><span>'),nM=Ne('<div class="flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2 py-1.5 font-mono text-xs text-emerald-800"><span>Valid Forge <!> callout (3xD limit <!> mm)'),iM=Ne("<div class=mt-2>"),rM=Ne('<div><button type=button class="truncate text-left"><span class="font-bold text-forge-navy"></span> <span class=text-slate-600>(<!>, <!>)</span><div class="truncate text-[10px] text-slate-400"></div></button><div class="ml-2 flex items-center gap-1"><button type=button title="Flip 3D Thread Entry Arrow"class="rounded border border-slate-300 bg-slate-50 p-1 text-red-700 hover:bg-red-50"></button><button type=button title="Remove Annotation"class="rounded border border-slate-300 bg-slate-50 p-1 text-slate-500 hover:text-red-700">'),sM=Ne('<div class="mt-2 rounded border border-slate-200 bg-white p-2 text-xs"><div class="flex items-center justify-between font-mono"><span class="font-bold text-forge-navy"></span><span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">Band <!> mm</span></div><p class="mt-1 text-[11px] leading-snug text-slate-600">'),aM=Ne('<div><input type=checkbox class="h-3.5 w-3.5 accent-forge-navy"><button type=button class="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"><div class=min-w-0><div class="flex items-center gap-1.5"><span class="rounded bg-slate-200/80 px-1 text-[10px] font-bold text-slate-700"></span><span class="truncate font-bold text-slate-800">. </span></div><div class="truncate text-[10px] text-slate-500"> · <!> RPM · F</div></div><div class="flex shrink-0 items-center gap-1.5"><span>m'),oM=Ne('<div class="mt-2 flex items-start gap-1.5 rounded border border-red-300 bg-red-50 p-2 text-xs text-red-800"><span>'),lM=Ne('<div class="rounded border border-forge-border bg-slate-50 p-2.5"><div class="flex items-center justify-between font-mono text-xs"><span class="flex items-center gap-1.5 font-bold text-forge-navy">Op <!> Override</span><span class="font-bold text-sky-800">MRR: <!> cm³/min · F<!> mm/min</span></div><div class="mt-2 space-y-2 font-mono text-xs"><label class="flex flex-col gap-0.5"><span class="text-[10px] font-bold uppercase text-slate-500">Forge Standard Tool Override</span><select class="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-forge-navy"></select></label><div class="grid grid-cols-3 gap-2"><label class="flex flex-col gap-0.5"><span class="text-[10px] font-bold uppercase text-slate-500">Stepdown ap (mm)</span><input type=number step=0.25 min=0.1 max=20 class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"></label><label class="flex flex-col gap-0.5"><span class="text-[10px] font-bold uppercase text-slate-500">Stepover (%)</span><input type=number step=5 min=5 max=100 class="rounded border border-slate-300 bg-white px-2 py-1 text-xs"></label><label class="flex flex-col gap-0.5"><span class="text-[10px] font-bold uppercase text-slate-500">Spindle RPM</span><input type=number step=250 min=500 max=24000 class="rounded border border-slate-300 bg-white px-2 py-1 text-xs">'),cM=Ne("<option> <!> Flat — Ø<!>mm (<!>mm reach)");function dM(n){const e=er.find(V=>V.id===n.initialPresetId)??er[1],[t,i]=et(e.id),[r,s]=et(null),[a,o]=et(null),[l,c]=et(!1),[d,u]=et(e.materialId),[h,p]=et("dfm"),[g,x]=et(null),[m,f]=et(!1),[w,M]=et([]),[_,C]=et("M6"),[R,I]=et(!0),[L,E]=et(10),[v,P]=et(!1),[k,G]=et(.013),[K,se]=et(.013),[X,ue]=et([]),[J,be]=et(null),[we,Te]=et(!1);let ze;const tt=Qe(()=>t()==="__uploaded__"&&r()?r():er.find(V=>V.id===t())??er[0]),D=Qe(()=>{const V=tt();return{...l()&&V.applyAutoFix?V.applyAutoFix():V,materialId:d()}}),W=Qe(()=>_m(D())),z=Qe(()=>fr(D().materialId)),ne=Qe(()=>{const V=D().volumeMm3,Q=z();return V*Q.trueDensityGPerMm3}),xe=Qe(()=>D().features.filter(V=>V.kind==="hole"||V.kind==="bore")),Y=Qe(()=>{const V=xe(),Q=g();if(Q){const Ee=V.find(fe=>fe.faceId===Q);if(Ee)return Ee}return V[0]??null});wi(()=>{n.onPartEvaluated?.(D(),W())}),wi(()=>{const V=D();W();const Q=Vc(V);ue(Q),be(Q[0]?.id??null)}),wi(()=>{const V=Y();if(!V)return;const Q=w().find(Ee=>Ee.faceId===V.faceId);if(Q)C(Q.threadSize),I(Q.throughHole),E(Q.threadDepthMm),P(Q.flippedDirection);else{const Ee=Wr(V.diameterMm??5);C(Ee?.size??"M6"),I(!!V.throughHole),E(Math.min(V.depthMm??10,Ee?.maxDepthMm??V.depthMm??10)),P(!1)}});const me=Qe(()=>{const V=Y();return V?pm(V.diameterMm??0,V.depthMm??0,R(),_(),L()):null}),te=Qe(()=>{const V=Y();return!V||!V.diameterMm?null:mm(V.diameterMm,k(),K())}),O=Qe(()=>ym(D(),X())),q=Qe(()=>Sm(D(),X())),T=Qe(()=>X().filter(V=>V.enabled).reduce((V,Q)=>V+Q.estimatedMinutes,0)),ge=Qe(()=>X().find(V=>V.id===J())??X()[0]??null),oe=V=>{const Q=er.find(Ee=>Ee.id===V);Q&&(i(V),c(!1),u(Q.materialId),x(null),M([]),o(null))},ve=async V=>{o(null);try{const Q=await V.text(),Ee=um(V.name,Q);s(Ee),i("__uploaded__"),c(!1),u(Ee.materialId),x(null),M([])}catch(Q){o(Q instanceof Error?Q.message:"Failed to parse STEP file.")}},re=V=>{const Q=V.currentTarget,Ee=Q.files?.[0];Ee&&ve(Ee),Q.value=""},Ae=()=>{const V=Y(),Q=me();if(!V||!Q)return;const Ee={id:`thr-${V.faceId}`,faceId:V.faceId,featureName:V.name,holeDiameterMm:V.diameterMm??0,holeDepthMm:V.depthMm??0,throughHole:R(),standard:"metric",threadSize:_(),threadDepthMm:L(),flippedDirection:v(),validation:Q};M(fe=>{const ye=fe.findIndex($e=>$e.faceId===V.faceId);if(ye>=0){const $e=[...fe];return $e[ye]=Ee,$e}return[...fe,Ee]}),x(V.faceId)},pe=V=>{const Q=V??Y()?.faceId;Q&&((!V||V===Y()?.faceId)&&P(Ee=>!Ee),M(Ee=>Ee.some(ye=>ye.faceId===Q)?Ee.map(ye=>ye.faceId===Q?{...ye,flippedDirection:!ye.flippedDirection}:ye):Ee))},A=V=>{M(Q=>Q.filter(Ee=>Ee.faceId!==V))},b=(V,Q,Ee=!1)=>{const fe=D();ue(ye=>ye.map($e=>$e.id===V?tr({...$e,...Q},fe.materialId,fe,Ee):$e))},H=()=>{const V=Vc(D(),W());ue(V),be(V[0]?.id??null)},le=async()=>{try{await navigator.clipboard.writeText(q()),Te(!0),window.setTimeout(()=>Te(!1),1800)}catch{}},ie=()=>{const V=new Blob([q()],{type:"text/plain;charset=utf-8"}),Q=URL.createObjectURL(V),Ee=document.createElement("a");Ee.href=Q,Ee.download=`${D().id}.nc`,Ee.click(),URL.revokeObjectURL(Q)},ae=Qe(()=>{const V=D(),Q=W(),Ee=Q.failCount>0?`${Q.failCount} FAIL${Q.warnCount>0?` · ${Q.warnCount} WARN`:""}`:Q.warnCount>0?`${Q.warnCount} WARN (REACH)`:"ALL PASS (3xD)";if(V.observedForgeQuoteUsd!==void 0&&V.observedForgeStatus==="PASS"){const fe=Q.failCount>0;return{text:`Forge Live: $${V.observedForgeQuoteUsd.toFixed(2)} PASS  →  Workbench DFM: ${Ee}`,tone:fe?"border-red-300 bg-red-50 text-red-800":"border-emerald-300 bg-emerald-50 text-emerald-800"}}return V.observedForgeStatus==="TOO_BIG"?{text:`Forge Live: TOO_BIG  →  Workbench DFM: ${Ee}`,tone:"border-red-300 bg-red-50 text-red-800"}:{text:`Forge Tool Library Check  →  Workbench DFM: ${Ee}`,tone:Q.failCount>0?"border-red-300 bg-red-50 text-red-800":Q.warnCount>0?"border-amber-300 bg-amber-50 text-amber-800":"border-emerald-300 bg-emerald-50 text-emerald-800"}}),Ie=V=>{V.preventDefault();const Q=V.dataTransfer?.files?.[0];Q&&ve(Q)};return(()=>{var V=O1(),Q=V.firstChild,Ee=Q.firstChild,fe=Ee.firstChild,ye=fe.nextSibling,$e=ye.nextSibling,je=$e.firstChild,Be=Ee.nextSibling,ht=Be.firstChild,nt=ht.firstChild,Rt=nt.nextSibling,F=ht.nextSibling,De=Q.nextSibling,ce=De.firstChild,he=ce.firstChild,Fe=he.nextSibling,Ue=Fe.firstChild,it=Ue.firstChild,Dt=it.nextSibling,Kt=Dt.firstChild,bt=Kt.nextSibling,Ce=bt.nextSibling,xt=Ce.nextSibling;xt.nextSibling;var Jt=Dt.nextSibling,yn=Jt.firstChild,Vt=yn.nextSibling,mn=Vt.nextSibling,on=mn.nextSibling;on.nextSibling;var Sn=Ue.nextSibling,ee=Sn.firstChild,rt=ee.nextSibling,Ct=rt.firstChild,Tt=rt.nextSibling,at=Tt.firstChild,It=at.nextSibling;It.nextSibling;var qt=Sn.nextSibling,Tn=qt.firstChild,Mt=Tn.nextSibling,Gt=Mt.nextSibling,S=Gt.firstChild,U=S.nextSibling;U.nextSibling;var Z=qt.nextSibling,j=Z.firstChild,B=j.nextSibling,_e=B.nextSibling,Re=ce.nextSibling,Oe=Re.firstChild,Pe=Oe.firstChild,He=Pe.firstChild,Ze=He.nextSibling,Ge=Pe.nextSibling,pt=Ge.firstChild,ft=Ge.nextSibling,$t=ft.firstChild;V.addEventListener("drop",Ie),V.addEventListener("dragover",Me=>Me.preventDefault()),y(Ee,N(an,{each:er,children:Me=>(()=>{var Se=$1();return Se.$$click=()=>oe(Me.id),y(Se,()=>Me.name),qe(()=>sn(Se,`rounded px-2.5 py-1 font-mono text-xs font-semibold transition ${t()===Me.id?"cad-bevel-active bg-forge-navy text-white":"cad-bevel bg-slate-50 text-slate-700 hover:bg-slate-100"}`)),Se})()}),ye),y(Ee,N(Xe,{get when(){return r()},children:Me=>(()=>{var Se=k1();return Se.firstChild,Se.$$click=()=>{i("__uploaded__"),c(!1)},y(Se,()=>Me().name,null),qe(()=>sn(Se,`rounded px-2.5 py-1 font-mono text-xs font-semibold transition ${t()==="__uploaded__"?"cad-bevel-active bg-sky-700 text-white":"cad-bevel bg-sky-50 text-sky-800 hover:bg-sky-100"}`)),Se})()}),ye),ye.addEventListener("change",re);var Bt=ze;return typeof Bt=="function"?Fs(Bt,ye):ze=ye,$e.$$click=()=>ze?.click(),y($e,N(em,{class:"h-3.5 w-3.5"}),je),Rt.addEventListener("change",Me=>u(Me.currentTarget.value)),y(Rt,N(an,{each:dl,children:Me=>(()=>{var Se=su();return y(Se,()=>Me.label),qe(()=>Se.value=Me.id),Se})()})),y(F,()=>ae().text),y(V,N(Xe,{get when(){return a()},children:Me=>(()=>{var Se=B1(),lt=Se.firstChild,Ke=lt.nextSibling;return y(lt,N(Ts,{class:"h-4 w-4 shrink-0"}),null),y(lt,Me,null),Ke.$$click=()=>o(null),Se})()}),De),y(ce,N(Xe,{get when(){return Vn(()=>!!tt().applyAutoFix)()&&(W().failCount>0||l())},get children(){var Me=L1(),Se=Me.firstChild,lt=Se.firstChild,Ke=lt.firstChild,ct=Ke.nextSibling,wt=Se.nextSibling;return y(Se,N(zc,{class:"mt-0.5 h-4 w-4 shrink-0 text-amber-700"}),lt),y(Ke,()=>l()?"Geometry Auto-Fix Active — All 3 Unmachinable Violations Resolved":"3 Unmachinable Geometry Violations Caught Before Shop Floor"),y(ct,()=>tt().autoFixDescription),wt.$$click=()=>c(ot=>!ot),y(wt,N(Xe,{get when(){return l()},get fallback(){return N(zc,{class:"h-3.5 w-3.5"})},get children(){return N(Kp,{class:"h-3.5 w-3.5"})}}),null),y(wt,()=>l()?"Undo / Restore Broken STEP":"Apply Geometry Auto-Fix",null),qe(ot=>{var zt=`flex flex-wrap items-center justify-between gap-2 rounded border px-3 py-2 ${l()?"border-emerald-300 bg-emerald-50 text-emerald-900":"border-amber-300 bg-amber-50 text-amber-950"}`,dt=`flex shrink-0 items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs font-bold shadow-sm transition ${l()?"border border-emerald-600 bg-white text-emerald-800 hover:bg-emerald-100":"bg-forge-navy text-white hover:bg-forge-navyDark"}`;return zt!==ot.e&&sn(Me,ot.e=zt),dt!==ot.t&&sn(wt,ot.t=dt),ot},{e:void 0,t:void 0}),Me}}),he),y(he,N(I1,{get part(){return D()},get dfmReport(){return W()},get selectedFaceId(){return g()},onSelectFace:Me=>{if(x(Me),Me){const Se=D().features.find(lt=>lt.faceId===Me);Se&&(Se.kind==="hole"||Se.kind==="bore")&&h()}},get threadAnnotations(){return w()},get toolpaths(){return O()},get activeOpId(){return Vn(()=>h()==="cam")()?J():null},get showToolpaths(){return m()},onToggleToolpaths:()=>f(Me=>!Me)})),y(Dt,()=>D().bboxMm[0],Kt),y(Dt,()=>D().bboxMm[1],bt),y(Dt,()=>D().bboxMm[2],xt),y(Jt,()=>(D().bboxMm[0]/25.4).toFixed(2),yn),y(Jt,()=>(D().bboxMm[1]/25.4).toFixed(2),Vt),y(Jt,()=>(D().bboxMm[2]/25.4).toFixed(2),on),y(rt,()=>(D().volumeMm3/1e3).toFixed(2),Ct),y(Tt,()=>ne().toFixed(1),at),y(Tt,()=>(ne()/453.592).toFixed(2),It),y(Mt,()=>z().shortLabel),y(Gt,()=>D().finishId,S),y(Gt,()=>z().sfm,U),y(B,(()=>{var Me=Vn(()=>!!D().observedForgeQuoteUsd);return()=>Me()?`Live Quote: $${D().observedForgeQuoteUsd?.toFixed(2)}`:Vn(()=>D().observedForgeStatus==="TOO_BIG")()?"Live Status: TOO_BIG":`${D().features.length} CAD Features`})()),y(_e,()=>D().sourceNote),Pe.$$click=()=>p("dfm"),y(Pe,N(Tu,{class:"h-3.5 w-3.5"}),He),y(Ze,()=>W().findings.length),Ge.$$click=()=>p("annotations"),y(Ge,N(wu,{class:"h-3.5 w-3.5"}),pt),y(Ge,N(Xe,{get when(){return w().length>0},get children(){var Me=D1();return y(Me,()=>w().length),Me}}),null),ft.$$click=()=>{p("cam"),f(!0)},y(ft,N($f,{class:"h-3.5 w-3.5"}),$t),y(Re,N(Xe,{get when(){return h()==="dfm"},get children(){var Me=N1(),Se=Me.firstChild,lt=Se.firstChild,Ke=lt.firstChild,ct=Ke.nextSibling,wt=lt.nextSibling,ot=wt.firstChild,zt=ot.nextSibling,dt=wt.nextSibling,Pt=dt.firstChild,Ut=Pt.nextSibling,Ft=dt.nextSibling,de=Ft.firstChild,Ve=de.nextSibling,st=Ve.firstChild,Yt=Ve.nextSibling,ln=Yt.firstChild,en=ln.nextSibling;en.nextSibling;var Wt=Se.nextSibling;return y(ct,()=>W().failCount),y(zt,()=>W().warnCount),y(Ut,()=>W().passCount),y(Ve,()=>W().estimatedCycleMinutes.toFixed(1),st),y(Yt,()=>W().baseCycleMinutes.toFixed(1),en),y(Wt,N(an,{get each(){return W().findings},children:ut=>{const Xt=()=>g()===ut.faceId;return(()=>{var tn=X1(),mt=tn.firstChild,Ye=mt.firstChild,cn=Ye.firstChild,dn=Ye.nextSibling,kt=mt.nextSibling,wn=kt.firstChild,hn=wn.nextSibling,vn=hn.firstChild,Un=vn.nextSibling;Un.nextSibling;var yt=kt.nextSibling;return tn.$$click=()=>x(ut.faceId),y(Ye,N(Xe,{get when(){return ut.severity==="fail"},get children(){return N(Ts,{class:"h-4 w-4 shrink-0 text-red-600"})}}),cn),y(Ye,N(Xe,{get when(){return ut.severity==="warn"},get children(){return N(sr,{class:"h-4 w-4 shrink-0 text-amber-600"})}}),cn),y(Ye,N(Xe,{get when(){return ut.severity==="pass"},get children(){return N($s,{class:"h-4 w-4 shrink-0 text-emerald-600"})}}),cn),y(cn,()=>ut.title),y(dn,()=>ut.code),y(kt,()=>ut.featureName,wn),y(hn,()=>ut.faceId,Un),y(yt,()=>ut.detail),y(tn,N(Xe,{get when(){return ut.matchedTool||ut.reachRatio!==void 0},get children(){var Ot=V1();return y(Ot,N(Xe,{get when(){return ut.matchedTool},get children(){var St=z1();return St.firstChild,y(St,()=>ut.matchedTool,null),St}}),null),y(Ot,N(Xe,{get when(){return ut.reachRatio!==void 0},get children(){var St=H1(),nn=St.firstChild,Cn=nn.nextSibling;return Cn.nextSibling,y(St,()=>ut.reachRatio,Cn),St}}),null),y(Ot,N(Xe,{get when(){return ut.cycleTimeMultiplier>1},get children(){var St=G1(),nn=St.firstChild;return y(St,()=>ut.cycleTimeMultiplier.toFixed(2),nn),St}}),null),Ot}}),null),y(tn,N(Xe,{get when(){return ut.recommendation},get children(){var Ot=W1();return Ot.firstChild,y(Ot,()=>ut.recommendation,null),Ot}}),null),qe(()=>sn(tn,`w-full rounded border p-2.5 text-left transition ${Xt()?"border-blue-600 bg-blue-50/60 ring-1 ring-blue-500":ut.severity==="fail"?"border-red-200 bg-red-50/35 hover:border-red-400":ut.severity==="warn"?"border-amber-200 bg-amber-50/35 hover:border-amber-400":"border-slate-200 bg-white hover:border-slate-300"}`)),tn})()}})),Me}}),null),y(Re,N(Xe,{get when(){return h()==="annotations"},get children(){var Me=U1(),Se=Me.firstChild,lt=Se.firstChild,Ke=lt.firstChild,ct=Ke.nextSibling,wt=ct.firstChild,ot=lt.nextSibling;return y(ct,()=>xe().length,wt),y(ot,N(an,{get each(){return xe()},children:zt=>{const dt=()=>Y()?.faceId===zt.faceId,Pt=()=>Wr(zt.diameterMm??0);return(()=>{var Ut=q1(),Ft=Ut.firstChild,de=Ft.nextSibling;return de.firstChild,Ut.$$click=()=>x(zt.faceId),y(Ft,()=>zt.name),y(de,()=>zt.diameterMm?.toFixed(1),null),y(de,(()=>{var Ve=Vn(()=>!!Pt());return()=>Ve()?` → ${Pt()?.size}`:""})(),null),qe(()=>sn(Ut,`flex items-center justify-between rounded border px-2 py-1.5 text-left font-mono text-xs transition ${dt()?"border-blue-600 bg-blue-50 text-blue-950":"border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"}`)),Ut})()}})),y(Me,N(Xe,{get when(){return Y()},get fallback(){return Y1()},children:zt=>{const dt=()=>Wr(zt().diameterMm??0);return[(()=>{var Pt=j1(),Ut=Pt.firstChild,Ft=Ut.firstChild,de=Ft.nextSibling,Ve=de.firstChild,st=Ve.nextSibling,Yt=st.nextSibling,ln=Yt.nextSibling;ln.nextSibling;var en=Ut.nextSibling,Wt=en.firstChild,ut=Wt.firstChild,Xt=ut.nextSibling,tn=Wt.nextSibling,mt=tn.firstChild,Ye=mt.nextSibling,cn=Ye.firstChild,dn=cn.nextSibling,kt=en.nextSibling,wn=kt.firstChild,hn=wn.nextSibling,vn=hn.firstChild,Un=vn.nextSibling;return Un.nextSibling,y(de,()=>zt().diameterMm?.toFixed(2),st),y(de,()=>zt().depthMm?.toFixed(1),ln),Xt.addEventListener("change",yt=>C(yt.currentTarget.value)),y(Xt,N(an,{each:ja,children:yt=>(()=>{var Ot=J1(),St=Ot.firstChild,nn=St.nextSibling,Cn=nn.nextSibling,We=Cn.nextSibling;return We.nextSibling,y(Ot,()=>yt.size,St),y(Ot,()=>yt.tapDrillMm,nn),y(Ot,()=>yt.maxDepthMm,We),qe(()=>Ot.value=yt.size),Ot})()})),cn.$$click=()=>I(yt=>!yt),y(cn,()=>R()?"THRU":"BLIND"),dn.$$input=yt=>{const Ot=Number.parseFloat(yt.currentTarget.value);Number.isFinite(Ot)&&E(Ot)},y(Pt,N(Xe,{get when(){return me()},children:yt=>(()=>{var Ot=iM();return y(Ot,N(Xe,{get when(){return yt().error},get children(){var St=eM(),nn=St.firstChild,Cn=nn.firstChild,We=Cn.firstChild,gn=We.nextSibling;return y(nn,N(Ts,{class:"mt-0.5 h-4 w-4 shrink-0 text-red-600"}),Cn),y(gn,()=>yt().error),y(Cn,N(Xe,{get when(){return yt().suggestedSize},get children(){var On=Q1();return On.firstChild,On.$$click=()=>{const bn=ja.find(vi=>vi.size===yt().suggestedSize);bn&&(C(bn.size),R()||E(Math.min(zt().depthMm??bn.maxDepthMm,bn.maxDepthMm)))},y(On,()=>yt().suggestedSize,null),On}}),null),St}}),null),y(Ot,N(Xe,{get when(){return Vn(()=>!yt().error)()&&yt().warning},get children(){var St=tM(),nn=St.firstChild;return y(St,N(sr,{class:"mt-0.5 h-4 w-4 shrink-0 text-amber-600"}),nn),y(nn,()=>yt().warning),St}}),null),y(Ot,N(Xe,{get when(){return Vn(()=>!!yt().valid)()&&!yt().warning},get children(){var St=nM(),nn=St.firstChild,Cn=nn.firstChild,We=Cn.nextSibling,gn=We.nextSibling,On=gn.nextSibling;return On.nextSibling,y(St,N($s,{class:"h-4 w-4 shrink-0 text-emerald-600"}),nn),y(nn,_,We),y(nn,()=>yt().maxAllowedDepthMm?.toFixed(1),On),y(nn,(()=>{var bn=Vn(()=>!!dt());return()=>bn()?` · Auto-matched from Ø${zt().diameterMm}mm`:""})(),null),St}}),null),Ot})()}),kt),wn.$$click=Ae,hn.$$click=()=>pe(),y(hn,N(kc,{class:"h-3.5 w-3.5"}),vn),y(hn,()=>v()?"+Z":"-Z",Un),qe(yt=>{var Ot=`rounded border px-2 py-1 text-[11px] font-bold ${R()?"border-forge-navy bg-forge-navy text-white":"border-slate-300 bg-white text-slate-700"}`,St=R();return Ot!==yt.e&&sn(cn,yt.e=Ot),St!==yt.t&&(dn.disabled=yt.t=St),yt},{e:void 0,t:void 0}),qe(()=>Xt.value=_()),qe(()=>dn.value=L()),Pt})(),N(Xe,{get when(){return w().length>0},get children(){var Pt=Z1(),Ut=Pt.firstChild,Ft=Ut.firstChild,de=Ft.nextSibling;return de.nextSibling,y(Ut,()=>w().length,de),y(Pt,N(an,{get each(){return w()},children:Ve=>(()=>{var st=rM(),Yt=st.firstChild,ln=Yt.firstChild,en=ln.nextSibling,Wt=en.nextSibling,ut=Wt.firstChild,Xt=ut.nextSibling,tn=Xt.nextSibling,mt=tn.nextSibling;mt.nextSibling;var Ye=Wt.nextSibling,cn=Yt.nextSibling,dn=cn.firstChild,kt=dn.nextSibling;return Yt.$$click=()=>x(Ve.faceId),y(ln,()=>Ve.threadSize),y(Wt,(()=>{var wn=Vn(()=>!!Ve.throughHole);return()=>wn()?"THRU":`${Ve.threadDepthMm}mm`})(),Xt),y(Wt,()=>Ve.flippedDirection?"Flipped +Z":"Top -Z",mt),y(Ye,()=>Ve.faceId),dn.$$click=()=>pe(Ve.faceId),y(dn,N(kc,{class:"h-3 w-3"})),kt.$$click=()=>A(Ve.faceId),y(kt,N(Gp,{class:"h-3 w-3"})),qe(()=>sn(st,`flex items-center justify-between rounded border px-2 py-1.5 font-mono text-xs ${Ve.validation.valid?"border-slate-200 bg-white":"border-red-300 bg-red-50"}`)),st})()}),null),Pt}}),(()=>{var Pt=K1(),Ut=Pt.firstChild,Ft=Ut.nextSibling,de=Ft.firstChild,Ve=de.nextSibling,st=Ve.nextSibling,Yt=Ft.nextSibling,ln=Yt.firstChild,en=ln.firstChild,Wt=en.nextSibling,ut=ln.nextSibling,Xt=ut.firstChild,tn=Xt.nextSibling;return de.$$click=()=>{G(.127),se(.127)},Ve.$$click=()=>{G(.025),se(.025)},st.$$click=()=>{G(.013),se(.013)},Wt.$$input=mt=>{const Ye=Number.parseFloat(mt.currentTarget.value);Number.isFinite(Ye)&&G(Ye)},tn.$$input=mt=>{const Ye=Number.parseFloat(mt.currentTarget.value);Number.isFinite(Ye)&&se(Ye)},y(Pt,N(Xe,{get when(){return te()},children:mt=>(()=>{var Ye=sM(),cn=Ye.firstChild,dn=cn.firstChild,kt=dn.nextSibling,wn=kt.firstChild,hn=wn.nextSibling;hn.nextSibling;var vn=cn.nextSibling;return y(dn,(()=>{var Un=Vn(()=>mt().method==="reamer");return()=>Un()?`Chucking Reamer: ${mt().matchedReamerIn}`:mt().method==="bore_interpolate_mic"?"Bore Interpolate + 3-Pt Bore Mic":'Standard CNC Mill (±0.005")'})()),y(kt,()=>mt().totalBandMm.toFixed(3),hn),y(vn,()=>mt().note),Ye})()}),null),qe(()=>Wt.value=k()),qe(()=>tn.value=K()),Pt})()]}}),null),Me}}),null),y(Re,N(Xe,{get when(){return h()==="cam"},get children(){var Me=F1(),Se=Me.firstChild,lt=Se.firstChild,Ke=lt.firstChild,ct=Ke.firstChild,wt=Ke.nextSibling,ot=wt.nextSibling,zt=ot.firstChild,dt=zt.nextSibling;dt.nextSibling;var Pt=lt.nextSibling,Ut=Pt.firstChild,Ft=Se.nextSibling,de=Ft.firstChild,Ve=de.nextSibling,st=Ve.firstChild,Yt=st.firstChild,ln=Yt.firstChild,en=ln.nextSibling;en.nextSibling;var Wt=Yt.nextSibling,ut=Wt.firstChild,Xt=ut.nextSibling,tn=Xt.firstChild,mt=st.nextSibling;return y(Ke,()=>X().filter(Ye=>Ye.enabled).length,ct),y(ot,()=>T().toFixed(2),dt),Pt.$$click=H,y(Pt,N(Eu,{class:"h-3 w-3"}),Ut),y(de,N(an,{get each(){return X()},children:Ye=>{const cn=()=>ge()?.id===Ye.id;return(()=>{var dn=aM(),kt=dn.firstChild,wn=kt.nextSibling,hn=wn.firstChild,vn=hn.firstChild,Un=vn.firstChild,yt=Un.nextSibling,Ot=yt.firstChild,St=vn.nextSibling,nn=St.firstChild,Cn=nn.nextSibling;Cn.nextSibling;var We=hn.nextSibling,gn=We.firstChild,On=gn.firstChild;return kt.addEventListener("change",bn=>b(Ye.id,{enabled:bn.currentTarget.checked})),wn.$$click=()=>{be(Ye.id),x(Ye.faceId),f(!0)},y(Un,()=>Ye.setup.replace("_Z_PLUS"," Z+").replace("_Z_MINUS"," Z-").replace("_4TH_AXIS"," 4AX")),y(yt,()=>Ye.order,Ot),y(yt,()=>Ye.name,null),y(St,()=>Ye.toolLabel,nn),y(St,()=>Ye.spindleRpm,Cn),y(St,()=>Ye.feedMmMin,null),y(We,N(Xe,{get when(){return Ye.warning},get children(){return N(sr,{class:"h-3.5 w-3.5 text-red-600"})}}),gn),y(gn,()=>Ye.estimatedMinutes.toFixed(1),On),qe(bn=>{var vi=`flex items-center gap-2 rounded border px-2 py-1.5 font-mono text-xs transition ${cn()?"border-blue-600 bg-blue-50":Ye.warning?"border-red-200 bg-red-50/40":"border-slate-200 bg-white hover:bg-slate-50"}`,Li=`rounded px-1.5 py-0.5 text-[10px] font-bold ${Ye.toolClass==="8xD"?"bg-amber-200 text-amber-900":Ye.toolClass==="5xD"?"bg-amber-100 text-amber-800":"bg-slate-100 text-slate-700"}`;return vi!==bn.e&&sn(dn,bn.e=vi),Li!==bn.t&&sn(gn,bn.t=Li),bn},{e:void 0,t:void 0}),qe(()=>kt.checked=Ye.enabled),dn})()}})),y(Ft,N(Xe,{get when(){return ge()},children:Ye=>(()=>{var cn=lM(),dn=cn.firstChild,kt=dn.firstChild,wn=kt.firstChild,hn=wn.nextSibling;hn.nextSibling;var vn=kt.nextSibling,Un=vn.firstChild,yt=Un.nextSibling,Ot=yt.nextSibling,St=Ot.nextSibling;St.nextSibling;var nn=dn.nextSibling,Cn=nn.firstChild,We=Cn.firstChild,gn=We.nextSibling,On=Cn.nextSibling,bn=On.firstChild,vi=bn.firstChild,Li=vi.nextSibling,us=bn.nextSibling,js=us.firstChild,hs=js.nextSibling,Zs=us.nextSibling,Ks=Zs.firstChild,fs=Ks.nextSibling;return y(kt,N(Lp,{class:"h-3.5 w-3.5"}),wn),y(kt,()=>Ye().order,hn),y(vn,()=>Ye().mrrCm3Min.toFixed(2),yt),y(vn,()=>Ye().feedMmMin,St),y(cn,N(Xe,{get when(){return Ye().warning},get children(){var rn=oM(),Qt=rn.firstChild;return y(rn,N(sr,{class:"mt-0.5 h-4 w-4 shrink-0 text-red-600"}),Qt),y(Qt,()=>Ye().warning),rn}}),nn),gn.addEventListener("change",rn=>{const Qt=rn.currentTarget.value,Xn=Ua.find(br=>br.id===Qt);Xn&&b(Ye().id,{toolId:Xn.id,toolLabel:`${Xn.series} ${Xn.fractional} Flat (Ø${Xn.diameterMm}mm)`,toolDiameterMm:Xn.diameterMm,toolReachMm:Xn.reachMm,toolClass:Xn.series},!0)}),y(gn,N(Xe,{get when(){return!Ua.some(rn=>rn.id===Ye().toolId)},get children(){var rn=su();return y(rn,()=>Ye().toolLabel),qe(()=>rn.value=Ye().toolId),rn}}),null),y(gn,N(an,{each:Ua,children:rn=>(()=>{var Qt=cM(),Xn=Qt.firstChild,br=Xn.nextSibling,Js=br.nextSibling,ps=Js.nextSibling,Qs=ps.nextSibling,Dc=Qs.nextSibling;return Dc.nextSibling,y(Qt,()=>rn.series,Xn),y(Qt,()=>rn.fractional,br),y(Qt,()=>rn.diameterMm,ps),y(Qt,()=>rn.reachMm,Dc),qe(()=>Qt.value=rn.id),Qt})()}),null),Li.$$input=rn=>{const Qt=Number.parseFloat(rn.currentTarget.value);Number.isFinite(Qt)&&Qt>0&&b(Ye().id,{stepdownMm:Qt})},hs.$$input=rn=>{const Qt=Number.parseFloat(rn.currentTarget.value);Number.isFinite(Qt)&&Qt>=5&&b(Ye().id,{stepoverPct:Qt})},fs.$$input=rn=>{const Qt=Number.parseInt(rn.currentTarget.value,10);Number.isFinite(Qt)&&Qt>=500&&b(Ye().id,{spindleRpm:Qt})},qe(()=>gn.value=Ye().toolId),qe(()=>Li.value=Ye().stepdownMm),qe(()=>hs.value=Ye().stepoverPct),qe(()=>fs.value=Ye().spindleRpm),cn})()}),Ve),y(Yt,()=>q().split(`
`).length,en),ut.$$click=()=>void le(),y(ut,N(Xe,{get when(){return we()},get fallback(){return N(zf,{class:"h-3 w-3"})},get children(){return N(yf,{class:"h-3 w-3 text-emerald-400"})}}),null),y(ut,()=>we()?"Copied":"Copy",null),Xt.$$click=ie,y(Xt,N(jf,{class:"h-3 w-3"}),tn),y(mt,q),Me}}),null),qe(Me=>{var Se=`rounded border px-2.5 py-1 font-mono text-xs font-bold ${ae().tone}`,lt=D().sourceNote,Ke=D().sourceNote,ct=`flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 font-bold transition ${h()==="dfm"?"border-forge-navy bg-white text-forge-navy":"border-transparent text-slate-500 hover:text-slate-800"}`,wt=`rounded px-1.5 py-0.2 text-[10px] ${W().failCount>0?"bg-red-100 text-red-700":W().warnCount>0?"bg-amber-100 text-amber-800":"bg-emerald-100 text-emerald-700"}`,ot=`flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 font-bold transition ${h()==="annotations"?"border-forge-navy bg-white text-forge-navy":"border-transparent text-slate-500 hover:text-slate-800"}`,zt=`flex items-center justify-center gap-1.5 border-b-2 px-2 py-2.5 font-bold transition ${h()==="cam"?"border-forge-navy bg-white text-forge-navy":"border-transparent text-slate-500 hover:text-slate-800"}`;return Se!==Me.e&&sn(F,Me.e=Se),lt!==Me.t&&Jr(B,"title",Me.t=lt),Ke!==Me.a&&Jr(_e,"title",Me.a=Ke),ct!==Me.o&&sn(Pe,Me.o=ct),wt!==Me.i&&sn(Ze,Me.i=wt),ot!==Me.n&&sn(Ge,Me.n=ot),zt!==Me.s&&sn(ft,Me.s=zt),Me},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),qe(()=>Rt.value=d()),V})()}_r(["click","input"]);const xh=45e3,rl=["STOCK_CUT","OP1_MILLING","OP2_MILLING","DEBURR","FINISHING_VENDOR","CMM_INSPECTION","PACKED"],Br={STOCK_CUT:"Stock Cut",OP1_MILLING:"Op 1 Mill",OP2_MILLING:"Op 2 Mill",DEBURR:"Deburr",FINISHING_VENDOR:"Finishing Vendor",CMM_INSPECTION:"CMM Inspection",PACKED:"Packed",SCRAPPED:"Scrapped"};let au=0;function Wn(n,e,t,i,r){return au+=1,{id:`evt-${r}-${au}`,timestamp:r,channel:n,actor:e,type:t,summary:i}}function Ds(n,e,t="operatorNote"){return`unit:${n}:${e}:${t}`}function sl(n){if(n==="SCRAPPED"||n==="PACKED")return null;const e=rl.indexOf(n);return e===-1||e>=rl.length-1?null:rl[e+1]}function _h(n){const e=n.filter(t=>t.stage!=="SCRAPPED");return e.length===0?"REVIEW":e.every(t=>t.stage==="PACKED")?"COMPLETE":e.every(t=>t.stage==="STOCK_CUT")?"BACKLOG":"DOING"}function Vs(n=Date.now()){const e=[{orderId:"ORD-412",customer:"Boston Dynamics",isReservedMachine:!0,reservedMachineId:"RM-2",partId:"motor_mount_bracket",partName:"motor_mount_bracket",materialId:"alum6061",finishLabel:"Black Ano II",finishVendor:"ISO Anodizing",qtyOrdered:5,slaHoursRemaining:14,status:"DOING",units:[{unitId:"U1",orderId:"ORD-412",partId:"motor_mount_bracket",partName:"motor_mount_bracket",stage:"OP2_MILLING",machineId:"MILL-02 (RM-2)",quotedCycleMin:18.5,actualCycleMin:18.2,spindleLoadPct:61,feedHoldCount:0,operatorNote:"Op 2 soft-jaw datum probed within ±0.01 mm",updatedAt:n-42e4,version:3},{unitId:"U2",orderId:"ORD-412",partId:"motor_mount_bracket",partName:"motor_mount_bracket",stage:"OP2_MILLING",machineId:"MILL-02 (RM-2)",quotedCycleMin:18.5,actualCycleMin:19,spindleLoadPct:64,feedHoldCount:0,operatorNote:"Staged on pallet 2 for Op 2 pocket finish",updatedAt:n-36e4,version:3},{unitId:"U3",orderId:"ORD-412",partId:"motor_mount_bracket",partName:"motor_mount_bracket",stage:"DEBURR",machineId:"BENCH-02",quotedCycleMin:18.5,actualCycleMin:17.9,spindleLoadPct:0,feedHoldCount:0,operatorNote:"Chamfers deburred; ready for ISO Anodizing lot carrier",updatedAt:n-24e4,version:4},{unitId:"U4",orderId:"ORD-412",partId:"motor_mount_bracket",partName:"motor_mount_bracket",stage:"OP2_MILLING",machineId:"MILL-03 (RM-2)",quotedCycleMin:18.5,actualCycleMin:21.6,spindleLoadPct:84,feedHoldCount:1,operatorNote:'Spindle load rising on 3/16" 5xD pocket finish pass — inspect flute wear',updatedAt:n-9e4,version:3},{unitId:"U5",orderId:"ORD-412",partId:"motor_mount_bracket",partName:"motor_mount_bracket",stage:"CMM_INSPECTION",machineId:"CMM-01",quotedCycleMin:18.5,actualCycleMin:18.1,spindleLoadPct:0,feedHoldCount:0,operatorNote:"Bearing bore Ø12.00 +0.015/-0.000 passed first-article CMM",updatedAt:n-15e4,version:6}]},{orderId:"ORD-418",customer:"Lumafield",isReservedMachine:!1,partId:"optics_housing_v3",partName:"optics_housing_v3",materialId:"alum7075",finishLabel:"Chem Film - Clear",finishVendor:"West Tech",qtyOrdered:3,slaHoursRemaining:26,status:"DOING",units:[{unitId:"U1",orderId:"ORD-418",partId:"optics_housing_v3",partName:"optics_housing_v3",stage:"FINISHING_VENDOR",machineId:null,vendor:"West Tech",quotedCycleMin:24,actualCycleMin:23.4,spindleLoadPct:0,feedHoldCount:0,operatorNote:"Checked in at West Tech for MIL-DTL-5541 Clear Chem Film",updatedAt:n-54e4,version:5},{unitId:"U2",orderId:"ORD-418",partId:"optics_housing_v3",partName:"optics_housing_v3",stage:"OP1_MILLING",machineId:"MILL-05",quotedCycleMin:24,actualCycleMin:24.8,spindleLoadPct:68,feedHoldCount:0,operatorNote:"Op 1 adaptive clearing optical baffle cavity",updatedAt:n-18e4,version:2},{unitId:"U3",orderId:"ORD-418",partId:"optics_housing_v3",partName:"optics_housing_v3",stage:"STOCK_CUT",machineId:"SAW-01",quotedCycleMin:24,actualCycleMin:0,spindleLoadPct:0,feedHoldCount:0,operatorNote:"7075-T651 plate blank queued on bandsaw",updatedAt:n-6e5,version:1}]},{orderId:"ORD-421",customer:"Gecko Robotics",isReservedMachine:!0,reservedMachineId:"RM-1",partId:"chassis_bracket_r4",partName:"chassis_bracket_r4",materialId:"ssteel174h900",finishLabel:"Passivated",finishVendor:"West Tech",qtyOrdered:4,slaHoursRemaining:38,status:"DOING",units:[{unitId:"U1",orderId:"ORD-421",partId:"chassis_bracket_r4",partName:"chassis_bracket_r4",stage:"OP2_MILLING",machineId:"MILL-01 (RM-1)",quotedCycleMin:42,actualCycleMin:48.2,spindleLoadPct:76,feedHoldCount:1,operatorNote:"8xD deep pocket semifinish in 17-4 H900 — coolant pressure OK",updatedAt:n-12e4,version:3},{unitId:"U2",orderId:"ORD-421",partId:"chassis_bracket_r4",partName:"chassis_bracket_r4",stage:"OP1_MILLING",machineId:"MILL-01 (RM-1)",quotedCycleMin:42,actualCycleMin:43.1,spindleLoadPct:71,feedHoldCount:0,operatorNote:"Op 1 face mill + M6 helical thread mill complete",updatedAt:n-3e5,version:2},{unitId:"U3",orderId:"ORD-421",partId:"chassis_bracket_r4",partName:"chassis_bracket_r4",stage:"STOCK_CUT",machineId:"SAW-02",quotedCycleMin:42,actualCycleMin:0,spindleLoadPct:0,feedHoldCount:0,operatorNote:"H900 heat-treat cert logged; bar blank ready",updatedAt:n-72e4,version:1},{unitId:"U4",orderId:"ORD-421",partId:"chassis_bracket_r4",partName:"chassis_bracket_r4",stage:"STOCK_CUT",machineId:"SAW-02",quotedCycleMin:42,actualCycleMin:0,spindleLoadPct:0,feedHoldCount:0,operatorNote:"Staged on RM-1 material rack B",updatedAt:n-78e4,version:1}]}],t=[Wn("/sync/floor","sync-gateway","RECONNECTED","Hydrated 3 orders (12 serialized units) over /sync/floor snapshot",n-1e4),Wn("/sync/kiosk/MILL-03","kiosk-mill-03","HEARTBEAT","MILL-03 (RM-2) telemetry online — ORD-412 U4 spindle load 84%",n-4e3)];return{orders:e,locks:{},events:t}}function ds(n,e){const t={};for(const[i,r]of Object.entries(n))r.expiresAt>e&&(t[i]=r);return t}function Ns(n,e,t,i,r,s=xh){const a=ds(n,r),o=a[e];if(o&&o.ownerClientId!==t)return{granted:!1,locks:a,conflictOwner:o,event:null};const l={lockKey:e,ownerClientId:t,ownerLabel:i,acquiredAt:o?o.acquiredAt:r,expiresAt:r+s},c={...a,[e]:l},d=Wn("/locks",i,"LOCK_ACQUIRED",`${i} acquired lock on ${e} (TTL ${Math.round(s/1e3)}s)`,r);return{granted:!0,locks:c,conflictOwner:null,event:d}}function uM(n,e,t,i){const r=ds(n,i),s=r[e];if(!s||s.ownerClientId!==t)return{released:!1,locks:r,event:null};const a={...r};delete a[e];const o=Wn("/locks",s.ownerLabel,"LOCK_RELEASED",`${s.ownerLabel} released lock on ${e}`,i);return{released:!0,locks:a,event:o}}function vh(n,e,t,i,r,s=xh){const a=ds(n,r),o=a[e]??null,l={lockKey:e,ownerClientId:t,ownerLabel:i,acquiredAt:r,expiresAt:r+s},c={...a,[e]:l},d=o?`revoked ${o.ownerLabel} (triggering activeElement.blur())`:"claimed unlocked field",u=Wn("/locks",i,"LOCK_PREEMPTED",`${i} preempted ${e}: ${d}`,r);return{locks:c,previousOwner:o,event:u}}function hM(n,e,t){switch(t){case"STOCK_CUT":return{machineId:"SAW-01",vendor:void 0,spindleLoadPct:0};case"OP1_MILLING":return{machineId:n.reservedMachineId?`MILL-02 (${n.reservedMachineId})`:"MILL-05",vendor:void 0,spindleLoadPct:Math.max(e.spindleLoadPct,58)};case"OP2_MILLING":return{machineId:n.reservedMachineId?`MILL-03 (${n.reservedMachineId})`:"MILL-05",vendor:void 0,spindleLoadPct:Math.max(e.spindleLoadPct,62)};case"DEBURR":return{machineId:"BENCH-02",vendor:void 0,spindleLoadPct:0};case"FINISHING_VENDOR":return{machineId:null,vendor:n.finishVendor,spindleLoadPct:0};case"CMM_INSPECTION":return{machineId:"CMM-01",vendor:void 0,spindleLoadPct:0};case"PACKED":return{machineId:"SHIP-DOCK",vendor:void 0,spindleLoadPct:0};case"SCRAPPED":return{machineId:null,vendor:void 0,spindleLoadPct:0}}}function bh(n,e,t,i,r,s){let a=null,o=null;const l=n.map(u=>{if(u.orderId!==e)return u;const h=u.units.map(p=>{if(p.unitId!==t)return p;o=p.stage;const g=hM(u,p,i),x={...p,stage:i,machineId:g.machineId,vendor:g.vendor,spindleLoadPct:g.spindleLoadPct,actualCycleMin:p.actualCycleMin===0&&(i==="OP1_MILLING"||i==="OP2_MILLING")?p.quotedCycleMin:p.actualCycleMin,updatedAt:s,version:p.version+1};return a=x,x});return{...u,status:_h(h),units:h}});if(!a||!o)return{orders:[...n],updatedUnit:null,event:null};const c=r.toLowerCase().includes("kiosk")?"/sync/kiosk/MILL-03":"/sync/floor",d=Wn(c,r,"UNIT_STAGE_CHANGED",`${e} ${t}: ${o} -> ${i} (v${a.version})`,s);return{orders:l,updatedUnit:a,event:d}}function fM(n,e){const t=new Set(n.map(r=>r.unitId));let i=1;for(;t.has(`${e}-R${i}`);)i+=1;return`${e}-R${i}`}function Lc(n,e,t,i,r,s){const a=n.find(f=>f.orderId===e),o=a?.units.find(f=>f.unitId===t);if(!a||!o||o.stage==="SCRAPPED")return{orders:[...n],splitCreated:!1,scrappedUnit:null,replacementUnit:null,routedSiblingUnitIds:[],slaPenaltyHours:0,event:null};const l=fM(a.units,t),c=4,d=[],u={...o,stage:"SCRAPPED",machineId:null,vendor:void 0,spindleLoadPct:0,operatorNote:`SCRAPPED: ${i}`,updatedAt:s,version:o.version+1},h={unitId:l,orderId:a.orderId,partId:a.partId,partName:a.partName,stage:"STOCK_CUT",machineId:"SAW-01 (Expedite)",quotedCycleMin:o.quotedCycleMin,actualCycleMin:0,spindleLoadPct:0,feedHoldCount:0,operatorNote:`Auto-split rework replacement for ${t} (${i})`,updatedAt:s,version:1,parentScrapUnitId:t},p=n.map(f=>{if(f.orderId!==e)return f;const M=[...f.units.map(_=>_.unitId===t?u:_.stage==="DEBURR"&&f.finishVendor?(d.push(_.unitId),{..._,stage:"FINISHING_VENDOR",machineId:null,vendor:f.finishVendor,spindleLoadPct:0,operatorNote:`Split-lot released to ${f.finishVendor} (unblocked from ${t} scrap)`,updatedAt:s,version:_.version+1}):_),h];return{...f,slaHoursRemaining:Math.max(1,Number((f.slaHoursRemaining-c).toFixed(1))),status:_h(M),units:M}}),g=d.length>0&&a.finishVendor?`; routed ${d.join(", ")} -> ${a.finishVendor}`:"",x=r.toLowerCase().includes("kiosk")?"/sync/kiosk/MILL-03":"/sync/floor",m=Wn(x,r,"UNIT_SCRAPPED_AND_SPLIT",`${e} ${t} SCRAPPED -> spawned ${l} in STOCK_CUT${g} (-${c}h SLA)`,s);return{orders:p,splitCreated:!0,scrappedUnit:u,replacementUnit:h,routedSiblingUnitIds:d,slaPenaltyHours:c,event:m}}function nc(n,e,t,i,r,s,a,o){const l=ds(e,a),c=Ds(t,i,"operatorNote"),d=l[c];if(d&&d.ownerClientId!==s)return{ok:!1,reason:"LOCKED_BY_OTHER_CLIENT",conflictOwner:d,orders:[...n],event:null};let u=!1,h=0;const p=n.map(f=>f.orderId!==t?f:{...f,units:f.units.map(w=>w.unitId!==i?w:(u=!0,h=w.version+1,{...w,operatorNote:r,updatedAt:a,version:h}))});if(!u)return{ok:!1,reason:"UNIT_NOT_FOUND",conflictOwner:null,orders:[...n],event:null};const g=d?.ownerLabel??s,x=g.toLowerCase().includes("kiosk")?"/sync/kiosk/MILL-03":"/sync/floor",m=Wn(x,g,"FIELD_UPDATED",`${t} ${i} operatorNote updated (v${h})`,a);return{ok:!0,reason:null,conflictOwner:null,orders:p,event:m}}var pM=Ne('<div class="bg-red-50 border border-red-300 rounded-md px-3.5 py-2.5 flex items-center justify-between gap-3 text-red-900"><div class="flex items-center gap-2 text-xs sm:text-sm font-medium"><span><strong>STALE DATA BANNER:</strong> Connection to <code class=font-mono>/sync/floor</code> and <code class=font-mono>/locks</code> lost. Displayed unit stages and locks may be outdated; mutating actions are paused.</span></div><button type=button class="px-2.5 py-1 rounded text-xs font-semibold bg-red-700 text-white hover:bg-red-800 shrink-0">Reconnect Now'),mM=Ne('<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-red-100 text-red-800 border border-red-300">LOCKED BY '),gM=Ne('<button type=button class="px-2 py-0.5 rounded text-[10px] font-semibold bg-forge-navy text-white hover:bg-forge-navyLight">Preempt'),xM=Ne('<div class="flex flex-col gap-3"><div class="bg-white border border-forge-border rounded-md p-3 shadow-sm flex flex-wrap items-center justify-between gap-2"><div class="flex flex-wrap items-center gap-2"><span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono font-semibold border"></span><span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono border"title="Activity-gated heartbeat pauses after 15s of inactivity">HB #<!> · </span><span class="text-xs font-mono text-slate-500 px-2 py-1 bg-slate-50 border border-slate-200 rounded">Locks: </span></div><div class="flex flex-wrap items-center gap-2"><button type=button class="px-2.5 py-1.5 text-xs font-semibold rounded border transition-colors inline-flex items-center gap-1.5"></button><button type=button class="px-2.5 py-1.5 text-xs font-semibold rounded border bg-red-600 text-white border-red-700 hover:bg-red-700 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors">Scrap Unit U4 on Op 2 &amp; Auto-Split</button><button type=button class="px-2.5 py-1.5 text-xs font-semibold rounded border bg-forge-navy text-white border-forge-navyDark hover:bg-forge-navyLight inline-flex items-center gap-1.5 transition-colors">Preempt Active Lock (blur())</button><button type=button class="px-2.5 py-1.5 text-xs font-semibold rounded border bg-white text-slate-700 border-slate-300 hover:bg-slate-50 inline-flex items-center gap-1"title="Reset all orders and locks">Reset</button></div></div><div class="grid grid-cols-1 xl:grid-cols-12 gap-3"><section class="xl:col-span-7 bg-white border border-forge-border rounded-md shadow-sm flex flex-col overflow-hidden"><header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex items-center justify-between gap-2"><div><h2 class="text-sm font-bold text-forge-navy flex items-center gap-2">Shop Scheduler View<span class="text-[11px] font-mono font-normal px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-600">Order → Part → Serialized Unit</span></h2><p class="text-[11px] text-slate-500">Client <code class=font-mono>scheduler-web-01</code> · Subscribed to <code class=font-mono>/sync/floor</code></p></div><span class="text-xs font-mono text-slate-600"> Units Active</span></header><div class="divide-y divide-slate-200 max-h-[430px] overflow-y-auto"></div><div class="p-3 bg-slate-50 border-t border-forge-border"><div class="flex flex-wrap items-center justify-between gap-2 mb-1.5"><label for=scheduler-operator-note class="text-xs font-semibold text-forge-navy flex items-center gap-1.5"><span>Scheduler Operator Note — <code class=font-mono> / </code></span></label><div class="flex items-center gap-1.5"></div></div><textarea id=scheduler-operator-note rows=2 class="w-full rounded border px-2.5 py-1.5 text-xs font-mono transition-colors focus:outline-none focus:ring-2 focus:ring-forge-navy"placeholder="Focus to acquire /locks lease and edit operator instructions..."></textarea></div></section><section class="xl:col-span-5 bg-slate-900 text-slate-100 border border-slate-700 rounded-md shadow-sm flex flex-col justify-between overflow-hidden"><div><header class="px-3.5 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2"><div><h2 class="text-sm font-bold text-white flex items-center gap-2">CNC Cell Kiosk — MILL-03 (RM-2)</h2><p class="text-[11px] font-mono text-slate-400">Client kiosk-mill-03 · Channel /sync/kiosk/MILL-03</p></div><span class="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">SHOP FLOOR TERMINAL</span></header></div></section></div><section class="bg-slate-950 text-slate-200 border border-slate-800 rounded-md overflow-hidden"><header class="px-3 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono"><span class="flex items-center gap-1.5 font-semibold text-slate-100">Live /sync &amp; /locks Wire Protocol Log</span><span class="text-[11px] text-slate-400"> recent frames</span></header><div class="max-h-40 overflow-y-auto divide-y divide-slate-800/80 font-mono text-[11px]">'),_M=Ne('<div class="rounded-md px-3.5 py-2 text-xs font-medium border flex items-center justify-between gap-2"><div class="flex items-center gap-2"><span></span></div><button type=button class="text-xs opacity-70 hover:opacity-100 font-mono">dismiss'),vM=Ne('<span class="px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded bg-forge-navy text-white">Reserved '),bM=Ne("<span class=text-slate-500> · "),MM=Ne('<div class="mt-2.5 ml-6 space-y-1.5">'),yM=Ne('<div class=p-3><button type=button class="w-full flex flex-wrap items-center justify-between gap-2 text-left"><div class="flex items-center gap-2"><span class="font-mono font-bold text-xs text-forge-navy"></span><span class="text-xs font-semibold text-slate-900"></span></div><div class="flex items-center gap-2 text-[11px] font-mono"><span class="px-1.5 py-0.5 rounded border font-semibold">SLA <!>h</span><span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200"></span></div></button><div class="mt-1 ml-6 text-[11px] text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1"><span class="font-mono text-slate-800 font-semibold"></span><span></span><span></span><span class=font-mono>Qty '),SM=Ne('<span class="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 text-slate-600 border border-slate-200">On-Demand'),EM=Ne('<span class="px-1.5 py-0.5 text-[10px] font-mono rounded bg-amber-100 text-amber-900 border border-amber-300">REWORK OF '),TM=Ne('<span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-red-100 text-red-800 border border-red-200">Load <!>%'),wM=Ne('<div class="p-2 rounded border text-xs flex flex-wrap items-center justify-between gap-2 cursor-pointer transition-colors"><div class="flex flex-wrap items-center gap-2"><span class="font-mono font-bold text-slate-900 min-w-[44px]"></span><span></span><span class="text-[11px] font-mono text-slate-500"></span></div><div class="flex items-center gap-2"><span class="text-[10px] font-mono text-slate-400">v'),AM=Ne('<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-100 text-amber-900 border border-amber-300">'),CM=Ne('<button type=button class="px-2 py-0.5 text-[11px] font-semibold rounded bg-white border border-slate-300 text-forge-navy hover:bg-forge-navy hover:text-white transition-colors">→ '),ou=Ne('<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono border">'),RM=Ne('<div class="flex items-center gap-1.5"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/20 text-red-300 border border-red-500/50">LOCKED BY </span><button type=button class="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400">Preempt'),PM=Ne('<div class="p-3.5 space-y-3.5"><div class="bg-slate-800/90 border border-slate-700 rounded p-3"><div class="flex items-start justify-between gap-2"><div><div class="text-[11px] font-mono text-amber-300 uppercase tracking-wide">Active Unit Traveler</div><div class="text-base font-mono font-bold text-white mt-0.5"> · <!> <span class="text-xs font-normal text-slate-300">(<!>)</span></div></div><span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-slate-950 border border-slate-600 text-cyan-300"></span></div><div class="mt-2 grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-300"><div><span class=text-slate-500>Customer:</span> </div><div><span class=text-slate-500>Material:</span> </div><div><span class=text-slate-500>Cell / Vendor:</span> </div><div><span class=text-slate-500>Finish:</span> </div></div></div><div class="bg-slate-800/80 border border-slate-700 rounded p-3 space-y-2.5"><div class="flex items-center justify-between text-xs font-mono"><span class=text-slate-300>Spindle Load Gauge</span><span class="font-bold text-sm">%</span></div><div class="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-700 relative"><div class="h-full transition-all duration-300"></div><div class="absolute top-0 bottom-0 w-0.5 bg-white/80"title="Watchdog 82% threshold"style=left:82%></div></div><div class="grid grid-cols-3 gap-2 pt-1 text-center font-mono"><div class="bg-slate-950/70 rounded p-1.5 border border-slate-800"><div class="text-[10px] text-slate-400">Quoted Cycle</div><div class="text-xs font-bold text-white">m</div></div><div class="bg-slate-950/70 rounded p-1.5 border border-slate-800"><div class="text-[10px] text-slate-400">Actual Cycle</div><div class="text-xs font-bold">m</div></div><div class="bg-slate-950/70 rounded p-1.5 border border-slate-800"><div class="text-[10px] text-slate-400">Feed Holds</div><div class="text-xs font-bold"></div></div></div></div><div class="bg-slate-800/80 border border-slate-700 rounded p-3"><div class="flex flex-wrap items-center justify-between gap-2 mb-1.5"><label for=kiosk-operator-note class="text-xs font-semibold text-white flex items-center gap-1.5">Kiosk Operator Note<span class="font-mono text-[10px] text-slate-400">(<!>)</span></label></div><textarea id=kiosk-operator-note rows=2 class="w-full rounded border px-2.5 py-1.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-amber-400"></textarea></div><div class="grid grid-cols-2 gap-2"><button type=button class="px-3 py-2 rounded text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"></button><button type=button class="px-3 py-2 rounded text-xs font-semibold bg-red-600 text-white hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Scrap <!> &amp; Split</button><button type=button class="px-3 py-1.5 rounded text-xs font-mono bg-slate-800 text-amber-300 border border-slate-600 hover:bg-slate-700 disabled:opacity-40">+10% Spindle Spike</button><button type=button class="px-3 py-1.5 rounded text-xs font-mono bg-slate-800 text-cyan-300 border border-slate-600 hover:bg-slate-700 inline-flex items-center justify-center gap-1">Test Stale-Write Guard'),IM=Ne('<div class="px-3 py-1.5 flex flex-wrap items-center gap-2 hover:bg-slate-900/70"><span class=text-slate-500></span><span class="px-1.5 py-0.5 rounded text-[10px]"></span><span class="px-1.5 py-0.5 rounded text-[10px] font-semibold"></span><span class=text-slate-400>[<!>]</span><span class=text-slate-200>');const ei="scheduler-web-01",$r="Scheduler (Web)",li="kiosk-mill-03",ki="Kiosk MILL-03 (RM-2)";function LM(n){return new Date(n).toLocaleTimeString("en-US",{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"})}function DM(n){switch(n){case"STOCK_CUT":return"bg-slate-100 text-slate-700 border-slate-300";case"OP1_MILLING":return"bg-blue-50 text-blue-800 border-blue-200";case"OP2_MILLING":return"bg-indigo-50 text-indigo-800 border-indigo-200";case"DEBURR":return"bg-amber-50 text-amber-800 border-amber-200";case"FINISHING_VENDOR":return"bg-purple-50 text-purple-800 border-purple-200";case"CMM_INSPECTION":return"bg-cyan-50 text-cyan-800 border-cyan-200";case"PACKED":return"bg-emerald-50 text-emerald-800 border-emerald-200";case"SCRAPPED":return"bg-red-50 text-red-700 border-red-300 line-through"}}function NM(){const n=Vs(),[e,t]=et(n.orders),[i,r]=et(n.locks),[s,a]=et(n.events),[o,l]=et({"ORD-412":!0,"ORD-418":!0,"ORD-421":!0}),[c,d]=et({orderId:"ORD-412",unitId:"U4"}),[u,h]=et(!0),[p,g]=et(Date.now()),[x,m]=et(1),[f,w]=et(!1),[M,_]=et(null);let C,R,I;const L=(te,O)=>{_({tone:te,text:O}),I&&clearTimeout(I),I=setTimeout(()=>_(null),5500)},E=te=>{te&&a(O=>[te,...O].slice(0,40))},v=()=>{g(Date.now()),f()&&w(!1)},P=setInterval(()=>{const te=Date.now();if(r(q=>ds(q,te)),!u())return;if(te-p()>15e3){w(!0);return}w(!1),m(q=>q+1),E(Wn("/sync/floor","sync-gateway","HEARTBEAT",`Activity-gated heartbeat #${x()} (active locks: ${Object.keys(i()).length})`,te))},5e3);uc(()=>{clearInterval(P),I&&clearTimeout(I)});const k=Qe(()=>e().find(te=>te.orderId===c().orderId)??e()[0]),G=Qe(()=>{const te=k();if(te)return te.units.find(O=>O.unitId===c().unitId)??te.units[0]}),K=Qe(()=>{const te=G();if(te)return te;const O=e().find(q=>q.orderId==="ORD-412");return O?.units.find(q=>q.machineId?.includes("MILL-03"))??O?.units.find(q=>q.unitId==="U4")??O?.units[0]}),se=Qe(()=>{const te=G();return te?Ds(te.orderId,te.unitId,"operatorNote"):Ds("ORD-412","U4","operatorNote")}),X=Qe(()=>i()[se()]??null);wi(()=>{const te=X(),O=typeof document<"u"?document.activeElement:null;O&&O===C&&te&&te.ownerClientId!==ei&&C.blur(),O&&O===R&&te&&te.ownerClientId!==li&&R.blur()});const ue=te=>{v(),l(O=>({...O,[te]:!O[te]}))},J=()=>{v();const te=Date.now(),O=!u();h(O),E(Wn("/sync/floor","sync-gateway",O?"RECONNECTED":"DISCONNECTED",O?"WebSocket /sync/floor + /locks reconnected — state delta reconciled":"Simulated network drop on /sync/floor — Stale Data Banner active",te)),L(O?"ok":"warn",O?"Reconnected to /sync/floor and /locks — floor state fresh.":"Offline mode active: Stale Data Banner displayed; writes blocked until reconnect.")},be=(te,O)=>{if(v(),!u()){L("warn","Cannot acquire field lock while offline (/locks unreachable).");return}const q=Date.now(),T=Ns(i(),se(),te,O,q);r(T.locks),T.granted?E(T.event):T.conflictOwner&&L("warn",`Field locked by ${T.conflictOwner.ownerLabel}. Use Preempt to take over cleanly.`)},we=te=>{v();const O=Date.now(),q=uM(i(),se(),te,O);r(q.locks),q.released&&E(q.event)},Te=(te,O)=>{v();const q=G();if(!q)return;if(!u()){L("err","Write blocked while offline — reconnect /sync/floor first.");return}const T=Date.now(),ge=nc(e(),i(),q.orderId,q.unitId,O,te,T);if(!ge.ok){L("err",`Stale-write rejected: ${ge.conflictOwner?.ownerLabel??"another client"} owns ${se()}`);return}t(ge.orders),E(ge.event)},ze=te=>{v();const O=Date.now(),q=se(),T=i()[q]??null;let ge=te?.id,oe=te?.label;if(!ge||!oe)if(T?.ownerClientId===ei)ge=li,oe=ki;else if(T?.ownerClientId===li)ge=ei,oe=$r;else{const re=Ns(i(),q,li,ki,O-500);r(re.locks),E(re.event),ge=ei,oe=$r}const ve=vh(i(),q,ge,oe,O);r(ve.locks),E(ve.event),typeof document<"u"&&document.activeElement instanceof HTMLElement&&document.activeElement.blur(),L("warn",`Lock preempted by ${oe} — revoked ${ve.previousOwner?.ownerLabel??"prior owner"} and called activeElement.blur() for zero stale edits.`)},tt=()=>{v();const te=G();if(!te)return;const O=Date.now(),q=se();let T=i();if(!T[q]||T[q].ownerClientId===li){const ve=Ns(T,q,ei,$r,O);T=ve.locks,r(T),E(ve.event)}const ge=T[q].ownerClientId===ei?li:ei,oe=nc(e(),T,te.orderId,te.unitId,"Unauthorized stale overwrite attempt",ge,O+10);oe.ok||L("ok",`Invariant verified: stale write from ${ge} REJECTED (lock held by ${oe.conflictOwner?.ownerLabel??"owner"}).`)},D=(te,O,q)=>{if(v(),!u()){L("warn","Reconnect /sync/floor before advancing unit stage.");return}const ge=e().find(re=>re.orderId===te)?.units.find(re=>re.unitId===O);if(!ge)return;const oe=sl(ge.stage);if(!oe)return;const ve=bh(e(),te,O,oe,q,Date.now());t(ve.orders),E(ve.event),L("ok",`${te} ${O} advanced to ${Br[oe]} (v${ve.updatedUnit?.version??ge.version}).`)},W=(te,O,q)=>{if(v(),!u()){L("warn","Reconnect /sync/floor before recording scrap & split.");return}const T=Lc(e(),te,O,"Op 2 finish chatter gouged Ø12mm bearing bore out of tolerance",q,Date.now());if(!T.splitCreated){L("warn",`${te} ${O} is already scrapped. Click Reset Floor to replay.`);return}t(T.orders),E(T.event),T.replacementUnit&&d({orderId:te,unitId:T.replacementUnit.unitId});const ge=T.routedSiblingUnitIds.length>0?` Sibling(s) ${T.routedSiblingUnitIds.join(", ")} released to finishing vendor unblocked!`:"";L("warn",`${te} ${O} SCRAPPED -> auto-spawned ${T.replacementUnit?.unitId??"rework"} in STOCK_CUT (-${T.slaPenaltyHours}h SLA).${ge}`)},z=()=>{v();const te=K();if(!te||te.stage==="SCRAPPED")return;const O=Date.now(),q=Math.min(98,Math.max(82,te.spindleLoadPct+10));t(T=>T.map(ge=>ge.orderId!==te.orderId?ge:{...ge,units:ge.units.map(oe=>oe.unitId!==te.unitId?oe:{...oe,spindleLoadPct:q,feedHoldCount:oe.feedHoldCount+1,updatedAt:O,version:oe.version+1})})),E(Wn("/sync/kiosk/MILL-03",ki,"FIELD_UPDATED",`${te.orderId} ${te.unitId} spindle load spiked to ${q}% (feed holds: ${te.feedHoldCount+1})`,O))},ne=()=>{v();const te=Vs(Date.now());t(te.orders),r(te.locks),a(te.events),h(!0),d({orderId:"ORD-412",unitId:"U4"}),L("info","Floor state reset to initial 3 Forge orders (12 serialized units).")},xe=Qe(()=>e().find(O=>O.orderId==="ORD-412")?.units.find(O=>O.unitId==="U4")?.stage==="SCRAPPED"),Y=Qe(()=>X()?.ownerClientId===ei),me=Qe(()=>X()?.ownerClientId===li);return(()=>{var te=xM(),O=te.firstChild,q=O.firstChild,T=q.firstChild,ge=T.nextSibling,oe=ge.firstChild,ve=oe.nextSibling;ve.nextSibling;var re=ge.nextSibling;re.firstChild;var Ae=q.nextSibling,pe=Ae.firstChild,A=pe.nextSibling,b=A.firstChild,H=A.nextSibling,le=H.firstChild,ie=H.nextSibling,ae=ie.firstChild,Ie=O.nextSibling,V=Ie.firstChild,Q=V.firstChild,Ee=Q.firstChild,fe=Ee.nextSibling,ye=fe.firstChild,$e=Q.nextSibling,je=$e.nextSibling,Be=je.firstChild,ht=Be.firstChild,nt=ht.firstChild,Rt=nt.firstChild,F=Rt.nextSibling,De=F.firstChild,ce=ht.nextSibling,he=Be.nextSibling,Fe=V.nextSibling,Ue=Fe.firstChild,it=Ue.firstChild,Dt=it.firstChild,Kt=Dt.firstChild,bt=Kt.firstChild,Ce=Ie.nextSibling,xt=Ce.firstChild,Jt=xt.firstChild,yn=Jt.firstChild,Vt=Jt.nextSibling,mn=Vt.firstChild,on=xt.nextSibling;te.$$pointerdown=v,te.$$keydown=v,te.$$mousemove=v,y(T,N(Xe,{get when(){return u()},get fallback(){return N(Hc,{class:"w-3.5 h-3.5"})},get children(){return N(Gc,{class:"w-3.5 h-3.5"})}}),null),y(T,()=>u()?"LIVE /sync/floor + /locks":"OFFLINE — STALE DATA",null),y(ge,N(fc,{class:"w-3.5 h-3.5 text-forge-navy"}),oe),y(ge,x,ve),y(ge,()=>f()?"idle (gated)":"active",null),y(re,()=>Object.keys(i()).length,null),pe.$$click=J,y(pe,N(Xe,{get when(){return u()},get fallback(){return N(Gc,{class:"w-3.5 h-3.5"})},get children(){return N(Hc,{class:"w-3.5 h-3.5"})}}),null),y(pe,()=>u()?"Simulate Offline / Stale Banner":"Reconnect /sync/floor",null),A.$$click=()=>W("ORD-412","U4",ki),y(A,N(Op,{class:"w-3.5 h-3.5"}),b),H.$$click=()=>ze(),y(H,N(Au,{class:"w-3.5 h-3.5"}),le),ie.$$click=ne,y(ie,N(mc,{class:"w-3.5 h-3.5"}),ae),y(te,N(Xe,{get when(){return!u()},get children(){var ee=pM(),rt=ee.firstChild,Ct=rt.firstChild,Tt=rt.nextSibling;return y(rt,N(sr,{class:"w-4 h-4 text-red-600 shrink-0"}),Ct),Tt.$$click=J,ee}}),Ie),y(te,N(Xe,{get when(){return M()},children:ee=>(()=>{var rt=_M(),Ct=rt.firstChild,Tt=Ct.firstChild,at=Ct.nextSibling;return y(Ct,N($s,{class:"w-4 h-4 shrink-0"}),Tt),y(Tt,()=>ee().text),at.$$click=()=>_(null),qe(It=>fn(rt,{"bg-blue-50 border-blue-200 text-blue-900":ee().tone==="info","bg-amber-50 border-amber-300 text-amber-900":ee().tone==="warn","bg-red-50 border-red-300 text-red-900":ee().tone==="err","bg-emerald-50 border-emerald-300 text-emerald-900":ee().tone==="ok"},It)),rt})()}),Ie),y(fe,()=>e().reduce((ee,rt)=>ee+rt.units.length,0),ye),y($e,N(an,{get each(){return e()},children:ee=>{const rt=fr(ee.materialId),Ct=()=>o()[ee.orderId]??!0;return(()=>{var Tt=yM(),at=Tt.firstChild,It=at.firstChild,qt=It.firstChild,Tn=qt.nextSibling,Mt=It.nextSibling,Gt=Mt.firstChild,S=Gt.firstChild,U=S.nextSibling;U.nextSibling;var Z=Gt.nextSibling,j=at.nextSibling,B=j.firstChild,_e=B.nextSibling,Re=_e.nextSibling,Oe=Re.nextSibling;return Oe.firstChild,at.$$click=()=>ue(ee.orderId),y(It,N(Xe,{get when(){return Ct()},get fallback(){return N(Cf,{class:"w-4 h-4 text-slate-400"})},get children(){return N(Tf,{class:"w-4 h-4 text-slate-500"})}}),qt),y(qt,()=>ee.orderId),y(Tn,()=>ee.customer),y(It,N(Xe,{get when(){return ee.isReservedMachine},get fallback(){return SM()},get children(){var Pe=vM();return Pe.firstChild,y(Pe,()=>ee.reservedMachineId,null),Pe}}),null),y(Gt,()=>ee.slaHoursRemaining,U),y(Z,()=>ee.status),y(B,()=>ee.partName),y(_e,()=>rt.label),y(Re,()=>ee.finishLabel,null),y(Re,N(Xe,{get when(){return ee.finishVendor},get children(){var Pe=bM();return Pe.firstChild,y(Pe,()=>ee.finishVendor,null),Pe}}),null),y(Oe,()=>ee.qtyOrdered,null),y(Tt,N(Xe,{get when(){return Ct()},get children(){var Pe=MM();return y(Pe,N(an,{get each(){return ee.units},children:He=>{const Ze=()=>c().orderId===ee.orderId&&c().unitId===He.unitId,Ge=()=>sl(He.stage),pt=()=>i()[Ds(ee.orderId,He.unitId,"operatorNote")];return(()=>{var ft=wM(),$t=ft.firstChild,Bt=$t.firstChild,Me=Bt.nextSibling,Se=Me.nextSibling,lt=$t.nextSibling,Ke=lt.firstChild;return Ke.firstChild,ft.$$click=()=>{v(),d({orderId:ee.orderId,unitId:He.unitId})},y(Bt,()=>He.unitId),y($t,N(Xe,{get when(){return He.parentScrapUnitId},get children(){var ct=EM();return ct.firstChild,y(ct,()=>He.parentScrapUnitId,null),ct}}),Me),y(Me,()=>Br[He.stage]),y(Se,()=>He.machineId??He.vendor??"—"),y($t,N(Xe,{get when(){return He.spindleLoadPct>=82},get children(){var ct=TM(),wt=ct.firstChild,ot=wt.nextSibling;return ot.nextSibling,y(ct,()=>He.spindleLoadPct,ot),ct}}),null),y($t,N(Xe,{get when(){return pt()},children:ct=>(()=>{var wt=AM();return y(wt,N(ms,{class:"w-2.5 h-2.5"}),null),y(wt,()=>ct().ownerLabel,null),wt})()}),null),y(Ke,()=>He.version,null),y(lt,N(Xe,{get when(){return Ge()},children:ct=>(()=>{var wt=CM();return wt.firstChild,wt.$$click=ot=>{ot.stopPropagation(),D(ee.orderId,He.unitId,$r)},y(wt,()=>Br[ct()],null),wt})()}),null),qe(ct=>{var wt={"bg-blue-50/70 border-forge-navy ring-1 ring-forge-navy/30":Ze(),"bg-slate-50/60 border-slate-200 hover:bg-slate-100/80":!Ze()},ot=`px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${DM(He.stage)}`;return ct.e=fn(ft,wt,ct.e),ot!==ct.t&&sn(Me,ct.t=ot),ct},{e:void 0,t:void 0}),ft})()}})),Pe}}),null),qe(Pe=>fn(Gt,{"bg-red-50 text-red-700 border-red-200":ee.slaHoursRemaining<=12,"bg-amber-50 text-amber-800 border-amber-200":ee.slaHoursRemaining>12&&ee.slaHoursRemaining<=18,"bg-emerald-50 text-emerald-700 border-emerald-200":ee.slaHoursRemaining>18},Pe)),Tt})()}})),y(F,()=>G()?.orderId,De),y(F,()=>G()?.unitId,null),y(ce,N(Xe,{get when(){return me()},get fallback(){return(()=>{var ee=ou();return y(ee,N(Xe,{get when(){return Y()},get fallback(){return N(Bc,{class:"w-3 h-3"})},get children(){return N(ms,{class:"w-3 h-3"})}}),null),y(ee,()=>Y()?"LOCKED BY SCHEDULER":"UNLOCKED (focus to lock)",null),qe(rt=>fn(ee,{"bg-emerald-50 text-emerald-800 border-emerald-300":Y(),"bg-white text-slate-500 border-slate-200":!Y()},rt)),ee})()},get children(){return[(()=>{var ee=mM(),rt=ee.firstChild;return y(ee,N(ms,{class:"w-3 h-3"}),rt),y(ee,()=>X()?.ownerLabel,null),ee})(),(()=>{var ee=gM();return ee.$$click=()=>ze({id:ei,label:$r}),ee})()]}})),he.$$input=ee=>Te(ei,ee.currentTarget.value),he.addEventListener("blur",()=>we(ei)),he.addEventListener("focus",()=>be(ei,$r));var Sn=C;return typeof Sn=="function"?Fs(Sn,he):C=he,y(Kt,N(pc,{class:"w-4 h-4 text-amber-400"}),bt),y(Ue,N(Xe,{get when(){return K()},children:ee=>{const rt=()=>e().find(at=>at.orderId===ee().orderId),Ct=()=>rt()?fr(rt().materialId):null,Tt=()=>sl(ee().stage);return(()=>{var at=PM(),It=at.firstChild,qt=It.firstChild,Tn=qt.firstChild,Mt=Tn.firstChild,Gt=Mt.nextSibling,S=Gt.firstChild,U=S.nextSibling,Z=U.nextSibling,j=Z.nextSibling,B=j.firstChild,_e=B.nextSibling;_e.nextSibling;var Re=Tn.nextSibling,Oe=qt.nextSibling,Pe=Oe.firstChild,He=Pe.firstChild;He.nextSibling;var Ze=Pe.nextSibling,Ge=Ze.firstChild;Ge.nextSibling;var pt=Ze.nextSibling,ft=pt.firstChild;ft.nextSibling;var $t=pt.nextSibling,Bt=$t.firstChild;Bt.nextSibling;var Me=It.nextSibling,Se=Me.firstChild,lt=Se.firstChild,Ke=lt.nextSibling,ct=Ke.firstChild,wt=Se.nextSibling,ot=wt.firstChild;ot.nextSibling;var zt=wt.nextSibling,dt=zt.firstChild,Pt=dt.firstChild,Ut=Pt.nextSibling,Ft=Ut.firstChild,de=dt.nextSibling,Ve=de.firstChild,st=Ve.nextSibling,Yt=st.firstChild,ln=de.nextSibling,en=ln.firstChild,Wt=en.nextSibling,ut=Me.nextSibling,Xt=ut.firstChild,tn=Xt.firstChild,mt=tn.firstChild,Ye=mt.nextSibling,cn=Ye.firstChild,dn=cn.nextSibling;dn.nextSibling;var kt=Xt.nextSibling,wn=ut.nextSibling,hn=wn.firstChild,vn=hn.nextSibling,Un=vn.firstChild,yt=Un.nextSibling;yt.nextSibling;var Ot=vn.nextSibling,St=Ot.nextSibling,nn=St.firstChild;y(Gt,()=>ee().orderId,S),y(Gt,()=>ee().unitId,U),y(j,()=>ee().partName,_e),y(Re,()=>Br[ee().stage]),y(Pe,()=>rt()?.customer,null),y(Ze,()=>Ct()?.shortLabel,null),y(pt,()=>ee().machineId??ee().vendor??"Unassigned",null),y($t,()=>rt()?.finishLabel,null),y(Ke,()=>ee().spindleLoadPct,ct),y(Ut,()=>ee().quotedCycleMin.toFixed(1),Ft),y(st,()=>ee().actualCycleMin.toFixed(1),Yt),y(Wt,()=>ee().feedHoldCount),y(Ye,()=>ee().unitId,dn),y(Xt,N(Xe,{get when(){return Y()},get fallback(){return(()=>{var We=ou();return y(We,N(Xe,{get when(){return me()},get fallback(){return N(Bc,{class:"w-3 h-3"})},get children(){return N(ms,{class:"w-3 h-3"})}}),null),y(We,()=>me()?"LOCKED BY KIOSK":"UNLOCKED (tap to lock)",null),qe(gn=>fn(We,{"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":me(),"bg-slate-900 text-slate-400 border-slate-700":!me()},gn)),We})()},get children(){var We=RM(),gn=We.firstChild,On=gn.firstChild,bn=gn.nextSibling;return y(gn,N(ms,{class:"w-3 h-3"}),On),y(gn,()=>X()?.ownerLabel,null),bn.$$click=()=>ze({id:li,label:ki}),We}}),null),kt.$$input=We=>Te(li,We.currentTarget.value),kt.addEventListener("blur",()=>we(li)),kt.addEventListener("focus",()=>be(li,ki));var Cn=R;return typeof Cn=="function"?Fs(Cn,kt):R=kt,hn.$$click=()=>D(ee().orderId,ee().unitId,ki),y(hn,N(Xe,{get when(){return Tt()},fallback:"Unit Terminal",children:We=>`Complete → ${Br[We()]}`})),vn.$$click=()=>W(ee().orderId,ee().unitId,ki),y(vn,()=>ee().unitId,yt),Ot.$$click=z,St.$$click=tt,y(St,N(Tu,{class:"w-3.5 h-3.5"}),nn),qe(We=>{var gn=ee().spindleLoadPct>=90,On=ee().spindleLoadPct>=82&&ee().spindleLoadPct<90,bn=ee().spindleLoadPct<82,vi=`${Math.min(100,ee().spindleLoadPct)}%`,Li=ee().spindleLoadPct>=90,us=ee().spindleLoadPct>=82&&ee().spindleLoadPct<90,js=ee().spindleLoadPct<82,hs=ee().actualCycleMin>ee().quotedCycleMin*1.25,Zs=ee().actualCycleMin>ee().quotedCycleMin&&ee().actualCycleMin<=ee().quotedCycleMin*1.25,Ks=ee().actualCycleMin<=ee().quotedCycleMin,fs=ee().feedHoldCount>=2,rn=ee().feedHoldCount===1,Qt=ee().feedHoldCount===0,Xn=!u()||Y(),br={"bg-slate-950 border-emerald-500 text-white":me(),"bg-slate-950/60 border-red-500/50 text-slate-500 cursor-not-allowed":!u()||Y(),"bg-slate-950 border-slate-600 text-slate-100":u()&&!me()&&!Y()},Js=!Tt()||!u(),ps=ee().stage==="SCRAPPED"||!u(),Qs=ee().stage==="SCRAPPED";return gn!==We.e&&Ke.classList.toggle("text-red-400",We.e=gn),On!==We.t&&Ke.classList.toggle("text-amber-300",We.t=On),bn!==We.a&&Ke.classList.toggle("text-emerald-400",We.a=bn),vi!==We.o&&Ya(ot,"width",We.o=vi),Li!==We.i&&ot.classList.toggle("bg-red-500",We.i=Li),us!==We.n&&ot.classList.toggle("bg-amber-400",We.n=us),js!==We.s&&ot.classList.toggle("bg-emerald-500",We.s=js),hs!==We.h&&st.classList.toggle("text-red-400",We.h=hs),Zs!==We.r&&st.classList.toggle("text-amber-300",We.r=Zs),Ks!==We.d&&st.classList.toggle("text-emerald-400",We.d=Ks),fs!==We.l&&Wt.classList.toggle("text-red-400",We.l=fs),rn!==We.u&&Wt.classList.toggle("text-amber-300",We.u=rn),Qt!==We.c&&Wt.classList.toggle("text-emerald-400",We.c=Qt),Xn!==We.w&&(kt.disabled=We.w=Xn),We.m=fn(kt,br,We.m),Js!==We.f&&(hn.disabled=We.f=Js),ps!==We.y&&(vn.disabled=We.y=ps),Qs!==We.g&&(Ot.disabled=We.g=Qs),We},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0,y:void 0,g:void 0}),qe(()=>kt.value=ee().operatorNote),at})()}}),null),y(Jt,N(Bp,{class:"w-3.5 h-3.5 text-emerald-400"}),yn),y(Vt,()=>s().length,mn),y(on,N(an,{get each(){return s()},children:ee=>(()=>{var rt=IM(),Ct=rt.firstChild,Tt=Ct.nextSibling,at=Tt.nextSibling,It=at.nextSibling,qt=It.firstChild,Tn=qt.nextSibling;Tn.nextSibling;var Mt=It.nextSibling;return y(Ct,()=>LM(ee.timestamp)),y(Tt,()=>ee.channel),y(at,()=>ee.type),y(It,()=>ee.actor,Tn),y(Mt,()=>ee.summary),qe(Gt=>{var S={"bg-amber-500/20 text-amber-300":ee.channel==="/locks","bg-cyan-500/20 text-cyan-300":ee.channel==="/sync/kiosk/MILL-03","bg-indigo-500/20 text-indigo-300":ee.channel==="/sync/floor"},U={"bg-red-500/25 text-red-300":ee.type==="UNIT_SCRAPPED_AND_SPLIT"||ee.type==="LOCK_PREEMPTED"||ee.type==="DISCONNECTED","bg-emerald-500/20 text-emerald-300":ee.type==="LOCK_ACQUIRED"||ee.type==="UNIT_STAGE_CHANGED"||ee.type==="RECONNECTED","bg-slate-800 text-slate-300":ee.type==="HEARTBEAT"||ee.type==="LOCK_RELEASED"||ee.type==="FIELD_UPDATED"};return Gt.e=fn(Tt,S,Gt.e),Gt.t=fn(at,U,Gt.t),Gt},{e:void 0,t:void 0}),rt})()})),qe(ee=>{var rt={"bg-emerald-50 text-emerald-800 border-emerald-300":u(),"bg-red-50 text-red-800 border-red-300":!u()},Ct={"bg-slate-50 text-slate-700 border-slate-200":!f(),"bg-amber-50 text-amber-800 border-amber-200":f()},Tt={"bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100":u(),"bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700":!u()},at=xe(),It=!u()||me(),qt={"bg-white border-emerald-400 text-slate-900":Y(),"bg-slate-200 border-red-300 text-slate-500 cursor-not-allowed":!u()||me(),"bg-white border-slate-300 text-slate-800":u()&&!Y()&&!me()};return ee.e=fn(T,rt,ee.e),ee.t=fn(ge,Ct,ee.t),ee.a=fn(pe,Tt,ee.a),at!==ee.o&&(A.disabled=ee.o=at),It!==ee.i&&(he.disabled=ee.i=It),ee.n=fn(he,qt,ee.n),ee},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),qe(()=>he.value=G()?.operatorNote??""),te})()}_r(["mousemove","keydown","pointerdown","click","input"]);const UM=[{material:"17-4 H900",toolClass:"8xD",completedUnits:34,avgQuotedMin:38,avgActualMin:48.8,driftPct:28.4,suggestedMultiplier:1.28},{material:"304 SUS",toolClass:"5xD",completedUnits:62,avgQuotedMin:26.5,avgActualMin:31.6,driftPct:19.2,suggestedMultiplier:1.19},{material:"7075 Aluminum",toolClass:"8xD",completedUnits:41,avgQuotedMin:22,avgActualMin:25.8,driftPct:17.3,suggestedMultiplier:1.17},{material:"6061 Aluminum",toolClass:"5xD",completedUnits:148,avgQuotedMin:16.4,avgActualMin:17.5,driftPct:6.7,suggestedMultiplier:1.07},{material:"6061 Aluminum",toolClass:"3xD",completedUnits:312,avgQuotedMin:11.2,avgActualMin:11.4,driftPct:1.8,suggestedMultiplier:1.02},{material:"Acetal",toolClass:"3xD",completedUnits:89,avgQuotedMin:9.8,avgActualMin:8.7,driftPct:-11.2,suggestedMultiplier:.89},{material:"Acetal",toolClass:"5xD",completedUnits:27,avgQuotedMin:14.5,avgActualMin:12.1,driftPct:-16.6,suggestedMultiplier:.83}];function ic(){return UM.map(n=>({...n}))}function FM(n){const e=cm.find(t=>t.name===n);return e?e.cutoffHourLocal:15}function al(n){return n===12?"12pm":n>12?`${n-12}pm`:`${n}am`}function rc(n,e){const t=[];for(const i of n)for(const r of i.units){if(r.stage==="SCRAPPED"||r.stage==="PACKED")continue;const s=r.machineId??"Unassigned Cell",a=r.spindleLoadPct>=82,o=r.feedHoldCount>=2,l=r.quotedCycleMin>0&&r.actualCycleMin>r.quotedCycleMin*1.25;if(a||o){const c=r.spindleLoadPct>=90||a&&o,d=[];a&&d.push(`spindle load ${r.spindleLoadPct}% (>= 82%)`),o&&d.push(`${r.feedHoldCount} operator feed holds`),t.push({id:`wd-load-${i.orderId}-${r.unitId}`,agent:"watchdog",timescale:"seconds_minutes",severity:c?"critical":"warn",title:`${s}: ${a&&o?"Chatter & Spindle Overload":a?"Elevated Spindle Load":"Repeated Feed Holds"} on ${i.orderId} ${r.unitId}`,evidence:`${i.partName} (${r.unitId}) on ${s} triggered ${d.join(" + ")}.`,proposedAction:`Pause ${s} at next safe retract, inspect/swap endmill, and verify coolant pressure before continuing ${r.unitId}.`,status:"pending",impactSummary:c?"Prevents imminent tool breakage & bore scrap on active spindle":"Reduces surface-finish risk and unplanned downtime",createdAt:e,actionPayload:{kind:"FLAG_TOOL_CHANGE",targetId:`${i.orderId}:${r.unitId}`,detail:`Dispatch tool-change alert to ${s} kiosk for ${i.orderId} ${r.unitId}`}})}if(l){const c=Math.round((r.actualCycleMin-r.quotedCycleMin)/r.quotedCycleMin*100),d=c>=35;t.push({id:`wd-cycle-${i.orderId}-${r.unitId}`,agent:"watchdog",timescale:"seconds_minutes",severity:d?"critical":"warn",title:`${s}: Cycle Time Overrun (+${c}%) on ${i.orderId} ${r.unitId}`,evidence:`Actual ${r.actualCycleMin.toFixed(1)} min vs quoted ${r.quotedCycleMin.toFixed(1)} min (>1.25x threshold) on ${i.partName}.`,proposedAction:`Audit feed-rate override on ${s} and step-down toolpath parameters before running remaining units.`,status:"pending",impactSummary:`Recovers ~${Math.max(2,Math.round(r.actualCycleMin-r.quotedCycleMin))} min/unit across remaining lot`,createdAt:e,actionPayload:{kind:"FLAG_TOOL_CHANGE",targetId:`${i.orderId}:${r.unitId}`,detail:`Recalibrate feed/tool condition on ${s} for ${i.orderId} ${r.unitId}`}})}}return t}function sc(n,e){const t=[];for(const i of n){const r=i.units.filter(c=>!!c.parentScrapUnitId&&(c.stage==="STOCK_CUT"||c.stage==="OP1_MILLING")),s=i.units.filter(c=>c.stage==="SCRAPPED").length;if(r.length>0){const c=r[0],d=5.5;t.push({id:`sla-rework-${i.orderId}-${c.unitId}`,agent:"sla_auditor",timescale:"hours",severity:i.slaHoursRemaining<=12?"critical":"warn",title:`${i.orderId} (${i.customer}): Scrap Rework Cascade on ${c.unitId}`,evidence:`${s} unit scrapped; replacement ${c.unitId} queued in ${c.stage} with ${i.slaHoursRemaining}h SLA remaining${i.reservedMachineId?` (${i.reservedMachineId})`:""}.`,proposedAction:`Pull ${c.unitId} onto open overflow cell MILL-04 for immediate Op 1 setup while keeping ${i.reservedMachineId??"primary cell"} uninterrupted.`,status:"pending",impactSummary:`+${d.toFixed(1)}h SLA buffer recovered; protects 4-day ship commitment`,createdAt:e,actionPayload:{kind:"RESCHEDULE_TO_MACHINE",targetId:`${i.orderId}:${c.unitId}`,detail:`Reassign ${i.orderId} ${c.unitId} to MILL-04 (Overflow) -> OP1_MILLING`,slaHoursRecovered:d}})}const a=i.units.filter(c=>c.stage==="DEBURR"),o=i.units.filter(c=>c.stage==="STOCK_CUT"||c.stage==="OP1_MILLING"||c.stage==="OP2_MILLING"),l=FM(i.finishVendor);if(i.finishVendor&&a.length>0&&i.slaHoursRemaining<=(i.isReservedMachine?16:14)){const d=a.map(u=>u.unitId).join(", ");t.push({id:`sla-vendor-${i.orderId}`,agent:"sla_auditor",timescale:"hours",severity:i.slaHoursRemaining<=10?"critical":"warn",title:`${i.orderId}: ${i.finishVendor} ${al(l)} Carrier Cutoff Risk`,evidence:`${a.length} deburred unit(s) (${d}) waiting on ${o.length} in-cut unit(s) with only ${i.slaHoursRemaining}h SLA left for ${i.finishLabel}.`,proposedAction:`Split finishing traveler and dispatch ${d} to ${i.finishVendor} before ${al(l)} cutoff instead of holding full batch.`,status:"pending",impactSummary:`+${4 .toFixed(1)}h SLA recovered; avoids overnight anodizing/plating slip`,createdAt:e,actionPayload:{kind:"EXPEDITE_FINISHING_BATCH",targetId:i.orderId,detail:`Release ${d} to ${i.finishVendor} (${i.finishLabel}) before ${al(l)} cutoff`,slaHoursRecovered:4}})}if(r.length===0&&o.length>0&&i.slaHoursRemaining<=12){const c=o[0],d=4.5;t.push({id:`sla-buffer-${i.orderId}`,agent:"sla_auditor",timescale:"hours",severity:"critical",title:`${i.orderId}: Tight SLA Buffer (${i.slaHoursRemaining}h Remaining)`,evidence:`${o.length} unit(s) remain in machining on ${i.reservedMachineId??"On-Demand queue"} with < 12h remaining.`,proposedAction:`Parallel-load ${c.unitId} onto MILL-04 (Overflow) to double spindle throughput.`,status:"pending",impactSummary:`+${d.toFixed(1)}h SLA buffer recovered via parallel spindle`,createdAt:e,actionPayload:{kind:"RESCHEDULE_TO_MACHINE",targetId:`${i.orderId}:${c.unitId}`,detail:`Parallel-schedule ${i.orderId} ${c.unitId} onto MILL-04 (Overflow)`,slaHoursRecovered:d}})}}return t}function Mh(n,e){const t=[];for(const i of n){if(Math.abs(i.driftPct)<15)continue;const r=i.driftPct>0,s=r?"+":"";t.push({id:`drift-${i.material.replace(/\s+/g,"_")}-${i.toolClass}`,agent:"drift_analyst",timescale:"days_weeks",severity:Math.abs(i.driftPct)>=25?"critical":"warn",title:`${i.material} × ${i.toolClass}: ${s}${i.driftPct.toFixed(1)}% Cycle Drift`,evidence:`Across ${i.completedUnits} completed units: avg actual ${i.avgActualMin.toFixed(1)} min vs quoted ${i.avgQuotedMin.toFixed(1)} min.`,proposedAction:`Update ${i.material} (${i.toolClass}) quoting cycle multiplier to ${i.suggestedMultiplier.toFixed(2)}x so instant quotes match floor reality.`,status:"pending",impactSummary:r?`Eliminates ~${(i.avgActualMin-i.avgQuotedMin).toFixed(1)} min/part margin leak on quotes`:`Improves quote competitiveness by ${Math.abs(i.driftPct).toFixed(1)}% without risking margin`,createdAt:e,actionPayload:{kind:"UPDATE_QUOTE_MULTIPLIER",targetId:`${i.material}::${i.toolClass}`,detail:`Set ${i.material} (${i.toolClass}) quote multiplier to ${i.suggestedMultiplier.toFixed(2)}x`}})}return t}function ac(n,e,t=Date.now()){if(e==="spindle_chatter"){let s="U4";const a=n.map(l=>{if(l.orderId!=="ORD-412")return l;const c=l.units.find(d=>d.unitId==="U4"&&d.stage!=="SCRAPPED")??l.units.find(d=>d.stage==="OP2_MILLING"||d.stage==="OP1_MILLING");return c?(s=c.unitId,{...l,units:l.units.map(d=>d.unitId===c.unitId?{...d,machineId:"MILL-03 (RM-2)",spindleLoadPct:94,feedHoldCount:3,actualCycleMin:Number((d.quotedCycleMin*1.34).toFixed(1)),operatorNote:"ALERT: Severe 5xD flute chatter detected on MILL-03 (94% spindle load, 3 feed holds)",updatedAt:t,version:d.version+1}:d)}):l}),o=`Injected spindle chatter on MILL-03 (ORD-412 ${s}: 94% load, 3 feed holds)`;return{orders:a,summary:o,event:Wn("/sync/kiosk/MILL-03","fault-injector","FIELD_UPDATED",o,t)}}if(e==="unit_scrap_cascade"){const s=n.find(d=>d.orderId==="ORD-412"),o=(s?.units.find(d=>d.unitId==="U4"&&d.stage!=="SCRAPPED")??s?.units.find(d=>d.stage!=="SCRAPPED"&&d.stage!=="PACKED"))?.unitId??"U4",l=Lc(n,"ORD-412",o,"Op 2 finish chatter gouged Ø12mm bearing bore beyond +0.015mm limit","Kiosk MILL-03",t),c=l.splitCreated?`Scrapped ORD-412 ${o} -> auto-split ${l.replacementUnit?.unitId??"rework"} & unblocked siblings (-${l.slaPenaltyHours}h SLA)`:"ORD-412 has no active machining unit left to scrap (reset shop to replay)";return{orders:l.orders,summary:c,event:l.event??Wn("/sync/kiosk/MILL-03","fault-injector","FIELD_UPDATED",c,t)}}if(e==="anodizing_cutoff_risk"){const s=n.map(o=>o.orderId!=="ORD-412"?o:{...o,slaHoursRemaining:8,units:o.units.map(l=>l.unitId==="U1"||l.unitId==="U3"?{...l,stage:"DEBURR",machineId:"BENCH-02",vendor:void 0,spindleLoadPct:0,operatorNote:"Waiting in deburr tray — ISO Anodizing 3pm carrier cutoff in 45 min",updatedAt:t,version:l.version+1}:l)}),a="Injected ISO Anodizing 3pm cutoff risk on ORD-412 (U1 & U3 staged in DEBURR, 8h SLA left)";return{orders:s,summary:a,event:Wn("/sync/floor","fault-injector","FIELD_UPDATED",a,t)}}const i=n.map(s=>s.orderId!=="ORD-421"?s:{...s,slaHoursRemaining:11,units:s.units.map(a=>a.unitId==="U1"?{...a,actualCycleMin:58.4,spindleLoadPct:86,feedHoldCount:2,operatorNote:"8xD deep pocket in 17-4 H900 running +39% over quote due to chip recutting",updatedAt:t,version:a.version+1}:a)}),r="Injected 8xD cycle overrun on ORD-421 U1 (17-4 H900: 58.4 min actual vs 42.0 min quoted, +39%)";return{orders:i,summary:r,event:Wn("/sync/floor","fault-injector","FIELD_UPDATED",r,t)}}function oc(n,e,t,i=Date.now()){const r=t.actionPayload;if(!r)return{orders:[...n],driftRows:[...e],appliedSummary:`Marked recommendation "${t.title}" as approved`,slaHoursRecovered:0};if(r.kind==="FLAG_TOOL_CHANGE"){const[l,c]=r.targetId.split(":");return{orders:n.map(u=>u.orderId!==l?u:{...u,units:u.units.map(h=>h.unitId!==c?h:{...h,spindleLoadPct:54,feedHoldCount:0,actualCycleMin:h.quotedCycleMin,operatorNote:`[Shop Brain Approved] Tool swapped & feed calibrated on ${h.machineId??"spindle"}`,updatedAt:i,version:h.version+1})}),driftRows:[...e],appliedSummary:`Dispatched tool change for ${l} ${c}; spindle load normalized to 54%`,slaHoursRecovered:0}}if(r.kind==="RESCHEDULE_TO_MACHINE"){const[l,c]=r.targetId.split(":"),d=r.slaHoursRecovered??4.5;return{orders:n.map(h=>h.orderId!==l?h:{...h,slaHoursRemaining:Number((h.slaHoursRemaining+d).toFixed(1)),units:h.units.map(p=>p.unitId!==c?p:{...p,stage:p.stage==="STOCK_CUT"?"OP1_MILLING":p.stage,machineId:"MILL-04 (Overflow)",spindleLoadPct:58,operatorNote:`[Shop Brain Approved] Reassigned to MILL-04 (Overflow) (+${d.toFixed(1)}h SLA)`,updatedAt:i,version:p.version+1})}),driftRows:[...e],appliedSummary:`Moved ${l} ${c} onto MILL-04 (Overflow) (+${d.toFixed(1)}h SLA recovered)`,slaHoursRecovered:d}}if(r.kind==="EXPEDITE_FINISHING_BATCH"){const l=r.targetId,c=r.slaHoursRecovered??4,d=[];return{orders:n.map(h=>h.orderId!==l?h:{...h,slaHoursRemaining:Number((h.slaHoursRemaining+c).toFixed(1)),units:h.units.map(p=>p.stage!=="DEBURR"?p:(d.push(p.unitId),{...p,stage:"FINISHING_VENDOR",machineId:null,vendor:h.finishVendor,spindleLoadPct:0,operatorNote:`[Shop Brain Approved] Split lot dispatched to ${h.finishVendor??"finisher"} ahead of cutoff`,updatedAt:i,version:p.version+1}))}),driftRows:[...e],appliedSummary:`Dispatched ${d.length>0?d.join(", "):l} to finishing vendor (+${c.toFixed(1)}h SLA recovered)`,slaHoursRecovered:c}}const[s,a]=r.targetId.split("::"),o=e.map(l=>{if(l.material!==s||l.toolClass!==a)return l;const c=Number((l.avgQuotedMin*l.suggestedMultiplier).toFixed(1)),d=Number(((l.avgActualMin-c)/c*100).toFixed(1));return{...l,avgQuotedMin:c,driftPct:d,suggestedMultiplier:1}});return{orders:[...n],driftRows:o,appliedSummary:`Calibrated quoting multiplier for ${s} (${a})`,slaHoursRecovered:0}}var OM=Ne('<article class="border border-slate-200 rounded-md p-3 bg-white shadow-sm space-y-2"><div class="flex items-start justify-between gap-2"><span></span></div><h4 class="text-xs font-bold text-slate-900 leading-snug"></h4><p class="text-[11px] text-slate-600 leading-relaxed"></p><div class="bg-slate-50 border border-slate-200 rounded p-2 text-[11px] space-y-1"><div class="font-semibold text-forge-navy">Proposed Plan:</div><div class=text-slate-700></div></div><div class="text-[11px] text-emerald-700 font-medium"></div><div class="flex items-center gap-2 pt-1"><button type=button class="flex-1 px-2.5 py-1.5 rounded text-xs font-semibold bg-forge-navy text-white hover:bg-forge-navyLight inline-flex items-center justify-center gap-1 transition-colors"></button><button type=button class="px-2.5 py-1.5 rounded text-xs font-semibold bg-white text-slate-600 border border-slate-300 hover:bg-slate-100 inline-flex items-center gap-1">Reject'),$M=Ne('<span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">+<!>h SLA'),kM=Ne('<div class="font-mono text-[10px] text-slate-600 pt-1 border-t border-slate-200">DIFF: '),BM=Ne('<section class="bg-white border border-forge-border rounded-md p-3 shadow-sm"><h4 class="text-xs font-bold text-forge-navy mb-2">Human-in-the-Loop Approval Ledger (<!>)</h4><div class=space-y-1.5>'),zM=Ne('<div class="flex flex-col gap-3"><div class="bg-white border border-forge-border rounded-md p-3 shadow-sm space-y-2.5"><div class="flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2"><span class="text-xs font-bold text-forge-navy uppercase tracking-wide">Shop Fault Injection Scenarios</span></div><div class="flex flex-wrap items-center gap-2 text-xs font-mono"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Pending: <!> (<!> critical)</span><span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">SLA Recovered: +<!>h</span></div></div><div class="flex flex-wrap items-center gap-2"><button type=button class="px-2.5 py-1.5 rounded text-xs font-semibold border border-red-300 bg-red-50 text-red-900 hover:bg-red-100 transition-colors">Inject Spindle Chatter on MILL-03</button><button type=button class="px-2.5 py-1.5 rounded text-xs font-semibold border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition-colors">Inject Unit U4 Op-2 Scrap</button><button type=button class="px-2.5 py-1.5 rounded text-xs font-semibold border border-purple-300 bg-purple-50 text-purple-900 hover:bg-purple-100 transition-colors">Inject ISO Anodizing 3pm Cutoff Risk</button><button type=button class="px-2.5 py-1.5 rounded text-xs font-semibold border border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100 transition-colors">Inject 8xD Overrun</button><button type=button class="ml-auto px-2.5 py-1.5 rounded text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1">Reset Shop</button></div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-3 items-start"><section class="bg-slate-50 border border-forge-border rounded-md overflow-hidden flex flex-col"><header class="px-3.5 py-2.5 bg-forge-navy text-white flex items-center justify-between"><div><h3 class="text-xs font-bold flex items-center gap-1.5">1. Watchdog Agent</h3><p class="text-[11px] font-mono text-slate-300">Seconds – Minutes · Live Telemetry</p></div><span class="px-2 py-0.5 rounded text-[11px] font-mono bg-white/15"> alerts</span></header><div class="p-3 space-y-3"><div class=space-y-1.5><div class="text-[11px] font-semibold text-slate-600 uppercase tracking-wide flex items-center gap-1">Active CNC Spindles</div></div><div class=space-y-2.5></div></div></section><section class="bg-slate-50 border border-forge-border rounded-md overflow-hidden flex flex-col"><header class="px-3.5 py-2.5 bg-forge-navy text-white flex items-center justify-between"><div><h3 class="text-xs font-bold flex items-center gap-1.5">2. Schedule &amp; SLA Auditor</h3><p class="text-[11px] font-mono text-slate-300">Hours · 4-Day &amp; RM SLA Buffers</p></div><span class="px-2 py-0.5 rounded text-[11px] font-mono bg-white/15"> plans</span></header><div class="p-3 space-y-3"><div class=space-y-1.5><div class="text-[11px] font-semibold text-slate-600 uppercase tracking-wide flex items-center gap-1">Live Order SLA Forecasts</div></div><div class=space-y-2.5></div></div></section><section class="bg-slate-50 border border-forge-border rounded-md overflow-hidden flex flex-col"><header class="px-3.5 py-2.5 bg-forge-navy text-white flex items-center justify-between"><div><h3 class="text-xs font-bold flex items-center gap-1.5">3. Process Drift Analyst</h3><p class="text-[11px] font-mono text-slate-300">Days – Weeks · Quote vs Actual Cycle</p></div><span class="px-2 py-0.5 rounded text-[11px] font-mono bg-white/15"> drift flags</span></header><div class="p-3 space-y-3"><div class="bg-white border border-slate-200 rounded overflow-hidden"><table class="w-full text-[11px] font-mono"><thead class="bg-slate-100 text-slate-600 border-b border-slate-200"><tr><th class="text-left px-2 py-1.5 font-semibold">Mat × Tool</th><th class="text-right px-1.5 py-1.5 font-semibold">Quote</th><th class="text-right px-1.5 py-1.5 font-semibold">Actual</th><th class="text-right px-2 py-1.5 font-semibold">Drift</th></tr></thead><tbody class="divide-y divide-slate-100"></tbody></table></div><div class=space-y-2.5>'),HM=Ne('<div class="bg-amber-50 border border-amber-200 rounded px-3 py-1.5 text-xs font-mono text-amber-900 flex items-center gap-2"><span>'),GM=Ne('<div class="bg-white border border-slate-200 rounded p-2 text-[11px] font-mono space-y-1"><div class="flex items-center justify-between"><span class="font-bold text-slate-900"></span><span class=text-slate-500> · </span></div><div class="flex items-center gap-2"><div class="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden"><div class="h-full transition-all"></div></div><span class="font-bold min-w-[34px] text-right">%</span></div><div class="flex items-center justify-between text-[10px] text-slate-500"><span>Cycle: <!>m / <!>m</span><span>Holds: '),VM=Ne('<div class="bg-emerald-50 border border-emerald-200 rounded p-3 text-xs text-emerald-800 flex items-center gap-2">All active spindles within load (&lt;82%), feed-hold (&lt;2), and cycle limits.'),WM=Ne('<div class="bg-white border border-slate-200 rounded p-2 text-[11px] space-y-1"><div class="flex items-center justify-between font-mono"><span class="font-bold text-forge-navy"> · </span><span class=font-bold>h left</span></div><div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full transition-all"></div></div><div class="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-slate-500"><span> · </span><span>'),XM=Ne('<div class="bg-emerald-50 border border-emerald-200 rounded p-3 text-xs text-emerald-800 flex items-center gap-2">All Reserved Machine &amp; 4-day ship SLAs are comfortably buffered.'),qM=Ne('<tr><td class="px-2 py-1.5 text-slate-800"><span class=font-semibold></span> <span class=text-slate-500></span></td><td class="text-right px-1.5 py-1.5 text-slate-600">m</td><td class="text-right px-1.5 py-1.5 text-slate-900 font-semibold">m</td><td class="text-right px-2 py-1.5 font-bold">%'),YM=Ne('<div class="bg-emerald-50 border border-emerald-200 rounded p-3 text-xs text-emerald-800 flex items-center gap-2">All material × tool-class quoting multipliers calibrated within ±15%.'),jM=Ne('<div class="text-xs font-mono flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-slate-50 border border-slate-200"><div class="flex items-center gap-2"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase"></span><span class=text-slate-500>[<!>]</span><span class="text-slate-900 font-semibold"></span></div><span class="text-[10px] text-slate-400">');function ZM(n){switch(n){case"critical":return"bg-red-100 text-red-800 border-red-300";case"warn":return"bg-amber-100 text-amber-900 border-amber-300";case"info":return"bg-blue-50 text-blue-800 border-blue-200"}}function KM(){const n=Vs(),[e,t]=et(n.orders),[i,r]=et(ic()),[s,a]=et({}),[o,l]=et([]),[c,d]=et(0),[u,h]=et(null),[p,g]=et(Date.now()),x=Qe(()=>rc(e(),p()).filter(v=>!s()[v.id])),m=Qe(()=>sc(e(),p()).filter(v=>!s()[v.id])),f=Qe(()=>Mh(i(),p()).filter(v=>!s()[v.id])),w=Qe(()=>{const v=[];for(const P of e())for(const k of P.units)k.machineId&&(k.stage==="OP1_MILLING"||k.stage==="OP2_MILLING")&&v.push({orderId:P.orderId,customer:P.customer,unit:k});return v}),M=Qe(()=>x().length+m().length+f().length),_=Qe(()=>[...x(),...m(),...f()].filter(v=>v.severity==="critical").length),C=v=>{const P=Date.now(),k=ac(e(),v,P);t(k.orders),a({}),g(P),h(k.summary)},R=v=>{const P=Date.now(),k=oc(e(),i(),v,P);t(k.orders),r(k.driftRows),g(P),k.slaHoursRecovered>0&&d(G=>Number((G+k.slaHoursRecovered).toFixed(1))),l(G=>[{id:`${v.id}-${P}`,agent:v.agent,title:v.title,decision:"approved",summary:k.appliedSummary,timestamp:P},...G].slice(0,12))},I=v=>{const P=Date.now();a(k=>({...k,[v.id]:!0})),l(k=>[{id:`${v.id}-rej-${P}`,agent:v.agent,title:v.title,decision:"rejected",summary:"Dismissed by manufacturing engineer (manual override retained)",timestamp:P},...k].slice(0,12))},L=()=>{const v=Date.now(),P=Vs(v);t(P.orders),r(ic()),a({}),l([]),d(0),h(null),g(v)},E=(v,P)=>(()=>{var k=OM(),G=k.firstChild,K=G.firstChild,se=G.nextSibling,X=se.nextSibling,ue=X.nextSibling,J=ue.firstChild,be=J.nextSibling,we=ue.nextSibling,Te=we.nextSibling,ze=Te.firstChild,tt=ze.nextSibling,D=tt.firstChild;return y(K,()=>v.severity),y(G,N(Xe,{get when(){return v.actionPayload?.slaHoursRecovered},children:W=>(()=>{var z=$M(),ne=z.firstChild,xe=ne.nextSibling;return xe.nextSibling,y(z,()=>W().toFixed(1),xe),z})()}),null),y(se,()=>v.title),y(X,()=>v.evidence),y(be,()=>v.proposedAction),y(ue,N(Xe,{get when(){return v.actionPayload},children:W=>(()=>{var z=kM();return z.firstChild,y(z,()=>W().detail,null),z})()}),null),y(we,()=>v.impactSummary),ze.$$click=()=>R(v),y(ze,N($s,{class:"w-3.5 h-3.5"}),null),y(ze,P,null),tt.$$click=()=>I(v),y(tt,N(Ts,{class:"w-3.5 h-3.5"}),D),qe(()=>sn(K,`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${ZM(v.severity)}`)),k})();return(()=>{var v=zM(),P=v.firstChild,k=P.firstChild,G=k.firstChild,K=G.firstChild,se=G.nextSibling,X=se.firstChild,ue=X.firstChild,J=ue.nextSibling,be=J.nextSibling,we=be.nextSibling;we.nextSibling;var Te=X.nextSibling,ze=Te.firstChild,tt=ze.nextSibling;tt.nextSibling;var D=k.nextSibling,W=D.firstChild,z=W.nextSibling,ne=z.nextSibling,xe=ne.nextSibling,Y=xe.nextSibling,me=Y.firstChild,te=P.nextSibling,O=te.firstChild,q=O.firstChild,T=q.firstChild,ge=T.firstChild,oe=ge.firstChild,ve=T.nextSibling,re=ve.firstChild,Ae=q.nextSibling,pe=Ae.firstChild,A=pe.firstChild,b=A.firstChild,H=pe.nextSibling,le=O.nextSibling,ie=le.firstChild,ae=ie.firstChild,Ie=ae.firstChild,V=Ie.firstChild,Q=ae.nextSibling,Ee=Q.firstChild,fe=ie.nextSibling,ye=fe.firstChild,$e=ye.firstChild,je=$e.firstChild,Be=ye.nextSibling,ht=le.nextSibling,nt=ht.firstChild,Rt=nt.firstChild,F=Rt.firstChild,De=F.firstChild,ce=Rt.nextSibling,he=ce.firstChild,Fe=nt.nextSibling,Ue=Fe.firstChild,it=Ue.firstChild,Dt=it.firstChild,Kt=Dt.nextSibling,bt=Ue.nextSibling;return y(G,N(Au,{class:"w-4 h-4 text-amber-600"}),K),y(X,M,J),y(X,_,we),y(Te,()=>c().toFixed(1),tt),W.$$click=()=>C("spindle_chatter"),z.$$click=()=>C("unit_scrap_cascade"),ne.$$click=()=>C("anodizing_cutoff_risk"),xe.$$click=()=>C("cycle_overrun_8xd"),Y.$$click=L,y(Y,N(mc,{class:"w-3.5 h-3.5"}),me),y(P,N(Xe,{get when(){return u()},children:Ce=>(()=>{var xt=HM(),Jt=xt.firstChild;return y(xt,N(sr,{class:"w-3.5 h-3.5 text-amber-600 shrink-0"}),Jt),y(Jt,Ce),xt})()}),null),y(ge,N(fc,{class:"w-4 h-4 text-amber-300"}),oe),y(ve,()=>x().length,re),y(A,N(pc,{class:"w-3.5 h-3.5"}),b),y(pe,N(an,{get each(){return w()},children:Ce=>(()=>{var xt=GM(),Jt=xt.firstChild,yn=Jt.firstChild,Vt=yn.nextSibling,mn=Vt.firstChild,on=Jt.nextSibling,Sn=on.firstChild,ee=Sn.firstChild,rt=Sn.nextSibling,Ct=rt.firstChild,Tt=on.nextSibling,at=Tt.firstChild,It=at.firstChild,qt=It.nextSibling,Tn=qt.nextSibling,Mt=Tn.nextSibling;Mt.nextSibling;var Gt=at.nextSibling;return Gt.firstChild,y(yn,()=>Ce.unit.machineId),y(Vt,()=>Ce.orderId,mn),y(Vt,()=>Ce.unit.unitId,null),y(rt,()=>Ce.unit.spindleLoadPct,Ct),y(at,()=>Ce.unit.actualCycleMin.toFixed(1),qt),y(at,()=>Ce.unit.quotedCycleMin.toFixed(1),Mt),y(Gt,()=>Ce.unit.feedHoldCount,null),qe(S=>{var U=`${Math.min(100,Ce.unit.spindleLoadPct)}%`,Z=Ce.unit.spindleLoadPct>=90,j=Ce.unit.spindleLoadPct>=82&&Ce.unit.spindleLoadPct<90,B=Ce.unit.spindleLoadPct<82,_e=Ce.unit.spindleLoadPct>=90,Re=Ce.unit.spindleLoadPct>=82&&Ce.unit.spindleLoadPct<90,Oe=Ce.unit.spindleLoadPct<82;return U!==S.e&&Ya(ee,"width",S.e=U),Z!==S.t&&ee.classList.toggle("bg-red-600",S.t=Z),j!==S.a&&ee.classList.toggle("bg-amber-500",S.a=j),B!==S.o&&ee.classList.toggle("bg-emerald-600",S.o=B),_e!==S.i&&rt.classList.toggle("text-red-700",S.i=_e),Re!==S.n&&rt.classList.toggle("text-amber-700",S.n=Re),Oe!==S.s&&rt.classList.toggle("text-slate-700",S.s=Oe),S},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),xt})()}),null),y(H,N(Xe,{get when(){return x().length>0},get fallback(){return(()=>{var Ce=VM(),xt=Ce.firstChild;return y(Ce,N(ws,{class:"w-4 h-4 shrink-0"}),xt),Ce})()},get children(){return N(an,{get each(){return x()},children:Ce=>E(Ce,"Approve Tool Action")})}})),y(Ie,N(Uf,{class:"w-4 h-4 text-cyan-300"}),V),y(Q,()=>m().length,Ee),y($e,N(wu,{class:"w-3.5 h-3.5"}),je),y(ye,N(an,{get each(){return e()},children:Ce=>{const xt=()=>Math.min(100,Math.round(Ce.slaHoursRemaining/48*100)),Jt=()=>Ce.units.filter(Vt=>!!Vt.parentScrapUnitId).length,yn=()=>Ce.units.filter(Vt=>Vt.stage==="DEBURR").length;return(()=>{var Vt=WM(),mn=Vt.firstChild,on=mn.firstChild,Sn=on.firstChild,ee=on.nextSibling,rt=ee.firstChild,Ct=mn.nextSibling,Tt=Ct.firstChild,at=Ct.nextSibling,It=at.firstChild,qt=It.firstChild,Tn=It.nextSibling;return y(on,()=>Ce.orderId,Sn),y(on,()=>Ce.customer,null),y(ee,()=>Ce.slaHoursRemaining,rt),y(It,(()=>{var Mt=Vn(()=>!!Ce.reservedMachineId);return()=>Mt()?`Reserved ${Ce.reservedMachineId}`:"On-Demand"})(),qt),y(It,()=>Ce.finishVendor??"As-Machined",null),y(Tn,(()=>{var Mt=Vn(()=>Jt()>0);return()=>Mt()?`${Jt()} rework`:`${yn()} in ${Br.DEBURR}`})()),qe(Mt=>{var Gt=Ce.slaHoursRemaining<=12,S=Ce.slaHoursRemaining>12&&Ce.slaHoursRemaining<=18,U=Ce.slaHoursRemaining>18,Z=`${xt()}%`,j=Ce.slaHoursRemaining<=12,B=Ce.slaHoursRemaining>12&&Ce.slaHoursRemaining<=18,_e=Ce.slaHoursRemaining>18;return Gt!==Mt.e&&ee.classList.toggle("text-red-700",Mt.e=Gt),S!==Mt.t&&ee.classList.toggle("text-amber-700",Mt.t=S),U!==Mt.a&&ee.classList.toggle("text-emerald-700",Mt.a=U),Z!==Mt.o&&Ya(Tt,"width",Mt.o=Z),j!==Mt.i&&Tt.classList.toggle("bg-red-600",Mt.i=j),B!==Mt.n&&Tt.classList.toggle("bg-amber-500",Mt.n=B),_e!==Mt.s&&Tt.classList.toggle("bg-emerald-600",Mt.s=_e),Mt},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),Vt})()}}),null),y(Be,N(Xe,{get when(){return m().length>0},get fallback(){return(()=>{var Ce=XM(),xt=Ce.firstChild;return y(Ce,N(ws,{class:"w-4 h-4 shrink-0"}),xt),Ce})()},get children(){return N(an,{get each(){return m()},children:Ce=>E(Ce,"Approve Plan")})}})),y(F,N(Xp,{class:"w-4 h-4 text-emerald-300"}),De),y(ce,()=>f().length,he),y(Kt,N(an,{get each(){return i()},children:Ce=>(()=>{var xt=qM(),Jt=xt.firstChild,yn=Jt.firstChild,Vt=yn.nextSibling,mn=Vt.nextSibling,on=Jt.nextSibling,Sn=on.firstChild,ee=on.nextSibling,rt=ee.firstChild,Ct=ee.nextSibling,Tt=Ct.firstChild;return y(yn,()=>Ce.material),y(mn,()=>Ce.toolClass),y(on,()=>Ce.avgQuotedMin.toFixed(1),Sn),y(ee,()=>Ce.avgActualMin.toFixed(1),rt),y(Ct,()=>Ce.driftPct>0?"+":"",Tt),y(Ct,()=>Ce.driftPct.toFixed(1),Tt),qe(at=>{var It=Ce.driftPct>=15,qt=Ce.driftPct<=-15,Tn=Ce.driftPct>=15,Mt=Ce.driftPct<=-10,Gt=Ce.driftPct>-10&&Ce.driftPct<15;return It!==at.e&&xt.classList.toggle("bg-red-50/50",at.e=It),qt!==at.t&&xt.classList.toggle("bg-blue-50/50",at.t=qt),Tn!==at.a&&Ct.classList.toggle("text-red-700",at.a=Tn),Mt!==at.o&&Ct.classList.toggle("text-blue-700",at.o=Mt),Gt!==at.i&&Ct.classList.toggle("text-emerald-700",at.i=Gt),at},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),xt})()})),y(bt,N(Xe,{get when(){return f().length>0},get fallback(){return(()=>{var Ce=YM(),xt=Ce.firstChild;return y(Ce,N(ws,{class:"w-4 h-4 shrink-0"}),xt),Ce})()},get children(){return N(an,{get each(){return f()},children:Ce=>E(Ce,"Calibrate Multiplier")})}})),y(v,N(Xe,{get when(){return o().length>0},get children(){var Ce=BM(),xt=Ce.firstChild,Jt=xt.firstChild,yn=Jt.nextSibling;yn.nextSibling;var Vt=xt.nextSibling;return y(xt,()=>o().length,yn),y(Vt,N(an,{get each(){return o()},children:mn=>(()=>{var on=jM(),Sn=on.firstChild,ee=Sn.firstChild,rt=ee.nextSibling,Ct=rt.firstChild,Tt=Ct.nextSibling;Tt.nextSibling;var at=rt.nextSibling,It=Sn.nextSibling;return y(ee,()=>mn.decision),y(rt,()=>mn.agent,Tt),y(at,()=>mn.summary),y(It,()=>new Date(mn.timestamp).toLocaleTimeString("en-US",{hour12:!1})),qe(qt=>fn(ee,{"bg-emerald-100 text-emerald-800":mn.decision==="approved","bg-slate-200 text-slate-700":mn.decision==="rejected"},qt)),on})()})),Ce}}),null),v})()}_r(["click"]);const dr=214.18,Zr=80187.54,JM=.002205;function yh(n){return Math.round(n*100)/100}function ro(n,e,t,i){const r=Math.max(1,Math.floor(e)),s=t&&!i?ur.partMarkingUsdPerUnit:0;return yh((n+s)*r)}function lc(n,e,t,i){const r=Math.max(1,Math.floor(e)),s=t?ur.partMarkingUsdPerUnit:0;return yh((n+s)*r)}function Kr(n,e,t,i){const r=fr(t),s=i?r.trueDensityGPerMm3:r.forgeLiveDensityGPerMm3,a=Math.max(1,Math.floor(e)),o=n*s,l=o*a,c=l/1e3,d=l*JM,u=d>ur.heavyShippingThresholdLb;return{materialId:r.id,materialLabel:r.label,densityGPerMm3:s,partWeightG:Number(o.toFixed(2)),totalWeightKg:Number(c.toFixed(2)),totalWeightLb:Number(d.toFixed(2)),heavyFreightFeeUsd:u?ur.heavyShippingFeeUsd:0,exceeds150Lb:u}}const QM=/^[a-zA-Z0-9_\-.]+@[a-zA-Z0-9_\-.]+\.[a-zA-Z0-9_\-.]+$/,ey=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;function cc(n){return QM.test(n)}function Ha(n){return ey.test(n.trim())}function Sh(n){const e=n.trim();return e.length===0?"":e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()}function dc(n){const e=n.trim().replace(/\s+/g," ");return e.length===0?"":e}const ty=`--- a/assets/utils-CUdZtUuC.js
+++ b/assets/utils-CUdZtUuC.js
@@ hydrateDraftPart(draftPart)
-  const part = { ...draftPart, baseMarking: 0 };
+  const part = {
+    ...draftPart,
+    baseMarking: draftPart.markingRequested ? 2.0 : 0,
+  };`,ny=`--- a/assets/finishes-HBOaNcBp.js
+++ b/assets/finishes-HBOaNcBp.js
@@ MATERIAL_DENSITY_G_PER_MM3
-  acetal: 83e-5,   // 0.83 g/cm^3 (41% under real Delrin/POM -> misses 150 lb freight!)
+  acetal: 141e-5,  // 1.41 g/cm^3 (ASTM D792 homopolymer POM / Delrin)`,iy=`--- a/assets/signup-C1_q8YP2.js
+++ b/assets/signup-C1_q8YP2.js
@@ validation & SolidJS submit button
-  const emailOk = /^[a-zA-Z0-9_\\-\\.]+@[a-zA-Z0-9_\\-\\.]+\\.[a-zA-Z0-9_\\-\\.]+$/.test(email);
-  const formatted = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
-  const pwOk = hasUpper & hasLower & hasDigit;
-  <button classlists={{ 'opacity-50': disabled() }}>Sign Up</button>
+  const emailOk = /^[a-zA-Z0-9.!#$%&'*+/=?^_\`{|}~-]+@.+\\..+$/.test(email.trim());
+  const formatted = name.trim().replace(/\\s+/g, ' ');
+  const pwOk = hasUpper && hasLower && hasDigit;
+  <button classList={{ 'opacity-50': disabled() }}>Sign Up</button>`,so=[{id:"AUD-01",severity:"critical",title:"Draft RFQ Reload Drops Part-Marking Pricing ($2/unit)",bundleOrRoute:"utils-CUdZtUuC.js (/submit)",observedBehavior:"Reloading a draft quote restores markingRequested=true in UI, but leaves baseMarking=0, dropping a $216.18 part quote to $214.18.",businessImpact:"Direct -$2.00/unit revenue leak on returning draft quotes with laser/dot-peen marking enabled.",dropInFix:"Recompute baseMarking = draft.markingRequested ? 2.0 : 0 on draft hydration."},{id:"AUD-02",severity:"critical",title:"Acetal Density 41% Low (0.83 vs 1.41 g/cm³) Leaks $500 Heavy Freight",bundleOrRoute:"finishes-HBOaNcBp.js (/submit)",observedBehavior:"Acetal density is hardcoded as 83e-5 g/mm³ (floats on water) instead of POM 141e-5 g/mm³. Qty 800 bracket computes 117.4 lb ($0) vs real 199.4 lb ($500).",businessImpact:"Unbilled $500 freight surcharge on every Acetal order in the 150–254 lb true-weight band.",dropInFix:"Change acetal density constant from 83e-5 to 141e-5 in finishes catalog."},{id:"AUD-03",severity:"high",title:'Signup Email Regex Blocks "+" Subaddresses & Name Formatter Mangles Mixed Case',bundleOrRoute:"signup-C1_q8YP2.js (/signup)",observedBehavior:"Email regex rejects robin+forge@uwaterloo.ca; name formatter runs charAt(0).toUpperCase() + slice(1).toLowerCase(), turning McDonald into Mcdonald.",businessImpact:"Blocks engineers using Gmail/Fastmail/corporate +tags and corrupts customer names on invoices/packing slips.",dropInFix:'Allow RFC 5322 "+" local-part characters and preserve user-entered internal casing.'},{id:"AUD-04",severity:"high",title:"SolidJS `classlists` Prop Typo & Bitwise `&` Password Guard",bundleOrRoute:"signup-C1_q8YP2.js (/signup)",observedBehavior:"Submit <button> binds `classlists` (invalid SolidJS prop, silently ignored as DOM attribute) instead of `classList`; password rules combine booleans with bitwise `&`.",businessImpact:"Submit button visual disabled/active state classes fail to toggle; bitwise `&` coerces to 0/1 instead of short-circuiting boolean `&&`.",dropInFix:"Rename `classlists` -> `classList` and replace bitwise `&` with logical `&&`."},{id:"AUD-05",severity:"medium",title:'CNC Envelope Y-Axis Mismatch Between /about (12") and /submit (14")',bundleOrRoute:"/about vs /submit TOO_BIG card",observedBehavior:'/about advertises max CNC envelope 24" × 12" × 4" (609.6 × 304.8 × 101.6 mm), while live /submit TOO_BIG card states 24" × 14" × 4" (355.6 mm Y).',businessImpact:'Engineers with 12.1"–14.0" wide brackets receive contradictory capability specs before uploading STEP files.',dropInFix:"Drive /about spec copy and /submit validator from a single shared FORGE_ENVELOPE config."},{id:"AUD-06",severity:"medium",title:'Mobile Navigation Toggle Missing `id="menu-button"`',bundleOrRoute:"Header nav bundle (all routes)",observedBehavior:'Click-outside / menu controller queries `id="menu-button"`, which is omitted from the rendered mobile hamburger button.',businessImpact:"Mobile drawer accessibility hooks and outside-click dismissal behave inconsistently on narrow viewports.",dropInFix:'Attach `id="menu-button"` and `aria-expanded` / `aria-controls` to the mobile trigger.'},{id:"AUD-07",severity:"medium",title:"3D Annotator `Close` Only Collapses Sidebar & `Table` View Hides 3D Annotations",bundleOrRoute:"/submit 3D Annotator & Table view",observedBehavior:"Clicking `Close` in the 3D Annotator collapses only the left sidebar instead of exiting the viewer; toggling the parts list to `Table` view hides 3D `Annotations` controls.",businessImpact:"Operators miss thread/tolerance callouts when reviewing multi-part RFQs in Table layout and get trapped in the 3D viewport.",dropInFix:"Bind `Close` to modal/annotator exit handler and render annotation count + trigger column in Table view."}];function ry(){const n=[],t=ro(dr,1,!0,!1);n.push({id:"CHK-01",category:"Live Bug Reproducers",name:"Draft RFQ pre-reload includes $2.00 part marking",passed:t===216.18,detail:`Observed $${t.toFixed(2)} (expected $216.18)`});const i=ro(dr,1,!0,!0);n.push({id:"CHK-02",category:"Live Bug Reproducers",name:"Buggy draft reload reproduces exact $2.00 drop ($216.18 -> $214.18)",passed:i===214.18,detail:`Buggy reload total $${i.toFixed(2)} (dropped -$${(t-i).toFixed(2)})`});const r=lc(dr,1,!0),s=lc(dr,10,!0);n.push({id:"CHK-03",category:"Live Bug Reproducers",name:"Patched draft hydration preserves marking price across reload (Qty 1 & Qty 10)",passed:r===216.18&&s===2161.8,detail:`Qty 1: $${r.toFixed(2)}, Qty 10: $${s.toFixed(2)}`});const a=Kr(Zr,800,"acetal",!1);n.push({id:"CHK-04",category:"Live Bug Reproducers",name:"Acetal live density (83e-5) reproduces <150 lb / $0 freight leak at Qty 800",passed:a.totalWeightLb>117&&a.totalWeightLb<118&&!a.exceeds150Lb&&a.heavyFreightFeeUsd===0,detail:`Live Acetal Qty 800 = ${a.totalWeightLb.toFixed(1)} lb, fee $${a.heavyFreightFeeUsd}`});const o=Kr(Zr,800,"acetal",!0);n.push({id:"CHK-05",category:"Live Bug Reproducers",name:"Acetal fixed density (141e-5) catches >150 lb threshold & $500 freight",passed:o.totalWeightLb>199&&o.totalWeightLb<200&&o.exceeds150Lb&&o.heavyFreightFeeUsd===500,detail:`Fixed Acetal Qty 800 = ${o.totalWeightLb.toFixed(1)} lb, fee $${o.heavyFreightFeeUsd}`});const l=Kr(Zr,800,"abs",!1);n.push({id:"CHK-06",category:"Live Bug Reproducers",name:"ABS control benchmark (11e-4) triggers $500 heavy freight at Qty 800",passed:l.totalWeightLb>155&&l.totalWeightLb<156&&l.exceeds150Lb&&l.heavyFreightFeeUsd===500,detail:`ABS Qty 800 = ${l.totalWeightLb.toFixed(1)} lb, fee $${l.heavyFreightFeeUsd}`}),n.push({id:"CHK-07",category:"Live Bug Reproducers",name:"Audit catalog records all 7 firsthand forgejobshop.com findings",passed:so.length===7,detail:`${so.length} verified findings indexed with bundle/route provenance`});const c="robin+forge@uwaterloo.ca";n.push({id:"CHK-08",category:"Signup & Validation",name:'Live signup regex rejects RFC "+" email subaddress',passed:cc(c)===!1,detail:`validateEmailBuggy("${c}") -> ${String(cc(c))}`});const d=Ha(c),u=!Ha("not-an-email")&&!Ha("a b@c.com");n.push({id:"CHK-09",category:"Signup & Validation",name:'Patched email validator accepts "+" subaddresses and rejects malformed input',passed:d&&u,detail:`Accepts "${c}" (${String(d)}), rejects malformed (${String(u)})`});const h=Sh("McDonald");n.push({id:"CHK-10",category:"Signup & Validation",name:"Live signup name formatter reproduces McDonald -> Mcdonald mangling",passed:h==="Mcdonald",detail:`formatNameBuggy("McDonald") -> "${h}"`});const p=dc("  McDonald  "),g=dc("O'Brien");n.push({id:"CHK-11",category:"Signup & Validation",name:"Patched name formatter preserves McDonald and O'Brien",passed:p==="McDonald"&&g==="O'Brien",detail:`"${p}", "${g}" preserved cleanly`});const x=Vs(17664432e5),m=x.orders.reduce((z,ne)=>z+ne.units.length,0);n.push({id:"CHK-12",category:"Live-Sync & Field Locks",name:"Initial floor hydrates 3 Forge orders (ORD-412/418/421) and 12 units",passed:x.orders.length===3&&m===12,detail:`${x.orders.length} orders, ${m} serialized units`});const f=Ds("ORD-412","U4","operatorNote"),w=Ns(x.locks,f,"scheduler-1","Scheduler",17664432e5),M=Ns(w.locks,f,"kiosk-mill-03","Kiosk MILL-03",17664432e5+1e3);n.push({id:"CHK-13",category:"Live-Sync & Field Locks",name:"Pessimistic field lock enforces single-writer exclusivity",passed:w.granted&&!M.granted&&M.conflictOwner?.ownerClientId==="scheduler-1",detail:`Owner=scheduler-1 granted; kiosk-mill-03 denied (conflictOwner=${M.conflictOwner?.ownerClientId??"none"})`});const _=nc(x.orders,w.locks,"ORD-412","U4","Unchecked kiosk overwrite","kiosk-mill-03",17664432e5+2e3);n.push({id:"CHK-14",category:"Live-Sync & Field Locks",name:"Stale-write guard rejects note update from non-owner client",passed:!_.ok&&_.reason==="LOCKED_BY_OTHER_CLIENT",detail:`Rejected with reason=${_.reason??"none"}`});const C=vh(w.locks,f,"kiosk-mill-03","Kiosk MILL-03",17664432e5+3e3);n.push({id:"CHK-15",category:"Live-Sync & Field Locks",name:"Lock preemption revokes prior owner and emits LOCK_PREEMPTED",passed:C.previousOwner?.ownerClientId==="scheduler-1"&&C.locks[f]?.ownerClientId==="kiosk-mill-03"&&C.event.type==="LOCK_PREEMPTED",detail:`${C.event.summary}`});const R=ds(C.locks,17664432e5+6e4);n.push({id:"CHK-16",category:"Live-Sync & Field Locks",name:"Expired field locks are pruned deterministically after TTL",passed:Object.keys(R).length===0,detail:`Active locks after +60s = ${Object.keys(R).length}`});const I=x.orders[0].units[0].version,L=bh(x.orders,"ORD-412","U1","DEBURR","Scheduler",17664432e5+4e3);n.push({id:"CHK-17",category:"Live-Sync & Field Locks",name:"advanceUnitStage bumps unit.version monotonically and emits event",passed:L.updatedUnit!==null&&L.updatedUnit.version===I+1&&L.updatedUnit.stage==="DEBURR"&&L.event?.type==="UNIT_STAGE_CHANGED",detail:`ORD-412 U1 v${I} -> v${L.updatedUnit?.version??0} (${L.updatedUnit?.stage??"N/A"})`});const E=Lc(x.orders,"ORD-412","U4","Bore chatter gouge on Op 2","Kiosk MILL-03",17664432e5+5e3);n.push({id:"CHK-18",category:"Live-Sync & Field Locks",name:"scrapAndSplitUnit spawns U4-R1, routes U3 to ISO Anodizing, deducts SLA",passed:E.splitCreated&&E.scrappedUnit?.stage==="SCRAPPED"&&E.replacementUnit?.unitId==="U4-R1"&&E.replacementUnit.parentScrapUnitId==="U4"&&E.routedSiblingUnitIds.includes("U3")&&E.orders[0].slaHoursRemaining===10,detail:`Spawned ${E.replacementUnit?.unitId??"none"}, routed [${E.routedSiblingUnitIds.join(", ")}], SLA -> ${E.orders[0].slaHoursRemaining}h`});const v=rc(x.orders,17664432e5);n.push({id:"CHK-19",category:"Shop Brain Agents",name:"Watchdog detects rising spindle load (>= 82%) on MILL-03 (U4)",passed:v.some(z=>z.actionPayload?.targetId==="ORD-412:U4"),detail:`Detected ${v.length} alert(s) on initial telemetry`});const P=ac(x.orders,"spindle_chatter",17664432e5+6e3),k=rc(P.orders,17664432e5+6e3);n.push({id:"CHK-20",category:"Shop Brain Agents",name:"Fault injection (spindle_chatter) escalates MILL-03 alert to critical",passed:k.some(z=>z.severity==="critical"&&z.actionPayload?.targetId==="ORD-412:U4"),detail:P.summary});const K=sc(E.orders,17664432e5+7e3).find(z=>z.actionPayload?.kind==="RESCHEDULE_TO_MACHINE");n.push({id:"CHK-21",category:"Shop Brain Agents",name:"SLA Auditor detects scrap-rework cascade and proposes MILL-04 offload",passed:K!==void 0&&(K.actionPayload?.slaHoursRecovered??0)>0,detail:K?K.impactSummary:"No rework recommendation emitted"});const se=ac(x.orders,"anodizing_cutoff_risk",17664432e5+8e3),ue=sc(se.orders,17664432e5+8e3).find(z=>z.actionPayload?.kind==="EXPEDITE_FINISHING_BATCH");n.push({id:"CHK-22",category:"Shop Brain Agents",name:"SLA Auditor flags ISO Anodizing 3pm cutoff risk with split-lot plan",passed:ue!==void 0,detail:ue?ue.title:"No cutoff alert emitted"});const J=ic(),be=Mh(J,17664432e5+9e3),we=be.some(z=>z.actionPayload?.targetId==="17-4 H900::8xD"),Te=!be.some(z=>z.actionPayload?.targetId==="6061 Aluminum::3xD");n.push({id:"CHK-23",category:"Shop Brain Agents",name:"Drift Analyst flags 17-4 H900 + 8xD (+28.4%) and ignores <=15% pairs",passed:we&&Te,detail:`${be.length} drift pair(s) >= 15% flagged; 6061 3xD (+1.8%) unflagged`});const ze=be.find(z=>z.actionPayload?.targetId==="17-4 H900::8xD"),tt=ze?oc(x.orders,J,ze,17664432e5+1e4):null,D=K?oc(E.orders,J,K,17664432e5+1e4):null,W=tt?.driftRows.find(z=>z.material==="17-4 H900"&&z.toolClass==="8xD");return n.push({id:"CHK-24",category:"Shop Brain Agents",name:"Approving plans recalibrates quote drift and recovers rework SLA hours",passed:W!==void 0&&Math.abs(W.driftPct)<5&&D!==null&&D.slaHoursRecovered>0&&D.orders[0].slaHoursRemaining>E.orders[0].slaHoursRemaining,detail:`17-4 8xD drift -> ${W?.driftPct??99}%; ORD-412 SLA ${E.orders[0].slaHoursRemaining}h -> ${D?.orders[0].slaHoursRemaining??0}h`}),n}var sy=Ne('<span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-red-100 text-red-800 border border-red-300">-$<!> FREIGHT LEAK'),ay=Ne('<div class="flex flex-col gap-3"><div class="bg-forge-navy text-white rounded-md p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3"><div><h2 class="text-sm font-bold flex items-center gap-2">Live forgejobshop.com Bug Reproducers &amp; In-Browser Verification Suite</h2><p class="text-xs text-slate-300 mt-0.5">Firsthand audit captured on <code class=font-mono>https://www.forgejobshop.com</code> (2026-12-21 &amp; 2026-12-22) with deterministic drop-in patches.</p></div><div class="flex items-center gap-2"><span class="px-2.5 py-1 rounded text-xs font-mono font-bold border">/<!> PASS</span><button type=button class="px-3 py-1.5 rounded text-xs font-semibold bg-white text-forge-navy hover:bg-slate-100 inline-flex items-center gap-1.5">Run Verification Suite</button></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-3"><section class="bg-white border border-forge-border rounded-md shadow-sm flex flex-col overflow-hidden"><header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex items-center justify-between gap-2"><div><h3 class="text-xs font-bold text-forge-navy">Reproducer 1: Draft RFQ Reload Drops Part-Marking Pricing</h3><p class="text-[11px] font-mono text-slate-500">Bundle: utils-CUdZtUuC.js · Base price $214.18 + $2.00/unit marking</p></div><span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-red-100 text-red-800 border border-red-200">CRITICAL</span></header><div class="p-3.5 space-y-3 flex-1 flex flex-col justify-between"><div class=space-y-3><div class="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded p-2.5"><label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer"><input type=checkbox class="rounded border-slate-300 text-forge-navy focus:ring-forge-navy">Part Marking (+$2.00/unit)</label><div class="flex items-center gap-1.5 text-xs font-mono"><span class=text-slate-500>Qty:</span><input type=number min=1 max=1000 class="w-16 px-1.5 py-0.5 border border-slate-300 rounded text-right bg-white"></div></div><div class="flex flex-wrap items-center gap-2"><button type=button class="px-3 py-1.5 rounded text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 inline-flex items-center gap-1.5">Simulate Page Reload </button><label class="inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer transition-colors"><input type=checkbox class="rounded border-slate-300 text-emerald-600 focus:ring-emerald-600">Apply 1-Line utils-CUdZtUuC.js Patch</label></div><div class="grid grid-cols-3 gap-2 font-mono"><div class="p-2.5 rounded border border-slate-200 bg-slate-50"><div class="text-[10px] text-slate-500 uppercase">Before Reload</div><div class="text-base font-bold text-slate-900">$</div></div><div class="p-2.5 rounded border"><div class="text-[10px] text-slate-500 uppercase"></div><div class="text-base font-bold">$</div></div><div class="p-2.5 rounded border border-slate-200 bg-slate-50"><div class="text-[10px] text-slate-500 uppercase">Pricing Drift</div><div class="text-base font-bold"></div></div></div></div><pre class="bg-slate-950 text-slate-200 rounded p-2.5 text-[11px] font-mono overflow-x-auto leading-relaxed"></pre></div></section><section class="bg-white border border-forge-border rounded-md shadow-sm flex flex-col overflow-hidden"><header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex items-center justify-between gap-2"><div><h3 class="text-xs font-bold text-forge-navy flex items-center gap-1.5">Reproducer 2: Acetal Density 41% Error &amp; $500 Heavy Freight Leak</h3><p class="text-[11px] font-mono text-slate-500">Bundle: finishes-HBOaNcBp.js · motor_mount_bracket (80,187.54 mm³)</p></div></header><div class="p-3.5 space-y-3 flex-1 flex flex-col justify-between"><div class=space-y-3><div class="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-2"><div class="flex items-center justify-between text-xs font-mono"><span class="font-semibold text-slate-700">Order Quantity: <!> pcs</span><div class="flex items-center gap-1"></div></div><input type=range min=100 max=1500 step=25 class="w-full accent-forge-navy"></div><div class="grid grid-cols-3 gap-2 font-mono"></div></div><pre class="bg-slate-950 text-slate-200 rounded p-2.5 text-[11px] font-mono overflow-x-auto leading-relaxed"></pre></div></section></div><section class="bg-white border border-forge-border rounded-md shadow-sm overflow-hidden"><header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex flex-wrap items-center justify-between gap-2"><div><h3 class="text-xs font-bold text-forge-navy">Reproducer 3: Signup Regex, Name Formatter &amp; Complete 7-Finding Audit Catalog</h3><p class="text-[11px] font-mono text-slate-500">Bundle: signup-C1_q8YP2.js + /about vs /submit + 3D Annotator &amp; Table View</p></div><span class="text-xs font-mono text-slate-600"> Verified Live Findings</span></header><div class="p-3.5 space-y-3.5"><div class="grid grid-cols-1 lg:grid-cols-12 gap-3"><div class="lg:col-span-6 space-y-2.5"><div class="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1.5"><label for=audit-email-input class="text-xs font-semibold text-slate-700 block">Test Signup Email Validator (+ Subaddressing)</label><input id=audit-email-input type=text class="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-forge-navy"><div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1"><div class="px-2 py-1 rounded border flex items-center justify-between"><span>Live Buggy:</span><strong></strong></div><div class="px-2 py-1 rounded border flex items-center justify-between"><span>Patched:</span><strong></strong></div></div></div><div class="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1.5"><label for=audit-name-input class="text-xs font-semibold text-slate-700 block">Test Signup Name Auto-Formatter (Mixed-Case Surnames)</label><input id=audit-name-input type=text class="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-forge-navy"><div class="grid grid-cols-2 gap-2 text-xs font-mono pt-1"><div class="px-2 py-1 rounded border bg-amber-50 border-amber-300 text-amber-900 flex items-center justify-between"><span>Live Buggy:</span><strong></strong></div><div class="px-2 py-1 rounded border bg-emerald-50 border-emerald-300 text-emerald-800 flex items-center justify-between"><span>Patched:</span><strong></strong></div></div></div></div><div class=lg:col-span-6><pre class="h-full bg-slate-950 text-slate-200 rounded p-2.5 text-[11px] font-mono overflow-x-auto leading-relaxed"></pre></div></div><div class="overflow-x-auto border border-slate-200 rounded"><table class="w-full text-xs"><thead class="bg-slate-100 text-slate-700 border-b border-slate-200"><tr><th class="text-left px-2.5 py-2 font-semibold">ID</th><th class="text-left px-2.5 py-2 font-semibold">Severity</th><th class="text-left px-2.5 py-2 font-semibold">Bundle / Route</th><th class="text-left px-2.5 py-2 font-semibold">Observed Behavior</th><th class="text-left px-2.5 py-2 font-semibold">Drop-In Fix</th></tr></thead><tbody class="divide-y divide-slate-200"></tbody></table></div></div></section><section class="bg-white border border-forge-border rounded-md shadow-sm overflow-hidden"><header class="px-3.5 py-2.5 bg-slate-50 border-b border-forge-border flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2"><h3 class="text-xs font-bold text-forge-navy">In-Browser Automated Verification Runner</h3></div><div class="flex flex-wrap items-center gap-1.5"></div></header><div class="divide-y divide-slate-100 max-h-[340px] overflow-y-auto">'),oy=Ne('<button type=button class="px-2 py-0.5 rounded border text-xs">'),ly=Ne('<span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">MATCHED AT QTY '),cy=Ne('<button type=button class="px-2 py-0.5 rounded border text-[11px]">Qty '),dy=Ne('<div class="p-2.5 rounded border space-y-1.5"><div><div class="text-[11px] font-bold text-slate-900"></div><div class="text-[10px] text-slate-500"></div></div><div class="text-base font-bold text-slate-900"> lb</div><div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden relative"><div class="h-full transition-all"></div><div class="absolute top-0 bottom-0 w-0.5 bg-slate-900"title="150 lb Heavy Freight Threshold"style=left:60%></div></div><div class="text-[11px] font-bold">'),uy=Ne('<tr class="hover:bg-slate-50/70 align-top"><td class="px-2.5 py-2 font-mono font-bold text-forge-navy whitespace-nowrap"></td><td class="px-2.5 py-2 whitespace-nowrap"><span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border"></span></td><td class="px-2.5 py-2 font-mono text-[11px] text-slate-700 whitespace-nowrap"></td><td class="px-2.5 py-2 text-slate-700"><div class="font-semibold text-slate-900"></div><div class="text-[11px] text-slate-600 mt-0.5"></div></td><td class="px-2.5 py-2 text-[11px] font-mono text-emerald-800">'),hy=Ne('<span class="text-[11px] font-mono text-slate-500">Last run '),fy=Ne('<button type=button class="px-2 py-0.5 rounded text-[11px] font-mono border transition-colors">'),py=Ne('<div class="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs hover:bg-slate-50"><div class="flex items-center gap-2 min-w-0"><span class="font-mono text-[11px] text-slate-400"></span><span class="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-600 border border-slate-200 shrink-0"></span><span class="font-semibold text-slate-900"></span></div><span class="font-mono text-[11px] text-slate-600 flex items-center gap-1">');const my=["ALL","Live Bug Reproducers","Signup & Validation","Live-Sync & Field Locks","Shop Brain Agents"];function gy(){const[n,e]=et(!0),[t,i]=et(1),[r,s]=et(!1),[a,o]=et(!1),[l,c]=et(0),d=Qe(()=>ro(dr,t(),n(),!1)),u=Qe(()=>a()?lc(dr,t(),n(),r()):ro(dr,t(),n(),r())),h=Qe(()=>Math.round((u()-d())*100)/100),p=()=>{s(!0),c(Te=>Te+1)},[g,x]=et(800),m=Qe(()=>Kr(Zr,g(),"abs",!1)),f=Qe(()=>Kr(Zr,g(),"acetal",!1)),w=Qe(()=>Kr(Zr,g(),"acetal",!0)),M=Qe(()=>w().heavyFreightFeeUsd-f().heavyFreightFeeUsd),[_,C]=et("robin+forge@uwaterloo.ca"),[R,I]=et("McDonald"),L=Qe(()=>cc(_())),E=Qe(()=>Ha(_())),v=Qe(()=>Sh(R())),P=Qe(()=>dc(R())),[k,G]=et([]),[K,se]=et(null),[X,ue]=et("ALL"),J=()=>{G(ry()),se(Date.now())};hu(()=>{J()});const be=Qe(()=>k().filter(Te=>Te.passed).length),we=Qe(()=>{const Te=X();return Te==="ALL"?k():k().filter(ze=>ze.category===Te)});return(()=>{var Te=ay(),ze=Te.firstChild,tt=ze.firstChild,D=tt.firstChild,W=D.firstChild,z=tt.nextSibling,ne=z.firstChild,xe=ne.firstChild,Y=xe.nextSibling;Y.nextSibling;var me=ne.nextSibling,te=me.firstChild,O=ze.nextSibling,q=O.firstChild,T=q.firstChild,ge=T.nextSibling,oe=ge.firstChild,ve=oe.firstChild,re=ve.firstChild,Ae=re.firstChild,pe=re.nextSibling,A=pe.firstChild,b=A.nextSibling,H=ve.nextSibling,le=H.firstChild,ie=le.firstChild,ae=le.nextSibling,Ie=ae.firstChild,V=H.nextSibling,Q=V.firstChild,Ee=Q.firstChild,fe=Ee.nextSibling;fe.firstChild;var ye=Q.nextSibling,$e=ye.firstChild,je=$e.nextSibling;je.firstChild;var Be=ye.nextSibling,ht=Be.firstChild,nt=ht.nextSibling,Rt=oe.nextSibling,F=q.nextSibling,De=F.firstChild,ce=De.firstChild,he=ce.firstChild,Fe=he.firstChild,Ue=De.nextSibling,it=Ue.firstChild,Dt=it.firstChild,Kt=Dt.firstChild,bt=Kt.firstChild,Ce=bt.firstChild,xt=Ce.nextSibling;xt.nextSibling;var Jt=bt.nextSibling,yn=Kt.nextSibling,Vt=Dt.nextSibling,mn=it.nextSibling,on=O.nextSibling,Sn=on.firstChild,ee=Sn.firstChild,rt=ee.nextSibling,Ct=rt.firstChild,Tt=Sn.nextSibling,at=Tt.firstChild,It=at.firstChild,qt=It.firstChild,Tn=qt.firstChild,Mt=Tn.nextSibling,Gt=Mt.nextSibling,S=Gt.firstChild,U=S.firstChild,Z=U.nextSibling,j=S.nextSibling,B=j.firstChild,_e=B.nextSibling,Re=qt.nextSibling,Oe=Re.firstChild,Pe=Oe.nextSibling,He=Pe.nextSibling,Ze=He.firstChild,Ge=Ze.firstChild,pt=Ge.nextSibling,ft=Ze.nextSibling,$t=ft.firstChild,Bt=$t.nextSibling,Me=It.nextSibling,Se=Me.firstChild,lt=at.nextSibling,Ke=lt.firstChild,ct=Ke.firstChild,wt=ct.nextSibling,ot=on.nextSibling,zt=ot.firstChild,dt=zt.firstChild,Pt=dt.firstChild,Ut=dt.nextSibling,Ft=zt.nextSibling;return y(D,N(rp,{class:"w-4 h-4 text-amber-300"}),W),y(ne,be,xe),y(ne,()=>k().length,Y),me.$$click=J,y(me,N(Su,{class:"w-3.5 h-3.5"}),te),Ae.addEventListener("change",de=>{e(de.currentTarget.checked),s(!1)}),y(pe,N(an,{each:[1,5,10,25],children:de=>(()=>{var Ve=oy();return Ve.$$click=()=>i(de),y(Ve,de),qe(st=>fn(Ve,{"bg-forge-navy text-white border-forge-navy":t()===de,"bg-white text-slate-700 border-slate-300 hover:bg-slate-100":t()!==de},st)),Ve})()}),b),b.$$input=de=>i(Math.max(1,Number(de.currentTarget.value)||1)),le.$$click=p,y(le,N(mc,{class:"w-3.5 h-3.5"}),ie),y(le,(()=>{var de=Vn(()=>l()>0);return()=>de()?`(#${l()})`:""})(),null),Ie.addEventListener("change",de=>o(de.currentTarget.checked)),y(fe,()=>d().toFixed(2),null),y($e,()=>r()?"After Reload":"Current Live"),y(je,()=>u().toFixed(2),null),y(nt,(()=>{var de=Vn(()=>h()<0);return()=>de()?`-$${Math.abs(h()).toFixed(2)}`:"$0.00 OK"})()),y(Rt,ty),y(he,N(Tp,{class:"w-3.5 h-3.5"}),Fe),y(De,N(Xe,{get when(){return M()>0},get fallback(){return(()=>{var de=ly();return de.firstChild,y(de,g,null),de})()},get children(){var de=sy(),Ve=de.firstChild,st=Ve.nextSibling;return st.nextSibling,y(de,M,st),de}}),null),y(bt,g,xt),y(Jt,N(an,{each:[600,800,1e3],children:de=>(()=>{var Ve=cy();return Ve.firstChild,Ve.$$click=()=>x(de),y(Ve,de,null),qe(st=>fn(Ve,{"bg-forge-navy text-white border-forge-navy":g()===de,"bg-white text-slate-700 border-slate-300 hover:bg-slate-100":g()!==de},st)),Ve})()})),yn.$$input=de=>x(Number(de.currentTarget.value)),y(Vt,N(an,{each:[{title:"ABS (Control)",sub:"11e-4 g/mm³",est:m,tone:()=>"neutral"},{title:"Acetal Live",sub:"83e-5 (BUGGY)",est:f,tone:()=>M()>0?"bug":"neutral"},{title:"Acetal Fixed",sub:"141e-5 (POM)",est:w,tone:()=>"fixed"}],children:de=>(()=>{var Ve=dy(),st=Ve.firstChild,Yt=st.firstChild,ln=Yt.nextSibling,en=st.nextSibling,Wt=en.firstChild,ut=en.nextSibling,Xt=ut.firstChild;Xt.nextSibling;var tn=ut.nextSibling;return y(Yt,()=>de.title),y(ln,()=>de.sub),y(en,()=>de.est().totalWeightLb.toFixed(1),Wt),y(tn,()=>de.est().exceeds150Lb?"$500 Freight":"$0 FREE"),qe(mt=>{var Ye={"bg-red-50 border-red-300":de.tone()==="bug","bg-emerald-50 border-emerald-300":de.tone()==="fixed","bg-slate-50 border-slate-200":de.tone()==="neutral"},cn=`${Math.min(100,de.est().totalWeightLb/250*100)}%`,dn=de.tone()==="bug",kt=de.tone()==="fixed",wn=de.tone()==="neutral",hn=de.tone()==="bug",vn=!!(de.est().exceeds150Lb&&de.tone()!=="bug"),Un=!de.est().exceeds150Lb&&de.tone()!=="bug";return mt.e=fn(Ve,Ye,mt.e),cn!==mt.t&&Ya(Xt,"width",mt.t=cn),dn!==mt.a&&Xt.classList.toggle("bg-red-600",mt.a=dn),kt!==mt.o&&Xt.classList.toggle("bg-emerald-600",mt.o=kt),wn!==mt.i&&Xt.classList.toggle("bg-forge-navy",mt.i=wn),hn!==mt.n&&tn.classList.toggle("text-red-700",mt.n=hn),vn!==mt.s&&tn.classList.toggle("text-emerald-800",mt.s=vn),Un!==mt.h&&tn.classList.toggle("text-slate-600",mt.h=Un),mt},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),Ve})()})),y(mn,ny),y(rt,()=>so.length,Ct),Mt.$$input=de=>C(de.currentTarget.value),y(Z,()=>L()?"VALID":"REJECTED"),y(_e,()=>E()?"VALID":"REJECTED"),Pe.$$input=de=>I(de.currentTarget.value),y(pt,()=>v()||'""'),y(Bt,()=>P()||'""'),y(Se,iy),y(wt,N(an,{each:so,children:de=>(()=>{var Ve=uy(),st=Ve.firstChild,Yt=st.nextSibling,ln=Yt.firstChild,en=Yt.nextSibling,Wt=en.nextSibling,ut=Wt.firstChild,Xt=ut.nextSibling,tn=Wt.nextSibling;return y(st,()=>de.id),y(ln,()=>de.severity),y(en,()=>de.bundleOrRoute),y(ut,()=>de.title),y(Xt,()=>de.observedBehavior),y(tn,()=>de.dropInFix),qe(mt=>fn(ln,{"bg-red-100 text-red-800 border-red-200":de.severity==="critical","bg-amber-100 text-amber-900 border-amber-200":de.severity==="high","bg-blue-50 text-blue-800 border-blue-200":de.severity==="medium"},mt)),Ve})()})),y(dt,N(ws,{class:"w-4 h-4 text-emerald-700"}),Pt),y(dt,N(Xe,{get when(){return K()},children:de=>(()=>{var Ve=hy();return Ve.firstChild,y(Ve,()=>new Date(de()).toLocaleTimeString("en-US",{hour12:!1}),null),Ve})()}),null),y(Ut,N(an,{each:my,children:de=>(()=>{var Ve=fy();return Ve.$$click=()=>ue(de),y(Ve,de),qe(st=>fn(Ve,{"bg-forge-navy text-white border-forge-navy":X()===de,"bg-white text-slate-600 border-slate-300 hover:bg-slate-100":X()!==de},st)),Ve})()})),y(Ft,N(an,{get each(){return we()},children:de=>(()=>{var Ve=py(),st=Ve.firstChild,Yt=st.firstChild,ln=Yt.nextSibling,en=ln.nextSibling,Wt=st.nextSibling;return y(st,N(Xe,{get when(){return de.passed},get fallback(){return N(Ts,{class:"w-4 h-4 text-red-600 shrink-0"})},get children(){return N($s,{class:"w-4 h-4 text-emerald-600 shrink-0"})}}),Yt),y(Yt,()=>de.id),y(ln,()=>de.category),y(en,()=>de.name),y(Wt,N(Xe,{get when(){return!de.passed},get children(){return N(sr,{class:"w-3.5 h-3.5 text-red-600"})}}),null),y(Wt,()=>de.detail,null),Ve})()})),qe(de=>{var Ve={"bg-emerald-500/20 text-emerald-200 border-emerald-400/50":k().length>0&&be()===k().length,"bg-red-500/20 text-red-200 border-red-400/50":k().length>0&&be()!==k().length},st={"bg-emerald-50 border-emerald-400 text-emerald-900":a(),"bg-white border-slate-300 text-slate-700 hover:bg-slate-50":!a()},Yt={"bg-red-50 border-red-300":h()<0,"bg-emerald-50 border-emerald-300":r()&&h()===0,"bg-slate-50 border-slate-200":!r()},ln=h()<0,en=!!(r()&&h()===0),Wt=!r(),ut=h()<0,Xt=h()===0,tn={"bg-red-50 border-red-300 text-red-800":!L(),"bg-emerald-50 border-emerald-300 text-emerald-800":L()},mt={"bg-emerald-50 border-emerald-300 text-emerald-800":E(),"bg-red-50 border-red-300 text-red-800":!E()};return de.e=fn(ne,Ve,de.e),de.t=fn(ae,st,de.t),de.a=fn(ye,Yt,de.a),ln!==de.o&&je.classList.toggle("text-red-700",de.o=ln),en!==de.i&&je.classList.toggle("text-emerald-800",de.i=en),Wt!==de.n&&je.classList.toggle("text-slate-900",de.n=Wt),ut!==de.s&&nt.classList.toggle("text-red-700",de.s=ut),Xt!==de.h&&nt.classList.toggle("text-emerald-700",de.h=Xt),de.r=fn(S,tn,de.r),de.d=fn(j,mt,de.d),de},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0}),qe(()=>Ae.checked=n()),qe(()=>b.value=t()),qe(()=>Ie.checked=a()),qe(()=>yn.value=g()),qe(()=>Mt.value=_()),qe(()=>Pe.value=R()),Te})()}_r(["click","input"]);var xy=Ne('<div class="flex min-h-screen w-full bg-forge-bg text-slate-900"><aside class="flex w-64 shrink-0 flex-col bg-forge-navy text-white shadow-lg"><div class="border-b border-white/10 px-5 py-5"><div class="flex items-center gap-3"><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 font-mono text-lg font-bold tracking-tight text-white ring-1 ring-white/20">FW</div><div><h1 class="text-base font-bold leading-tight tracking-tight">Forge Workbench</h1><p class="text-[11px] text-slate-300">CAM, Live-Sync &amp; Shop Brain</p></div></div><div class="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]"><span class="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">SolidJS</span><span class="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">Three.js</span><span class="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">TypeScript</span></div></div><nav class="flex-1 space-y-1 px-3 py-4"aria-label="Workbench Modules"></nav><div class="border-t border-white/10 px-4 py-4 text-[11px] text-slate-300"><div class="mb-2 flex items-center gap-1.5 font-mono text-[10px] text-emerald-300"><span>Built from live forgejobshop.com test</span></div><p class="leading-relaxed text-slate-400">Independent engineering prototype by Robin Zhong using Forge&apos;s published tool library &amp; live STEP quoting findings.</p><div class="mt-3 flex flex-col gap-1.5"><a href=https://github.com/RobOHt/forge-shop-workbench target=_blank rel=noreferrer class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white"><span>RobOHt/forge-shop-workbench</span></a><div class="flex items-center gap-2 pt-1 font-mono text-[10px] text-slate-400"><a href=./samples/motor_mount_bracket.step download class="underline decoration-slate-500 hover:text-white">motor_mount.step</a><span>·</span><a href=./samples/deep_pocket_dfm_test.step download class="underline decoration-slate-500 hover:text-white">deep_pocket.step</a></div></div></div></aside><main class="flex min-w-0 flex-1 flex-col overflow-x-hidden"><header class="flex flex-wrap items-center justify-between gap-2 border-b border-forge-border bg-white px-6 py-3"><div><h2 class="text-sm font-bold text-forge-navy"></h2><p class="text-xs text-slate-500"></p></div><div class="flex items-center gap-2 font-mono text-[11px]"><span class="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">Tool Library: 3xD / 5xD / 8xD · M1.6–M12</span><span class="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 ring-1 ring-emerald-200">42 Vitest · 24 Live Checks</span></div></header><div class="flex-1 p-5">'),_y=Ne('<button type=button><div class="min-w-0 flex-1"><div class="flex items-center justify-between gap-1"><span class="truncate text-xs font-semibold"></span><span></span></div><p>');const lu=[{id:"cam-dfm",label:"3D Tool-Library DFM & CAM",subtitle:"B-Rep DFM, Threads, G-Code",badge:"3D + CAM",icon:vf},{id:"live-sync",label:"Order → Part → Unit Sync",subtitle:"Scheduler + Kiosk /locks",badge:"LIVE",icon:yu},{id:"shop-brain",label:"Shop Brain Agents",subtitle:"3-Timescale Monitors",badge:"AGENTS",icon:pc},{id:"audit",label:"Live Product Audit & Fixes",subtitle:"Reproducers + 24 Checks",badge:"AUDIT",icon:ws}];function vy(){const[n,e]=et("cam-dfm");return(()=>{var t=xy(),i=t.firstChild,r=i.firstChild,s=r.nextSibling,a=s.nextSibling,o=a.firstChild,l=o.firstChild,c=o.nextSibling,d=c.nextSibling,u=d.firstChild,h=u.firstChild,p=i.nextSibling,g=p.firstChild,x=g.firstChild,m=x.firstChild,f=m.nextSibling,w=g.nextSibling;return y(s,N(an,{each:lu,children:M=>{const _=M.icon,C=()=>n()===M.id;return(()=>{var R=_y(),I=R.firstChild,L=I.firstChild,E=L.firstChild,v=E.nextSibling,P=L.nextSibling;return R.$$click=()=>e(M.id),y(R,N(_,{get class(){return`mt-0.5 h-4 w-4 shrink-0 ${C()?"text-forge-navy":"text-slate-300"}`}}),I),y(E,()=>M.label),y(v,()=>M.badge),y(P,()=>M.subtitle),qe(k=>{var G=`nav-${M.id}`,K=`group flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition ${C()?"bg-white text-forge-navy shadow-sm":"text-slate-200 hover:bg-white/10 hover:text-white"}`,se=`rounded px-1 py-0.5 font-mono text-[9px] font-bold ${C()?"bg-forge-navy/10 text-forge-navy":"bg-white/10 text-slate-300"}`,X=`mt-0.5 truncate text-[11px] ${C()?"text-slate-600":"text-slate-400"}`;return G!==k.e&&Jr(R,"data-testid",k.e=G),K!==k.t&&sn(R,k.t=K),se!==k.a&&sn(v,k.a=se),X!==k.o&&sn(P,k.o=X),k},{e:void 0,t:void 0,a:void 0,o:void 0}),R})()}})),y(o,N(fc,{class:"h-3.5 w-3.5"}),l),y(u,N(dp,{class:"h-3.5 w-3.5"}),h),y(u,N(Jf,{class:"h-3 w-3 opacity-70"}),null),y(m,()=>lu.find(M=>M.id===n())?.label),y(f,()=>n()==="cam-dfm"&&"Tool-library DFM preflight, tap-drill 3D thread annotations, and manual CAM operation overrides with live G-code",null),y(f,()=>n()==="live-sync"&&"Order → Part → Serialized Unit state synchronization with pessimistic /locks and scrap/rework auto-splitting",null),y(f,()=>n()==="shop-brain"&&"Inspectable agents at seconds-minutes, hours, and days-weeks timescales with human-in-the-loop plan approvals",null),y(f,()=>n()==="audit"&&"Reproducible live forgejobshop.com bugs (Draft Marking reload drop, Acetal 83e-5 freight leak, signup validation) and verified checks",null),y(w,N($h,{get children(){return[N(ta,{get when(){return n()==="cam-dfm"},get children(){return N(dM,{initialPresetId:"deep_pocket_dfm_test"})}}),N(ta,{get when(){return n()==="live-sync"},get children(){return N(NM,{})}}),N(ta,{get when(){return n()==="shop-brain"},get children(){return N(KM,{})}}),N(ta,{get when(){return n()==="audit"},get children(){return N(gy,{})}})]}})),t})()}_r(["click"]);const Eh=document.getElementById("root");if(!Eh)throw new Error("Root element #root not found");jh(()=>N(vy,{}),Eh);
