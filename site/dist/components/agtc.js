(()=>{var UC=Object.defineProperty;var OC=(o,a)=>{for(var t in a)UC(o,t,{get:a[t],enumerable:!0})};var q=globalThis,$=q.ShadowRoot&&(q.ShadyCSS===void 0||q.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,sa=Symbol(),G2=new WeakMap,P=class{constructor(a,t,e){if(this._$cssResult$=!0,e!==sa)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=a,this.t=t}get styleSheet(){let a=this.o,t=this.t;if($&&a===void 0){let e=t!==void 0&&t.length===1;e&&(a=G2.get(t)),a===void 0&&((this.o=a=new CSSStyleSheet).replaceSync(this.cssText),e&&G2.set(t,a))}return a}toString(){return this.cssText}},W2=o=>new P(typeof o=="string"?o:o+"",void 0,sa),f=(o,...a)=>{let t=o.length===1?o[0]:a.reduce((e,r,d)=>e+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+o[d+1],o[0]);return new P(t,o,sa)},Z2=(o,a)=>{if($)o.adoptedStyleSheets=a.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of a){let e=document.createElement("style"),r=q.litNonce;r!==void 0&&e.setAttribute("nonce",r),e.textContent=t.cssText,o.appendChild(e)}},la=$?o=>o:o=>o instanceof CSSStyleSheet?(a=>{let t="";for(let e of a.cssRules)t+=e.cssText;return W2(t)})(o):o;var{is:EC,defineProperty:IC,getOwnPropertyDescriptor:GC,getOwnPropertyNames:WC,getOwnPropertySymbols:ZC,getPrototypeOf:NC}=Object,U=globalThis,N2=U.trustedTypes,XC=N2?N2.emptyScript:"",KC=U.reactiveElementPolyfillSupport,B=(o,a)=>o,pa={toAttribute(o,a){switch(a){case Boolean:o=o?XC:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,a){let t=o;switch(a){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},K2=(o,a)=>!EC(o,a),X2={attribute:!0,type:String,converter:pa,reflect:!1,useDefault:!1,hasChanged:K2};Symbol.metadata??=Symbol("metadata"),U.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(a){this._$Ei(),(this.l??=[]).push(a)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(a,t=X2){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(a)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(a,t),!t.noAccessor){let e=Symbol(),r=this.getPropertyDescriptor(a,e,t);r!==void 0&&IC(this.prototype,a,r)}}static getPropertyDescriptor(a,t,e){let{get:r,set:d}=GC(this.prototype,a)??{get(){return this[t]},set(s){this[t]=s}};return{get:r,set(s){let n=r?.call(this);d?.call(this,s),this.requestUpdate(a,n,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(a){return this.elementProperties.get(a)??X2}static _$Ei(){if(this.hasOwnProperty(B("elementProperties")))return;let a=NC(this);a.finalize(),a.l!==void 0&&(this.l=[...a.l]),this.elementProperties=new Map(a.elementProperties)}static finalize(){if(this.hasOwnProperty(B("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(B("properties"))){let t=this.properties,e=[...WC(t),...ZC(t)];for(let r of e)this.createProperty(r,t[r])}let a=this[Symbol.metadata];if(a!==null){let t=litPropertyMetadata.get(a);if(t!==void 0)for(let[e,r]of t)this.elementProperties.set(e,r)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let r=this._$Eu(t,e);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(a){let t=[];if(Array.isArray(a)){let e=new Set(a.flat(1/0).reverse());for(let r of e)t.unshift(la(r))}else a!==void 0&&t.push(la(a));return t}static _$Eu(a,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof a=="string"?a.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(a=>this.enableUpdating=a),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(a=>a(this))}addController(a){(this._$EO??=new Set).add(a),this.renderRoot!==void 0&&this.isConnected&&a.hostConnected?.()}removeController(a){this._$EO?.delete(a)}_$E_(){let a=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(a.set(e,this[e]),delete this[e]);a.size>0&&(this._$Ep=a)}createRenderRoot(){let a=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Z2(a,this.constructor.elementStyles),a}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(a=>a.hostConnected?.())}enableUpdating(a){}disconnectedCallback(){this._$EO?.forEach(a=>a.hostDisconnected?.())}attributeChangedCallback(a,t,e){this._$AK(a,e)}_$ET(a,t){let e=this.constructor.elementProperties.get(a),r=this.constructor._$Eu(a,e);if(r!==void 0&&e.reflect===!0){let d=(e.converter?.toAttribute!==void 0?e.converter:pa).toAttribute(t,e.type);this._$Em=a,d==null?this.removeAttribute(r):this.setAttribute(r,d),this._$Em=null}}_$AK(a,t){let e=this.constructor,r=e._$Eh.get(a);if(r!==void 0&&this._$Em!==r){let d=e.getPropertyOptions(r),s=typeof d.converter=="function"?{fromAttribute:d.converter}:d.converter?.fromAttribute!==void 0?d.converter:pa;this._$Em=r;let n=s.fromAttribute(t,d.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(a,t,e,r=!1,d){if(a!==void 0){let s=this.constructor;if(r===!1&&(d=this[a]),e??=s.getPropertyOptions(a),!((e.hasChanged??K2)(d,t)||e.useDefault&&e.reflect&&d===this._$Ej?.get(a)&&!this.hasAttribute(s._$Eu(a,e))))return;this.C(a,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(a,t,{useDefault:e,reflect:r,wrapped:d},s){e&&!(this._$Ej??=new Map).has(a)&&(this._$Ej.set(a,s??t??this[a]),d!==!0||s!==void 0)||(this._$AL.has(a)||(this.hasUpdated||e||(t=void 0),this._$AL.set(a,t)),r===!0&&this._$Em!==a&&(this._$Eq??=new Set).add(a))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let a=this.scheduleUpdate();return a!=null&&await a,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,d]of this._$Ep)this[r]=d;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[r,d]of e){let{wrapped:s}=d,n=this[r];s!==!0||this._$AL.has(r)||n===void 0||this.C(r,void 0,d,n)}}let a=!1,t=this._$AL;try{a=this.shouldUpdate(t),a?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw a=!1,this._$EM(),e}a&&this._$AE(t)}willUpdate(a){}_$AE(a){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(a)),this.updated(a)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(a){return!0}update(a){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(a){}firstUpdated(a){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[B("elementProperties")]=new Map,y[B("finalized")]=new Map,KC?.({ReactiveElement:y}),(U.reactiveElementVersions??=[]).push("2.1.2");var fa=globalThis,j2=o=>o,O=fa.trustedTypes,Q2=O?O.createPolicy("lit-html",{createHTML:o=>o}):void 0,ia="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,na="?"+b,jC=`<${na}>`,S=document,_=()=>S.createComment(""),T=o=>o===null||typeof o!="object"&&typeof o!="function",ca=Array.isArray,rr=o=>ca(o)||typeof o?.[Symbol.iterator]=="function",ha=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,J2=/-->/g,Y2=/>/g,C=RegExp(`>|${ha}(?:([^\\s"'>=/]+)(${ha}*=${ha}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ar=/'/g,tr=/"/g,or=/^(?:script|style|textarea|title)$/i,ua=o=>(a,...t)=>({_$litType$:o,strings:a,values:t}),l=ua(1),Mw=ua(2),vw=ua(3),v=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),er=new WeakMap,w=S.createTreeWalker(S,129);function dr(o,a){if(!ca(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Q2!==void 0?Q2.createHTML(a):a}var sr=(o,a)=>{let t=o.length-1,e=[],r,d=a===2?"<svg>":a===3?"<math>":"",s=D;for(let n=0;n<t;n++){let h=o[n],x,m,c=-1,M=0;for(;M<h.length&&(s.lastIndex=M,m=s.exec(h),m!==null);)M=s.lastIndex,s===D?m[1]==="!--"?s=J2:m[1]!==void 0?s=Y2:m[2]!==void 0?(or.test(m[2])&&(r=RegExp("</"+m[2],"g")),s=C):m[3]!==void 0&&(s=C):s===C?m[0]===">"?(s=r??D,c=-1):m[1]===void 0?c=-2:(c=s.lastIndex-m[2].length,x=m[1],s=m[3]===void 0?C:m[3]==='"'?tr:ar):s===tr||s===ar?s=C:s===J2||s===Y2?s=D:(s=C,r=void 0);let g=s===C&&o[n+1].startsWith("/>")?" ":"";d+=s===D?h+jC:c>=0?(e.push(x),h.slice(0,c)+ia+h.slice(c)+b+g):h+b+(c===-2?n:g)}return[dr(o,d+(o[t]||"<?>")+(a===2?"</svg>":a===3?"</math>":"")),e]},z=class o{constructor({strings:a,_$litType$:t},e){let r;this.parts=[];let d=0,s=0,n=a.length-1,h=this.parts,[x,m]=sr(a,t);if(this.el=o.createElement(x,e),w.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(r=w.nextNode())!==null&&h.length<n;){if(r.nodeType===1){if(r.hasAttributes())for(let c of r.getAttributeNames())if(c.endsWith(ia)){let M=m[s++],g=r.getAttribute(c).split(b),V=/([.?@])?(.*)/.exec(M);h.push({type:1,index:d,name:V[2],strings:g,ctor:V[1]==="."?I:V[1]==="?"?G:V[1]==="@"?W:k}),r.removeAttribute(c)}else c.startsWith(b)&&(h.push({type:6,index:d}),r.removeAttribute(c));if(or.test(r.tagName)){let c=r.textContent.split(b),M=c.length-1;if(M>0){r.textContent=O?O.emptyScript:"";for(let g=0;g<M;g++)r.append(c[g],_()),w.nextNode(),h.push({type:2,index:++d});r.append(c[M],_())}}}else if(r.nodeType===8)if(r.data===na)h.push({type:2,index:d});else{let c=-1;for(;(c=r.data.indexOf(b,c+1))!==-1;)h.push({type:7,index:d}),c+=b.length-1}d++}}static createElement(a,t){let e=S.createElement("template");return e.innerHTML=a,e}};function A(o,a,t=o,e){if(a===v)return a;let r=e!==void 0?t._$Co?.[e]:t._$Cl,d=T(a)?void 0:a._$litDirective$;return r?.constructor!==d&&(r?._$AO?.(!1),d===void 0?r=void 0:(r=new d(o),r._$AT(o,t,e)),e!==void 0?(t._$Co??=[])[e]=r:t._$Cl=r),r!==void 0&&(a=A(o,r._$AS(o,a.values),r,e)),a}var E=class{constructor(a,t){this._$AV=[],this._$AN=void 0,this._$AD=a,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(a){let{el:{content:t},parts:e}=this._$AD,r=(a?.creationScope??S).importNode(t,!0);w.currentNode=r;let d=w.nextNode(),s=0,n=0,h=e[0];for(;h!==void 0;){if(s===h.index){let x;h.type===2?x=new L(d,d.nextSibling,this,a):h.type===1?x=new h.ctor(d,h.name,h.strings,this,a):h.type===6&&(x=new Z(d,this,a)),this._$AV.push(x),h=e[++n]}s!==h?.index&&(d=w.nextNode(),s++)}return w.currentNode=S,r}p(a){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(a,e,t),t+=e.strings.length-2):e._$AI(a[t])),t++}},L=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(a,t,e,r){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=a,this._$AB=t,this._$AM=e,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let a=this._$AA.parentNode,t=this._$AM;return t!==void 0&&a?.nodeType===11&&(a=t.parentNode),a}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(a,t=this){a=A(this,a,t),T(a)?a===u||a==null||a===""?(this._$AH!==u&&this._$AR(),this._$AH=u):a!==this._$AH&&a!==v&&this._(a):a._$litType$!==void 0?this.$(a):a.nodeType!==void 0?this.T(a):rr(a)?this.k(a):this._(a)}O(a){return this._$AA.parentNode.insertBefore(a,this._$AB)}T(a){this._$AH!==a&&(this._$AR(),this._$AH=this.O(a))}_(a){this._$AH!==u&&T(this._$AH)?this._$AA.nextSibling.data=a:this.T(S.createTextNode(a)),this._$AH=a}$(a){let{values:t,_$litType$:e}=a,r=typeof e=="number"?this._$AC(a):(e.el===void 0&&(e.el=z.createElement(dr(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===r)this._$AH.p(t);else{let d=new E(r,this),s=d.u(this.options);d.p(t),this.T(s),this._$AH=d}}_$AC(a){let t=er.get(a.strings);return t===void 0&&er.set(a.strings,t=new z(a)),t}k(a){ca(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,r=0;for(let d of a)r===t.length?t.push(e=new o(this.O(_()),this.O(_()),this,this.options)):e=t[r],e._$AI(d),r++;r<t.length&&(this._$AR(e&&e._$AB.nextSibling,r),t.length=r)}_$AR(a=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);a!==this._$AB;){let e=j2(a).nextSibling;j2(a).remove(),a=e}}setConnected(a){this._$AM===void 0&&(this._$Cv=a,this._$AP?.(a))}},k=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(a,t,e,r,d){this.type=1,this._$AH=u,this._$AN=void 0,this.element=a,this.name=t,this._$AM=r,this.options=d,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=u}_$AI(a,t=this,e,r){let d=this.strings,s=!1;if(d===void 0)a=A(this,a,t,0),s=!T(a)||a!==this._$AH&&a!==v,s&&(this._$AH=a);else{let n=a,h,x;for(a=d[0],h=0;h<d.length-1;h++)x=A(this,n[e+h],t,h),x===v&&(x=this._$AH[h]),s||=!T(x)||x!==this._$AH[h],x===u?a=u:a!==u&&(a+=(x??"")+d[h+1]),this._$AH[h]=x}s&&!r&&this.j(a)}j(a){a===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,a??"")}},I=class extends k{constructor(){super(...arguments),this.type=3}j(a){this.element[this.name]=a===u?void 0:a}},G=class extends k{constructor(){super(...arguments),this.type=4}j(a){this.element.toggleAttribute(this.name,!!a&&a!==u)}},W=class extends k{constructor(a,t,e,r,d){super(a,t,e,r,d),this.type=5}_$AI(a,t=this){if((a=A(this,a,t,0)??u)===v)return;let e=this._$AH,r=a===u&&e!==u||a.capture!==e.capture||a.once!==e.once||a.passive!==e.passive,d=a!==u&&(e===u||r);r&&this.element.removeEventListener(this.name,this,e),d&&this.element.addEventListener(this.name,this,a),this._$AH=a}handleEvent(a){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,a):this._$AH.handleEvent(a)}},Z=class{constructor(a,t,e){this.element=a,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(a){A(this,a)}},lr={M:ia,P:b,A:na,C:1,L:sr,R:E,D:rr,V:A,I:L,H:k,N:G,U:W,B:I,F:Z},QC=fa.litHtmlPolyfillSupport;QC?.(z,L),(fa.litHtmlVersions??=[]).push("3.3.3");var pr=(o,a,t)=>{let e=t?.renderBefore??a,r=e._$litPart$;if(r===void 0){let d=t?.renderBefore??null;e._$litPart$=r=new L(a.insertBefore(_(),d),d,void 0,t??{})}return r._$AI(o),r};var xa=globalThis,p=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let a=super.createRenderRoot();return this.renderOptions.renderBefore??=a.firstChild,a}update(a){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(a),this._$Do=pr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return v}};p._$litElement$=!0,p.finalized=!0,xa.litElementHydrateSupport?.({LitElement:p});var JC=xa.litElementPolyfillSupport;JC?.({LitElement:p});(xa.litElementVersions??=[]).push("4.2.2");var ea={};OC(ea,{AArrowDown:()=>hr,AArrowUp:()=>fr,ALargeSmall:()=>ir,Accessibility:()=>nr,Activity:()=>cr,ActivitySquare:()=>t1,AirVent:()=>ur,Airplay:()=>xr,AlarmCheck:()=>ma,AlarmClock:()=>Mr,AlarmClockCheck:()=>ma,AlarmClockMinus:()=>Ma,AlarmClockOff:()=>mr,AlarmClockPlus:()=>va,AlarmMinus:()=>Ma,AlarmPlus:()=>va,AlarmSmoke:()=>vr,Album:()=>gr,AlertCircle:()=>Za,AlertOctagon:()=>Pe,AlertTriangle:()=>h2,AlignCenter:()=>r2,AlignCenterHorizontal:()=>yr,AlignCenterVertical:()=>br,AlignEndHorizontal:()=>Cr,AlignEndVertical:()=>wr,AlignHorizontalDistributeCenter:()=>Sr,AlignHorizontalDistributeEnd:()=>Ar,AlignHorizontalDistributeStart:()=>kr,AlignHorizontalJustifyCenter:()=>Hr,AlignHorizontalJustifyEnd:()=>Vr,AlignHorizontalJustifyStart:()=>Lr,AlignHorizontalSpaceAround:()=>Br,AlignHorizontalSpaceBetween:()=>Pr,AlignJustify:()=>o2,AlignLeft:()=>ta,AlignRight:()=>e2,AlignStartHorizontal:()=>_r,AlignStartVertical:()=>Dr,AlignVerticalDistributeCenter:()=>Tr,AlignVerticalDistributeEnd:()=>zr,AlignVerticalDistributeStart:()=>Fr,AlignVerticalJustifyCenter:()=>Rr,AlignVerticalJustifyEnd:()=>qr,AlignVerticalJustifyStart:()=>$r,AlignVerticalSpaceAround:()=>Ur,AlignVerticalSpaceBetween:()=>Or,Ambulance:()=>Ir,Ampersand:()=>Er,Ampersands:()=>Gr,Amphora:()=>Wr,Anchor:()=>Zr,Angry:()=>Nr,Annoyed:()=>Xr,Antenna:()=>Kr,Anvil:()=>jr,Aperture:()=>Qr,AppWindow:()=>Yr,AppWindowMac:()=>Jr,Apple:()=>ao,Archive:()=>ro,ArchiveRestore:()=>to,ArchiveX:()=>eo,AreaChart:()=>_a,Armchair:()=>oo,ArrowBigDown:()=>lo,ArrowBigDownDash:()=>so,ArrowBigLeft:()=>ho,ArrowBigLeftDash:()=>po,ArrowBigRight:()=>io,ArrowBigRightDash:()=>fo,ArrowBigUp:()=>co,ArrowBigUpDash:()=>no,ArrowDown:()=>wo,ArrowDown01:()=>uo,ArrowDown10:()=>xo,ArrowDownAZ:()=>ga,ArrowDownAz:()=>ga,ArrowDownCircle:()=>Na,ArrowDownFromLine:()=>mo,ArrowDownLeft:()=>Mo,ArrowDownLeftFromCircle:()=>Ka,ArrowDownLeftFromSquare:()=>d1,ArrowDownLeftSquare:()=>e1,ArrowDownNarrowWide:()=>vo,ArrowDownRight:()=>yo,ArrowDownRightFromCircle:()=>Qa,ArrowDownRightFromSquare:()=>l1,ArrowDownRightSquare:()=>r1,ArrowDownSquare:()=>o1,ArrowDownToDot:()=>go,ArrowDownToLine:()=>bo,ArrowDownUp:()=>Co,ArrowDownWideNarrow:()=>ya,ArrowDownZA:()=>ba,ArrowDownZa:()=>ba,ArrowLeft:()=>Ho,ArrowLeftCircle:()=>Xa,ArrowLeftFromLine:()=>So,ArrowLeftRight:()=>Ao,ArrowLeftSquare:()=>s1,ArrowLeftToLine:()=>ko,ArrowRight:()=>_o,ArrowRightCircle:()=>Ya,ArrowRightFromLine:()=>Vo,ArrowRightLeft:()=>Lo,ArrowRightSquare:()=>f1,ArrowRightToLine:()=>Po,ArrowUp:()=>Oo,ArrowUp01:()=>Bo,ArrowUp10:()=>Do,ArrowUpAZ:()=>Ca,ArrowUpAz:()=>Ca,ArrowUpCircle:()=>at,ArrowUpDown:()=>To,ArrowUpFromDot:()=>zo,ArrowUpFromLine:()=>Fo,ArrowUpLeft:()=>Ro,ArrowUpLeftFromCircle:()=>ja,ArrowUpLeftFromSquare:()=>h1,ArrowUpLeftSquare:()=>i1,ArrowUpNarrowWide:()=>wa,ArrowUpRight:()=>qo,ArrowUpRightFromCircle:()=>Ja,ArrowUpRightFromSquare:()=>p1,ArrowUpRightSquare:()=>n1,ArrowUpSquare:()=>c1,ArrowUpToLine:()=>$o,ArrowUpWideNarrow:()=>Uo,ArrowUpZA:()=>Sa,ArrowUpZa:()=>Sa,ArrowsUpFromLine:()=>Eo,Asterisk:()=>Io,AsteriskSquare:()=>u1,Astroid:()=>Go,AtSign:()=>Wo,Atom:()=>Xo,AudioLines:()=>Zo,AudioWaveform:()=>No,Award:()=>Ko,Axe:()=>jo,Axis3D:()=>Aa,Axis3d:()=>Aa,Baby:()=>Qo,Backpack:()=>Jo,Badge:()=>u0,BadgeAlert:()=>a0,BadgeCent:()=>Yo,BadgeCheck:()=>ka,BadgeDollarSign:()=>t0,BadgeEuro:()=>e0,BadgeHelp:()=>Ha,BadgeIndianRupee:()=>r0,BadgeInfo:()=>o0,BadgeJapaneseYen:()=>d0,BadgeMinus:()=>s0,BadgePercent:()=>l0,BadgePlus:()=>p0,BadgePoundSterling:()=>h0,BadgeQuestionMark:()=>Ha,BadgeRussianRuble:()=>f0,BadgeSwissFranc:()=>i0,BadgeTurkishLira:()=>n0,BadgeX:()=>c0,BaggageClaim:()=>x0,Balloon:()=>m0,Ban:()=>M0,Banana:()=>v0,Bandage:()=>g0,Banknote:()=>w0,BanknoteArrowDown:()=>y0,BanknoteArrowUp:()=>b0,BanknoteX:()=>C0,BarChart:()=>Oa,BarChart2:()=>Ea,BarChart3:()=>$a,BarChart4:()=>qa,BarChartBig:()=>Ra,BarChartHorizontal:()=>za,BarChartHorizontalBig:()=>Ta,Barcode:()=>S0,Barrel:()=>A0,Baseline:()=>k0,Bath:()=>H0,Battery:()=>T0,BatteryCharging:()=>L0,BatteryFull:()=>V0,BatteryLow:()=>P0,BatteryMedium:()=>B0,BatteryPlus:()=>D0,BatteryWarning:()=>_0,Beaker:()=>z0,Bean:()=>R0,BeanOff:()=>F0,Bed:()=>U0,BedDouble:()=>$0,BedSingle:()=>q0,Beef:()=>O0,BeefOff:()=>I0,Beer:()=>G0,BeerOff:()=>E0,Bell:()=>J0,BellCheck:()=>W0,BellDot:()=>Z0,BellElectric:()=>N0,BellMinus:()=>X0,BellOff:()=>K0,BellPlus:()=>j0,BellRing:()=>Q0,BetweenHorizonalEnd:()=>Va,BetweenHorizonalStart:()=>La,BetweenHorizontalEnd:()=>Va,BetweenHorizontalStart:()=>La,BetweenVerticalEnd:()=>Y0,BetweenVerticalStart:()=>ed,BicepsFlexed:()=>ad,Bike:()=>td,Binary:()=>rd,Binoculars:()=>od,Biohazard:()=>dd,Bird:()=>sd,Birdhouse:()=>ld,Bitcoin:()=>pd,Blend:()=>hd,Blender:()=>fd,Blinds:()=>id,Blocks:()=>nd,Bluetooth:()=>xd,BluetoothConnected:()=>cd,BluetoothOff:()=>ud,BluetoothSearching:()=>md,Bold:()=>Md,Bolt:()=>vd,Bomb:()=>gd,Bone:()=>bd,Book:()=>Zd,BookA:()=>yd,BookAlert:()=>Cd,BookAudio:()=>wd,BookCheck:()=>Sd,BookCopy:()=>Ad,BookDashed:()=>Pa,BookDown:()=>kd,BookHeadphones:()=>Hd,BookHeart:()=>Ld,BookImage:()=>Vd,BookKey:()=>Pd,BookLock:()=>Bd,BookMarked:()=>Dd,BookMinus:()=>_d,BookOpen:()=>Fd,BookOpenCheck:()=>Td,BookOpenText:()=>zd,BookPlus:()=>Rd,BookSearch:()=>qd,BookTemplate:()=>Pa,BookText:()=>$d,BookType:()=>Ud,BookUp:()=>Ed,BookUp2:()=>Od,BookUser:()=>Id,BookX:()=>Gd,Bookmark:()=>Qd,BookmarkCheck:()=>Wd,BookmarkMinus:()=>Nd,BookmarkOff:()=>Xd,BookmarkPlus:()=>Kd,BookmarkX:()=>jd,BoomBox:()=>Jd,Bot:()=>ts,BotMessageSquare:()=>Yd,BotOff:()=>as,BottleWine:()=>es,BowArrow:()=>rs,Box:()=>os,BoxSelect:()=>V1,Boxes:()=>ds,Braces:()=>Ba,Brackets:()=>ss,Brain:()=>ps,BrainCircuit:()=>ls,BrainCog:()=>hs,BrickWall:()=>ns,BrickWallFire:()=>fs,BrickWallShield:()=>is,Briefcase:()=>ms,BriefcaseBusiness:()=>us,BriefcaseConveyorBelt:()=>cs,BriefcaseMedical:()=>xs,BringToFront:()=>Ms,Broccoli:()=>vs,Brush:()=>ys,BrushCleaning:()=>gs,Bubbles:()=>bs,Bug:()=>As,BugOff:()=>Cs,BugPlay:()=>ws,Building:()=>ks,Building2:()=>Ss,Bus:()=>Ps,BusFront:()=>Hs,Cable:()=>Ls,CableCar:()=>Vs,Cake:()=>Ds,CakeSlice:()=>Bs,Calculator:()=>_s,Calendar:()=>al,Calendar1:()=>Ts,CalendarArrowDown:()=>zs,CalendarArrowUp:()=>Fs,CalendarCheck:()=>qs,CalendarCheck2:()=>Rs,CalendarClock:()=>Us,CalendarCog:()=>$s,CalendarDays:()=>Os,CalendarFold:()=>Es,CalendarHeart:()=>Is,CalendarMinus:()=>Ws,CalendarMinus2:()=>Gs,CalendarOff:()=>Zs,CalendarPlus:()=>Xs,CalendarPlus2:()=>Ns,CalendarRange:()=>js,CalendarSearch:()=>Ks,CalendarSync:()=>Qs,CalendarX:()=>Ys,CalendarX2:()=>Js,Calendars:()=>el,Camera:()=>rl,CameraOff:()=>tl,CandlestickChart:()=>Fa,Candy:()=>sl,CandyCane:()=>ol,CandyOff:()=>dl,Cannabis:()=>pl,CannabisOff:()=>ll,Captions:()=>Da,CaptionsOff:()=>hl,Car:()=>il,CarFront:()=>fl,CarTaxiFront:()=>nl,Caravan:()=>cl,CardSim:()=>ul,Carrot:()=>xl,CaseLower:()=>ml,CaseSensitive:()=>Ml,CaseUpper:()=>vl,CassetteTape:()=>bl,Cast:()=>gl,Castle:()=>yl,Cat:()=>Cl,Cctv:()=>Sl,CctvOff:()=>wl,ChartArea:()=>_a,ChartBar:()=>za,ChartBarBig:()=>Ta,ChartBarDecreasing:()=>Al,ChartBarIncreasing:()=>kl,ChartBarStacked:()=>Hl,ChartCandlestick:()=>Fa,ChartColumn:()=>$a,ChartColumnBig:()=>Ra,ChartColumnDecreasing:()=>Vl,ChartColumnIncreasing:()=>qa,ChartColumnStacked:()=>Ll,ChartGantt:()=>Pl,ChartLine:()=>Ua,ChartNetwork:()=>Bl,ChartNoAxesColumn:()=>Ea,ChartNoAxesColumnDecreasing:()=>Dl,ChartNoAxesColumnIncreasing:()=>Oa,ChartNoAxesCombined:()=>_l,ChartNoAxesGantt:()=>Ia,ChartPie:()=>Ga,ChartScatter:()=>Wa,ChartSpline:()=>Tl,Check:()=>Rl,CheckCheck:()=>zl,CheckCircle:()=>tt,CheckCircle2:()=>et,CheckLine:()=>Fl,CheckSquare:()=>v1,CheckSquare2:()=>g1,ChefHat:()=>$l,Cherry:()=>ql,ChessBishop:()=>Ul,ChessKing:()=>Ol,ChessKnight:()=>Gl,ChessPawn:()=>El,ChessQueen:()=>Il,ChessRook:()=>Wl,ChevronDown:()=>Zl,ChevronDownCircle:()=>rt,ChevronDownSquare:()=>y1,ChevronFirst:()=>Nl,ChevronLast:()=>Xl,ChevronLeft:()=>Kl,ChevronLeftCircle:()=>ot,ChevronLeftSquare:()=>b1,ChevronRight:()=>jl,ChevronRightCircle:()=>dt,ChevronRightSquare:()=>C1,ChevronUp:()=>Ql,ChevronUpCircle:()=>st,ChevronUpSquare:()=>w1,ChevronsDown:()=>Jl,ChevronsDownUp:()=>Yl,ChevronsLeft:()=>ep,ChevronsLeftRight:()=>tp,ChevronsLeftRightEllipsis:()=>ap,ChevronsRight:()=>dp,ChevronsRightLeft:()=>rp,ChevronsUp:()=>sp,ChevronsUpDown:()=>op,Church:()=>lp,Cigarette:()=>hp,CigaretteOff:()=>pp,Circle:()=>Sp,CircleAlert:()=>Za,CircleArrowDown:()=>Na,CircleArrowLeft:()=>Xa,CircleArrowOutDownLeft:()=>Ka,CircleArrowOutDownRight:()=>Qa,CircleArrowOutUpLeft:()=>ja,CircleArrowOutUpRight:()=>Ja,CircleArrowRight:()=>Ya,CircleArrowUp:()=>at,CircleCheck:()=>et,CircleCheckBig:()=>tt,CircleChevronDown:()=>rt,CircleChevronLeft:()=>ot,CircleChevronRight:()=>dt,CircleChevronUp:()=>st,CircleDashed:()=>fp,CircleDivide:()=>lt,CircleDollarSign:()=>ip,CircleDot:()=>cp,CircleDotDashed:()=>np,CircleEllipsis:()=>up,CircleEqual:()=>xp,CircleFadingArrowUp:()=>mp,CircleFadingPlus:()=>Mp,CircleGauge:()=>pt,CircleHelp:()=>N,CircleMinus:()=>ht,CircleOff:()=>vp,CircleParking:()=>it,CircleParkingOff:()=>ft,CirclePause:()=>nt,CirclePercent:()=>ct,CirclePile:()=>gp,CirclePlay:()=>ut,CirclePlus:()=>xt,CirclePoundSterling:()=>yp,CirclePower:()=>mt,CircleQuestionMark:()=>N,CircleSlash:()=>Cp,CircleSlash2:()=>Mt,CircleSlashed:()=>Mt,CircleSmall:()=>bp,CircleStar:()=>wp,CircleStop:()=>gt,CircleUser:()=>bt,CircleUserRound:()=>vt,CircleX:()=>yt,CircuitBoard:()=>Ap,Citrus:()=>kp,Clapperboard:()=>Vp,Clipboard:()=>Rp,ClipboardCheck:()=>Hp,ClipboardClock:()=>Lp,ClipboardCopy:()=>Bp,ClipboardEdit:()=>wt,ClipboardList:()=>Pp,ClipboardMinus:()=>Dp,ClipboardPaste:()=>_p,ClipboardPen:()=>wt,ClipboardPenLine:()=>Ct,ClipboardPlus:()=>Tp,ClipboardSignature:()=>Ct,ClipboardType:()=>zp,ClipboardX:()=>Fp,Clock:()=>eh,Clock1:()=>qp,Clock10:()=>$p,Clock11:()=>Up,Clock12:()=>Op,Clock2:()=>Gp,Clock3:()=>Ep,Clock4:()=>Ip,Clock5:()=>Wp,Clock6:()=>Zp,Clock7:()=>Np,Clock8:()=>Xp,Clock9:()=>Kp,ClockAlert:()=>jp,ClockArrowDown:()=>Jp,ClockArrowUp:()=>Qp,ClockCheck:()=>Yp,ClockFading:()=>ah,ClockPlus:()=>th,ClosedCaption:()=>rh,Cloud:()=>bh,CloudAlert:()=>oh,CloudBackup:()=>dh,CloudCheck:()=>lh,CloudCog:()=>sh,CloudDownload:()=>St,CloudDrizzle:()=>ph,CloudFog:()=>hh,CloudHail:()=>fh,CloudLightning:()=>ih,CloudMoon:()=>ch,CloudMoonRain:()=>nh,CloudOff:()=>uh,CloudRain:()=>mh,CloudRainWind:()=>xh,CloudSnow:()=>Mh,CloudSun:()=>gh,CloudSunRain:()=>vh,CloudSync:()=>yh,CloudUpload:()=>At,Cloudy:()=>Ch,Clover:()=>wh,Club:()=>Sh,Code:()=>Ah,Code2:()=>kt,CodeSquare:()=>S1,CodeXml:()=>kt,Coffee:()=>kh,Cog:()=>Hh,Coins:()=>Vh,Columns:()=>Ht,Columns2:()=>Ht,Columns3:()=>Vt,Columns3Cog:()=>X,Columns4:()=>Lh,ColumnsSettings:()=>X,Combine:()=>Ph,Command:()=>Dh,Compass:()=>Bh,Component:()=>_h,Computer:()=>Th,ConciergeBell:()=>zh,Cone:()=>Rh,Construction:()=>Fh,Contact:()=>$h,Contact2:()=>Lt,ContactRound:()=>Lt,Container:()=>qh,Contrast:()=>Uh,Cookie:()=>Oh,CookingPot:()=>Eh,Copy:()=>Xh,CopyCheck:()=>Ih,CopyMinus:()=>Gh,CopyPlus:()=>Wh,CopySlash:()=>Zh,CopyX:()=>Nh,Copyleft:()=>Kh,Copyright:()=>jh,CornerDownLeft:()=>Qh,CornerDownRight:()=>Jh,CornerLeftDown:()=>Yh,CornerLeftUp:()=>af,CornerRightDown:()=>tf,CornerRightUp:()=>ef,CornerUpLeft:()=>rf,CornerUpRight:()=>of,Cpu:()=>sf,CreativeCommons:()=>df,CreditCard:()=>lf,Croissant:()=>pf,Crop:()=>hf,Cross:()=>ff,Crosshair:()=>cf,Crown:()=>nf,Cuboid:()=>uf,CupSoda:()=>xf,CurlyBraces:()=>Ba,Currency:()=>Mf,Cylinder:()=>mf,Dam:()=>vf,Database:()=>Cf,DatabaseBackup:()=>gf,DatabaseSearch:()=>yf,DatabaseZap:()=>bf,DecimalsArrowLeft:()=>wf,DecimalsArrowRight:()=>Sf,Delete:()=>kf,Dessert:()=>Af,Diameter:()=>Hf,Diamond:()=>Pf,DiamondMinus:()=>Vf,DiamondPercent:()=>Pt,DiamondPlus:()=>Lf,Dice1:()=>_f,Dice2:()=>Bf,Dice3:()=>Df,Dice4:()=>Tf,Dice5:()=>zf,Dice6:()=>Ff,Dices:()=>qf,Diff:()=>Rf,Disc:()=>Ef,Disc2:()=>$f,Disc3:()=>Uf,DiscAlbum:()=>Of,Divide:()=>If,DivideCircle:()=>lt,DivideSquare:()=>H1,Dna:()=>Wf,DnaOff:()=>Gf,Dock:()=>Zf,Dog:()=>Xf,DollarSign:()=>Nf,Donut:()=>Kf,DoorClosed:()=>Qf,DoorClosedLocked:()=>jf,DoorOpen:()=>Yf,Dot:()=>Jf,DotSquare:()=>L1,Download:()=>ai,DownloadCloud:()=>St,DraftingCompass:()=>ti,Drama:()=>ei,Drill:()=>ri,Drone:()=>oi,Droplet:()=>si,DropletOff:()=>di,Droplets:()=>pi,Drum:()=>li,Drumstick:()=>hi,Dumbbell:()=>fi,Ear:()=>ci,EarOff:()=>ii,Earth:()=>Bt,EarthLock:()=>ni,Eclipse:()=>ui,Edit:()=>F,Edit2:()=>Ie,Edit3:()=>Ee,Egg:()=>Mi,EggFried:()=>xi,EggOff:()=>mi,Ellipse:()=>vi,Ellipsis:()=>_t,EllipsisVertical:()=>Dt,Equal:()=>bi,EqualApproximately:()=>gi,EqualNot:()=>yi,EqualSquare:()=>P1,Eraser:()=>Ci,EthernetPort:()=>wi,Euro:()=>Si,EvCharger:()=>Ai,Expand:()=>ki,ExternalLink:()=>Hi,Eye:()=>Pi,EyeClosed:()=>Vi,EyeOff:()=>Li,Factory:()=>Di,Fan:()=>Bi,FastForward:()=>_i,Feather:()=>Ti,Fence:()=>zi,FerrisWheel:()=>Fi,File:()=>nn,FileArchive:()=>Ri,FileAudio:()=>K,FileAudio2:()=>K,FileAxis3D:()=>Tt,FileAxis3d:()=>Tt,FileBadge:()=>zt,FileBadge2:()=>zt,FileBarChart:()=>qt,FileBarChart2:()=>$t,FileBox:()=>qi,FileBraces:()=>Rt,FileBracesCorner:()=>Ft,FileChartColumn:()=>$t,FileChartColumnIncreasing:()=>qt,FileChartLine:()=>Ut,FileChartPie:()=>Ot,FileCheck:()=>$i,FileCheck2:()=>Et,FileCheckCorner:()=>Et,FileClock:()=>Ui,FileCode:()=>Oi,FileCode2:()=>It,FileCodeCorner:()=>It,FileCog:()=>Gt,FileCog2:()=>Gt,FileDiff:()=>Ei,FileDigit:()=>Ii,FileDown:()=>Gi,FileEdit:()=>jt,FileExclamationPoint:()=>Wt,FileHeadphone:()=>K,FileHeart:()=>Wi,FileImage:()=>Zi,FileInput:()=>Ni,FileJson:()=>Rt,FileJson2:()=>Ft,FileKey:()=>Zt,FileKey2:()=>Zt,FileLineChart:()=>Ut,FileLock:()=>Nt,FileLock2:()=>Nt,FileMinus:()=>Xi,FileMinus2:()=>Xt,FileMinusCorner:()=>Xt,FileMusic:()=>Ki,FileOutput:()=>ji,FilePen:()=>jt,FilePenLine:()=>Kt,FilePieChart:()=>Ot,FilePlay:()=>Qt,FilePlus:()=>Qi,FilePlus2:()=>Jt,FilePlusCorner:()=>Jt,FileQuestion:()=>Yt,FileQuestionMark:()=>Yt,FileScan:()=>Ji,FileSearch:()=>Yi,FileSearch2:()=>ae,FileSearchCorner:()=>ae,FileSignal:()=>te,FileSignature:()=>Kt,FileSliders:()=>an,FileSpreadsheet:()=>tn,FileStack:()=>rn,FileSymlink:()=>en,FileTerminal:()=>on,FileText:()=>dn,FileType:()=>sn,FileType2:()=>ee,FileTypeCorner:()=>ee,FileUp:()=>ln,FileUser:()=>pn,FileVideo:()=>Qt,FileVideo2:()=>re,FileVideoCamera:()=>re,FileVolume:()=>hn,FileVolume2:()=>te,FileWarning:()=>Wt,FileX:()=>fn,FileX2:()=>oe,FileXCorner:()=>oe,Files:()=>cn,Film:()=>un,Filter:()=>he,FilterX:()=>pe,Fingerprint:()=>de,FingerprintPattern:()=>de,FireExtinguisher:()=>xn,Fish:()=>vn,FishOff:()=>mn,FishSymbol:()=>Mn,FishingHook:()=>gn,FishingRod:()=>yn,Flag:()=>Sn,FlagOff:()=>bn,FlagTriangleLeft:()=>Cn,FlagTriangleRight:()=>wn,Flame:()=>An,FlameKindling:()=>kn,Flashlight:()=>Vn,FlashlightOff:()=>Hn,FlaskConical:()=>Pn,FlaskConicalOff:()=>Ln,FlaskRound:()=>Bn,FlipHorizontal:()=>m1,FlipHorizontal2:()=>Dn,FlipVertical:()=>M1,FlipVertical2:()=>_n,Flower:()=>zn,Flower2:()=>Tn,Focus:()=>Fn,FoldHorizontal:()=>Rn,FoldVertical:()=>qn,Folder:()=>cc,FolderArchive:()=>$n,FolderBookmark:()=>Un,FolderCheck:()=>On,FolderClock:()=>En,FolderClosed:()=>In,FolderCode:()=>Gn,FolderCog:()=>se,FolderCog2:()=>se,FolderDot:()=>Wn,FolderDown:()=>Zn,FolderEdit:()=>le,FolderGit:()=>Xn,FolderGit2:()=>Nn,FolderHeart:()=>Kn,FolderInput:()=>jn,FolderKanban:()=>Qn,FolderKey:()=>Jn,FolderLock:()=>Yn,FolderMinus:()=>ac,FolderOpen:()=>ec,FolderOpenDot:()=>tc,FolderOutput:()=>rc,FolderPen:()=>le,FolderPlus:()=>oc,FolderRoot:()=>dc,FolderSearch:()=>lc,FolderSearch2:()=>sc,FolderSymlink:()=>pc,FolderSync:()=>hc,FolderTree:()=>fc,FolderUp:()=>ic,FolderX:()=>nc,Folders:()=>uc,Footprints:()=>xc,ForkKnife:()=>y2,ForkKnifeCrossed:()=>g2,Forklift:()=>mc,Form:()=>vc,FormInput:()=>We,Forward:()=>Mc,Frame:()=>gc,Frown:()=>yc,Fuel:()=>bc,Fullscreen:()=>Cc,FunctionSquare:()=>B1,Funnel:()=>he,FunnelPlus:()=>wc,FunnelX:()=>pe,GalleryHorizontal:()=>Ac,GalleryHorizontalEnd:()=>Sc,GalleryThumbnails:()=>kc,GalleryVertical:()=>Vc,GalleryVerticalEnd:()=>Hc,Gamepad:()=>Bc,Gamepad2:()=>Lc,GamepadDirectional:()=>Pc,GanttChart:()=>Ia,GanttChartSquare:()=>Y,Gauge:()=>Dc,GaugeCircle:()=>pt,Gavel:()=>_c,Gem:()=>Tc,GeorgianLari:()=>zc,Ghost:()=>Fc,Gift:()=>Rc,GitBranch:()=>Uc,GitBranchMinus:()=>qc,GitBranchPlus:()=>$c,GitCommit:()=>fe,GitCommitHorizontal:()=>fe,GitCommitVertical:()=>Oc,GitCompare:()=>Ic,GitCompareArrows:()=>Ec,GitFork:()=>Gc,GitGraph:()=>Wc,GitMerge:()=>Zc,GitMergeConflict:()=>Nc,GitPullRequest:()=>Yc,GitPullRequestArrow:()=>Xc,GitPullRequestClosed:()=>Kc,GitPullRequestCreate:()=>Qc,GitPullRequestCreateArrow:()=>jc,GitPullRequestDraft:()=>Jc,GlassWater:()=>au,Glasses:()=>tu,Globe:()=>su,Globe2:()=>Bt,GlobeCheck:()=>eu,GlobeLock:()=>ru,GlobeOff:()=>ou,GlobeX:()=>du,Goal:()=>pu,Gpu:()=>lu,Grab:()=>xe,GraduationCap:()=>hu,Grape:()=>fu,Grid:()=>j,Grid2X2:()=>ue,Grid2X2Check:()=>ie,Grid2X2Plus:()=>ne,Grid2X2X:()=>ce,Grid2x2:()=>ue,Grid2x2Check:()=>ie,Grid2x2Plus:()=>ne,Grid2x2X:()=>ce,Grid3X3:()=>j,Grid3x2:()=>iu,Grid3x3:()=>j,Grip:()=>mu,GripHorizontal:()=>nu,GripVertical:()=>cu,Group:()=>uu,Guitar:()=>xu,Ham:()=>Mu,Hamburger:()=>vu,Hammer:()=>yu,Hand:()=>ku,HandCoins:()=>gu,HandFist:()=>bu,HandGrab:()=>xe,HandHeart:()=>Cu,HandHelping:()=>me,HandMetal:()=>wu,HandPlatter:()=>Su,Handbag:()=>Au,Handshake:()=>Hu,HardDrive:()=>Pu,HardDriveDownload:()=>Vu,HardDriveUpload:()=>Lu,HardHat:()=>Bu,Hash:()=>Du,HatGlasses:()=>_u,Haze:()=>Tu,Hd:()=>zu,HdmiPort:()=>Fu,Heading:()=>Iu,Heading1:()=>Ru,Heading2:()=>qu,Heading3:()=>$u,Heading4:()=>Ou,Heading5:()=>Uu,Heading6:()=>Eu,HeadphoneOff:()=>Wu,Headphones:()=>Gu,Headset:()=>Zu,Heart:()=>a4,HeartCrack:()=>Nu,HeartHandshake:()=>Xu,HeartMinus:()=>ju,HeartOff:()=>Ku,HeartPlus:()=>Ju,HeartPulse:()=>Qu,HeartX:()=>Yu,Heater:()=>t4,Helicopter:()=>e4,HelpCircle:()=>N,HelpingHand:()=>me,Hexagon:()=>r4,Highlighter:()=>o4,History:()=>d4,Home:()=>Me,Hop:()=>l4,HopOff:()=>s4,Hospital:()=>p4,Hotel:()=>h4,Hourglass:()=>f4,House:()=>Me,HouseHeart:()=>i4,HousePlug:()=>n4,HousePlus:()=>c4,HouseWifi:()=>u4,IceCream:()=>ge,IceCream2:()=>ve,IceCreamBowl:()=>ve,IceCreamCone:()=>ge,IdCard:()=>m4,IdCardLanyard:()=>x4,Image:()=>S4,ImageDown:()=>M4,ImageMinus:()=>v4,ImageOff:()=>g4,ImagePlay:()=>y4,ImagePlus:()=>b4,ImageUp:()=>C4,ImageUpscale:()=>w4,Images:()=>A4,Import:()=>k4,Inbox:()=>H4,Indent:()=>J,IndentDecrease:()=>Q,IndentIncrease:()=>J,IndianRupee:()=>V4,Infinity:()=>L4,Info:()=>P4,Inspect:()=>R1,InspectionPanel:()=>B4,Italic:()=>D4,IterationCcw:()=>_4,IterationCw:()=>T4,JapaneseYen:()=>F4,Joystick:()=>z4,Kanban:()=>R4,KanbanSquare:()=>T1,KanbanSquareDashed:()=>A1,Kayak:()=>q4,Key:()=>O4,KeyRound:()=>$4,KeySquare:()=>U4,Keyboard:()=>G4,KeyboardMusic:()=>E4,KeyboardOff:()=>I4,Lamp:()=>K4,LampCeiling:()=>W4,LampDesk:()=>Z4,LampFloor:()=>N4,LampWallDown:()=>X4,LampWallUp:()=>j4,LandPlot:()=>Q4,Landmark:()=>J4,Languages:()=>Y4,Laptop:()=>t5,Laptop2:()=>ye,LaptopMinimal:()=>ye,LaptopMinimalCheck:()=>a5,Lasso:()=>r5,LassoSelect:()=>e5,Laugh:()=>o5,Layers:()=>be,Layers2:()=>d5,Layers3:()=>be,LayersMinus:()=>s5,LayersPlus:()=>l5,Layout:()=>Oe,LayoutDashboard:()=>p5,LayoutGrid:()=>h5,LayoutList:()=>f5,LayoutPanelLeft:()=>i5,LayoutPanelTop:()=>n5,LayoutTemplate:()=>c5,Leaf:()=>u5,LeafyGreen:()=>x5,Lectern:()=>m5,LensConcave:()=>M5,LensConvex:()=>v5,LetterText:()=>d2,Library:()=>y5,LibraryBig:()=>g5,LibrarySquare:()=>_1,LifeBuoy:()=>b5,Ligature:()=>C5,Lightbulb:()=>w5,LightbulbOff:()=>S5,LineChart:()=>Ua,LineDotRightHorizontal:()=>A5,LineSquiggle:()=>k5,LineStyle:()=>H5,Link:()=>P5,Link2:()=>V5,Link2Off:()=>L5,List:()=>K5,ListCheck:()=>B5,ListChecks:()=>D5,ListChevronsDownUp:()=>_5,ListChevronsUpDown:()=>T5,ListCollapse:()=>z5,ListEnd:()=>F5,ListFilter:()=>q5,ListFilterPlus:()=>R5,ListIndentDecrease:()=>Q,ListIndentIncrease:()=>J,ListMinus:()=>$5,ListMusic:()=>U5,ListOrdered:()=>O5,ListPlus:()=>E5,ListRestart:()=>I5,ListStart:()=>G5,ListTodo:()=>W5,ListTree:()=>Z5,ListVideo:()=>N5,ListX:()=>X5,Loader:()=>Q5,Loader2:()=>Ce,LoaderCircle:()=>Ce,LoaderPinwheel:()=>j5,Locate:()=>a3,LocateFixed:()=>J5,LocateOff:()=>Y5,LocationEdit:()=>ke,Lock:()=>e3,LockKeyhole:()=>t3,LockKeyholeOpen:()=>we,LockOpen:()=>Se,LogIn:()=>o3,LogOut:()=>r3,Logs:()=>d3,Lollipop:()=>s3,Luggage:()=>l3,MSquare:()=>D1,Magnet:()=>p3,Mail:()=>m3,MailCheck:()=>h3,MailMinus:()=>f3,MailOpen:()=>i3,MailPlus:()=>n3,MailQuestion:()=>Ae,MailQuestionMark:()=>Ae,MailSearch:()=>c3,MailWarning:()=>u3,MailX:()=>x3,Mailbox:()=>M3,Mails:()=>g3,Map:()=>T3,MapMinus:()=>v3,MapPin:()=>D3,MapPinCheck:()=>b3,MapPinCheckInside:()=>y3,MapPinHouse:()=>C3,MapPinMinus:()=>S3,MapPinMinusInside:()=>w3,MapPinOff:()=>A3,MapPinPen:()=>ke,MapPinPlus:()=>H3,MapPinPlusInside:()=>k3,MapPinSearch:()=>V3,MapPinX:()=>P3,MapPinXInside:()=>L3,MapPinned:()=>B3,MapPlus:()=>_3,Mars:()=>F3,MarsStroke:()=>z3,Martini:()=>R3,Maximize:()=>$3,Maximize2:()=>q3,Medal:()=>U3,Megaphone:()=>E3,MegaphoneOff:()=>O3,Meh:()=>I3,MemoryStick:()=>W3,Menu:()=>G3,MenuSquare:()=>F1,Merge:()=>Z3,MessageCircle:()=>rx,MessageCircleCheck:()=>N3,MessageCircleCode:()=>K3,MessageCircleDashed:()=>X3,MessageCircleHeart:()=>Q3,MessageCircleMore:()=>j3,MessageCircleOff:()=>J3,MessageCirclePlus:()=>Y3,MessageCircleQuestion:()=>He,MessageCircleQuestionMark:()=>He,MessageCircleReply:()=>ax,MessageCircleWarning:()=>tx,MessageCircleX:()=>ex,MessageSquare:()=>yx,MessageSquareCheck:()=>ox,MessageSquareCode:()=>dx,MessageSquareDashed:()=>sx,MessageSquareDiff:()=>lx,MessageSquareDot:()=>hx,MessageSquareHeart:()=>px,MessageSquareLock:()=>fx,MessageSquareMore:()=>ix,MessageSquareOff:()=>cx,MessageSquarePlus:()=>nx,MessageSquareQuote:()=>ux,MessageSquareReply:()=>xx,MessageSquareShare:()=>Mx,MessageSquareText:()=>mx,MessageSquareWarning:()=>vx,MessageSquareX:()=>gx,MessagesSquare:()=>Cx,Metronome:()=>bx,Mic:()=>Sx,Mic2:()=>Ve,MicOff:()=>wx,MicVocal:()=>Ve,Microchip:()=>kx,Microscope:()=>Ax,Microwave:()=>Hx,Milestone:()=>Vx,Milk:()=>Lx,MilkOff:()=>Px,Minimize:()=>_x,Minimize2:()=>Bx,Minus:()=>Dx,MinusCircle:()=>ht,MinusSquare:()=>z1,MirrorRectangular:()=>Tx,MirrorRound:()=>zx,Monitor:()=>Kx,MonitorCheck:()=>Fx,MonitorCloud:()=>qx,MonitorCog:()=>Rx,MonitorDot:()=>$x,MonitorDown:()=>Ux,MonitorOff:()=>Ox,MonitorPause:()=>Ex,MonitorPlay:()=>Ix,MonitorSmartphone:()=>Gx,MonitorSpeaker:()=>Wx,MonitorStop:()=>Zx,MonitorUp:()=>Nx,MonitorX:()=>Xx,Moon:()=>jx,MoonStar:()=>Qx,MoreHorizontal:()=>_t,MoreVertical:()=>Dt,Motorbike:()=>Jx,Mountain:()=>am,MountainSnow:()=>Yx,Mouse:()=>hm,MouseLeft:()=>tm,MouseOff:()=>em,MousePointer:()=>lm,MousePointer2:()=>om,MousePointer2Off:()=>rm,MousePointerBan:()=>dm,MousePointerClick:()=>sm,MousePointerSquareDashed:()=>k1,MouseRight:()=>pm,Move:()=>Cm,Move3D:()=>Le,Move3d:()=>Le,MoveDiagonal:()=>im,MoveDiagonal2:()=>fm,MoveDown:()=>um,MoveDownLeft:()=>nm,MoveDownRight:()=>cm,MoveHorizontal:()=>xm,MoveLeft:()=>mm,MoveRight:()=>Mm,MoveUp:()=>ym,MoveUpLeft:()=>vm,MoveUpRight:()=>gm,MoveVertical:()=>bm,Music:()=>km,Music2:()=>wm,Music3:()=>Sm,Music4:()=>Am,Navigation:()=>Pm,Navigation2:()=>Vm,Navigation2Off:()=>Hm,NavigationOff:()=>Lm,Network:()=>Bm,Newspaper:()=>Dm,Nfc:()=>_m,NonBinary:()=>Tm,Notebook:()=>qm,NotebookPen:()=>zm,NotebookTabs:()=>Fm,NotebookText:()=>Rm,NotepadText:()=>Um,NotepadTextDashed:()=>$m,Nut:()=>Em,NutOff:()=>Om,Octagon:()=>Gm,OctagonAlert:()=>Pe,OctagonMinus:()=>Im,OctagonPause:()=>Be,OctagonX:()=>De,Omega:()=>Wm,Option:()=>Zm,Orbit:()=>Nm,Origami:()=>Xm,Outdent:()=>Q,Package:()=>o6,Package2:()=>Km,PackageCheck:()=>jm,PackageMinus:()=>Qm,PackageOpen:()=>Jm,PackagePlus:()=>Ym,PackageSearch:()=>a6,PackageX:()=>t6,PaintBucket:()=>e6,PaintRoller:()=>r6,Paintbrush:()=>l6,Paintbrush2:()=>_e,PaintbrushVertical:()=>_e,Palette:()=>d6,Palmtree:()=>p2,Panda:()=>s6,PanelBottom:()=>h6,PanelBottomClose:()=>p6,PanelBottomDashed:()=>Te,PanelBottomInactive:()=>Te,PanelBottomOpen:()=>f6,PanelLeft:()=>qe,PanelLeftClose:()=>ze,PanelLeftDashed:()=>Fe,PanelLeftInactive:()=>Fe,PanelLeftOpen:()=>Re,PanelLeftRightDashed:()=>i6,PanelRight:()=>x6,PanelRightClose:()=>n6,PanelRightDashed:()=>$e,PanelRightInactive:()=>$e,PanelRightOpen:()=>c6,PanelTop:()=>v6,PanelTopBottomDashed:()=>m6,PanelTopClose:()=>u6,PanelTopDashed:()=>Ue,PanelTopInactive:()=>Ue,PanelTopOpen:()=>M6,PanelsLeftBottom:()=>g6,PanelsLeftRight:()=>Vt,PanelsRightBottom:()=>y6,PanelsTopBottom:()=>Xe,PanelsTopLeft:()=>Oe,Paperclip:()=>b6,Parasol:()=>C6,Parentheses:()=>w6,ParkingCircle:()=>it,ParkingCircleOff:()=>ft,ParkingMeter:()=>S6,ParkingSquare:()=>q1,ParkingSquareOff:()=>$1,PartyPopper:()=>A6,Pause:()=>k6,PauseCircle:()=>nt,PauseOctagon:()=>Be,PawPrint:()=>H6,PcCase:()=>V6,Pen:()=>Ie,PenBox:()=>F,PenLine:()=>Ee,PenOff:()=>P6,PenSquare:()=>F,PenTool:()=>L6,Pencil:()=>T6,PencilLine:()=>B6,PencilOff:()=>D6,PencilRuler:()=>_6,Pentagon:()=>F6,Percent:()=>z6,PercentCircle:()=>ct,PercentDiamond:()=>Pt,PercentSquare:()=>U1,PersonStanding:()=>R6,PhilippinePeso:()=>q6,Phone:()=>W6,PhoneCall:()=>$6,PhoneForwarded:()=>U6,PhoneIncoming:()=>O6,PhoneMissed:()=>E6,PhoneOff:()=>I6,PhoneOutgoing:()=>G6,Pi:()=>Z6,PiSquare:()=>O1,Piano:()=>N6,Pickaxe:()=>X6,PictureInPicture:()=>j6,PictureInPicture2:()=>K6,PieChart:()=>Ga,PiggyBank:()=>Q6,Pilcrow:()=>Y6,PilcrowLeft:()=>J6,PilcrowRight:()=>a8,PilcrowSquare:()=>E1,Pill:()=>e8,PillBottle:()=>t8,Pin:()=>o8,PinOff:()=>r8,Pipette:()=>d8,Pizza:()=>s8,Plane:()=>h8,PlaneLanding:()=>l8,PlaneTakeoff:()=>p8,Play:()=>f8,PlayCircle:()=>ut,PlaySquare:()=>I1,Plug:()=>n8,Plug2:()=>i8,PlugZap:()=>Ge,PlugZap2:()=>Ge,Plus:()=>c8,PlusCircle:()=>xt,PlusSquare:()=>G1,PocketKnife:()=>u8,Podcast:()=>m8,Pointer:()=>M8,PointerOff:()=>x8,Popcorn:()=>v8,Popsicle:()=>g8,PoundSterling:()=>y8,Power:()=>C8,PowerCircle:()=>mt,PowerOff:()=>b8,PowerSquare:()=>W1,Presentation:()=>w8,Printer:()=>k8,PrinterCheck:()=>S8,PrinterX:()=>A8,Projector:()=>H8,Proportions:()=>V8,Puzzle:()=>P8,Pyramid:()=>L8,QrCode:()=>D8,Quote:()=>B8,Rabbit:()=>_8,Radar:()=>T8,Radiation:()=>z8,Radical:()=>R8,Radio:()=>U8,RadioOff:()=>F8,RadioReceiver:()=>q8,RadioTower:()=>$8,Radius:()=>O8,Rainbow:()=>E8,Rat:()=>I8,Ratio:()=>W8,Receipt:()=>J8,ReceiptCent:()=>G8,ReceiptEuro:()=>Z8,ReceiptIndianRupee:()=>X8,ReceiptJapaneseYen:()=>N8,ReceiptPoundSterling:()=>K8,ReceiptRussianRuble:()=>j8,ReceiptSwissFranc:()=>Q8,ReceiptText:()=>Y8,ReceiptTurkishLira:()=>a7,RectangleCircle:()=>t7,RectangleEllipsis:()=>We,RectangleGoggles:()=>e7,RectangleHorizontal:()=>r7,RectangleVertical:()=>o7,Recycle:()=>d7,Redo:()=>p7,Redo2:()=>s7,RedoDot:()=>l7,RefreshCcw:()=>f7,RefreshCcwDot:()=>h7,RefreshCw:()=>n7,RefreshCwOff:()=>i7,Refrigerator:()=>c7,Regex:()=>u7,RemoveFormatting:()=>x7,Repeat:()=>g7,Repeat1:()=>m7,Repeat2:()=>M7,RepeatOff:()=>v7,Replace:()=>b7,ReplaceAll:()=>y7,Reply:()=>C7,ReplyAll:()=>S7,Rewind:()=>w7,Ribbon:()=>A7,Road:()=>k7,Rocket:()=>H7,RockingChair:()=>V7,RollerCoaster:()=>L7,Rose:()=>P7,Rotate3D:()=>Ze,Rotate3d:()=>Ze,RotateCcw:()=>_7,RotateCcwKey:()=>B7,RotateCcwSquare:()=>D7,RotateCw:()=>z7,RotateCwSquare:()=>T7,Route:()=>R7,RouteOff:()=>F7,Router:()=>q7,Rows:()=>Ne,Rows2:()=>Ne,Rows3:()=>Xe,Rows4:()=>$7,Rss:()=>U7,Ruler:()=>E7,RulerDimensionLine:()=>O7,RussianRuble:()=>I7,Sailboat:()=>G7,Salad:()=>W7,Sandwich:()=>Z7,Satellite:()=>X7,SatelliteDish:()=>N7,SaudiRiyal:()=>K7,Save:()=>J7,SaveAll:()=>j7,SaveOff:()=>Q7,Scale:()=>Y7,Scale3D:()=>Ke,Scale3d:()=>Ke,Scaling:()=>aM,Scan:()=>hM,ScanBarcode:()=>tM,ScanEye:()=>eM,ScanFace:()=>rM,ScanHeart:()=>oM,ScanLine:()=>dM,ScanQrCode:()=>sM,ScanSearch:()=>lM,ScanText:()=>pM,ScatterChart:()=>Wa,School:()=>fM,School2:()=>i2,Scissors:()=>nM,ScissorsLineDashed:()=>iM,ScissorsSquare:()=>N1,ScissorsSquareDashedBottom:()=>x1,Scooter:()=>cM,ScreenShare:()=>xM,ScreenShareOff:()=>uM,Scroll:()=>MM,ScrollText:()=>mM,Search:()=>wM,SearchAlert:()=>vM,SearchCheck:()=>gM,SearchCode:()=>yM,SearchSlash:()=>bM,SearchX:()=>CM,Section:()=>SM,Send:()=>kM,SendHorizonal:()=>je,SendHorizontal:()=>je,SendToBack:()=>AM,SeparatorHorizontal:()=>HM,SeparatorVertical:()=>VM,Server:()=>DM,ServerCog:()=>LM,ServerCrash:()=>PM,ServerOff:()=>BM,Settings:()=>TM,Settings2:()=>_M,Shapes:()=>zM,Share:()=>RM,Share2:()=>FM,Sheet:()=>qM,Shell:()=>$M,ShelvingUnit:()=>UM,Shield:()=>YM,ShieldAlert:()=>EM,ShieldBan:()=>OM,ShieldCheck:()=>IM,ShieldClose:()=>Je,ShieldCog:()=>WM,ShieldCogCorner:()=>GM,ShieldEllipsis:()=>ZM,ShieldHalf:()=>NM,ShieldMinus:()=>KM,ShieldOff:()=>XM,ShieldPlus:()=>jM,ShieldQuestion:()=>Qe,ShieldQuestionMark:()=>Qe,ShieldUser:()=>QM,ShieldX:()=>Je,Ship:()=>a9,ShipWheel:()=>JM,Shirt:()=>t9,ShoppingBag:()=>e9,ShoppingBasket:()=>o9,ShoppingCart:()=>r9,Shovel:()=>d9,ShowerHead:()=>s9,Shredder:()=>p9,Shrimp:()=>l9,Shrink:()=>h9,Shrub:()=>f9,Shuffle:()=>i9,Sidebar:()=>qe,SidebarClose:()=>ze,SidebarOpen:()=>Re,Sigma:()=>n9,SigmaSquare:()=>Z1,Signal:()=>M9,SignalHigh:()=>c9,SignalLow:()=>u9,SignalMedium:()=>x9,SignalZero:()=>m9,Signature:()=>v9,Signpost:()=>y9,SignpostBig:()=>g9,Siren:()=>b9,SkipBack:()=>C9,SkipForward:()=>w9,Skull:()=>S9,Slash:()=>A9,SlashSquare:()=>X1,Slice:()=>k9,Sliders:()=>Ye,SlidersHorizontal:()=>H9,SlidersVertical:()=>Ye,Smartphone:()=>P9,SmartphoneCharging:()=>V9,SmartphoneNfc:()=>L9,Smile:()=>D9,SmilePlus:()=>B9,Snail:()=>_9,Snowflake:()=>T9,SoapDispenserDroplet:()=>z9,Sofa:()=>F9,SolarPanel:()=>R9,SortAsc:()=>wa,SortDesc:()=>ya,Soup:()=>q9,Space:()=>$9,Spade:()=>U9,Sparkle:()=>O9,Sparkles:()=>a1,Speaker:()=>E9,Speech:()=>I9,SpellCheck:()=>G9,SpellCheck2:()=>W9,Spline:()=>N9,SplinePointer:()=>Z9,Split:()=>X9,SplitSquareHorizontal:()=>K1,SplitSquareVertical:()=>j1,Spool:()=>K9,SportShoe:()=>j9,Spotlight:()=>Q9,SprayCan:()=>J9,Sprout:()=>Y9,Square:()=>nv,SquareActivity:()=>t1,SquareArrowDown:()=>o1,SquareArrowDownLeft:()=>e1,SquareArrowDownRight:()=>r1,SquareArrowLeft:()=>s1,SquareArrowOutDownLeft:()=>d1,SquareArrowOutDownRight:()=>l1,SquareArrowOutUpLeft:()=>h1,SquareArrowOutUpRight:()=>p1,SquareArrowRight:()=>f1,SquareArrowRightEnter:()=>av,SquareArrowRightExit:()=>tv,SquareArrowUp:()=>c1,SquareArrowUpLeft:()=>i1,SquareArrowUpRight:()=>n1,SquareAsterisk:()=>u1,SquareBottomDashedScissors:()=>x1,SquareCenterlineDashedHorizontal:()=>m1,SquareCenterlineDashedVertical:()=>M1,SquareChartGantt:()=>Y,SquareCheck:()=>g1,SquareCheckBig:()=>v1,SquareChevronDown:()=>y1,SquareChevronLeft:()=>b1,SquareChevronRight:()=>C1,SquareChevronUp:()=>w1,SquareCode:()=>S1,SquareDashed:()=>V1,SquareDashedBottom:()=>rv,SquareDashedBottomCode:()=>ev,SquareDashedKanban:()=>A1,SquareDashedMousePointer:()=>k1,SquareDashedText:()=>aa,SquareDashedTopSolid:()=>ov,SquareDivide:()=>H1,SquareDot:()=>L1,SquareEqual:()=>P1,SquareFunction:()=>B1,SquareGanttChart:()=>Y,SquareKanban:()=>T1,SquareLibrary:()=>_1,SquareM:()=>D1,SquareMenu:()=>F1,SquareMinus:()=>z1,SquareMousePointer:()=>R1,SquareParking:()=>q1,SquareParkingOff:()=>$1,SquarePause:()=>dv,SquarePen:()=>F,SquarePercent:()=>U1,SquarePi:()=>O1,SquarePilcrow:()=>E1,SquarePlay:()=>I1,SquarePlus:()=>G1,SquarePower:()=>W1,SquareRadical:()=>sv,SquareRoundCorner:()=>lv,SquareScissors:()=>N1,SquareSigma:()=>Z1,SquareSlash:()=>X1,SquareSplitHorizontal:()=>K1,SquareSplitVertical:()=>j1,SquareSquare:()=>pv,SquareStack:()=>fv,SquareStar:()=>hv,SquareStop:()=>iv,SquareTerminal:()=>Q1,SquareUser:()=>Y1,SquareUserRound:()=>J1,SquareX:()=>a2,SquaresExclude:()=>uv,SquaresIntersect:()=>cv,SquaresSubtract:()=>mv,SquaresUnite:()=>xv,Squircle:()=>vv,SquircleDashed:()=>Mv,Squirrel:()=>gv,Stamp:()=>yv,Star:()=>wv,StarHalf:()=>bv,StarOff:()=>Cv,Stars:()=>a1,StepBack:()=>Sv,StepForward:()=>Av,Stethoscope:()=>kv,Sticker:()=>Hv,StickyNote:()=>_v,StickyNoteCheck:()=>Vv,StickyNoteMinus:()=>Lv,StickyNoteOff:()=>Bv,StickyNotePlus:()=>Pv,StickyNoteX:()=>Dv,StickyNotes:()=>Tv,Stone:()=>zv,StopCircle:()=>gt,Store:()=>Fv,StretchHorizontal:()=>Rv,StretchVertical:()=>qv,Strikethrough:()=>$v,Subscript:()=>Uv,Subtitles:()=>Da,Sun:()=>Wv,SunDim:()=>Ov,SunMedium:()=>Ev,SunMoon:()=>Iv,SunSnow:()=>Gv,Sunrise:()=>Zv,Sunset:()=>Xv,Superscript:()=>Nv,SwatchBook:()=>Kv,SwissFranc:()=>jv,SwitchCamera:()=>Qv,Sword:()=>Jv,Swords:()=>Yv,Syringe:()=>ag,Table:()=>pg,Table2:()=>tg,TableCellsMerge:()=>eg,TableCellsSplit:()=>rg,TableColumnsSplit:()=>og,TableConfig:()=>X,TableOfContents:()=>dg,TableProperties:()=>sg,TableRowsSplit:()=>lg,Tablet:()=>fg,TabletSmartphone:()=>hg,Tablets:()=>ig,Tag:()=>ng,Tags:()=>cg,Tally1:()=>xg,Tally2:()=>ug,Tally3:()=>mg,Tally4:()=>Mg,Tally5:()=>vg,Tangent:()=>gg,Target:()=>yg,Telescope:()=>Cg,Tent:()=>wg,TentTree:()=>bg,Terminal:()=>Sg,TerminalSquare:()=>Q1,TestTube:()=>Ag,TestTube2:()=>t2,TestTubeDiagonal:()=>t2,TestTubes:()=>kg,Text:()=>ta,TextAlignCenter:()=>r2,TextAlignEnd:()=>e2,TextAlignJustify:()=>o2,TextAlignStart:()=>ta,TextCursor:()=>Vg,TextCursorInput:()=>Hg,TextInitial:()=>d2,TextQuote:()=>Lg,TextSearch:()=>Pg,TextSelect:()=>aa,TextSelection:()=>aa,TextWrap:()=>s2,Theater:()=>Bg,Thermometer:()=>Tg,ThermometerSnowflake:()=>Dg,ThermometerSun:()=>_g,ThumbsDown:()=>zg,ThumbsUp:()=>Fg,Ticket:()=>Ig,TicketCheck:()=>Rg,TicketMinus:()=>qg,TicketPercent:()=>$g,TicketPlus:()=>Ug,TicketSlash:()=>Og,TicketX:()=>Eg,Tickets:()=>Wg,TicketsPlane:()=>Gg,Timeline:()=>Zg,Timer:()=>Xg,TimerOff:()=>Ng,TimerReset:()=>Kg,ToggleLeft:()=>jg,ToggleRight:()=>Qg,Toilet:()=>Jg,ToolCase:()=>Yg,Toolbox:()=>ay,Tornado:()=>ey,Torus:()=>ty,Touchpad:()=>oy,TouchpadOff:()=>ry,TowelRack:()=>dy,TowerControl:()=>ly,ToyBrick:()=>py,Tractor:()=>sy,TrafficCone:()=>hy,Train:()=>l2,TrainFront:()=>iy,TrainFrontTunnel:()=>fy,TrainTrack:()=>ny,TramFront:()=>l2,Transgender:()=>uy,Trash:()=>xy,Trash2:()=>cy,TreeDeciduous:()=>my,TreePalm:()=>p2,TreePine:()=>My,Trees:()=>vy,TrendingDown:()=>gy,TrendingUp:()=>by,TrendingUpDown:()=>yy,Triangle:()=>Sy,TriangleAlert:()=>h2,TriangleDashed:()=>Cy,TriangleRight:()=>wy,Trophy:()=>Ay,Truck:()=>Hy,TruckElectric:()=>ky,TurkishLira:()=>Vy,Turntable:()=>Ly,Turtle:()=>Py,Tv:()=>Dy,Tv2:()=>f2,TvMinimal:()=>f2,TvMinimalPlay:()=>By,Type:()=>Ty,TypeOutline:()=>_y,Umbrella:()=>Fy,UmbrellaOff:()=>zy,Underline:()=>Ry,Undo:()=>Uy,Undo2:()=>qy,UndoDot:()=>$y,UnfoldHorizontal:()=>Oy,UnfoldVertical:()=>Ey,Ungroup:()=>Iy,University:()=>i2,Unlink:()=>Wy,Unlink2:()=>Gy,Unlock:()=>Se,UnlockKeyhole:()=>we,Unplug:()=>Zy,Upload:()=>Ny,UploadCloud:()=>At,Usb:()=>Xy,User:()=>pb,User2:()=>M2,UserCheck:()=>Ky,UserCheck2:()=>n2,UserCircle:()=>bt,UserCircle2:()=>vt,UserCog:()=>jy,UserCog2:()=>c2,UserKey:()=>Qy,UserLock:()=>Yy,UserMinus:()=>Jy,UserMinus2:()=>u2,UserPen:()=>ab,UserPlus:()=>tb,UserPlus2:()=>x2,UserRound:()=>M2,UserRoundCheck:()=>n2,UserRoundCog:()=>c2,UserRoundKey:()=>eb,UserRoundMinus:()=>u2,UserRoundPen:()=>rb,UserRoundPlus:()=>x2,UserRoundSearch:()=>ob,UserRoundX:()=>m2,UserSearch:()=>db,UserSquare:()=>Y1,UserSquare2:()=>J1,UserStar:()=>sb,UserX:()=>lb,UserX2:()=>m2,Users:()=>hb,Users2:()=>v2,UsersRound:()=>v2,Utensils:()=>y2,UtensilsCrossed:()=>g2,UtilityPole:()=>fb,Van:()=>ib,Variable:()=>nb,Vault:()=>mb,VectorSquare:()=>cb,Vegan:()=>ub,VenetianMask:()=>xb,Venus:()=>gb,VenusAndMars:()=>Mb,Verified:()=>ka,Vibrate:()=>yb,VibrateOff:()=>vb,Video:()=>Cb,VideoOff:()=>bb,Videotape:()=>wb,View:()=>Sb,Voicemail:()=>Ab,Volleyball:()=>Hb,Volume:()=>Bb,Volume1:()=>kb,Volume2:()=>Lb,VolumeOff:()=>Vb,VolumeX:()=>Pb,Vote:()=>Db,Wallet:()=>Tb,Wallet2:()=>b2,WalletCards:()=>_b,WalletMinimal:()=>b2,Wallpaper:()=>zb,Wand:()=>Fb,Wand2:()=>C2,WandSparkles:()=>C2,Warehouse:()=>Rb,WashingMachine:()=>qb,Watch:()=>$b,Waves:()=>w2,WavesArrowDown:()=>Ob,WavesArrowUp:()=>Ub,WavesHorizontal:()=>w2,WavesLadder:()=>Eb,WavesVertical:()=>Ib,Waypoints:()=>Gb,Webcam:()=>Wb,Webhook:()=>Nb,WebhookOff:()=>Zb,Weight:()=>Kb,WeightTilde:()=>Xb,Wheat:()=>Qb,WheatOff:()=>jb,WholeWord:()=>aC,Wifi:()=>sC,WifiCog:()=>Jb,WifiHigh:()=>Yb,WifiLow:()=>tC,WifiOff:()=>eC,WifiPen:()=>rC,WifiSync:()=>oC,WifiZero:()=>dC,Wind:()=>pC,WindArrowDown:()=>lC,Wine:()=>fC,WineOff:()=>hC,Workflow:()=>iC,Worm:()=>nC,WrapText:()=>s2,Wrench:()=>cC,X:()=>xC,XCircle:()=>yt,XLineTop:()=>uC,XOctagon:()=>De,XSquare:()=>a2,Zap:()=>MC,ZapOff:()=>mC,ZodiacAquarius:()=>vC,ZodiacAries:()=>gC,ZodiacCancer:()=>yC,ZodiacCapricorn:()=>bC,ZodiacGemini:()=>CC,ZodiacLeo:()=>wC,ZodiacLibra:()=>SC,ZodiacOphiuchus:()=>AC,ZodiacPisces:()=>kC,ZodiacSagittarius:()=>HC,ZodiacScorpio:()=>VC,ZodiacTaurus:()=>LC,ZodiacVirgo:()=>PC,ZoomIn:()=>BC,ZoomOut:()=>DC});var hr=[["path",{d:"m14 12 4 4 4-4"}],["path",{d:"M18 16V7"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];var fr=[["path",{d:"m14 11 4-4 4 4"}],["path",{d:"M18 16V7"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];var ir=[["path",{d:"m15 16 2.536-7.328a1.02 1.02 1 0 1 1.928 0L22 16"}],["path",{d:"M15.697 14h5.606"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];var nr=[["circle",{cx:"16",cy:"4",r:"1"}],["path",{d:"m18 19 1-7-6 1"}],["path",{d:"m5 8 3-3 5.5 3-2.36 3.5"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6"}],["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6"}]];var cr=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];var ur=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];var xr=[["path",{d:"M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"}],["path",{d:"m12 15 5 6H7Z"}]];var ma=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}],["path",{d:"m9 13 2 2 4-4"}]];var Ma=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}],["path",{d:"M9 13h6"}]];var va=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}],["path",{d:"M12 10v6"}],["path",{d:"M9 13h6"}]];var mr=[["path",{d:"M6.87 6.87a8 8 0 1 0 11.26 11.26"}],["path",{d:"M19.9 14.25a8 8 0 0 0-9.15-9.15"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.26 18.67 4 21"}],["path",{d:"m2 2 20 20"}],["path",{d:"M4 4 2 6"}]];var Mr=[["circle",{cx:"12",cy:"13",r:"8"}],["path",{d:"M12 9v4l2 2"}],["path",{d:"M5 3 2 6"}],["path",{d:"m22 6-3-3"}],["path",{d:"M6.38 18.7 4 21"}],["path",{d:"M17.64 18.67 20 21"}]];var vr=[["path",{d:"M11 21c0-2.5 2-2.5 2-5"}],["path",{d:"M16 21c0-2.5 2-2.5 2-5"}],["path",{d:"m19 8-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8"}],["path",{d:"M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z"}],["path",{d:"M6 21c0-2.5 2-2.5 2-5"}]];var gr=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["polyline",{points:"11 3 11 11 14 8 17 11 17 3"}]];var yr=[["path",{d:"M2 12h20"}],["path",{d:"M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4"}],["path",{d:"M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4"}],["path",{d:"M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1"}],["path",{d:"M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1"}]];var br=[["path",{d:"M12 2v20"}],["path",{d:"M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4"}],["path",{d:"M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4"}],["path",{d:"M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1"}],["path",{d:"M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1"}]];var Cr=[["rect",{width:"6",height:"16",x:"4",y:"2",rx:"2"}],["rect",{width:"6",height:"9",x:"14",y:"9",rx:"2"}],["path",{d:"M22 22H2"}]];var wr=[["rect",{width:"16",height:"6",x:"2",y:"4",rx:"2"}],["rect",{width:"9",height:"6",x:"9",y:"14",rx:"2"}],["path",{d:"M22 22V2"}]];var Sr=[["rect",{width:"6",height:"14",x:"4",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"14",y:"7",rx:"2"}],["path",{d:"M17 22v-5"}],["path",{d:"M17 7V2"}],["path",{d:"M7 22v-3"}],["path",{d:"M7 5V2"}]];var Ar=[["rect",{width:"6",height:"14",x:"4",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"14",y:"7",rx:"2"}],["path",{d:"M10 2v20"}],["path",{d:"M20 2v20"}]];var kr=[["rect",{width:"6",height:"14",x:"4",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"14",y:"7",rx:"2"}],["path",{d:"M4 2v20"}],["path",{d:"M14 2v20"}]];var Hr=[["rect",{width:"6",height:"14",x:"2",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"16",y:"7",rx:"2"}],["path",{d:"M12 2v20"}]];var Vr=[["rect",{width:"6",height:"14",x:"2",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"12",y:"7",rx:"2"}],["path",{d:"M22 2v20"}]];var Lr=[["rect",{width:"6",height:"14",x:"6",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"16",y:"7",rx:"2"}],["path",{d:"M2 2v20"}]];var Pr=[["rect",{width:"6",height:"14",x:"3",y:"5",rx:"2"}],["rect",{width:"6",height:"10",x:"15",y:"7",rx:"2"}],["path",{d:"M3 2v20"}],["path",{d:"M21 2v20"}]];var Br=[["rect",{width:"6",height:"10",x:"9",y:"7",rx:"2"}],["path",{d:"M4 22V2"}],["path",{d:"M20 22V2"}]];var Dr=[["rect",{width:"9",height:"6",x:"6",y:"14",rx:"2"}],["rect",{width:"16",height:"6",x:"6",y:"4",rx:"2"}],["path",{d:"M2 2v20"}]];var _r=[["rect",{width:"6",height:"16",x:"4",y:"6",rx:"2"}],["rect",{width:"6",height:"9",x:"14",y:"6",rx:"2"}],["path",{d:"M22 2H2"}]];var Tr=[["path",{d:"M22 17h-3"}],["path",{d:"M22 7h-5"}],["path",{d:"M5 17H2"}],["path",{d:"M7 7H2"}],["rect",{x:"5",y:"14",width:"14",height:"6",rx:"2"}],["rect",{x:"7",y:"4",width:"10",height:"6",rx:"2"}]];var zr=[["rect",{width:"14",height:"6",x:"5",y:"14",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"4",rx:"2"}],["path",{d:"M2 20h20"}],["path",{d:"M2 10h20"}]];var Fr=[["rect",{width:"14",height:"6",x:"5",y:"14",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"4",rx:"2"}],["path",{d:"M2 14h20"}],["path",{d:"M2 4h20"}]];var Rr=[["rect",{width:"14",height:"6",x:"5",y:"16",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"2",rx:"2"}],["path",{d:"M2 12h20"}]];var qr=[["rect",{width:"14",height:"6",x:"5",y:"12",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"2",rx:"2"}],["path",{d:"M2 22h20"}]];var $r=[["rect",{width:"14",height:"6",x:"5",y:"16",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"6",rx:"2"}],["path",{d:"M2 2h20"}]];var Ur=[["rect",{width:"10",height:"6",x:"7",y:"9",rx:"2"}],["path",{d:"M22 20H2"}],["path",{d:"M22 4H2"}]];var Or=[["rect",{width:"14",height:"6",x:"5",y:"15",rx:"2"}],["rect",{width:"10",height:"6",x:"7",y:"3",rx:"2"}],["path",{d:"M2 21h20"}],["path",{d:"M2 3h20"}]];var Er=[["path",{d:"M16 12h3"}],["path",{d:"M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13"}]];var Ir=[["path",{d:"M10 10H6"}],["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14"}],["path",{d:"M8 8v4"}],["path",{d:"M9 18h6"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];var Gr=[["path",{d:"M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5"}],["path",{d:"M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5"}]];var Wr=[["path",{d:"M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8"}],["path",{d:"M10 5H8a2 2 0 0 0 0 4h.68"}],["path",{d:"M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8"}],["path",{d:"M14 5h2a2 2 0 0 1 0 4h-.68"}],["path",{d:"M18 22H6"}],["path",{d:"M9 2h6"}]];var Zr=[["path",{d:"M12 6v16"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1"}],["path",{d:"M9 11h6"}],["circle",{cx:"12",cy:"4",r:"2"}]];var Nr=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M16 16s-1.5-2-4-2-4 2-4 2"}],["path",{d:"M7.5 8 10 9"}],["path",{d:"m14 9 2.5-1"}],["path",{d:"M9 10h.01"}],["path",{d:"M15 10h.01"}]];var Xr=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 15h8"}],["path",{d:"M8 9h2"}],["path",{d:"M14 9h2"}]];var Kr=[["path",{d:"M2 12 7 2"}],["path",{d:"m7 12 5-10"}],["path",{d:"m12 12 5-10"}],["path",{d:"m17 12 5-10"}],["path",{d:"M4.5 7h15"}],["path",{d:"M12 16v6"}]];var jr=[["path",{d:"M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4"}],["path",{d:"M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z"}],["path",{d:"M9 12v5"}],["path",{d:"M15 12v5"}],["path",{d:"M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1"}]];var Qr=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];var Jr=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M6 8h.01"}],["path",{d:"M10 8h.01"}],["path",{d:"M14 8h.01"}]];var Yr=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];var ao=[["path",{d:"M12 6.528V3a1 1 0 0 1 1-1h0"}],["path",{d:"M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"}]];var to=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h2"}],["path",{d:"M20 8v11a2 2 0 0 1-2 2h-2"}],["path",{d:"m9 15 3-3 3 3"}],["path",{d:"M12 12v9"}]];var eo=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"m9.5 17 5-5"}],["path",{d:"m9.5 12 5 5"}]];var ro=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];var oo=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var so=[["path",{d:"M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z"}],["path",{d:"M9 4h6"}]];var lo=[["path",{d:"M9 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-7.086 7.086a1 1 0 0 1-1.414 0l-7.086-7.086a.707.707 0 0 1 .5-1.207H8a1 1 0 0 0 1-1z"}]];var po=[["path",{d:"M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z"}],["path",{d:"M20 9v6"}]];var ho=[["path",{d:"M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z"}]];var fo=[["path",{d:"M11 9a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M4 9v6"}]];var io=[["path",{d:"M13.207 19.793a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707z"}]];var no=[["path",{d:"M14 16a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-6.939-6.939a1.207 1.207 0 0 0-1.708 0l-6.94 6.94a.707.707 0 0 0 .5 1.206H8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1z"}],["path",{d:"M9 20h6"}]];var co=[["path",{d:"M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z"}]];var uo=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["rect",{x:"15",y:"4",width:"4",height:"6",ry:"2"}],["path",{d:"M17 20v-6h-2"}],["path",{d:"M15 20h4"}]];var xo=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M17 10V4h-2"}],["path",{d:"M15 10h4"}],["rect",{x:"15",y:"14",width:"4",height:"6",ry:"2"}]];var ga=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M20 8h-5"}],["path",{d:"M15 10V6.5a2.5 2.5 0 0 1 5 0V10"}],["path",{d:"M15 14h5l-5 6h5"}]];var mo=[["path",{d:"M19 3H5"}],["path",{d:"M12 21V7"}],["path",{d:"m6 15 6 6 6-6"}]];var Mo=[["path",{d:"M17 7 7 17"}],["path",{d:"M17 17H7V7"}]];var vo=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M11 4h4"}],["path",{d:"M11 8h7"}],["path",{d:"M11 12h10"}]];var go=[["path",{d:"M12 2v14"}],["path",{d:"m19 9-7 7-7-7"}],["circle",{cx:"12",cy:"21",r:"1"}]];var yo=[["path",{d:"m7 7 10 10"}],["path",{d:"M17 7v10H7"}]];var bo=[["path",{d:"M12 17V3"}],["path",{d:"m6 11 6 6 6-6"}],["path",{d:"M19 21H5"}]];var Co=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"m21 8-4-4-4 4"}],["path",{d:"M17 4v16"}]];var ya=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 20V4"}],["path",{d:"M11 4h10"}],["path",{d:"M11 8h7"}],["path",{d:"M11 12h4"}]];var ba=[["path",{d:"m3 16 4 4 4-4"}],["path",{d:"M7 4v16"}],["path",{d:"M15 4h5l-5 6h5"}],["path",{d:"M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"}],["path",{d:"M20 18h-5"}]];var wo=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var So=[["path",{d:"m9 6-6 6 6 6"}],["path",{d:"M3 12h14"}],["path",{d:"M21 19V5"}]];var Ao=[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]];var ko=[["path",{d:"M3 19V5"}],["path",{d:"m13 6-6 6 6 6"}],["path",{d:"M7 12h14"}]];var Ho=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Vo=[["path",{d:"M3 5v14"}],["path",{d:"M21 12H7"}],["path",{d:"m15 18 6-6-6-6"}]];var Lo=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];var Po=[["path",{d:"M17 12H3"}],["path",{d:"m11 18 6-6-6-6"}],["path",{d:"M21 5v14"}]];var Bo=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["rect",{x:"15",y:"4",width:"4",height:"6",ry:"2"}],["path",{d:"M17 20v-6h-2"}],["path",{d:"M15 20h4"}]];var Do=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M17 10V4h-2"}],["path",{d:"M15 10h4"}],["rect",{x:"15",y:"14",width:"4",height:"6",ry:"2"}]];var _o=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Ca=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M20 8h-5"}],["path",{d:"M15 10V6.5a2.5 2.5 0 0 1 5 0V10"}],["path",{d:"M15 14h5l-5 6h5"}]];var To=[["path",{d:"m21 16-4 4-4-4"}],["path",{d:"M17 20V4"}],["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}]];var zo=[["path",{d:"m5 9 7-7 7 7"}],["path",{d:"M12 16V2"}],["circle",{cx:"12",cy:"21",r:"1"}]];var Fo=[["path",{d:"m18 9-6-6-6 6"}],["path",{d:"M12 3v14"}],["path",{d:"M5 21h14"}]];var Ro=[["path",{d:"M7 17V7h10"}],["path",{d:"M17 17 7 7"}]];var wa=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M11 12h4"}],["path",{d:"M11 16h7"}],["path",{d:"M11 20h10"}]];var qo=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var $o=[["path",{d:"M5 3h14"}],["path",{d:"m18 13-6-6-6 6"}],["path",{d:"M12 7v14"}]];var Uo=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M11 12h10"}],["path",{d:"M11 16h7"}],["path",{d:"M11 20h4"}]];var Sa=[["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}],["path",{d:"M15 4h5l-5 6h5"}],["path",{d:"M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"}],["path",{d:"M20 18h-5"}]];var Oo=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var Eo=[["path",{d:"m4 6 3-3 3 3"}],["path",{d:"M7 17V3"}],["path",{d:"m14 6 3-3 3 3"}],["path",{d:"M17 17V3"}],["path",{d:"M4 21h16"}]];var Io=[["path",{d:"M12 6v12"}],["path",{d:"M17.196 9 6.804 15"}],["path",{d:"m6.804 9 10.392 6"}]];var Go=[["path",{d:"M12.983 21.186a1 1 0 0 1-1.966 0 10 10 0 0 0-8.203-8.203 1 1 0 0 1 0-1.966 10 10 0 0 0 8.203-8.203 1 1 0 0 1 1.966 0 10 10 0 0 0 8.203 8.203 1 1 0 0 1 0 1.966 10 10 0 0 0-8.203 8.203"}]];var Wo=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"}]];var Zo=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];var No=[["path",{d:"M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"}]];var Xo=[["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"}]];var Ko=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];var jo=[["path",{d:"m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9"}],["path",{d:"M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z"}]];var Aa=[["path",{d:"M13.5 10.5 15 9"}],["path",{d:"M4 4v15a1 1 0 0 0 1 1h15"}],["path",{d:"M4.293 19.707 6 18"}],["path",{d:"m9 15 1.5-1.5"}]];var Qo=[["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"}],["path",{d:"M15 12h.01"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"}],["path",{d:"M9 12h.01"}]];var Jo=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];var Yo=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M12 7v10"}],["path",{d:"M15.4 10a4 4 0 1 0 0 4"}]];var a0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];var ka=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"m9 12 2 2 4-4"}]];var t0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"}],["path",{d:"M12 18V6"}]];var e0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M7 12h5"}],["path",{d:"M15 9.4a4 4 0 1 0 0 5.2"}]];var r0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M8 8h8"}],["path",{d:"M8 12h8"}],["path",{d:"m13 17-5-1h1a4 4 0 0 0 0-8"}]];var o0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"12",x2:"12",y1:"16",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"8",y2:"8"}]];var d0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"m9 8 3 3v7"}],["path",{d:"m12 11 3-3"}],["path",{d:"M9 12h6"}],["path",{d:"M9 16h6"}]];var s0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];var l0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"m15 9-6 6"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 15h.01"}]];var p0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"12",x2:"12",y1:"8",y2:"16"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];var h0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M8 12h4"}],["path",{d:"M10 16V9.5a2.5 2.5 0 0 1 5 0"}],["path",{d:"M8 16h7"}]];var Ha=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["line",{x1:"12",x2:"12.01",y1:"17",y2:"17"}]];var f0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M9 16h5"}],["path",{d:"M9 12h5a2 2 0 1 0 0-4h-3v9"}]];var i0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["path",{d:"M11 17V8h4"}],["path",{d:"M11 12h3"}],["path",{d:"M9 16h4"}]];var n0=[["path",{d:"M11 7v10a5 5 0 0 0 5-5"}],["path",{d:"m15 8-6 3"}],["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"}]];var c0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}],["line",{x1:"15",x2:"9",y1:"9",y2:"15"}],["line",{x1:"9",x2:"15",y1:"9",y2:"15"}]];var u0=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}]];var x0=[["path",{d:"M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2"}],["path",{d:"M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10"}],["rect",{width:"13",height:"8",x:"8",y:"6",rx:"1"}],["circle",{cx:"18",cy:"20",r:"2"}],["circle",{cx:"9",cy:"20",r:"2"}]];var m0=[["path",{d:"M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1"}],["path",{d:"M12 6a2 2 0 0 1 2 2"}],["path",{d:"M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0"}]];var M0=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M4.929 4.929 19.07 19.071"}]];var v0=[["path",{d:"M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5"}],["path",{d:"M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z"}]];var g0=[["path",{d:"M10 10.01h.01"}],["path",{d:"M10 14.01h.01"}],["path",{d:"M14 10.01h.01"}],["path",{d:"M14 14.01h.01"}],["path",{d:"M18 6v12"}],["path",{d:"M6 6v12"}],["rect",{x:"2",y:"6",width:"20",height:"12",rx:"2"}]];var y0=[["path",{d:"M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"}],["path",{d:"m16 19 3 3 3-3"}],["path",{d:"M18 12h.01"}],["path",{d:"M19 16v6"}],["path",{d:"M6 12h.01"}],["circle",{cx:"12",cy:"12",r:"2"}]];var b0=[["path",{d:"M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"}],["path",{d:"M18 12h.01"}],["path",{d:"M19 22v-6"}],["path",{d:"m22 19-3-3-3 3"}],["path",{d:"M6 12h.01"}],["circle",{cx:"12",cy:"12",r:"2"}]];var C0=[["path",{d:"M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5"}],["path",{d:"m17 17 5 5"}],["path",{d:"M18 12h.01"}],["path",{d:"m22 17-5 5"}],["path",{d:"M6 12h.01"}],["circle",{cx:"12",cy:"12",r:"2"}]];var w0=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M6 12h.01M18 12h.01"}]];var S0=[["path",{d:"M3 5v14"}],["path",{d:"M8 5v14"}],["path",{d:"M12 5v14"}],["path",{d:"M17 5v14"}],["path",{d:"M21 5v14"}]];var A0=[["path",{d:"M10 3a41 41 0 0 0 0 18"}],["path",{d:"M14 3a41 41 0 0 1 0 18"}],["path",{d:"M17 3a2 2 0 0 1 1.68.92 15.25 15.25 0 0 1 0 16.16A2 2 0 0 1 17 21H7a2 2 0 0 1-1.68-.92 15.25 15.25 0 0 1 0-16.16A2 2 0 0 1 7 3z"}],["path",{d:"M3.84 17h16.32"}],["path",{d:"M3.84 7h16.32"}]];var k0=[["path",{d:"M4 20h16"}],["path",{d:"m6 16 6-12 6 12"}],["path",{d:"M8 12h8"}]];var H0=[["path",{d:"M10 4 8 6"}],["path",{d:"M17 19v2"}],["path",{d:"M2 12h20"}],["path",{d:"M7 19v2"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"}]];var V0=[["path",{d:"M10 10v4"}],["path",{d:"M14 10v4"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 10v4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];var L0=[["path",{d:"m11 7-3 5h4l-3 5"}],["path",{d:"M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935"}],["path",{d:"M22 14v-4"}],["path",{d:"M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936"}]];var P0=[["path",{d:"M22 14v-4"}],["path",{d:"M6 14v-4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];var B0=[["path",{d:"M10 14v-4"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 14v-4"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];var D0=[["path",{d:"M10 9v6"}],["path",{d:"M12.543 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3.605"}],["path",{d:"M22 14v-4"}],["path",{d:"M7 12h6"}],["path",{d:"M7.606 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.606"}]];var _0=[["path",{d:"M10 17h.01"}],["path",{d:"M10 7v6"}],["path",{d:"M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"}],["path",{d:"M22 14v-4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}]];var T0=[["path",{d:"M 22 14 L 22 10"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2"}]];var z0=[["path",{d:"M4.5 3h15"}],["path",{d:"M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"}],["path",{d:"M6 14h12"}]];var F0=[["path",{d:"M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1"}],["path",{d:"M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66"}],["path",{d:"M5.341 10.62a4 4 0 0 0 6.487 1.208M10.62 5.341a4.015 4.015 0 0 1 2.039 2.04"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var R0=[["path",{d:"M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z"}],["path",{d:"M5.341 10.62a4 4 0 1 0 5.279-5.28"}]];var q0=[["path",{d:"M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8"}],["path",{d:"M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}],["path",{d:"M3 18h18"}]];var $0=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];var U0=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];var O0=[["path",{d:"M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3"}],["path",{d:"m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"}],["circle",{cx:"12.5",cy:"8.5",r:"2.5"}]];var E0=[["path",{d:"M13 13v5"}],["path",{d:"M17 11.47V8"}],["path",{d:"M17 11h1a3 3 0 0 1 2.745 4.211"}],["path",{d:"m2 2 20 20"}],["path",{d:"M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3"}],["path",{d:"M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268"}],["path",{d:"M8.727 3.204C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.149 3.149 0 0 0-.842.12"}],["path",{d:"M9 14.6V18"}]];var I0=[["path",{d:"M11.771 6.109a2.5 2.5 0 0 1 3.12 3.12"}],["path",{d:"M17.852 12.185a6.5 6.5 0 0 0-9.035-9.04"}],["path",{d:"M18.013 18.013C15.029 20.349 10.831 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"}],["path",{d:"m18.5 6 2.19 4.5a6.48 6.48 0 0 1-.139 4.393"}],["path",{d:"m2 2 20 20"}],["path",{d:"M6.355 6.37a7 7 0 0 0-.075.23c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c3.356 0 6.993-1.267 9.85-3.151"}]];var G0=[["path",{d:"M17 11h1a3 3 0 0 1 0 6h-1"}],["path",{d:"M9 12v6"}],["path",{d:"M13 12v6"}],["path",{d:"M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"}],["path",{d:"M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"}]];var W0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"m15 8 2 2 4-4"}],["path",{d:"M16.8607 4.4824A6 6 0 0 0 6 8C6 12.499 4.589 13.956 3.262 15.326"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17H20A1 1 0 0 0 20.74 15.327C20.209 14.779 19.665 14.218 19.203 13.454"}]];var Z0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348"}],["circle",{cx:"18",cy:"5",r:"3"}]];var N0=[["path",{d:"M18.518 17.347A7 7 0 0 1 14 19"}],["path",{d:"M18.8 4A11 11 0 0 1 20 9"}],["path",{d:"M9 9h.01"}],["circle",{cx:"20",cy:"16",r:"2"}],["circle",{cx:"9",cy:"9",r:"7"}],["rect",{x:"4",y:"16",width:"10",height:"6",rx:"2"}]];var X0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M15 8h6"}],["path",{d:"M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12"}]];var K0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05"}]];var j0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M15 8h6"}],["path",{d:"M18 5v6"}],["path",{d:"M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332"}]];var Q0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8"}]];var J0=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];var Va=[["rect",{width:"13",height:"7",x:"3",y:"3",rx:"1"}],["path",{d:"m22 15-3-3 3-3"}],["rect",{width:"13",height:"7",x:"3",y:"14",rx:"1"}]];var La=[["rect",{width:"13",height:"7",x:"8",y:"3",rx:"1"}],["path",{d:"m2 9 3 3-3 3"}],["rect",{width:"13",height:"7",x:"8",y:"14",rx:"1"}]];var Y0=[["rect",{width:"7",height:"13",x:"3",y:"3",rx:"1"}],["path",{d:"m9 22 3-3 3 3"}],["rect",{width:"7",height:"13",x:"14",y:"3",rx:"1"}]];var ad=[["path",{d:"M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1"}],["path",{d:"M15 14a5 5 0 0 0-7.584 2"}],["path",{d:"M9.964 6.825C8.019 7.977 9.5 13 8 15"}]];var td=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];var ed=[["rect",{width:"7",height:"13",x:"3",y:"8",rx:"1"}],["path",{d:"m15 2-3 3-3-3"}],["rect",{width:"7",height:"13",x:"14",y:"8",rx:"1"}]];var rd=[["rect",{x:"14",y:"14",width:"4",height:"6",rx:"2"}],["rect",{x:"6",y:"4",width:"4",height:"6",rx:"2"}],["path",{d:"M6 20h4"}],["path",{d:"M14 10h4"}],["path",{d:"M6 14h2v6"}],["path",{d:"M14 4h2v6"}]];var od=[["path",{d:"M10 10h4"}],["path",{d:"M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"}],["path",{d:"M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"}],["path",{d:"M 22 16 L 2 16"}],["path",{d:"M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"}],["path",{d:"M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"}]];var dd=[["circle",{cx:"12",cy:"11.9",r:"2"}],["path",{d:"M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6"}],["path",{d:"m8.9 10.1 1.4.8"}],["path",{d:"M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5"}],["path",{d:"m15.1 10.1-1.4.8"}],["path",{d:"M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2"}],["path",{d:"M12 13.9v1.6"}],["path",{d:"M13.5 5.4c-1-.2-2-.2-3 0"}],["path",{d:"M17 16.4c.7-.7 1.2-1.6 1.5-2.5"}],["path",{d:"M5.5 13.9c.3.9.8 1.8 1.5 2.5"}]];var sd=[["path",{d:"M16 7h.01"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"}],["path",{d:"m20 7 2 .5-2 .5"}],["path",{d:"M10 18v3"}],["path",{d:"M14 17.75V21"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61"}]];var ld=[["path",{d:"M12 18v4"}],["path",{d:"m17 18 1.956-11.468"}],["path",{d:"m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8"}],["path",{d:"M4 18h16"}],["path",{d:"M7 18 5.044 6.532"}],["circle",{cx:"12",cy:"10",r:"2"}]];var pd=[["path",{d:"M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727"}]];var hd=[["circle",{cx:"9",cy:"9",r:"7"}],["circle",{cx:"15",cy:"15",r:"7"}]];var fd=[["path",{d:"M8 14a2 2 0 0 0-1.963 1.615l-1.018 5.193A1 1 0 0 0 6 22h12a1 1 0 0 0 .981-1.192l-1.018-5.193A2 2 0 0 0 16 14z"}],["path",{d:"m17 2-1 12"}],["path",{d:"M8.006 14 7 2"}],["path",{d:"M7.565 8.787A5 5 0 0 0 12 8a5 5 0 0 1 4.56-.75"}],["path",{d:"M19 2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5"}],["path",{d:"M12 18h.01"}]];var id=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];var nd=[["path",{d:"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"}],["rect",{x:"14",y:"2",width:"8",height:"8",rx:"1"}]];var cd=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}],["line",{x1:"18",x2:"21",y1:"12",y2:"12"}],["line",{x1:"3",x2:"6",y1:"12",y2:"12"}]];var ud=[["path",{d:"m17 17-5 5V12l-5 5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M14.5 9.5 17 7l-5-5v4.5"}]];var xd=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}]];var md=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}],["path",{d:"M20.83 14.83a4 4 0 0 0 0-5.66"}],["path",{d:"M18 12h.01"}]];var Md=[["path",{d:"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"}]];var vd=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}],["circle",{cx:"12",cy:"12",r:"4"}]];var gd=[["circle",{cx:"11",cy:"13",r:"9"}],["path",{d:"M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95"}],["path",{d:"m22 2-1.5 1.5"}]];var yd=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m8 13 4-7 4 7"}],["path",{d:"M9.1 11h5.7"}]];var bd=[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"}]];var Cd=[["path",{d:"M12 13h.01"}],["path",{d:"M12 6v3"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];var wd=[["path",{d:"M12 6v7"}],["path",{d:"M16 8v3"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8 8v3"}]];var Sd=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9 9.5 2 2 4-4"}]];var Ad=[["path",{d:"M5 7a2 2 0 0 0-2 2v11"}],["path",{d:"M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21"}],["path",{d:"M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10"}]];var Pa=[["path",{d:"M12 17h1.5"}],["path",{d:"M12 22h1.5"}],["path",{d:"M12 2h1.5"}],["path",{d:"M17.5 22H19a1 1 0 0 0 1-1"}],["path",{d:"M17.5 2H19a1 1 0 0 1 1 1v1.5"}],["path",{d:"M20 14v3h-2.5"}],["path",{d:"M20 8.5V10"}],["path",{d:"M4 10V8.5"}],["path",{d:"M4 19.5V14"}],["path",{d:"M4 4.5A2.5 2.5 0 0 1 6.5 2H8"}],["path",{d:"M8 22H6.5a1 1 0 0 1 0-5H8"}]];var kd=[["path",{d:"M12 13V7"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9 10 3 3 3-3"}]];var Hd=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8 12v-2a4 4 0 0 1 8 0v2"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];var Vd=[["path",{d:"m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["circle",{cx:"10",cy:"8",r:"2"}]];var Ld=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}]];var Pd=[["path",{d:"M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15"}],["path",{d:"M17 2v6"}],["path",{d:"M17 4h2"}],["path",{d:"M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["circle",{cx:"17",cy:"10",r:"2"}]];var Bd=[["path",{d:"M18 6V4a2 2 0 1 0-4 0v2"}],["path",{d:"M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10"}],["rect",{x:"12",y:"6",width:"8",height:"5",rx:"1"}]];var Dd=[["path",{d:"M10 2v8l3-3 3 3V2"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];var _d=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M9 10h6"}]];var Td=[["path",{d:"M12 21V7"}],["path",{d:"m16 12 2 2 4-4"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3"}]];var zd=[["path",{d:"M12 7v14"}],["path",{d:"M16 12h2"}],["path",{d:"M16 8h2"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}],["path",{d:"M6 12h2"}],["path",{d:"M6 8h2"}]];var Fd=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];var Rd=[["path",{d:"M12 7v6"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M9 10h6"}]];var qd=[["path",{d:"M11 22H5.5a1 1 0 0 1 0-5h4.501"}],["path",{d:"m21 22-1.879-1.878"}],["path",{d:"M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8"}],["circle",{cx:"17",cy:"18",r:"3"}]];var $d=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M8 11h8"}],["path",{d:"M8 7h6"}]];var Ud=[["path",{d:"M10 13h4"}],["path",{d:"M12 6v7"}],["path",{d:"M16 8V6H8v2"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];var Od=[["path",{d:"M12 13V7"}],["path",{d:"M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2"}],["path",{d:"m9 10 3-3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];var Ed=[["path",{d:"M12 13V7"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9 10 3-3 3 3"}]];var Id=[["path",{d:"M15 13a3 3 0 1 0-6 0"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["circle",{cx:"12",cy:"8",r:"2"}]];var Gd=[["path",{d:"m14.5 7-5 5"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}],["path",{d:"m9.5 7 5 5"}]];var Wd=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9 10 2 2 4-4"}]];var Zd=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];var Nd=[["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];var Xd=[["path",{d:"M19 19v1a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.656 3H17a2 2 0 0 1 2 2v8.344"}]];var Kd=[["path",{d:"M12 7v6"}],["path",{d:"M15 10H9"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];var jd=[["path",{d:"m14.5 7.5-5 5"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9.5 7.5 5 5"}]];var Qd=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];var Jd=[["path",{d:"M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M8 8v1"}],["path",{d:"M12 8v1"}],["path",{d:"M16 8v1"}],["rect",{width:"20",height:"12",x:"2",y:"9",rx:"2"}],["circle",{cx:"8",cy:"15",r:"2"}],["circle",{cx:"16",cy:"15",r:"2"}]];var Yd=[["path",{d:"M12 6V2H8"}],["path",{d:"M15 11v2"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"}],["path",{d:"M9 11v2"}]];var as=[["path",{d:"M13.67 8H18a2 2 0 0 1 2 2v4.33"}],["path",{d:"M2 14h2"}],["path",{d:"M20 14h2"}],["path",{d:"M22 22 2 2"}],["path",{d:"M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586"}],["path",{d:"M9 13v2"}],["path",{d:"M9.67 4H12v2.33"}]];var ts=[["path",{d:"M12 8V4H8"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2"}],["path",{d:"M2 14h2"}],["path",{d:"M20 14h2"}],["path",{d:"M15 13v2"}],["path",{d:"M9 13v2"}]];var es=[["path",{d:"M10 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a6 6 0 0 0 1.2 3.6l.6.8A6 6 0 0 1 17 13v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8a6 6 0 0 1 1.2-3.6l.6-.8A6 6 0 0 0 10 5z"}],["path",{d:"M17 13h-4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h4"}]];var rs=[["path",{d:"M17 3h4v4"}],["path",{d:"M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597L14 17"}],["path",{d:"M7 10 3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05"}],["path",{d:"M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1z"}],["path",{d:"M9.707 14.293 21 3"}]];var os=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var ds=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]];var Ba=[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"}]];var ss=[["path",{d:"M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3"}],["path",{d:"M8 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3"}]];var ls=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M12 13h4"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}],["path",{d:"M12 8h8"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2"}],["circle",{cx:"16",cy:"13",r:".5"}],["circle",{cx:"18",cy:"3",r:".5"}],["circle",{cx:"20",cy:"21",r:".5"}],["circle",{cx:"20",cy:"8",r:".5"}]];var ps=[["path",{d:"M12 18V5"}],["path",{d:"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"}],["path",{d:"M17.997 5.125a4 4 0 0 1 2.526 5.77"}],["path",{d:"M18 18a4 4 0 0 0 2-7.464"}],["path",{d:"M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"}],["path",{d:"M6 18a4 4 0 0 1-2-7.464"}],["path",{d:"M6.003 5.125a4 4 0 0 0-2.526 5.77"}]];var hs=[["path",{d:"m10.852 14.772-.383.923"}],["path",{d:"m10.852 9.228-.383-.923"}],["path",{d:"m13.148 14.772.382.924"}],["path",{d:"m13.531 8.305-.383.923"}],["path",{d:"m14.772 10.852.923-.383"}],["path",{d:"m14.772 13.148.923.383"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 0 0-5.63-1.446 3 3 0 0 0-.368 1.571 4 4 0 0 0-2.525 5.771"}],["path",{d:"M17.998 5.125a4 4 0 0 1 2.525 5.771"}],["path",{d:"M19.505 10.294a4 4 0 0 1-1.5 7.706"}],["path",{d:"M4.032 17.483A4 4 0 0 0 11.464 20c.18-.311.892-.311 1.072 0a4 4 0 0 0 7.432-2.516"}],["path",{d:"M4.5 10.291A4 4 0 0 0 6 18"}],["path",{d:"M6.002 5.125a3 3 0 0 0 .4 1.375"}],["path",{d:"m9.228 10.852-.923-.383"}],["path",{d:"m9.228 13.148-.923.383"}],["circle",{cx:"12",cy:"12",r:"3"}]];var fs=[["path",{d:"M16 3v2.107"}],["path",{d:"M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9"}],["path",{d:"M21 8.274V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.938"}],["path",{d:"M3 15h5.253"}],["path",{d:"M3 9h8.228"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];var is=[["path",{d:"M12 9v1.258"}],["path",{d:"M16 3v5.46"}],["path",{d:"M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75"}],["path",{d:"M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z"}],["path",{d:"M3 15h7"}],["path",{d:"M3 9h12.142"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];var ns=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 9v6"}],["path",{d:"M16 15v6"}],["path",{d:"M16 3v6"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["path",{d:"M8 15v6"}],["path",{d:"M8 3v6"}]];var cs=[["path",{d:"M10 20v2"}],["path",{d:"M14 20v2"}],["path",{d:"M18 20v2"}],["path",{d:"M21 20H3"}],["path",{d:"M6 20v2"}],["path",{d:"M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12"}],["rect",{x:"4",y:"6",width:"16",height:"10",rx:"2"}]];var us=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var xs=[["path",{d:"M12 11v4"}],["path",{d:"M14 13h-4"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M18 6v14"}],["path",{d:"M6 6v14"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var ms=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];var Ms=[["rect",{x:"8",y:"8",width:"8",height:"8",rx:"2"}],["path",{d:"M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2"}],["path",{d:"M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2"}]];var vs=[["path",{d:"M10 13a3 3 0 0 1-2.121-5.121"}],["path",{d:"M15.606 14.204c-3.5 1.5-5.899 4.503-8.899 7.503A1 1 0 0 1 6 22c-2 0-4-2-4-4a1 1 0 0 1 .293-.707c1.911-1.911 3.823-3.578 5.347-5.441"}],["path",{d:"M16.573 14.737A4 4 0 0 1 14 11"}],["path",{d:"M7.14 10.907a4 4 0 1 1 2.756-7.43A4 4 0 0 1 16.7 4.48a2 2 0 0 1 2.82 2.82 4 4 0 0 1 1.002 6.805A4 4 0 1 1 13 16"}]];var gs=[["path",{d:"m16 22-1-4"}],["path",{d:"M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1"}],["path",{d:"M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z"}],["path",{d:"m8 22 1-4"}]];var ys=[["path",{d:"m11 10 3 3"}],["path",{d:"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"}],["path",{d:"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"}]];var bs=[["path",{d:"M7.001 15.085A1.5 1.5 0 0 1 9 16.5"}],["circle",{cx:"18.5",cy:"8.5",r:"3.5"}],["circle",{cx:"7.5",cy:"16.5",r:"5.5"}],["circle",{cx:"7.5",cy:"4.5",r:"2.5"}]];var Cs=[["path",{d:"M12 20v-8"}],["path",{d:"M12.656 7H14a4 4 0 0 1 4 4v1.344"}],["path",{d:"M14.12 3.88 16 2"}],["path",{d:"M17.123 17.123A6 6 0 0 1 6 14v-3a4 4 0 0 1 1.72-3.287"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{d:"M22 13h-3.344"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{d:"M6 13H2"}],["path",{d:"m8 2 1.88 1.88"}],["path",{d:"M9.712 4.06A3 3 0 0 1 15 6v1.13"}]];var ws=[["path",{d:"M10 19.655A6 6 0 0 1 6 14v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 3.97"}],["path",{d:"M14 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"}],["path",{d:"M14.12 3.88 16 2"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{d:"M6 13H2"}],["path",{d:"m8 2 1.88 1.88"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13"}]];var Ss=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];var As=[["path",{d:"M12 20v-9"}],["path",{d:"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z"}],["path",{d:"M14.12 3.88 16 2"}],["path",{d:"M21 21a4 4 0 0 0-3.81-4"}],["path",{d:"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{d:"M22 13h-4"}],["path",{d:"M3 21a4 4 0 0 1 3.81-4"}],["path",{d:"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{d:"M6 13H2"}],["path",{d:"m8 2 1.88 1.88"}],["path",{d:"M9 7.13V6a3 3 0 1 1 6 0v1.13"}]];var ks=[["path",{d:"M12 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M12 6h.01"}],["path",{d:"M16 10h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M16 6h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M8 6h.01"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];var Hs=[["path",{d:"M4 6 2 7"}],["path",{d:"M10 6h4"}],["path",{d:"m22 7-2-1"}],["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M6 19v2"}],["path",{d:"M18 21v-2"}]];var Vs=[["path",{d:"M10 3h.01"}],["path",{d:"M14 2h.01"}],["path",{d:"m2 9 20-5"}],["path",{d:"M12 12V6.5"}],["rect",{width:"16",height:"10",x:"4",y:"12",rx:"3"}],["path",{d:"M9 12v5"}],["path",{d:"M15 12v5"}],["path",{d:"M4 17h16"}]];var Ls=[["path",{d:"M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"}],["path",{d:"M17 21v-2"}],["path",{d:"M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"}],["path",{d:"M21 21v-2"}],["path",{d:"M3 5V3"}],["path",{d:"M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"}],["path",{d:"M7 5V3"}]];var Ps=[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]];var Bs=[["path",{d:"M16 13H3"}],["path",{d:"M16 17H3"}],["path",{d:"m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6"}],["circle",{cx:"9",cy:"7",r:"2"}]];var Ds=[["path",{d:"M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"}],["path",{d:"M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"}],["path",{d:"M2 21h20"}],["path",{d:"M7 8v3"}],["path",{d:"M12 8v3"}],["path",{d:"M17 8v3"}],["path",{d:"M7 4h.01"}],["path",{d:"M12 4h.01"}],["path",{d:"M17 4h.01"}]];var _s=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18"}],["path",{d:"M16 10h.01"}],["path",{d:"M12 10h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M8 18h.01"}]];var Ts=[["path",{d:"M11 14h1v4"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]];var zs=[["path",{d:"m14 18 4 4 4-4"}],["path",{d:"M16 2v4"}],["path",{d:"M18 14v8"}],["path",{d:"M21 11.354V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.343"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];var Fs=[["path",{d:"m14 18 4-4 4 4"}],["path",{d:"M16 2v4"}],["path",{d:"M18 22v-8"}],["path",{d:"M21 11.343V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];var Rs=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}],["path",{d:"M3 10h18"}],["path",{d:"m16 20 2 2 4-4"}]];var qs=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"m9 16 2 2 4-4"}]];var $s=[["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m15.228 19.148-.923.383"}],["path",{d:"M16 2v4"}],["path",{d:"m16.47 14.305.382.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["path",{d:"M21 10.592V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["circle",{cx:"18",cy:"18",r:"3"}]];var Us=[["path",{d:"M16 14v2.2l1.6 1"}],["path",{d:"M16 2v4"}],["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"}],["path",{d:"M3 10h5"}],["path",{d:"M8 2v4"}],["circle",{cx:"16",cy:"16",r:"6"}]];var Os=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]];var Es=[["path",{d:"M3 20a2 2 0 0 0 2 2h10a2.4 2.4 0 0 0 1.706-.706l3.588-3.588A2.4 2.4 0 0 0 21 16V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"}],["path",{d:"M15 22v-5a1 1 0 0 1 1-1h5"}],["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}]];var Is=[["path",{d:"M12.127 22H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125"}],["path",{d:"M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];var Gs=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M10 16h4"}]];var Ws=[["path",{d:"M16 19h6"}],["path",{d:"M16 2v4"}],["path",{d:"M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];var Zs=[["path",{d:"M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18"}],["path",{d:"M21 15.5V6a2 2 0 0 0-2-2H9.5"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h7"}],["path",{d:"M21 10h-5.5"}],["path",{d:"m2 2 20 20"}]];var Ns=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M10 16h4"}],["path",{d:"M12 14v4"}]];var Xs=[["path",{d:"M16 19h6"}],["path",{d:"M16 2v4"}],["path",{d:"M19 16v6"}],["path",{d:"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}]];var Ks=[["path",{d:"M16 2v4"}],["path",{d:"M21 11.75V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25"}],["path",{d:"m22 22-1.875-1.875"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["circle",{cx:"18",cy:"18",r:"3"}]];var js=[["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M16 2v4"}],["path",{d:"M3 10h18"}],["path",{d:"M8 2v4"}],["path",{d:"M17 14h-6"}],["path",{d:"M13 18H7"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 18h.01"}]];var Qs=[["path",{d:"M11 10v4h4"}],["path",{d:"m11 14 1.535-1.605a5 5 0 0 1 8 1.5"}],["path",{d:"M16 2v4"}],["path",{d:"m21 18-1.535 1.605a5 5 0 0 1-8-1.5"}],["path",{d:"M21 22v-4h-4"}],["path",{d:"M21 8.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.3"}],["path",{d:"M3 10h4"}],["path",{d:"M8 2v4"}]];var Js=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}],["path",{d:"M3 10h18"}],["path",{d:"m17 22 5-5"}],["path",{d:"m17 17 5 5"}]];var Ys=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"m14 14-4 4"}],["path",{d:"m10 14 4 4"}]];var al=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];var tl=[["path",{d:"M14.564 14.558a3 3 0 1 1-4.122-4.121"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175"}],["path",{d:"M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344"}]];var el=[["path",{d:"M12 2v2"}],["path",{d:"M15.726 21.01A2 2 0 0 1 14 22H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2"}],["path",{d:"M18 2v2"}],["path",{d:"M2 13h2"}],["path",{d:"M8 8h14"}],["rect",{x:"8",y:"3",width:"14",height:"14",rx:"2"}]];var rl=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var ol=[["path",{d:"m10.8 5 2.111 4.223"}],["path",{d:"M17.75 7 15 2.1"}],["path",{d:"m4.874 14.647 2.12 4.24"}],["path",{d:"M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6 2 2 0 1 1-3.464-2 2 2 0 1 0-3.464-2z"}],["path",{d:"m7.906 9.712 2.005 4.411"}]];var dl=[["path",{d:"M10 10v7.9"}],["path",{d:"M11.802 6.145a5 5 0 0 1 6.053 6.053"}],["path",{d:"M14 6.1v2.243"}],["path",{d:"m15.5 15.571-.964.964a5 5 0 0 1-7.071 0 5 5 0 0 1 0-7.07l.964-.965"}],["path",{d:"M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4"}]];var sl=[["path",{d:"M10 7v10.9"}],["path",{d:"M14 6.1V17"}],["path",{d:"M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4"}],["path",{d:"M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07"}],["path",{d:"M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4"}]];var ll=[["path",{d:"M12 22v-4c1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5"}],["path",{d:"M13.988 8.327C13.902 6.054 13.365 3.82 12 2a9.3 9.3 0 0 0-1.445 2.9"}],["path",{d:"M17.375 11.725C18.882 10.53 21 7.841 21 6c-2.324 0-5.08 1.296-6.662 2.684"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21.024 15.378A15 15 0 0 0 22 15c-.426-1.279-2.67-2.557-4.25-2.907"}],["path",{d:"M6.995 6.992C5.714 6.4 4.29 6 3 6c0 2 2.5 5 4 6-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3"}]];var pl=[["path",{d:"M12 22v-4"}],["path",{d:"M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6"}]];var hl=[["path",{d:"M10.5 5H19a2 2 0 0 1 2 2v8.5"}],["path",{d:"M17 11h-.5"}],["path",{d:"M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2"}],["path",{d:"m2 2 20 20"}],["path",{d:"M7 11h4"}],["path",{d:"M7 15h2.5"}]];var Da=[["rect",{width:"18",height:"14",x:"3",y:"5",rx:"2",ry:"2"}],["path",{d:"M7 15h4M15 15h2M7 11h2M13 11h4"}]];var fl=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var il=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];var nl=[["path",{d:"M10 2h4"}],["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var cl=[["path",{d:"M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2"}],["path",{d:"M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2"}],["path",{d:"M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9"}],["circle",{cx:"8",cy:"19",r:"2"}]];var ul=[["path",{d:"M12 14v4"}],["path",{d:"M14.172 2a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"}],["path",{d:"M8 14h8"}],["rect",{x:"8",y:"10",width:"8",height:"8",rx:"1"}]];var xl=[["path",{d:"M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46"}],["path",{d:"M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z"}],["path",{d:"M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z"}]];var ml=[["path",{d:"M10 9v7"}],["path",{d:"M14 6v10"}],["circle",{cx:"17.5",cy:"12.5",r:"3.5"}],["circle",{cx:"6.5",cy:"12.5",r:"3.5"}]];var Ml=[["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M22 9v7"}],["path",{d:"M3.304 13h6.392"}],["circle",{cx:"18.5",cy:"12.5",r:"3.5"}]];var vl=[["path",{d:"M15 11h4.5a1 1 0 0 1 0 5h-4a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h3a1 1 0 0 1 0 5"}],["path",{d:"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16"}],["path",{d:"M3.304 13h6.392"}]];var gl=[["path",{d:"M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"}],["path",{d:"M2 12a9 9 0 0 1 8 8"}],["path",{d:"M2 16a5 5 0 0 1 4 4"}],["line",{x1:"2",x2:"2.01",y1:"20",y2:"20"}]];var yl=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];var bl=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["circle",{cx:"8",cy:"10",r:"2"}],["path",{d:"M8 12h8"}],["circle",{cx:"16",cy:"10",r:"2"}],["path",{d:"m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3"}]];var Cl=[["path",{d:"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"}],["path",{d:"M8 14v.5"}],["path",{d:"M16 14v.5"}],["path",{d:"M11.25 16.25h1.5L12 17l-.75-.75Z"}]];var wl=[["path",{d:"m12.309 6.652 4.797 2.401a1 1 0 0 1 .447 1.341l-.501 1.001.605.605h2.725a1 1 0 0 1 .894 1.447l-.724 1.448"}],["path",{d:"m15.166 15.166-.719 1.439a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.9 2.9 0 0 1 .873-1.037"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1l1.441-2.902"}],["path",{d:"m2 2 20 20"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];var Sl=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];var _a=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"}]];var Al=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 11h8"}],["path",{d:"M7 16h3"}],["path",{d:"M7 6h12"}]];var Ta=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"7",y:"13",width:"9",height:"4",rx:"1"}],["rect",{x:"7",y:"5",width:"12",height:"4",rx:"1"}]];var kl=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 11h8"}],["path",{d:"M7 16h12"}],["path",{d:"M7 6h3"}]];var Hl=[["path",{d:"M11 13v4"}],["path",{d:"M15 5v4"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"7",y:"13",width:"9",height:"4",rx:"1"}],["rect",{x:"7",y:"5",width:"12",height:"4",rx:"1"}]];var za=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 16h8"}],["path",{d:"M7 11h12"}],["path",{d:"M7 6h3"}]];var Fa=[["path",{d:"M9 5v4"}],["rect",{width:"4",height:"6",x:"7",y:"9",rx:"1"}],["path",{d:"M9 15v2"}],["path",{d:"M17 3v2"}],["rect",{width:"4",height:"8",x:"15",y:"5",rx:"1"}],["path",{d:"M17 13v3"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}]];var Ra=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"15",y:"5",width:"4",height:"12",rx:"1"}],["rect",{x:"7",y:"8",width:"4",height:"9",rx:"1"}]];var qa=[["path",{d:"M13 17V9"}],["path",{d:"M18 17V5"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M8 17v-3"}]];var Vl=[["path",{d:"M13 17V9"}],["path",{d:"M18 17v-3"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M8 17V5"}]];var Ll=[["path",{d:"M11 13H7"}],["path",{d:"M19 9h-4"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["rect",{x:"15",y:"5",width:"4",height:"12",rx:"1"}],["rect",{x:"7",y:"8",width:"4",height:"9",rx:"1"}]];var $a=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];var Pl=[["path",{d:"M10 6h8"}],["path",{d:"M12 16h6"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M8 11h7"}]];var Ua=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"m19 9-5 5-4-4-3 3"}]];var Bl=[["path",{d:"m13.11 7.664 1.78 2.672"}],["path",{d:"m14.162 12.788-3.324 1.424"}],["path",{d:"m20 4-6.06 1.515"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["circle",{cx:"12",cy:"6",r:"2"}],["circle",{cx:"16",cy:"12",r:"2"}],["circle",{cx:"9",cy:"15",r:"2"}]];var Dl=[["path",{d:"M5 21V3"}],["path",{d:"M12 21V9"}],["path",{d:"M19 21v-6"}]];var Oa=[["path",{d:"M5 21v-6"}],["path",{d:"M12 21V9"}],["path",{d:"M19 21V3"}]];var Ea=[["path",{d:"M5 21v-6"}],["path",{d:"M12 21V3"}],["path",{d:"M19 21V9"}]];var _l=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]];var Ia=[["path",{d:"M6 5h12"}],["path",{d:"M4 12h10"}],["path",{d:"M12 19h8"}]];var Ga=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];var Wa=[["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}],["circle",{cx:"18.5",cy:"5.5",r:".5",fill:"currentColor"}],["circle",{cx:"11.5",cy:"11.5",r:".5",fill:"currentColor"}],["circle",{cx:"7.5",cy:"16.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"14.5",r:".5",fill:"currentColor"}],["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}]];var Tl=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7"}]];var zl=[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]];var Fl=[["path",{d:"M20 4L9 15"}],["path",{d:"M21 19L3 19"}],["path",{d:"M9 15L4 10"}]];var Rl=[["path",{d:"M20 6 9 17l-5-5"}]];var ql=[["path",{d:"M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z"}],["path",{d:"M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z"}],["path",{d:"M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12"}],["path",{d:"M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z"}]];var $l=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"}],["path",{d:"M6 17h12"}]];var Ul=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18"}],["path",{d:"m16 7-2.5 2.5"}],["path",{d:"M9 2h6"}]];var Ol=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1"}],["path",{d:"M10 4h4"}],["path",{d:"M12 2v6.818"}]];var El=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"m14.5 10 1.5 8"}],["path",{d:"M7 10h10"}],["path",{d:"m8 18 1.5-8"}],["circle",{cx:"12",cy:"6",r:"4"}]];var Il=[["path",{d:"M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"}],["path",{d:"m12.474 5.943 1.567 5.34a1 1 0 0 0 1.75.328l2.616-3.402"}],["path",{d:"m20 9-3 9"}],["path",{d:"m5.594 8.209 2.615 3.403a1 1 0 0 0 1.75-.329l1.567-5.34"}],["path",{d:"M7 18 4 9"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"7",r:"2"}],["circle",{cx:"4",cy:"7",r:"2"}]];var Gl=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456"}],["path",{d:"m15 5 1.425-1.425"}],["path",{d:"m17 8 1.53-1.53"}],["path",{d:"M9.713 12.185 7 18"}]];var Wl=[["path",{d:"M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"}],["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"m17 18-1-9"}],["path",{d:"M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2"}],["path",{d:"M6 4h12"}],["path",{d:"m7 18 1-9"}]];var Zl=[["path",{d:"m6 9 6 6 6-6"}]];var Nl=[["path",{d:"m17 18-6-6 6-6"}],["path",{d:"M7 6v12"}]];var Xl=[["path",{d:"m7 18 6-6-6-6"}],["path",{d:"M17 6v12"}]];var Kl=[["path",{d:"m15 18-6-6 6-6"}]];var jl=[["path",{d:"m9 18 6-6-6-6"}]];var Ql=[["path",{d:"m18 15-6-6-6 6"}]];var Jl=[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]];var Yl=[["path",{d:"m7 20 5-5 5 5"}],["path",{d:"m7 4 5 5 5-5"}]];var ap=[["path",{d:"M12 12h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"m17 7 5 5-5 5"}],["path",{d:"m7 7-5 5 5 5"}],["path",{d:"M8 12h.01"}]];var tp=[["path",{d:"m9 7-5 5 5 5"}],["path",{d:"m15 7 5 5-5 5"}]];var ep=[["path",{d:"m11 17-5-5 5-5"}],["path",{d:"m18 17-5-5 5-5"}]];var rp=[["path",{d:"m20 17-5-5 5-5"}],["path",{d:"m4 17 5-5-5-5"}]];var op=[["path",{d:"m7 15 5 5 5-5"}],["path",{d:"m7 9 5-5 5 5"}]];var dp=[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]];var sp=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];var lp=[["path",{d:"M10 9h4"}],["path",{d:"M12 7v5"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9"}],["path",{d:"M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14"}]];var pp=[["path",{d:"M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13"}],["path",{d:"M18 8c0-2.5-2-2.5-2-5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-.5.866"}],["path",{d:"M22 8c0-2.5-2-2.5-2-5"}],["path",{d:"M7 12v4"}]];var hp=[["path",{d:"M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14"}],["path",{d:"M18 8c0-2.5-2-2.5-2-5"}],["path",{d:"M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M22 8c0-2.5-2-2.5-2-5"}],["path",{d:"M7 12v4"}]];var Za=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];var Na=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 8v8"}],["path",{d:"m8 12 4 4 4-4"}]];var Xa=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m12 8-4 4 4 4"}],["path",{d:"M16 12H8"}]];var Ka=[["path",{d:"M2 12a10 10 0 1 1 10 10"}],["path",{d:"m2 22 10-10"}],["path",{d:"M8 22H2v-6"}]];var ja=[["path",{d:"M2 8V2h6"}],["path",{d:"m2 2 10 10"}],["path",{d:"M12 2A10 10 0 1 1 2 12"}]];var Qa=[["path",{d:"M12 22a10 10 0 1 1 10-10"}],["path",{d:"M22 22 12 12"}],["path",{d:"M22 16v6h-6"}]];var Ja=[["path",{d:"M22 12A10 10 0 1 1 12 2"}],["path",{d:"M22 2 12 12"}],["path",{d:"M16 2h6v6"}]];var Ya=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m12 16 4-4-4-4"}],["path",{d:"M8 12h8"}]];var at=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16 12-4-4-4 4"}],["path",{d:"M12 16V8"}]];var tt=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335"}],["path",{d:"m9 11 3 3L22 4"}]];var et=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];var rt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16 10-4 4-4-4"}]];var ot=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14 16-4-4 4-4"}]];var dt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m10 8 4 4-4 4"}]];var st=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m8 14 4-4 4 4"}]];var fp=[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0"}],["path",{d:"M17.609 3.721a10 10 0 0 1 2.69 2.7"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8"}],["path",{d:"M20.279 17.609a10 10 0 0 1-2.7 2.69"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69"}],["path",{d:"M6.391 20.279a10 10 0 0 1-2.69-2.7"}]];var lt=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"16",y2:"16"}],["line",{x1:"12",x2:"12",y1:"8",y2:"8"}]];var ip=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"}],["path",{d:"M12 18V6"}]];var np=[["path",{d:"M10.1 2.18a9.93 9.93 0 0 1 3.8 0"}],["path",{d:"M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7"}],["path",{d:"M21.82 10.1a9.93 9.93 0 0 1 0 3.8"}],["path",{d:"M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69"}],["path",{d:"M13.9 21.82a9.94 9.94 0 0 1-3.8 0"}],["path",{d:"M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7"}],["path",{d:"M2.18 13.9a9.93 9.93 0 0 1 0-3.8"}],["path",{d:"M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"}],["circle",{cx:"12",cy:"12",r:"1"}]];var cp=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];var up=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M17 12h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M7 12h.01"}]];var xp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M7 10h10"}],["path",{d:"M7 14h10"}]];var mp=[["path",{d:"M12 2a10 10 0 0 1 7.38 16.75"}],["path",{d:"m16 12-4-4-4 4"}],["path",{d:"M12 16V8"}],["path",{d:"M2.5 8.875a10 10 0 0 0-.5 3"}],["path",{d:"M2.83 16a10 10 0 0 0 2.43 3.4"}],["path",{d:"M4.636 5.235a10 10 0 0 1 .891-.857"}],["path",{d:"M8.644 21.42a10 10 0 0 0 7.631-.38"}]];var Mp=[["path",{d:"M12 2a10 10 0 0 1 7.38 16.75"}],["path",{d:"M12 8v8"}],["path",{d:"M16 12H8"}],["path",{d:"M2.5 8.875a10 10 0 0 0-.5 3"}],["path",{d:"M2.83 16a10 10 0 0 0 2.43 3.4"}],["path",{d:"M4.636 5.235a10 10 0 0 1 .891-.857"}],["path",{d:"M8.644 21.42a10 10 0 0 0 7.631-.38"}]];var pt=[["path",{d:"M15.6 2.7a10 10 0 1 0 5.7 5.7"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M13.4 10.6 19 5"}]];var ht=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 12h8"}]];var ft=[["path",{d:"M12.656 7H13a3 3 0 0 1 2.984 3.307"}],["path",{d:"M13 13H9"}],["path",{d:"M19.071 19.071A1 1 0 0 1 4.93 4.93"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.357 2.687a10 10 0 0 1 12.956 12.956"}],["path",{d:"M9 17V9"}]];var vp=[["path",{d:"m2 2 20 20"}],["path",{d:"M8.35 2.69A10 10 0 0 1 21.3 15.65"}],["path",{d:"M19.08 19.08A10 10 0 1 1 4.92 4.92"}]];var it=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 17V7h4a3 3 0 0 1 0 6H9"}]];var nt=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9"}]];var ct=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m15 9-6 6"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 15h.01"}]];var gp=[["circle",{cx:"12",cy:"19",r:"2"}],["circle",{cx:"12",cy:"5",r:"2"}],["circle",{cx:"16",cy:"12",r:"2"}],["circle",{cx:"20",cy:"19",r:"2"}],["circle",{cx:"4",cy:"19",r:"2"}],["circle",{cx:"8",cy:"12",r:"2"}]];var ut=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];var xt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 12h8"}],["path",{d:"M12 8v8"}]];var yp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M10 16V9.5a1 1 0 0 1 5 0"}],["path",{d:"M8 12h4"}],["path",{d:"M8 16h7"}]];var mt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 7v4"}],["path",{d:"M7.998 9.003a5 5 0 1 0 8-.005"}]];var N=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];var Mt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M22 2 2 22"}]];var bp=[["circle",{cx:"12",cy:"12",r:"6"}]];var Cp=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"9",x2:"15",y1:"15",y2:"9"}]];var wp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}]];var vt=[["path",{d:"M17.925 20.056a6 6 0 0 0-11.851.001"}],["circle",{cx:"12",cy:"11",r:"4"}],["circle",{cx:"12",cy:"12",r:"10"}]];var gt=[["circle",{cx:"12",cy:"12",r:"10"}],["rect",{x:"9",y:"9",width:"6",height:"6",rx:"1"}]];var yt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];var bt=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"}]];var Sp=[["circle",{cx:"12",cy:"12",r:"10"}]];var Ap=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M11 9h4a2 2 0 0 0 2-2V3"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"M7 21v-4a2 2 0 0 1 2-2h4"}],["circle",{cx:"15",cy:"15",r:"2"}]];var kp=[["path",{d:"M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z"}],["path",{d:"M19.65 15.66A8 8 0 0 1 8.35 4.34"}],["path",{d:"m14 10-5.5 5.5"}],["path",{d:"M14 17.85V10H6.15"}]];var Hp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"m9 14 2 2 4-4"}]];var Vp=[["path",{d:"m12.296 3.464 3.02 3.956"}],["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"m6.18 5.276 3.1 3.899"}]];var Lp=[["path",{d:"M16 14v2.2l1.6 1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v.832"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2"}],["circle",{cx:"16",cy:"16",r:"6"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];var Pp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];var Bp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v4"}],["path",{d:"M21 14H11"}],["path",{d:"m15 10-4 4 4 4"}]];var Dp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M9 14h6"}]];var _p=[["path",{d:"M11 14h10"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344"}],["path",{d:"m17 18 4-4-4-4"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];var Ct=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5"}],["path",{d:"M16 4h2a2 2 0 0 1 1.73 1"}],["path",{d:"M8 18h1"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];var wt=[["path",{d:"M16 4h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["path",{d:"M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];var Tp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M9 14h6"}],["path",{d:"M12 17v-6"}]];var zp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M9 12v-1h6v1"}],["path",{d:"M11 17h2"}],["path",{d:"M12 11v6"}]];var Fp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"m15 11-6 6"}],["path",{d:"m9 11 6 6"}]];var Rp=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];var qp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l2-4"}]];var $p=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-4-2"}]];var Up=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-2-4"}]];var Op=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6"}]];var Ep=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];var Ip=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var Gp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4-2"}]];var Wp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l2 4"}]];var Zp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v10"}]];var Np=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-2 4"}]];var Xp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l-4 2"}]];var Kp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6H8"}]];var jp=[["path",{d:"M12 6v6l4 2"}],["path",{d:"M20 12v5"}],["path",{d:"M20 21h.01"}],["path",{d:"M21.25 8.2A10 10 0 1 0 16 21.16"}]];var Qp=[["path",{d:"M12 6v6l1.56.78"}],["path",{d:"M13.227 21.925a10 10 0 1 1 8.767-9.588"}],["path",{d:"m14 18 4-4 4 4"}],["path",{d:"M18 22v-8"}]];var Jp=[["path",{d:"M12 6v6l2 1"}],["path",{d:"M12.337 21.994a10 10 0 1 1 9.588-8.767"}],["path",{d:"m14 18 4 4 4-4"}],["path",{d:"M18 14v8"}]];var Yp=[["path",{d:"M12 6v6l4 2"}],["path",{d:"M22 12a10 10 0 1 0-11 9.95"}],["path",{d:"m22 16-5.5 5.5L14 19"}]];var ah=[["path",{d:"M12 2a10 10 0 0 1 7.38 16.75"}],["path",{d:"M12 6v6l4 2"}],["path",{d:"M2.5 8.875a10 10 0 0 0-.5 3"}],["path",{d:"M2.83 16a10 10 0 0 0 2.43 3.4"}],["path",{d:"M4.636 5.235a10 10 0 0 1 .891-.857"}],["path",{d:"M8.644 21.42a10 10 0 0 0 7.631-.38"}]];var th=[["path",{d:"M12 6v6l3.644 1.822"}],["path",{d:"M16 19h6"}],["path",{d:"M19 16v6"}],["path",{d:"M21.92 13.267a10 10 0 1 0-8.653 8.653"}]];var eh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];var rh=[["path",{d:"M10 9.17a3 3 0 1 0 0 5.66"}],["path",{d:"M17 9.17a3 3 0 1 0 0 5.66"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];var oh=[["path",{d:"M12 12v4"}],["path",{d:"M12 20h.01"}],["path",{d:"M8.128 16.949A7 7 0 1 1 15.71 8h1.79a1 1 0 0 1 0 9h-1.642"}]];var dh=[["path",{d:"M21 15.251A4.5 4.5 0 0 0 17.5 8h-1.79A7 7 0 1 0 3 13.607"}],["path",{d:"M7 11v4h4"}],["path",{d:"M8 19a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5 4.82 4.82 0 0 0-3.41 1.41L7 15"}]];var sh=[["path",{d:"m10.852 19.772-.383.924"}],["path",{d:"m13.148 14.228.383-.923"}],["path",{d:"M13.148 19.772a3 3 0 1 0-2.296-5.544l-.383-.923"}],["path",{d:"m13.53 20.696-.382-.924a3 3 0 1 1-2.296-5.544"}],["path",{d:"m14.772 15.852.923-.383"}],["path",{d:"m14.772 18.148.923.383"}],["path",{d:"M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2"}],["path",{d:"m9.228 15.852-.923-.383"}],["path",{d:"m9.228 18.148-.923.383"}]];var lh=[["path",{d:"m17 15-5.5 5.5L9 18"}],["path",{d:"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327"}]];var St=[["path",{d:"M12 13v8l-4-4"}],["path",{d:"m12 21 4-4"}],["path",{d:"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284"}]];var ph=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];var hh=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];var fh=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];var ih=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];var nh=[["path",{d:"M11 20v2"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}],["path",{d:"M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24"}],["path",{d:"M7 19v2"}]];var ch=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];var uh=[["path",{d:"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057"}],["path",{d:"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78"}],["path",{d:"m2 2 20 20"}]];var xh=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"m9.2 22 3-7"}],["path",{d:"m9 13-3 7"}],["path",{d:"m17 13-3 7"}]];var mh=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var Mh=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];var vh=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24"}],["path",{d:"M11 20v2"}],["path",{d:"M7 19v2"}]];var gh=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];var yh=[["path",{d:"m17 18-1.535 1.605a5 5 0 0 1-8-1.5"}],["path",{d:"M17 22v-4h-4"}],["path",{d:"M20.996 15.251A4.5 4.5 0 0 0 17.495 8h-1.79a7 7 0 1 0-12.709 5.607"}],["path",{d:"M7 10v4h4"}],["path",{d:"m7 14 1.535-1.605a5 5 0 0 1 8 1.5"}]];var At=[["path",{d:"M12 13v8"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"m8 17 4-4 4 4"}]];var bh=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];var Ch=[["path",{d:"M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z"}],["path",{d:"M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.72.61"}]];var wh=[["path",{d:"M16.17 7.83 2 22"}],["path",{d:"M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12"}],["path",{d:"m7.83 7.83 8.34 8.34"}]];var Sh=[["path",{d:"M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z"}],["path",{d:"M12 17.66L12 22"}]];var kt=[["path",{d:"m18 16 4-4-4-4"}],["path",{d:"m6 8-4 4 4 4"}],["path",{d:"m14.5 4-5 16"}]];var Ah=[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]];var kh=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var Hh=[["path",{d:"M11 10.27 7 3.34"}],["path",{d:"m11 13.73-4 6.93"}],["path",{d:"M12 22v-2"}],["path",{d:"M12 2v2"}],["path",{d:"M14 12h8"}],["path",{d:"m17 20.66-1-1.73"}],["path",{d:"m17 3.34-1 1.73"}],["path",{d:"M2 12h2"}],["path",{d:"m20.66 17-1.73-1"}],["path",{d:"m20.66 7-1.73 1"}],["path",{d:"m3.34 17 1.73-1"}],["path",{d:"m3.34 7 1.73 1"}],["circle",{cx:"12",cy:"12",r:"2"}],["circle",{cx:"12",cy:"12",r:"8"}]];var Vh=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]];var Ht=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]];var X=[["path",{d:"M10.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.5"}],["path",{d:"m14.3 19.6 1-.4"}],["path",{d:"M15 3v7.5"}],["path",{d:"m15.2 16.9-.9-.3"}],["path",{d:"m16.6 21.7.3-.9"}],["path",{d:"m16.8 15.3-.4-1"}],["path",{d:"m19.1 15.2.3-.9"}],["path",{d:"m19.6 21.7-.4-1"}],["path",{d:"m20.7 16.8 1-.4"}],["path",{d:"m21.7 19.4-.9-.3"}],["path",{d:"M9 3v18"}],["circle",{cx:"18",cy:"18",r:"3"}]];var Vt=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];var Lh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7.5 3v18"}],["path",{d:"M12 3v18"}],["path",{d:"M16.5 3v18"}]];var Ph=[["path",{d:"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"m7 15 3 3"}],["path",{d:"m7 21 3-3H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}],["rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}]];var Bh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];var Dh=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]];var _h=[["path",{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}],["path",{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}],["path",{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}],["path",{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}]];var Th=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6 18h2"}],["path",{d:"M12 18h6"}]];var zh=[["path",{d:"M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"}],["path",{d:"M20 16a8 8 0 1 0-16 0"}],["path",{d:"M12 4v4"}],["path",{d:"M10 4h4"}]];var Fh=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1"}],["path",{d:"M17 14v7"}],["path",{d:"M7 14v7"}],["path",{d:"M17 3v3"}],["path",{d:"M7 3v3"}],["path",{d:"M10 14 2.3 6.3"}],["path",{d:"m14 6 7.7 7.7"}],["path",{d:"m8 6 8 8"}]];var Rh=[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]];var Lt=[["path",{d:"M16 2v2"}],["path",{d:"M17.915 22a6 6 0 0 0-12 0"}],["path",{d:"M8 2v2"}],["circle",{cx:"12",cy:"12",r:"4"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]];var qh=[["path",{d:"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"}],["path",{d:"M10 21.9V14L2.1 9.1"}],["path",{d:"m10 14 11.9-6.9"}],["path",{d:"M14 19.8v-8.1"}],["path",{d:"M18 17.5V9.4"}]];var $h=[["path",{d:"M16 2v2"}],["path",{d:"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"}],["path",{d:"M8 2v2"}],["circle",{cx:"12",cy:"11",r:"3"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]];var Uh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 18a6 6 0 0 0 0-12v12z"}]];var Oh=[["path",{d:"M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"}],["path",{d:"M8.5 8.5v.01"}],["path",{d:"M16 15.5v.01"}],["path",{d:"M12 12v.01"}],["path",{d:"M11 17v.01"}],["path",{d:"M7 14v.01"}]];var Eh=[["path",{d:"M2 12h20"}],["path",{d:"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"m4 8 16-4"}],["path",{d:"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"}]];var Ih=[["path",{d:"m12 15 2 2 4-4"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var Gh=[["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var Wh=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var Zh=[["line",{x1:"12",x2:"18",y1:"18",y2:"12"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var Nh=[["line",{x1:"12",x2:"18",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"18",y2:"12"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var Xh=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var Kh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.17 14.83a4 4 0 1 0 0-5.66"}]];var jh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M14.83 14.83a4 4 0 1 1 0-5.66"}]];var Qh=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4"}],["path",{d:"m9 10-5 5 5 5"}]];var Jh=[["path",{d:"m15 10 5 5-5 5"}],["path",{d:"M4 4v7a4 4 0 0 0 4 4h12"}]];var Yh=[["path",{d:"m14 15-5 5-5-5"}],["path",{d:"M20 4h-7a4 4 0 0 0-4 4v12"}]];var af=[["path",{d:"M14 9 9 4 4 9"}],["path",{d:"M20 20h-7a4 4 0 0 1-4-4V4"}]];var tf=[["path",{d:"m10 15 5 5 5-5"}],["path",{d:"M4 4h7a4 4 0 0 1 4 4v12"}]];var ef=[["path",{d:"m10 9 5-5 5 5"}],["path",{d:"M4 20h7a4 4 0 0 0 4-4V4"}]];var rf=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];var of=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M4 20v-7a4 4 0 0 1 4-4h12"}]];var df=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1"}],["path",{d:"M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1"}]];var sf=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];var lf=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10"}]];var pf=[["path",{d:"M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487"}],["path",{d:"M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132"}],["path",{d:"M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42"}],["path",{d:"M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14"}],["path",{d:"M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676"}]];var hf=[["path",{d:"M6 2v14a2 2 0 0 0 2 2h14"}],["path",{d:"M18 22V8a2 2 0 0 0-2-2H2"}]];var ff=[["path",{d:"M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"}]];var nf=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];var cf=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]];var uf=[["path",{d:"M10 22v-8"}],["path",{d:"M2.336 8.89 10 14l11.715-7.029"}],["path",{d:"M22 14a2 2 0 0 1-.971 1.715l-10 6a2 2 0 0 1-2.138-.05l-6-4A2 2 0 0 1 2 16v-6a2 2 0 0 1 .971-1.715l10-6a2 2 0 0 1 2.138.05l6 4A2 2 0 0 1 22 8z"}]];var xf=[["path",{d:"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"}],["path",{d:"M5 8h14"}],["path",{d:"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"}],["path",{d:"m12 8 1-6h2"}]];var mf=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5"}]];var Mf=[["circle",{cx:"12",cy:"12",r:"8"}],["line",{x1:"3",x2:"6",y1:"3",y2:"6"}],["line",{x1:"21",x2:"18",y1:"3",y2:"6"}],["line",{x1:"3",x2:"6",y1:"21",y2:"18"}],["line",{x1:"21",x2:"18",y1:"21",y2:"18"}]];var vf=[["path",{d:"M11 11.31c1.17.56 1.54 1.69 3.5 1.69 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M11.75 18c.35.5 1.45 1 2.75 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M2 6h4"}],["path",{d:"M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z"}]];var gf=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 12a9 3 0 0 0 5 2.69"}],["path",{d:"M21 9.3V5"}],["path",{d:"M3 5v14a9 3 0 0 0 6.47 2.88"}],["path",{d:"M12 12v4h4"}],["path",{d:"M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"}]];var yf=[["path",{d:"M21 11.693V5"}],["path",{d:"m22 22-1.875-1.875"}],["path",{d:"M3 12a9 3 0 0 0 8.697 2.998"}],["path",{d:"M3 5v14a9 3 0 0 0 9.28 2.999"}],["circle",{cx:"18",cy:"18",r:"3"}],["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}]];var bf=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5V19A9 3 0 0 0 15 21.84"}],["path",{d:"M21 5V8"}],["path",{d:"M21 12L18 17H22L19 22"}],["path",{d:"M3 12A9 3 0 0 0 14.59 14.87"}]];var Cf=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5"}],["path",{d:"M3 12A9 3 0 0 0 21 12"}]];var wf=[["path",{d:"m13 21-3-3 3-3"}],["path",{d:"M20 18H10"}],["path",{d:"M3 11h.01"}],["rect",{x:"6",y:"3",width:"5",height:"8",rx:"2.5"}]];var Sf=[["path",{d:"M10 18h10"}],["path",{d:"m17 21 3-3-3-3"}],["path",{d:"M3 11h.01"}],["rect",{x:"15",y:"3",width:"5",height:"8",rx:"2.5"}],["rect",{x:"6",y:"3",width:"5",height:"8",rx:"2.5"}]];var Af=[["path",{d:"M10.162 3.167A10 10 0 0 0 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006 10 10 0 0 0-8.161-9.826"}],["path",{d:"M20.804 14.869a9 9 0 0 1-17.608 0"}],["circle",{cx:"12",cy:"4",r:"2"}]];var kf=[["path",{d:"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"}],["path",{d:"m12 9 6 6"}],["path",{d:"m18 9-6 6"}]];var Hf=[["circle",{cx:"19",cy:"19",r:"2"}],["circle",{cx:"5",cy:"5",r:"2"}],["path",{d:"M6.48 3.66a10 10 0 0 1 13.86 13.86"}],["path",{d:"m6.41 6.41 11.18 11.18"}],["path",{d:"M3.66 6.48a10 10 0 0 0 13.86 13.86"}]];var Vf=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z"}],["path",{d:"M8 12h8"}]];var Pt=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}],["path",{d:"M9.2 9.2h.01"}],["path",{d:"m14.5 9.5-5 5"}],["path",{d:"M14.7 14.8h.01"}]];var Lf=[["path",{d:"M12 8v8"}],["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z"}],["path",{d:"M8 12h8"}]];var Pf=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"}]];var Bf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M15 9h.01"}],["path",{d:"M9 15h.01"}]];var Df=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M8 16h.01"}]];var _f=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M12 12h.01"}]];var Tf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M8 8h.01"}],["path",{d:"M8 16h.01"}],["path",{d:"M16 16h.01"}]];var zf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M8 8h.01"}],["path",{d:"M8 16h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M12 12h.01"}]];var Ff=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M16 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M8 8h.01"}],["path",{d:"M8 12h.01"}],["path",{d:"M8 16h.01"}]];var Rf=[["path",{d:"M12 3v14"}],["path",{d:"M5 10h14"}],["path",{d:"M5 21h14"}]];var qf=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];var $f=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 12h.01"}]];var Uf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];var Of=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"12",cy:"12",r:"5"}],["path",{d:"M12 12h.01"}]];var Ef=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"2"}]];var If=[["circle",{cx:"12",cy:"6",r:"1"}],["line",{x1:"5",x2:"19",y1:"12",y2:"12"}],["circle",{cx:"12",cy:"18",r:"1"}]];var Gf=[["path",{d:"M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8"}],["path",{d:"m17 6-2.891-2.891"}],["path",{d:"M2 15c3.333-3 6.667-3 10-3"}],["path",{d:"m2 2 20 20"}],["path",{d:"m20 9 .891.891"}],["path",{d:"M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1"}],["path",{d:"M3.109 14.109 4 15"}],["path",{d:"m6.5 12.5 1 1"}],["path",{d:"m7 18 2.891 2.891"}],["path",{d:"M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16"}]];var Wf=[["path",{d:"m10 16 1.5 1.5"}],["path",{d:"m14 8-1.5-1.5"}],["path",{d:"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"}],["path",{d:"m16.5 10.5 1 1"}],["path",{d:"m17 6-2.891-2.891"}],["path",{d:"M2 15c6.667-6 13.333 0 20-6"}],["path",{d:"m20 9 .891.891"}],["path",{d:"M3.109 14.109 4 15"}],["path",{d:"m6.5 12.5 1 1"}],["path",{d:"m7 18 2.891 2.891"}],["path",{d:"M9 22c1.798-1.998 2.518-3.995 2.807-5.993"}]];var Zf=[["path",{d:"M2 8h20"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M6 16h12"}]];var Nf=[["line",{x1:"12",x2:"12",y1:"2",y2:"22"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"}]];var Xf=[["path",{d:"M11.25 16.25h1.5L12 17z"}],["path",{d:"M16 14v.5"}],["path",{d:"M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"}],["path",{d:"M8 14v.5"}],["path",{d:"M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"}]];var Kf=[["path",{d:"M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3"}],["circle",{cx:"12",cy:"12",r:"3"}]];var jf=[["path",{d:"M10 12h.01"}],["path",{d:"M18 9V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h8"}],["path",{d:"M20 17v-2a2 2 0 1 0-4 0v2"}],["rect",{x:"14",y:"17",width:"8",height:"5",rx:"1"}]];var Qf=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];var Jf=[["circle",{cx:"12.1",cy:"12.1",r:"1"}]];var Yf=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];var ai=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var ti=[["path",{d:"m12.99 6.74 1.93 3.44"}],["path",{d:"M19.136 12a10 10 0 0 1-14.271 0"}],["path",{d:"m21 21-2.16-3.84"}],["path",{d:"m3 21 8.02-14.26"}],["circle",{cx:"12",cy:"5",r:"2"}]];var ei=[["path",{d:"M10 11h.01"}],["path",{d:"M14 6h.01"}],["path",{d:"M18 6h.01"}],["path",{d:"M6.5 13.1h.01"}],["path",{d:"M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3"}],["path",{d:"M17.4 9.9c-.8.8-2 .8-2.8 0"}],["path",{d:"M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7"}],["path",{d:"M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4"}]];var ri=[["path",{d:"M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z"}],["path",{d:"M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8"}],["path",{d:"M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3"}],["path",{d:"M18 6h4"}],["path",{d:"m5 10-2 8"}],["path",{d:"m7 18 2-8"}]];var oi=[["path",{d:"M10 10 7 7"}],["path",{d:"m10 14-3 3"}],["path",{d:"m14 10 3-3"}],["path",{d:"m14 14 3 3"}],["path",{d:"M14.205 4.139a4 4 0 1 1 5.439 5.863"}],["path",{d:"M19.637 14a4 4 0 1 1-5.432 5.868"}],["path",{d:"M4.367 10a4 4 0 1 1 5.438-5.862"}],["path",{d:"M9.795 19.862a4 4 0 1 1-5.429-5.873"}],["rect",{x:"10",y:"8",width:"4",height:"8",rx:"1"}]];var di=[["path",{d:"M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208"}]];var si=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];var li=[["path",{d:"m2 2 8 8"}],["path",{d:"m22 2-8 8"}],["ellipse",{cx:"12",cy:"9",rx:"10",ry:"5"}],["path",{d:"M7 13.4v7.9"}],["path",{d:"M12 14v8"}],["path",{d:"M17 13.4v7.9"}],["path",{d:"M2 9v8a10 5 0 0 0 20 0V9"}]];var pi=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];var hi=[["path",{d:"M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23"}],["path",{d:"m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"}]];var fi=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"}],["path",{d:"m2.5 21.5 1.4-1.4"}],["path",{d:"m20.1 3.9 1.4-1.4"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"}],["path",{d:"m9.6 14.4 4.8-4.8"}]];var ii=[["path",{d:"M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46"}],["path",{d:"M6 8.5c0-.75.13-1.47.36-2.14"}],["path",{d:"M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76"}],["path",{d:"M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var ni=[["path",{d:"M7 3.34V5a3 3 0 0 0 3 3"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M12 2a10 10 0 1 0 9.54 13"}],["path",{d:"M20 6V4a2 2 0 1 0-4 0v2"}],["rect",{width:"8",height:"5",x:"14",y:"6",rx:"1"}]];var ci=[["path",{d:"M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"}],["path",{d:"M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"}]];var Bt=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]];var ui=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a7 7 0 1 0 10 10"}]];var xi=[["circle",{cx:"11.5",cy:"12.5",r:"3.5"}],["path",{d:"M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z"}]];var mi=[["path",{d:"m2 2 20 20"}],["path",{d:"M20 14.347V14c0-6-4-12-8-12-1.078 0-2.157.436-3.157 1.19"}],["path",{d:"M6.206 6.21C4.871 8.4 4 11.2 4 14a8 8 0 0 0 14.568 4.568"}]];var Mi=[["path",{d:"M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12"}]];var vi=[["ellipse",{cx:"12",cy:"12",rx:"10",ry:"6"}]];var Dt=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"12",cy:"5",r:"1"}],["circle",{cx:"12",cy:"19",r:"1"}]];var _t=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];var gi=[["path",{d:"M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0"}],["path",{d:"M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0"}]];var yi=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}],["line",{x1:"19",x2:"5",y1:"5",y2:"19"}]];var bi=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];var Ci=[["path",{d:"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"}],["path",{d:"m5.082 11.09 8.828 8.828"}]];var wi=[["path",{d:"m15 20 3-3h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2l3 3z"}],["path",{d:"M6 8v1"}],["path",{d:"M10 8v1"}],["path",{d:"M14 8v1"}],["path",{d:"M18 8v1"}]];var Si=[["path",{d:"M4 10h12"}],["path",{d:"M4 14h9"}],["path",{d:"M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"}]];var Ai=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];var ki=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var Hi=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];var Vi=[["path",{d:"m15 18-.722-3.25"}],["path",{d:"M2 8a10.645 10.645 0 0 0 20 0"}],["path",{d:"m20 15-1.726-2.05"}],["path",{d:"m4 15 1.726-2.05"}],["path",{d:"m9 18 .722-3.25"}]];var Li=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var Pi=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Bi=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];var Di=[["path",{d:"M12 16h.01"}],["path",{d:"M16 16h.01"}],["path",{d:"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"}],["path",{d:"M8 16h.01"}]];var _i=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];var Ti=[["path",{d:"M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.5 15H9"}]];var zi=[["path",{d:"M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M6 8h4"}],["path",{d:"M6 18h4"}],["path",{d:"m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M14 8h4"}],["path",{d:"M14 18h4"}],["path",{d:"m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}]];var Fi=[["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M12 2v4"}],["path",{d:"m6.8 15-3.5 2"}],["path",{d:"m20.7 7-3.5 2"}],["path",{d:"M6.8 9 3.3 7"}],["path",{d:"m20.7 17-3.5-2"}],["path",{d:"m9 22 3-8 3 8"}],["path",{d:"M8 22h8"}],["path",{d:"M18 18.7a9 9 0 1 0-12 0"}]];var Ri=[["path",{d:"M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 12v-1"}],["path",{d:"M8 18v-2"}],["path",{d:"M8 7V6"}],["circle",{cx:"8",cy:"20",r:"2"}]];var Tt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m8 18 4-4"}],["path",{d:"M8 10v8h8"}]];var zt=[["path",{d:"M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.3"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m7.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88"}],["circle",{cx:"6",cy:"14",r:"3"}]];var qi=[["path",{d:"M14.5 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.8"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M11.7 14.2 7 17l-4.7-2.8"}],["path",{d:"M3 13.1a2 2 0 0 0-.999 1.76v3.24a2 2 0 0 0 .969 1.78L6 21.7a2 2 0 0 0 2.03.01L11 19.9a2 2 0 0 0 1-1.76V14.9a2 2 0 0 0-.97-1.78L8 11.3a2 2 0 0 0-2.03-.01z"}],["path",{d:"M7 17v5"}]];var Ft=[["path",{d:"M14 22h4a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M5 14a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1 1 1 0 0 1 1 1v2a1 1 0 0 0 1 1"}],["path",{d:"M9 22a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1"}]];var Rt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]];var qt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 18v-2"}],["path",{d:"M12 18v-4"}],["path",{d:"M16 18v-6"}]];var $t=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 18v-1"}],["path",{d:"M12 18v-6"}],["path",{d:"M16 18v-3"}]];var Ut=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m16 13-3.5 3.5-2-2L8 17"}]];var Ot=[["path",{d:"M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M4.017 11.512a6 6 0 1 0 8.466 8.475"}],["path",{d:"M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z"}]];var Et=[["path",{d:"M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m14 20 2 2 4-4"}]];var $i=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m9 15 2 2 4-4"}]];var Ui=[["path",{d:"M16 22h2a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v2.85"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 14v2.2l1.6 1"}],["circle",{cx:"8",cy:"16",r:"6"}]];var It=[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m5 16-3 3 3 3"}],["path",{d:"m9 22 3-3-3-3"}]];var Oi=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 12.5 8 15l2 2.5"}],["path",{d:"m14 12.5 2 2.5-2 2.5"}]];var Gt=[["path",{d:"M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8z"}],["path",{d:"M20 8v12a2 2 0 0 1-2 2h-4.182"}],["path",{d:"m3.305 19.53.923-.382"}],["path",{d:"M4 10.592V4a2 2 0 0 1 2-2h8"}],["path",{d:"m4.228 16.852-.924-.383"}],["path",{d:"m5.852 15.228-.383-.923"}],["path",{d:"m5.852 20.772-.383.924"}],["path",{d:"m8.148 15.228.383-.923"}],["path",{d:"m8.53 21.696-.382-.924"}],["path",{d:"m9.773 16.852.922-.383"}],["path",{d:"m9.773 19.148.922.383"}],["circle",{cx:"7",cy:"18",r:"3"}]];var Ei=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M9 10h6"}],["path",{d:"M12 13V7"}],["path",{d:"M9 17h6"}]];var Ii=[["path",{d:"M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 16h2v6"}],["path",{d:"M10 22h4"}],["rect",{x:"2",y:"16",width:"4",height:"6",rx:"2"}]];var Gi=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];var Wt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];var Wi=[["path",{d:"M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z"}]];var Zi=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"10",cy:"12",r:"2"}],["path",{d:"m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"}]];var K=[["path",{d:"M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0"}]];var Ni=[["path",{d:"M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M2 15h10"}],["path",{d:"m9 18 3-3-3-3"}]];var Zt=[["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M4 12v6"}],["path",{d:"M4 14h2"}],["path",{d:"M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var Nt=[["path",{d:"M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 17v-2a2 2 0 0 0-4 0v2"}],["rect",{width:"8",height:"5",x:"3",y:"17",rx:"1"}]];var Xt=[["path",{d:"M20 14V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M14 18h6"}]];var Xi=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 15h6"}]];var Ki=[["path",{d:"M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 20v-7l3 1.474"}],["circle",{cx:"6",cy:"20",r:"2"}]];var ji=[["path",{d:"M4.226 20.925A2 2 0 0 0 6 22h12a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.127"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m5 11-3 3"}],["path",{d:"m5 17-3-3h10"}]];var Kt=[["path",{d:"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"}],["path",{d:"M14.487 7.858A1 1 0 0 1 14 7V2"}],["path",{d:"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"}],["path",{d:"M8 18h1"}]];var jt=[["path",{d:"M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z"}]];var Qt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z"}]];var Jt=[["path",{d:"M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M14 19h6"}],["path",{d:"M17 16v6"}]];var Qi=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M9 15h6"}],["path",{d:"M12 18v-6"}]];var Yt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M12 17h.01"}],["path",{d:"M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"}]];var Ji=[["path",{d:"M20 10V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M16 14a2 2 0 0 0-2 2"}],["path",{d:"M16 22a2 2 0 0 1-2-2"}],["path",{d:"M20 14a2 2 0 0 1 2 2"}],["path",{d:"M20 22a2 2 0 0 0 2-2"}]];var ae=[["path",{d:"M11.1 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.589 3.588A2.4 2.4 0 0 1 20 8v3.25"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m21 22-2.88-2.88"}],["circle",{cx:"16",cy:"17",r:"3"}]];var Yi=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5"}],["path",{d:"M13.3 16.3 15 18"}]];var te=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 15h.01"}],["path",{d:"M11.5 13.5a2.5 2.5 0 0 1 0 3"}],["path",{d:"M15 12a5 5 0 0 1 0 6"}]];var an=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 12h8"}],["path",{d:"M10 11v2"}],["path",{d:"M8 17h8"}],["path",{d:"M14 16v2"}]];var tn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 13h2"}],["path",{d:"M14 13h2"}],["path",{d:"M8 17h2"}],["path",{d:"M14 17h2"}]];var en=[["path",{d:"M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m10 18 3-3-3-3"}]];var rn=[["path",{d:"M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1"}],["path",{d:"M16 16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"}],["path",{d:"M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z"}]];var on=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m8 16 2-2-2-2"}],["path",{d:"M12 18h4"}]];var dn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];var ee=[["path",{d:"M12 22h6a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M3 16v-1.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5V16"}],["path",{d:"M6 22h2"}],["path",{d:"M7 14v8"}]];var sn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M11 18h2"}],["path",{d:"M12 12v6"}],["path",{d:"M9 13v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5"}]];var ln=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 12v6"}],["path",{d:"m15 15-3-3-3 3"}]];var pn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M16 22a4 4 0 0 0-8 0"}],["circle",{cx:"12",cy:"15",r:"3"}]];var re=[["path",{d:"M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m10 17.843 3.033-1.755a.64.64 0 0 1 .967.56v4.704a.65.65 0 0 1-.967.56L10 20.157"}],["rect",{width:"7",height:"6",x:"3",y:"16",rx:"1"}]];var hn=[["path",{d:"M4 11.55V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-1.95"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 15a5 5 0 0 1 0 6"}],["path",{d:"M8 14.502a.5.5 0 0 0-.826-.381l-1.893 1.631a1 1 0 0 1-.651.243H3.5a.5.5 0 0 0-.5.501v3.006a.5.5 0 0 0 .5.501h1.129a1 1 0 0 1 .652.243l1.893 1.633a.5.5 0 0 0 .826-.38z"}]];var oe=[["path",{d:"M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m15 17 5 5"}],["path",{d:"m20 17-5 5"}]];var fn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m14.5 12.5-5 5"}],["path",{d:"m9.5 12.5 5 5"}]];var nn=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}]];var cn=[["path",{d:"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"}],["path",{d:"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"}],["path",{d:"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"}]];var un=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];var de=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]];var xn=[["path",{d:"M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5"}],["path",{d:"M9 18h8"}],["path",{d:"M18 3h-3"}],["path",{d:"M11 3a6 6 0 0 0-6 6v11"}],["path",{d:"M5 13h4"}],["path",{d:"M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z"}]];var mn=[["path",{d:"M18 12.47v.03m0-.5v.47m-.475 5.056A6.744 6.744 0 0 1 15 18c-3.56 0-7.56-2.53-8.5-6 .348-1.28 1.114-2.433 2.121-3.38m3.444-2.088A8.802 8.802 0 0 1 15 6c3.56 0 6.06 2.54 7 6-.309 1.14-.786 2.177-1.413 3.058"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33m7.48-4.372A9.77 9.77 0 0 1 16 6.07m0 11.86a9.77 9.77 0 0 1-1.728-3.618"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4M2 2l20 20"}]];var Mn=[["path",{d:"M2 16s9-15 20-4C11 23 2 8 2 8"}]];var vn=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];var gn=[["path",{d:"m17.586 11.414-5.93 5.93a1 1 0 0 1-8-8l3.137-3.137a.707.707 0 0 1 1.207.5V10"}],["path",{d:"M20.414 8.586 22 7"}],["circle",{cx:"19",cy:"10",r:"2"}]];var yn=[["path",{d:"M4 11h1"}],["path",{d:"M8 15a2 2 0 0 1-4 0V3a1 1 0 0 1 1-1h.5C14 2 20 9 20 18v4"}],["circle",{cx:"18",cy:"18",r:"2"}]];var bn=[["path",{d:"M16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}],["path",{d:"m2 2 20 20"}],["path",{d:"M4 22V4"}],["path",{d:"M7.656 2H8c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10.347"}]];var Cn=[["path",{d:"M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5"}]];var wn=[["path",{d:"M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5"}]];var Sn=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];var An=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];var kn=[["path",{d:"M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z"}],["path",{d:"m5 22 14-4"}],["path",{d:"m5 18 14 4"}]];var Hn=[["path",{d:"M11.652 6H18"}],["path",{d:"M12 13v1"}],["path",{d:"M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V6"}],["path",{d:"m2 2 20 20"}],["path",{d:"M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8a4 4 0 0 0-.55 1.007"}]];var Vn=[["path",{d:"M12 13v1"}],["path",{d:"M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z"}],["path",{d:"M6 6h12"}]];var Ln=[["path",{d:"M10 2v2.343"}],["path",{d:"M14 2v6.343"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563"}],["path",{d:"M6.453 15H15"}],["path",{d:"M8.5 2h7"}]];var Pn=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{d:"M6.453 15h11.094"}],["path",{d:"M8.5 2h7"}]];var Bn=[["path",{d:"M10 2v6.292a7 7 0 1 0 4 0V2"}],["path",{d:"M5 15h14"}],["path",{d:"M8.5 2h7"}]];var Dn=[["path",{d:"m3 7 5 5-5 5V7"}],["path",{d:"m21 7-5 5 5 5V7"}],["path",{d:"M12 20v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 2v2"}]];var _n=[["path",{d:"m17 3-5 5-5-5h10"}],["path",{d:"m17 21-5-5-5 5h10"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}]];var Tn=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];var zn=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"}],["path",{d:"M12 7.5V9"}],["path",{d:"M7.5 12H9"}],["path",{d:"M16.5 12H15"}],["path",{d:"M12 16.5V15"}],["path",{d:"m8 8 1.88 1.88"}],["path",{d:"M14.12 9.88 16 8"}],["path",{d:"m8 16 1.88-1.88"}],["path",{d:"M14.12 14.12 16 16"}]];var Fn=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Rn=[["path",{d:"M2 12h6"}],["path",{d:"M22 12h-6"}],["path",{d:"M12 2v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 20v2"}],["path",{d:"m19 9-3 3 3 3"}],["path",{d:"m5 15 3-3-3-3"}]];var qn=[["path",{d:"M12 22v-6"}],["path",{d:"M12 8V2"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}],["path",{d:"m15 19-3-3-3 3"}],["path",{d:"m15 5-3 3-3-3"}]];var $n=[["circle",{cx:"15",cy:"19",r:"2"}],["path",{d:"M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1"}],["path",{d:"M15 11v-1"}],["path",{d:"M15 17v-2"}]];var Un=[["path",{d:"M12 6v8l3-3 3 3V6"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"}]];var On=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"m9 13 2 2 4-4"}]];var En=[["path",{d:"M16 14v2.2l1.6 1"}],["path",{d:"M7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2"}],["circle",{cx:"16",cy:"16",r:"6"}]];var In=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M2 10h20"}]];var se=[["path",{d:"M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3"}],["path",{d:"m14.305 19.53.923-.382"}],["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m16.852 15.228-.383-.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["circle",{cx:"18",cy:"18",r:"3"}]];var Gn=[["path",{d:"M10 10.5 8 13l2 2.5"}],["path",{d:"m14 10.5 2 2.5-2 2.5"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"}]];var Wn=[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"}],["circle",{cx:"12",cy:"13",r:"1"}]];var Zn=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M12 10v6"}],["path",{d:"m15 13-3 3-3-3"}]];var Nn=[["path",{d:"M18 19a5 5 0 0 1-5-5v8"}],["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"}],["circle",{cx:"13",cy:"12",r:"2"}],["circle",{cx:"20",cy:"19",r:"2"}]];var Xn=[["circle",{cx:"12",cy:"13",r:"2"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M14 13h3"}],["path",{d:"M7 13h3"}]];var Kn=[["path",{d:"M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417"}],["path",{d:"M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}]];var jn=[["path",{d:"M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"}],["path",{d:"M2 13h10"}],["path",{d:"m9 16 3-3-3-3"}]];var Qn=[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"}],["path",{d:"M8 10v4"}],["path",{d:"M12 10v2"}],["path",{d:"M16 10v6"}]];var Jn=[["path",{d:"M13 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.36"}],["path",{d:"M19 12v6"}],["path",{d:"M19 14h2"}],["circle",{cx:"19",cy:"20",r:"2"}]];var Yn=[["rect",{width:"8",height:"5",x:"14",y:"17",rx:"1"}],["path",{d:"M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"}],["path",{d:"M20 17v-2a2 2 0 1 0-4 0v2"}]];var ac=[["path",{d:"M9 13h6"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]];var tc=[["path",{d:"m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"}],["circle",{cx:"14",cy:"15",r:"1"}]];var ec=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];var rc=[["path",{d:"M2 7.5V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-1.5"}],["path",{d:"M2 13h10"}],["path",{d:"m5 10-3 3 3 3"}]];var le=[["path",{d:"M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5"}],["path",{d:"M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];var oc=[["path",{d:"M12 10v6"}],["path",{d:"M9 13h6"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]];var dc=[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"}],["circle",{cx:"12",cy:"13",r:"2"}],["path",{d:"M12 15v5"}]];var sc=[["circle",{cx:"11.5",cy:"12.5",r:"2.5"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M13.3 14.3 15 16"}]];var lc=[["path",{d:"M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1"}],["path",{d:"m21 21-1.9-1.9"}],["circle",{cx:"17",cy:"17",r:"3"}]];var pc=[["path",{d:"M2 9.35V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7"}],["path",{d:"m8 16 3-3-3-3"}]];var hc=[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5"}],["path",{d:"M12 10v4h4"}],["path",{d:"m12 14 1.535-1.605a5 5 0 0 1 8 1.5"}],["path",{d:"M22 22v-4h-4"}],["path",{d:"m22 18-1.535 1.605a5 5 0 0 1-8-1.5"}]];var fc=[["path",{d:"M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"}],["path",{d:"M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"}],["path",{d:"M3 5a2 2 0 0 0 2 2h3"}],["path",{d:"M3 3v13a2 2 0 0 0 2 2h3"}]];var ic=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M12 10v6"}],["path",{d:"m9 13 3-3 3 3"}]];var nc=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"m9.5 10.5 5 5"}],["path",{d:"m14.5 10.5-5 5"}]];var cc=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]];var uc=[["path",{d:"M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z"}],["path",{d:"M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1"}]];var xc=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var mc=[["path",{d:"M12 12H5a2 2 0 0 0-2 2v5"}],["path",{d:"M15 19h7"}],["path",{d:"M16 19V2"}],["path",{d:"M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828"}],["path",{d:"M7 19h4"}],["circle",{cx:"13",cy:"19",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var Mc=[["path",{d:"m15 17 5-5-5-5"}],["path",{d:"M4 18v-2a4 4 0 0 1 4-4h12"}]];var vc=[["path",{d:"M4 14h6"}],["path",{d:"M4 2h10"}],["rect",{x:"4",y:"18",width:"16",height:"4",rx:"1"}],["rect",{x:"4",y:"6",width:"16",height:"4",rx:"1"}]];var gc=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];var yc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M16 16s-1.5-2-4-2-4 2-4 2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];var bc=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 9h11"}]];var Cc=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]];var wc=[["path",{d:"M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348"}],["path",{d:"M16 6h6"}],["path",{d:"M19 3v6"}]];var pe=[["path",{d:"M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473"}],["path",{d:"m16.5 3.5 5 5"}],["path",{d:"m21.5 3.5-5 5"}]];var he=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"}]];var Sc=[["path",{d:"M2 7v10"}],["path",{d:"M6 5v14"}],["rect",{width:"12",height:"18",x:"10",y:"3",rx:"2"}]];var Ac=[["path",{d:"M2 3v18"}],["rect",{width:"12",height:"18",x:"6",y:"3",rx:"2"}],["path",{d:"M22 3v18"}]];var kc=[["rect",{width:"18",height:"14",x:"3",y:"3",rx:"2"}],["path",{d:"M4 21h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 21h1"}],["path",{d:"M19 21h1"}]];var Hc=[["path",{d:"M7 2h10"}],["path",{d:"M5 6h14"}],["rect",{width:"18",height:"12",x:"3",y:"10",rx:"2"}]];var Vc=[["path",{d:"M3 2h18"}],["rect",{width:"18",height:"12",x:"3",y:"6",rx:"2"}],["path",{d:"M3 22h18"}]];var Lc=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];var Pc=[["path",{d:"M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z"}],["path",{d:"M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z"}],["path",{d:"M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z"}],["path",{d:"M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z"}]];var Bc=[["line",{x1:"6",x2:"10",y1:"12",y2:"12"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"15",x2:"15.01",y1:"13",y2:"13"}],["line",{x1:"18",x2:"18.01",y1:"11",y2:"11"}],["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];var Dc=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];var _c=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381"}],["path",{d:"m16 16 6-6"}],["path",{d:"m21.5 10.5-8-8"}],["path",{d:"m8 8 6-6"}],["path",{d:"m8.5 7.5 8 8"}]];var Tc=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];var zc=[["path",{d:"M11.5 21a7.5 7.5 0 1 1 7.35-9"}],["path",{d:"M13 12V3"}],["path",{d:"M4 21h16"}],["path",{d:"M9 12V3"}]];var Fc=[["path",{d:"M9 10h.01"}],["path",{d:"M15 10h.01"}],["path",{d:"M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"}]];var Rc=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];var qc=[["path",{d:"M15 6a9 9 0 0 0-9 9V3"}],["path",{d:"M21 18h-6"}],["circle",{cx:"18",cy:"6",r:"3"}],["circle",{cx:"6",cy:"18",r:"3"}]];var $c=[["path",{d:"M6 3v12"}],["path",{d:"M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"}],["path",{d:"M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"}],["path",{d:"M15 6a9 9 0 0 0-9 9"}],["path",{d:"M18 15v6"}],["path",{d:"M21 18h-6"}]];var Uc=[["path",{d:"M15 6a9 9 0 0 0-9 9V3"}],["circle",{cx:"18",cy:"6",r:"3"}],["circle",{cx:"6",cy:"18",r:"3"}]];var fe=[["circle",{cx:"12",cy:"12",r:"3"}],["line",{x1:"3",x2:"9",y1:"12",y2:"12"}],["line",{x1:"15",x2:"21",y1:"12",y2:"12"}]];var Oc=[["path",{d:"M12 3v6"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M12 15v6"}]];var Ec=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M12 6h5a2 2 0 0 1 2 2v7"}],["path",{d:"m15 9-3-3 3-3"}],["circle",{cx:"19",cy:"18",r:"3"}],["path",{d:"M12 18H7a2 2 0 0 1-2-2V9"}],["path",{d:"m9 15 3 3-3 3"}]];var Ic=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9"}]];var Gc=[["circle",{cx:"12",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["circle",{cx:"18",cy:"6",r:"3"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"}],["path",{d:"M12 12v3"}]];var Wc=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M5 9v6"}],["circle",{cx:"5",cy:"18",r:"3"}],["path",{d:"M12 3v18"}],["circle",{cx:"19",cy:"6",r:"3"}],["path",{d:"M16 15.7A9 9 0 0 0 19 9"}]];var Zc=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M6 21V9a9 9 0 0 0 9 9"}]];var Nc=[["path",{d:"M12 6h4a2 2 0 0 1 2 2v7"}],["path",{d:"M6 12v9"}],["path",{d:"M9 3 3 9"}],["path",{d:"M9 9 3 3"}],["circle",{cx:"18",cy:"18",r:"3"}]];var Xc=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M5 9v12"}],["circle",{cx:"19",cy:"18",r:"3"}],["path",{d:"m15 9-3-3 3-3"}],["path",{d:"M12 6h5a2 2 0 0 1 2 2v7"}]];var Kc=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M6 9v12"}],["path",{d:"m21 3-6 6"}],["path",{d:"m21 9-6-6"}],["path",{d:"M18 11.5V15"}],["circle",{cx:"18",cy:"18",r:"3"}]];var jc=[["circle",{cx:"5",cy:"6",r:"3"}],["path",{d:"M5 9v12"}],["path",{d:"m15 9-3-3 3-3"}],["path",{d:"M12 6h5a2 2 0 0 1 2 2v3"}],["path",{d:"M19 15v6"}],["path",{d:"M22 18h-6"}]];var Qc=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M6 9v12"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v3"}],["path",{d:"M18 15v6"}],["path",{d:"M21 18h-6"}]];var Jc=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M18 6V5"}],["path",{d:"M18 11v-1"}],["line",{x1:"6",x2:"6",y1:"9",y2:"21"}]];var Yc=[["circle",{cx:"18",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7"}],["line",{x1:"6",x2:"6",y1:"9",y2:"21"}]];var au=[["path",{d:"M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z"}],["path",{d:"M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"}]];var tu=[["circle",{cx:"6",cy:"15",r:"4"}],["circle",{cx:"18",cy:"15",r:"4"}],["path",{d:"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M2.5 13 5 7c.7-1.3 1.4-2 3-2"}],["path",{d:"M21.5 13 19 7c-.7-1.3-1.5-2-3-2"}]];var eu=[["path",{d:"m15 6 2 2 4-4"}],["path",{d:"M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10"}]];var ru=[["path",{d:"M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13"}],["path",{d:"M2 12h8.5"}],["path",{d:"M20 6V4a2 2 0 1 0-4 0v2"}],["rect",{width:"8",height:"5",x:"14",y:"6",rx:"1"}]];var ou=[["path",{d:"M10.114 4.462A14.5 14.5 0 0 1 12 2a10 10 0 0 1 9.313 13.643"}],["path",{d:"M15.557 15.556A14.5 14.5 0 0 1 12 22 10 10 0 0 1 4.929 4.929"}],["path",{d:"M15.892 10.234A14.5 14.5 0 0 0 12 2a10 10 0 0 0-3.643.687"}],["path",{d:"M17.656 12H22"}],["path",{d:"M19.071 19.071A10 10 0 0 1 12 22 14.5 14.5 0 0 1 8.44 8.45"}],["path",{d:"M2 12h10"}],["path",{d:"m2 2 20 20"}]];var du=[["path",{d:"m16 3 5 5"}],["path",{d:"M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10"}],["path",{d:"m21 3-5 5"}]];var su=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var lu=[["path",{d:"M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2"}],["path",{d:"M2 21V3"}],["path",{d:"M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3"}],["circle",{cx:"16",cy:"11",r:"2"}],["circle",{cx:"8",cy:"11",r:"2"}]];var pu=[["path",{d:"M12 13V2l8 4-8 4"}],["path",{d:"M20.561 10.222a9 9 0 1 1-12.55-5.29"}],["path",{d:"M8.002 9.997a5 5 0 1 0 8.9 2.02"}]];var hu=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]];var fu=[["path",{d:"M22 5V2l-5.89 5.89"}],["circle",{cx:"16.6",cy:"15.89",r:"3"}],["circle",{cx:"8.11",cy:"7.4",r:"3"}],["circle",{cx:"12.35",cy:"11.65",r:"3"}],["circle",{cx:"13.91",cy:"5.85",r:"3"}],["circle",{cx:"18.15",cy:"10.09",r:"3"}],["circle",{cx:"6.56",cy:"13.2",r:"3"}],["circle",{cx:"10.8",cy:"17.44",r:"3"}],["circle",{cx:"5",cy:"19",r:"3"}]];var ie=[["path",{d:"M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"}],["path",{d:"m16 19 2 2 4-4"}]];var ne=[["path",{d:"M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"}],["path",{d:"M16 19h6"}],["path",{d:"M19 22v-6"}]];var ce=[["path",{d:"M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"}],["path",{d:"m16 16 5 5"}],["path",{d:"m16 21 5-5"}]];var ue=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var iu=[["path",{d:"M15 3v18"}],["path",{d:"M3 12h18"}],["path",{d:"M9 3v18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var nu=[["circle",{cx:"12",cy:"9",r:"1"}],["circle",{cx:"19",cy:"9",r:"1"}],["circle",{cx:"5",cy:"9",r:"1"}],["circle",{cx:"12",cy:"15",r:"1"}],["circle",{cx:"19",cy:"15",r:"1"}],["circle",{cx:"5",cy:"15",r:"1"}]];var j=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]];var cu=[["circle",{cx:"9",cy:"12",r:"1"}],["circle",{cx:"9",cy:"5",r:"1"}],["circle",{cx:"9",cy:"19",r:"1"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"15",cy:"5",r:"1"}],["circle",{cx:"15",cy:"19",r:"1"}]];var uu=[["path",{d:"M3 7V5c0-1.1.9-2 2-2h2"}],["path",{d:"M17 3h2c1.1 0 2 .9 2 2v2"}],["path",{d:"M21 17v2c0 1.1-.9 2-2 2h-2"}],["path",{d:"M7 21H5c-1.1 0-2-.9-2-2v-2"}],["rect",{width:"7",height:"5",x:"7",y:"7",rx:"1"}],["rect",{width:"7",height:"5",x:"10",y:"12",rx:"1"}]];var xu=[["path",{d:"m11.9 12.1 4.514-4.514"}],["path",{d:"M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z"}],["path",{d:"m6 16 2 2"}],["path",{d:"M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z"}]];var mu=[["circle",{cx:"12",cy:"5",r:"1"}],["circle",{cx:"19",cy:"5",r:"1"}],["circle",{cx:"5",cy:"5",r:"1"}],["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}],["circle",{cx:"12",cy:"19",r:"1"}],["circle",{cx:"19",cy:"19",r:"1"}],["circle",{cx:"5",cy:"19",r:"1"}]];var Mu=[["path",{d:"M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856"}],["path",{d:"M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288"}],["path",{d:"M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025"}],["path",{d:"m8.5 16.5-1-1"}]];var vu=[["path",{d:"M12 16H4a2 2 0 1 1 0-4h16a2 2 0 1 1 0 4h-4.25"}],["path",{d:"M5 12a2 2 0 0 1-2-2 9 7 0 0 1 18 0 2 2 0 0 1-2 2"}],["path",{d:"M5 16a2 2 0 0 0-2 2 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 2 2 0 0 0-2-2q0 0 0 0"}],["path",{d:"m6.67 12 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2"}]];var gu=[["path",{d:"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"}],["path",{d:"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 16 6 6"}],["circle",{cx:"16",cy:"9",r:"2.9"}],["circle",{cx:"6",cy:"5",r:"3"}]];var yu=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];var bu=[["path",{d:"M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0"}],["path",{d:"M13.888 9.662A2 2 0 0 0 17 8V5A2 2 0 1 0 13 5"}],["path",{d:"M9 5A2 2 0 1 0 5 5V10"}],["path",{d:"M9 7V4A2 2 0 1 1 13 4V7.268"}]];var xe=[["path",{d:"M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4"}],["path",{d:"M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5"}],["path",{d:"M6 14a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0"}]];var Cu=[["path",{d:"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"}],["path",{d:"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95"}],["path",{d:"m2 15 6 6"}],["path",{d:"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"}]];var me=[["path",{d:"M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"}],["path",{d:"m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"}],["path",{d:"m2 13 6 6"}]];var wu=[["path",{d:"M18 12.5V10a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4"}],["path",{d:"M14 11V9a2 2 0 1 0-4 0v2"}],["path",{d:"M10 10.5V5a2 2 0 1 0-4 0v9"}],["path",{d:"m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5"}]];var Su=[["path",{d:"M12 3V2"}],["path",{d:"m15.4 17.4 3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5"}],["path",{d:"M2 14h12a2 2 0 0 1 0 4h-2"}],["path",{d:"M4 10h16"}],["path",{d:"M5 10a7 7 0 0 1 14 0"}],["path",{d:"M5 14v6a1 1 0 0 1-1 1H2"}]];var Au=[["path",{d:"M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z"}],["path",{d:"M8 11V6a4 4 0 0 1 8 0v5"}]];var ku=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];var Hu=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"}],["path",{d:"m21 3 1 11h-2"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"}],["path",{d:"M3 4h8"}]];var Vu=[["path",{d:"M12 2v8"}],["path",{d:"m16 6-4 4-4-4"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 18h.01"}]];var Lu=[["path",{d:"m16 6-4-4-4 4"}],["path",{d:"M12 2v8"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 18h.01"}]];var Pu=[["path",{d:"M10 16h.01"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["path",{d:"M21.946 12.013H2.054"}],["path",{d:"M6 16h.01"}]];var Bu=[["path",{d:"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"}],["path",{d:"M14 6a6 6 0 0 1 6 6v3"}],["path",{d:"M4 15v-3a6 6 0 0 1 6-6"}],["rect",{x:"2",y:"15",width:"20",height:"4",rx:"1"}]];var Du=[["line",{x1:"4",x2:"20",y1:"9",y2:"9"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21"}]];var _u=[["path",{d:"M14 18a2 2 0 0 0-4 0"}],["path",{d:"m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"}],["path",{d:"M2 11h20"}],["circle",{cx:"17",cy:"18",r:"3"}],["circle",{cx:"7",cy:"18",r:"3"}]];var Tu=[["path",{d:"m5.2 6.2 1.4 1.4"}],["path",{d:"M2 13h2"}],["path",{d:"M20 13h2"}],["path",{d:"m17.4 7.6 1.4-1.4"}],["path",{d:"M22 17H2"}],["path",{d:"M22 21H2"}],["path",{d:"M16 13a4 4 0 0 0-8 0"}],["path",{d:"M12 5V2.5"}]];var zu=[["path",{d:"M10 12H6"}],["path",{d:"M10 15V9"}],["path",{d:"M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z"}],["path",{d:"M6 15V9"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];var Fu=[["path",{d:"M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1l2 2h12l2-2h1a1 1 0 0 0 1-1Z"}],["path",{d:"M7.5 12h9"}]];var Ru=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"m17 12 3-2v8"}]];var qu=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1"}]];var $u=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2"}],["path",{d:"M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2"}]];var Uu=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["path",{d:"M17 13v-3h4"}],["path",{d:"M17 17.7c.4.2.8.3 1.3.3 1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17"}]];var Ou=[["path",{d:"M12 18V6"}],["path",{d:"M17 10v3a1 1 0 0 0 1 1h3"}],["path",{d:"M21 10v8"}],["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}]];var Eu=[["path",{d:"M4 12h8"}],["path",{d:"M4 18V6"}],["path",{d:"M12 18V6"}],["circle",{cx:"19",cy:"16",r:"2"}],["path",{d:"M20 10c-2 2-3 3.5-3 6"}]];var Iu=[["path",{d:"M6 12h12"}],["path",{d:"M6 20V4"}],["path",{d:"M18 20V4"}]];var Gu=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]];var Wu=[["path",{d:"M21 14h-1.343"}],["path",{d:"M9.128 3.47A9 9 0 0 1 21 12v3.343"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3"}],["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364"}]];var Zu=[["path",{d:"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"}],["path",{d:"M21 16v2a4 4 0 0 1-4 4h-5"}]];var Nu=[["path",{d:"M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15"}],["path",{d:"M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z"}]];var Xu=[["path",{d:"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762"}]];var Ku=[["path",{d:"M10.5 4.893a5.5 5.5 0 0 1 1.091.931.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 1.872-1.002 3.356-2.187 4.655"}],["path",{d:"m16.967 16.967-3.459 3.346a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 2.747-4.761"}],["path",{d:"m2 2 20 20"}]];var ju=[["path",{d:"m14.876 18.99-1.368 1.323a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.244 1.572"}],["path",{d:"M15 15h6"}]];var Qu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}],["path",{d:"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"}]];var Ju=[["path",{d:"m14.479 19.374-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49"}],["path",{d:"M15 15h6"}],["path",{d:"M18 12v6"}]];var Yu=[["path",{d:"m15.5 12.5 5 5"}],["path",{d:"m20.5 12.5-5 5"}],["path",{d:"M21.955 8.774a5.5 5.5 0 0 0-9.546-2.95.6.6 0 0 1-.818 0A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 2.57.352"}]];var a4=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var t4=[["path",{d:"M11 8c2-3-2-3 0-6"}],["path",{d:"M15.5 8c2-3-2-3 0-6"}],["path",{d:"M6 10h.01"}],["path",{d:"M6 14h.01"}],["path",{d:"M10 16v-4"}],["path",{d:"M14 16v-4"}],["path",{d:"M18 16v-4"}],["path",{d:"M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"}],["path",{d:"M5 20v2"}],["path",{d:"M19 20v2"}]];var e4=[["path",{d:"M11 17v4"}],["path",{d:"M14 3v8a2 2 0 0 0 2 2h5.865"}],["path",{d:"M17 17v4"}],["path",{d:"M18 17a4 4 0 0 0 4-4 8 6 0 0 0-8-6 6 5 0 0 0-6 5v3a2 2 0 0 0 2 2z"}],["path",{d:"M2 10v5"}],["path",{d:"M6 3h16"}],["path",{d:"M7 21h14"}],["path",{d:"M8 13H2"}]];var r4=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}]];var o4=[["path",{d:"m9 11-6 6v3h9l3-3"}],["path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"}]];var d4=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];var s4=[["path",{d:"M10.82 16.12c1.69.6 3.91.79 5.18.85.28.01.53-.09.7-.27"}],["path",{d:"M11.14 20.57c.52.24 2.44 1.12 4.08 1.37.46.06.86-.25.9-.71.12-1.52-.3-3.43-.5-4.28"}],["path",{d:"M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .7-.26"}],["path",{d:"M17.99 5.52a20.83 20.83 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-1.17.1-2.5.02-3.9-.25"}],["path",{d:"M20.57 11.14c.24.52 1.12 2.44 1.37 4.08.04.3-.08.59-.31.75"}],["path",{d:"M4.93 4.93a10 10 0 0 0-.67 13.4c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.85.85 0 0 0 .48-.24"}],["path",{d:"M5.52 17.99c1.05.95 2.91 2.42 4.5 3.15a.8.8 0 0 0 1.13-.68c.2-2.34-.33-5.3-1.57-8.28"}],["path",{d:"M8.35 2.68a10 10 0 0 1 9.98 1.58c.43.35.4.96-.12 1.17-1.5.6-4.3.98-6.07 1.05"}],["path",{d:"m2 2 20 20"}]];var l4=[["path",{d:"M10.82 16.12c1.69.6 3.91.79 5.18.85.55.03 1-.42.97-.97-.06-1.27-.26-3.5-.85-5.18"}],["path",{d:"M11.5 6.5c1.64 0 5-.38 6.71-1.07.52-.2.55-.82.12-1.17A10 10 0 0 0 4.26 18.33c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.88.88 0 0 0 .73-.74c.3-2.14-.15-3.5-.61-4.88"}],["path",{d:"M15.62 16.95c.2.85.62 2.76.5 4.28a.77.77 0 0 1-.9.7 16.64 16.64 0 0 1-4.08-1.36"}],["path",{d:"M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .96-.96 17.68 17.68 0 0 0-.9-4.87"}],["path",{d:"M16.94 15.62c.86.2 2.77.62 4.29.5a.77.77 0 0 0 .7-.9 16.64 16.64 0 0 0-1.36-4.08"}],["path",{d:"M17.99 5.52a20.82 20.82 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-2.33.2-5.3-.32-8.27-1.57"}],["path",{d:"M4.93 4.93 3 3a.7.7 0 0 1 0-1"}],["path",{d:"M9.58 12.18c1.24 2.98 1.77 5.95 1.57 8.28a.8.8 0 0 1-1.13.68 20.82 20.82 0 0 1-4.5-3.15"}]];var p4=[["path",{d:"M12 7v4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M14 9h-4"}],["path",{d:"M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"}],["path",{d:"M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"}]];var h4=[["path",{d:"M10 22v-6.57"}],["path",{d:"M12 11h.01"}],["path",{d:"M12 7h.01"}],["path",{d:"M14 15.43V22"}],["path",{d:"M15 16a5 5 0 0 0-6 0"}],["path",{d:"M16 11h.01"}],["path",{d:"M16 7h.01"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 7h.01"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];var f4=[["path",{d:"M5 22h14"}],["path",{d:"M5 2h14"}],["path",{d:"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"}],["path",{d:"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"}]];var i4=[["path",{d:"M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var n4=[["path",{d:"M10 12V8.964"}],["path",{d:"M14 12V8.964"}],["path",{d:"M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z"}],["path",{d:"M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2"}]];var c4=[["path",{d:"M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35"}],["path",{d:"M14.8 12.4A1 1 0 0 0 14 12h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M15 18h6"}],["path",{d:"M18 15v6"}]];var u4=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];var Me=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var ve=[["path",{d:"M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0"}],["path",{d:"M12.14 11a3.5 3.5 0 1 1 6.71 0"}],["path",{d:"M15.5 6.5a3.5 3.5 0 1 0-7 0"}]];var ge=[["path",{d:"m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11"}],["path",{d:"M17 7A5 5 0 0 0 7 7"}],["path",{d:"M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4"}]];var x4=[["path",{d:"M13.5 8h-3"}],["path",{d:"m15 2-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3"}],["path",{d:"M16.899 22A5 5 0 0 0 7.1 22"}],["path",{d:"m9 2 3 6"}],["circle",{cx:"12",cy:"15",r:"3"}]];var m4=[["path",{d:"M16 10h2"}],["path",{d:"M16 14h2"}],["path",{d:"M6.17 15a3 3 0 0 1 5.66 0"}],["circle",{cx:"9",cy:"11",r:"2"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]];var M4=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];var v4=[["path",{d:"M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"}],["line",{x1:"16",x2:"22",y1:"5",y2:"5"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];var g4=[["line",{x1:"2",x2:"22",y1:"2",y2:"22"}],["path",{d:"M10.41 10.41a2 2 0 1 1-2.83-2.83"}],["line",{x1:"13.5",x2:"6",y1:"13.5",y2:"21"}],["line",{x1:"18",x2:"21",y1:"12",y2:"15"}],["path",{d:"M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59"}],["path",{d:"M21 15V5a2 2 0 0 0-2-2H9"}]];var y4=[["path",{d:"M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"}],["path",{d:"M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}],["path",{d:"m6 21 5-5"}],["circle",{cx:"9",cy:"9",r:"2"}]];var b4=[["path",{d:"M16 5h6"}],["path",{d:"M19 2v6"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}],["circle",{cx:"9",cy:"9",r:"2"}]];var C4=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19.5 3-3 3 3"}],["path",{d:"M17 22v-5.5"}],["circle",{cx:"9",cy:"9",r:"2"}]];var w4=[["path",{d:"M16 3h5v5"}],["path",{d:"M17 21h2a2 2 0 0 0 2-2"}],["path",{d:"M21 12v3"}],["path",{d:"m21 3-5 5"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2"}],["path",{d:"m5 21 4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19"}],["path",{d:"M9 3h3"}],["rect",{x:"3",y:"11",width:"10",height:"10",rx:"1"}]];var S4=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];var A4=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2"}]];var k4=[["path",{d:"M12 3v12"}],["path",{d:"m8 11 4 4 4-4"}],["path",{d:"M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4"}]];var H4=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}]];var V4=[["path",{d:"M6 3h12"}],["path",{d:"M6 8h12"}],["path",{d:"m6 13 8.5 8"}],["path",{d:"M6 13h3"}],["path",{d:"M9 13c6.667 0 6.667-10 0-10"}]];var L4=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]];var P4=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var B4=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 7h.01"}],["path",{d:"M17 7h.01"}],["path",{d:"M7 17h.01"}],["path",{d:"M17 17h.01"}]];var D4=[["line",{x1:"19",x2:"10",y1:"4",y2:"4"}],["line",{x1:"14",x2:"5",y1:"20",y2:"20"}],["line",{x1:"15",x2:"9",y1:"4",y2:"20"}]];var _4=[["path",{d:"m16 14 4 4-4 4"}],["path",{d:"M20 10a8 8 0 1 0-8 8h8"}]];var T4=[["path",{d:"M4 10a8 8 0 1 1 8 8H4"}],["path",{d:"m8 22-4-4 4-4"}]];var z4=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z"}],["path",{d:"M6 15v-2"}],["path",{d:"M12 15V9"}],["circle",{cx:"12",cy:"6",r:"3"}]];var F4=[["path",{d:"M12 9.5V21m0-11.5L6 3m6 6.5L18 3"}],["path",{d:"M6 15h12"}],["path",{d:"M6 11h12"}]];var R4=[["path",{d:"M5 3v14"}],["path",{d:"M12 3v8"}],["path",{d:"M19 3v18"}]];var q4=[["path",{d:"M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2z"}],["path",{d:"M20.97 3.61a.45.45 0 0 0-.58-.58C10.2 6.6 6.6 10.2 3.03 20.39a.45.45 0 0 0 .58.58C13.8 17.4 17.4 13.8 20.97 3.61"}],["path",{d:"m6.707 6.707 10.586 10.586"}],["path",{d:"M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z"}]];var $4=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];var U4=[["path",{d:"M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z"}],["path",{d:"m14 7 3 3"}],["path",{d:"m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814"}]];var O4=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"}],["path",{d:"m21 2-9.6 9.6"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5"}]];var E4=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M6 8h4"}],["path",{d:"M14 8h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M2 12h20"}],["path",{d:"M6 12v4"}],["path",{d:"M10 12v4"}],["path",{d:"M14 12v4"}],["path",{d:"M18 12v4"}]];var I4=[["path",{d:"M 20 4 A2 2 0 0 1 22 6"}],["path",{d:"M 22 6 L 22 16.41"}],["path",{d:"M 7 16 L 16 16"}],["path",{d:"M 9.69 4 L 20 4"}],["path",{d:"M14 8h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2"}],["path",{d:"M6 8h.01"}],["path",{d:"M8 12h.01"}]];var G4=[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]];var W4=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];var Z4=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];var N4=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];var X4=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];var K4=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];var j4=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];var Q4=[["path",{d:"m12 8 6-3-6-3v10"}],["path",{d:"m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"}],["path",{d:"m6.49 12.85 11.02 6.3"}],["path",{d:"M17.51 12.85 6.5 19.15"}]];var J4=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var Y4=[["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]];var a5=[["path",{d:"M2 20h20"}],["path",{d:"m9 10 2 2 4-4"}],["rect",{x:"3",y:"4",width:"18",height:"12",rx:"2"}]];var t5=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];var ye=[["rect",{width:"18",height:"12",x:"3",y:"4",rx:"2",ry:"2"}],["line",{x1:"2",x2:"22",y1:"20",y2:"20"}]];var e5=[["path",{d:"M7 22a5 5 0 0 1-2-4"}],["path",{d:"M7 16.93c.96.43 1.96.74 2.99.91"}],["path",{d:"M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.19 7.19 0 0 1-.33 2"}],["path",{d:"M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"}],["path",{d:"M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14z"}]];var r5=[["path",{d:"M3.704 14.467a10 8 0 1 1 3.115 2.375"}],["path",{d:"M7 22a5 5 0 0 1-2-3.994"}],["circle",{cx:"5",cy:"16",r:"2"}]];var o5=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];var d5=[["path",{d:"M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z"}],["path",{d:"m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845"}]];var s5=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.832z"}],["path",{d:"M16 17h6"}],["path",{d:"M2.003 11.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18"}],["path",{d:"M2.003 16.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l2.11-.96"}],["path",{d:"M22.018 12.004a1 1 0 0 1-.598.916l-.177.08"}]];var l5=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.831z"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 .825.178"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l2.116-.962"}]];var be=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var p5=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];var h5=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];var f5=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}],["path",{d:"M14 4h7"}],["path",{d:"M14 9h7"}],["path",{d:"M14 15h7"}],["path",{d:"M14 20h7"}]];var i5=[["rect",{width:"7",height:"18",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}]];var n5=[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}]];var c5=[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"9",height:"7",x:"3",y:"14",rx:"1"}],["rect",{width:"5",height:"7",x:"16",y:"14",rx:"1"}]];var u5=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];var x5=[["path",{d:"M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22"}],["path",{d:"M2 22 17 7"}]];var m5=[["path",{d:"M16 12h3a2 2 0 0 0 1.902-1.38l1.056-3.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287l1.056 3.334A2 2 0 0 0 5 12h3"}],["path",{d:"M18 6V3a1 1 0 0 0-1-1h-3"}],["rect",{width:"8",height:"12",x:"8",y:"10",rx:"1"}]];var M5=[["path",{d:"M7 2a1 1 0 0 0-.8 1.6 14 14 0 0 1 0 16.8A1 1 0 0 0 7 22h10a1 1 0 0 0 .8-1.6 14 14 0 0 1 0-16.8A1 1 0 0 0 17 2z"}]];var v5=[["path",{d:"M13.433 2a1 1 0 0 1 .824.448 18 18 0 0 1 0 19.104 1 1 0 0 1-.824.448h-2.866a1 1 0 0 1-.824-.448 18 18 0 0 1 0-19.104A1 1 0 0 1 10.567 2z"}]];var g5=[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1"}],["path",{d:"M7 3v18"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"}]];var y5=[["path",{d:"m16 6 4 14"}],["path",{d:"M12 6v14"}],["path",{d:"M8 8v12"}],["path",{d:"M4 4v16"}]];var b5=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.93 4.93 4.24 4.24"}],["path",{d:"m14.83 9.17 4.24-4.24"}],["path",{d:"m14.83 14.83 4.24 4.24"}],["path",{d:"m9.17 14.83-4.24 4.24"}],["circle",{cx:"12",cy:"12",r:"4"}]];var C5=[["path",{d:"M14 12h2v8"}],["path",{d:"M14 20h4"}],["path",{d:"M6 12h4"}],["path",{d:"M6 20h4"}],["path",{d:"M8 20V8a4 4 0 0 1 7.464-2"}]];var w5=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];var S5=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];var A5=[["path",{d:"M 3 12 L 15 12"}],["circle",{cx:"18",cy:"12",r:"3"}]];var k5=[["path",{d:"M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2"}]];var H5=[["path",{d:"M11 5h2"}],["path",{d:"M15 12h6"}],["path",{d:"M19 5h2"}],["path",{d:"M3 12h6"}],["path",{d:"M3 19h18"}],["path",{d:"M3 5h2"}]];var V5=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];var L5=[["path",{d:"M9 17H7A5 5 0 0 1 7 7"}],["path",{d:"M15 7h2a5 5 0 0 1 4 8"}],["line",{x1:"8",x2:"12",y1:"12",y2:"12"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var P5=[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"}]];var B5=[["path",{d:"M16 5H3"}],["path",{d:"M16 12H3"}],["path",{d:"M11 19H3"}],["path",{d:"m15 18 2 2 4-4"}]];var D5=[["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}],["path",{d:"m3 17 2 2 4-4"}],["path",{d:"m3 7 2 2 4-4"}]];var _5=[["path",{d:"M3 5h8"}],["path",{d:"M3 12h8"}],["path",{d:"M3 19h8"}],["path",{d:"m15 5 3 3 3-3"}],["path",{d:"m15 19 3-3 3 3"}]];var T5=[["path",{d:"M3 5h8"}],["path",{d:"M3 12h8"}],["path",{d:"M3 19h8"}],["path",{d:"m15 8 3-3 3 3"}],["path",{d:"m15 16 3 3 3-3"}]];var z5=[["path",{d:"M10 5h11"}],["path",{d:"M10 12h11"}],["path",{d:"M10 19h11"}],["path",{d:"m3 10 3-3-3-3"}],["path",{d:"m3 20 3-3-3-3"}]];var F5=[["path",{d:"M16 5H3"}],["path",{d:"M16 12H3"}],["path",{d:"M9 19H3"}],["path",{d:"m16 16-3 3 3 3"}],["path",{d:"M21 5v12a2 2 0 0 1-2 2h-6"}]];var R5=[["path",{d:"M12 5H2"}],["path",{d:"M6 12h12"}],["path",{d:"M9 19h6"}],["path",{d:"M16 5h6"}],["path",{d:"M19 8V2"}]];var q5=[["path",{d:"M2 5h20"}],["path",{d:"M6 12h12"}],["path",{d:"M9 19h6"}]];var Q=[["path",{d:"M21 5H11"}],["path",{d:"M21 12H11"}],["path",{d:"M21 19H11"}],["path",{d:"m7 8-4 4 4 4"}]];var J=[["path",{d:"M21 5H11"}],["path",{d:"M21 12H11"}],["path",{d:"M21 19H11"}],["path",{d:"m3 8 4 4-4 4"}]];var $5=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"M21 12h-6"}]];var U5=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M11 19H3"}],["path",{d:"M21 16V5"}],["circle",{cx:"18",cy:"16",r:"3"}]];var O5=[["path",{d:"M11 5h10"}],["path",{d:"M11 12h10"}],["path",{d:"M11 19h10"}],["path",{d:"M4 4h1v5"}],["path",{d:"M4 9h2"}],["path",{d:"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"}]];var E5=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"M18 9v6"}],["path",{d:"M21 12h-6"}]];var I5=[["path",{d:"M21 5H3"}],["path",{d:"M7 12H3"}],["path",{d:"M7 19H3"}],["path",{d:"M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14"}],["path",{d:"M11 10v4h4"}]];var G5=[["path",{d:"M3 5h6"}],["path",{d:"M3 12h13"}],["path",{d:"M3 19h13"}],["path",{d:"m16 8-3-3 3-3"}],["path",{d:"M21 19V7a2 2 0 0 0-2-2h-6"}]];var W5=[["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}],["path",{d:"m3 17 2 2 4-4"}],["rect",{x:"3",y:"4",width:"6",height:"6",rx:"1"}]];var Z5=[["path",{d:"M8 5h13"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}],["path",{d:"M3 10a2 2 0 0 0 2 2h3"}],["path",{d:"M3 5v12a2 2 0 0 0 2 2h3"}]];var N5=[["path",{d:"M21 5H3"}],["path",{d:"M10 12H3"}],["path",{d:"M10 19H3"}],["path",{d:"M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z"}]];var X5=[["path",{d:"M16 5H3"}],["path",{d:"M11 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"m15.5 9.5 5 5"}],["path",{d:"m20.5 9.5-5 5"}]];var K5=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];var Ce=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];var j5=[["path",{d:"M22 12a1 1 0 0 1-10 0 1 1 0 0 0-10 0"}],["path",{d:"M7 20.7a1 1 0 1 1 5-8.7 1 1 0 1 0 5-8.6"}],["path",{d:"M7 3.3a1 1 0 1 1 5 8.6 1 1 0 1 0 5 8.6"}],["circle",{cx:"12",cy:"12",r:"10"}]];var Q5=[["path",{d:"M12 2v4"}],["path",{d:"m16.2 7.8 2.9-2.9"}],["path",{d:"M18 12h4"}],["path",{d:"m16.2 16.2 2.9 2.9"}],["path",{d:"M12 18v4"}],["path",{d:"m4.9 19.1 2.9-2.9"}],["path",{d:"M2 12h4"}],["path",{d:"m4.9 4.9 2.9 2.9"}]];var J5=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Y5=[["path",{d:"M12 19v3"}],["path",{d:"M12 2v3"}],["path",{d:"M18.89 13.24a7 7 0 0 0-8.13-8.13"}],["path",{d:"M19 12h3"}],["path",{d:"M2 12h3"}],["path",{d:"m2 2 20 20"}],["path",{d:"M7.05 7.05a7 7 0 0 0 9.9 9.9"}]];var a3=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}]];var we=[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{width:"18",height:"12",x:"3",y:"10",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 9.33-2.5"}]];var t3=[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]];var Se=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1"}]];var e3=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];var r3=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];var o3=[["path",{d:"m10 17 5-5-5-5"}],["path",{d:"M15 12H3"}],["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"}]];var d3=[["path",{d:"M3 5h1"}],["path",{d:"M3 12h1"}],["path",{d:"M3 19h1"}],["path",{d:"M8 5h1"}],["path",{d:"M8 12h1"}],["path",{d:"M8 19h1"}],["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}]];var s3=[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}],["path",{d:"M11 11a2 2 0 0 0 4 0 4 4 0 0 0-8 0 6 6 0 0 0 12 0"}]];var l3=[["path",{d:"M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"}],["path",{d:"M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"}],["path",{d:"M10 20h4"}],["circle",{cx:"16",cy:"20",r:"2"}],["circle",{cx:"8",cy:"20",r:"2"}]];var p3=[["path",{d:"m12 15 4 4"}],["path",{d:"M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z"}],["path",{d:"m5 8 4 4"}]];var h3=[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"m16 19 2 2 4-4"}]];var f3=[["path",{d:"M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M16 19h6"}]];var i3=[["path",{d:"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"}],["path",{d:"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"}]];var Ae=[["path",{d:"M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M18 15.28c.2-.4.5-.8.9-1a2.1 2.1 0 0 1 2.6.4c.3.4.5.8.5 1.3 0 1.3-2 2-2 2"}],["path",{d:"M20 22v.01"}]];var n3=[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M19 16v6"}],["path",{d:"M16 19h6"}]];var c3=[["path",{d:"M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"}],["circle",{cx:"18",cy:"18",r:"3"}],["path",{d:"m22 22-1.5-1.5"}]];var u3=[["path",{d:"M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"M20 14v4"}],["path",{d:"M20 22v.01"}]];var x3=[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}],["path",{d:"m17 17 4 4"}],["path",{d:"m21 17-4 4"}]];var m3=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];var M3=[["path",{d:"M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"}],["polyline",{points:"15,9 18,9 18,11"}],["path",{d:"M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2"}],["line",{x1:"6",x2:"7",y1:"10",y2:"10"}]];var v3=[["path",{d:"m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V14"}],["path",{d:"M15 5.764V14"}],["path",{d:"M21 18h-6"}],["path",{d:"M9 3.236v15"}]];var g3=[["path",{d:"M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732"}],["path",{d:"m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5"}],["rect",{x:"7",y:"3",width:"15",height:"12",rx:"2"}]];var y3=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"m9 10 2 2 4-4"}]];var b3=[["path",{d:"M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32.197 32.197 0 0 0 .813-.728"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"m16 18 2 2 4-4"}]];var C3=[["path",{d:"M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"}],["path",{d:"M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"}],["path",{d:"M18 22v-3"}],["circle",{cx:"10",cy:"10",r:"3"}]];var w3=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"M9 10h6"}]];var S3=[["path",{d:"M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M16 18h6"}]];var A3=[["path",{d:"M12.75 7.09a3 3 0 0 1 2.16 2.16"}],["path",{d:"M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"}],["path",{d:"M9.13 9.13a3 3 0 0 0 3.74 3.74"}]];var ke=[["path",{d:"M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["circle",{cx:"10",cy:"10",r:"3"}]];var k3=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"M12 7v6"}],["path",{d:"M9 10h6"}]];var H3=[["path",{d:"M19.914 11.105A7.298 7.298 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M16 18h6"}],["path",{d:"M19 15v6"}]];var V3=[["path",{d:"M 12.248 21.969 a 1 1 0 0 1 -0.849 -0.17 C 9.539 20.193 4 14.993 4 10 a 8 8 0 0 1 16 0 C 20 10.42 19.961 10.841 19.888 11.262"}],["path",{d:"m22 22-1.88-1.88"}],["circle",{cx:"12",cy:"10",r:"3"}],["circle",{cx:"18",cy:"18",r:"3"}]];var L3=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["path",{d:"m14.5 7.5-5 5"}],["path",{d:"m9.5 7.5 5 5"}]];var P3=[["path",{d:"M19.752 11.901A7.78 7.78 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 19 19 0 0 0 .09-.077"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"m21.5 15.5-5 5"}],["path",{d:"m21.5 20.5-5-5"}]];var B3=[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"}]];var D3=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var _3=[["path",{d:"m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12"}],["path",{d:"M15 5.764V12"}],["path",{d:"M18 15v6"}],["path",{d:"M21 18h-6"}],["path",{d:"M9 3.236v15"}]];var T3=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var z3=[["path",{d:"m14 6 4 4"}],["path",{d:"M17 3h4v4"}],["path",{d:"m21 3-7.75 7.75"}],["circle",{cx:"9",cy:"15",r:"6"}]];var F3=[["path",{d:"M16 3h5v5"}],["path",{d:"m21 3-6.75 6.75"}],["circle",{cx:"10",cy:"14",r:"6"}]];var R3=[["path",{d:"M12 12 4.207 4.207A.707.707 0 0 1 4.707 3h14.586a.707.707 0 0 1 .5 1.207z"}],["path",{d:"M12 12v10"}],["path",{d:"M7 22h10"}]];var q3=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];var $3=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var U3=[["path",{d:"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"}],["path",{d:"M11 12 5.12 2.2"}],["path",{d:"m13 12 5.88-9.8"}],["path",{d:"M8 7h8"}],["circle",{cx:"12",cy:"17",r:"5"}],["path",{d:"M12 18v-2h-.5"}]];var O3=[["path",{d:"M11.636 6A13 13 0 0 0 19.4 3.2 1 1 0 0 1 21 4v11.344"}],["path",{d:"M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1"}],["path",{d:"m2 2 20 20"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"}],["path",{d:"M8 8v6"}]];var E3=[["path",{d:"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"}],["path",{d:"M8 6v8"}]];var I3=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"8",x2:"16",y1:"15",y2:"15"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];var G3=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var W3=[["path",{d:"M12 12v-2"}],["path",{d:"M12 18v-2"}],["path",{d:"M16 12v-2"}],["path",{d:"M16 18v-2"}],["path",{d:"M2 11h1.5"}],["path",{d:"M20 18v-2"}],["path",{d:"M20.5 11H22"}],["path",{d:"M4 18v-2"}],["path",{d:"M8 12v-2"}],["path",{d:"M8 18v-2"}],["rect",{x:"2",y:"6",width:"20",height:"10",rx:"2"}]];var Z3=[["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"}],["path",{d:"m20 22-5-5"}]];var N3=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"m9 12 2 2 4-4"}]];var X3=[["path",{d:"M10.1 2.182a10 10 0 0 1 3.8 0"}],["path",{d:"M13.9 21.818a10 10 0 0 1-3.8 0"}],["path",{d:"M17.609 3.72a10 10 0 0 1 2.69 2.7"}],["path",{d:"M2.182 13.9a10 10 0 0 1 0-3.8"}],["path",{d:"M20.28 17.61a10 10 0 0 1-2.7 2.69"}],["path",{d:"M21.818 10.1a10 10 0 0 1 0 3.8"}],["path",{d:"M3.721 6.391a10 10 0 0 1 2.7-2.69"}],["path",{d:"m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98"}]];var K3=[["path",{d:"m10 9-3 3 3 3"}],["path",{d:"m14 15 3-3-3-3"}],["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];var j3=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M8 12h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M16 12h.01"}]];var Q3=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z"}]];var J3=[["path",{d:"m2 2 20 20"}],["path",{d:"M4.93 4.929a10 10 0 0 0-1.938 11.412 2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 0 0 11.302-1.989"}],["path",{d:"M8.35 2.69A10 10 0 0 1 21.3 15.65"}]];var Y3=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M8 12h8"}],["path",{d:"M12 8v8"}]];var He=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];var ax=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"m10 15-3-3 3-3"}],["path",{d:"M7 12h8a2 2 0 0 1 2 2v1"}]];var tx=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];var ex=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];var rx=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];var ox=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m9 11 2 2 4-4"}]];var dx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m10 8-3 3 3 3"}],["path",{d:"m14 14 3-3-3-3"}]];var sx=[["path",{d:"M14 3h2"}],["path",{d:"M16 19h-2"}],["path",{d:"M2 12v-2"}],["path",{d:"M2 16v5.286a.71.71 0 0 0 1.212.502l1.149-1.149"}],["path",{d:"M20 19a2 2 0 0 0 2-2v-1"}],["path",{d:"M22 10v2"}],["path",{d:"M22 6V5a2 2 0 0 0-2-2"}],["path",{d:"M4 3a2 2 0 0 0-2 2v1"}],["path",{d:"M8 19h2"}],["path",{d:"M8 3h2"}]];var lx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M10 15h4"}],["path",{d:"M10 9h4"}],["path",{d:"M12 7v4"}]];var px=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5"}]];var hx=[["path",{d:"M12.7 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4.7"}],["circle",{cx:"19",cy:"6",r:"3"}]];var fx=[["path",{d:"M22 8.5V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H10"}],["path",{d:"M20 15v-2a2 2 0 0 0-4 0v2"}],["rect",{x:"14",y:"15",width:"8",height:"5",rx:"1"}]];var ix=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M12 11h.01"}],["path",{d:"M16 11h.01"}],["path",{d:"M8 11h.01"}]];var nx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M12 8v6"}],["path",{d:"M9 11h6"}]];var cx=[["path",{d:"M19 19H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 1.184-1.826"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.656 3H20a2 2 0 0 1 2 2v11.344"}]];var ux=[["path",{d:"M14 14a2 2 0 0 0 2-2V8h-2"}],["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M8 14a2 2 0 0 0 2-2V8H8"}]];var xx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m10 8-3 3 3 3"}],["path",{d:"M17 14v-1a2 2 0 0 0-2-2H7"}]];var mx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];var Mx=[["path",{d:"M12 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4"}],["path",{d:"M16 3h6v6"}],["path",{d:"m16 9 6-6"}]];var vx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M12 15h.01"}],["path",{d:"M12 7v4"}]];var gx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"m14.5 8.5-5 5"}],["path",{d:"m9.5 8.5 5 5"}]];var yx=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}]];var bx=[["path",{d:"M12 11.4V9.1"}],["path",{d:"m12 17 6.59-6.59"}],["path",{d:"m15.05 5.7-.218-.691a3 3 0 0 0-5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951-1.31L18.45 16.2"}],["circle",{cx:"20",cy:"9",r:"2"}]];var Cx=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];var wx=[["path",{d:"M12 19v3"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33"}],["path",{d:"M16.95 16.95A7 7 0 0 1 5 12v-2"}],["path",{d:"M18.89 13.23A7 7 0 0 0 19 12v-2"}],["path",{d:"m2 2 20 20"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12"}]];var Ve=[["path",{d:"m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12"}],["path",{d:"M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5"}],["circle",{cx:"16",cy:"7",r:"5"}]];var Sx=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];var Ax=[["path",{d:"M6 18h8"}],["path",{d:"M3 22h18"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1"}],["path",{d:"M9 14h2"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}]];var kx=[["path",{d:"M10 12h4"}],["path",{d:"M10 17h4"}],["path",{d:"M10 7h4"}],["path",{d:"M18 12h2"}],["path",{d:"M18 18h2"}],["path",{d:"M18 6h2"}],["path",{d:"M4 12h2"}],["path",{d:"M4 18h2"}],["path",{d:"M4 6h2"}],["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}]];var Hx=[["rect",{width:"20",height:"15",x:"2",y:"4",rx:"2"}],["rect",{width:"8",height:"7",x:"6",y:"8",rx:"1"}],["path",{d:"M18 8v7"}],["path",{d:"M6 19v2"}],["path",{d:"M18 19v2"}]];var Vx=[["path",{d:"M12 13v8"}],["path",{d:"M12 3v3"}],["path",{d:"M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"}]];var Lx=[["path",{d:"M8 2h8"}],["path",{d:"M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"}],["path",{d:"M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0"}]];var Px=[["path",{d:"M8 2h8"}],["path",{d:"M9 2v1.343M15 2v2.789a4 4 0 0 0 .672 2.219l.656.984a4 4 0 0 1 .672 2.22v1.131M7.8 7.8l-.128.192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3"}],["path",{d:"M7 15a6.47 6.47 0 0 1 5 0 6.472 6.472 0 0 0 3.435.435"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var Bx=[["path",{d:"m14 10 7-7"}],["path",{d:"M20 10h-6V4"}],["path",{d:"m3 21 7-7"}],["path",{d:"M4 14h6v6"}]];var Dx=[["path",{d:"M5 12h14"}]];var _x=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var Tx=[["path",{d:"M11 6 8 9"}],["path",{d:"m16 7-8 8"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];var zx=[["path",{d:"M10 6.6 8.6 8"}],["path",{d:"M12 18v4"}],["path",{d:"M15 7.5 9.5 13"}],["path",{d:"M7 22h10"}],["circle",{cx:"12",cy:"10",r:"8"}]];var Fx=[["path",{d:"m9 10 2 2 4-4"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];var Rx=[["path",{d:"M12 17v4"}],["path",{d:"m14.305 7.53.923-.382"}],["path",{d:"m15.228 4.852-.923-.383"}],["path",{d:"m16.852 3.228-.383-.924"}],["path",{d:"m16.852 8.772-.383.923"}],["path",{d:"m19.148 3.228.383-.924"}],["path",{d:"m19.53 9.696-.382-.924"}],["path",{d:"m20.772 4.852.924-.383"}],["path",{d:"m20.772 7.148.924.383"}],["path",{d:"M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"}],["path",{d:"M8 21h8"}],["circle",{cx:"18",cy:"6",r:"3"}]];var qx=[["path",{d:"M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]];var $x=[["path",{d:"M12 17v4"}],["path",{d:"M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693"}],["path",{d:"M8 21h8"}],["circle",{cx:"19",cy:"6",r:"3"}]];var Ux=[["path",{d:"M12 13V7"}],["path",{d:"m15 10-3 3-3-3"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];var Ox=[["path",{d:"M12 17v4"}],["path",{d:"M17 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 1.184-1.826"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8 21h8"}],["path",{d:"M8.656 3H20a2 2 0 0 1 2 2v10a2 2 0 0 1-.293 1.042"}]];var Ex=[["path",{d:"M10 13V7"}],["path",{d:"M14 13V7"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];var Ix=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]];var Gx=[["path",{d:"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"}],["path",{d:"M10 19v-3.96 3.15"}],["path",{d:"M7 19h5"}],["rect",{width:"6",height:"10",x:"16",y:"12",rx:"2"}]];var Wx=[["path",{d:"M5.5 20H8"}],["path",{d:"M17 9h.01"}],["rect",{width:"10",height:"16",x:"12",y:"4",rx:"2"}],["path",{d:"M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4"}],["circle",{cx:"17",cy:"15",r:"1"}]];var Zx=[["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}],["rect",{x:"9",y:"7",width:"6",height:"6",rx:"1"}]];var Nx=[["path",{d:"m9 10 3-3 3 3"}],["path",{d:"M12 13V7"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];var Xx=[["path",{d:"m14.5 12.5-5-5"}],["path",{d:"m9.5 12.5 5-5"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}]];var Kx=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];var jx=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Qx=[["path",{d:"M18 5h4"}],["path",{d:"M20 3v4"}],["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Jx=[["path",{d:"m18 14-1-3"}],["path",{d:"m3 9 6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 1.99 1.81"}],["path",{d:"M8 17h3a1 1 0 0 0 1-1 6 6 0 0 1 6-6 1 1 0 0 0 1-1v-.75A5 5 0 0 0 17 5"}],["circle",{cx:"19",cy:"17",r:"3"}],["circle",{cx:"5",cy:"17",r:"3"}]];var Yx=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];var am=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]];var tm=[["path",{d:"M12 7.318V10"}],["path",{d:"M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7"}],["circle",{cx:"7",cy:"4",r:"2"}]];var em=[["path",{d:"M12 6v.343"}],["path",{d:"M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218"}],["path",{d:"M19 13.343V9A7 7 0 0 0 8.56 2.902"}],["path",{d:"M22 22 2 2"}]];var rm=[["path",{d:"m15.55 8.45 5.138 2.087a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063L8.45 15.551"}],["path",{d:"M22 2 2 22"}],["path",{d:"m6.816 11.528-2.779-6.84a.495.495 0 0 1 .651-.651l6.84 2.779"}]];var om=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"}]];var dm=[["path",{d:"M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z"}],["circle",{cx:"16",cy:"16",r:"6"}],["path",{d:"m11.8 11.8 8.4 8.4"}]];var sm=[["path",{d:"M14 4.1 12 6"}],["path",{d:"m5.1 8-2.9-.8"}],["path",{d:"m6 12-1.9 2"}],["path",{d:"M7.2 2.2 8 5.1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"}]];var lm=[["path",{d:"M12.586 12.586 19 19"}],["path",{d:"M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z"}]];var pm=[["path",{d:"M12 7.318V10"}],["path",{d:"M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7"}],["circle",{cx:"17",cy:"4",r:"2"}]];var hm=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var Le=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var fm=[["path",{d:"M19 13v6h-6"}],["path",{d:"M5 11V5h6"}],["path",{d:"m5 5 14 14"}]];var im=[["path",{d:"M11 19H5v-6"}],["path",{d:"M13 5h6v6"}],["path",{d:"M19 5 5 19"}]];var nm=[["path",{d:"M11 19H5V13"}],["path",{d:"M19 5L5 19"}]];var cm=[["path",{d:"M19 13V19H13"}],["path",{d:"M5 5L19 19"}]];var um=[["path",{d:"M8 18L12 22L16 18"}],["path",{d:"M12 2V22"}]];var xm=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];var mm=[["path",{d:"M6 8L2 12L6 16"}],["path",{d:"M2 12H22"}]];var Mm=[["path",{d:"M18 8L22 12L18 16"}],["path",{d:"M2 12H22"}]];var vm=[["path",{d:"M5 11V5H11"}],["path",{d:"M5 5L19 19"}]];var gm=[["path",{d:"M13 5H19V11"}],["path",{d:"M19 5L5 19"}]];var ym=[["path",{d:"M8 6L12 2L16 6"}],["path",{d:"M12 2V22"}]];var bm=[["path",{d:"M12 2v20"}],["path",{d:"m8 18 4 4 4-4"}],["path",{d:"m8 6 4-4 4 4"}]];var Cm=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];var wm=[["circle",{cx:"8",cy:"18",r:"4"}],["path",{d:"M12 18V2l7 4"}]];var Sm=[["circle",{cx:"12",cy:"18",r:"4"}],["path",{d:"M16 18V2"}]];var Am=[["path",{d:"M9 18V5l12-2v13"}],["path",{d:"m9 9 12-2"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];var km=[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];var Hm=[["path",{d:"M9.31 9.31 5 21l7-4 7 4-1.17-3.17"}],["path",{d:"M14.53 8.88 12 2l-1.17 3.17"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var Vm=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];var Lm=[["path",{d:"M8.43 8.43 3 11l8 2 2 8 2.57-5.43"}],["path",{d:"M17.39 11.73 22 2l-9.73 4.61"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var Pm=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]];var Bm=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];var Dm=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]];var _m=[["path",{d:"M6 8.32a7.43 7.43 0 0 1 0 7.36"}],["path",{d:"M9.46 6.21a11.76 11.76 0 0 1 0 11.58"}],["path",{d:"M12.91 4.1a15.91 15.91 0 0 1 .01 15.8"}],["path",{d:"M16.37 2a20.16 20.16 0 0 1 0 20"}]];var Tm=[["path",{d:"M12 2v10"}],["path",{d:"m8.5 4 7 4"}],["path",{d:"m8.5 8 7-4"}],["circle",{cx:"12",cy:"17",r:"5"}]];var zm=[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];var Fm=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M15 2v20"}],["path",{d:"M15 7h5"}],["path",{d:"M15 12h5"}],["path",{d:"M15 17h5"}]];var Rm=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M9.5 8h5"}],["path",{d:"M9.5 12H16"}],["path",{d:"M9.5 16H14"}]];var qm=[["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M16 2v20"}]];var $m=[["path",{d:"M8 2v4"}],["path",{d:"M12 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v2"}],["path",{d:"M20 12v2"}],["path",{d:"M20 18v2a2 2 0 0 1-2 2h-1"}],["path",{d:"M13 22h-2"}],["path",{d:"M7 22H6a2 2 0 0 1-2-2v-2"}],["path",{d:"M4 14v-2"}],["path",{d:"M4 8V6a2 2 0 0 1 2-2h2"}],["path",{d:"M8 10h6"}],["path",{d:"M8 14h8"}],["path",{d:"M8 18h5"}]];var Um=[["path",{d:"M8 2v4"}],["path",{d:"M12 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"16",height:"18",x:"4",y:"4",rx:"2"}],["path",{d:"M8 10h6"}],["path",{d:"M8 14h8"}],["path",{d:"M8 18h5"}]];var Om=[["path",{d:"M12 4V2"}],["path",{d:"M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592a7.01 7.01 0 0 0 4.125-2.939"}],["path",{d:"M19 10v3.343"}],["path",{d:"M12 12c-1.349-.573-1.905-1.005-2.5-2-.546.902-1.048 1.353-2.5 2-1.018-.644-1.46-1.08-2-2-1.028.71-1.69.918-3 1 1.081-1.048 1.757-2.03 2-3 .194-.776.84-1.551 1.79-2.21m11.654 5.997c.887-.457 1.28-.891 1.556-1.787 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4-.74 0-1.461.068-2.15.192"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var Em=[["path",{d:"M12 4V2"}],["path",{d:"M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4"}],["path",{d:"M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z"}]];var Pe=[["path",{d:"M12 16h.01"}],["path",{d:"M12 8v4"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"}]];var Im=[["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}],["path",{d:"M8 12h8"}]];var Be=[["path",{d:"M10 15V9"}],["path",{d:"M14 15V9"}],["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}]];var De=[["path",{d:"m15 9-6 6"}],["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}],["path",{d:"m9 9 6 6"}]];var Gm=[["path",{d:"M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"}]];var Wm=[["path",{d:"M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21"}]];var Zm=[["path",{d:"M3 3h6l6 18h6"}],["path",{d:"M14 3h7"}]];var Nm=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var Xm=[["path",{d:"M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025"}],["path",{d:"m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009"}],["path",{d:"m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027"}]];var Km=[["path",{d:"M12 3v6"}],["path",{d:"M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z"}],["path",{d:"M3.054 9.013h17.893"}]];var jm=[["path",{d:"M12 22V12"}],["path",{d:"m16 17 2 2 4-4"}],["path",{d:"M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];var Qm=[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M21 13V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];var Jm=[["path",{d:"M12 22v-9"}],["path",{d:"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"}],["path",{d:"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"}],["path",{d:"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z"}]];var Ym=[["path",{d:"M12 22V12"}],["path",{d:"M16 17h6"}],["path",{d:"M19 14v6"}],["path",{d:"M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];var a6=[["path",{d:"M12 22V12"}],["path",{d:"M20.27 18.27 22 20"}],["path",{d:"M21 10.498V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}],["circle",{cx:"18.5",cy:"16.5",r:"2.5"}]];var t6=[["path",{d:"M12 22V12"}],["path",{d:"m16.5 14.5 5 5"}],["path",{d:"m16.5 19.5 5-5"}],["path",{d:"M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074"}],["path",{d:"M3.29 7 12 12l8.71-5"}],["path",{d:"m7.5 4.27 8.997 5.148"}]];var e6=[["path",{d:"M11 7 6 2"}],["path",{d:"M18.992 12H2.041"}],["path",{d:"M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595"}],["path",{d:"m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33"}]];var r6=[["rect",{width:"16",height:"6",x:"2",y:"2",rx:"2"}],["path",{d:"M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"}],["rect",{width:"4",height:"6",x:"8",y:"16",rx:"1"}]];var o6=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}],["path",{d:"M12 22V12"}],["polyline",{points:"3.29 7 12 12 20.71 7"}],["path",{d:"m7.5 4.27 9 5.15"}]];var _e=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v4"}],["path",{d:"M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z"}],["path",{d:"M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1"}]];var d6=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];var s6=[["path",{d:"M11.25 17.25h1.5L12 18z"}],["path",{d:"m15 12 2 2"}],["path",{d:"M18 6.5a.5.5 0 0 0-.5-.5"}],["path",{d:"M20.69 9.67a4.5 4.5 0 1 0-7.04-5.5 8.35 8.35 0 0 0-3.3 0 4.5 4.5 0 1 0-7.04 5.5C2.49 11.2 2 12.88 2 14.5 2 19.47 6.48 22 12 22s10-2.53 10-7.5c0-1.62-.48-3.3-1.3-4.83"}],["path",{d:"M6 6.5a.495.495 0 0 1 .5-.5"}],["path",{d:"m9 12-2 2"}]];var l6=[["path",{d:"m14.622 17.897-10.68-2.913"}],["path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"}],["path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"}]];var p6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h18"}],["path",{d:"m15 8-3 3-3-3"}]];var Te=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 15h1"}],["path",{d:"M19 15h2"}],["path",{d:"M3 15h2"}],["path",{d:"M9 15h1"}]];var h6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h18"}]];var f6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h18"}],["path",{d:"m9 10 3-3 3 3"}]];var ze=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"m16 15-3-3 3-3"}]];var Fe=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 14v1"}],["path",{d:"M9 19v2"}],["path",{d:"M9 3v2"}],["path",{d:"M9 9v1"}]];var Re=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"m14 9 3 3-3 3"}]];var i6=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var qe=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}]];var $e=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 14v1"}],["path",{d:"M15 19v2"}],["path",{d:"M15 3v2"}],["path",{d:"M15 9v1"}]];var n6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m8 9 3 3-3 3"}]];var c6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m10 15-3-3 3-3"}]];var u6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"m9 16 3-3 3 3"}]];var x6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]];var m6=[["path",{d:"M14 15h1"}],["path",{d:"M14 9h1"}],["path",{d:"M19 15h2"}],["path",{d:"M19 9h2"}],["path",{d:"M3 15h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 15h1"}],["path",{d:"M9 9h1"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var Ue=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];var M6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"m15 14-3 3-3-3"}]];var v6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];var g6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}],["path",{d:"M9 15h12"}]];var y6=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 15h12"}],["path",{d:"M15 3v18"}]];var Oe=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M9 21V9"}]];var b6=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"}]];var C6=[["path",{d:"M12.5 11.134 18.196 21"}],["path",{d:"M20.425 5.299a10 10 0 0 0-16.941 9.78c.183.563.843.774 1.355.478L20.16 6.711c.512-.296.66-.973.264-1.413"}],["path",{d:"M21 21H3"}]];var w6=[["path",{d:"M8 21s-4-3-4-9 4-9 4-9"}],["path",{d:"M16 3s4 3 4 9-4 9-4 9"}]];var S6=[["path",{d:"M11 15h2"}],["path",{d:"M12 12v3"}],["path",{d:"M12 19v3"}],["path",{d:"M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z"}],["path",{d:"M9 9a3 3 0 1 1 6 0"}]];var A6=[["path",{d:"M5.8 11.3 2 22l10.7-3.79"}],["path",{d:"M4 3h.01"}],["path",{d:"M22 8h.01"}],["path",{d:"M15 2h.01"}],["path",{d:"M22 20h.01"}],["path",{d:"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"}],["path",{d:"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"}],["path",{d:"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"}],["path",{d:"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"}]];var k6=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var H6=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];var V6=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2"}],["path",{d:"M15 14h.01"}],["path",{d:"M9 6h6"}],["path",{d:"M9 10h6"}]];var Ee=[["path",{d:"M13 21h8"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]];var L6=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]];var P6=[["path",{d:"m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982"}],["path",{d:"m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353"}],["path",{d:"m2 2 20 20"}]];var Ie=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]];var B6=[["path",{d:"M13 21h8"}],["path",{d:"m15 5 4 4"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]];var D6=[["path",{d:"m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982"}],["path",{d:"m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353"}],["path",{d:"m15 5 4 4"}],["path",{d:"m2 2 20 20"}]];var _6=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];var T6=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];var z6=[["line",{x1:"19",x2:"5",y1:"5",y2:"19"}],["circle",{cx:"6.5",cy:"6.5",r:"2.5"}],["circle",{cx:"17.5",cy:"17.5",r:"2.5"}]];var F6=[["path",{d:"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"}]];var R6=[["circle",{cx:"12",cy:"5",r:"1"}],["path",{d:"m9 20 3-6 3 6"}],["path",{d:"m6 8 6 2 6-2"}],["path",{d:"M12 10v4"}]];var q6=[["path",{d:"M20 11H4"}],["path",{d:"M20 7H4"}],["path",{d:"M7 21V4a1 1 0 0 1 1-1h4a1 1 0 0 1 0 12H7"}]];var $6=[["path",{d:"M13 2a9 9 0 0 1 9 9"}],["path",{d:"M13 6a5 5 0 0 1 5 5"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var U6=[["path",{d:"M14 6h8"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var O6=[["path",{d:"M16 2v6h6"}],["path",{d:"m22 2-6 6"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var E6=[["path",{d:"m16 2 6 6"}],["path",{d:"m22 2-6 6"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var I6=[["path",{d:"M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272"}],["path",{d:"M22 2 2 22"}],["path",{d:"M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473"}]];var G6=[["path",{d:"m16 8 6-6"}],["path",{d:"M22 8V2h-6"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var W6=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var Z6=[["line",{x1:"9",x2:"9",y1:"4",y2:"20"}],["path",{d:"M4 7c0-1.7 1.3-3 3-3h13"}],["path",{d:"M18 20c-1.7 0-3-1.3-3-3V4"}]];var N6=[["path",{d:"M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8"}],["path",{d:"M2 14h20"}],["path",{d:"M6 14v4"}],["path",{d:"M10 14v4"}],["path",{d:"M14 14v4"}],["path",{d:"M18 14v4"}]];var X6=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"}],["path",{d:"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"}],["path",{d:"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"}],["path",{d:"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"}]];var K6=[["path",{d:"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4"}],["rect",{width:"10",height:"7",x:"12",y:"13",rx:"2"}]];var j6=[["path",{d:"M2 10h6V4"}],["path",{d:"m2 4 6 6"}],["path",{d:"M21 10V7a2 2 0 0 0-2-2h-7"}],["path",{d:"M3 14v2a2 2 0 0 0 2 2h3"}],["rect",{x:"12",y:"14",width:"10",height:"7",rx:"1"}]];var Q6=[["path",{d:"M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"}],["path",{d:"M16 10h.01"}],["path",{d:"M2 8v1a2 2 0 0 0 2 2h1"}]];var J6=[["path",{d:"M14 3v11"}],["path",{d:"M14 9h-3a3 3 0 0 1 0-6h9"}],["path",{d:"M18 3v11"}],["path",{d:"M22 18H2l4-4"}],["path",{d:"m6 22-4-4"}]];var Y6=[["path",{d:"M13 4v16"}],["path",{d:"M17 4v16"}],["path",{d:"M19 4H9.5a4.5 4.5 0 0 0 0 9H13"}]];var a8=[["path",{d:"M10 3v11"}],["path",{d:"M10 9H7a1 1 0 0 1 0-6h8"}],["path",{d:"M14 3v11"}],["path",{d:"m18 14 4 4H2"}],["path",{d:"m22 18-4 4"}]];var t8=[["path",{d:"M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4"}],["path",{d:"M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7"}],["rect",{width:"16",height:"5",x:"4",y:"2",rx:"1"}]];var e8=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"}],["path",{d:"m8.5 8.5 7 7"}]];var r8=[["path",{d:"M12 17v5"}],["path",{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"}],["path",{d:"m2 2 20 20"}],["path",{d:"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"}]];var o8=[["path",{d:"M12 17v5"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]];var d8=[["path",{d:"m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12"}],["path",{d:"m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"}],["path",{d:"m2 22 .414-.414"}]];var s8=[["path",{d:"m12 14-1 1"}],["path",{d:"m13.75 18.25-1.25 1.42"}],["path",{d:"M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12"}],["path",{d:"M18.8 9.3a1 1 0 0 0 2.1 7.7"}],["path",{d:"M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z"}]];var l8=[["path",{d:"M2 22h20"}],["path",{d:"M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"}]];var p8=[["path",{d:"M2 22h20"}],["path",{d:"M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z"}]];var h8=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]];var f8=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var i8=[["path",{d:"M9 2v6"}],["path",{d:"M15 2v6"}],["path",{d:"M12 17v5"}],["path",{d:"M5 8h14"}],["path",{d:"M6 11V8h12v3a6 6 0 1 1-12 0Z"}]];var n8=[["path",{d:"M12 22v-5"}],["path",{d:"M15 8V2"}],["path",{d:"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"}],["path",{d:"M9 8V2"}]];var c8=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Ge=[["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"}],["path",{d:"m2 22 3-3"}],["path",{d:"M7.5 13.5 10 11"}],["path",{d:"M10.5 16.5 13 14"}],["path",{d:"m18 3-4 4h6l-4 4"}]];var u8=[["path",{d:"M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2-2 1-2 2 2 1 2 2"}],["path",{d:"M18 6h.01"}],["path",{d:"M6 18h.01"}],["path",{d:"M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z"}],["path",{d:"M18 11.66V22a4 4 0 0 0 4-4V6"}]];var x8=[["path",{d:"M10 4.5V4a2 2 0 0 0-2.41-1.957"}],["path",{d:"M13.9 8.4a2 2 0 0 0-1.26-1.295"}],["path",{d:"M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158"}],["path",{d:"m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343"}],["path",{d:"M6 6v8"}],["path",{d:"m2 2 20 20"}]];var m8=[["path",{d:"M13 17a1 1 0 1 0-2 0l.5 4.5a0.5 0.5 0 0 0 1 0z",fill:"currentColor"}],["path",{d:"M16.85 18.58a9 9 0 1 0-9.7 0"}],["path",{d:"M8 14a5 5 0 1 1 8 0"}],["circle",{cx:"12",cy:"11",r:"1",fill:"currentColor"}]];var M8=[["path",{d:"M22 14a8 8 0 0 1-8 8"}],["path",{d:"M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"}],["path",{d:"M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"}],["path",{d:"M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];var v8=[["path",{d:"M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4"}],["path",{d:"M10 22 9 8"}],["path",{d:"m14 22 1-14"}],["path",{d:"M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z"}]];var g8=[["path",{d:"M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z"}],["path",{d:"m22 22-5.5-5.5"}]];var y8=[["path",{d:"M18 7c0-5.333-8-5.333-8 0"}],["path",{d:"M10 7v14"}],["path",{d:"M6 21h12"}],["path",{d:"M6 13h10"}]];var b8=[["path",{d:"M18.36 6.64A9 9 0 0 1 20.77 15"}],["path",{d:"M6.16 6.16a9 9 0 1 0 12.68 12.68"}],["path",{d:"M12 2v4"}],["path",{d:"m2 2 20 20"}]];var C8=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];var w8=[["path",{d:"M2 3h20"}],["path",{d:"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"}],["path",{d:"m7 21 5-5 5 5"}]];var S8=[["path",{d:"M13.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5"}],["path",{d:"m16 19 2 2 4-4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}]];var A8=[["path",{d:"M12.531 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6.377"}],["path",{d:"m16.5 16.5 5 5"}],["path",{d:"m16.5 21.5 5-5"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.5"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}]];var k8=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];var H8=[["path",{d:"M5 7 3 5"}],["path",{d:"M9 6V3"}],["path",{d:"m13 7 2-2"}],["circle",{cx:"9",cy:"13",r:"3"}],["path",{d:"M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17"}],["path",{d:"M16 16h2"}]];var V8=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M12 9v11"}],["path",{d:"M2 9h13a2 2 0 0 1 2 2v9"}]];var L8=[["path",{d:"M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z"}],["path",{d:"M12 2v20"}]];var P8=[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"}]];var B8=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"}]];var D8=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3"}],["path",{d:"M21 21v.01"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7"}],["path",{d:"M3 12h.01"}],["path",{d:"M12 3h.01"}],["path",{d:"M12 16v.01"}],["path",{d:"M16 12h1"}],["path",{d:"M21 12v.01"}],["path",{d:"M12 21v-1"}]];var _8=[["path",{d:"M13 16a3 3 0 0 1 2.24 5"}],["path",{d:"M18 12h.01"}],["path",{d:"M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3"}],["path",{d:"M20 8.54V4a2 2 0 1 0-4 0v3"}],["path",{d:"M7.612 12.524a3 3 0 1 0-1.6 4.3"}]];var T8=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];var z8=[["path",{d:"M12 12h.01"}],["path",{d:"M14 15.4641a4 4 0 0 1-4 0L7.52786 19.74597 A 1 1 0 0 0 7.99303 21.16211 10 10 0 0 0 16.00697 21.16211 1 1 0 0 0 16.47214 19.74597z"}],["path",{d:"M16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z"}],["path",{d:"M8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z"}]];var F8=[["path",{d:"M13.414 13.414a2 2 0 1 1-2.828-2.828"}],["path",{d:"M16.247 7.761a6 6 0 0 1 1.744 4.572"}],["path",{d:"M19.075 4.933a10 10 0 0 1 2.234 10.72"}],["path",{d:"m2 2 20 20"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}]];var R8=[["path",{d:"M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21"}]];var q8=[["path",{d:"M5 16v2"}],["path",{d:"M19 16v2"}],["rect",{width:"20",height:"8",x:"2",y:"8",rx:"2"}],["path",{d:"M18 12h.01"}]];var $8=[["path",{d:"M4.9 16.1C1 12.2 1 5.8 4.9 1.9"}],["path",{d:"M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"}],["circle",{cx:"12",cy:"9",r:"2"}],["path",{d:"M16.2 4.8c2 2 2.26 5.11.8 7.47"}],["path",{d:"M19.1 1.9a9.96 9.96 0 0 1 0 14.1"}],["path",{d:"M9.5 18h5"}],["path",{d:"m8 22 4-11 4 11"}]];var U8=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];var O8=[["path",{d:"M20.34 17.52a10 10 0 1 0-2.82 2.82"}],["circle",{cx:"19",cy:"19",r:"2"}],["path",{d:"m13.41 13.41 4.18 4.18"}],["circle",{cx:"12",cy:"12",r:"2"}]];var E8=[["path",{d:"M22 17a10 10 0 0 0-20 0"}],["path",{d:"M6 17a6 6 0 0 1 12 0"}],["path",{d:"M10 17a2 2 0 0 1 4 0"}]];var I8=[["path",{d:"M13 22H4a2 2 0 0 1 0-4h12"}],["path",{d:"M13.236 18a3 3 0 0 0-2.2-5"}],["path",{d:"M16 9h.01"}],["path",{d:"M16.82 3.94a3 3 0 1 1 3.237 4.868l1.815 2.587a1.5 1.5 0 0 1-1.5 2.1l-2.872-.453a3 3 0 0 0-3.5 3"}],["path",{d:"M17 4.988a3 3 0 1 0-5.2 2.052A7 7 0 0 0 4 14.015 4 4 0 0 0 8 18"}]];var G8=[["path",{d:"M12 7v10"}],["path",{d:"M14.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var W8=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2"}],["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];var Z8=[["path",{d:"M15.828 14.829a4 4 0 0 1-5.656 0 4 4 0 0 1 0-5.657 4 4 0 0 1 5.656 0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 12h5"}]];var N8=[["path",{d:"m12 10 3-3"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}],["path",{d:"m9 7 3 3v7"}]];var X8=[["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 11h8"}],["path",{d:"M8 7h8"}],["path",{d:"M9 7a4 4 0 0 1 0 8H8l3 2"}]];var K8=[["path",{d:"M10 17V9.5a1 1 0 0 1 5 0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 13h5"}],["path",{d:"M8 17h7"}]];var j8=[["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 11h5a2 2 0 0 0 0-4h-3v10"}],["path",{d:"M8 15h5"}]];var Q8=[["path",{d:"M10 11h4"}],["path",{d:"M10 17V7h5"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}],["path",{d:"M8 15h5"}]];var J8=[["path",{d:"M12 17V7"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var Y8=[["path",{d:"M13 16H8"}],["path",{d:"M14 8H8"}],["path",{d:"M16 12H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var a7=[["path",{d:"M10 7v10a5 5 0 0 0 5-5"}],["path",{d:"m14 8-6 3"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];var t7=[["path",{d:"M14 4v16H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"}],["circle",{cx:"14",cy:"12",r:"8"}]];var We=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}],["path",{d:"M12 12h.01"}],["path",{d:"M17 12h.01"}],["path",{d:"M7 12h.01"}]];var e7=[["path",{d:"M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-1.6-.8l-1.6-2.13a1 1 0 0 0-1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"}]];var r7=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];var o7=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2"}]];var d7=[["path",{d:"M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"}],["path",{d:"M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"}],["path",{d:"m14 16-3 3 3 3"}],["path",{d:"M8.293 13.596 7.196 9.5 3.1 10.598"}],["path",{d:"m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"}],["path",{d:"m13.378 9.633 4.096 1.098 1.097-4.096"}]];var s7=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];var l7=[["circle",{cx:"12",cy:"17",r:"1"}],["path",{d:"M21 7v6h-6"}],["path",{d:"M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"}]];var p7=[["path",{d:"M21 7v6h-6"}],["path",{d:"M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"}]];var h7=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{d:"M16 16h5v5"}],["circle",{cx:"12",cy:"12",r:"1"}]];var f7=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{d:"M16 16h5v5"}]];var i7=[["path",{d:"M21 8L18.74 5.74A9.75 9.75 0 0 0 12 3C11 3 10.03 3.16 9.13 3.47"}],["path",{d:"M8 16H3v5"}],["path",{d:"M3 12C3 9.51 4 7.26 5.64 5.64"}],["path",{d:"m3 16 2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64"}],["path",{d:"M21 12c0 1-.16 1.97-.47 2.87"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M22 22 2 2"}]];var n7=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];var c7=[["path",{d:"M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z"}],["path",{d:"M5 10h14"}],["path",{d:"M15 7v6"}]];var u7=[["path",{d:"M17 3v10"}],["path",{d:"m12.67 5.5 8.66 5"}],["path",{d:"m12.67 10.5 8.66-5"}],["path",{d:"M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z"}]];var x7=[["path",{d:"M4 7V4h16v3"}],["path",{d:"M5 20h6"}],["path",{d:"M13 4 8 20"}],["path",{d:"m15 15 5 5"}],["path",{d:"m20 15-5 5"}]];var m7=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}],["path",{d:"M11 10h1v4"}]];var M7=[["path",{d:"m2 9 3-3 3 3"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6"}],["path",{d:"m22 15-3 3-3-3"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10"}]];var v7=[["path",{d:"M11.656 6H21l-4-4"}],["path",{d:"M17.898 17.898A4 4 0 0 1 17 18H3l4-4"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 13v1a4 4 0 0 1-.171 1.159"}],["path",{d:"m21 6-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 3.102-3.898"}],["path",{d:"m7 22-4-4"}]];var g7=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]];var y7=[["path",{d:"M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M14 4a1 1 0 0 1 1-1"}],["path",{d:"M15 10a1 1 0 0 1-1-1"}],["path",{d:"M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M21 4a1 1 0 0 0-1-1"}],["path",{d:"M21 9a1 1 0 0 1-1 1"}],["path",{d:"m3 7 3 3 3-3"}],["path",{d:"M6 10V5a2 2 0 0 1 2-2h2"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}]];var b7=[["path",{d:"M14 4a1 1 0 0 1 1-1"}],["path",{d:"M15 10a1 1 0 0 1-1-1"}],["path",{d:"M21 4a1 1 0 0 0-1-1"}],["path",{d:"M21 9a1 1 0 0 1-1 1"}],["path",{d:"m3 7 3 3 3-3"}],["path",{d:"M6 10V5a2 2 0 0 1 2-2h2"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}]];var C7=[["path",{d:"M20 18v-2a4 4 0 0 0-4-4H4"}],["path",{d:"m9 17-5-5 5-5"}]];var w7=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]];var S7=[["path",{d:"m12 17-5-5 5-5"}],["path",{d:"M22 18v-2a4 4 0 0 0-4-4H7"}],["path",{d:"m7 17-5-5 5-5"}]];var A7=[["path",{d:"M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22"}],["path",{d:"m12 18 2.57-3.5"}],["path",{d:"M6.243 9.016a7 7 0 0 1 11.507-.009"}],["path",{d:"M9.35 14.53 12 11.22"}],["path",{d:"M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z"}]];var k7=[["path",{d:"M12 17v4"}],["path",{d:"M12 5V3"}],["path",{d:"M12 9v3"}],["path",{d:"M2.077 18.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924-2.55l-4-14A2 2 0 0 0 16 3H8a2 2 0 0 0-1.924 1.45z"}]];var H7=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]];var V7=[["path",{d:"m15 13 3.708 7.416"}],["path",{d:"M3 19a15 15 0 0 0 18 0"}],["path",{d:"m3 2 3.21 9.633A2 2 0 0 0 8.109 13H18"}],["path",{d:"m9 13-3.708 7.416"}]];var L7=[["path",{d:"M6 19V5"}],["path",{d:"M10 19V6.8"}],["path",{d:"M14 19v-7.8"}],["path",{d:"M18 5v4"}],["path",{d:"M18 19v-6"}],["path",{d:"M22 19V9"}],["path",{d:"M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65"}]];var P7=[["path",{d:"M17 10h-1a4 4 0 1 1 4-4v.534"}],["path",{d:"M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31"}],["path",{d:"M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2"}],["path",{d:"M9.77 12C4 15 2 22 2 22"}],["circle",{cx:"17",cy:"8",r:"2"}]];var Ze=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.47214 7.52786 A 5 10 0 1 0 13 21.79796"}],["path",{d:"M21.79796 11 A 10 5 0 1 0 19 15.57071"}]];var B7=[["path",{d:"M12 7v6"}],["path",{d:"M12 9h2"}],["path",{d:"M3 12a9 9 0 1 0 9-9 9.74 9.74 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["circle",{cx:"12",cy:"15",r:"2"}]];var D7=[["path",{d:"M20 9V7a2 2 0 0 0-2-2h-6"}],["path",{d:"m15 2-3 3 3 3"}],["path",{d:"M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"}]];var _7=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var T7=[["path",{d:"M12 5H6a2 2 0 0 0-2 2v3"}],["path",{d:"m9 8 3-3-3-3"}],["path",{d:"M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"}]];var z7=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];var F7=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5c.4 0 .9-.1 1.3-.2"}],["path",{d:"M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12"}],["path",{d:"m2 2 20 20"}],["path",{d:"M21 15.3a3.5 3.5 0 0 0-3.3-3.3"}],["path",{d:"M15 5h-4.3"}],["circle",{cx:"18",cy:"5",r:"3"}]];var R7=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];var q7=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];var Ne=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]];var Xe=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M21 9H3"}],["path",{d:"M21 15H3"}]];var $7=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M21 7.5H3"}],["path",{d:"M21 12H3"}],["path",{d:"M21 16.5H3"}]];var U7=[["path",{d:"M4 11a9 9 0 0 1 9 9"}],["path",{d:"M4 4a16 16 0 0 1 16 16"}],["circle",{cx:"5",cy:"19",r:"1"}]];var O7=[["path",{d:"M10 15v-3"}],["path",{d:"M14 15v-3"}],["path",{d:"M18 15v-3"}],["path",{d:"M2 8V4"}],["path",{d:"M22 6H2"}],["path",{d:"M22 8V4"}],["path",{d:"M6 15v-3"}],["rect",{x:"2",y:"12",width:"20",height:"8",rx:"2"}]];var E7=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];var I7=[["path",{d:"M6 11h8a4 4 0 0 0 0-8H9v18"}],["path",{d:"M6 15h8"}]];var G7=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];var W7=[["path",{d:"M7 21h10"}],["path",{d:"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"}],["path",{d:"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1"}],["path",{d:"m13 12 4-4"}],["path",{d:"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2"}]];var Z7=[["path",{d:"m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777"}],["path",{d:"M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25"}],["path",{d:"M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9"}],["path",{d:"m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2"}],["rect",{width:"20",height:"4",x:"2",y:"11",rx:"1"}]];var N7=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z"}],["path",{d:"m9 15 3-3"}],["path",{d:"M17 13a6 6 0 0 0-6-6"}],["path",{d:"M21 13A10 10 0 0 0 11 3"}]];var X7=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]];var K7=[["path",{d:"m20 19.5-5.5 1.2"}],["path",{d:"M14.5 4v11.22a1 1 0 0 0 1.242.97L20 15.2"}],["path",{d:"m2.978 19.351 5.549-1.363A2 2 0 0 0 10 16V2"}],["path",{d:"M20 10 4 13.5"}]];var j7=[["path",{d:"M10 2v3a1 1 0 0 0 1 1h5"}],["path",{d:"M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6"}],["path",{d:"M18 22H4a2 2 0 0 1-2-2V6"}],["path",{d:"M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z"}]];var Q7=[["path",{d:"M13 13H8a1 1 0 0 0-1 1v7"}],["path",{d:"M14 8h1"}],["path",{d:"M17 21v-4"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41"}],["path",{d:"M29.5 11.5s5 5 4 5"}],["path",{d:"M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15"}]];var J7=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]];var Ke=[["path",{d:"M5 7v11a1 1 0 0 0 1 1h11"}],["path",{d:"M5.293 18.707 11 13"}],["circle",{cx:"19",cy:"19",r:"2"}],["circle",{cx:"5",cy:"5",r:"2"}]];var Y7=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];var aM=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{d:"M14 15H9v-5"}],["path",{d:"M16 3h5v5"}],["path",{d:"M21 3 9 15"}]];var tM=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 7v10"}],["path",{d:"M12 7v10"}],["path",{d:"M17 7v10"}]];var eM=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]];var rM=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]];var oM=[["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z"}]];var dM=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]];var sM=[["path",{d:"M17 12v4a1 1 0 0 1-1 1h-4"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M17 8V7"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M7 17h.01"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"7",y:"7",width:"5",height:"5",rx:"1"}]];var lM=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m16 16-1.9-1.9"}]];var pM=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 8h8"}],["path",{d:"M7 12h10"}],["path",{d:"M7 16h6"}]];var hM=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var fM=[["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M18 4.933V21"}],["path",{d:"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6"}],["path",{d:"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11"}],["path",{d:"M6 4.933V21"}],["circle",{cx:"12",cy:"9",r:"2"}]];var iM=[["path",{d:"M5.42 9.42 8 12"}],["circle",{cx:"4",cy:"8",r:"2"}],["path",{d:"m14 6-8.58 8.58"}],["circle",{cx:"4",cy:"16",r:"2"}],["path",{d:"M10.8 14.8 14 18"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}]];var nM=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];var cM=[["path",{d:"M21 4h-3.5l2 11.05"}],["path",{d:"M6.95 17h5.142c.523 0 .95-.406 1.063-.916a6.5 6.5 0 0 1 5.345-5.009"}],["circle",{cx:"19.5",cy:"17.5",r:"2.5"}],["circle",{cx:"4.5",cy:"17.5",r:"2.5"}]];var uM=[["path",{d:"M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"}],["path",{d:"M8 21h8"}],["path",{d:"M12 17v4"}],["path",{d:"m22 3-5 5"}],["path",{d:"m17 3 5 5"}]];var xM=[["path",{d:"M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"}],["path",{d:"M8 21h8"}],["path",{d:"M12 17v4"}],["path",{d:"m17 8 5-5"}],["path",{d:"M17 3h5v5"}]];var mM=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var MM=[["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var vM=[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}],["path",{d:"M11 7v4"}],["path",{d:"M11 15h.01"}]];var gM=[["path",{d:"m8 11 2 2 4-4"}],["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]];var yM=[["path",{d:"m13 13.5 2-2.5-2-2.5"}],["path",{d:"m21 21-4.3-4.3"}],["path",{d:"M9 8.5 7 11l2 2.5"}],["circle",{cx:"11",cy:"11",r:"8"}]];var bM=[["path",{d:"m13.5 8.5-5 5"}],["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]];var CM=[["path",{d:"m13.5 8.5-5 5"}],["path",{d:"m8.5 8.5 5 5"}],["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]];var wM=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var SM=[["path",{d:"M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0"}],["path",{d:"M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0"}]];var je=[["path",{d:"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"}],["path",{d:"M6 12h16"}]];var AM=[["rect",{x:"14",y:"14",width:"8",height:"8",rx:"2"}],["rect",{x:"2",y:"2",width:"8",height:"8",rx:"2"}],["path",{d:"M7 14v1a2 2 0 0 0 2 2h1"}],["path",{d:"M14 7h1a2 2 0 0 1 2 2v1"}]];var kM=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];var HM=[["path",{d:"m16 16-4 4-4-4"}],["path",{d:"M3 12h18"}],["path",{d:"m8 8 4-4 4 4"}]];var VM=[["path",{d:"M12 3v18"}],["path",{d:"m16 16 4-4-4-4"}],["path",{d:"m8 8-4 4 4 4"}]];var LM=[["path",{d:"m10.852 14.772-.383.923"}],["path",{d:"M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923"}],["path",{d:"m13.148 9.228.383-.923"}],["path",{d:"m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544"}],["path",{d:"m14.772 10.852.923-.383"}],["path",{d:"m14.772 13.148.923.383"}],["path",{d:"M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5"}],["path",{d:"M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5"}],["path",{d:"M6 18h.01"}],["path",{d:"M6 6h.01"}],["path",{d:"m9.228 10.852-.923-.383"}],["path",{d:"m9.228 13.148-.923.383"}]];var PM=[["path",{d:"M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 6h.01"}],["path",{d:"M6 18h.01"}],["path",{d:"m13 6-4 6h6l-4 6"}]];var BM=[["path",{d:"M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5"}],["path",{d:"M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z"}],["path",{d:"M22 17v-1a2 2 0 0 0-2-2h-1"}],["path",{d:"M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z"}],["path",{d:"M6 18h.01"}],["path",{d:"m2 2 20 20"}]];var DM=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];var _M=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];var TM=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];var zM=[["path",{d:"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"}],["rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}],["circle",{cx:"17.5",cy:"17.5",r:"3.5"}]];var FM=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];var RM=[["path",{d:"M12 2v13"}],["path",{d:"m16 6-4-4-4 4"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}]];var qM=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["line",{x1:"3",x2:"21",y1:"9",y2:"9"}],["line",{x1:"3",x2:"21",y1:"15",y2:"15"}],["line",{x1:"9",x2:"9",y1:"9",y2:"21"}],["line",{x1:"15",x2:"15",y1:"9",y2:"21"}]];var $M=[["path",{d:"M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44"}]];var UM=[["path",{d:"M12 12V9a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}],["path",{d:"M16 20v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"}],["path",{d:"M20 22V2"}],["path",{d:"M4 12h16"}],["path",{d:"M4 20h16"}],["path",{d:"M4 2v20"}],["path",{d:"M4 4h16"}]];var OM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m4.243 5.21 14.39 12.472"}]];var EM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];var IM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];var GM=[["path",{d:"M11 22c-3.806-1.45-7-3.966-7-9V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v4"}],["path",{d:"M14.923 16.547 14 16.164"}],["path",{d:"m14.923 18.843-.923.383"}],["path",{d:"M16.547 14.923 16.164 14"}],["path",{d:"m16.547 20.467-.383.924"}],["path",{d:"m18.843 14.923.383-.923"}],["path",{d:"m19.225 21.391-.382-.924"}],["path",{d:"m20.467 16.547.923-.383"}],["path",{d:"m20.467 18.843.923.383"}],["circle",{cx:"17.695",cy:"17.695",r:"3"}]];var WM=[["path",{d:"m10.929 14.467-.383.924"}],["path",{d:"M10.929 8.923 10.546 8"}],["path",{d:"M13.225 8.923 13.608 8"}],["path",{d:"m13.607 15.391-.382-.924"}],["path",{d:"m14.849 10.547.923-.383"}],["path",{d:"m14.849 12.843.923.383"}],["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9.305 10.547-.923-.383"}],["path",{d:"m9.305 12.843-.923.383"}],["circle",{cx:"12.077",cy:"11.695",r:"3"}]];var ZM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M8 12h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M16 12h.01"}]];var NM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 22V2"}]];var XM=[["path",{d:"m2 2 20 20"}],["path",{d:"M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71"}],["path",{d:"M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264"}]];var KM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M9 12h6"}]];var jM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M9 12h6"}],["path",{d:"M12 9v6"}]];var Qe=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];var QM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M6.376 18.91a6 6 0 0 1 11.249.003"}],["circle",{cx:"12",cy:"11",r:"4"}]];var Je=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m14.5 9.5-5 5"}],["path",{d:"m9.5 9.5 5 5"}]];var JM=[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M12 2v7.5"}],["path",{d:"m19 5-5.23 5.23"}],["path",{d:"M22 12h-7.5"}],["path",{d:"m19 19-5.23-5.23"}],["path",{d:"M12 14.5V22"}],["path",{d:"M10.23 13.77 5 19"}],["path",{d:"M9.5 12H2"}],["path",{d:"M10.23 10.23 5 5"}],["circle",{cx:"12",cy:"12",r:"2.5"}]];var YM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];var a9=[["path",{d:"M12 10.189V14"}],["path",{d:"M12 2v3"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];var t9=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"}]];var e9=[["path",{d:"M16 10a4 4 0 0 1-8 0"}],["path",{d:"M3.103 6.034h17.794"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"}]];var r9=[["circle",{cx:"8",cy:"21",r:"1"}],["circle",{cx:"19",cy:"21",r:"1"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"}]];var o9=[["path",{d:"m15 11-1 9"}],["path",{d:"m19 11-4-7"}],["path",{d:"M2 11h20"}],["path",{d:"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"}],["path",{d:"M4.5 15.5h15"}],["path",{d:"m5 11 4-7"}],["path",{d:"m9 11 1 9"}]];var d9=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];var s9=[["path",{d:"m4 4 2.5 2.5"}],["path",{d:"M13.5 6.5a4.95 4.95 0 0 0-7 7"}],["path",{d:"M15 5 5 15"}],["path",{d:"M14 17v.01"}],["path",{d:"M10 16v.01"}],["path",{d:"M13 13v.01"}],["path",{d:"M16 10v.01"}],["path",{d:"M11 20v.01"}],["path",{d:"M17 14v.01"}],["path",{d:"M20 11v.01"}]];var l9=[["path",{d:"M11 12h.01"}],["path",{d:"M13 22c.5-.5 1.12-1 2.5-1-1.38 0-2-.5-2.5-1"}],["path",{d:"M14 2a3.28 3.28 0 0 1-3.227 1.798l-6.17-.561A2.387 2.387 0 1 0 4.387 8H15.5a1 1 0 0 1 0 13 1 1 0 0 0 0-5H12a7 7 0 0 1-7-7V8"}],["path",{d:"M14 8a8.5 8.5 0 0 1 0 8"}],["path",{d:"M16 16c2 0 4.5-4 4-6"}]];var p9=[["path",{d:"M4 13V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 22v-5"}],["path",{d:"M14 19v-2"}],["path",{d:"M18 20v-3"}],["path",{d:"M2 13h20"}],["path",{d:"M6 20v-3"}]];var h9=[["path",{d:"m15 15 6 6m-6-6v4.8m0-4.8h4.8"}],["path",{d:"M9 19.8V15m0 0H4.2M9 15l-6 6"}],["path",{d:"M15 4.2V9m0 0h4.8M15 9l6-6"}],["path",{d:"M9 4.2V9m0 0H4.2M9 9 3 3"}]];var f9=[["path",{d:"M12 22v-5.172a2 2 0 0 0-.586-1.414L9.5 13.5"}],["path",{d:"M14.5 14.5 12 17"}],["path",{d:"M17 8.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0z"}]];var i9=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];var n9=[["path",{d:"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"}]];var c9=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}]];var u9=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}]];var x9=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}]];var m9=[["path",{d:"M2 20h.01"}]];var M9=[["path",{d:"M2 20h.01"}],["path",{d:"M7 20v-4"}],["path",{d:"M12 20v-8"}],["path",{d:"M17 20V8"}],["path",{d:"M22 4v16"}]];var v9=[["path",{d:"m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"}],["path",{d:"M3 21h18"}]];var g9=[["path",{d:"M10 9H4L2 7l2-2h6"}],["path",{d:"M14 5h6l2 2-2 2h-6"}],["path",{d:"M10 22V4a2 2 0 1 1 4 0v18"}],["path",{d:"M8 22h8"}]];var y9=[["path",{d:"M12 13v8"}],["path",{d:"M12 3v3"}],["path",{d:"M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"}]];var b9=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];var C9=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];var w9=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];var S9=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];var A9=[["path",{d:"M22 2 2 22"}]];var k9=[["path",{d:"M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14"}]];var H9=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Ye=[["path",{d:"M10 8h4"}],["path",{d:"M12 21v-9"}],["path",{d:"M12 8V3"}],["path",{d:"M17 16h4"}],["path",{d:"M19 12V3"}],["path",{d:"M19 21v-5"}],["path",{d:"M3 14h4"}],["path",{d:"M5 10V3"}],["path",{d:"M5 21v-7"}]];var V9=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12.667 8 10 12h4l-2.667 4"}]];var L9=[["rect",{width:"7",height:"12",x:"2",y:"6",rx:"1"}],["path",{d:"M13 8.32a7.43 7.43 0 0 1 0 7.36"}],["path",{d:"M16.46 6.21a11.76 11.76 0 0 1 0 11.58"}],["path",{d:"M19.91 4.1a15.91 15.91 0 0 1 .01 15.8"}]];var P9=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];var B9=[["path",{d:"M22 11v1a10 10 0 1 1-9-10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}],["path",{d:"M16 5h6"}],["path",{d:"M19 2v6"}]];var D9=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];var _9=[["path",{d:"M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"}],["circle",{cx:"10",cy:"13",r:"8"}],["path",{d:"M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"}],["path",{d:"M18 3 19.1 5.2"}],["path",{d:"M22 3 20.9 5.2"}]];var T9=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];var z9=[["path",{d:"M10.5 2v4"}],["path",{d:"M14 2H7a2 2 0 0 0-2 2"}],["path",{d:"M19.29 14.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1-2.29 3.76c-1.15.92-1.71 2.04-1.71 3.19 0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19"}],["path",{d:"M9.607 21H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h7V7a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}]];var F9=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];var R9=[["path",{d:"M11 2h2"}],["path",{d:"m14.28 14-4.56 8"}],["path",{d:"m21 22-1.558-4H4.558"}],["path",{d:"M3 10v2"}],["path",{d:"M6.245 15.04A2 2 0 0 1 8 14h12a1 1 0 0 1 .864 1.505l-3.11 5.457A2 2 0 0 1 16 22H4a1 1 0 0 1-.863-1.506z"}],["path",{d:"M7 2a4 4 0 0 1-4 4"}],["path",{d:"m8.66 7.66 1.41 1.41"}]];var q9=[["path",{d:"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"}],["path",{d:"M7 21h10"}],["path",{d:"M19.5 12 22 6"}],["path",{d:"M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"}],["path",{d:"M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"}],["path",{d:"M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"}]];var $9=[["path",{d:"M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"}]];var U9=[["path",{d:"M12 18v4"}],["path",{d:"M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5"}]];var O9=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}]];var a1=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var E9=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];var I9=[["path",{d:"M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20"}],["path",{d:"M19.8 17.8a7.5 7.5 0 0 0 .003-10.603"}],["path",{d:"M17 15a3.5 3.5 0 0 0-.025-4.975"}]];var G9=[["path",{d:"m6 16 6-12 6 12"}],["path",{d:"M8 12h8"}],["path",{d:"m16 20 2 2 4-4"}]];var W9=[["path",{d:"m6 16 6-12 6 12"}],["path",{d:"M8 12h8"}],["path",{d:"M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1"}]];var Z9=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 17A12 12 0 0 1 17 5"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var N9=[["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M5 17A12 12 0 0 1 17 5"}]];var X9=[["path",{d:"M16 3h5v5"}],["path",{d:"M8 3H3v5"}],["path",{d:"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"}],["path",{d:"m15 9 6-6"}]];var K9=[["path",{d:"M17 13.44 4.442 17.082A2 2 0 0 0 4.982 21H19a2 2 0 0 0 .558-3.921l-1.115-.32A2 2 0 0 1 17 14.837V7.66"}],["path",{d:"m7 10.56 12.558-3.642A2 2 0 0 0 19.018 3H5a2 2 0 0 0-.558 3.921l1.115.32A2 2 0 0 1 7 9.163v7.178"}]];var j9=[["path",{d:"m15 10.42 4.8-5.07"}],["path",{d:"M19 18h3"}],["path",{d:"M9.5 22 21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61-4.208A1 1 0 0 0 14 3v2a2 2 0 0 1-1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393-2.082 9-4 9a2 2 0 0 0 0 4h14"}]];var Q9=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];var J9=[["path",{d:"M3 3h.01"}],["path",{d:"M7 5h.01"}],["path",{d:"M11 7h.01"}],["path",{d:"M3 7h.01"}],["path",{d:"M7 9h.01"}],["path",{d:"M3 11h.01"}],["rect",{width:"4",height:"4",x:"15",y:"5"}],["path",{d:"m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2"}],["path",{d:"m13 14 8-2"}],["path",{d:"m13 19 8-2"}]];var Y9=[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4"}],["path",{d:"M5 21h14"}]];var t1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7"}]];var e1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m16 8-8 8"}],["path",{d:"M16 16H8V8"}]];var r1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m8 8 8 8"}],["path",{d:"M16 8v8H8"}]];var o1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 8v8"}],["path",{d:"m8 12 4 4 4-4"}]];var d1=[["path",{d:"M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6"}],["path",{d:"m3 21 9-9"}],["path",{d:"M9 21H3v-6"}]];var s1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m12 8-4 4 4 4"}],["path",{d:"M16 12H8"}]];var l1=[["path",{d:"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}],["path",{d:"m21 21-9-9"}],["path",{d:"M21 15v6h-6"}]];var p1=[["path",{d:"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"}],["path",{d:"m21 3-9 9"}],["path",{d:"M15 3h6v6"}]];var av=[["path",{d:"m10 16 4-4-4-4"}],["path",{d:"M3 12h11"}],["path",{d:"M3 8V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3"}]];var h1=[["path",{d:"M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6"}],["path",{d:"m3 3 9 9"}],["path",{d:"M3 9V3h6"}]];var tv=[["path",{d:"M10 12h11"}],["path",{d:"m17 16 4-4-4-4"}],["path",{d:"M21 6.344V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1.344"}]];var f1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 12h8"}],["path",{d:"m12 16 4-4-4-4"}]];var i1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 16V8h8"}],["path",{d:"M16 16 8 8"}]];var n1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 8h8v8"}],["path",{d:"m8 16 8-8"}]];var c1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m16 12-4-4-4 4"}],["path",{d:"M12 16V8"}]];var u1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 8v8"}],["path",{d:"m8.5 14 7-4"}],["path",{d:"m8.5 10 7 4"}]];var x1=[["line",{x1:"5",y1:"3",x2:"19",y2:"3"}],["line",{x1:"3",y1:"5",x2:"3",y2:"19"}],["line",{x1:"21",y1:"5",x2:"21",y2:"19"}],["line",{x1:"9",y1:"21",x2:"10",y2:"21"}],["line",{x1:"14",y1:"21",x2:"15",y2:"21"}],["path",{d:"M 3 5 A2 2 0 0 1 5 3"}],["path",{d:"M 19 3 A2 2 0 0 1 21 5"}],["path",{d:"M 5 21 A2 2 0 0 1 3 19"}],["path",{d:"M 21 19 A2 2 0 0 1 19 21"}],["circle",{cx:"8.5",cy:"8.5",r:"1.5"}],["line",{x1:"9.56066",y1:"9.56066",x2:"12",y2:"12"}],["line",{x1:"17",y1:"17",x2:"14.82",y2:"14.82"}],["circle",{cx:"8.5",cy:"15.5",r:"1.5"}],["line",{x1:"9.56066",y1:"14.43934",x2:"17",y2:"7"}]];var m1=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3"}],["path",{d:"M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"}],["path",{d:"M12 20v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 2v2"}]];var M1=[["path",{d:"M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}]];var Y=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 8h7"}],["path",{d:"M8 12h6"}],["path",{d:"M11 16h5"}]];var v1=[["path",{d:"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344"}],["path",{d:"m9 11 3 3L22 4"}]];var g1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m9 12 2 2 4-4"}]];var y1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m16 10-4 4-4-4"}]];var b1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m14 16-4-4 4-4"}]];var C1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m10 8 4 4-4 4"}]];var w1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m8 14 4-4 4 4"}]];var S1=[["path",{d:"m10 9-3 3 3 3"}],["path",{d:"m14 15 3-3-3-3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var ev=[["path",{d:"M10 9.5 8 12l2 2.5"}],["path",{d:"M14 21h1"}],["path",{d:"m14 9.5 2 2.5-2 2.5"}],["path",{d:"M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2"}],["path",{d:"M9 21h1"}]];var A1=[["path",{d:"M8 7v7"}],["path",{d:"M12 7v4"}],["path",{d:"M16 7v9"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M9 3h1"}],["path",{d:"M14 3h1"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 9v1"}],["path",{d:"M21 14v1"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M14 21h1"}],["path",{d:"M9 21h1"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M3 14v1"}],["path",{d:"M3 9v1"}]];var rv=[["path",{d:"M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2"}],["path",{d:"M9 21h1"}],["path",{d:"M14 21h1"}]];var k1=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]];var aa=[["path",{d:"M14 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 14v1"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M3 9v1"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M7 12h10"}],["path",{d:"M7 16h6"}],["path",{d:"M7 8h8"}],["path",{d:"M9 21h1"}],["path",{d:"M9 3h1"}]];var ov=[["path",{d:"M14 21h1"}],["path",{d:"M21 14v1"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2"}],["path",{d:"M3 9v1"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 21h1"}]];var H1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"16",y2:"16"}],["line",{x1:"12",x2:"12",y1:"8",y2:"8"}]];var V1=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];var L1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"12",cy:"12",r:"1"}]];var P1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 10h10"}],["path",{d:"M7 14h10"}]];var B1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3"}],["path",{d:"M9 11.2h5.7"}]];var D1=[["path",{d:"M8 16V8.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3V16"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var _1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 7v10"}],["path",{d:"M11 7v10"}],["path",{d:"m15 7 2 10"}]];var T1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 7v7"}],["path",{d:"M12 7v4"}],["path",{d:"M16 7v9"}]];var z1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 12h8"}]];var F1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 8h10"}],["path",{d:"M7 12h10"}],["path",{d:"M7 16h10"}]];var R1=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"}]];var q1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 17V7h4a3 3 0 0 1 0 6H9"}]];var $1=[["path",{d:"M3.6 3.6A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.59 1.41"}],["path",{d:"M3 8.7V19a2 2 0 0 0 2 2h10.3"}],["path",{d:"m2 2 20 20"}],["path",{d:"M13 13a3 3 0 1 0 0-6H9v2"}],["path",{d:"M9 17v-2.3"}]];var dv=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9"}]];var F=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"}]];var U1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"m15 9-6 6"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 15h.01"}]];var O1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 7h10"}],["path",{d:"M10 7v10"}],["path",{d:"M16 17a2 2 0 0 1-2-2V7"}]];var E1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 12H9.5a2.5 2.5 0 0 1 0-5H17"}],["path",{d:"M12 7v10"}],["path",{d:"M16 7v10"}]];var I1=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}]];var G1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M8 12h8"}],["path",{d:"M12 8v8"}]];var W1=[["path",{d:"M12 7v4"}],["path",{d:"M7.998 9.003a5 5 0 1 0 8-.005"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var sv=[["path",{d:"M7 12h2l2 5 2-10h4"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var lv=[["path",{d:"M21 11a8 8 0 0 0-8-8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];var Z1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M16 8.9V7H8l4 5-4 5h8v-1.9"}]];var N1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"8.5",cy:"8.5",r:"1.5"}],["line",{x1:"9.56066",y1:"9.56066",x2:"12",y2:"12"}],["line",{x1:"17",y1:"17",x2:"14.82",y2:"14.82"}],["circle",{cx:"8.5",cy:"15.5",r:"1.5"}],["line",{x1:"9.56066",y1:"14.43934",x2:"17",y2:"7"}]];var X1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["line",{x1:"9",x2:"15",y1:"15",y2:"9"}]];var K1=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];var j1=[["path",{d:"M5 8V5c0-1 1-2 2-2h10c1 0 2 1 2 2v3"}],["path",{d:"M19 16v3c0 1-1 2-2 2H7c-1 0-2-1-2-2v-3"}],["line",{x1:"4",x2:"20",y1:"12",y2:"12"}]];var pv=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];var hv=[["path",{d:"M11.035 7.69a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var fv=[["path",{d:"M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"}],["path",{d:"M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"}],["rect",{width:"8",height:"8",x:"14",y:"14",rx:"2"}]];var iv=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["rect",{x:"9",y:"9",width:"6",height:"6",rx:"1"}]];var Q1=[["path",{d:"m7 11 2-2-2-2"}],["path",{d:"M11 13h4"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}]];var J1=[["path",{d:"M18 21a6 6 0 0 0-12 0"}],["circle",{cx:"12",cy:"11",r:"4"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];var Y1=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"}]];var a2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];var nv=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];var cv=[["path",{d:"M10 22a2 2 0 0 1-2-2"}],["path",{d:"M14 2a2 2 0 0 1 2 2"}],["path",{d:"M16 22h-2"}],["path",{d:"M2 10V8"}],["path",{d:"M2 4a2 2 0 0 1 2-2"}],["path",{d:"M20 8a2 2 0 0 1 2 2"}],["path",{d:"M22 14v2"}],["path",{d:"M22 20a2 2 0 0 1-2 2"}],["path",{d:"M4 16a2 2 0 0 1-2-2"}],["path",{d:"M8 10a2 2 0 0 1 2-2h5a1 1 0 0 1 1 1v5a2 2 0 0 1-2 2H9a1 1 0 0 1-1-1z"}],["path",{d:"M8 2h2"}]];var uv=[["path",{d:"M16 12v2a2 2 0 0 1-2 2H9a1 1 0 0 0-1 1v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h0"}],["path",{d:"M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1h-5a2 2 0 0 0-2 2v2"}]];var xv=[["path",{d:"M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3a1 1 0 0 0 1 1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-3a1 1 0 0 0-1-1z"}]];var mv=[["path",{d:"M10 22a2 2 0 0 1-2-2"}],["path",{d:"M16 22h-2"}],["path",{d:"M16 4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-5a2 2 0 0 1 2-2h5a1 1 0 0 0 1-1z"}],["path",{d:"M20 8a2 2 0 0 1 2 2"}],["path",{d:"M22 14v2"}],["path",{d:"M22 20a2 2 0 0 1-2 2"}]];var Mv=[["path",{d:"M13.77 3.043a34 34 0 0 0-3.54 0"}],["path",{d:"M13.771 20.956a33 33 0 0 1-3.541.001"}],["path",{d:"M20.18 17.74c-.51 1.15-1.29 1.93-2.439 2.44"}],["path",{d:"M20.18 6.259c-.51-1.148-1.291-1.929-2.44-2.438"}],["path",{d:"M20.957 10.23a33 33 0 0 1 0 3.54"}],["path",{d:"M3.043 10.23a34 34 0 0 0 .001 3.541"}],["path",{d:"M6.26 20.179c-1.15-.508-1.93-1.29-2.44-2.438"}],["path",{d:"M6.26 3.82c-1.149.51-1.93 1.291-2.44 2.44"}]];var vv=[["path",{d:"M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9"}]];var gv=[["path",{d:"M15.236 22a3 3 0 0 0-2.2-5"}],["path",{d:"M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4"}],["path",{d:"M18 13h.01"}],["path",{d:"M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10"}]];var yv=[["path",{d:"M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"}],["path",{d:"M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"}],["path",{d:"M5 22h14"}]];var bv=[["path",{d:"M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2"}]];var Cv=[["path",{d:"m10.344 4.688 1.181-2.393a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.237 3.152"}],["path",{d:"m17.945 17.945.43 2.505a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a8 8 0 0 0 .4-.099"}],["path",{d:"m2 2 20 20"}]];var wv=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]];var Sv=[["path",{d:"M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M21 20V4"}]];var Av=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];var kv=[["path",{d:"M11 2v2"}],["path",{d:"M5 2v2"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3"}],["circle",{cx:"20",cy:"10",r:"2"}]];var Hv=[["path",{d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M10 16s.8 1 2 1c1.3 0 2-1 2-1"}]];var Vv=[["path",{d:"m15 19 2 2 4-4"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M21 13V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6.5"}]];var Lv=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M21 14V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35"}],["path",{d:"M21 18h-6"}]];var Pv=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"M18 15v6"}],["path",{d:"M21 12.356V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.355"}],["path",{d:"M21 18h-6"}]];var Bv=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"m2 2 20 20"}],["path",{d:"M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586"}],["path",{d:"M8.656 3H15a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 21 9v6.344"}]];var Dv=[["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}],["path",{d:"m16 16 5 5"}],["path",{d:"M21 12V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7"}],["path",{d:"m21 16-5 5"}]];var _v=[["path",{d:"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"}],["path",{d:"M15 3v5a1 1 0 0 0 1 1h5"}]];var Tv=[["path",{d:"M10 8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 16 14v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z"}],["path",{d:"M10 8v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 4a2 2 0 0 1 2-2h6a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 22 8v6a2 2 0 0 1-2 2"}],["path",{d:"M16 2v5a1 1 0 0 0 1 1h5"}]];var zv=[["path",{d:"M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z"}],["path",{d:"M11.99 22 14 12l7.822 3.184"}],["path",{d:"M14 12 8.47 2.302"}]];var Fv=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];var Rv=[["rect",{width:"20",height:"6",x:"2",y:"4",rx:"2"}],["rect",{width:"20",height:"6",x:"2",y:"14",rx:"2"}]];var qv=[["rect",{width:"6",height:"20",x:"4",y:"2",rx:"2"}],["rect",{width:"6",height:"20",x:"14",y:"2",rx:"2"}]];var $v=[["path",{d:"M16 4H9a3 3 0 0 0-2.83 4"}],["path",{d:"M14 12a4 4 0 0 1 0 8H6"}],["line",{x1:"4",x2:"20",y1:"12",y2:"12"}]];var Uv=[["path",{d:"m4 5 8 8"}],["path",{d:"m12 5-8 8"}],["path",{d:"M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07"}]];var Ov=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];var Ev=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];var Iv=[["path",{d:"M12 2v2"}],["path",{d:"M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"}],["path",{d:"M16 12a4 4 0 0 0-4-4"}],["path",{d:"m19 5-1.256 1.256"}],["path",{d:"M20 12h2"}]];var Gv=[["path",{d:"M10 21v-1"}],["path",{d:"M10 4V3"}],["path",{d:"M10 9a3 3 0 0 0 0 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6 1.5-3H22"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h1"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"m3.64 18.36.7-.7"}],["path",{d:"m4.34 6.34-.7-.7"}]];var Wv=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Zv=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];var Nv=[["path",{d:"m4 19 8-8"}],["path",{d:"m12 19-8-8"}],["path",{d:"M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06"}]];var Xv=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];var Kv=[["path",{d:"M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"}],["path",{d:"M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"}],["path",{d:"M 7 17h.01"}],["path",{d:"m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"}]];var jv=[["path",{d:"M10 21V3h8"}],["path",{d:"M6 16h9"}],["path",{d:"M10 9.5h7"}]];var Qv=[["path",{d:"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"}],["path",{d:"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m18 22-3-3 3-3"}],["path",{d:"m6 2 3 3-3 3"}]];var Jv=[["path",{d:"m11 19-6-6"}],["path",{d:"m5 21-2-2"}],["path",{d:"m8 16-4 4"}],["path",{d:"M9.5 17.5 21 6V3h-3L6.5 14.5"}]];var Yv=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];var ag=[["path",{d:"m18 2 4 4"}],["path",{d:"m17 7 3-3"}],["path",{d:"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"}],["path",{d:"m9 11 4 4"}],["path",{d:"m5 19-3 3"}],["path",{d:"m14 4 6 6"}]];var tg=[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"}]];var eg=[["path",{d:"M12 21v-6"}],["path",{d:"M12 9V3"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];var rg=[["path",{d:"M12 15V9"}],["path",{d:"M3 15h18"}],["path",{d:"M3 9h18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];var og=[["path",{d:"M14 14v2"}],["path",{d:"M14 20v2"}],["path",{d:"M14 2v2"}],["path",{d:"M14 8v2"}],["path",{d:"M2 15h8"}],["path",{d:"M2 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H2"}],["path",{d:"M2 9h8"}],["path",{d:"M22 15h-4"}],["path",{d:"M22 3h-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2"}],["path",{d:"M22 9h-4"}],["path",{d:"M5 3v18"}]];var dg=[["path",{d:"M16 5H3"}],["path",{d:"M16 12H3"}],["path",{d:"M16 19H3"}],["path",{d:"M21 5h.01"}],["path",{d:"M21 12h.01"}],["path",{d:"M21 19h.01"}]];var sg=[["path",{d:"M15 3v18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M21 9H3"}],["path",{d:"M21 15H3"}]];var lg=[["path",{d:"M14 10h2"}],["path",{d:"M15 22v-8"}],["path",{d:"M15 2v4"}],["path",{d:"M2 10h2"}],["path",{d:"M20 10h2"}],["path",{d:"M3 19h18"}],["path",{d:"M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6"}],["path",{d:"M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2"}],["path",{d:"M8 10h2"}],["path",{d:"M9 22v-8"}],["path",{d:"M9 2v4"}]];var pg=[["path",{d:"M12 3v18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}]];var hg=[["rect",{width:"10",height:"14",x:"3",y:"8",rx:"2"}],["path",{d:"M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4"}],["path",{d:"M8 18h.01"}]];var fg=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18"}]];var ig=[["circle",{cx:"7",cy:"7",r:"5"}],["circle",{cx:"17",cy:"17",r:"5"}],["path",{d:"M12 17h10"}],["path",{d:"m3.46 10.54 7.08-7.08"}]];var ng=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}]];var cg=[["path",{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}],["path",{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}],["circle",{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor"}]];var ug=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}]];var xg=[["path",{d:"M4 4v16"}]];var mg=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}],["path",{d:"M14 4v16"}]];var Mg=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}],["path",{d:"M14 4v16"}],["path",{d:"M19 4v16"}]];var vg=[["path",{d:"M4 4v16"}],["path",{d:"M9 4v16"}],["path",{d:"M14 4v16"}],["path",{d:"M19 4v16"}],["path",{d:"M22 6 2 18"}]];var gg=[["circle",{cx:"17",cy:"4",r:"2"}],["path",{d:"M15.59 5.41 5.41 15.59"}],["circle",{cx:"4",cy:"17",r:"2"}],["path",{d:"M12 22s-4-9-1.5-11.5S22 12 22 12"}]];var yg=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];var bg=[["circle",{cx:"4",cy:"4",r:"2"}],["path",{d:"m14 5 3-3 3 3"}],["path",{d:"m14 10 3-3 3 3"}],["path",{d:"M17 14V2"}],["path",{d:"M17 14H7l-5 8h20Z"}],["path",{d:"M8 14v8"}],["path",{d:"m9 14 5 8"}]];var Cg=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]];var wg=[["path",{d:"M3.5 21 14 3"}],["path",{d:"M20.5 21 10 3"}],["path",{d:"M15.5 21 12 15l-3.5 6"}],["path",{d:"M2 21h20"}]];var Sg=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];var Ag=[["path",{d:"M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5V2"}],["path",{d:"M8.5 2h7"}],["path",{d:"M14.5 16h-5"}]];var t2=[["path",{d:"M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01a2.83 2.83 0 0 1 0-4L17 3"}],["path",{d:"m16 2 6 6"}],["path",{d:"M12 16H4"}]];var kg=[["path",{d:"M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2"}],["path",{d:"M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2"}],["path",{d:"M3 2h7"}],["path",{d:"M14 2h7"}],["path",{d:"M9 16H4"}],["path",{d:"M20 16h-5"}]];var e2=[["path",{d:"M21 5H3"}],["path",{d:"M21 12H9"}],["path",{d:"M21 19H7"}]];var r2=[["path",{d:"M21 5H3"}],["path",{d:"M17 12H7"}],["path",{d:"M19 19H5"}]];var o2=[["path",{d:"M3 5h18"}],["path",{d:"M3 12h18"}],["path",{d:"M3 19h18"}]];var ta=[["path",{d:"M21 5H3"}],["path",{d:"M15 12H3"}],["path",{d:"M17 19H3"}]];var Hg=[["path",{d:"M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"}],["path",{d:"M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"}],["path",{d:"M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"}],["path",{d:"M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"}],["path",{d:"M9 6v12"}]];var Vg=[["path",{d:"M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1"}],["path",{d:"M7 22h1a4 4 0 0 0 4-4"}],["path",{d:"M7 2h1a4 4 0 0 1 4 4"}]];var d2=[["path",{d:"M15 5h6"}],["path",{d:"M15 12h6"}],["path",{d:"M3 19h18"}],["path",{d:"m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12"}],["path",{d:"M3.92 10h6.16"}]];var Lg=[["path",{d:"M17 5H3"}],["path",{d:"M21 12H8"}],["path",{d:"M21 19H8"}],["path",{d:"M3 12v7"}]];var Pg=[["path",{d:"M21 5H3"}],["path",{d:"M10 12H3"}],["path",{d:"M10 19H3"}],["circle",{cx:"17",cy:"15",r:"3"}],["path",{d:"m21 19-1.9-1.9"}]];var s2=[["path",{d:"m16 16-3 3 3 3"}],["path",{d:"M3 12h14.5a1 1 0 0 1 0 7H13"}],["path",{d:"M3 19h6"}],["path",{d:"M3 5h18"}]];var Bg=[["path",{d:"M2 10s3-3 3-8"}],["path",{d:"M22 10s-3-3-3-8"}],["path",{d:"M10 2c0 4.4-3.6 8-8 8"}],["path",{d:"M14 2c0 4.4 3.6 8 8 8"}],["path",{d:"M2 10s2 2 2 5"}],["path",{d:"M22 10s-2 2-2 5"}],["path",{d:"M8 15h8"}],["path",{d:"M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"}],["path",{d:"M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"}]];var Dg=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"M10.585 15H10"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h2"}]];var _g=[["path",{d:"M12 2v2"}],["path",{d:"M12 8a4 4 0 0 0-1.645 7.647"}],["path",{d:"M2 12h2"}],["path",{d:"M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m6.34 17.66-1.41 1.41"}]];var Tg=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];var zg=[["path",{d:"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"}],["path",{d:"M17 14V2"}]];var Fg=[["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}],["path",{d:"M7 10v12"}]];var Rg=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"m9 12 2 2 4-4"}]];var qg=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M9 12h6"}]];var $g=[["path",{d:"M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M9 9h.01"}],["path",{d:"m15 9-6 6"}],["path",{d:"M15 15h.01"}]];var Ug=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M9 12h6"}],["path",{d:"M12 9v6"}]];var Og=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"m9.5 14.5 5-5"}]];var Eg=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"m9.5 14.5 5-5"}],["path",{d:"m9.5 9.5 5 5"}]];var Ig=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M13 5v2"}],["path",{d:"M13 17v2"}],["path",{d:"M13 11v2"}]];var Gg=[["path",{d:"M10.5 17h1.227a2 2 0 0 0 1.345-.52L18 12"}],["path",{d:"m12 13.5 3.794.506"}],["path",{d:"m3.173 8.18 11-5a2 2 0 0 1 2.647.993L18.56 8"}],["path",{d:"M6 10V8"}],["path",{d:"M6 14v1"}],["path",{d:"M6 19v2"}],["rect",{x:"2",y:"8",width:"20",height:"13",rx:"2"}]];var Wg=[["path",{d:"m3.173 8.18 11-5a2 2 0 0 1 2.647.993L18.56 8"}],["path",{d:"M6 10V8"}],["path",{d:"M6 14v1"}],["path",{d:"M6 19v2"}],["rect",{x:"2",y:"8",width:"20",height:"13",rx:"2"}]];var Zg=[["path",{d:"M4 12h.01"}],["path",{d:"M4 16h.01"}],["path",{d:"M4 20h.01"}],["path",{d:"M4 4h.01"}],["path",{d:"M4 8h.01"}],["path",{d:"M9.414 13.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12z"}],["path",{d:"M9.414 21.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20z"}],["path",{d:"M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z"}]];var Ng=[["path",{d:"M10 2h4"}],["path",{d:"M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7"}],["path",{d:"M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2"}],["path",{d:"m2 2 20 20"}],["path",{d:"M12 12v-2"}]];var Xg=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];var Kg=[["path",{d:"M10 2h4"}],["path",{d:"M12 14v-4"}],["path",{d:"M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6"}],["path",{d:"M9 17H4v5"}]];var jg=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];var Qg=[["circle",{cx:"15",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];var Jg=[["path",{d:"M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18"}],["path",{d:"M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"}]];var Yg=[["path",{d:"M10 15h4"}],["path",{d:"m14.817 10.995-.971-1.45 1.034-1.232a2 2 0 0 0-2.025-3.238l-1.82.364L9.91 3.885a2 2 0 0 0-3.625.748L6.141 6.55l-1.725.426a2 2 0 0 0-.19 3.756l.657.27"}],["path",{d:"m18.822 10.995 2.26-5.38a1 1 0 0 0-.557-1.318L16.954 2.9a1 1 0 0 0-1.281.533l-.924 2.122"}],["path",{d:"M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}]];var ay=[["path",{d:"M16 12v4"}],["path",{d:"M16 6a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 22 12v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 .586-1.414l4-4A2 2 0 0 1 8 6z"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M2 14h20"}],["path",{d:"M8 12v4"}]];var ty=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];var ey=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];var ry=[["path",{d:"M12 20v-6"}],["path",{d:"M19.656 14H22"}],["path",{d:"M2 14h12"}],["path",{d:"m2 2 20 20"}],["path",{d:"M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2"}],["path",{d:"M9.656 4H20a2 2 0 0 1 2 2v10.344"}]];var oy=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M2 14h20"}],["path",{d:"M12 20v-6"}]];var dy=[["path",{d:"M22 7h-2"}],["path",{d:"M6.5 3h11A2.5 2.5 0 0 1 20 5.5V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V5.5a1 1 0 0 0-5 0V17a1 1 0 0 0 1 1h4"}],["path",{d:"M9 7H2"}]];var sy=[["path",{d:"m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20"}],["path",{d:"M16 18h-5"}],["path",{d:"M18 5a1 1 0 0 0-1 1v5.573"}],["path",{d:"M3 4h8.129a1 1 0 0 1 .99.863L13 11.246"}],["path",{d:"M4 11V4"}],["path",{d:"M7 15h.01"}],["path",{d:"M8 10.1V4"}],["circle",{cx:"18",cy:"18",r:"2"}],["circle",{cx:"7",cy:"15",r:"5"}]];var ly=[["path",{d:"M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z"}],["path",{d:"M8 13v9"}],["path",{d:"M16 22v-9"}],["path",{d:"m9 6 1 7"}],["path",{d:"m15 6-1 7"}],["path",{d:"M12 6V2"}],["path",{d:"M13 2h-2"}]];var py=[["rect",{width:"18",height:"12",x:"3",y:"8",rx:"1"}],["path",{d:"M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3"}],["path",{d:"M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3"}]];var hy=[["path",{d:"M16.05 10.966a5 2.5 0 0 1-8.1 0"}],["path",{d:"m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04"}],["path",{d:"M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z"}],["path",{d:"M9.194 6.57a5 2.5 0 0 0 5.61 0"}]];var fy=[["path",{d:"M2 22V12a10 10 0 1 1 20 0v10"}],["path",{d:"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8"}],["path",{d:"M10 15h.01"}],["path",{d:"M14 15h.01"}],["path",{d:"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z"}],["path",{d:"m9 19-2 3"}],["path",{d:"m15 19 2 3"}]];var iy=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];var ny=[["path",{d:"M2 17 17 2"}],["path",{d:"m2 14 8 8"}],["path",{d:"m5 11 8 8"}],["path",{d:"m8 8 8 8"}],["path",{d:"m11 5 8 8"}],["path",{d:"m14 2 8 8"}],["path",{d:"M7 22 22 7"}]];var l2=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];var cy=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var uy=[["path",{d:"M12 16v6"}],["path",{d:"M14 20h-4"}],["path",{d:"M18 2h4v4"}],["path",{d:"m2 2 7.17 7.17"}],["path",{d:"M2 5.355V2h3.357"}],["path",{d:"m22 2-7.17 7.17"}],["path",{d:"M8 5 5 8"}],["circle",{cx:"12",cy:"12",r:"4"}]];var xy=[["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];var my=[["path",{d:"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"}],["path",{d:"M12 19v3"}]];var My=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]];var p2=[["path",{d:"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"}],["path",{d:"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"}],["path",{d:"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"}],["path",{d:"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"}]];var vy=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var gy=[["path",{d:"M16 17h6v-6"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7"}]];var yy=[["path",{d:"M14.828 14.828 21 21"}],["path",{d:"M21 16v5h-5"}],["path",{d:"m21 3-9 9-4-4-6 6"}],["path",{d:"M21 8V3h-5"}]];var by=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var h2=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];var Cy=[["path",{d:"M10.17 4.193a2 2 0 0 1 3.666.013"}],["path",{d:"M14 21h2"}],["path",{d:"m15.874 7.743 1 1.732"}],["path",{d:"m18.849 12.952 1 1.732"}],["path",{d:"M21.824 18.18a2 2 0 0 1-1.835 2.824"}],["path",{d:"M4.024 21a2 2 0 0 1-1.839-2.839"}],["path",{d:"m5.136 12.952-1 1.732"}],["path",{d:"M8 21h2"}],["path",{d:"m8.102 7.743-1 1.732"}]];var wy=[["path",{d:"M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z"}]];var Sy=[["path",{d:"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"}]];var Ay=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];var ky=[["path",{d:"M14 19V7a2 2 0 0 0-2-2H9"}],["path",{d:"M15 19H9"}],["path",{d:"M19 19h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 9.38a1 1 0 0 0-.78-.38H14"}],["path",{d:"M2 13v5a1 1 0 0 0 1 1h2"}],["path",{d:"M4 3 2.15 5.15a.495.495 0 0 0 .35.86h2.15a.47.47 0 0 1 .35.86L3 9.02"}],["circle",{cx:"17",cy:"19",r:"2"}],["circle",{cx:"7",cy:"19",r:"2"}]];var Hy=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M15 18H9"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];var Vy=[["path",{d:"M15 4 5 9"}],["path",{d:"m15 8.5-10 5"}],["path",{d:"M18 12a9 9 0 0 1-9 9V3"}]];var Ly=[["path",{d:"M10 12.01h.01"}],["path",{d:"M18 8v4a8 8 0 0 1-1.07 4"}],["circle",{cx:"10",cy:"12",r:"4"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];var Py=[["path",{d:"m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4Z"}],["path",{d:"M4.82 7.9 8 10"}],["path",{d:"M15.18 7.9 12 10"}],["path",{d:"M16.93 10H20a2 2 0 0 1 0 4H2"}]];var By=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M7 21h10"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}]];var f2=[["path",{d:"M7 21h10"}],["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}]];var Dy=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];var _y=[["path",{d:"M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z"}]];var Ty=[["path",{d:"M12 4v16"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}],["path",{d:"M9 20h6"}]];var zy=[["path",{d:"M12 13v7a2 2 0 0 0 4 0"}],["path",{d:"M12 2v2"}],["path",{d:"M18.656 13h2.336a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-12.07-7.51"}],["path",{d:"m2 2 20 20"}],["path",{d:"M5.961 5.957a10.28 10.28 0 0 0-3.922 5.769A1 1 0 0 0 3 13h10"}]];var Fy=[["path",{d:"M12 13v7a2 2 0 0 0 4 0"}],["path",{d:"M12 2v2"}],["path",{d:"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z"}]];var Ry=[["path",{d:"M6 4v6a6 6 0 0 0 12 0V4"}],["line",{x1:"4",x2:"20",y1:"20",y2:"20"}]];var qy=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];var $y=[["path",{d:"M21 17a9 9 0 0 0-15-6.7L3 13"}],["path",{d:"M3 7v6h6"}],["circle",{cx:"12",cy:"17",r:"1"}]];var Uy=[["path",{d:"M3 7v6h6"}],["path",{d:"M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"}]];var Oy=[["path",{d:"M16 12h6"}],["path",{d:"M8 12H2"}],["path",{d:"M12 2v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 20v2"}],["path",{d:"m19 15 3-3-3-3"}],["path",{d:"m5 9-3 3 3 3"}]];var Ey=[["path",{d:"M12 22v-6"}],["path",{d:"M12 8V2"}],["path",{d:"M4 12H2"}],["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m15 5-3-3-3 3"}]];var Iy=[["rect",{width:"8",height:"6",x:"5",y:"4",rx:"1"}],["rect",{width:"8",height:"6",x:"11",y:"14",rx:"1"}]];var i2=[["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M18 12h.01"}],["path",{d:"M18 16h.01"}],["path",{d:"M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z"}],["path",{d:"M6 12h.01"}],["path",{d:"M6 16h.01"}],["circle",{cx:"12",cy:"10",r:"2"}]];var Gy=[["path",{d:"M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2"}]];var Wy=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];var Zy=[["path",{d:"m19 5 3-3"}],["path",{d:"m2 22 3-3"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"}],["path",{d:"M7.5 13.5 10 11"}],["path",{d:"M10.5 16.5 13 14"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z"}]];var Ny=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];var Xy=[["circle",{cx:"10",cy:"7",r:"1"}],["circle",{cx:"4",cy:"20",r:"1"}],["path",{d:"M4.7 19.3 19 5"}],["path",{d:"m21 3-3 1 2 2Z"}],["path",{d:"M9.26 7.68 5 12l2 5"}],["path",{d:"m10 14 5 2 3.5-3.5"}],["path",{d:"m18 12 1-1 1 1-1 1Z"}]];var Ky=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];var jy=[["path",{d:"M10 15H6a4 4 0 0 0-4 4v2"}],["path",{d:"m14.305 16.53.923-.382"}],["path",{d:"m15.228 13.852-.923-.383"}],["path",{d:"m16.852 12.228-.383-.923"}],["path",{d:"m16.852 17.772-.383.924"}],["path",{d:"m19.148 12.228.383-.923"}],["path",{d:"m19.53 18.696-.382-.924"}],["path",{d:"m20.772 13.852.924-.383"}],["path",{d:"m20.772 16.148.924.383"}],["circle",{cx:"18",cy:"15",r:"3"}],["circle",{cx:"9",cy:"7",r:"4"}]];var Qy=[["path",{d:"M20 11v6"}],["path",{d:"M20 13h2"}],["path",{d:"M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578"}],["circle",{cx:"10",cy:"7",r:"4"}],["circle",{cx:"20",cy:"19",r:"2"}]];var Jy=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11"}]];var Yy=[["path",{d:"M19 16v-2a2 2 0 0 0-4 0v2"}],["path",{d:"M9.5 15H7a4 4 0 0 0-4 4v2"}],["circle",{cx:"10",cy:"7",r:"4"}],["rect",{x:"13",y:"16",width:"8",height:"5",rx:".899"}]];var ab=[["path",{d:"M11.5 15H7a4 4 0 0 0-4 4v2"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["circle",{cx:"10",cy:"7",r:"4"}]];var tb=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11"}]];var n2=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"m16 19 2 2 4-4"}]];var eb=[["path",{d:"M19 11v6"}],["path",{d:"M19 13h2"}],["path",{d:"M2 21a8 8 0 0 1 12.868-6.349"}],["circle",{cx:"10",cy:"8",r:"5"}],["circle",{cx:"19",cy:"19",r:"2"}]];var c2=[["path",{d:"m14.305 19.53.923-.382"}],["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m16.852 15.228-.383-.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"M2 21a8 8 0 0 1 10.434-7.62"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["circle",{cx:"10",cy:"8",r:"5"}],["circle",{cx:"18",cy:"18",r:"3"}]];var u2=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 19h-6"}]];var rb=[["path",{d:"M2 21a8 8 0 0 1 10.821-7.487"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["circle",{cx:"10",cy:"8",r:"5"}]];var x2=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M19 16v6"}],["path",{d:"M22 19h-6"}]];var ob=[["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M2 21a8 8 0 0 1 10.434-7.62"}],["circle",{cx:"18",cy:"18",r:"3"}],["path",{d:"m22 22-1.9-1.9"}]];var m2=[["path",{d:"M2 21a8 8 0 0 1 11.873-7"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"m17 17 5 5"}],["path",{d:"m22 17-5 5"}]];var M2=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];var db=[["circle",{cx:"10",cy:"7",r:"4"}],["path",{d:"M10.3 15H7a4 4 0 0 0-4 4v2"}],["circle",{cx:"17",cy:"17",r:"3"}],["path",{d:"m21 21-1.9-1.9"}]];var sb=[["path",{d:"M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}],["path",{d:"M8 15H7a4 4 0 0 0-4 4v2"}],["circle",{cx:"10",cy:"7",r:"4"}]];var lb=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"17",x2:"22",y1:"8",y2:"13"}],["line",{x1:"22",x2:"17",y1:"8",y2:"13"}]];var pb=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{cx:"12",cy:"7",r:"4"}]];var v2=[["path",{d:"M18 21a8 8 0 0 0-16 0"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"}]];var hb=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var g2=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"}],["path",{d:"m2.1 21.8 6.4-6.3"}],["path",{d:"m19 5-7 7"}]];var y2=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];var fb=[["path",{d:"M12 2v20"}],["path",{d:"M2 5h20"}],["path",{d:"M3 3v2"}],["path",{d:"M7 3v2"}],["path",{d:"M17 3v2"}],["path",{d:"M21 3v2"}],["path",{d:"m19 5-7 7-7-7"}]];var ib=[["path",{d:"M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3"}],["path",{d:"M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]];var nb=[["path",{d:"M8 21s-4-3-4-9 4-9 4-9"}],["path",{d:"M16 3s4 3 4 9-4 9-4 9"}],["line",{x1:"15",x2:"9",y1:"9",y2:"15"}],["line",{x1:"9",x2:"15",y1:"9",y2:"15"}]];var cb=[["path",{d:"M19.5 7a24 24 0 0 1 0 10"}],["path",{d:"M4.5 7a24 24 0 0 0 0 10"}],["path",{d:"M7 19.5a24 24 0 0 0 10 0"}],["path",{d:"M7 4.5a24 24 0 0 1 10 0"}],["rect",{x:"17",y:"17",width:"5",height:"5",rx:"1"}],["rect",{x:"17",y:"2",width:"5",height:"5",rx:"1"}],["rect",{x:"2",y:"17",width:"5",height:"5",rx:"1"}],["rect",{x:"2",y:"2",width:"5",height:"5",rx:"1"}]];var ub=[["path",{d:"M16 8q6 0 6-6-6 0-6 6"}],["path",{d:"M17.41 3.59a10 10 0 1 0 3 3"}],["path",{d:"M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14"}]];var xb=[["path",{d:"M18 11c-1.5 0-2.5.5-3 2"}],["path",{d:"M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z"}],["path",{d:"M6 11c1.5 0 2.5.5 3 2"}]];var mb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}],["path",{d:"m7.9 7.9 2.7 2.7"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}],["path",{d:"m13.4 10.6 2.7-2.7"}],["circle",{cx:"7.5",cy:"16.5",r:".5",fill:"currentColor"}],["path",{d:"m7.9 16.1 2.7-2.7"}],["circle",{cx:"16.5",cy:"16.5",r:".5",fill:"currentColor"}],["path",{d:"m13.4 13.4 2.7 2.7"}],["circle",{cx:"12",cy:"12",r:"2"}]];var Mb=[["path",{d:"M10 20h4"}],["path",{d:"M12 16v6"}],["path",{d:"M17 2h4v4"}],["path",{d:"m21 2-5.46 5.46"}],["circle",{cx:"12",cy:"11",r:"5"}]];var vb=[["path",{d:"m2 8 2 2-2 2 2 2-2 2"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2"}],["path",{d:"M8 8v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2"}],["path",{d:"M16 10.34V6c0-.55-.45-1-1-1h-4.34"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var gb=[["path",{d:"M12 15v7"}],["path",{d:"M9 19h6"}],["circle",{cx:"12",cy:"9",r:"6"}]];var yb=[["path",{d:"m2 8 2 2-2 2 2 2-2 2"}],["path",{d:"m22 8-2 2 2 2-2 2 2 2"}],["rect",{width:"8",height:"14",x:"8",y:"5",rx:"1"}]];var bb=[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]];var Cb=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];var wb=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M2 8h20"}],["circle",{cx:"8",cy:"14",r:"2"}],["path",{d:"M8 12h8"}],["circle",{cx:"16",cy:"14",r:"2"}]];var Sb=[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]];var Ab=[["circle",{cx:"6",cy:"12",r:"4"}],["circle",{cx:"18",cy:"12",r:"4"}],["line",{x1:"6",x2:"18",y1:"16",y2:"16"}]];var kb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}]];var Hb=[["path",{d:"M11 7a16 16 20 0 1 10.98 4.362"}],["path",{d:"M12 12a13 13 0 0 1-8.66 5"}],["path",{d:"M16.83 13.634a16 16 0 0 1-9.267 7.328"}],["path",{d:"M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10"}],["path",{d:"M8.17 15.366a16 16 0 0 1-1.713-11.69"}],["circle",{cx:"12",cy:"12",r:"10"}]];var Vb=[["path",{d:"M16 9a5 5 0 0 1 .95 2.293"}],["path",{d:"M19.364 5.636a9 9 0 0 1 1.889 9.96"}],["path",{d:"m2 2 20 20"}],["path",{d:"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}],["path",{d:"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"}]];var Lb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var Pb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];var Bb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}]];var Db=[["path",{d:"m9 12 2 2 4-4"}],["path",{d:"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"}],["path",{d:"M22 19H2"}]];var _b=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2"}],["path",{d:"M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21"}]];var Tb=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];var b2=[["path",{d:"M17 14h.01"}],["path",{d:"M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14"}]];var zb=[["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["path",{d:"m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15"}],["circle",{cx:"8",cy:"9",r:"2"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]];var C2=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];var Fb=[["path",{d:"M15 4V2"}],["path",{d:"M15 16v-2"}],["path",{d:"M8 9h2"}],["path",{d:"M20 9h2"}],["path",{d:"M17.8 11.8 19 13"}],["path",{d:"M15 9h.01"}],["path",{d:"M17.8 6.2 19 5"}],["path",{d:"m3 21 9-9"}],["path",{d:"M12.2 6.2 11 5"}]];var Rb=[["path",{d:"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"}],["path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"}],["path",{d:"M6 13h12"}],["path",{d:"M6 17h12"}]];var qb=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];var $b=[["path",{d:"M12 10v2.2l1.6 1"}],["path",{d:"m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"}],["path",{d:"m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"}],["circle",{cx:"12",cy:"12",r:"6"}]];var Ub=[["path",{d:"M12 2v8"}],["path",{d:"M2 15c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"m8 6 4-4 4 4"}]];var Ob=[["path",{d:"M12 10L12 2"}],["path",{d:"M16 6L12 10L8 6"}],["path",{d:"M2 15C2.6 15.5 3.2 16 4.5 16C7 16 7 14 9.5 14C12.1 14 11.9 16 14.5 16C17 16 17 14 19.5 14C20.8 14 21.4 14.5 22 15"}],["path",{d:"M2 21C2.6 21.5 3.2 22 4.5 22C7 22 7 20 9.5 20C12.1 20 11.9 22 14.5 22C17 22 17 20 19.5 20C20.8 20 21.4 20.5 22 21"}]];var w2=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Eb=[["path",{d:"M19 5a2 2 0 0 0-2 2v11"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M7 13h10"}],["path",{d:"M7 9h10"}],["path",{d:"M9 5a2 2 0 0 0-2 2v11"}]];var Ib=[["path",{d:"M12 2q2 2.5 0 5t0 5 0 5 0 5"}],["path",{d:"M19 2q2 2.5 0 5t0 5 0 5 0 5"}],["path",{d:"M5 2q2 2.5 0 5t0 5 0 5 0 5"}]];var Gb=[["path",{d:"m10.586 5.414-5.172 5.172"}],["path",{d:"m18.586 13.414-5.172 5.172"}],["path",{d:"M6 12h12"}],["circle",{cx:"12",cy:"20",r:"2"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"12",r:"2"}],["circle",{cx:"4",cy:"12",r:"2"}]];var Wb=[["circle",{cx:"12",cy:"10",r:"8"}],["circle",{cx:"12",cy:"10",r:"3"}],["path",{d:"M7 22h10"}],["path",{d:"M12 22v-4"}]];var Zb=[["path",{d:"M17 17h-5c-1.09-.02-1.94.92-2.5 1.9A3 3 0 1 1 2.57 15"}],["path",{d:"M9 3.4a4 4 0 0 1 6.52.66"}],["path",{d:"m6 17 3.1-5.8a2.5 2.5 0 0 0 .057-2.05"}],["path",{d:"M20.3 20.3a4 4 0 0 1-2.3.7"}],["path",{d:"M18.6 13a4 4 0 0 1 3.357 3.414"}],["path",{d:"m12 6 .6 1"}],["path",{d:"m2 2 20 20"}]];var Nb=[["path",{d:"M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"}],["path",{d:"m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"}],["path",{d:"m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"}]];var Xb=[["path",{d:"M6.5 8a2 2 0 0 0-1.906 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8z"}],["path",{d:"M7.999 15a2.5 2.5 0 0 1 4 0 2.5 2.5 0 0 0 4 0"}],["circle",{cx:"12",cy:"5",r:"3"}]];var Kb=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];var jb=[["path",{d:"m2 22 10-10"}],["path",{d:"m16 8-1.17 1.17"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97"}],["path",{d:"M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.49 3.49 0 0 1 1.97-.98"}],["path",{d:"M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var Qb=[["path",{d:"M2 22 16 8"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}],["path",{d:"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"}]];var Jb=[["path",{d:"m14.305 19.53.923-.382"}],["path",{d:"m15.228 16.852-.923-.383"}],["path",{d:"m16.852 15.228-.383-.923"}],["path",{d:"m16.852 20.772-.383.924"}],["path",{d:"m19.148 15.228.383-.923"}],["path",{d:"m19.53 21.696-.382-.924"}],["path",{d:"M2 7.82a15 15 0 0 1 20 0"}],["path",{d:"m20.772 16.852.924-.383"}],["path",{d:"m20.772 19.148.924.383"}],["path",{d:"M5 11.858a10 10 0 0 1 11.5-1.785"}],["path",{d:"M8.5 15.429a5 5 0 0 1 2.413-1.31"}],["circle",{cx:"18",cy:"18",r:"3"}]];var Yb=[["path",{d:"M12 20h.01"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];var aC=[["circle",{cx:"7",cy:"12",r:"3"}],["path",{d:"M10 9v6"}],["circle",{cx:"17",cy:"12",r:"3"}],["path",{d:"M14 7v8"}],["path",{d:"M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"}]];var tC=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];var eC=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];var rC=[["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["path",{d:"M5 12.859a10 10 0 0 1 10.5-2.222"}],["path",{d:"M8.5 16.429a5 5 0 0 1 3-1.406"}]];var oC=[["path",{d:"M11.965 10.105v4L13.5 12.5a5 5 0 0 1 8 1.5"}],["path",{d:"M11.965 14.105h4"}],["path",{d:"M17.965 18.105h4L20.43 19.71a5 5 0 0 1-8-1.5"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M21.965 22.105v-4"}],["path",{d:"M5 12.86a10 10 0 0 1 3-2.032"}],["path",{d:"M8.5 16.429h.01"}]];var dC=[["path",{d:"M12 20h.01"}]];var sC=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];var lC=[["path",{d:"M10 2v8"}],["path",{d:"M12.8 21.6A2 2 0 1 0 14 18H2"}],["path",{d:"M17.5 10a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"m6 6 4 4 4-4"}]];var pC=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];var hC=[["path",{d:"M8 22h8"}],["path",{d:"M7 10h3m7 0h-1.343"}],["path",{d:"M12 15v7"}],["path",{d:"M7.307 7.307A12.33 12.33 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981C8.75 2.668 8.872 2.34 9 2h6c1.5 4 2 6 2 8 0 .407-.05.809-.145 1.198"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22"}]];var fC=[["path",{d:"M8 22h8"}],["path",{d:"M7 10h10"}],["path",{d:"M12 15v7"}],["path",{d:"M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"}]];var iC=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]];var nC=[["path",{d:"m19 12-1.5 3"}],["path",{d:"M19.63 18.81 22 20"}],["path",{d:"M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z"}]];var cC=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];var uC=[["path",{d:"M18 4H6"}],["path",{d:"M18 8 6 20"}],["path",{d:"m6 8 12 12"}]];var xC=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var mC=[["path",{d:"M10.513 4.856 13.12 2.17a.5.5 0 0 1 .86.46l-1.377 4.317"}],["path",{d:"M15.656 10H20a1 1 0 0 1 .78 1.63l-1.72 1.773"}],["path",{d:"M16.273 16.273 10.88 21.83a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.507-4.643"}],["path",{d:"m2 2 20 20"}]];var MC=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];var vC=[["path",{d:"m2 10 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.096-.001l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 10"}],["path",{d:"m2 18.002 2.456-3.684a.7.7 0 0 1 1.106-.013l2.39 3.413a.7.7 0 0 0 1.097 0l2.402-3.432a.7.7 0 0 1 1.098 0l2.402 3.432a.7.7 0 0 0 1.098 0l2.389-3.413a.7.7 0 0 1 1.106.013L22 18.002"}]];var gC=[["path",{d:"M12 7.5a4.5 4.5 0 1 1 5 4.5"}],["path",{d:"M7 12a4.5 4.5 0 1 1 5-4.5V21"}]];var yC=[["path",{d:"M21 14.5A9 6.5 0 0 1 5.5 19"}],["path",{d:"M3 9.5A9 6.5 0 0 1 18.5 5"}],["circle",{cx:"17.5",cy:"14.5",r:"3.5"}],["circle",{cx:"6.5",cy:"9.5",r:"3.5"}]];var bC=[["path",{d:"M11 21a3 3 0 0 0 3-3V6.5a1 1 0 0 0-7 0"}],["path",{d:"M7 19V6a3 3 0 0 0-3-3h0"}],["circle",{cx:"17",cy:"17",r:"3"}]];var CC=[["path",{d:"M16 4.525v14.948"}],["path",{d:"M20 3A17 17 0 0 1 4 3"}],["path",{d:"M4 21a17 17 0 0 1 16 0"}],["path",{d:"M8 4.525v14.948"}]];var wC=[["path",{d:"M10 16c0-4-3-4.5-3-8a5 5 0 0 1 10 0c0 3.466-3 6.196-3 10a3 3 0 0 0 6 0"}],["circle",{cx:"7",cy:"16",r:"3"}]];var SC=[["path",{d:"M3 16h6.857c.162-.012.19-.323.038-.38a6 6 0 1 1 4.212 0c-.153.057-.125.368.038.38H21"}],["path",{d:"M3 20h18"}]];var AC=[["path",{d:"M3 10A6.06 6.06 0 0 1 12 10 A6.06 6.06 0 0 0 21 10"}],["path",{d:"M6 3v12a6 6 0 0 0 12 0V3"}]];var kC=[["path",{d:"M19 21a15 15 0 0 1 0-18"}],["path",{d:"M20 12H4"}],["path",{d:"M5 3a15 15 0 0 1 0 18"}]];var HC=[["path",{d:"M15 3h6v6"}],["path",{d:"M21 3 3 21"}],["path",{d:"m9 9 6 6"}]];var VC=[["path",{d:"M10 19V5.5a1 1 0 0 1 5 0V17a2 2 0 0 0 2 2h5l-3-3"}],["path",{d:"m22 19-3 3"}],["path",{d:"M5 19V5.5a1 1 0 0 1 5 0"}],["path",{d:"M5 5.5A2.5 2.5 0 0 0 2.5 3"}]];var LC=[["circle",{cx:"12",cy:"15",r:"6"}],["path",{d:"M18 3A6 6 0 0 1 6 3"}]];var PC=[["path",{d:"M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5"}],["path",{d:"M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1-5 5"}],["path",{d:"M6 19V6a3 3 0 0 0-3-3h0"}],["path",{d:"M6 5.5a1 1 0 0 1 5 0V19"}]];var BC=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var DC=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var S2=class extends p{static properties={name:{type:String},size:{type:String},label:{type:String},decorative:{type:Boolean}};static styles=f`
    :host { display: inline-flex; align-items: center; justify-content: center; }

    svg {
      width: var(--agtc-icon-size, var(--agtc-semantic-icon-size-control));
      height: var(--agtc-icon-size, var(--agtc-semantic-icon-size-control));
      stroke: currentColor;
      stroke-width: var(--agtc-icon-stroke-width, var(--agtc-semantic-icon-strokeWidth-control));
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }

    :host([size='inline'])  { --agtc-icon-size: var(--agtc-semantic-icon-size-inline); --agtc-icon-stroke-width: var(--agtc-semantic-icon-strokeWidth-inline); }
    :host([size='control']) { --agtc-icon-size: var(--agtc-semantic-icon-size-control); --agtc-icon-stroke-width: var(--agtc-semantic-icon-strokeWidth-control); }
    :host([size='nav'])     { --agtc-icon-size: var(--agtc-semantic-icon-size-nav); --agtc-icon-stroke-width: var(--agtc-semantic-icon-strokeWidth-nav); }
  `;render(){if(!this.name)return l``;let a=this.decorative?{"aria-hidden":"true",role:"none"}:{"aria-label":this.label||this.name,role:"img"};return l`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        aria-hidden=${a["aria-hidden"]||"false"}
        aria-label=${a["aria-label"]||""}
        role=${a.role}
        data-lucide=${this.name}
      ></svg>
    `}updated(){let a=this.shadowRoot?.querySelector("svg[data-lucide]");if(!a||!this.name)return;let t=this.name.split("-").map(r=>r.charAt(0).toUpperCase()+r.slice(1)).join(""),e=ea[t];if(!e){console.warn(`[agtc-icon] Icon "${this.name}" not found in Lucide.`);return}a.innerHTML=e.map(([r,d])=>{let s=document.createElementNS("http://www.w3.org/2000/svg",r);return Object.entries(d).forEach(([n,h])=>s.setAttribute(n,h)),s.outerHTML}).join("")}};customElements.define("agtc-icon",S2);var i=o=>o??u;var A2=class extends p{static properties={src:{type:String},srcWebp:{type:String,attribute:"src-webp"},alt:{type:String},decorative:{type:Boolean},width:{type:Number},height:{type:Number},fit:{type:String},priority:{type:Boolean},skeleton:{type:Boolean},unavailableLabel:{type:String,attribute:"unavailable-label"},_loaded:{type:Boolean,state:!0},_errored:{type:Boolean,state:!0}};constructor(){super(),this.decorative=!1,this.fit="cover",this.priority=!1,this.skeleton=!1,this.unavailableLabel="Image unavailable",this._loaded=!1,this._errored=!1}updated(a){(a.has("alt")||a.has("decorative")||a.has("src"))&&!this.decorative&&!this.alt&&console.warn('[agtc-image] Missing alt text \u2014 inaccessible (WCAG 1.1.1). Add alt="\u2026" or set decorative.'),(a.has("width")||a.has("height"))&&(!this.width||!this.height)&&console.warn("[agtc-image] Missing width/height \u2014 layout shift (CLS) will occur. Set both attributes.")}static styles=f`
    /* flex: 1 1 auto only takes effect when the immediate parent is a flex
       container — harmless elsewhere. Without it, a host whose only sizing
       comes from percentage-width shadow DOM content collapses to 0×0 as a
       flex item (the frame's width:100% has nothing non-percentage to
       resolve against during the flex-basis/min-content calculation). */
    :host { display: block; flex: 1 1 auto; }

    .frame {
      position: relative;
      width: 100%;
      overflow: hidden;
    }

    .img, .skeleton, .fallback {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }

    .img { display: block; }
    .img.fit-cover   { object-fit: cover; }
    .img.fit-contain { object-fit: contain; }
    .img.fit-fill    { object-fit: fill; }

    /* ── Skeleton (opt-in) ─────────────────────────────────────────────────── */
    .skeleton {
      background: var(--agtc-component-image-skeleton-background);
      animation: agtc-image-pulse 1.6s ease-in-out infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      .skeleton { animation: none; }
    }
    @keyframes agtc-image-pulse {
      0%, 100% { opacity: 1; }
      50%      { opacity: 0.6; background: var(--agtc-component-image-skeleton-background-pulse); }
    }

    /* ── Fallback (image failed to load) ──────────────────────────────────── */
    .fallback {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      background: var(--agtc-component-image-fallback-background);
      color: var(--agtc-component-image-fallback-icon);
      text-align: center;
      padding: var(--agtc-semantic-space-component-padding-sm);
    }
    .fallback-text {
      font-size: var(--agtc-semantic-typography-detail-size);
      color: var(--agtc-component-image-fallback-text);
    }
  `;_handleLoad(){this._loaded=!0}_handleError(){this._errored=!0,console.warn(`[agtc-image] Failed to load "${this.src}".`)}_renderFallback(){return l`
      <div class="fallback" role="img" aria-label="${i(this.decorative?void 0:this.alt||this.unavailableLabel)}">
        <agtc-icon name="image-off" size="control" decorative></agtc-icon>
        ${!this.decorative&&this.alt?l`<span class="fallback-text">${this.alt}</span>`:""}
      </div>
    `}_renderImg(){let a=l`
      <img
        class="img fit-${this.fit||"cover"}"
        src="${i(this.src)}"
        width="${i(this.width)}"
        height="${i(this.height)}"
        loading="${this.priority?"eager":"lazy"}"
        fetchpriority="${i(this.priority?"high":void 0)}"
        alt="${this.decorative?"":this.alt||""}"
        aria-hidden="${this.decorative?"true":"false"}"
        @load="${this._handleLoad}"
        @error="${this._handleError}"
      >
    `;return this.srcWebp?l`<picture><source srcset="${this.srcWebp}" type="image/webp">${a}</picture>`:a}render(){let a=this.width&&this.height?`${this.width} / ${this.height}`:"",t=this.skeleton&&!this._loaded&&!this._errored;return l`
      <div class="frame" style="${a?`aspect-ratio:${a}`:""}">
        ${this._errored?this._renderFallback():this._renderImg()}
        ${t?l`<div class="skeleton"></div>`:""}
      </div>
    `}};customElements.define("agtc-image",A2);var YC=500,k2=class extends p{static formAssociated=!0;static properties={variant:{type:String,reflect:!0},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},iconOnly:{type:Boolean,reflect:!0,attribute:"icon-only"},icon:{type:String},iconSuffix:{type:String,attribute:"icon-suffix"},type:{type:String},label:{type:String},loadingLabel:{type:String,attribute:"loading-label"},confirmLabel:{type:String,attribute:"confirm-label"},_confirming:{type:Boolean,state:!0}};constructor(){super(),this.variant="primary",this.disabled=!1,this.loading=!1,this.iconOnly=!1,this.icon=void 0,this.iconSuffix=void 0,this.type="button",this.label=void 0,this.loadingLabel="Loading\u2026",this.confirmLabel="Confirm?",this._confirming=!1,this._confirmTimer=null,this._lastCriticalClick=-1/0,this._formDisabled=!1,this._internals=this.attachInternals?.()}willUpdate(a){a.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled)}formDisabledCallback(a){this._formDisabled=a,this.requestUpdate()}updated(){this.iconOnly&&!this.label&&console.warn('[agtc-button] icon-only without label="" \u2014 inaccessible (WCAG 1.1.1). Add label="Action description".')}disconnectedCallback(){super.disconnectedCallback(),this._clearTimer()}_clearTimer(){clearTimeout(this._confirmTimer),this._confirmTimer=null}_isRepeatedClick(a){let t=a.detail>1||a.timeStamp-this._lastCriticalClick<YC;return this._lastCriticalClick=a.timeStamp,t}_handleKeydown(a){a.key==="Escape"&&this._resetConfirm(),a.key==="Enter"&&a.repeat&&this.variant==="critical"&&a.preventDefault()}_handleClick(a){if(this.disabled||this._formDisabled||this.loading)return;if(this.variant==="critical"){if(this._isRepeatedClick(a))return;if(!this._confirming){this._confirming=!0,this._confirmTimer=setTimeout(()=>{this._confirming=!1},3e3),this.dispatchEvent(new CustomEvent("agtc-confirm-request",{bubbles:!0,composed:!0}));return}this._clearTimer(),this._confirming=!1}let t=this.type==="submit"||this.type==="reset"?this._internals?.form:null,e=!1,r=()=>{e=!0};t?.addEventListener("submit",r,!0);let d=this.dispatchEvent(new CustomEvent("agtc-click",{bubbles:!0,composed:!0,cancelable:!0,detail:{variant:this.variant}}));if(this.variant==="critical"&&this.dispatchEvent(new CustomEvent("agtc-confirm",{bubbles:!0,composed:!0})),!t)return;let{type:s}=this;setTimeout(()=>{t.removeEventListener("submit",r,!0),!(!d||a.defaultPrevented)&&(s==="reset"?t.reset():e||t.requestSubmit())})}_resetConfirm(){this._confirming&&(this._clearTimer(),this._confirming=!1)}focus(a){this.isConnected&&(this.isUpdatePending&&this.performUpdate(),this.renderRoot.querySelector("button")?.focus(a))}static styles=f`
    :host {
      display: inline-flex;
    }
    :host([disabled]) {
      pointer-events: none;
    }

    /* ── Base ──────────────────────────────────────────────────────────────── */
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--agtc-semantic-space-control-gap);
      position: relative;

      padding: var(--agtc-component-button-primary-padding-y) var(--agtc-component-button-primary-padding-x);
      border-radius: var(--agtc-component-button-primary-radius);

      font-family: inherit;
      font-size: var(--agtc-component-button-font-size);
      font-weight: var(--agtc-component-button-font-weight);
      line-height: var(--agtc-semantic-typography-label-bold-line-height);
      white-space: nowrap;
      letter-spacing: 0.01em;

      border: 1.5px solid transparent;
      cursor: pointer;
      transition: background 0.12s, color 0.12s, border-color 0.12s;
      user-select: none;
    }

    /* ── Icon slots — transparent to the flex layout ───────────────────────── */
    /* display:contents lets slotted elements be direct flex items.
       An empty slot generates no extra space or gap. */
    slot[name="prefix"],
    slot[name="suffix"] {
      display: contents;
    }

    /* ── Icon-only — square padding ────────────────────────────────────────── */
    button.icon-only {
      padding: var(--agtc-component-button-primary-padding-y);
    }

    /* ── Focus — non-negotiable ────────────────────────────────────────────── */
    button:focus-visible {
      outline: 2.5px solid var(--agtc-semantic-color-border-focus);
      outline-offset: 2px;
    }
    button:focus:not(:focus-visible) {
      outline: none;
    }

    /* ── Primary ───────────────────────────────────────────────────────────── */
    button.primary {
      background: var(--agtc-component-button-primary-background);
      color: var(--agtc-component-button-primary-text);
    }
    button.primary:not(:disabled):hover {
      background: var(--agtc-component-button-primary-background-hover);
    }

    /* ── Secondary ─────────────────────────────────────────────────────────── */
    button.secondary {
      background: var(--agtc-component-button-secondary-background);
      color: var(--agtc-component-button-secondary-text);
      border-color: var(--agtc-component-button-secondary-border);
    }
    button.secondary:not(:disabled):hover {
      background: var(--agtc-component-button-secondary-background-hover);
    }

    /* ── Ghost ─────────────────────────────────────────────────────────────── */
    button.ghost {
      background: var(--agtc-component-button-ghost-background);
      color: var(--agtc-component-button-ghost-text);
    }
    button.ghost:not(:disabled):hover {
      background: var(--agtc-component-button-ghost-background-hover);
    }

    /* ── Critical ──────────────────────────────────────────────────────────── */
    button.critical {
      background: var(--agtc-component-button-critical-background);
      color: var(--agtc-component-button-critical-text);
      border-color: var(--agtc-component-button-critical-border);
    }
    button.critical:not(:disabled):hover {
      background: var(--agtc-component-button-critical-background-hover);
      color: var(--agtc-component-button-critical-background);
    }
    button.critical.confirming,
    button.critical.confirming:not(:disabled):hover {
      background: var(--agtc-component-button-critical-background);
      color: var(--agtc-component-button-critical-text);
      border-color: var(--agtc-component-button-critical-border);
      animation: pulse 0.25s ease-out;
    }

    /* ── Disabled ──────────────────────────────────────────────────────────── */
    button.primary:disabled,
    button.critical:disabled {
      background: var(--agtc-component-button-primary-background-disabled);
      color: var(--agtc-semantic-color-text-disabled);
      border-color: transparent;
      cursor: not-allowed;
    }
    button.secondary:disabled,
    button.ghost:disabled {
      background: transparent;
      color: var(--agtc-semantic-color-text-disabled);
      border-color: var(--agtc-semantic-color-border-default);
      cursor: not-allowed;
    }

    /* ── Loading ───────────────────────────────────────────────────────────── */
    button.loading {
      cursor: wait;
    }

    /* .content is display:contents — transparent to the layout.
       visibility:hidden propagates to children via CSS inheritance,
       hiding them visually AND from the accessibility tree while
       preserving their flex boxes (stable button width). */
    .content {
      display: contents;
    }
    button.loading .content {
      visibility: hidden;
    }

    /* .label is display:contents — the text becomes a direct flex item */
    .label {
      display: contents;
    }

    .spinner {
      position: absolute;
      inset: 0;
      margin: auto;
      width: 1em;
      height: 1em;
      border: 2px solid currentColor;
      border-top-color: transparent;
      border-radius: 50%;
      display: none;
    }
    button.loading .spinner {
      display: block;
      animation: spin 0.65s linear infinite;
    }

    /* Visible to screen readers only */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* ── Animations ────────────────────────────────────────────────────────── */
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%   { transform: scale(1); }
      50%  { transform: scale(1.04); }
      100% { transform: scale(1); }
    }
  `;render(){let a=this.loading,t=this.disabled||this._formDisabled||a,e=[this.variant||"primary",a?"loading":"",this._confirming?"confirming":"",this.iconOnly?"icon-only":""].filter(Boolean).join(" "),r=this.label?a?this.loadingLabel:this._confirming?`${this.confirmLabel} ${this.label}`:this.label:void 0;return l`
      <button
        type="${this.type||"button"}"
        class="${e}"
        ?disabled="${t}"
        aria-disabled="${t}"
        aria-busy="${a}"
        aria-label="${i(r)}"
        @click="${this._handleClick}"
        @blur="${this._resetConfirm}"
        @keydown="${this._handleKeydown}"
      >
        <span class="spinner" aria-hidden="true"></span>

        <span class="content">
          <slot name="prefix">
            ${this.icon?l`<agtc-icon name="${this.icon}" size="control" ?decorative="${!this.iconOnly||!!this.label}"></agtc-icon>`:""}
          </slot>
          <span class="label">
            ${this._confirming?this.confirmLabel:l`<slot></slot>`}
          </span>
          <slot name="suffix">
            ${this.iconSuffix?l`<agtc-icon name="${this.iconSuffix}" size="control" ?decorative="${!this.iconOnly||!!this.label}"></agtc-icon>`:""}
          </slot>
        </span>

        ${a&&!this.label?l`<span class="sr-only">${this.loadingLabel}</span>`:""}
      </button>
      <!-- A new name on a focused button is not reliably announced. The region is
           always there so that screen readers watch it before it gets its text. -->
      <span class="sr-only" role="status">${this._confirming?this.confirmLabel:""}</span>
    `}};customElements.define("agtc-button",k2);var H2=class extends p{static properties={variant:{type:String},size:{type:String},icon:{type:String},iconOnly:{type:Boolean,attribute:"icon-only"},label:{type:String}};constructor(){super(),this.variant="neutral",this.size="md",this.iconOnly=!1}updated(){this.iconOnly&&!this.label&&console.warn('[agtc-badge] icon-only without label \u2014 inaccessible (WCAG 1.1.1). Add label="Badge description".')}static styles=f`
    :host {
      display: inline-flex;
    }

    /* ── Base ──────────────────────────────────────────────────────────────── */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-component-padding-xs);

      font-family: inherit;
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: 1;
      white-space: nowrap;

      border: 1px solid transparent;
      cursor: default;
      user-select: none;
    }

    /* ── Size md (default) ─────────────────────────────────────────────────── */
    .badge.md {
      padding: var(--agtc-component-badge-md-padding-y) var(--agtc-component-badge-md-padding-x);
      border-radius: var(--agtc-component-badge-md-radius);
      font-size: var(--agtc-component-badge-md-font-size);
    }
    .badge.md.icon-only {
      padding: var(--agtc-component-badge-md-padding-y);
      aspect-ratio: 1;
      justify-content: center;
    }

    /* ── Size sm ───────────────────────────────────────────────────────────── */
    .badge.sm {
      padding: var(--agtc-component-badge-sm-padding-y) var(--agtc-component-badge-sm-padding-x);
      border-radius: var(--agtc-component-badge-sm-radius);
      font-size: var(--agtc-component-badge-sm-font-size);
    }
    .badge.sm.icon-only {
      padding: var(--agtc-component-badge-sm-padding-y);
      aspect-ratio: 1;
      justify-content: center;
    }

    /* ── Variant neutral ───────────────────────────────────────────────────── */
    .badge.neutral {
      background: var(--agtc-component-badge-neutral-background);
      color:      var(--agtc-component-badge-neutral-text);
      border-color: var(--agtc-component-badge-neutral-border);
    }

    /* ── Variant brand ─────────────────────────────────────────────────────── */
    .badge.brand {
      background: var(--agtc-component-badge-brand-background);
      color:      var(--agtc-component-badge-brand-text);
      border-color: var(--agtc-component-badge-brand-border);
    }

    /* ── Variant success ───────────────────────────────────────────────────── */
    .badge.success {
      background: var(--agtc-component-badge-success-background);
      color:      var(--agtc-component-badge-success-text);
      border-color: var(--agtc-component-badge-success-border);
    }

    /* ── Variant warning ───────────────────────────────────────────────────── */
    .badge.warning {
      background: var(--agtc-component-badge-warning-background);
      color:      var(--agtc-component-badge-warning-text);
      border-color: var(--agtc-component-badge-warning-border);
    }

    /* ── Variant danger ────────────────────────────────────────────────────── */
    .badge.danger {
      background: var(--agtc-component-badge-danger-background);
      color:      var(--agtc-component-badge-danger-text);
      border-color: var(--agtc-component-badge-danger-border);
    }

    /* ── Variant info ──────────────────────────────────────────────────────── */
    .badge.info {
      background: var(--agtc-component-badge-info-background);
      color:      var(--agtc-component-badge-info-text);
      border-color: var(--agtc-component-badge-info-border);
    }
  `;render(){let a=["badge",this.size||"md",this.variant||"neutral",this.iconOnly?"icon-only":""].filter(Boolean).join(" "),t=(this.size==="sm","inline");return l`
      <span
        class="${a}"
        role="status"
        aria-label="${i(this.iconOnly?this.label:void 0)}"
        aria-hidden="${this.iconOnly&&!this.label?"true":"false"}"
      >
        ${this.icon?l`
          <agtc-icon
            name="${this.icon}"
            size="${t}"
            decorative
          ></agtc-icon>
        `:""}
        ${this.iconOnly?"":l`<slot></slot>`}
      </span>
    `}};customElements.define("agtc-badge",H2);var aw={neutral:"info",brand:"sparkles",info:"info",success:"circle-check",warning:"triangle-alert",danger:"octagon-alert"},tw={neutral:"Information: ",brand:"Information: ",info:"Information: ",success:"Success: ",warning:"Warning: ",danger:"Error: "},V2=class extends p{static properties={variant:{type:String},heading:{type:String},icon:{type:String},noIcon:{type:Boolean,attribute:"no-icon"},dismissible:{type:Boolean},live:{type:String},closeLabel:{type:String,attribute:"close-label"},severityLabel:{type:String,attribute:"severity-label"}};constructor(){super(),this.variant="info",this.noIcon=!1,this.dismissible=!1,this.live="off",this.closeLabel="Close"}static styles=f`
    :host {
      display: block;
      margin: var(--agtc-semantic-space-layout-component) 0;
    }
    :host([hidden]) { display: none; }

    .banner {
      display: flex;
      align-items: flex-start;
      gap: var(--agtc-semantic-space-component-padding-md);
      padding: var(--agtc-component-banner-padding-y) var(--agtc-component-banner-padding-x);
      border: 1px solid var(--agtc-semantic-color-border-default);
      border-left-width: 3px;
      border-radius: 0 var(--agtc-component-banner-radius) var(--agtc-component-banner-radius) 0;
    }

    /* Variants: background + accent (left border + icon) ───────────────────── */
    .banner.neutral { background: var(--agtc-component-banner-neutral-background); border-left-color: var(--agtc-component-banner-neutral-accent); }
    .banner.brand   { background: var(--agtc-component-banner-brand-background);   border-left-color: var(--agtc-component-banner-brand-accent); }
    .banner.info    { background: var(--agtc-component-banner-info-background);    border-left-color: var(--agtc-component-banner-info-accent); }
    .banner.success { background: var(--agtc-component-banner-success-background); border-left-color: var(--agtc-component-banner-success-accent); }
    .banner.warning { background: var(--agtc-component-banner-warning-background); border-left-color: var(--agtc-component-banner-warning-accent); }
    .banner.danger  { background: var(--agtc-component-banner-danger-background);  border-left-color: var(--agtc-component-banner-danger-accent); }

    .icon { flex-shrink: 0; line-height: 0; padding-top: 1px; }
    .banner.neutral .icon { color: var(--agtc-component-banner-neutral-accent); }
    .banner.brand   .icon { color: var(--agtc-component-banner-brand-accent); }
    .banner.info    .icon { color: var(--agtc-component-banner-info-accent); }
    .banner.success .icon { color: var(--agtc-component-banner-success-accent); }
    .banner.warning .icon { color: var(--agtc-component-banner-warning-accent); }
    .banner.danger  .icon { color: var(--agtc-component-banner-danger-accent); }

    .content { flex: 1; min-width: 0; }
    .heading {
      display: block;
      color: var(--agtc-component-banner-heading-text);
      font-weight: var(--agtc-semantic-typography-label-weight);
      font-size: var(--agtc-semantic-typography-label-size);
      margin-bottom: 3px;
    }
    .body {
      color: var(--agtc-component-banner-body-text);
      font-size: var(--agtc-semantic-typography-label-size);
      line-height: 1.55;
    }
    .actions { margin-top: 10px; }
    .actions:empty { display: none; }

    .close {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px; height: 28px;
      margin: -4px -4px 0 0;
      background: none;
      border: none;
      border-radius: var(--agtc-semantic-radius-control);
      color: var(--agtc-component-banner-close-color);
      cursor: pointer;
      line-height: 0;
    }
    .close:hover { color: var(--agtc-component-banner-close-hover); }
    .close:focus-visible {
      outline: 2px solid var(--agtc-component-banner-border-focus);
      outline-offset: 2px;
    }

    .visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }
  `;_dismiss(){let a=new CustomEvent("dismiss",{bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(a)&&(this.hidden=!0)}render(){let a=this.variant||"info",t=this.icon||aw[a]||"info",e=this.live==="assertive"?"alert":this.live==="polite"?"status":void 0;return l`
      <div
        class="banner ${a}"
        role="${i(e)}"
      >
        <span class="visually-hidden">${this.severityLabel??tw[a]??""}</span>
        ${this.noIcon?"":l`
          <span class="icon"><agtc-icon name="${t}" size="inline" decorative></agtc-icon></span>
        `}
        <div class="content">
          ${this.heading?l`<strong class="heading">${this.heading}</strong>`:""}
          <div class="body"><slot></slot></div>
          <div class="actions"><slot name="actions"></slot></div>
        </div>
        ${this.dismissible?l`
          <button class="close" type="button" aria-label="${this.closeLabel}" @click="${this._dismiss}">
            <agtc-icon name="x" size="inline" decorative></agtc-icon>
          </button>
        `:""}
      </div>
    `}};customElements.define("agtc-banner",V2);var ew=["cliquez ici","cliquer ici","ici","click here","here","lien","link","en savoir plus","read more"],L2=class extends p{static properties={href:{type:String},external:{type:Boolean,reflect:!0},underline:{type:String,reflect:!0},newTabLabel:{type:String,attribute:"new-tab-label"}};constructor(){super(),this.href="#",this.external=!1,this.underline="always",this.newTabLabel="(opens in a new tab)"}get _isExternal(){if(this.external)return!0;if(!/^https?:\/\//i.test(this.href||""))return!1;try{return new URL(this.href).origin!==globalThis.location?.origin}catch{return!1}}updated(){let a=(this.textContent||"").trim().toLowerCase();a&&ew.includes(a)&&console.warn(`[agtc-link] generic link text ("${a}") \u2014 prefer a descriptive label readable out of context (NN/g, WCAG 2.4.4).`)}focus(a){this.isConnected&&(this.isUpdatePending&&this.performUpdate(),this.renderRoot.querySelector("a")?.focus(a))}static styles=f`
    :host { display: inline; }

    a {
      color: var(--agtc-component-link-default-text);
      text-decoration: underline;
      text-underline-offset: 2px;
      border-radius: var(--agtc-semantic-radius-control-tight);
      cursor: pointer;
    }
    :host([underline="hover"]) a,
    :host([underline="none"]) a { text-decoration: none; }
    :host([underline="hover"]) a:hover { text-decoration: underline; }

    /* The hover color equals the resting color in light mode (ADR-113): the thicker
       underline carries the hover cue, as in GOV.UK Frontend. */
    a:hover {
      color: var(--agtc-component-link-default-text-hover);
      text-decoration-thickness: 2px;
    }

    a:focus-visible {
      outline: 2px solid var(--agtc-component-link-default-border-focus);
      outline-offset: 2px;
    }

    .external-icon {
      display: inline-block;
      vertical-align: baseline;
      margin-left: 2px;
      line-height: 0;
    }

    .visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }
  `;render(){let a=this._isExternal;return l`
      <a
        href="${this.href}"
        target="${i(a?"_blank":void 0)}"
        rel="${i(a?"noopener noreferrer":void 0)}"
      ><slot></slot>${a?l`<span class="external-icon"><agtc-icon name="arrow-up-right" size="inline" decorative></agtc-icon></span><span class="visually-hidden"> ${this.newTabLabel}</span>`:""}</a>
    `}};customElements.define("agtc-link",L2);var P2=class extends p{static properties={options:{type:Array},value:{type:String},label:{type:String},equalWidth:{type:Boolean,attribute:"equal-width"},_chosen:{state:!0}};constructor(){super(),this.options=[],this.value="",this.equalWidth=!1,this._chosen=""}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._chosenTimer),this._chosen=""}updated(){this.label||console.warn('[agtc-segmented] no label \u2014 the group must be named for AT. Add label="\u2026".')}_opt(a){return typeof a=="string"?{value:a,label:a}:{value:a.value,label:a.label??a.value,icon:a.icon}}_select(a){a!==this.value&&(this.value=a,this._chosen=this.options.map(t=>this._opt(t)).find(t=>t.value===a)?.label??"",clearTimeout(this._chosenTimer),this._chosenTimer=setTimeout(()=>{this._chosen=""},3e3),this.dispatchEvent(new CustomEvent("change",{detail:{value:a},bubbles:!0,composed:!0})))}focus(a){if(!this.isConnected)return;this.isUpdatePending&&this.performUpdate();let t=[...this.renderRoot.querySelectorAll("button")];(t.find(e=>e.ariaCurrent==="true")??t[0])?.focus(a)}static styles=f`
    :host { display: inline-block; position: relative; }

    .track {
      display: inline-flex;
      gap: var(--agtc-semantic-space-component-padding-2xs);
      padding: var(--agtc-semantic-space-component-padding-2xs);
      background: var(--agtc-component-segmented-default-track-background);
      border-radius: var(--agtc-component-segmented-default-radius);
    }
    :host([equal-width]) .track { display: flex; }

    button {
      flex: 1 1 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      padding: var(--agtc-semantic-space-component-padding-xs) var(--agtc-semantic-space-component-padding-md);
      border: none;
      border-radius: var(--agtc-semantic-radius-control-inner);
      background: none;
      color: var(--agtc-component-segmented-default-text);
      font-family: inherit;
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: 1.2;
      white-space: nowrap;
      cursor: pointer;
      transition: background .12s, color .12s;
    }
    button:hover { color: var(--agtc-component-segmented-default-text-hover); }

    /* Selected state: solid background + contrasted text (not color alone, SG4) */
    button[aria-current="true"] {
      background: var(--agtc-component-segmented-default-selected-background);
      color: var(--agtc-component-segmented-default-selected-text);
      font-weight: 700;
    }

    button:focus-visible {
      outline: 2px solid var(--agtc-component-segmented-default-border-focus);
      outline-offset: 2px;
    }

    /* Kept at the start of the control: after the segments, it would widen a narrow page. */
    .sr-only {
      position: absolute;
      inset: 0 auto auto 0;
      width: 1px;
      height: 1px;
      padding: 0;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `;render(){let a=(this.options||[]).map(t=>this._opt(t));return l`
      <div class="track" role="group" aria-label="${this.label||""}">
        ${a.map(t=>l`
          <button
            type="button"
            aria-current="${this.value===t.value?"true":"false"}"
            @click="${()=>this._select(t.value)}"
          >
            ${t.icon?l`<agtc-icon name="${t.icon}" size="inline" decorative></agtc-icon>`:""}
            ${t.label}
          </button>
        `)}
      </div>
      <span class="sr-only" role="status">${this._chosen}</span>
    `}};customElements.define("agtc-segmented",P2);var H={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},_C=o=>(...a)=>({_$litDirective$:o,values:a}),ra=class{constructor(a){}get _$AU(){return this._$AM._$AU}_$AT(a,t,e){this._$Ct=a,this._$AM=t,this._$Ci=e}_$AS(a,t){return this.update(a,t)}update(a,t){return this.render(...t)}};var{I:Vwa}=lr;var TC=o=>o.strings===void 0;var rw={},zC=(o,a=rw)=>o._$AH=a;var oa=_C(class extends ra{constructor(o){if(super(o),o.type!==H.PROPERTY&&o.type!==H.ATTRIBUTE&&o.type!==H.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!TC(o))throw Error("`live` bindings can only contain a single expression")}render(o){return o}update(o,[a]){if(a===v||a===u)return a;let t=o.element,e=o.name;if(o.type===H.PROPERTY){if(a===t[e])return v}else if(o.type===H.BOOLEAN_ATTRIBUTE){if(!!a===t.hasAttribute(e))return v}else if(o.type===H.ATTRIBUTE&&t.getAttribute(e)===a+"")return v;return zC(o),a}});var ow=0,B2=class extends p{static formAssociated=!0;static properties={type:{type:String},name:{type:String,reflect:!0},value:{type:String},label:{type:String},hideLabel:{type:Boolean,attribute:"hide-label"},placeholder:{type:String},helperText:{type:String,attribute:"helper-text"},errorMessage:{type:String,attribute:"error-message"},invalid:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},icon:{type:String},iconSuffix:{type:String,attribute:"icon-suffix"},maxlength:{type:Number},showPasswordLabel:{type:String,attribute:"show-password-label"},hidePasswordLabel:{type:String,attribute:"hide-password-label"},autocomplete:{type:String},_showPassword:{type:Boolean,state:!0}};constructor(){super(),this.type="text",this.value="",this.hideLabel=!1,this.invalid=!1,this.disabled=!1,this.readonly=!1,this.required=!1,this.showPasswordLabel="Show password",this.hidePasswordLabel="Hide password",this._showPassword=!1,this._id=`agtc-input-${++ow}`,this._helperId=`${this._id}-helper`,this._errorId=`${this._id}-error`,this._formDisabled=!1,this._internals=this.attachInternals?.()}requestUpdate(a,...t){super.requestUpdate(a,...t),a&&this._syncForm()}firstUpdated(){this._defaultValue=this.value??""}_syncForm(){if(!this._internals)return;this._internals.setFormValue(this.value??"");let a=this.shadowRoot?.querySelector("input");if(a)if(a.value!==(this.value??"")&&(a.value=this.value??""),a.required=this.required,!a.willValidate||a.validity.valid)this._internals.setValidity({});else{let t=this.invalid&&this.errorMessage?this.errorMessage:a.validationMessage;this._internals.setValidity(a.validity,t,a)}}formResetCallback(){this.value=this._defaultValue??""}willUpdate(a){a.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled)}formDisabledCallback(a){this._formDisabled=a,this.requestUpdate()}formStateRestoreCallback(a){this.value=a??""}_handleKeydown(a){a.key!=="Enter"||a.isComposing||a.defaultPrevented||this._internals?.form?.requestSubmit()}updated(){this._syncForm(),this.label||console.warn('[agtc-input] missing label \u2014 inaccessible (WCAG 1.3.1). Always provide label="Field description".'),this.hideLabel&&!this.icon&&console.warn(`[agtc-input] hide-label without an icon \u2014 the field's purpose is no longer visually unambiguous (W3C ARIA14). Pair hide-label with icon="...".`)}_handleInput(a){this.value=a.target.value,this.dispatchEvent(new CustomEvent("agtc-input",{bubbles:!0,composed:!0,detail:{value:this.value,name:this.name}}))}_handleChange(a){this.value=a.target.value,this.dispatchEvent(new CustomEvent("agtc-change",{bubbles:!0,composed:!0,detail:{value:this.value,name:this.name}}))}_togglePassword(){this._showPassword=!this._showPassword}_describedBy(){let a=[];return this.helperText&&a.push(this._helperId),this.invalid&&this.errorMessage&&a.push(this._errorId),a.length?a.join(" "):void 0}focus(a){this.isConnected&&(this.isUpdatePending&&this.performUpdate(),this.renderRoot.querySelector("input")?.focus(a))}static styles=f`
    :host {
      display: block;
    }
    :host(:is([disabled], :disabled)) {
      pointer-events: none;
    }

    /* ── Field ─────────────────────────────────────────────────────────────── */
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--agtc-semantic-space-control-gap);
    }

    /* ── Label ─────────────────────────────────────────────────────────────── */
    .label {
      display: flex;
      align-items: baseline;
      gap: var(--agtc-semantic-space-component-padding-2xs);
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: var(--agtc-semantic-typography-label-line-height);
      color: var(--agtc-semantic-color-text-primary);
    }
    .required-marker {
      color: var(--agtc-semantic-color-feedback-danger);
    }
    .label.visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }

    /* ── Control (input wrapper) ───────────────────────────────────────────── */
    .control {
      display: flex;
      align-items: center;

      min-width: var(--agtc-semantic-size-control-min-width);
      max-width: var(--agtc-semantic-size-control-max-width);

      background: var(--agtc-component-input-default-background);
      border: 1.5px solid var(--agtc-component-input-default-border);
      border-radius: var(--agtc-component-input-default-radius);
      transition: border-color 0.12s;
    }

    /* Focus ring on the wrapper — visible for keyboard and pointer */
    .control:focus-within {
      border-color: var(--agtc-component-input-default-border-focus);
      outline: 2.5px solid var(--agtc-component-input-default-border-focus);
      outline-offset: 2px;
    }

    :host([invalid]) .control {
      border-color: var(--agtc-component-input-default-border-error);
    }
    :host([invalid]) .control:focus-within {
      border-color: var(--agtc-component-input-default-border-error);
      outline-color: var(--agtc-component-input-default-border-error);
    }

    :host(:is([disabled], :disabled)) .control {
      background: var(--agtc-semantic-color-background-subtle);
      border-color: var(--agtc-semantic-color-border-default);
    }
    :host([readonly]) .control {
      background: transparent;
    }

    /* ── Icon slots — transparent to the flex layout ───────────────────────── */
    slot[name="prefix"],
    slot[name="suffix"] {
      display: contents;
    }

    /* ── Fixed icon wrappers ───────────────────────────────────────────────── */
    .icon-prefix,
    .icon-suffix {
      display: flex;
      align-items: center;
      justify-content: center;
      padding-inline-start: var(--agtc-component-input-default-padding-x);
      padding-inline-end: 0;
      color: var(--agtc-semantic-color-text-secondary);
      flex-shrink: 0;
    }
    .icon-suffix {
      padding-inline-start: 0;
      padding-inline-end: var(--agtc-component-input-default-padding-x);
    }

    /* ── Native input ──────────────────────────────────────────────────────── */
    input {
      flex: 1;
      min-width: 0;

      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);

      font-family: inherit;
      font-size: var(--agtc-semantic-typography-body-size);
      font-weight: var(--agtc-semantic-typography-body-weight);
      line-height: var(--agtc-semantic-typography-body-line-height);

      color: var(--agtc-component-input-default-text);
      background: transparent;
      border: none;
      outline: none;

      -webkit-appearance: none;
      appearance: none;
    }
    input::placeholder {
      color: var(--agtc-component-input-default-placeholder);
    }
    input:disabled {
      color: var(--agtc-semantic-color-text-disabled);
    }

    /* Removes native spinners on number */
    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
      -webkit-appearance: none;
    }
    input[type="number"] { -moz-appearance: textfield; }

    /* ── Show/hide password button ─────────────────────────────────────────── */
    .toggle-password {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 var(--agtc-component-input-default-padding-x);
      background: none;
      border: none;
      cursor: pointer;
      color: var(--agtc-semantic-color-text-secondary);
      flex-shrink: 0;
    }
    .toggle-password:focus-visible {
      outline: 2px solid var(--agtc-semantic-color-border-focus);
      outline-offset: 1px;
      border-radius: var(--agtc-semantic-radius-control-tight);
    }

    /* ── Help and error texts ──────────────────────────────────────────────── */
    .helper,
    .error-message {
      font-size: var(--agtc-semantic-typography-label-size);
      line-height: var(--agtc-semantic-typography-label-line-height);
    }
    .helper {
      color: var(--agtc-semantic-color-text-secondary);
    }
    .error-message {
      color: var(--agtc-semantic-color-feedback-danger);
    }
    .error-message:empty {
      display: none;
    }
    /* The wrapper must not add a line box of its own around the message. */
    .live {
      display: flex;
      flex-direction: column;
    }
    /* Stays in the accessibility tree without taking a flex gap. */
    .live.is-empty {
      position: absolute;
    }
  `;render(){let a=this.type==="password"?this._showPassword?"text":"password":this.type,t=this.icon,e=this.iconSuffix||this.type==="password";return l`
      <div class="field">

        ${this.label?l`
          <label class="label ${this.hideLabel?"visually-hidden":""}" for="${this._id}">
            ${this.label}
            ${this.required?l`<span class="required-marker" aria-hidden="true">*</span>`:""}
          </label>
        `:""}

        <div class="control">
          <slot name="prefix">
            ${t?l`
              <span class="icon-prefix" aria-hidden="true">
                <agtc-icon name="${this.icon}" size="control"></agtc-icon>
              </span>
            `:""}
          </slot>

          <input
            id="${this._id}"
            type="${a}"
            name="${i(this.name)}"
            .value="${oa(this.value??"")}"
            placeholder="${i(this.placeholder)}"
            ?disabled="${this.disabled||this._formDisabled}"
            ?readonly="${this.readonly}"
            ?required="${this.required}"
            maxlength="${i(this.maxlength)}"
            autocomplete="${i(this.autocomplete)}"
            aria-invalid="${this.invalid?"true":"false"}"
            aria-required="${this.required?"true":"false"}"
            aria-describedby="${i(this._describedBy())}"
            @input="${this._handleInput}"
            @change="${this._handleChange}"
            @keydown="${this._handleKeydown}"
          />

          <slot name="suffix">
            ${this.type==="password"?l`
              <button
                type="button"
                class="toggle-password"
                aria-label="${this._showPassword?this.hidePasswordLabel:this.showPasswordLabel}"
                @click="${this._togglePassword}"
              >
                <agtc-icon
                  name="${this._showPassword?"eye-off":"eye"}"
                  size="control"
                  decorative
                ></agtc-icon>
              </button>
            `:e?l`
              <span class="icon-suffix" aria-hidden="true">
                <agtc-icon name="${this.iconSuffix}" size="control"></agtc-icon>
              </span>
            `:""}
          </slot>
        </div>

        ${this.helperText?l`
          <span id="${this._helperId}" class="helper">${this.helperText}</span>
        `:""}

        <!-- The live region wraps the message: with role="alert" on the described element
             itself, Safari + VoiceOver do not read it as the field's description. -->
        <span class="live ${this.invalid&&this.errorMessage?"":"is-empty"}" role="alert">
          <span id="${this._errorId}" class="error-message">${this.invalid&&this.errorMessage?this.errorMessage:""}</span>
        </span>

      </div>
    `}};customElements.define("agtc-input",B2);var dw=0,sw=1e3,FC=(o,a)=>o.replace("{count}",String(a)),D2=class extends p{static formAssociated=!0;static properties={name:{type:String,reflect:!0},value:{type:String},label:{type:String},placeholder:{type:String},helperText:{type:String,attribute:"helper-text"},errorMessage:{type:String,attribute:"error-message"},invalid:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},rows:{type:Number},resizable:{type:Boolean,reflect:!0},maxlength:{type:Number},remainingLabel:{type:String,attribute:"remaining-label"},overLabel:{type:String,attribute:"over-label"},autocomplete:{type:String},_announcement:{type:String,state:!0}};constructor(){super(),this.value="",this.invalid=!1,this.disabled=!1,this.readonly=!1,this.required=!1,this.rows=4,this.resizable=!1,this.remainingLabel="{count} characters remaining",this.overLabel="{count} characters over the limit",this._announcement="",this._id=`agtc-textarea-${++dw}`,this._helperId=`${this._id}-helper`,this._errorId=`${this._id}-error`,this._countId=`${this._id}-count`,this._formDisabled=!1,this._announceTimer=0,this._internals=this.attachInternals?.()}requestUpdate(a,...t){super.requestUpdate(a,...t),a&&this._syncForm()}firstUpdated(){this._defaultValue=this.value??""}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._announceTimer)}get _overBy(){return this.maxlength>0?(this.value??"").length-this.maxlength:-1/0}get _isOver(){return this._overBy>0}_countSentence(){if(!(this.maxlength>0))return"";let a=this._overBy;return a>0?FC(this.overLabel,a):FC(this.remainingLabel,-a)}_syncForm(){if(!this._internals)return;this._internals.setFormValue(this.value??"");let a=this.shadowRoot?.querySelector("textarea");if(a){if(a.value!==(this.value??"")&&(a.value=this.value??""),a.required=this.required,!a.willValidate)return this._internals.setValidity({});if(this._isOver)this._internals.setValidity({tooLong:!0},this._countSentence(),a);else if(a.validity.valid)this._internals.setValidity({});else{let t=this.invalid&&this.errorMessage?this.errorMessage:a.validationMessage;this._internals.setValidity(a.validity,t,a)}}}formResetCallback(){this.value=this._defaultValue??"",this._announcement=""}willUpdate(a){a.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled)}formDisabledCallback(a){this._formDisabled=a,this.requestUpdate()}formStateRestoreCallback(a){this.value=a??""}updated(){this._syncForm(),this.label||console.warn('[agtc-textarea] missing label \u2014 inaccessible (WCAG 1.3.1). Always provide label="Field description".')}_handleInput(a){this.value=a.target.value,this._scheduleAnnouncement(),this.dispatchEvent(new CustomEvent("agtc-input",{bubbles:!0,composed:!0,detail:{value:this.value,name:this.name}}))}_handleChange(a){this.value=a.target.value,this.dispatchEvent(new CustomEvent("agtc-change",{bubbles:!0,composed:!0,detail:{value:this.value,name:this.name}}))}_scheduleAnnouncement(){clearTimeout(this._announceTimer),this.maxlength>0&&(this._announceTimer=setTimeout(()=>{this._announcement=this._countSentence()},sw))}_describedBy(){let a=[];return this.helperText&&!this._showsError&&a.push(this._helperId),this._showsError&&a.push(this._errorId),this.maxlength>0&&a.push(this._countId),a.length?a.join(" "):void 0}get _showsError(){return this.invalid&&!!this.errorMessage||this._isOver}focus(a){this.isConnected&&(this.isUpdatePending&&this.performUpdate(),this.renderRoot.querySelector("textarea")?.focus(a))}static styles=f`
    :host {
      display: block;
    }
    :host(:is([disabled], :disabled)) {
      pointer-events: none;
    }

    /* ── Field ─────────────────────────────────────────────────────────────── */
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--agtc-semantic-space-control-gap);
    }

    /* ── Label ─────────────────────────────────────────────────────────────── */
    .label {
      display: flex;
      align-items: baseline;
      gap: var(--agtc-semantic-space-component-padding-2xs);
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: var(--agtc-semantic-typography-label-line-height);
      color: var(--agtc-semantic-color-text-primary);
    }
    .required-marker {
      color: var(--agtc-semantic-color-feedback-danger);
    }

    /* ── Control (textarea wrapper) ────────────────────────────────────────── */
    .control {
      display: flex;

      min-width: var(--agtc-semantic-size-control-min-width);
      max-width: var(--agtc-semantic-size-control-max-width-multiline);

      background: var(--agtc-component-input-default-background);
      border: 1.5px solid var(--agtc-component-input-default-border);
      border-radius: var(--agtc-component-input-default-radius);
      transition: border-color 0.12s;
    }

    /* Focus ring on the wrapper — visible for keyboard and pointer */
    .control:focus-within {
      border-color: var(--agtc-component-input-default-border-focus);
      outline: 2.5px solid var(--agtc-component-input-default-border-focus);
      outline-offset: 2px;
    }

    :host([invalid]) .control,
    .control.is-over {
      border-color: var(--agtc-component-input-default-border-error);
    }
    :host([invalid]) .control:focus-within,
    .control.is-over:focus-within {
      border-color: var(--agtc-component-input-default-border-error);
      outline-color: var(--agtc-component-input-default-border-error);
    }

    :host(:is([disabled], :disabled)) .control {
      background: var(--agtc-semantic-color-background-subtle);
      border-color: var(--agtc-semantic-color-border-default);
    }
    :host([readonly]) .control {
      background: transparent;
    }

    /* ── Native textarea ───────────────────────────────────────────────────── */
    textarea {
      flex: 1;
      min-width: 0;
      /* The handle is vertical only: the width comes from the container. */
      resize: none;

      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);

      font-family: inherit;
      font-size: var(--agtc-semantic-typography-body-size);
      font-weight: var(--agtc-semantic-typography-body-weight);
      line-height: var(--agtc-semantic-typography-body-line-height);

      color: var(--agtc-component-input-default-text);
      background: transparent;
      border: none;
      outline: none;
    }
    :host([resizable]) textarea {
      resize: vertical;
    }
    textarea::placeholder {
      color: var(--agtc-component-input-default-placeholder);
    }
    textarea:disabled {
      color: var(--agtc-semantic-color-text-disabled);
    }

    /* ── Help, error and counter texts ─────────────────────────────────────── */
    .helper,
    .error-message,
    .count {
      font-size: var(--agtc-semantic-typography-label-size);
      line-height: var(--agtc-semantic-typography-label-line-height);
    }
    .helper,
    .count {
      color: var(--agtc-semantic-color-text-secondary);
    }
    .error-message,
    .count.is-over {
      color: var(--agtc-semantic-color-feedback-danger);
    }
    .error-message:empty {
      display: none;
    }
    /* Lines up with the right edge of the control, which is narrower than the field. */
    .count {
      max-width: var(--agtc-semantic-size-control-max-width-multiline);
      text-align: end;
    }
    /* The wrapper must not add a line box of its own around the message. */
    .live {
      display: flex;
      flex-direction: column;
    }
    /* Stays in the accessibility tree without taking a flex gap. */
    .live.is-empty {
      position: absolute;
    }
    .visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }
  `;render(){let a=this.maxlength>0,t=this._isOver,e=(this.value??"").length,r=this._showsError,d=this.invalid&&this.errorMessage?this.errorMessage:t?this._countSentence():"";return l`
      <div class="field">

        ${this.label?l`
          <label class="label" for="${this._id}">
            ${this.label}
            ${this.required?l`<span class="required-marker" aria-hidden="true">*</span>`:""}
          </label>
        `:""}

        <div class="control ${t?"is-over":""}">
          <textarea
            id="${this._id}"
            name="${i(this.name)}"
            rows="${this.rows>0?this.rows:4}"
            .value="${oa(this.value??"")}"
            placeholder="${i(this.placeholder)}"
            ?disabled="${this.disabled||this._formDisabled}"
            ?readonly="${this.readonly}"
            ?required="${this.required}"
            autocomplete="${i(this.autocomplete)}"
            aria-invalid="${this.invalid||t?"true":"false"}"
            aria-required="${this.required?"true":"false"}"
            aria-describedby="${i(this._describedBy())}"
            @input="${this._handleInput}"
            @change="${this._handleChange}"
          ></textarea>
        </div>

        ${this.helperText&&!r?l`
          <span id="${this._helperId}" class="helper">${this.helperText}</span>
        `:""}

        <!-- The live region wraps the message: with role="alert" on the described element
             itself, Safari + VoiceOver do not read it as the field's description. -->
        <span class="live ${r?"":"is-empty"}" role="alert">
          <span id="${this._errorId}" class="error-message">${r?d:""}</span>
        </span>

        ${a?l`
          <!-- Sighted counter: "120 / 500", red once over. Hidden from screen readers, which get
               the sentence below instead of a bare pair of numbers. The over-the-limit sentence
               itself is the error message above, so it is not repeated here. -->
          <span class="count ${t?"is-over":""}" aria-hidden="true">${e} / ${this.maxlength}</span>
          <!-- Read when the field gets focus (aria-describedby). -->
          <span id="${this._countId}" class="visually-hidden">${this._countSentence()}</span>
          <!-- Announced once typing pauses, never on each key. -->
          <span class="visually-hidden" role="status" aria-live="polite">${this._announcement}</span>
        `:""}

      </div>
    `}};customElements.define("agtc-textarea",D2);var lw=0,pw=6.5,da=4,R=8,hw=500,_2=class extends p{static formAssociated=!0;static properties={name:{type:String,reflect:!0},value:{type:String},options:{type:Array},label:{type:String},placeholder:{type:String},helperText:{type:String,attribute:"helper-text"},errorMessage:{type:String,attribute:"error-message"},invalid:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},requiredMessage:{type:String,attribute:"required-message"},_open:{type:Boolean,state:!0},_active:{type:Number,state:!0}};constructor(){super(),this.value="",this.options=[],this.invalid=!1,this.disabled=!1,this.readonly=!1,this.required=!1,this.requiredMessage="Choose an option.",this._open=!1,this._active=-1,this._id=`agtc-select-${++lw}`,this._labelId=`${this._id}-label`,this._listId=`${this._id}-list`,this._helperId=`${this._id}-helper`,this._errorId=`${this._id}-error`,this._formDisabled=!1,this._typed="",this._typedStart=0,this._typedTimer=0,this._onOutside=a=>{a.composedPath().includes(this)||this._close()},this._onViewport=()=>this._place(),this._internals=this.attachInternals?.()}requestUpdate(a,...t){super.requestUpdate(a,...t),a&&this._syncForm()}firstUpdated(){this._defaultValue=this.value??""}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._typedTimer),this._unlisten()}get _flat(){let a=[],t=(e,r)=>{let d=typeof e=="string"?{value:e,label:e}:{value:e.value,label:e.label??e.value,disabled:!!e.disabled};a.push({...d,group:r,index:a.length,id:`${this._id}-opt-${a.length}`})};return(this.options??[]).forEach(e=>{e&&Array.isArray(e.options)?e.options.forEach(r=>t(r,e.label)):t(e,void 0)}),a}get _chosen(){return this._flat.find(a=>a.value===this.value)}_syncForm(){if(!this._internals)return;this._internals.setFormValue(this.value??"");let a=this.shadowRoot?.querySelector(".trigger");a&&(this.disabled||this._formDisabled||!this.required||this.value?this._internals.setValidity({}):this._internals.setValidity({valueMissing:!0},this.requiredMessage,a))}formResetCallback(){this.value=this._defaultValue??"",this._close()}willUpdate(a){a.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled)}formDisabledCallback(a){this._formDisabled=a,a&&this._close(),this.requestUpdate()}formStateRestoreCallback(a){this.value=a??""}updated(a){this._syncForm(),this.label||console.warn('[agtc-select] missing label \u2014 inaccessible (WCAG 1.3.1). Always provide label="Field description".'),a.has("_open")&&this._open&&this._place(),a.has("_active")&&this._open&&this._scrollToActive()}get _blocked(){return this.disabled||this._formDisabled}_openList(a){if(this._blocked||this.readonly||this._open)return;let e=this._flat.filter(s=>!s.disabled);if(!e.length)return;let r=e.find(s=>s.value===this.value);this._active=a??(r??e[0]).index,this._open=!0;let d=this.renderRoot.querySelector(".list");try{d?.showPopover?.()}catch{}document.addEventListener("pointerdown",this._onOutside,!0),window.addEventListener("resize",this._onViewport),window.addEventListener("scroll",this._onViewport,!0)}_close(){if(this._unlisten(),!this._open)return;this._open=!1,this._active=-1;let a=this.renderRoot?.querySelector(".list");try{a?.hidePopover?.()}catch{}}_unlisten(){document.removeEventListener("pointerdown",this._onOutside,!0),window.removeEventListener("resize",this._onViewport),window.removeEventListener("scroll",this._onViewport,!0)}_choose(a){let t=this._flat[a];if(!t||t.disabled)return;let e=t.value!==this.value;this.value=t.value,this._close(),e&&this.dispatchEvent(new CustomEvent("agtc-change",{bubbles:!0,composed:!0,detail:{value:this.value,name:this.name}}))}_place(){let a=this.renderRoot?.querySelector(".list"),t=this.renderRoot?.querySelector(".control");if(!a||!t||!this._open)return;let e=t.getBoundingClientRect(),r=document.documentElement.clientWidth,d=window.innerHeight;a.style.maxHeight="",a.style.minWidth=`${e.width}px`;let s=a.querySelector('[role="option"]')?.getBoundingClientRect().height||0,n=s?Math.round(s*pw):1/0,h=a.offsetHeight-a.clientHeight,x=Math.min(a.scrollHeight+h,n+h),m=d-e.bottom-da-R,c=e.top-da-R,M=x>m&&c>m,g=M?c:m;a.style.maxHeight=`${Math.max(Math.min(x,g),0)}px`;let V=Math.min(a.getBoundingClientRect().width,r-2*R),qC=Math.min(Math.max(e.left,R),r-V-R),$C=a.getBoundingClientRect().height;a.style.left=`${qC}px`,a.style.top=`${M?e.top-da-$C:e.bottom+da}px`,a.dataset.placement=M?"top":"bottom"}_scrollToActive(){let a=this.renderRoot.querySelector(".list"),t=this._active>=0?this.renderRoot.getElementById(`${this._id}-opt-${this._active}`):null;!a||!t||(t.offsetTop<a.scrollTop?a.scrollTop=t.offsetTop:t.offsetTop+t.offsetHeight>a.scrollTop+a.clientHeight&&(a.scrollTop=t.offsetTop+t.offsetHeight-a.clientHeight))}_move(a){let t=this._flat.filter(d=>!d.disabled);if(!t.length)return;let e=t.findIndex(d=>d.index===this._active),r=Math.min(Math.max((e<0?0:e)+a,0),t.length-1);this._active=t[r].index}_jump(a){let t=this._flat.filter(e=>!e.disabled);t.length&&(this._active=(a?t[t.length-1]:t[0]).index)}get _enabledPosition(){return this._flat.filter(t=>!t.disabled).findIndex(t=>t.index===(this._open?this._active:this._chosen?.index))}_typeahead(a){clearTimeout(this._typedTimer);let t=this._flat.filter(s=>!s.disabled);if(!t.length)return null;this._typed||(this._typedStart=Math.max(this._enabledPosition,0)),this._typed+=a.toLowerCase(),this._typedTimer=setTimeout(()=>{this._typed=""},hw);let e=[...this._typed].every(s=>s===this._typed[0]),r=e?this._typed[0]:this._typed,d=e?this._enabledPosition+1:this._typedStart;for(let s=0;s<t.length;s++){let n=t[(d+s)%t.length];if(n.label.toLowerCase().startsWith(r))return n.index}return null}_handleKeydown(a){if(this._blocked)return;let t=a.key,e=t.length===1&&!a.ctrlKey&&!a.metaKey&&!a.altKey,r=t===" "&&!this._typed;if(!this._open){if(this.readonly)return;if(t==="ArrowDown"||t==="Enter"||r)a.preventDefault(),this._openList();else if(t==="ArrowUp"||t==="Home")a.preventDefault(),this._openList(),this._jump(!1);else if(t==="End")a.preventDefault(),this._openList(),this._jump(!0);else if(e){let d=this._typeahead(t);a.preventDefault(),d!==null&&this._openList(d)}return}if(t==="ArrowDown")a.preventDefault(),this._move(1);else if(t==="ArrowUp"&&a.altKey)a.preventDefault(),this._choose(this._active);else if(t==="ArrowUp")a.preventDefault(),this._move(-1);else if(t==="Home")a.preventDefault(),this._jump(!1);else if(t==="End")a.preventDefault(),this._jump(!0);else if(t==="PageDown")a.preventDefault(),this._move(10);else if(t==="PageUp")a.preventDefault(),this._move(-10);else if(t==="Enter"||r)a.preventDefault(),this._choose(this._active);else if(t==="Escape")a.preventDefault(),this._close();else if(t==="Tab")this._choose(this._active),this._close();else if(e){a.preventDefault();let d=this._typeahead(t);d!==null&&(this._active=d)}}_handleTriggerClick(){this._blocked||this.readonly||(this._open?this._close():this._openList())}_handleBlur(){this._open&&this._close()}_focusTrigger(){this.renderRoot.querySelector(".trigger")?.focus()}focus(a){this.isConnected&&(this.isUpdatePending&&this.performUpdate(),this.renderRoot.querySelector(".trigger")?.focus(a))}_describedBy(){let a=[];return this.helperText&&!this._showsError&&a.push(this._helperId),this._showsError&&a.push(this._errorId),a.length?a.join(" "):void 0}get _showsError(){return this.invalid&&!!this.errorMessage}static styles=f`
    :host {
      display: block;
    }
    :host(:is([disabled], :disabled)) {
      pointer-events: none;
    }

    /* ── Field ─────────────────────────────────────────────────────────────── */
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--agtc-semantic-space-control-gap);
    }

    /* ── Label ─────────────────────────────────────────────────────────────── */
    .label {
      display: flex;
      align-items: baseline;
      gap: var(--agtc-semantic-space-component-padding-2xs);
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: var(--agtc-semantic-typography-label-line-height);
      color: var(--agtc-semantic-color-text-primary);
    }
    .required-marker {
      color: var(--agtc-semantic-color-feedback-danger);
    }

    /* ── Control (same look as agtc-input) ─────────────────────────────────── */
    .control {
      display: flex;
      align-items: center;

      min-width: var(--agtc-semantic-size-control-min-width);
      max-width: var(--agtc-semantic-size-control-max-width);

      background: var(--agtc-component-input-default-background);
      border: 1.5px solid var(--agtc-component-input-default-border);
      border-radius: var(--agtc-component-input-default-radius);
      transition: border-color 0.12s;
    }
    .control:focus-within {
      border-color: var(--agtc-component-input-default-border-focus);
      outline: 2.5px solid var(--agtc-component-input-default-border-focus);
      outline-offset: 2px;
    }
    :host([invalid]) .control {
      border-color: var(--agtc-component-input-default-border-error);
    }
    :host([invalid]) .control:focus-within {
      border-color: var(--agtc-component-input-default-border-error);
      outline-color: var(--agtc-component-input-default-border-error);
    }
    :host(:is([disabled], :disabled)) .control {
      background: var(--agtc-semantic-color-background-subtle);
      border-color: var(--agtc-semantic-color-border-default);
    }
    :host([readonly]) .control {
      background: transparent;
    }

    /* ── Trigger ───────────────────────────────────────────────────────────── */
    .trigger {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);
      cursor: pointer;

      font-family: inherit;
      font-size: var(--agtc-semantic-typography-body-size);
      font-weight: var(--agtc-semantic-typography-body-weight);
      line-height: var(--agtc-semantic-typography-body-line-height);
      color: var(--agtc-component-input-default-text);
      outline: none;
    }
    :host([readonly]) .trigger { cursor: default; }
    :host(:is([disabled], :disabled)) .trigger {
      cursor: default;
      color: var(--agtc-semantic-color-text-disabled);
    }
    .value {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .value.is-placeholder {
      color: var(--agtc-component-input-default-placeholder);
    }
    .chevron {
      flex: none;
      color: var(--agtc-semantic-color-text-secondary);
    }
    .chevron.is-open {
      transform: rotate(180deg);
    }

    /* ── List ──────────────────────────────────────────────────────────────── */
    /* Hidden until opened. Placed by script: position, size and side come from the field. */
    .list {
      display: none;
      position: fixed;
      inset: auto;
      margin: 0;
      padding: var(--agtc-semantic-space-component-padding-2xs);
      box-sizing: border-box;
      max-width: var(--agtc-semantic-size-control-max-width);
      overflow-y: auto;
      overscroll-behavior: contain;

      color: var(--agtc-semantic-color-text-primary);
      background: var(--agtc-semantic-color-background-surface-raised);
      border: 1px solid var(--agtc-semantic-color-border-default);
      border-radius: var(--agtc-component-input-default-radius);
      box-shadow: var(--agtc-semantic-shadow-raised);
    }
    .list.is-open {
      display: block;
    }

    .group-label {
      padding: var(--agtc-semantic-space-component-padding-xs) var(--agtc-component-input-default-padding-x);
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: var(--agtc-semantic-typography-label-line-height);
      color: var(--agtc-semantic-color-text-secondary);
    }

    .option {
      display: flex;
      align-items: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      padding: var(--agtc-component-input-default-padding-y) var(--agtc-component-input-default-padding-x);
      border-radius: var(--agtc-semantic-radius-control-inner);
      cursor: pointer;
      font-size: var(--agtc-semantic-typography-body-size);
      line-height: var(--agtc-semantic-typography-body-line-height);
    }
    .option-text {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* Highlight (keyboard or pointer): a background and an inset ring, never the value alone. */
    .option.is-active {
      background: var(--agtc-semantic-color-background-subtle);
      outline: 2px solid var(--agtc-semantic-color-border-focus);
      outline-offset: -2px;
    }
    /* Chosen value: a checkmark, independent of the highlight. */
    .check {
      flex: none;
      color: var(--agtc-semantic-color-action-primary-text);
    }
    .option[aria-disabled="true"] {
      color: var(--agtc-semantic-color-text-disabled);
      cursor: default;
    }

    /* ── Help and error texts ──────────────────────────────────────────────── */
    .helper,
    .error-message {
      font-size: var(--agtc-semantic-typography-label-size);
      line-height: var(--agtc-semantic-typography-label-line-height);
    }
    .helper {
      color: var(--agtc-semantic-color-text-secondary);
    }
    .error-message {
      color: var(--agtc-semantic-color-feedback-danger);
    }
    .error-message:empty {
      display: none;
    }
    .live {
      display: flex;
      flex-direction: column;
    }
    .live.is-empty {
      position: absolute;
    }

    @media (forced-colors: active) {
      .option.is-active { outline: 2px solid Highlight; }
    }
  `;_renderOption(a){let t=a.value===this.value;return l`
      <div
        id="${a.id}"
        class="option ${a.index===this._active?"is-active":""}"
        role="option"
        aria-selected="${t?"true":"false"}"
        aria-disabled="${a.disabled?"true":"false"}"
        @pointermove="${()=>{!a.disabled&&this._active!==a.index&&(this._active=a.index)}}"
        @click="${()=>this._choose(a.index)}"
      >
        <span class="option-text">${a.label}</span>
        ${t?l`<agtc-icon class="check" name="check" size="control" decorative></agtc-icon>`:""}
      </div>
    `}_renderList(a){let t=[],e=0;for(;e<a.length;){let r=a[e];if(r.group===void 0){t.push(this._renderOption(r)),e++;continue}let d=a.filter(n=>n.group===r.group&&n.index>=r.index),s=`${this._id}-group-${r.index}`;t.push(l`
        <div role="group" aria-labelledby="${s}">
          <div id="${s}" class="group-label">${r.group}</div>
          ${d.map(n=>this._renderOption(n))}
        </div>
      `),e+=d.length}return t}render(){let a=this._flat,t=a.find(s=>s.value===this.value),e=this._showsError,r=t?t.label:this.placeholder??"",d=this._open&&this._active>=0?`${this._id}-opt-${this._active}`:void 0;return l`
      <div class="field">

        ${this.label?l`
          <div class="label" id="${this._labelId}" @click="${this._focusTrigger}">
            ${this.label}
            ${this.required?l`<span class="required-marker" aria-hidden="true">*</span>`:""}
          </div>
        `:""}

        <div class="control">
          <div
            class="trigger"
            role="combobox"
            tabindex="${this._blocked?"-1":"0"}"
            aria-labelledby="${i(this.label?this._labelId:void 0)}"
            aria-controls="${this._listId}"
            aria-expanded="${this._open?"true":"false"}"
            aria-activedescendant="${i(d)}"
            aria-disabled="${this._blocked?"true":"false"}"
            aria-readonly="${this.readonly?"true":"false"}"
            aria-required="${this.required?"true":"false"}"
            aria-invalid="${this.invalid?"true":"false"}"
            aria-describedby="${i(this._describedBy())}"
            @click="${this._handleTriggerClick}"
            @keydown="${this._handleKeydown}"
            @blur="${this._handleBlur}"
          >
            <span class="value ${t?"":"is-placeholder"}">${r}</span>
            <agtc-icon class="chevron ${this._open?"is-open":""}" name="chevron-down" size="control" decorative></agtc-icon>
          </div>
        </div>

        <div
          id="${this._listId}"
          class="list ${this._open?"is-open":""}"
          role="listbox"
          popover="manual"
          tabindex="-1"
          aria-labelledby="${i(this.label?this._labelId:void 0)}"
          @mousedown="${s=>s.preventDefault()}"
        >
          ${this._renderList(a)}
        </div>

        ${this.helperText&&!e?l`
          <span id="${this._helperId}" class="helper">${this.helperText}</span>
        `:""}

        <!-- The live region wraps the message: with role="alert" on the described element
             itself, Safari + VoiceOver do not read it as the field's description. -->
        <span class="live ${e?"":"is-empty"}" role="alert">
          <span id="${this._errorId}" class="error-message">${e?this.errorMessage:""}</span>
        </span>

      </div>
    `}};customElements.define("agtc-select",_2);var fw=0,T2=class extends p{static formAssociated=!0;static properties={checked:{type:Boolean,reflect:!0},indeterminate:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},name:{type:String,reflect:!0},value:{type:String},label:{type:String}};constructor(){super(),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.required=!1,this.value="on",this._id=`agtc-checkbox-${++fw}`,this._formDisabled=!1,this._internals=this.attachInternals?.()}requestUpdate(a,...t){super.requestUpdate(a,...t),a&&this._syncForm()}firstUpdated(){this._defaultChecked=this.checked}_syncForm(){if(!this._internals)return;this._internals.setFormValue(this.checked?this.value:null,this.checked?"checked":"unchecked");let a=this.shadowRoot?.querySelector("input");a&&(a.checked=this.checked,a.required=this.required,!a.willValidate||a.validity.valid?this._internals.setValidity({}):this._internals.setValidity(a.validity,a.validationMessage,a))}formResetCallback(){this.checked=this._defaultChecked??!1}willUpdate(a){a.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled)}formDisabledCallback(a){this._formDisabled=a,this.requestUpdate()}formStateRestoreCallback(a){this.checked=a==="checked"}updated(){this._syncForm();let a=this.shadowRoot?.querySelector("input");a&&(a.indeterminate=this.indeterminate),!this.label&&!this.textContent.trim()&&console.warn('[agtc-checkbox] missing label \u2014 provide label="\u2026" or slotted text (WCAG 4.1.2).')}_handleChange(a){this.checked=a.target.checked,this.indeterminate=!1,this.dispatchEvent(new CustomEvent("agtc-change",{bubbles:!0,composed:!0,detail:{checked:this.checked,name:this.name,value:this.value}}))}focus(a){this.isConnected&&(this.isUpdatePending&&this.performUpdate(),this.renderRoot.querySelector("input")?.focus(a))}static styles=f`
    :host { display: inline-block; }
    :host(:is([disabled], :disabled)) { pointer-events: none; }

    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-control-gap);
      min-height: 24px;            /* touch target ≥ 24px (WCAG 2.5.8) */
      cursor: pointer;
      font-family: inherit;
    }
    :host(:is([disabled], :disabled)) .root { cursor: not-allowed; }

    /* Native input: accessible (keyboard, AT) but visually hidden */
    .native {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: 0;
      padding: 0;
      opacity: 0;
      pointer-events: none;
    }

    /* Styled box — decorative (aria-hidden) */
    .box {
      position: relative;
      flex-shrink: 0;
      inline-size: var(--agtc-semantic-icon-size-control);
      block-size: var(--agtc-semantic-icon-size-control);
      border: 1.5px solid var(--agtc-component-checkbox-default-border);
      border-radius: var(--agtc-component-checkbox-default-radius);
      background: var(--agtc-component-checkbox-default-background);
      transition: background-color 0.12s, border-color 0.12s;
    }

    .root:hover .box {
      border-color: var(--agtc-component-checkbox-default-border-hover);
    }

    /* Keyboard focus → visible ring on the box */
    .native:focus-visible + .box {
      outline: 2.5px solid var(--agtc-component-checkbox-default-border-focus);
      outline-offset: 2px;
    }

    /* Checked or indeterminate → primary fill */
    :host([checked]) .box,
    :host([indeterminate]) .box {
      background: var(--agtc-component-checkbox-default-fill);
      border-color: var(--agtc-component-checkbox-default-fill);
    }
    :host([checked]) .root:hover .box,
    :host([indeterminate]) .root:hover .box {
      background: var(--agtc-component-checkbox-default-fill-hover);
      border-color: var(--agtc-component-checkbox-default-fill-hover);
    }

    /* Glyphs — check mark and dash (indeterminate), via the shared agtc-icon/Lucide set */
    .check,
    .dash {
      position: absolute;
      inset: 0;
      margin: auto;
      --agtc-icon-size: calc(var(--agtc-semantic-icon-size-control) * 0.78);
      color: var(--agtc-component-checkbox-default-check);
      opacity: 0;
      pointer-events: none;
    }
    :host([checked]:not([indeterminate])) .check { opacity: 1; }
    :host([indeterminate]) .dash { opacity: 1; }

    .label-text {
      font-size: var(--agtc-semantic-typography-body-size);
      line-height: var(--agtc-semantic-typography-body-line-height);
      color: var(--agtc-component-checkbox-default-label);
    }
    .label-text:empty { display: none; }

    /* Disabled */
    :host(:is([disabled], :disabled)) .box {
      background: var(--agtc-semantic-color-background-subtle);
      border-color: var(--agtc-semantic-color-border-default);
    }
    :host(:is([disabled], :disabled)[checked]) .box,
    :host(:is([disabled], :disabled)[indeterminate]) .box {
      background: var(--agtc-semantic-color-action-primary-disabled);
      border-color: var(--agtc-semantic-color-action-primary-disabled);
    }
    :host(:is([disabled], :disabled)) .label-text {
      color: var(--agtc-semantic-color-text-disabled);
    }

    @media (prefers-reduced-motion: reduce) {
      .box { transition: none; }
    }
  `;render(){return l`
      <label class="root">
        <input
          class="native"
          id="${this._id}"
          type="checkbox"
          name="${i(this.name)}"
          value="${i(this.value)}"
          .checked="${this.checked}"
          ?disabled="${this.disabled||this._formDisabled}"
          ?required="${this.required}"
          aria-required="${this.required?"true":"false"}"
          @change="${this._handleChange}"
        />
        <span class="box" aria-hidden="true">
          <agtc-icon class="check" name="check" decorative></agtc-icon>
          <agtc-icon class="dash" name="minus" decorative></agtc-icon>
        </span>
        <span class="label-text"><slot>${this.label??""}</slot></span>
      </label>
    `}};customElements.define("agtc-checkbox",T2);var z2=class extends p{static properties={checked:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},value:{type:String},label:{type:String}};constructor(){super(),this.checked=!1,this.disabled=!1,this.value=""}connectedCallback(){super.connectedCallback(),this.setAttribute("role","radio"),this._onClick=()=>{this.disabled||this.dispatchEvent(new CustomEvent("agtc-radio-select",{bubbles:!0,composed:!0,detail:{value:this.value}}))},this.addEventListener("click",this._onClick)}disconnectedCallback(){this.removeEventListener("click",this._onClick),super.disconnectedCallback()}updated(){this.setAttribute("aria-checked",this.checked?"true":"false"),this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.hasAttribute("tabindex")||this.setAttribute("tabindex",this.checked?"0":"-1")}static styles=f`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-control-gap);
      min-height: 24px;            /* touch target ≥ 24px (WCAG 2.5.8) */
      cursor: pointer;
      font-family: inherit;
      outline: none;
    }
    :host([disabled]) { cursor: not-allowed; }

    .control {
      position: relative;
      flex-shrink: 0;
      box-sizing: border-box;
      inline-size: var(--agtc-semantic-icon-size-control);
      block-size: var(--agtc-semantic-icon-size-control);
      border: 1.5px solid var(--agtc-component-radio-default-border);
      border-radius: var(--agtc-semantic-radius-pill);       /* round — radio convention */
      background: var(--agtc-component-radio-default-background);
      transition: border-color 0.12s;
    }
    :host(:hover:not([disabled])) .control {
      border-color: var(--agtc-component-radio-default-border-hover);
    }
    :host(:focus-visible) .control {
      outline: 2.5px solid var(--agtc-component-radio-default-border-focus);
      outline-offset: 2px;
    }
    :host([checked]) .control {
      border-color: var(--agtc-component-radio-default-fill);
    }
    :host([checked]:hover:not([disabled])) .control {
      border-color: var(--agtc-component-radio-default-fill-hover);
    }

    .dot {
      position: absolute;
      inset: 0;
      margin: auto;
      width: 50%;
      height: 50%;
      border-radius: var(--agtc-semantic-radius-pill);
      background: var(--agtc-component-radio-default-fill);
      transform: scale(0);
      transition: transform 0.12s;
    }
    :host([checked]) .dot { transform: scale(1); }
    :host([checked]:hover:not([disabled])) .dot {
      background: var(--agtc-component-radio-default-fill-hover);
    }

    .label-text {
      font-size: var(--agtc-semantic-typography-body-size);
      line-height: var(--agtc-semantic-typography-body-line-height);
      color: var(--agtc-component-radio-default-label);
    }
    .label-text:empty { display: none; }

    /* Disabled */
    :host([disabled]) .control {
      background: var(--agtc-semantic-color-background-subtle);
      border-color: var(--agtc-semantic-color-border-default);
    }
    :host([disabled][checked]) .control,
    :host([disabled][checked]) .dot {
      border-color: var(--agtc-semantic-color-action-primary-disabled);
      background: var(--agtc-semantic-color-action-primary-disabled);
    }
    :host([disabled]) .label-text {
      color: var(--agtc-semantic-color-text-disabled);
    }

    @media (prefers-reduced-motion: reduce) {
      .control, .dot { transition: none; }
    }
  `;render(){return l`
      <span class="control" aria-hidden="true"><span class="dot"></span></span>
      <span class="label-text"><slot>${this.label??""}</slot></span>
    `}};customElements.define("agtc-radio",z2);var F2=class extends p{static formAssociated=!0;static properties={name:{type:String,reflect:!0},value:{type:String,reflect:!0},label:{type:String},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},requiredMessage:{type:String,attribute:"required-message"}};constructor(){super(),this.value="",this.required=!1,this.requiredMessage="Please select one of these options.",this._formDisabled=!1,this._internals=this.attachInternals?.(),this._onSelect=this._onSelect.bind(this),this._onKeydown=this._onKeydown.bind(this)}connectedCallback(){super.connectedCallback(),this.setAttribute("role","radiogroup"),this.addEventListener("agtc-radio-select",this._onSelect),this.addEventListener("keydown",this._onKeydown)}disconnectedCallback(){this.removeEventListener("agtc-radio-select",this._onSelect),this.removeEventListener("keydown",this._onKeydown),super.disconnectedCallback()}requestUpdate(a,...t){super.requestUpdate(a,...t),a&&this._syncForm()}firstUpdated(){this._defaultValue=this.value,this._sync()}updated(){this._sync(),this._syncForm()}get _isDisabled(){return this.disabled||this._formDisabled}_syncForm(){if(!this._internals)return;this._internals.setFormValue(this.value||null,this.value||"");let a=this.querySelector("agtc-radio");this.required&&!this.value&&a?this._internals.setValidity({valueMissing:!0},this.requiredMessage,a):this._internals.setValidity({})}formResetCallback(){this.value=this._defaultValue??""}formDisabledCallback(a){this._formDisabled=a,this.requestUpdate()}formStateRestoreCallback(a){this.value=a??""}get _radios(){return[...this.querySelectorAll("agtc-radio")]}_sync(){let a=this._radios;this.label&&this.setAttribute("aria-label",this.label),this.setAttribute("aria-required",this.required?"true":"false");let t=!1;if(a.forEach(e=>{this._isDisabled?(e._ownDisabled??=e.disabled,e.disabled=!0):e._ownDisabled!==void 0&&(e.disabled=e._ownDisabled,e._ownDisabled=void 0);let r=e.value===this.value&&this.value!=="";e.checked=r,e.setAttribute("tabindex",r?"0":"-1"),r&&(t=!0)}),!t){let e=a.find(r=>!r.disabled);e&&e.setAttribute("tabindex","0")}}_select(a,t){if(!this._isDisabled){if(a===this.value){t&&this._radios.find(e=>e.value===a)?.focus();return}this.value=a,this._sync(),t&&this._radios.find(e=>e.value===a)?.focus(),this.dispatchEvent(new CustomEvent("agtc-change",{bubbles:!0,composed:!0,detail:{value:this.value,name:this.name}}))}}_onSelect(a){a.stopPropagation(),this._select(a.detail.value,!1)}_onKeydown(a){let t=this._radios.filter(r=>!r.disabled);if(!t.length)return;let e=t.findIndex(r=>r.value===this.value);if(a.key==="ArrowDown"||a.key==="ArrowRight"){a.preventDefault();let r=e<0?0:(e+1)%t.length;this._select(t[r].value,!0)}else if(a.key==="ArrowUp"||a.key==="ArrowLeft"){a.preventDefault();let r=e<0?t.length-1:(e-1+t.length)%t.length;this._select(t[r].value,!0)}else if(a.key===" "){let r=t.find(d=>d===document.activeElement);r&&(a.preventDefault(),this._select(r.value,!0))}}focus(a){if(!this.isConnected)return;this.isUpdatePending&&this.performUpdate();let t=this._radios.filter(e=>!e.disabled);(t.find(e=>e.checked)??t[0])?.focus(a)}render(){return l`<slot @slotchange="${this._sync}"></slot>`}};customElements.define("agtc-radio-group",F2);var iw=0,R2=class extends p{static formAssociated=!0;static properties={checked:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},name:{type:String,reflect:!0},value:{type:String},label:{type:String}};constructor(){super(),this.checked=!1,this.disabled=!1,this.value="on",this._id=`agtc-toggle-${++iw}`,this._formDisabled=!1,this._internals=this.attachInternals?.()}requestUpdate(a,...t){super.requestUpdate(a,...t),a&&this._syncForm()}firstUpdated(){this._defaultChecked=this.checked}_syncForm(){this._internals&&this._internals.setFormValue(this.checked?this.value:null,this.checked?"checked":"unchecked")}formResetCallback(){this.checked=this._defaultChecked??!1}willUpdate(a){a.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled)}formDisabledCallback(a){this._formDisabled=a,this.requestUpdate()}formStateRestoreCallback(a){this.checked=a==="checked"}updated(){this._syncForm(),!this.label&&!this.textContent.trim()&&console.warn('[agtc-toggle] missing label \u2014 provide label="\u2026" or slotted text (WCAG 4.1.2).')}_handleChange(a){this.checked=a.target.checked,this.dispatchEvent(new CustomEvent("agtc-change",{bubbles:!0,composed:!0,detail:{checked:this.checked,name:this.name,value:this.value}}))}focus(a){this.isConnected&&(this.isUpdatePending&&this.performUpdate(),this.renderRoot.querySelector("input")?.focus(a))}static styles=f`
    :host { display: inline-block; }
    :host(:is([disabled], :disabled)) { pointer-events: none; }

    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-control-gap);
      min-height: 24px;            /* touch target ≥ 24px (WCAG 2.5.8) */
      cursor: pointer;
      font-family: inherit;
    }
    :host(:is([disabled], :disabled)) .root { cursor: not-allowed; }

    .native {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: 0;
      padding: 0;
      opacity: 0;
      pointer-events: none;
    }

    .track {
      position: relative;
      flex-shrink: 0;
      inline-size: 40px;
      block-size: 24px;
      border-radius: var(--agtc-semantic-radius-pill);
      background: var(--agtc-component-toggle-default-track-off);
      transition: background-color 0.15s;
    }
    .root:hover .track { background: var(--agtc-component-toggle-default-track-off-hover); }

    .knob {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      border-radius: var(--agtc-semantic-radius-pill);
      background: var(--agtc-component-toggle-default-knob);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);  /* outlines the knob (WCAG 1.4.11) */
      transition: transform 0.15s;
    }

    :host([checked]) .track { background: var(--agtc-component-toggle-default-track-on); }
    :host([checked]) .root:hover .track { background: var(--agtc-component-toggle-default-track-on-hover); }
    :host([checked]) .knob { transform: translateX(16px); }

    .native:focus-visible + .track {
      outline: 2.5px solid var(--agtc-component-toggle-default-border-focus);
      outline-offset: 2px;
    }

    .label-text {
      font-size: var(--agtc-semantic-typography-body-size);
      line-height: var(--agtc-semantic-typography-body-line-height);
      color: var(--agtc-component-toggle-default-label);
    }
    .label-text:empty { display: none; }

    /* Same neutral used by checkbox/radio's checked+disabled state — state is
       signaled by knob position (WCAG 1.4.1), so the track can drop the
       off/on color distinction here without losing meaning. Reused rather
       than opacity: opacity blends with whatever sits behind the track (page,
       card, modal), so its effective color — and contrast against the knob —
       drifts by context; a token stays fixed per theme. */
    :host(:is([disabled], :disabled)) .track { background: var(--agtc-semantic-color-action-primary-disabled); }
    :host(:is([disabled], :disabled)) .label-text { color: var(--agtc-semantic-color-text-disabled); }

    @media (prefers-reduced-motion: reduce) {
      .track, .knob { transition: none; }
    }
  `;render(){return l`
      <label class="root">
        <input
          class="native"
          id="${this._id}"
          type="checkbox"
          role="switch"
          name="${i(this.name)}"
          value="${i(this.value)}"
          .checked="${this.checked}"
          ?disabled="${this.disabled||this._formDisabled}"
          @change="${this._handleChange}"
        />
        <span class="track" aria-hidden="true"><span class="knob"></span></span>
        <span class="label-text"><slot>${this.label??""}</slot></span>
      </label>
    `}};customElements.define("agtc-toggle",R2);var q2=class extends p{static properties={columns:{type:Array},rows:{type:Array},caption:{type:String},captionHidden:{type:Boolean,attribute:"caption-hidden"},striped:{type:Boolean},stickyHeader:{type:Boolean,attribute:"sticky-header"},density:{type:String}};constructor(){super(),this.columns=[],this.rows=[],this.captionHidden=!1,this.striped=!1,this.stickyHeader=!1,this.density="compact"}updated(){this.caption||console.warn('[agtc-table] no caption \u2014 the table should describe its content (WCAG 1.3.1, T2). Add caption="\u2026" (hideable via caption-hidden).')}static styles=f`
    :host {
      display: block;
    }

    /* Horizontal scroll container + overflow indicator (T7) ────────────────── */
    .scroll {
      overflow-x: auto;
      border: 1px solid var(--agtc-component-table-default-border);
      border-radius: var(--agtc-component-table-default-radius);
      /* Edge shadows: appear when there is content left to scroll. */
      background:
        linear-gradient(to right, var(--agtc-component-table-default-header-background), rgba(255,255,255,0)) left / 24px 100% no-repeat,
        linear-gradient(to left,  var(--agtc-component-table-default-header-background), rgba(255,255,255,0)) right / 24px 100% no-repeat;
      background-attachment: local, local;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: var(--agtc-component-table-default-font-size);
      color: var(--agtc-component-table-default-cell-text);
      background: var(--agtc-semantic-color-background-surface);
    }

    caption {
      text-align: start;
      color: var(--agtc-component-table-default-caption-text);
      padding: var(--agtc-component-table-padding-y-compact) var(--agtc-component-table-padding-x);
      font-size: var(--agtc-component-table-default-font-size);
    }
    caption.visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }

    th {
      text-align: start;
      font-weight: var(--agtc-semantic-typography-label-weight);
      color: var(--agtc-component-table-default-header-text);
      background: var(--agtc-component-table-default-header-background);
      white-space: nowrap;
    }

    th, td {
      padding: var(--agtc-component-table-padding-y-compact) var(--agtc-component-table-padding-x);
      border-bottom: 1px solid var(--agtc-component-table-default-border);
      vertical-align: top;
    }
    :host([density="comfortable"]) th,
    :host([density="comfortable"]) td {
      padding: var(--agtc-component-table-padding-y-comfortable) var(--agtc-component-table-padding-x);
    }

    tbody tr:last-child td { border-bottom: none; }

    /* Row hover (T5) ───────────────────────────────────────────────────────── */
    tbody tr:hover { background: var(--agtc-component-table-default-row-hover); }

    /* Optional zebra striping (T4) ─────────────────────────────────────────── */
    :host([striped]) tbody tr:nth-child(even) { background: var(--agtc-component-table-default-stripe); }
    :host([striped]) tbody tr:nth-child(even):hover { background: var(--agtc-component-table-default-row-hover); }

    /* Optional pinned header (T6) ──────────────────────────────────────────── */
    :host([sticky-header]) thead th {
      position: sticky;
      top: 0;
      z-index: 1;
    }
  `;_col(a){return typeof a=="string"?{label:a,align:"start"}:{label:a.label??"",align:a.align??"start",width:a.width,key:a.key}}_cells(a,t){return Array.isArray(a)?a:t.map(e=>(e.key!=null?a[e.key]:"")??"")}render(){let a=(this.columns||[]).map(e=>this._col(e)),t=(this.rows||[]).map(e=>this._cells(e,a));return l`
      <div class="scroll">
        <table>
          ${this.caption?l`
            <caption class="${this.captionHidden?"visually-hidden":""}">${this.caption}</caption>
          `:""}
          <thead>
            <tr>
              ${a.map(e=>l`
                <th scope="col" style="text-align:${e.align};${e.width?`width:${e.width}`:""}">${e.label}</th>
              `)}
            </tr>
          </thead>
          <tbody>
            ${t.map(e=>l`
              <tr>
                ${a.map((r,d)=>l`
                  <td style="text-align:${r.align}">${e[d]??""}</td>
                `)}
              </tr>
            `)}
          </tbody>
        </table>
      </div>
    `}};customElements.define("agtc-table",q2);var $2=class extends p{static properties={variant:{type:String},padding:{type:String},_hasHeader:{type:Boolean,state:!0},_hasFooter:{type:Boolean,state:!0}};constructor(){super(),this.variant="default",this.padding="md",this._hasHeader=!1,this._hasFooter=!1}_onHeaderSlotChange(a){this._hasHeader=a.target.assignedNodes({flatten:!0}).length>0}_onFooterSlotChange(a){this._hasFooter=a.target.assignedNodes({flatten:!0}).length>0}static styles=f`
    :host {
      display: block;
      /* Typography exposed via CSS custom properties — override via component tokens.
         Defaults match the Product SaaS context (14px/14px/12px).
         In Marketing context (data-context="marketing" on <body>), a page overrides them in
         its own stylesheet with --agtc-component-card-typography-marketing-*. */
      --card-title-size:       var(--agtc-component-card-typography-title-size,        var(--agtc-semantic-typography-label-size));
      --card-title-weight:     var(--agtc-component-card-typography-title-weight,      var(--agtc-semantic-fontWeight-bold));
      --card-title-line-height:var(--agtc-component-card-typography-title-line-height, var(--agtc-semantic-typography-label-bold-line-height));
      --card-body-size:        var(--agtc-component-card-typography-body-size,         var(--agtc-semantic-typography-label-size));
      --card-body-weight:      var(--agtc-component-card-typography-body-weight,       var(--agtc-semantic-typography-label-weight));
      --card-body-line-height: var(--agtc-component-card-typography-body-line-height,  var(--agtc-semantic-typography-body-line-height));
      --card-meta-size:        var(--agtc-component-card-typography-meta-size,         var(--agtc-semantic-typography-detail-size));
      --card-meta-weight:      var(--agtc-component-card-typography-meta-weight,       var(--agtc-semantic-typography-detail-weight));
    }

    /* ── Typography of direct slotted elements ─────────────────────────────── */
    ::slotted(h1),::slotted(h2),::slotted(h3),::slotted(h4),::slotted(h5),::slotted(h6){
      font-size: var(--card-title-size);
      font-weight: var(--card-title-weight);
      line-height: var(--card-title-line-height);
    }
    ::slotted(p){
      font-size: var(--card-body-size);
      font-weight: var(--card-body-weight);
      line-height: var(--card-body-line-height);
    }
    /* Meta / secondary label — <small> is the semantic HTML tag for side notes */
    ::slotted(small){
      font-size: var(--card-meta-size);
      font-weight: var(--card-meta-weight);
    }

    /* ── Base ──────────────────────────────────────────────────────────────── */
    .card {
      border-radius: var(--agtc-component-card-default-radius);
      overflow: hidden;
    }

    /* ── Variant default ───────────────────────────────────────────────────── */
    .card.default {
      background: var(--agtc-component-card-default-background);
      border: 1px solid var(--agtc-component-card-default-border);
    }

    /* ── Variant elevated ──────────────────────────────────────────────────── */
    .card.elevated {
      background: var(--agtc-component-card-elevated-background);
      border: 1px solid var(--agtc-component-card-elevated-border);
      box-shadow: var(--agtc-component-card-elevated-shadow);
    }

    /* ── Variant flat ──────────────────────────────────────────────────────── */
    .card.flat {
      background: var(--agtc-component-card-flat-background);
      border: 1px solid var(--agtc-component-card-flat-border);
    }

    /* ── Padding ───────────────────────────────────────────────────────────── */
    .card.padding-none .header,
    .card.padding-none .body,
    .card.padding-none .footer {
      padding: var(--agtc-component-card-padding-none);
    }
    .card.padding-sm .header,
    .card.padding-sm .body,
    .card.padding-sm .footer {
      padding: var(--agtc-component-card-padding-sm);
    }
    .card.padding-md .header,
    .card.padding-md .body,
    .card.padding-md .footer {
      padding: var(--agtc-component-card-default-padding);
    }
    .card.padding-lg .header,
    .card.padding-lg .body,
    .card.padding-lg .footer {
      padding: var(--agtc-component-card-padding-lg);
    }

    /* ── Sections ──────────────────────────────────────────────────────────── */
    .header {
      border-bottom: 1px solid var(--agtc-component-card-default-border);
    }
    .footer {
      border-top: 1px solid var(--agtc-component-card-default-border);
    }

    /* No separator on flat and elevated */
    .card.elevated .header,
    .card.flat     .header {
      border-bottom-color: var(--agtc-semantic-color-border-default);
    }
    .card.elevated .footer,
    .card.flat     .footer {
      border-top-color: var(--agtc-semantic-color-border-default);
    }

    .header[hidden],
    .footer[hidden] {
      display: none;
    }

    /* Removes the body's padding-bottom when a footer is present, and padding-top
       when a header is present. Avoids double spacing at the separators. */
    .has-header .body { padding-top: 0; }
    .has-footer .body { padding-bottom: 0; }
  `;render(){let a=`padding-${this.padding||"md"}`,t=["card",this.variant||"default",a,this._hasHeader?"has-header":"",this._hasFooter?"has-footer":""].filter(Boolean).join(" ");return l`
      <div class="${t}">
        <div
          class="header"
          ?hidden="${!this._hasHeader}"
        >
          <slot
            name="header"
            @slotchange="${this._onHeaderSlotChange}"
          ></slot>
        </div>

        <div class="body">
          <slot></slot>
        </div>

        <div
          class="footer"
          ?hidden="${!this._hasFooter}"
        >
          <slot
            name="footer"
            @slotchange="${this._onFooterSlotChange}"
          ></slot>
        </div>
      </div>
    `}};customElements.define("agtc-card",$2);var U2=class extends p{static properties={tabs:{type:Array},selected:{type:String},label:{type:String},activation:{type:String}};constructor(){super(),this.tabs=[],this.selected="",this.label="",this.activation="auto"}willUpdate(a){if((a.has("tabs")||a.has("selected"))&&!this.selected&&this.tabs.length){let t=this.tabs.find(e=>!e.href);t&&(this.selected=t.value)}}updated(){this.label||console.warn('[agtc-tabs] label required \u2014 the tablist must be named for AT. Add label="\u2026".')}_select(a){a!==this.selected&&(this.selected=a,this.dispatchEvent(new CustomEvent("change",{detail:{value:a},bubbles:!0,composed:!0})))}_focusTab(a){this.shadowRoot?.querySelector(`[data-idx="${a}"]`)?.focus()}_onKeyDown(a,t){let e=this.tabs.length,r;switch(a.key){case"ArrowRight":r=(t+1)%e;break;case"ArrowLeft":r=(t-1+e)%e;break;case"Home":r=0;break;case"End":r=e-1;break;default:return}a.preventDefault(),this._focusTab(r),this.activation==="auto"&&!this.tabs[r].href&&this._select(this.tabs[r].value)}focus(a){if(!this.isConnected)return;this.isUpdatePending&&this.performUpdate();let t=[...this.renderRoot.querySelectorAll('[role="tab"]')];(t.find(e=>e.ariaSelected==="true")??t[0])?.focus(a)}static styles=f`
    :host { display: block; }

    .tablist-wrapper {
      border-bottom: 1px solid var(--agtc-component-tabs-default-border);
    }

    [role="tablist"] {
      display: flex;
      gap: 0;
      margin: 0;
      padding: 0;
    }

    .tab {
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      padding:
        var(--agtc-component-tabs-default-padding-y)
        var(--agtc-component-tabs-default-padding-x);
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      color: var(--agtc-component-tabs-default-tab-text);
      font-family: inherit;
      font-size: var(--agtc-semantic-typography-label-size);
      font-weight: var(--agtc-semantic-typography-label-weight);
      line-height: 1.4;
      white-space: nowrap;
      cursor: pointer;
      text-decoration: none;
      transition: color .12s, border-color .12s;
    }

    .tab:hover { color: var(--agtc-component-tabs-default-tab-text-hover); }

    /* :visited neutralized — ADR-047 (no-visited-nav) */
    .tab:visited { color: var(--agtc-component-tabs-default-tab-text); }

    .tab[aria-selected="true"] {
      color: var(--agtc-component-tabs-default-tab-text-active);
      font-weight: var(--agtc-semantic-fontWeight-bold);
      border-bottom-color: var(--agtc-component-tabs-default-indicator);
    }

    .tab:focus-visible {
      outline: 2px solid var(--agtc-component-tabs-default-border-focus);
      outline-offset: 2px;
      border-radius: var(--agtc-semantic-radius-control-tight);
    }

    [role="tabpanel"] { padding-top: 16px; }
    [role="tabpanel"][hidden] { display: none; }
  `;render(){let a=this.tabs||[],t=Math.max(a.findIndex(e=>e.value===this.selected),0);return l`
      <div class="tablist-wrapper">
        <div role="tablist" aria-label="${this.label||""}">
          ${a.map((e,r)=>{let d=this.selected===e.value,s=r===t?0:-1;return e.href?l`
                <a
                  role="tab"
                  class="tab"
                  id="tab-${e.value}"
                  href="${e.href}"
                  aria-selected="${d?"true":"false"}"
                  tabindex="${s}"
                  data-idx="${r}"
                  @keydown="${n=>this._onKeyDown(n,r)}"
                >${e.label}</a>
              `:l`
              <button
                role="tab"
                class="tab"
                type="button"
                id="tab-${e.value}"
                aria-selected="${d?"true":"false"}"
                aria-controls="panel-${e.value}"
                tabindex="${s}"
                data-idx="${r}"
                @click="${()=>this._select(e.value)}"
                @keydown="${n=>this._onKeyDown(n,r)}"
              >${e.label}</button>
            `})}
        </div>
      </div>

      ${a.filter(e=>!e.href).map(e=>l`
        <div
          role="tabpanel"
          id="panel-${e.value}"
          aria-labelledby="tab-${e.value}"
          ?hidden="${this.selected!==e.value}"
        >
          <slot name="${e.value}"></slot>
        </div>
      `)}
    `}};customElements.define("agtc-tabs",U2);var O2=class extends p{static properties={language:{type:String},filename:{type:String},copyLabel:{type:String,attribute:"copy-label"},copiedLabel:{type:String,attribute:"copied-label"},_copied:{state:!0}};constructor(){super(),this.copyLabel="Copy",this.copiedLabel="Copied!",this._copied=!1}static styles=f`
    :host {
      display: block;
      margin: var(--agtc-semantic-space-layout-component) 0;
    }

    .block {
      background: var(--agtc-component-code-block-default-background);
      border-radius: var(--agtc-component-code-block-default-radius);
      overflow: hidden;
    }

    /* Header: filename / language + copy button ────────────────────────────── */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--agtc-semantic-space-control-gap);
      padding: var(--agtc-semantic-space-component-padding-sm) var(--agtc-component-code-block-default-padding-x);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .meta {
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-control-gap);
      color: var(--agtc-component-code-block-default-meta-text);
      font-size: var(--agtc-semantic-typography-detail-size);
      min-width: 0;
    }
    .filename {
      font-family: var(--agtc-semantic-typography-mono-family, monospace);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .language {
      text-transform: uppercase;
      letter-spacing: var(--agtc-semantic-typography-letter-spacing-wide, 0.06em);
      font-weight: var(--agtc-semantic-typography-label-weight, 500);
      flex-shrink: 0;
    }

    .copy {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: var(--agtc-semantic-space-component-padding-xs);
      background: var(--agtc-component-code-block-default-copy-background);
      color: var(--agtc-component-code-block-default-copy-text);
      border: none;
      border-radius: var(--agtc-semantic-radius-control);
      padding: var(--agtc-semantic-space-component-padding-xs) 10px;
      font-family: inherit;
      font-size: var(--agtc-semantic-typography-detail-size);
      cursor: pointer;
    }
    .copy:hover {
      background: var(--agtc-component-code-block-default-copy-background-hover);
    }
    .copy:focus-visible {
      outline: 2px solid var(--agtc-component-code-block-default-border-focus);
      outline-offset: 2px;
    }

    pre {
      margin: 0;
      padding: var(--agtc-component-code-block-default-padding-y) var(--agtc-component-code-block-default-padding-x);
      overflow-x: auto;
    }
    ::slotted(code),
    code {
      color: var(--agtc-component-code-block-default-text);
      font-family: var(--agtc-semantic-typography-mono-family, monospace);
      font-size: var(--agtc-component-code-block-default-font-size);
      line-height: var(--agtc-semantic-typography-detail-line-height, 1.6);
      background: none;
      white-space: pre;
    }

    .visually-hidden {
      position: absolute;
      width: 1px; height: 1px;
      padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0 0 0 0);
      white-space: nowrap; border: 0;
    }
  `;async _copy(){let a=(this.textContent||"").replace(/^\n+|\n+$/g,"");try{await navigator.clipboard.writeText(a)}catch{console.warn("[agtc-code-block] clipboard unavailable (insecure context?)");return}this._copied=!0,setTimeout(()=>{this._copied=!1},1600)}render(){let a=`${this.copyLabel}${this.language?` (${this.language})`:""}`;return l`
      <div class="block">
        <div class="header">
          <span class="meta">
            ${this.filename?l`<span class="filename">${this.filename}</span>`:""}
            ${this.language?l`<span class="language">${this.language}</span>`:""}
          </span>
          <button class="copy" type="button" aria-label="${a}" @click="${this._copy}">
            ${this._copied?this.copiedLabel:this.copyLabel}
          </button>
        </div>
        <pre><code><slot></slot></code></pre>
      </div>
      <span class="visually-hidden" role="status" aria-live="polite">
        ${this._copied?this.copiedLabel:""}
      </span>
    `}};customElements.define("agtc-code-block",O2);var RC=["tokens","components","foundations","decisions","agents","guidelines","pipelines"],E2=class extends p{static properties={items:{type:Array},current:{type:String},navLabel:{type:String,attribute:"nav-label"},_lang:{type:String,state:!0}};constructor(){super(),this.items=[],this.current="",this.navLabel="Main navigation",this._lang="fr",this._observer=null}connectedCallback(){super.connectedCallback(),!this.current&&typeof window<"u"&&(this.current=window.location.pathname),typeof document<"u"&&(this._lang=document.documentElement.dataset.lang||"fr",this._observer=new MutationObserver(()=>{this._lang=document.documentElement.dataset.lang||"fr"}),this._observer.observe(document.documentElement,{attributes:!0,attributeFilter:["data-lang"]}))}disconnectedCallback(){super.disconnectedCallback(),this._observer&&(this._observer.disconnect(),this._observer=null)}_label(a){return this._lang==="en"?a.labelEn||a.label||"":a.labelFr||a.label||""}_isActive(a){let t=this.current,e=a.replace(/^(\.\.\/)+/,"/").split("/").filter(Boolean);a.endsWith("/")&&e.push("index.html");let r=e[e.length-1]||"",d=e.length>1?e[e.length-2]:"";return d&&RC.includes(d)?t.includes("/"+d+"/"):r==="index.html"&&d?t.endsWith("/"+d+"/")||t.endsWith("/"+d+"/index.html"):r==="index.html"&&!d?t==="/"||t.endsWith("/index.html")&&RC.every(s=>!t.includes("/"+s+"/")):r?t.endsWith("/"+r):!1}static styles=f`
    :host {
      display: contents;
    }

    nav {
      display: flex;
      align-items: stretch;
      align-self: stretch;
      gap: 0;
      margin-left: auto;
    }

    /* ── Tab links (cross-page links) ── */
    a {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: var(--agtc-component-top-nav-tab-color);
      font-size: var(--agtc-component-top-nav-tab-font-size);
      font-weight: var(--agtc-component-top-nav-tab-font-weight);
      padding: 0 var(--agtc-component-top-nav-tab-padding-x);
      border-radius: 0;
      border-bottom: var(--agtc-component-top-nav-tab-indicator-width) solid transparent;
      white-space: nowrap;
      transition: background .12s, color .12s, border-color .12s;
      -webkit-font-smoothing: antialiased;
    }

    /* :visited neutralized — ADR-047. Literal value for Safari (ADR-059). */
    a:visited { color: var(--agtc-component-top-nav-tab-color); }

    a:hover {
      background: var(--agtc-component-top-nav-tab-background-hover);
      color: var(--agtc-component-top-nav-tab-color-hover);
    }

    a:active {
      background: var(--agtc-component-top-nav-tab-background-hover);
      color: var(--agtc-component-top-nav-tab-color-hover);
    }

    a:focus-visible {
      outline: 2px solid var(--agtc-component-top-nav-tab-focus-ring);
      outline-offset: 2px;
    }

    /* Active page — border-bottom indicator, no filled background */
    a[aria-current="page"] {
      background: transparent;
      color: var(--agtc-component-top-nav-tab-color-active);
      font-weight: var(--agtc-component-top-nav-tab-font-weight-active);
      border-bottom-color: var(--agtc-component-top-nav-tab-indicator-color);
    }

    /* ── CTA button — breaks out of the tab pattern ── */
    a.cta {
      height: auto;
      align-self: center;
      padding: var(--agtc-component-top-nav-cta-padding-y) var(--agtc-component-top-nav-cta-padding-x);
      border-radius: var(--agtc-component-top-nav-cta-radius);
      border-bottom: none;
      background: var(--agtc-component-top-nav-cta-background);
      color: var(--agtc-component-top-nav-cta-color);
      font-weight: var(--agtc-component-top-nav-tab-font-weight);
      margin-left: var(--agtc-component-top-nav-cta-gap);
    }

    a.cta:visited { color: var(--agtc-component-top-nav-cta-color); }

    a.cta:hover,
    a.cta:active {
      background: var(--agtc-component-top-nav-cta-background-hover);
      color: var(--agtc-component-top-nav-cta-color);
    }

    /* The CTA carries no tab indicator even when it is "active" */
    a.cta[aria-current="page"] {
      background: var(--agtc-component-top-nav-cta-background);
      border-bottom: none;
    }

    /* ── Mobile: vertical drawer ──────────────────────────── */
    @media (max-width: 768px) {
      nav {
        display: none;
        position: fixed;
        top: var(--agtc-header-height, 64px);
        left: 0;
        right: 0;
        flex-direction: column;
        background: var(--agtc-semantic-color-background-surface-raised);
        border-bottom: 1px solid var(--agtc-semantic-color-border-default);
        padding: var(--agtc-semantic-space-component-padding-sm) 0;
        z-index: 99;
        box-shadow: var(--agtc-semantic-shadow-raised);
        margin-left: 0;
        align-self: auto;
      }

      /* Opened via the .open class on the host */
      :host(.open) nav {
        display: flex;
      }

      a {
        padding: var(--agtc-semantic-space-component-padding-md) 24px;
        border-bottom: none;
        border-radius: 0;
        font-size: var(--agtc-semantic-typography-label-size);
      }

      a[aria-current="page"] {
        border-bottom: none;
        border-left: 3px solid var(--agtc-component-top-nav-tab-indicator-color);
        padding-left: 21px;
        border-bottom-color: transparent;
      }

      a.cta {
        height: auto;
        align-self: unset;
        margin: var(--agtc-semantic-space-component-padding-xs) 16px;
        border-radius: var(--agtc-semantic-radius-control);
        border-bottom: none;
        padding: var(--agtc-semantic-space-component-padding-md) var(--agtc-semantic-space-component-padding-lg);
      }
    }
  `;render(){return l`
      <nav part="nav" aria-label="${this.navLabel}">
        ${this.items.map(a=>{let t=this._isActive(a.href);return l`<a
            href="${a.href}"
            class="${a.cta?"cta":""}"
            aria-current="${t?"page":u}"
          >${this._label(a)}</a>`})}
      </nav>
    `}};customElements.define("agtc-top-nav",E2);var I2=class extends p{static properties={heading:{type:String},headingLevel:{type:Number,attribute:"heading-level"},variant:{type:String}};constructor(){super(),this.heading="",this.headingLevel=3,this.variant="default"}static styles=f`
    :host {
      display: flex;
      flex-direction: column;
      position: relative;
      padding: 1.5rem;
      background: var(--agtc-semantic-color-background-overlay-dark);
      backdrop-filter: blur(18px);
      border: 1px solid var(--agtc-semantic-color-border-overlay-dark);
      overflow: hidden;
      min-height: 200px;
    }

    :host::after {
      content: "";
      position: absolute;
      inset: auto 0 0;
      height: 3px;
      background: var(--agtc-semantic-color-action-primary);
      transform: scaleX(0.16);
      transform-origin: left;
      transition: transform .28s ease;
    }

    :host([variant="marketing"])::after {
      background: linear-gradient(
        90deg,
        var(--agtc-semantic-color-action-primary),
        var(--agtc-semantic-color-brand-accent)
      );
    }

    :host(:hover)::after,
    :host(:focus-within)::after {
      transform: scaleX(1);
    }

    /* P7 — prefers-reduced-motion: border always visible, transition disabled */
    @media (prefers-reduced-motion: reduce) {
      :host::after {
        transform: scaleX(1);
        transition: none;
      }
    }

    .icon-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      color: var(--agtc-semantic-color-action-primary);
      margin-bottom: var(--agtc-semantic-space-component-padding-lg, 16px);
      flex-shrink: 0;
    }

    ::slotted([slot="icon"]) {
      width: 1.25rem;
      height: 1.25rem;
    }

    .heading {
      font-size: .95rem;
      font-weight: 700;
      color: var(--agtc-semantic-color-text-on-dark);
      margin: 0 0 .5rem;
      line-height: 1.3;
    }

    .body {
      font-size: .875rem;
      color: var(--agtc-semantic-color-text-on-dark-secondary);
      line-height: 1.6;
      flex: 1;
    }
  `;_renderHeading(){let a=Math.min(Math.max(this.headingLevel,1),6);return l`<div class="heading" role="heading" aria-level="${a}">${this.heading}</div>`}render(){let a=this.querySelector('[slot="icon"]')!==null;return l`
      ${a?l`<div class="icon-wrap"><slot name="icon"></slot></div>`:""}
      ${this._renderHeading()}
      <div class="body"><slot></slot></div>
    `}};customElements.define("agtc-feature-card",I2);})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lucide/dist/esm/icons/a-arrow-down.mjs:
lucide/dist/esm/icons/a-arrow-up.mjs:
lucide/dist/esm/icons/a-large-small.mjs:
lucide/dist/esm/icons/accessibility.mjs:
lucide/dist/esm/icons/activity.mjs:
lucide/dist/esm/icons/air-vent.mjs:
lucide/dist/esm/icons/airplay.mjs:
lucide/dist/esm/icons/alarm-clock-check.mjs:
lucide/dist/esm/icons/alarm-clock-minus.mjs:
lucide/dist/esm/icons/alarm-clock-plus.mjs:
lucide/dist/esm/icons/alarm-clock-off.mjs:
lucide/dist/esm/icons/alarm-clock.mjs:
lucide/dist/esm/icons/alarm-smoke.mjs:
lucide/dist/esm/icons/album.mjs:
lucide/dist/esm/icons/align-center-horizontal.mjs:
lucide/dist/esm/icons/align-center-vertical.mjs:
lucide/dist/esm/icons/align-end-horizontal.mjs:
lucide/dist/esm/icons/align-end-vertical.mjs:
lucide/dist/esm/icons/align-horizontal-distribute-center.mjs:
lucide/dist/esm/icons/align-horizontal-distribute-end.mjs:
lucide/dist/esm/icons/align-horizontal-distribute-start.mjs:
lucide/dist/esm/icons/align-horizontal-justify-center.mjs:
lucide/dist/esm/icons/align-horizontal-justify-end.mjs:
lucide/dist/esm/icons/align-horizontal-justify-start.mjs:
lucide/dist/esm/icons/align-horizontal-space-between.mjs:
lucide/dist/esm/icons/align-horizontal-space-around.mjs:
lucide/dist/esm/icons/align-start-vertical.mjs:
lucide/dist/esm/icons/align-start-horizontal.mjs:
lucide/dist/esm/icons/align-vertical-distribute-center.mjs:
lucide/dist/esm/icons/align-vertical-distribute-end.mjs:
lucide/dist/esm/icons/align-vertical-distribute-start.mjs:
lucide/dist/esm/icons/align-vertical-justify-center.mjs:
lucide/dist/esm/icons/align-vertical-justify-end.mjs:
lucide/dist/esm/icons/align-vertical-justify-start.mjs:
lucide/dist/esm/icons/align-vertical-space-around.mjs:
lucide/dist/esm/icons/align-vertical-space-between.mjs:
lucide/dist/esm/icons/ampersand.mjs:
lucide/dist/esm/icons/ambulance.mjs:
lucide/dist/esm/icons/ampersands.mjs:
lucide/dist/esm/icons/amphora.mjs:
lucide/dist/esm/icons/anchor.mjs:
lucide/dist/esm/icons/angry.mjs:
lucide/dist/esm/icons/annoyed.mjs:
lucide/dist/esm/icons/antenna.mjs:
lucide/dist/esm/icons/anvil.mjs:
lucide/dist/esm/icons/aperture.mjs:
lucide/dist/esm/icons/app-window-mac.mjs:
lucide/dist/esm/icons/app-window.mjs:
lucide/dist/esm/icons/apple.mjs:
lucide/dist/esm/icons/archive-restore.mjs:
lucide/dist/esm/icons/archive-x.mjs:
lucide/dist/esm/icons/archive.mjs:
lucide/dist/esm/icons/armchair.mjs:
lucide/dist/esm/icons/arrow-big-down-dash.mjs:
lucide/dist/esm/icons/arrow-big-down.mjs:
lucide/dist/esm/icons/arrow-big-left-dash.mjs:
lucide/dist/esm/icons/arrow-big-left.mjs:
lucide/dist/esm/icons/arrow-big-right-dash.mjs:
lucide/dist/esm/icons/arrow-big-right.mjs:
lucide/dist/esm/icons/arrow-big-up-dash.mjs:
lucide/dist/esm/icons/arrow-big-up.mjs:
lucide/dist/esm/icons/arrow-down-0-1.mjs:
lucide/dist/esm/icons/arrow-down-1-0.mjs:
lucide/dist/esm/icons/arrow-down-a-z.mjs:
lucide/dist/esm/icons/arrow-down-from-line.mjs:
lucide/dist/esm/icons/arrow-down-left.mjs:
lucide/dist/esm/icons/arrow-down-narrow-wide.mjs:
lucide/dist/esm/icons/arrow-down-to-dot.mjs:
lucide/dist/esm/icons/arrow-down-right.mjs:
lucide/dist/esm/icons/arrow-down-to-line.mjs:
lucide/dist/esm/icons/arrow-down-up.mjs:
lucide/dist/esm/icons/arrow-down-wide-narrow.mjs:
lucide/dist/esm/icons/arrow-down-z-a.mjs:
lucide/dist/esm/icons/arrow-down.mjs:
lucide/dist/esm/icons/arrow-left-from-line.mjs:
lucide/dist/esm/icons/arrow-left-right.mjs:
lucide/dist/esm/icons/arrow-left-to-line.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-right-from-line.mjs:
lucide/dist/esm/icons/arrow-right-left.mjs:
lucide/dist/esm/icons/arrow-right-to-line.mjs:
lucide/dist/esm/icons/arrow-up-0-1.mjs:
lucide/dist/esm/icons/arrow-up-1-0.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/arrow-up-a-z.mjs:
lucide/dist/esm/icons/arrow-up-down.mjs:
lucide/dist/esm/icons/arrow-up-from-dot.mjs:
lucide/dist/esm/icons/arrow-up-from-line.mjs:
lucide/dist/esm/icons/arrow-up-left.mjs:
lucide/dist/esm/icons/arrow-up-narrow-wide.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/arrow-up-to-line.mjs:
lucide/dist/esm/icons/arrow-up-wide-narrow.mjs:
lucide/dist/esm/icons/arrow-up-z-a.mjs:
lucide/dist/esm/icons/arrow-up.mjs:
lucide/dist/esm/icons/arrows-up-from-line.mjs:
lucide/dist/esm/icons/asterisk.mjs:
lucide/dist/esm/icons/astroid.mjs:
lucide/dist/esm/icons/at-sign.mjs:
lucide/dist/esm/icons/audio-lines.mjs:
lucide/dist/esm/icons/audio-waveform.mjs:
lucide/dist/esm/icons/atom.mjs:
lucide/dist/esm/icons/award.mjs:
lucide/dist/esm/icons/axe.mjs:
lucide/dist/esm/icons/axis-3d.mjs:
lucide/dist/esm/icons/baby.mjs:
lucide/dist/esm/icons/backpack.mjs:
lucide/dist/esm/icons/badge-cent.mjs:
lucide/dist/esm/icons/badge-alert.mjs:
lucide/dist/esm/icons/badge-check.mjs:
lucide/dist/esm/icons/badge-dollar-sign.mjs:
lucide/dist/esm/icons/badge-euro.mjs:
lucide/dist/esm/icons/badge-indian-rupee.mjs:
lucide/dist/esm/icons/badge-info.mjs:
lucide/dist/esm/icons/badge-japanese-yen.mjs:
lucide/dist/esm/icons/badge-minus.mjs:
lucide/dist/esm/icons/badge-percent.mjs:
lucide/dist/esm/icons/badge-plus.mjs:
lucide/dist/esm/icons/badge-pound-sterling.mjs:
lucide/dist/esm/icons/badge-question-mark.mjs:
lucide/dist/esm/icons/badge-russian-ruble.mjs:
lucide/dist/esm/icons/badge-swiss-franc.mjs:
lucide/dist/esm/icons/badge-turkish-lira.mjs:
lucide/dist/esm/icons/badge-x.mjs:
lucide/dist/esm/icons/badge.mjs:
lucide/dist/esm/icons/baggage-claim.mjs:
lucide/dist/esm/icons/balloon.mjs:
lucide/dist/esm/icons/ban.mjs:
lucide/dist/esm/icons/banana.mjs:
lucide/dist/esm/icons/bandage.mjs:
lucide/dist/esm/icons/banknote-arrow-down.mjs:
lucide/dist/esm/icons/banknote-arrow-up.mjs:
lucide/dist/esm/icons/banknote-x.mjs:
lucide/dist/esm/icons/banknote.mjs:
lucide/dist/esm/icons/barcode.mjs:
lucide/dist/esm/icons/barrel.mjs:
lucide/dist/esm/icons/baseline.mjs:
lucide/dist/esm/icons/bath.mjs:
lucide/dist/esm/icons/battery-full.mjs:
lucide/dist/esm/icons/battery-charging.mjs:
lucide/dist/esm/icons/battery-low.mjs:
lucide/dist/esm/icons/battery-medium.mjs:
lucide/dist/esm/icons/battery-plus.mjs:
lucide/dist/esm/icons/battery-warning.mjs:
lucide/dist/esm/icons/battery.mjs:
lucide/dist/esm/icons/beaker.mjs:
lucide/dist/esm/icons/bean-off.mjs:
lucide/dist/esm/icons/bean.mjs:
lucide/dist/esm/icons/bed-single.mjs:
lucide/dist/esm/icons/bed-double.mjs:
lucide/dist/esm/icons/bed.mjs:
lucide/dist/esm/icons/beef.mjs:
lucide/dist/esm/icons/beer-off.mjs:
lucide/dist/esm/icons/beef-off.mjs:
lucide/dist/esm/icons/beer.mjs:
lucide/dist/esm/icons/bell-check.mjs:
lucide/dist/esm/icons/bell-dot.mjs:
lucide/dist/esm/icons/bell-electric.mjs:
lucide/dist/esm/icons/bell-minus.mjs:
lucide/dist/esm/icons/bell-off.mjs:
lucide/dist/esm/icons/bell-plus.mjs:
lucide/dist/esm/icons/bell-ring.mjs:
lucide/dist/esm/icons/bell.mjs:
lucide/dist/esm/icons/between-horizontal-end.mjs:
lucide/dist/esm/icons/between-horizontal-start.mjs:
lucide/dist/esm/icons/between-vertical-end.mjs:
lucide/dist/esm/icons/biceps-flexed.mjs:
lucide/dist/esm/icons/bike.mjs:
lucide/dist/esm/icons/between-vertical-start.mjs:
lucide/dist/esm/icons/binary.mjs:
lucide/dist/esm/icons/binoculars.mjs:
lucide/dist/esm/icons/biohazard.mjs:
lucide/dist/esm/icons/bird.mjs:
lucide/dist/esm/icons/birdhouse.mjs:
lucide/dist/esm/icons/bitcoin.mjs:
lucide/dist/esm/icons/blend.mjs:
lucide/dist/esm/icons/blender.mjs:
lucide/dist/esm/icons/blinds.mjs:
lucide/dist/esm/icons/blocks.mjs:
lucide/dist/esm/icons/bluetooth-connected.mjs:
lucide/dist/esm/icons/bluetooth-off.mjs:
lucide/dist/esm/icons/bluetooth.mjs:
lucide/dist/esm/icons/bluetooth-searching.mjs:
lucide/dist/esm/icons/bold.mjs:
lucide/dist/esm/icons/bolt.mjs:
lucide/dist/esm/icons/bomb.mjs:
lucide/dist/esm/icons/book-a.mjs:
lucide/dist/esm/icons/bone.mjs:
lucide/dist/esm/icons/book-alert.mjs:
lucide/dist/esm/icons/book-audio.mjs:
lucide/dist/esm/icons/book-check.mjs:
lucide/dist/esm/icons/book-copy.mjs:
lucide/dist/esm/icons/book-dashed.mjs:
lucide/dist/esm/icons/book-down.mjs:
lucide/dist/esm/icons/book-headphones.mjs:
lucide/dist/esm/icons/book-image.mjs:
lucide/dist/esm/icons/book-heart.mjs:
lucide/dist/esm/icons/book-key.mjs:
lucide/dist/esm/icons/book-lock.mjs:
lucide/dist/esm/icons/book-marked.mjs:
lucide/dist/esm/icons/book-minus.mjs:
lucide/dist/esm/icons/book-open-check.mjs:
lucide/dist/esm/icons/book-open-text.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/book-plus.mjs:
lucide/dist/esm/icons/book-search.mjs:
lucide/dist/esm/icons/book-text.mjs:
lucide/dist/esm/icons/book-type.mjs:
lucide/dist/esm/icons/book-up-2.mjs:
lucide/dist/esm/icons/book-up.mjs:
lucide/dist/esm/icons/book-user.mjs:
lucide/dist/esm/icons/book-x.mjs:
lucide/dist/esm/icons/bookmark-check.mjs:
lucide/dist/esm/icons/book.mjs:
lucide/dist/esm/icons/bookmark-minus.mjs:
lucide/dist/esm/icons/bookmark-off.mjs:
lucide/dist/esm/icons/bookmark-plus.mjs:
lucide/dist/esm/icons/bookmark-x.mjs:
lucide/dist/esm/icons/bookmark.mjs:
lucide/dist/esm/icons/boom-box.mjs:
lucide/dist/esm/icons/bot-message-square.mjs:
lucide/dist/esm/icons/bot-off.mjs:
lucide/dist/esm/icons/bot.mjs:
lucide/dist/esm/icons/bottle-wine.mjs:
lucide/dist/esm/icons/bow-arrow.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/boxes.mjs:
lucide/dist/esm/icons/braces.mjs:
lucide/dist/esm/icons/brackets.mjs:
lucide/dist/esm/icons/brain-circuit.mjs:
lucide/dist/esm/icons/brain.mjs:
lucide/dist/esm/icons/brain-cog.mjs:
lucide/dist/esm/icons/brick-wall-fire.mjs:
lucide/dist/esm/icons/brick-wall-shield.mjs:
lucide/dist/esm/icons/brick-wall.mjs:
lucide/dist/esm/icons/briefcase-conveyor-belt.mjs:
lucide/dist/esm/icons/briefcase-business.mjs:
lucide/dist/esm/icons/briefcase-medical.mjs:
lucide/dist/esm/icons/briefcase.mjs:
lucide/dist/esm/icons/bring-to-front.mjs:
lucide/dist/esm/icons/broccoli.mjs:
lucide/dist/esm/icons/brush-cleaning.mjs:
lucide/dist/esm/icons/brush.mjs:
lucide/dist/esm/icons/bubbles.mjs:
lucide/dist/esm/icons/bug-off.mjs:
lucide/dist/esm/icons/bug-play.mjs:
lucide/dist/esm/icons/building-2.mjs:
lucide/dist/esm/icons/bug.mjs:
lucide/dist/esm/icons/building.mjs:
lucide/dist/esm/icons/bus-front.mjs:
lucide/dist/esm/icons/cable-car.mjs:
lucide/dist/esm/icons/cable.mjs:
lucide/dist/esm/icons/bus.mjs:
lucide/dist/esm/icons/cake-slice.mjs:
lucide/dist/esm/icons/cake.mjs:
lucide/dist/esm/icons/calculator.mjs:
lucide/dist/esm/icons/calendar-1.mjs:
lucide/dist/esm/icons/calendar-arrow-down.mjs:
lucide/dist/esm/icons/calendar-arrow-up.mjs:
lucide/dist/esm/icons/calendar-check-2.mjs:
lucide/dist/esm/icons/calendar-check.mjs:
lucide/dist/esm/icons/calendar-cog.mjs:
lucide/dist/esm/icons/calendar-clock.mjs:
lucide/dist/esm/icons/calendar-days.mjs:
lucide/dist/esm/icons/calendar-fold.mjs:
lucide/dist/esm/icons/calendar-heart.mjs:
lucide/dist/esm/icons/calendar-minus-2.mjs:
lucide/dist/esm/icons/calendar-minus.mjs:
lucide/dist/esm/icons/calendar-off.mjs:
lucide/dist/esm/icons/calendar-plus-2.mjs:
lucide/dist/esm/icons/calendar-plus.mjs:
lucide/dist/esm/icons/calendar-search.mjs:
lucide/dist/esm/icons/calendar-range.mjs:
lucide/dist/esm/icons/calendar-sync.mjs:
lucide/dist/esm/icons/calendar-x-2.mjs:
lucide/dist/esm/icons/calendar-x.mjs:
lucide/dist/esm/icons/calendar.mjs:
lucide/dist/esm/icons/camera-off.mjs:
lucide/dist/esm/icons/calendars.mjs:
lucide/dist/esm/icons/camera.mjs:
lucide/dist/esm/icons/candy-cane.mjs:
lucide/dist/esm/icons/candy-off.mjs:
lucide/dist/esm/icons/candy.mjs:
lucide/dist/esm/icons/cannabis-off.mjs:
lucide/dist/esm/icons/cannabis.mjs:
lucide/dist/esm/icons/captions-off.mjs:
lucide/dist/esm/icons/captions.mjs:
lucide/dist/esm/icons/car-front.mjs:
lucide/dist/esm/icons/car.mjs:
lucide/dist/esm/icons/car-taxi-front.mjs:
lucide/dist/esm/icons/caravan.mjs:
lucide/dist/esm/icons/card-sim.mjs:
lucide/dist/esm/icons/carrot.mjs:
lucide/dist/esm/icons/case-lower.mjs:
lucide/dist/esm/icons/case-sensitive.mjs:
lucide/dist/esm/icons/case-upper.mjs:
lucide/dist/esm/icons/cast.mjs:
lucide/dist/esm/icons/castle.mjs:
lucide/dist/esm/icons/cassette-tape.mjs:
lucide/dist/esm/icons/cat.mjs:
lucide/dist/esm/icons/cctv-off.mjs:
lucide/dist/esm/icons/cctv.mjs:
lucide/dist/esm/icons/chart-area.mjs:
lucide/dist/esm/icons/chart-bar-decreasing.mjs:
lucide/dist/esm/icons/chart-bar-big.mjs:
lucide/dist/esm/icons/chart-bar-increasing.mjs:
lucide/dist/esm/icons/chart-bar-stacked.mjs:
lucide/dist/esm/icons/chart-bar.mjs:
lucide/dist/esm/icons/chart-candlestick.mjs:
lucide/dist/esm/icons/chart-column-big.mjs:
lucide/dist/esm/icons/chart-column-increasing.mjs:
lucide/dist/esm/icons/chart-column-decreasing.mjs:
lucide/dist/esm/icons/chart-column-stacked.mjs:
lucide/dist/esm/icons/chart-column.mjs:
lucide/dist/esm/icons/chart-gantt.mjs:
lucide/dist/esm/icons/chart-line.mjs:
lucide/dist/esm/icons/chart-network.mjs:
lucide/dist/esm/icons/chart-no-axes-column-decreasing.mjs:
lucide/dist/esm/icons/chart-no-axes-column-increasing.mjs:
lucide/dist/esm/icons/chart-no-axes-column.mjs:
lucide/dist/esm/icons/chart-no-axes-combined.mjs:
lucide/dist/esm/icons/chart-no-axes-gantt.mjs:
lucide/dist/esm/icons/chart-pie.mjs:
lucide/dist/esm/icons/chart-scatter.mjs:
lucide/dist/esm/icons/chart-spline.mjs:
lucide/dist/esm/icons/check-check.mjs:
lucide/dist/esm/icons/check-line.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/cherry.mjs:
lucide/dist/esm/icons/chef-hat.mjs:
lucide/dist/esm/icons/chess-bishop.mjs:
lucide/dist/esm/icons/chess-king.mjs:
lucide/dist/esm/icons/chess-pawn.mjs:
lucide/dist/esm/icons/chess-queen.mjs:
lucide/dist/esm/icons/chess-knight.mjs:
lucide/dist/esm/icons/chess-rook.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-first.mjs:
lucide/dist/esm/icons/chevron-last.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/chevron-up.mjs:
lucide/dist/esm/icons/chevrons-down.mjs:
lucide/dist/esm/icons/chevrons-down-up.mjs:
lucide/dist/esm/icons/chevrons-left-right-ellipsis.mjs:
lucide/dist/esm/icons/chevrons-left-right.mjs:
lucide/dist/esm/icons/chevrons-left.mjs:
lucide/dist/esm/icons/chevrons-right-left.mjs:
lucide/dist/esm/icons/chevrons-up-down.mjs:
lucide/dist/esm/icons/chevrons-right.mjs:
lucide/dist/esm/icons/chevrons-up.mjs:
lucide/dist/esm/icons/church.mjs:
lucide/dist/esm/icons/cigarette-off.mjs:
lucide/dist/esm/icons/cigarette.mjs:
lucide/dist/esm/icons/circle-alert.mjs:
lucide/dist/esm/icons/circle-arrow-down.mjs:
lucide/dist/esm/icons/circle-arrow-left.mjs:
lucide/dist/esm/icons/circle-arrow-out-down-left.mjs:
lucide/dist/esm/icons/circle-arrow-out-up-left.mjs:
lucide/dist/esm/icons/circle-arrow-out-down-right.mjs:
lucide/dist/esm/icons/circle-arrow-out-up-right.mjs:
lucide/dist/esm/icons/circle-arrow-right.mjs:
lucide/dist/esm/icons/circle-arrow-up.mjs:
lucide/dist/esm/icons/circle-check-big.mjs:
lucide/dist/esm/icons/circle-check.mjs:
lucide/dist/esm/icons/circle-chevron-down.mjs:
lucide/dist/esm/icons/circle-chevron-left.mjs:
lucide/dist/esm/icons/circle-chevron-right.mjs:
lucide/dist/esm/icons/circle-chevron-up.mjs:
lucide/dist/esm/icons/circle-dashed.mjs:
lucide/dist/esm/icons/circle-divide.mjs:
lucide/dist/esm/icons/circle-dollar-sign.mjs:
lucide/dist/esm/icons/circle-dot-dashed.mjs:
lucide/dist/esm/icons/circle-dot.mjs:
lucide/dist/esm/icons/circle-ellipsis.mjs:
lucide/dist/esm/icons/circle-equal.mjs:
lucide/dist/esm/icons/circle-fading-arrow-up.mjs:
lucide/dist/esm/icons/circle-fading-plus.mjs:
lucide/dist/esm/icons/circle-gauge.mjs:
lucide/dist/esm/icons/circle-minus.mjs:
lucide/dist/esm/icons/circle-parking-off.mjs:
lucide/dist/esm/icons/circle-off.mjs:
lucide/dist/esm/icons/circle-parking.mjs:
lucide/dist/esm/icons/circle-pause.mjs:
lucide/dist/esm/icons/circle-percent.mjs:
lucide/dist/esm/icons/circle-pile.mjs:
lucide/dist/esm/icons/circle-play.mjs:
lucide/dist/esm/icons/circle-plus.mjs:
lucide/dist/esm/icons/circle-pound-sterling.mjs:
lucide/dist/esm/icons/circle-power.mjs:
lucide/dist/esm/icons/circle-question-mark.mjs:
lucide/dist/esm/icons/circle-slash-2.mjs:
lucide/dist/esm/icons/circle-small.mjs:
lucide/dist/esm/icons/circle-slash.mjs:
lucide/dist/esm/icons/circle-star.mjs:
lucide/dist/esm/icons/circle-user-round.mjs:
lucide/dist/esm/icons/circle-stop.mjs:
lucide/dist/esm/icons/circle-x.mjs:
lucide/dist/esm/icons/circle-user.mjs:
lucide/dist/esm/icons/circle.mjs:
lucide/dist/esm/icons/circuit-board.mjs:
lucide/dist/esm/icons/citrus.mjs:
lucide/dist/esm/icons/clipboard-check.mjs:
lucide/dist/esm/icons/clapperboard.mjs:
lucide/dist/esm/icons/clipboard-clock.mjs:
lucide/dist/esm/icons/clipboard-list.mjs:
lucide/dist/esm/icons/clipboard-copy.mjs:
lucide/dist/esm/icons/clipboard-minus.mjs:
lucide/dist/esm/icons/clipboard-paste.mjs:
lucide/dist/esm/icons/clipboard-pen-line.mjs:
lucide/dist/esm/icons/clipboard-pen.mjs:
lucide/dist/esm/icons/clipboard-plus.mjs:
lucide/dist/esm/icons/clipboard-type.mjs:
lucide/dist/esm/icons/clipboard-x.mjs:
lucide/dist/esm/icons/clipboard.mjs:
lucide/dist/esm/icons/clock-1.mjs:
lucide/dist/esm/icons/clock-10.mjs:
lucide/dist/esm/icons/clock-11.mjs:
lucide/dist/esm/icons/clock-12.mjs:
lucide/dist/esm/icons/clock-3.mjs:
lucide/dist/esm/icons/clock-4.mjs:
lucide/dist/esm/icons/clock-2.mjs:
lucide/dist/esm/icons/clock-5.mjs:
lucide/dist/esm/icons/clock-6.mjs:
lucide/dist/esm/icons/clock-7.mjs:
lucide/dist/esm/icons/clock-8.mjs:
lucide/dist/esm/icons/clock-9.mjs:
lucide/dist/esm/icons/clock-alert.mjs:
lucide/dist/esm/icons/clock-arrow-up.mjs:
lucide/dist/esm/icons/clock-arrow-down.mjs:
lucide/dist/esm/icons/clock-check.mjs:
lucide/dist/esm/icons/clock-fading.mjs:
lucide/dist/esm/icons/clock-plus.mjs:
lucide/dist/esm/icons/clock.mjs:
lucide/dist/esm/icons/closed-caption.mjs:
lucide/dist/esm/icons/cloud-alert.mjs:
lucide/dist/esm/icons/cloud-backup.mjs:
lucide/dist/esm/icons/cloud-cog.mjs:
lucide/dist/esm/icons/cloud-check.mjs:
lucide/dist/esm/icons/cloud-download.mjs:
lucide/dist/esm/icons/cloud-drizzle.mjs:
lucide/dist/esm/icons/cloud-fog.mjs:
lucide/dist/esm/icons/cloud-hail.mjs:
lucide/dist/esm/icons/cloud-lightning.mjs:
lucide/dist/esm/icons/cloud-moon-rain.mjs:
lucide/dist/esm/icons/cloud-moon.mjs:
lucide/dist/esm/icons/cloud-off.mjs:
lucide/dist/esm/icons/cloud-rain-wind.mjs:
lucide/dist/esm/icons/cloud-rain.mjs:
lucide/dist/esm/icons/cloud-snow.mjs:
lucide/dist/esm/icons/cloud-sun-rain.mjs:
lucide/dist/esm/icons/cloud-sun.mjs:
lucide/dist/esm/icons/cloud-sync.mjs:
lucide/dist/esm/icons/cloud-upload.mjs:
lucide/dist/esm/icons/cloud.mjs:
lucide/dist/esm/icons/cloudy.mjs:
lucide/dist/esm/icons/clover.mjs:
lucide/dist/esm/icons/club.mjs:
lucide/dist/esm/icons/code-xml.mjs:
lucide/dist/esm/icons/code.mjs:
lucide/dist/esm/icons/coffee.mjs:
lucide/dist/esm/icons/cog.mjs:
lucide/dist/esm/icons/coins.mjs:
lucide/dist/esm/icons/columns-2.mjs:
lucide/dist/esm/icons/columns-3-cog.mjs:
lucide/dist/esm/icons/columns-3.mjs:
lucide/dist/esm/icons/columns-4.mjs:
lucide/dist/esm/icons/combine.mjs:
lucide/dist/esm/icons/compass.mjs:
lucide/dist/esm/icons/command.mjs:
lucide/dist/esm/icons/component.mjs:
lucide/dist/esm/icons/computer.mjs:
lucide/dist/esm/icons/concierge-bell.mjs:
lucide/dist/esm/icons/construction.mjs:
lucide/dist/esm/icons/cone.mjs:
lucide/dist/esm/icons/contact-round.mjs:
lucide/dist/esm/icons/container.mjs:
lucide/dist/esm/icons/contact.mjs:
lucide/dist/esm/icons/contrast.mjs:
lucide/dist/esm/icons/cookie.mjs:
lucide/dist/esm/icons/cooking-pot.mjs:
lucide/dist/esm/icons/copy-check.mjs:
lucide/dist/esm/icons/copy-minus.mjs:
lucide/dist/esm/icons/copy-plus.mjs:
lucide/dist/esm/icons/copy-slash.mjs:
lucide/dist/esm/icons/copy-x.mjs:
lucide/dist/esm/icons/copy.mjs:
lucide/dist/esm/icons/copyleft.mjs:
lucide/dist/esm/icons/copyright.mjs:
lucide/dist/esm/icons/corner-down-left.mjs:
lucide/dist/esm/icons/corner-down-right.mjs:
lucide/dist/esm/icons/corner-left-down.mjs:
lucide/dist/esm/icons/corner-left-up.mjs:
lucide/dist/esm/icons/corner-right-down.mjs:
lucide/dist/esm/icons/corner-right-up.mjs:
lucide/dist/esm/icons/corner-up-left.mjs:
lucide/dist/esm/icons/corner-up-right.mjs:
lucide/dist/esm/icons/creative-commons.mjs:
lucide/dist/esm/icons/cpu.mjs:
lucide/dist/esm/icons/credit-card.mjs:
lucide/dist/esm/icons/croissant.mjs:
lucide/dist/esm/icons/crop.mjs:
lucide/dist/esm/icons/cross.mjs:
lucide/dist/esm/icons/crown.mjs:
lucide/dist/esm/icons/crosshair.mjs:
lucide/dist/esm/icons/cuboid.mjs:
lucide/dist/esm/icons/cup-soda.mjs:
lucide/dist/esm/icons/cylinder.mjs:
lucide/dist/esm/icons/currency.mjs:
lucide/dist/esm/icons/dam.mjs:
lucide/dist/esm/icons/database-backup.mjs:
lucide/dist/esm/icons/database-search.mjs:
lucide/dist/esm/icons/database-zap.mjs:
lucide/dist/esm/icons/database.mjs:
lucide/dist/esm/icons/decimals-arrow-left.mjs:
lucide/dist/esm/icons/decimals-arrow-right.mjs:
lucide/dist/esm/icons/dessert.mjs:
lucide/dist/esm/icons/delete.mjs:
lucide/dist/esm/icons/diameter.mjs:
lucide/dist/esm/icons/diamond-minus.mjs:
lucide/dist/esm/icons/diamond-percent.mjs:
lucide/dist/esm/icons/diamond-plus.mjs:
lucide/dist/esm/icons/diamond.mjs:
lucide/dist/esm/icons/dice-2.mjs:
lucide/dist/esm/icons/dice-3.mjs:
lucide/dist/esm/icons/dice-1.mjs:
lucide/dist/esm/icons/dice-4.mjs:
lucide/dist/esm/icons/dice-5.mjs:
lucide/dist/esm/icons/dice-6.mjs:
lucide/dist/esm/icons/diff.mjs:
lucide/dist/esm/icons/dices.mjs:
lucide/dist/esm/icons/disc-2.mjs:
lucide/dist/esm/icons/disc-3.mjs:
lucide/dist/esm/icons/disc-album.mjs:
lucide/dist/esm/icons/disc.mjs:
lucide/dist/esm/icons/divide.mjs:
lucide/dist/esm/icons/dna-off.mjs:
lucide/dist/esm/icons/dna.mjs:
lucide/dist/esm/icons/dock.mjs:
lucide/dist/esm/icons/dollar-sign.mjs:
lucide/dist/esm/icons/dog.mjs:
lucide/dist/esm/icons/donut.mjs:
lucide/dist/esm/icons/door-closed-locked.mjs:
lucide/dist/esm/icons/door-closed.mjs:
lucide/dist/esm/icons/dot.mjs:
lucide/dist/esm/icons/door-open.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/drafting-compass.mjs:
lucide/dist/esm/icons/drama.mjs:
lucide/dist/esm/icons/drill.mjs:
lucide/dist/esm/icons/drone.mjs:
lucide/dist/esm/icons/droplet-off.mjs:
lucide/dist/esm/icons/droplet.mjs:
lucide/dist/esm/icons/drum.mjs:
lucide/dist/esm/icons/droplets.mjs:
lucide/dist/esm/icons/drumstick.mjs:
lucide/dist/esm/icons/dumbbell.mjs:
lucide/dist/esm/icons/ear-off.mjs:
lucide/dist/esm/icons/earth-lock.mjs:
lucide/dist/esm/icons/ear.mjs:
lucide/dist/esm/icons/earth.mjs:
lucide/dist/esm/icons/eclipse.mjs:
lucide/dist/esm/icons/egg-fried.mjs:
lucide/dist/esm/icons/egg-off.mjs:
lucide/dist/esm/icons/egg.mjs:
lucide/dist/esm/icons/ellipse.mjs:
lucide/dist/esm/icons/ellipsis-vertical.mjs:
lucide/dist/esm/icons/ellipsis.mjs:
lucide/dist/esm/icons/equal-approximately.mjs:
lucide/dist/esm/icons/equal-not.mjs:
lucide/dist/esm/icons/equal.mjs:
lucide/dist/esm/icons/eraser.mjs:
lucide/dist/esm/icons/ethernet-port.mjs:
lucide/dist/esm/icons/euro.mjs:
lucide/dist/esm/icons/ev-charger.mjs:
lucide/dist/esm/icons/expand.mjs:
lucide/dist/esm/icons/external-link.mjs:
lucide/dist/esm/icons/eye-closed.mjs:
lucide/dist/esm/icons/eye-off.mjs:
lucide/dist/esm/icons/eye.mjs:
lucide/dist/esm/icons/fan.mjs:
lucide/dist/esm/icons/factory.mjs:
lucide/dist/esm/icons/fast-forward.mjs:
lucide/dist/esm/icons/feather.mjs:
lucide/dist/esm/icons/fence.mjs:
lucide/dist/esm/icons/ferris-wheel.mjs:
lucide/dist/esm/icons/file-archive.mjs:
lucide/dist/esm/icons/file-axis-3d.mjs:
lucide/dist/esm/icons/file-badge.mjs:
lucide/dist/esm/icons/file-box.mjs:
lucide/dist/esm/icons/file-braces-corner.mjs:
lucide/dist/esm/icons/file-braces.mjs:
lucide/dist/esm/icons/file-chart-column-increasing.mjs:
lucide/dist/esm/icons/file-chart-column.mjs:
lucide/dist/esm/icons/file-chart-line.mjs:
lucide/dist/esm/icons/file-chart-pie.mjs:
lucide/dist/esm/icons/file-check-corner.mjs:
lucide/dist/esm/icons/file-check.mjs:
lucide/dist/esm/icons/file-clock.mjs:
lucide/dist/esm/icons/file-code-corner.mjs:
lucide/dist/esm/icons/file-code.mjs:
lucide/dist/esm/icons/file-cog.mjs:
lucide/dist/esm/icons/file-diff.mjs:
lucide/dist/esm/icons/file-digit.mjs:
lucide/dist/esm/icons/file-down.mjs:
lucide/dist/esm/icons/file-exclamation-point.mjs:
lucide/dist/esm/icons/file-heart.mjs:
lucide/dist/esm/icons/file-image.mjs:
lucide/dist/esm/icons/file-headphone.mjs:
lucide/dist/esm/icons/file-input.mjs:
lucide/dist/esm/icons/file-key.mjs:
lucide/dist/esm/icons/file-lock.mjs:
lucide/dist/esm/icons/file-minus-corner.mjs:
lucide/dist/esm/icons/file-minus.mjs:
lucide/dist/esm/icons/file-music.mjs:
lucide/dist/esm/icons/file-output.mjs:
lucide/dist/esm/icons/file-pen-line.mjs:
lucide/dist/esm/icons/file-pen.mjs:
lucide/dist/esm/icons/file-play.mjs:
lucide/dist/esm/icons/file-plus-corner.mjs:
lucide/dist/esm/icons/file-plus.mjs:
lucide/dist/esm/icons/file-question-mark.mjs:
lucide/dist/esm/icons/file-scan.mjs:
lucide/dist/esm/icons/file-search-corner.mjs:
lucide/dist/esm/icons/file-search.mjs:
lucide/dist/esm/icons/file-signal.mjs:
lucide/dist/esm/icons/file-sliders.mjs:
lucide/dist/esm/icons/file-spreadsheet.mjs:
lucide/dist/esm/icons/file-symlink.mjs:
lucide/dist/esm/icons/file-stack.mjs:
lucide/dist/esm/icons/file-terminal.mjs:
lucide/dist/esm/icons/file-text.mjs:
lucide/dist/esm/icons/file-type-corner.mjs:
lucide/dist/esm/icons/file-type.mjs:
lucide/dist/esm/icons/file-up.mjs:
lucide/dist/esm/icons/file-user.mjs:
lucide/dist/esm/icons/file-video-camera.mjs:
lucide/dist/esm/icons/file-volume.mjs:
lucide/dist/esm/icons/file-x-corner.mjs:
lucide/dist/esm/icons/file-x.mjs:
lucide/dist/esm/icons/file.mjs:
lucide/dist/esm/icons/files.mjs:
lucide/dist/esm/icons/film.mjs:
lucide/dist/esm/icons/fingerprint-pattern.mjs:
lucide/dist/esm/icons/fire-extinguisher.mjs:
lucide/dist/esm/icons/fish-off.mjs:
lucide/dist/esm/icons/fish-symbol.mjs:
lucide/dist/esm/icons/fish.mjs:
lucide/dist/esm/icons/fishing-hook.mjs:
lucide/dist/esm/icons/fishing-rod.mjs:
lucide/dist/esm/icons/flag-off.mjs:
lucide/dist/esm/icons/flag-triangle-left.mjs:
lucide/dist/esm/icons/flag-triangle-right.mjs:
lucide/dist/esm/icons/flag.mjs:
lucide/dist/esm/icons/flame.mjs:
lucide/dist/esm/icons/flame-kindling.mjs:
lucide/dist/esm/icons/flashlight-off.mjs:
lucide/dist/esm/icons/flashlight.mjs:
lucide/dist/esm/icons/flask-conical-off.mjs:
lucide/dist/esm/icons/flask-conical.mjs:
lucide/dist/esm/icons/flask-round.mjs:
lucide/dist/esm/icons/flip-horizontal-2.mjs:
lucide/dist/esm/icons/flip-vertical-2.mjs:
lucide/dist/esm/icons/flower-2.mjs:
lucide/dist/esm/icons/flower.mjs:
lucide/dist/esm/icons/focus.mjs:
lucide/dist/esm/icons/fold-horizontal.mjs:
lucide/dist/esm/icons/fold-vertical.mjs:
lucide/dist/esm/icons/folder-archive.mjs:
lucide/dist/esm/icons/folder-bookmark.mjs:
lucide/dist/esm/icons/folder-check.mjs:
lucide/dist/esm/icons/folder-clock.mjs:
lucide/dist/esm/icons/folder-closed.mjs:
lucide/dist/esm/icons/folder-cog.mjs:
lucide/dist/esm/icons/folder-code.mjs:
lucide/dist/esm/icons/folder-dot.mjs:
lucide/dist/esm/icons/folder-down.mjs:
lucide/dist/esm/icons/folder-git-2.mjs:
lucide/dist/esm/icons/folder-git.mjs:
lucide/dist/esm/icons/folder-heart.mjs:
lucide/dist/esm/icons/folder-input.mjs:
lucide/dist/esm/icons/folder-kanban.mjs:
lucide/dist/esm/icons/folder-key.mjs:
lucide/dist/esm/icons/folder-lock.mjs:
lucide/dist/esm/icons/folder-minus.mjs:
lucide/dist/esm/icons/folder-open-dot.mjs:
lucide/dist/esm/icons/folder-open.mjs:
lucide/dist/esm/icons/folder-output.mjs:
lucide/dist/esm/icons/folder-pen.mjs:
lucide/dist/esm/icons/folder-plus.mjs:
lucide/dist/esm/icons/folder-root.mjs:
lucide/dist/esm/icons/folder-search-2.mjs:
lucide/dist/esm/icons/folder-search.mjs:
lucide/dist/esm/icons/folder-symlink.mjs:
lucide/dist/esm/icons/folder-sync.mjs:
lucide/dist/esm/icons/folder-tree.mjs:
lucide/dist/esm/icons/folder-up.mjs:
lucide/dist/esm/icons/folder-x.mjs:
lucide/dist/esm/icons/folder.mjs:
lucide/dist/esm/icons/folders.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/forklift.mjs:
lucide/dist/esm/icons/forward.mjs:
lucide/dist/esm/icons/form.mjs:
lucide/dist/esm/icons/frame.mjs:
lucide/dist/esm/icons/frown.mjs:
lucide/dist/esm/icons/fuel.mjs:
lucide/dist/esm/icons/fullscreen.mjs:
lucide/dist/esm/icons/funnel-plus.mjs:
lucide/dist/esm/icons/funnel-x.mjs:
lucide/dist/esm/icons/funnel.mjs:
lucide/dist/esm/icons/gallery-horizontal-end.mjs:
lucide/dist/esm/icons/gallery-horizontal.mjs:
lucide/dist/esm/icons/gallery-thumbnails.mjs:
lucide/dist/esm/icons/gallery-vertical-end.mjs:
lucide/dist/esm/icons/gallery-vertical.mjs:
lucide/dist/esm/icons/gamepad-2.mjs:
lucide/dist/esm/icons/gamepad-directional.mjs:
lucide/dist/esm/icons/gamepad.mjs:
lucide/dist/esm/icons/gauge.mjs:
lucide/dist/esm/icons/gavel.mjs:
lucide/dist/esm/icons/gem.mjs:
lucide/dist/esm/icons/georgian-lari.mjs:
lucide/dist/esm/icons/ghost.mjs:
lucide/dist/esm/icons/gift.mjs:
lucide/dist/esm/icons/git-branch-minus.mjs:
lucide/dist/esm/icons/git-branch-plus.mjs:
lucide/dist/esm/icons/git-branch.mjs:
lucide/dist/esm/icons/git-commit-horizontal.mjs:
lucide/dist/esm/icons/git-commit-vertical.mjs:
lucide/dist/esm/icons/git-compare-arrows.mjs:
lucide/dist/esm/icons/git-compare.mjs:
lucide/dist/esm/icons/git-fork.mjs:
lucide/dist/esm/icons/git-graph.mjs:
lucide/dist/esm/icons/git-merge.mjs:
lucide/dist/esm/icons/git-merge-conflict.mjs:
lucide/dist/esm/icons/git-pull-request-arrow.mjs:
lucide/dist/esm/icons/git-pull-request-closed.mjs:
lucide/dist/esm/icons/git-pull-request-create-arrow.mjs:
lucide/dist/esm/icons/git-pull-request-create.mjs:
lucide/dist/esm/icons/git-pull-request-draft.mjs:
lucide/dist/esm/icons/git-pull-request.mjs:
lucide/dist/esm/icons/glass-water.mjs:
lucide/dist/esm/icons/glasses.mjs:
lucide/dist/esm/icons/globe-check.mjs:
lucide/dist/esm/icons/globe-lock.mjs:
lucide/dist/esm/icons/globe-off.mjs:
lucide/dist/esm/icons/globe-x.mjs:
lucide/dist/esm/icons/globe.mjs:
lucide/dist/esm/icons/gpu.mjs:
lucide/dist/esm/icons/goal.mjs:
lucide/dist/esm/icons/graduation-cap.mjs:
lucide/dist/esm/icons/grape.mjs:
lucide/dist/esm/icons/grid-2x2-check.mjs:
lucide/dist/esm/icons/grid-2x2-plus.mjs:
lucide/dist/esm/icons/grid-2x2-x.mjs:
lucide/dist/esm/icons/grid-2x2.mjs:
lucide/dist/esm/icons/grid-3x2.mjs:
lucide/dist/esm/icons/grip-horizontal.mjs:
lucide/dist/esm/icons/grid-3x3.mjs:
lucide/dist/esm/icons/grip-vertical.mjs:
lucide/dist/esm/icons/group.mjs:
lucide/dist/esm/icons/guitar.mjs:
lucide/dist/esm/icons/grip.mjs:
lucide/dist/esm/icons/ham.mjs:
lucide/dist/esm/icons/hamburger.mjs:
lucide/dist/esm/icons/hand-coins.mjs:
lucide/dist/esm/icons/hammer.mjs:
lucide/dist/esm/icons/hand-fist.mjs:
lucide/dist/esm/icons/hand-grab.mjs:
lucide/dist/esm/icons/hand-heart.mjs:
lucide/dist/esm/icons/hand-helping.mjs:
lucide/dist/esm/icons/hand-metal.mjs:
lucide/dist/esm/icons/hand-platter.mjs:
lucide/dist/esm/icons/handbag.mjs:
lucide/dist/esm/icons/hand.mjs:
lucide/dist/esm/icons/handshake.mjs:
lucide/dist/esm/icons/hard-drive-download.mjs:
lucide/dist/esm/icons/hard-drive-upload.mjs:
lucide/dist/esm/icons/hard-drive.mjs:
lucide/dist/esm/icons/hard-hat.mjs:
lucide/dist/esm/icons/hash.mjs:
lucide/dist/esm/icons/hat-glasses.mjs:
lucide/dist/esm/icons/haze.mjs:
lucide/dist/esm/icons/hd.mjs:
lucide/dist/esm/icons/hdmi-port.mjs:
lucide/dist/esm/icons/heading-1.mjs:
lucide/dist/esm/icons/heading-2.mjs:
lucide/dist/esm/icons/heading-3.mjs:
lucide/dist/esm/icons/heading-5.mjs:
lucide/dist/esm/icons/heading-4.mjs:
lucide/dist/esm/icons/heading-6.mjs:
lucide/dist/esm/icons/heading.mjs:
lucide/dist/esm/icons/headphones.mjs:
lucide/dist/esm/icons/headphone-off.mjs:
lucide/dist/esm/icons/headset.mjs:
lucide/dist/esm/icons/heart-crack.mjs:
lucide/dist/esm/icons/heart-handshake.mjs:
lucide/dist/esm/icons/heart-off.mjs:
lucide/dist/esm/icons/heart-minus.mjs:
lucide/dist/esm/icons/heart-pulse.mjs:
lucide/dist/esm/icons/heart-plus.mjs:
lucide/dist/esm/icons/heart-x.mjs:
lucide/dist/esm/icons/heart.mjs:
lucide/dist/esm/icons/heater.mjs:
lucide/dist/esm/icons/helicopter.mjs:
lucide/dist/esm/icons/hexagon.mjs:
lucide/dist/esm/icons/highlighter.mjs:
lucide/dist/esm/icons/history.mjs:
lucide/dist/esm/icons/hop-off.mjs:
lucide/dist/esm/icons/hop.mjs:
lucide/dist/esm/icons/hospital.mjs:
lucide/dist/esm/icons/hotel.mjs:
lucide/dist/esm/icons/hourglass.mjs:
lucide/dist/esm/icons/house-heart.mjs:
lucide/dist/esm/icons/house-plug.mjs:
lucide/dist/esm/icons/house-plus.mjs:
lucide/dist/esm/icons/house-wifi.mjs:
lucide/dist/esm/icons/house.mjs:
lucide/dist/esm/icons/ice-cream-bowl.mjs:
lucide/dist/esm/icons/ice-cream-cone.mjs:
lucide/dist/esm/icons/id-card-lanyard.mjs:
lucide/dist/esm/icons/id-card.mjs:
lucide/dist/esm/icons/image-down.mjs:
lucide/dist/esm/icons/image-minus.mjs:
lucide/dist/esm/icons/image-off.mjs:
lucide/dist/esm/icons/image-play.mjs:
lucide/dist/esm/icons/image-plus.mjs:
lucide/dist/esm/icons/image-up.mjs:
lucide/dist/esm/icons/image-upscale.mjs:
lucide/dist/esm/icons/image.mjs:
lucide/dist/esm/icons/images.mjs:
lucide/dist/esm/icons/import.mjs:
lucide/dist/esm/icons/inbox.mjs:
lucide/dist/esm/icons/indian-rupee.mjs:
lucide/dist/esm/icons/infinity.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/inspection-panel.mjs:
lucide/dist/esm/icons/italic.mjs:
lucide/dist/esm/icons/iteration-ccw.mjs:
lucide/dist/esm/icons/iteration-cw.mjs:
lucide/dist/esm/icons/joystick.mjs:
lucide/dist/esm/icons/japanese-yen.mjs:
lucide/dist/esm/icons/kanban.mjs:
lucide/dist/esm/icons/kayak.mjs:
lucide/dist/esm/icons/key-round.mjs:
lucide/dist/esm/icons/key-square.mjs:
lucide/dist/esm/icons/key.mjs:
lucide/dist/esm/icons/keyboard-music.mjs:
lucide/dist/esm/icons/keyboard-off.mjs:
lucide/dist/esm/icons/keyboard.mjs:
lucide/dist/esm/icons/lamp-ceiling.mjs:
lucide/dist/esm/icons/lamp-desk.mjs:
lucide/dist/esm/icons/lamp-floor.mjs:
lucide/dist/esm/icons/lamp-wall-down.mjs:
lucide/dist/esm/icons/lamp.mjs:
lucide/dist/esm/icons/lamp-wall-up.mjs:
lucide/dist/esm/icons/land-plot.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/languages.mjs:
lucide/dist/esm/icons/laptop-minimal-check.mjs:
lucide/dist/esm/icons/laptop.mjs:
lucide/dist/esm/icons/laptop-minimal.mjs:
lucide/dist/esm/icons/lasso-select.mjs:
lucide/dist/esm/icons/lasso.mjs:
lucide/dist/esm/icons/laugh.mjs:
lucide/dist/esm/icons/layers-2.mjs:
lucide/dist/esm/icons/layers-minus.mjs:
lucide/dist/esm/icons/layers-plus.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/layout-dashboard.mjs:
lucide/dist/esm/icons/layout-grid.mjs:
lucide/dist/esm/icons/layout-list.mjs:
lucide/dist/esm/icons/layout-panel-left.mjs:
lucide/dist/esm/icons/layout-panel-top.mjs:
lucide/dist/esm/icons/layout-template.mjs:
lucide/dist/esm/icons/leaf.mjs:
lucide/dist/esm/icons/leafy-green.mjs:
lucide/dist/esm/icons/lectern.mjs:
lucide/dist/esm/icons/lens-concave.mjs:
lucide/dist/esm/icons/lens-convex.mjs:
lucide/dist/esm/icons/library-big.mjs:
lucide/dist/esm/icons/library.mjs:
lucide/dist/esm/icons/life-buoy.mjs:
lucide/dist/esm/icons/ligature.mjs:
lucide/dist/esm/icons/lightbulb.mjs:
lucide/dist/esm/icons/lightbulb-off.mjs:
lucide/dist/esm/icons/line-dot-right-horizontal.mjs:
lucide/dist/esm/icons/line-squiggle.mjs:
lucide/dist/esm/icons/line-style.mjs:
lucide/dist/esm/icons/link-2.mjs:
lucide/dist/esm/icons/link-2-off.mjs:
lucide/dist/esm/icons/link.mjs:
lucide/dist/esm/icons/list-check.mjs:
lucide/dist/esm/icons/list-checks.mjs:
lucide/dist/esm/icons/list-chevrons-down-up.mjs:
lucide/dist/esm/icons/list-chevrons-up-down.mjs:
lucide/dist/esm/icons/list-collapse.mjs:
lucide/dist/esm/icons/list-end.mjs:
lucide/dist/esm/icons/list-filter-plus.mjs:
lucide/dist/esm/icons/list-filter.mjs:
lucide/dist/esm/icons/list-indent-decrease.mjs:
lucide/dist/esm/icons/list-indent-increase.mjs:
lucide/dist/esm/icons/list-minus.mjs:
lucide/dist/esm/icons/list-music.mjs:
lucide/dist/esm/icons/list-ordered.mjs:
lucide/dist/esm/icons/list-plus.mjs:
lucide/dist/esm/icons/list-restart.mjs:
lucide/dist/esm/icons/list-start.mjs:
lucide/dist/esm/icons/list-todo.mjs:
lucide/dist/esm/icons/list-tree.mjs:
lucide/dist/esm/icons/list-video.mjs:
lucide/dist/esm/icons/list-x.mjs:
lucide/dist/esm/icons/list.mjs:
lucide/dist/esm/icons/loader-circle.mjs:
lucide/dist/esm/icons/loader-pinwheel.mjs:
lucide/dist/esm/icons/loader.mjs:
lucide/dist/esm/icons/locate-fixed.mjs:
lucide/dist/esm/icons/locate-off.mjs:
lucide/dist/esm/icons/locate.mjs:
lucide/dist/esm/icons/lock-keyhole-open.mjs:
lucide/dist/esm/icons/lock-keyhole.mjs:
lucide/dist/esm/icons/lock-open.mjs:
lucide/dist/esm/icons/lock.mjs:
lucide/dist/esm/icons/log-out.mjs:
lucide/dist/esm/icons/log-in.mjs:
lucide/dist/esm/icons/logs.mjs:
lucide/dist/esm/icons/lollipop.mjs:
lucide/dist/esm/icons/luggage.mjs:
lucide/dist/esm/icons/magnet.mjs:
lucide/dist/esm/icons/mail-check.mjs:
lucide/dist/esm/icons/mail-minus.mjs:
lucide/dist/esm/icons/mail-open.mjs:
lucide/dist/esm/icons/mail-question-mark.mjs:
lucide/dist/esm/icons/mail-plus.mjs:
lucide/dist/esm/icons/mail-search.mjs:
lucide/dist/esm/icons/mail-warning.mjs:
lucide/dist/esm/icons/mail-x.mjs:
lucide/dist/esm/icons/mail.mjs:
lucide/dist/esm/icons/mailbox.mjs:
lucide/dist/esm/icons/map-minus.mjs:
lucide/dist/esm/icons/mails.mjs:
lucide/dist/esm/icons/map-pin-check-inside.mjs:
lucide/dist/esm/icons/map-pin-check.mjs:
lucide/dist/esm/icons/map-pin-house.mjs:
lucide/dist/esm/icons/map-pin-minus-inside.mjs:
lucide/dist/esm/icons/map-pin-minus.mjs:
lucide/dist/esm/icons/map-pin-off.mjs:
lucide/dist/esm/icons/map-pin-pen.mjs:
lucide/dist/esm/icons/map-pin-plus-inside.mjs:
lucide/dist/esm/icons/map-pin-plus.mjs:
lucide/dist/esm/icons/map-pin-search.mjs:
lucide/dist/esm/icons/map-pin-x-inside.mjs:
lucide/dist/esm/icons/map-pin-x.mjs:
lucide/dist/esm/icons/map-pinned.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/map-plus.mjs:
lucide/dist/esm/icons/map.mjs:
lucide/dist/esm/icons/mars-stroke.mjs:
lucide/dist/esm/icons/mars.mjs:
lucide/dist/esm/icons/martini.mjs:
lucide/dist/esm/icons/maximize-2.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/medal.mjs:
lucide/dist/esm/icons/megaphone-off.mjs:
lucide/dist/esm/icons/megaphone.mjs:
lucide/dist/esm/icons/meh.mjs:
lucide/dist/esm/icons/menu.mjs:
lucide/dist/esm/icons/memory-stick.mjs:
lucide/dist/esm/icons/merge.mjs:
lucide/dist/esm/icons/message-circle-check.mjs:
lucide/dist/esm/icons/message-circle-dashed.mjs:
lucide/dist/esm/icons/message-circle-code.mjs:
lucide/dist/esm/icons/message-circle-more.mjs:
lucide/dist/esm/icons/message-circle-heart.mjs:
lucide/dist/esm/icons/message-circle-off.mjs:
lucide/dist/esm/icons/message-circle-plus.mjs:
lucide/dist/esm/icons/message-circle-question-mark.mjs:
lucide/dist/esm/icons/message-circle-reply.mjs:
lucide/dist/esm/icons/message-circle-warning.mjs:
lucide/dist/esm/icons/message-circle-x.mjs:
lucide/dist/esm/icons/message-circle.mjs:
lucide/dist/esm/icons/message-square-check.mjs:
lucide/dist/esm/icons/message-square-code.mjs:
lucide/dist/esm/icons/message-square-dashed.mjs:
lucide/dist/esm/icons/message-square-diff.mjs:
lucide/dist/esm/icons/message-square-heart.mjs:
lucide/dist/esm/icons/message-square-dot.mjs:
lucide/dist/esm/icons/message-square-lock.mjs:
lucide/dist/esm/icons/message-square-more.mjs:
lucide/dist/esm/icons/message-square-plus.mjs:
lucide/dist/esm/icons/message-square-off.mjs:
lucide/dist/esm/icons/message-square-quote.mjs:
lucide/dist/esm/icons/message-square-reply.mjs:
lucide/dist/esm/icons/message-square-text.mjs:
lucide/dist/esm/icons/message-square-share.mjs:
lucide/dist/esm/icons/message-square-warning.mjs:
lucide/dist/esm/icons/message-square-x.mjs:
lucide/dist/esm/icons/message-square.mjs:
lucide/dist/esm/icons/metronome.mjs:
lucide/dist/esm/icons/messages-square.mjs:
lucide/dist/esm/icons/mic-off.mjs:
lucide/dist/esm/icons/mic-vocal.mjs:
lucide/dist/esm/icons/mic.mjs:
lucide/dist/esm/icons/microscope.mjs:
lucide/dist/esm/icons/microchip.mjs:
lucide/dist/esm/icons/microwave.mjs:
lucide/dist/esm/icons/milestone.mjs:
lucide/dist/esm/icons/milk.mjs:
lucide/dist/esm/icons/milk-off.mjs:
lucide/dist/esm/icons/minimize-2.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/minimize.mjs:
lucide/dist/esm/icons/mirror-rectangular.mjs:
lucide/dist/esm/icons/mirror-round.mjs:
lucide/dist/esm/icons/monitor-check.mjs:
lucide/dist/esm/icons/monitor-cog.mjs:
lucide/dist/esm/icons/monitor-cloud.mjs:
lucide/dist/esm/icons/monitor-dot.mjs:
lucide/dist/esm/icons/monitor-down.mjs:
lucide/dist/esm/icons/monitor-off.mjs:
lucide/dist/esm/icons/monitor-pause.mjs:
lucide/dist/esm/icons/monitor-play.mjs:
lucide/dist/esm/icons/monitor-smartphone.mjs:
lucide/dist/esm/icons/monitor-speaker.mjs:
lucide/dist/esm/icons/monitor-stop.mjs:
lucide/dist/esm/icons/monitor-up.mjs:
lucide/dist/esm/icons/monitor-x.mjs:
lucide/dist/esm/icons/monitor.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/moon-star.mjs:
lucide/dist/esm/icons/motorbike.mjs:
lucide/dist/esm/icons/mountain-snow.mjs:
lucide/dist/esm/icons/mountain.mjs:
lucide/dist/esm/icons/mouse-left.mjs:
lucide/dist/esm/icons/mouse-off.mjs:
lucide/dist/esm/icons/mouse-pointer-2-off.mjs:
lucide/dist/esm/icons/mouse-pointer-2.mjs:
lucide/dist/esm/icons/mouse-pointer-ban.mjs:
lucide/dist/esm/icons/mouse-pointer-click.mjs:
lucide/dist/esm/icons/mouse-pointer.mjs:
lucide/dist/esm/icons/mouse-right.mjs:
lucide/dist/esm/icons/mouse.mjs:
lucide/dist/esm/icons/move-3d.mjs:
lucide/dist/esm/icons/move-diagonal-2.mjs:
lucide/dist/esm/icons/move-diagonal.mjs:
lucide/dist/esm/icons/move-down-left.mjs:
lucide/dist/esm/icons/move-down-right.mjs:
lucide/dist/esm/icons/move-down.mjs:
lucide/dist/esm/icons/move-horizontal.mjs:
lucide/dist/esm/icons/move-left.mjs:
lucide/dist/esm/icons/move-right.mjs:
lucide/dist/esm/icons/move-up-left.mjs:
lucide/dist/esm/icons/move-up-right.mjs:
lucide/dist/esm/icons/move-up.mjs:
lucide/dist/esm/icons/move-vertical.mjs:
lucide/dist/esm/icons/move.mjs:
lucide/dist/esm/icons/music-2.mjs:
lucide/dist/esm/icons/music-3.mjs:
lucide/dist/esm/icons/music-4.mjs:
lucide/dist/esm/icons/music.mjs:
lucide/dist/esm/icons/navigation-2-off.mjs:
lucide/dist/esm/icons/navigation-2.mjs:
lucide/dist/esm/icons/navigation-off.mjs:
lucide/dist/esm/icons/navigation.mjs:
lucide/dist/esm/icons/network.mjs:
lucide/dist/esm/icons/newspaper.mjs:
lucide/dist/esm/icons/nfc.mjs:
lucide/dist/esm/icons/non-binary.mjs:
lucide/dist/esm/icons/notebook-pen.mjs:
lucide/dist/esm/icons/notebook-tabs.mjs:
lucide/dist/esm/icons/notebook-text.mjs:
lucide/dist/esm/icons/notebook.mjs:
lucide/dist/esm/icons/notepad-text-dashed.mjs:
lucide/dist/esm/icons/notepad-text.mjs:
lucide/dist/esm/icons/nut-off.mjs:
lucide/dist/esm/icons/nut.mjs:
lucide/dist/esm/icons/octagon-alert.mjs:
lucide/dist/esm/icons/octagon-minus.mjs:
lucide/dist/esm/icons/octagon-pause.mjs:
lucide/dist/esm/icons/octagon-x.mjs:
lucide/dist/esm/icons/octagon.mjs:
lucide/dist/esm/icons/omega.mjs:
lucide/dist/esm/icons/option.mjs:
lucide/dist/esm/icons/orbit.mjs:
lucide/dist/esm/icons/origami.mjs:
lucide/dist/esm/icons/package-2.mjs:
lucide/dist/esm/icons/package-check.mjs:
lucide/dist/esm/icons/package-minus.mjs:
lucide/dist/esm/icons/package-open.mjs:
lucide/dist/esm/icons/package-plus.mjs:
lucide/dist/esm/icons/package-search.mjs:
lucide/dist/esm/icons/package-x.mjs:
lucide/dist/esm/icons/paint-bucket.mjs:
lucide/dist/esm/icons/paint-roller.mjs:
lucide/dist/esm/icons/package.mjs:
lucide/dist/esm/icons/paintbrush-vertical.mjs:
lucide/dist/esm/icons/palette.mjs:
lucide/dist/esm/icons/panda.mjs:
lucide/dist/esm/icons/paintbrush.mjs:
lucide/dist/esm/icons/panel-bottom-close.mjs:
lucide/dist/esm/icons/panel-bottom-dashed.mjs:
lucide/dist/esm/icons/panel-bottom.mjs:
lucide/dist/esm/icons/panel-bottom-open.mjs:
lucide/dist/esm/icons/panel-left-close.mjs:
lucide/dist/esm/icons/panel-left-dashed.mjs:
lucide/dist/esm/icons/panel-left-open.mjs:
lucide/dist/esm/icons/panel-left-right-dashed.mjs:
lucide/dist/esm/icons/panel-left.mjs:
lucide/dist/esm/icons/panel-right-dashed.mjs:
lucide/dist/esm/icons/panel-right-close.mjs:
lucide/dist/esm/icons/panel-right-open.mjs:
lucide/dist/esm/icons/panel-top-close.mjs:
lucide/dist/esm/icons/panel-right.mjs:
lucide/dist/esm/icons/panel-top-bottom-dashed.mjs:
lucide/dist/esm/icons/panel-top-dashed.mjs:
lucide/dist/esm/icons/panel-top-open.mjs:
lucide/dist/esm/icons/panel-top.mjs:
lucide/dist/esm/icons/panels-left-bottom.mjs:
lucide/dist/esm/icons/panels-right-bottom.mjs:
lucide/dist/esm/icons/panels-top-left.mjs:
lucide/dist/esm/icons/paperclip.mjs:
lucide/dist/esm/icons/parasol.mjs:
lucide/dist/esm/icons/parentheses.mjs:
lucide/dist/esm/icons/parking-meter.mjs:
lucide/dist/esm/icons/party-popper.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/paw-print.mjs:
lucide/dist/esm/icons/pc-case.mjs:
lucide/dist/esm/icons/pen-line.mjs:
lucide/dist/esm/icons/pen-tool.mjs:
lucide/dist/esm/icons/pen-off.mjs:
lucide/dist/esm/icons/pen.mjs:
lucide/dist/esm/icons/pencil-line.mjs:
lucide/dist/esm/icons/pencil-off.mjs:
lucide/dist/esm/icons/pencil-ruler.mjs:
lucide/dist/esm/icons/pencil.mjs:
lucide/dist/esm/icons/percent.mjs:
lucide/dist/esm/icons/pentagon.mjs:
lucide/dist/esm/icons/person-standing.mjs:
lucide/dist/esm/icons/philippine-peso.mjs:
lucide/dist/esm/icons/phone-call.mjs:
lucide/dist/esm/icons/phone-forwarded.mjs:
lucide/dist/esm/icons/phone-incoming.mjs:
lucide/dist/esm/icons/phone-missed.mjs:
lucide/dist/esm/icons/phone-off.mjs:
lucide/dist/esm/icons/phone-outgoing.mjs:
lucide/dist/esm/icons/phone.mjs:
lucide/dist/esm/icons/pi.mjs:
lucide/dist/esm/icons/piano.mjs:
lucide/dist/esm/icons/pickaxe.mjs:
lucide/dist/esm/icons/picture-in-picture-2.mjs:
lucide/dist/esm/icons/picture-in-picture.mjs:
lucide/dist/esm/icons/piggy-bank.mjs:
lucide/dist/esm/icons/pilcrow-left.mjs:
lucide/dist/esm/icons/pilcrow.mjs:
lucide/dist/esm/icons/pilcrow-right.mjs:
lucide/dist/esm/icons/pill-bottle.mjs:
lucide/dist/esm/icons/pill.mjs:
lucide/dist/esm/icons/pin-off.mjs:
lucide/dist/esm/icons/pin.mjs:
lucide/dist/esm/icons/pipette.mjs:
lucide/dist/esm/icons/pizza.mjs:
lucide/dist/esm/icons/plane-landing.mjs:
lucide/dist/esm/icons/plane-takeoff.mjs:
lucide/dist/esm/icons/plane.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plug-2.mjs:
lucide/dist/esm/icons/plug.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/plug-zap.mjs:
lucide/dist/esm/icons/pocket-knife.mjs:
lucide/dist/esm/icons/pointer-off.mjs:
lucide/dist/esm/icons/podcast.mjs:
lucide/dist/esm/icons/pointer.mjs:
lucide/dist/esm/icons/popcorn.mjs:
lucide/dist/esm/icons/popsicle.mjs:
lucide/dist/esm/icons/pound-sterling.mjs:
lucide/dist/esm/icons/power-off.mjs:
lucide/dist/esm/icons/power.mjs:
lucide/dist/esm/icons/presentation.mjs:
lucide/dist/esm/icons/printer-check.mjs:
lucide/dist/esm/icons/printer-x.mjs:
lucide/dist/esm/icons/printer.mjs:
lucide/dist/esm/icons/projector.mjs:
lucide/dist/esm/icons/proportions.mjs:
lucide/dist/esm/icons/pyramid.mjs:
lucide/dist/esm/icons/puzzle.mjs:
lucide/dist/esm/icons/quote.mjs:
lucide/dist/esm/icons/qr-code.mjs:
lucide/dist/esm/icons/rabbit.mjs:
lucide/dist/esm/icons/radar.mjs:
lucide/dist/esm/icons/radiation.mjs:
lucide/dist/esm/icons/radio-off.mjs:
lucide/dist/esm/icons/radical.mjs:
lucide/dist/esm/icons/radio-receiver.mjs:
lucide/dist/esm/icons/radio-tower.mjs:
lucide/dist/esm/icons/radio.mjs:
lucide/dist/esm/icons/radius.mjs:
lucide/dist/esm/icons/rainbow.mjs:
lucide/dist/esm/icons/rat.mjs:
lucide/dist/esm/icons/receipt-cent.mjs:
lucide/dist/esm/icons/ratio.mjs:
lucide/dist/esm/icons/receipt-euro.mjs:
lucide/dist/esm/icons/receipt-japanese-yen.mjs:
lucide/dist/esm/icons/receipt-indian-rupee.mjs:
lucide/dist/esm/icons/receipt-pound-sterling.mjs:
lucide/dist/esm/icons/receipt-russian-ruble.mjs:
lucide/dist/esm/icons/receipt-swiss-franc.mjs:
lucide/dist/esm/icons/receipt.mjs:
lucide/dist/esm/icons/receipt-text.mjs:
lucide/dist/esm/icons/receipt-turkish-lira.mjs:
lucide/dist/esm/icons/rectangle-circle.mjs:
lucide/dist/esm/icons/rectangle-ellipsis.mjs:
lucide/dist/esm/icons/rectangle-goggles.mjs:
lucide/dist/esm/icons/rectangle-horizontal.mjs:
lucide/dist/esm/icons/rectangle-vertical.mjs:
lucide/dist/esm/icons/recycle.mjs:
lucide/dist/esm/icons/redo-2.mjs:
lucide/dist/esm/icons/redo-dot.mjs:
lucide/dist/esm/icons/redo.mjs:
lucide/dist/esm/icons/refresh-ccw-dot.mjs:
lucide/dist/esm/icons/refresh-ccw.mjs:
lucide/dist/esm/icons/refresh-cw-off.mjs:
lucide/dist/esm/icons/refresh-cw.mjs:
lucide/dist/esm/icons/refrigerator.mjs:
lucide/dist/esm/icons/regex.mjs:
lucide/dist/esm/icons/remove-formatting.mjs:
lucide/dist/esm/icons/repeat-1.mjs:
lucide/dist/esm/icons/repeat-2.mjs:
lucide/dist/esm/icons/repeat-off.mjs:
lucide/dist/esm/icons/repeat.mjs:
lucide/dist/esm/icons/replace-all.mjs:
lucide/dist/esm/icons/replace.mjs:
lucide/dist/esm/icons/reply.mjs:
lucide/dist/esm/icons/rewind.mjs:
lucide/dist/esm/icons/reply-all.mjs:
lucide/dist/esm/icons/ribbon.mjs:
lucide/dist/esm/icons/road.mjs:
lucide/dist/esm/icons/rocket.mjs:
lucide/dist/esm/icons/rocking-chair.mjs:
lucide/dist/esm/icons/roller-coaster.mjs:
lucide/dist/esm/icons/rose.mjs:
lucide/dist/esm/icons/rotate-3d.mjs:
lucide/dist/esm/icons/rotate-ccw-key.mjs:
lucide/dist/esm/icons/rotate-ccw-square.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/rotate-cw-square.mjs:
lucide/dist/esm/icons/rotate-cw.mjs:
lucide/dist/esm/icons/route-off.mjs:
lucide/dist/esm/icons/route.mjs:
lucide/dist/esm/icons/router.mjs:
lucide/dist/esm/icons/rows-2.mjs:
lucide/dist/esm/icons/rows-3.mjs:
lucide/dist/esm/icons/rows-4.mjs:
lucide/dist/esm/icons/rss.mjs:
lucide/dist/esm/icons/ruler-dimension-line.mjs:
lucide/dist/esm/icons/ruler.mjs:
lucide/dist/esm/icons/russian-ruble.mjs:
lucide/dist/esm/icons/sailboat.mjs:
lucide/dist/esm/icons/salad.mjs:
lucide/dist/esm/icons/sandwich.mjs:
lucide/dist/esm/icons/satellite-dish.mjs:
lucide/dist/esm/icons/satellite.mjs:
lucide/dist/esm/icons/saudi-riyal.mjs:
lucide/dist/esm/icons/save-all.mjs:
lucide/dist/esm/icons/save-off.mjs:
lucide/dist/esm/icons/save.mjs:
lucide/dist/esm/icons/scale-3d.mjs:
lucide/dist/esm/icons/scale.mjs:
lucide/dist/esm/icons/scaling.mjs:
lucide/dist/esm/icons/scan-barcode.mjs:
lucide/dist/esm/icons/scan-eye.mjs:
lucide/dist/esm/icons/scan-face.mjs:
lucide/dist/esm/icons/scan-heart.mjs:
lucide/dist/esm/icons/scan-line.mjs:
lucide/dist/esm/icons/scan-qr-code.mjs:
lucide/dist/esm/icons/scan-search.mjs:
lucide/dist/esm/icons/scan-text.mjs:
lucide/dist/esm/icons/scan.mjs:
lucide/dist/esm/icons/school.mjs:
lucide/dist/esm/icons/scissors-line-dashed.mjs:
lucide/dist/esm/icons/scissors.mjs:
lucide/dist/esm/icons/scooter.mjs:
lucide/dist/esm/icons/screen-share-off.mjs:
lucide/dist/esm/icons/screen-share.mjs:
lucide/dist/esm/icons/scroll-text.mjs:
lucide/dist/esm/icons/scroll.mjs:
lucide/dist/esm/icons/search-alert.mjs:
lucide/dist/esm/icons/search-check.mjs:
lucide/dist/esm/icons/search-code.mjs:
lucide/dist/esm/icons/search-slash.mjs:
lucide/dist/esm/icons/search-x.mjs:
lucide/dist/esm/icons/search.mjs:
lucide/dist/esm/icons/section.mjs:
lucide/dist/esm/icons/send-horizontal.mjs:
lucide/dist/esm/icons/send-to-back.mjs:
lucide/dist/esm/icons/send.mjs:
lucide/dist/esm/icons/separator-horizontal.mjs:
lucide/dist/esm/icons/separator-vertical.mjs:
lucide/dist/esm/icons/server-cog.mjs:
lucide/dist/esm/icons/server-crash.mjs:
lucide/dist/esm/icons/server-off.mjs:
lucide/dist/esm/icons/server.mjs:
lucide/dist/esm/icons/settings-2.mjs:
lucide/dist/esm/icons/settings.mjs:
lucide/dist/esm/icons/shapes.mjs:
lucide/dist/esm/icons/share-2.mjs:
lucide/dist/esm/icons/share.mjs:
lucide/dist/esm/icons/sheet.mjs:
lucide/dist/esm/icons/shell.mjs:
lucide/dist/esm/icons/shelving-unit.mjs:
lucide/dist/esm/icons/shield-ban.mjs:
lucide/dist/esm/icons/shield-alert.mjs:
lucide/dist/esm/icons/shield-check.mjs:
lucide/dist/esm/icons/shield-cog-corner.mjs:
lucide/dist/esm/icons/shield-cog.mjs:
lucide/dist/esm/icons/shield-ellipsis.mjs:
lucide/dist/esm/icons/shield-half.mjs:
lucide/dist/esm/icons/shield-off.mjs:
lucide/dist/esm/icons/shield-minus.mjs:
lucide/dist/esm/icons/shield-plus.mjs:
lucide/dist/esm/icons/shield-question-mark.mjs:
lucide/dist/esm/icons/shield-user.mjs:
lucide/dist/esm/icons/shield-x.mjs:
lucide/dist/esm/icons/ship-wheel.mjs:
lucide/dist/esm/icons/shield.mjs:
lucide/dist/esm/icons/ship.mjs:
lucide/dist/esm/icons/shirt.mjs:
lucide/dist/esm/icons/shopping-bag.mjs:
lucide/dist/esm/icons/shopping-cart.mjs:
lucide/dist/esm/icons/shopping-basket.mjs:
lucide/dist/esm/icons/shovel.mjs:
lucide/dist/esm/icons/shower-head.mjs:
lucide/dist/esm/icons/shrimp.mjs:
lucide/dist/esm/icons/shredder.mjs:
lucide/dist/esm/icons/shrink.mjs:
lucide/dist/esm/icons/shrub.mjs:
lucide/dist/esm/icons/shuffle.mjs:
lucide/dist/esm/icons/sigma.mjs:
lucide/dist/esm/icons/signal-high.mjs:
lucide/dist/esm/icons/signal-low.mjs:
lucide/dist/esm/icons/signal-medium.mjs:
lucide/dist/esm/icons/signal-zero.mjs:
lucide/dist/esm/icons/signal.mjs:
lucide/dist/esm/icons/signature.mjs:
lucide/dist/esm/icons/signpost-big.mjs:
lucide/dist/esm/icons/signpost.mjs:
lucide/dist/esm/icons/siren.mjs:
lucide/dist/esm/icons/skip-back.mjs:
lucide/dist/esm/icons/skip-forward.mjs:
lucide/dist/esm/icons/skull.mjs:
lucide/dist/esm/icons/slash.mjs:
lucide/dist/esm/icons/slice.mjs:
lucide/dist/esm/icons/sliders-horizontal.mjs:
lucide/dist/esm/icons/sliders-vertical.mjs:
lucide/dist/esm/icons/smartphone-charging.mjs:
lucide/dist/esm/icons/smartphone-nfc.mjs:
lucide/dist/esm/icons/smartphone.mjs:
lucide/dist/esm/icons/smile-plus.mjs:
lucide/dist/esm/icons/smile.mjs:
lucide/dist/esm/icons/snail.mjs:
lucide/dist/esm/icons/snowflake.mjs:
lucide/dist/esm/icons/soap-dispenser-droplet.mjs:
lucide/dist/esm/icons/sofa.mjs:
lucide/dist/esm/icons/solar-panel.mjs:
lucide/dist/esm/icons/soup.mjs:
lucide/dist/esm/icons/space.mjs:
lucide/dist/esm/icons/spade.mjs:
lucide/dist/esm/icons/sparkle.mjs:
lucide/dist/esm/icons/sparkles.mjs:
lucide/dist/esm/icons/speaker.mjs:
lucide/dist/esm/icons/speech.mjs:
lucide/dist/esm/icons/spell-check.mjs:
lucide/dist/esm/icons/spell-check-2.mjs:
lucide/dist/esm/icons/spline-pointer.mjs:
lucide/dist/esm/icons/spline.mjs:
lucide/dist/esm/icons/split.mjs:
lucide/dist/esm/icons/spool.mjs:
lucide/dist/esm/icons/sport-shoe.mjs:
lucide/dist/esm/icons/spotlight.mjs:
lucide/dist/esm/icons/spray-can.mjs:
lucide/dist/esm/icons/sprout.mjs:
lucide/dist/esm/icons/square-activity.mjs:
lucide/dist/esm/icons/square-arrow-down-left.mjs:
lucide/dist/esm/icons/square-arrow-down-right.mjs:
lucide/dist/esm/icons/square-arrow-down.mjs:
lucide/dist/esm/icons/square-arrow-out-down-left.mjs:
lucide/dist/esm/icons/square-arrow-left.mjs:
lucide/dist/esm/icons/square-arrow-out-down-right.mjs:
lucide/dist/esm/icons/square-arrow-out-up-right.mjs:
lucide/dist/esm/icons/square-arrow-right-enter.mjs:
lucide/dist/esm/icons/square-arrow-out-up-left.mjs:
lucide/dist/esm/icons/square-arrow-right-exit.mjs:
lucide/dist/esm/icons/square-arrow-right.mjs:
lucide/dist/esm/icons/square-arrow-up-left.mjs:
lucide/dist/esm/icons/square-arrow-up-right.mjs:
lucide/dist/esm/icons/square-arrow-up.mjs:
lucide/dist/esm/icons/square-asterisk.mjs:
lucide/dist/esm/icons/square-bottom-dashed-scissors.mjs:
lucide/dist/esm/icons/square-centerline-dashed-horizontal.mjs:
lucide/dist/esm/icons/square-centerline-dashed-vertical.mjs:
lucide/dist/esm/icons/square-chart-gantt.mjs:
lucide/dist/esm/icons/square-check-big.mjs:
lucide/dist/esm/icons/square-check.mjs:
lucide/dist/esm/icons/square-chevron-down.mjs:
lucide/dist/esm/icons/square-chevron-left.mjs:
lucide/dist/esm/icons/square-chevron-right.mjs:
lucide/dist/esm/icons/square-chevron-up.mjs:
lucide/dist/esm/icons/square-code.mjs:
lucide/dist/esm/icons/square-dashed-bottom-code.mjs:
lucide/dist/esm/icons/square-dashed-kanban.mjs:
lucide/dist/esm/icons/square-dashed-bottom.mjs:
lucide/dist/esm/icons/square-dashed-mouse-pointer.mjs:
lucide/dist/esm/icons/square-dashed-text.mjs:
lucide/dist/esm/icons/square-dashed-top-solid.mjs:
lucide/dist/esm/icons/square-divide.mjs:
lucide/dist/esm/icons/square-dashed.mjs:
lucide/dist/esm/icons/square-dot.mjs:
lucide/dist/esm/icons/square-equal.mjs:
lucide/dist/esm/icons/square-function.mjs:
lucide/dist/esm/icons/square-m.mjs:
lucide/dist/esm/icons/square-library.mjs:
lucide/dist/esm/icons/square-kanban.mjs:
lucide/dist/esm/icons/square-minus.mjs:
lucide/dist/esm/icons/square-menu.mjs:
lucide/dist/esm/icons/square-mouse-pointer.mjs:
lucide/dist/esm/icons/square-parking.mjs:
lucide/dist/esm/icons/square-parking-off.mjs:
lucide/dist/esm/icons/square-pause.mjs:
lucide/dist/esm/icons/square-pen.mjs:
lucide/dist/esm/icons/square-percent.mjs:
lucide/dist/esm/icons/square-pi.mjs:
lucide/dist/esm/icons/square-pilcrow.mjs:
lucide/dist/esm/icons/square-play.mjs:
lucide/dist/esm/icons/square-plus.mjs:
lucide/dist/esm/icons/square-power.mjs:
lucide/dist/esm/icons/square-radical.mjs:
lucide/dist/esm/icons/square-round-corner.mjs:
lucide/dist/esm/icons/square-sigma.mjs:
lucide/dist/esm/icons/square-scissors.mjs:
lucide/dist/esm/icons/square-slash.mjs:
lucide/dist/esm/icons/square-split-horizontal.mjs:
lucide/dist/esm/icons/square-split-vertical.mjs:
lucide/dist/esm/icons/square-square.mjs:
lucide/dist/esm/icons/square-star.mjs:
lucide/dist/esm/icons/square-stack.mjs:
lucide/dist/esm/icons/square-stop.mjs:
lucide/dist/esm/icons/square-terminal.mjs:
lucide/dist/esm/icons/square-user-round.mjs:
lucide/dist/esm/icons/square-user.mjs:
lucide/dist/esm/icons/square-x.mjs:
lucide/dist/esm/icons/square.mjs:
lucide/dist/esm/icons/squares-intersect.mjs:
lucide/dist/esm/icons/squares-exclude.mjs:
lucide/dist/esm/icons/squares-unite.mjs:
lucide/dist/esm/icons/squares-subtract.mjs:
lucide/dist/esm/icons/squircle-dashed.mjs:
lucide/dist/esm/icons/squircle.mjs:
lucide/dist/esm/icons/squirrel.mjs:
lucide/dist/esm/icons/stamp.mjs:
lucide/dist/esm/icons/star-half.mjs:
lucide/dist/esm/icons/star-off.mjs:
lucide/dist/esm/icons/star.mjs:
lucide/dist/esm/icons/step-back.mjs:
lucide/dist/esm/icons/step-forward.mjs:
lucide/dist/esm/icons/stethoscope.mjs:
lucide/dist/esm/icons/sticker.mjs:
lucide/dist/esm/icons/sticky-note-check.mjs:
lucide/dist/esm/icons/sticky-note-minus.mjs:
lucide/dist/esm/icons/sticky-note-plus.mjs:
lucide/dist/esm/icons/sticky-note-off.mjs:
lucide/dist/esm/icons/sticky-note-x.mjs:
lucide/dist/esm/icons/sticky-note.mjs:
lucide/dist/esm/icons/sticky-notes.mjs:
lucide/dist/esm/icons/stone.mjs:
lucide/dist/esm/icons/store.mjs:
lucide/dist/esm/icons/stretch-horizontal.mjs:
lucide/dist/esm/icons/stretch-vertical.mjs:
lucide/dist/esm/icons/strikethrough.mjs:
lucide/dist/esm/icons/subscript.mjs:
lucide/dist/esm/icons/sun-dim.mjs:
lucide/dist/esm/icons/sun-medium.mjs:
lucide/dist/esm/icons/sun-moon.mjs:
lucide/dist/esm/icons/sun-snow.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/sunrise.mjs:
lucide/dist/esm/icons/superscript.mjs:
lucide/dist/esm/icons/sunset.mjs:
lucide/dist/esm/icons/swatch-book.mjs:
lucide/dist/esm/icons/swiss-franc.mjs:
lucide/dist/esm/icons/switch-camera.mjs:
lucide/dist/esm/icons/sword.mjs:
lucide/dist/esm/icons/swords.mjs:
lucide/dist/esm/icons/syringe.mjs:
lucide/dist/esm/icons/table-2.mjs:
lucide/dist/esm/icons/table-cells-merge.mjs:
lucide/dist/esm/icons/table-cells-split.mjs:
lucide/dist/esm/icons/table-columns-split.mjs:
lucide/dist/esm/icons/table-of-contents.mjs:
lucide/dist/esm/icons/table-properties.mjs:
lucide/dist/esm/icons/table-rows-split.mjs:
lucide/dist/esm/icons/table.mjs:
lucide/dist/esm/icons/tablet-smartphone.mjs:
lucide/dist/esm/icons/tablet.mjs:
lucide/dist/esm/icons/tablets.mjs:
lucide/dist/esm/icons/tag.mjs:
lucide/dist/esm/icons/tags.mjs:
lucide/dist/esm/icons/tally-2.mjs:
lucide/dist/esm/icons/tally-1.mjs:
lucide/dist/esm/icons/tally-3.mjs:
lucide/dist/esm/icons/tally-4.mjs:
lucide/dist/esm/icons/tally-5.mjs:
lucide/dist/esm/icons/tangent.mjs:
lucide/dist/esm/icons/target.mjs:
lucide/dist/esm/icons/tent-tree.mjs:
lucide/dist/esm/icons/telescope.mjs:
lucide/dist/esm/icons/tent.mjs:
lucide/dist/esm/icons/terminal.mjs:
lucide/dist/esm/icons/test-tube.mjs:
lucide/dist/esm/icons/test-tube-diagonal.mjs:
lucide/dist/esm/icons/test-tubes.mjs:
lucide/dist/esm/icons/text-align-end.mjs:
lucide/dist/esm/icons/text-align-center.mjs:
lucide/dist/esm/icons/text-align-justify.mjs:
lucide/dist/esm/icons/text-align-start.mjs:
lucide/dist/esm/icons/text-cursor-input.mjs:
lucide/dist/esm/icons/text-cursor.mjs:
lucide/dist/esm/icons/text-initial.mjs:
lucide/dist/esm/icons/text-quote.mjs:
lucide/dist/esm/icons/text-search.mjs:
lucide/dist/esm/icons/text-wrap.mjs:
lucide/dist/esm/icons/theater.mjs:
lucide/dist/esm/icons/thermometer-snowflake.mjs:
lucide/dist/esm/icons/thermometer-sun.mjs:
lucide/dist/esm/icons/thermometer.mjs:
lucide/dist/esm/icons/thumbs-down.mjs:
lucide/dist/esm/icons/thumbs-up.mjs:
lucide/dist/esm/icons/ticket-check.mjs:
lucide/dist/esm/icons/ticket-minus.mjs:
lucide/dist/esm/icons/ticket-percent.mjs:
lucide/dist/esm/icons/ticket-plus.mjs:
lucide/dist/esm/icons/ticket-slash.mjs:
lucide/dist/esm/icons/ticket-x.mjs:
lucide/dist/esm/icons/ticket.mjs:
lucide/dist/esm/icons/tickets-plane.mjs:
lucide/dist/esm/icons/tickets.mjs:
lucide/dist/esm/icons/timeline.mjs:
lucide/dist/esm/icons/timer-off.mjs:
lucide/dist/esm/icons/timer.mjs:
lucide/dist/esm/icons/timer-reset.mjs:
lucide/dist/esm/icons/toggle-left.mjs:
lucide/dist/esm/icons/toggle-right.mjs:
lucide/dist/esm/icons/toilet.mjs:
lucide/dist/esm/icons/tool-case.mjs:
lucide/dist/esm/icons/toolbox.mjs:
lucide/dist/esm/icons/torus.mjs:
lucide/dist/esm/icons/tornado.mjs:
lucide/dist/esm/icons/touchpad-off.mjs:
lucide/dist/esm/icons/touchpad.mjs:
lucide/dist/esm/icons/towel-rack.mjs:
lucide/dist/esm/icons/tractor.mjs:
lucide/dist/esm/icons/tower-control.mjs:
lucide/dist/esm/icons/toy-brick.mjs:
lucide/dist/esm/icons/traffic-cone.mjs:
lucide/dist/esm/icons/train-front-tunnel.mjs:
lucide/dist/esm/icons/train-front.mjs:
lucide/dist/esm/icons/train-track.mjs:
lucide/dist/esm/icons/tram-front.mjs:
lucide/dist/esm/icons/trash-2.mjs:
lucide/dist/esm/icons/transgender.mjs:
lucide/dist/esm/icons/trash.mjs:
lucide/dist/esm/icons/tree-deciduous.mjs:
lucide/dist/esm/icons/tree-pine.mjs:
lucide/dist/esm/icons/tree-palm.mjs:
lucide/dist/esm/icons/trees.mjs:
lucide/dist/esm/icons/trending-down.mjs:
lucide/dist/esm/icons/trending-up-down.mjs:
lucide/dist/esm/icons/trending-up.mjs:
lucide/dist/esm/icons/triangle-alert.mjs:
lucide/dist/esm/icons/triangle-dashed.mjs:
lucide/dist/esm/icons/triangle-right.mjs:
lucide/dist/esm/icons/triangle.mjs:
lucide/dist/esm/icons/trophy.mjs:
lucide/dist/esm/icons/truck-electric.mjs:
lucide/dist/esm/icons/truck.mjs:
lucide/dist/esm/icons/turkish-lira.mjs:
lucide/dist/esm/icons/turntable.mjs:
lucide/dist/esm/icons/turtle.mjs:
lucide/dist/esm/icons/tv-minimal-play.mjs:
lucide/dist/esm/icons/tv-minimal.mjs:
lucide/dist/esm/icons/tv.mjs:
lucide/dist/esm/icons/type-outline.mjs:
lucide/dist/esm/icons/type.mjs:
lucide/dist/esm/icons/umbrella-off.mjs:
lucide/dist/esm/icons/umbrella.mjs:
lucide/dist/esm/icons/underline.mjs:
lucide/dist/esm/icons/undo-2.mjs:
lucide/dist/esm/icons/undo-dot.mjs:
lucide/dist/esm/icons/undo.mjs:
lucide/dist/esm/icons/unfold-horizontal.mjs:
lucide/dist/esm/icons/unfold-vertical.mjs:
lucide/dist/esm/icons/ungroup.mjs:
lucide/dist/esm/icons/university.mjs:
lucide/dist/esm/icons/unlink-2.mjs:
lucide/dist/esm/icons/unlink.mjs:
lucide/dist/esm/icons/unplug.mjs:
lucide/dist/esm/icons/upload.mjs:
lucide/dist/esm/icons/usb.mjs:
lucide/dist/esm/icons/user-check.mjs:
lucide/dist/esm/icons/user-cog.mjs:
lucide/dist/esm/icons/user-key.mjs:
lucide/dist/esm/icons/user-minus.mjs:
lucide/dist/esm/icons/user-lock.mjs:
lucide/dist/esm/icons/user-pen.mjs:
lucide/dist/esm/icons/user-plus.mjs:
lucide/dist/esm/icons/user-round-check.mjs:
lucide/dist/esm/icons/user-round-key.mjs:
lucide/dist/esm/icons/user-round-cog.mjs:
lucide/dist/esm/icons/user-round-minus.mjs:
lucide/dist/esm/icons/user-round-pen.mjs:
lucide/dist/esm/icons/user-round-plus.mjs:
lucide/dist/esm/icons/user-round-search.mjs:
lucide/dist/esm/icons/user-round-x.mjs:
lucide/dist/esm/icons/user-round.mjs:
lucide/dist/esm/icons/user-search.mjs:
lucide/dist/esm/icons/user-star.mjs:
lucide/dist/esm/icons/user-x.mjs:
lucide/dist/esm/icons/user.mjs:
lucide/dist/esm/icons/users-round.mjs:
lucide/dist/esm/icons/users.mjs:
lucide/dist/esm/icons/utensils-crossed.mjs:
lucide/dist/esm/icons/utensils.mjs:
lucide/dist/esm/icons/utility-pole.mjs:
lucide/dist/esm/icons/van.mjs:
lucide/dist/esm/icons/variable.mjs:
lucide/dist/esm/icons/vector-square.mjs:
lucide/dist/esm/icons/vegan.mjs:
lucide/dist/esm/icons/venetian-mask.mjs:
lucide/dist/esm/icons/vault.mjs:
lucide/dist/esm/icons/venus-and-mars.mjs:
lucide/dist/esm/icons/vibrate-off.mjs:
lucide/dist/esm/icons/venus.mjs:
lucide/dist/esm/icons/vibrate.mjs:
lucide/dist/esm/icons/video-off.mjs:
lucide/dist/esm/icons/video.mjs:
lucide/dist/esm/icons/videotape.mjs:
lucide/dist/esm/icons/view.mjs:
lucide/dist/esm/icons/voicemail.mjs:
lucide/dist/esm/icons/volume-1.mjs:
lucide/dist/esm/icons/volleyball.mjs:
lucide/dist/esm/icons/volume-off.mjs:
lucide/dist/esm/icons/volume-2.mjs:
lucide/dist/esm/icons/volume-x.mjs:
lucide/dist/esm/icons/volume.mjs:
lucide/dist/esm/icons/vote.mjs:
lucide/dist/esm/icons/wallet-cards.mjs:
lucide/dist/esm/icons/wallet.mjs:
lucide/dist/esm/icons/wallet-minimal.mjs:
lucide/dist/esm/icons/wallpaper.mjs:
lucide/dist/esm/icons/wand-sparkles.mjs:
lucide/dist/esm/icons/wand.mjs:
lucide/dist/esm/icons/warehouse.mjs:
lucide/dist/esm/icons/washing-machine.mjs:
lucide/dist/esm/icons/watch.mjs:
lucide/dist/esm/icons/waves-arrow-up.mjs:
lucide/dist/esm/icons/waves-arrow-down.mjs:
lucide/dist/esm/icons/waves-horizontal.mjs:
lucide/dist/esm/icons/waves-ladder.mjs:
lucide/dist/esm/icons/waves-vertical.mjs:
lucide/dist/esm/icons/waypoints.mjs:
lucide/dist/esm/icons/webcam.mjs:
lucide/dist/esm/icons/webhook-off.mjs:
lucide/dist/esm/icons/webhook.mjs:
lucide/dist/esm/icons/weight-tilde.mjs:
lucide/dist/esm/icons/weight.mjs:
lucide/dist/esm/icons/wheat-off.mjs:
lucide/dist/esm/icons/wheat.mjs:
lucide/dist/esm/icons/wifi-cog.mjs:
lucide/dist/esm/icons/wifi-high.mjs:
lucide/dist/esm/icons/whole-word.mjs:
lucide/dist/esm/icons/wifi-low.mjs:
lucide/dist/esm/icons/wifi-off.mjs:
lucide/dist/esm/icons/wifi-pen.mjs:
lucide/dist/esm/icons/wifi-sync.mjs:
lucide/dist/esm/icons/wifi-zero.mjs:
lucide/dist/esm/icons/wifi.mjs:
lucide/dist/esm/icons/wind-arrow-down.mjs:
lucide/dist/esm/icons/wind.mjs:
lucide/dist/esm/icons/wine-off.mjs:
lucide/dist/esm/icons/wine.mjs:
lucide/dist/esm/icons/workflow.mjs:
lucide/dist/esm/icons/worm.mjs:
lucide/dist/esm/icons/wrench.mjs:
lucide/dist/esm/icons/x-line-top.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/icons/zap-off.mjs:
lucide/dist/esm/icons/zap.mjs:
lucide/dist/esm/icons/zodiac-aquarius.mjs:
lucide/dist/esm/icons/zodiac-aries.mjs:
lucide/dist/esm/icons/zodiac-cancer.mjs:
lucide/dist/esm/icons/zodiac-capricorn.mjs:
lucide/dist/esm/icons/zodiac-gemini.mjs:
lucide/dist/esm/icons/zodiac-leo.mjs:
lucide/dist/esm/icons/zodiac-libra.mjs:
lucide/dist/esm/icons/zodiac-ophiuchus.mjs:
lucide/dist/esm/icons/zodiac-pisces.mjs:
lucide/dist/esm/icons/zodiac-sagittarius.mjs:
lucide/dist/esm/icons/zodiac-scorpio.mjs:
lucide/dist/esm/icons/zodiac-taurus.mjs:
lucide/dist/esm/icons/zodiac-virgo.mjs:
lucide/dist/esm/icons/zoom-in.mjs:
lucide/dist/esm/icons/zoom-out.mjs:
lucide/dist/esm/iconsAndAliases.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.17.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
