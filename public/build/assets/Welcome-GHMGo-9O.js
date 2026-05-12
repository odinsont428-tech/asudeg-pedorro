import{j as e,r as x,a as A,Y as q}from"./app-BqRdrcVy.js";import{F}from"./Footer-BIzlPyU_.js";import{H as V}from"./Header-K-QPAGLR.js";import{X as H}from"./index.es-NrPewqiq.js";import"./dialog-BmCONR69.js";import"./transition-BI8u89pK.js";const W=()=>e.jsxs("section",{className:" relative z-10 mx-auto my-24 max-w-[70ch] text-pretty px-6 text-left text-xl sm:px-20",children:[e.jsx("img",{className:"m-auto mb-1 h-auto w-50 sm:w-60 md:w-70 lg:w-80 xl:w-98",src:"/logo2.webp",alt:"Logo Alianza Sureña"}),e.jsx("h1",{className:"mx-auto mb-1 text-wrap text-center text-2xl text-green-800 font-semibold tracking-wide sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl",children:"Gestión Promoción y Servicio"})]}),X=W;class g extends HTMLElement{constructor(){super(),this.isIframeLoaded=!1,this.setupDom()}static get observedAttributes(){return["videoid","playlistid"]}connectedCallback(){this.addEventListener("pointerover",g.warmConnections,{once:!0}),this.addEventListener("click",()=>this.addIframe())}get videoId(){return encodeURIComponent(this.getAttribute("videoid")||"")}set videoId(t){this.setAttribute("videoid",t)}get playlistId(){return encodeURIComponent(this.getAttribute("playlistid")||"")}set playlistId(t){this.setAttribute("playlistid",t)}get videoTitle(){return this.getAttribute("videotitle")||"Video"}set videoTitle(t){this.setAttribute("videotitle",t)}get videoPlay(){return this.getAttribute("videoPlay")||"Play"}set videoPlay(t){this.setAttribute("videoPlay",t)}get videoStartAt(){return this.getAttribute("videoStartAt")||"0"}get autoLoad(){return this.hasAttribute("autoload")}get noCookie(){return this.hasAttribute("nocookie")}get posterQuality(){return this.getAttribute("posterquality")||"hqdefault"}get posterLoading(){return this.getAttribute("posterloading")||"lazy"}get params(){return`start=${this.videoStartAt}&${this.getAttribute("params")}`}set params(t){this.setAttribute("params",t)}setupDom(){const t=this.attachShadow({mode:"open"});let s="";window.liteYouTubeNonce&&(s=`nonce="${window.liteYouTubeNonce}"`),t.innerHTML=`
      <style ${s}>
        :host {
          contain: content;
          display: block;
          position: relative;
          width: 100%;
          padding-bottom: calc(100% / (16 / 9));
        }

        @media (max-width: 40em) {
          :host([short]) {
            padding-bottom: calc(100% / (9 / 16));
          }
        }

        #frame, #fallbackPlaceholder, iframe {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
        }

        #frame {
          cursor: pointer;
        }

        #fallbackPlaceholder {
          object-fit: cover;
        }

        #frame::before {
          content: '';
          display: block;
          position: absolute;
          top: 0;
          background-image: linear-gradient(180deg, #111 -20%, transparent 90%);
          height: 60px;
          width: 100%;
          z-index: 1;
        }

        #playButton {
          width: 68px;
          height: 48px;
          background-color: transparent;
          background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 48"><path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="red"/><path d="M45 24 27 14v20" fill="white"/></svg>');
          z-index: 1;
          border: 0;
          border-radius: inherit;
        }

        #playButton:before {
          content: '';
          border-style: solid;
          border-width: 11px 0 11px 19px;
          border-color: transparent transparent transparent #fff;
        }

        #playButton,
        #playButton:before {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate3d(-50%, -50%, 0);
          cursor: inherit;
        }

        /* Post-click styles */
        .activated {
          cursor: unset;
        }

        #frame.activated::before,
        #frame.activated > #playButton {
          display: none;
        }
      </style>
      <div id="frame">
        <picture>
          <source id="webpPlaceholder" type="image/webp">
          <source id="jpegPlaceholder" type="image/jpeg">
          <img id="fallbackPlaceholder" referrerpolicy="origin" loading="lazy">
        </picture>
        <button id="playButton"></button>
      </div>
    `,this.domRefFrame=t.querySelector("#frame"),this.domRefImg={fallback:t.querySelector("#fallbackPlaceholder"),webp:t.querySelector("#webpPlaceholder"),jpeg:t.querySelector("#jpegPlaceholder")},this.domRefPlayButton=t.querySelector("#playButton")}setupComponent(){this.initImagePlaceholder(),this.domRefPlayButton.setAttribute("aria-label",`${this.videoPlay}: ${this.videoTitle}`),this.setAttribute("title",`${this.videoPlay}: ${this.videoTitle}`),(this.autoLoad||this.isYouTubeShort())&&this.initIntersectionObserver()}attributeChangedCallback(t,s,n){switch(t){case"videoid":case"playlistid":case"videoTitle":case"videoPlay":{s!==n&&(this.setupComponent(),this.domRefFrame.classList.contains("activated")&&(this.domRefFrame.classList.remove("activated"),this.shadowRoot.querySelector("iframe").remove(),this.isIframeLoaded=!1));break}}}addIframe(t=!1){if(!this.isIframeLoaded){let s=t?0:1;const n=this.noCookie?"-nocookie":"";let d;this.playlistId?d=`?listType=playlist&list=${this.playlistId}&`:d=`${this.videoId}?`,this.isYouTubeShort()&&(this.params=`loop=1&mute=1&modestbranding=1&playsinline=1&rel=0&enablejsapi=1&playlist=${this.videoId}`,s=1);const m=`
<iframe frameborder="0" title="${this.videoTitle}"
  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen
  src="https://www.youtube${n}.com/embed/${d}autoplay=${s}&${this.params}"
></iframe>`;this.domRefFrame.insertAdjacentHTML("beforeend",m),this.domRefFrame.classList.add("activated"),this.isIframeLoaded=!0,this.attemptShortAutoPlay(),this.dispatchEvent(new CustomEvent("liteYoutubeIframeLoaded",{detail:{videoId:this.videoId},bubbles:!0,cancelable:!0}))}}initImagePlaceholder(){var n,d;const t=`https://i.ytimg.com/vi_webp/${this.videoId}/${this.posterQuality}.webp`,s=`https://i.ytimg.com/vi/${this.videoId}/${this.posterQuality}.jpg`;this.domRefImg.fallback.loading=this.posterLoading,this.domRefImg.webp.srcset=t,this.domRefImg.jpeg.srcset=s,this.domRefImg.fallback.src=s,this.domRefImg.fallback.setAttribute("aria-label",`${this.videoPlay}: ${this.videoTitle}`),(d=(n=this.domRefImg)==null?void 0:n.fallback)==null||d.setAttribute("alt",`${this.videoPlay}: ${this.videoTitle}`)}initIntersectionObserver(){const t={root:null,rootMargin:"0px",threshold:0};new IntersectionObserver((n,d)=>{n.forEach(m=>{m.isIntersecting&&!this.isIframeLoaded&&(g.warmConnections(),this.addIframe(!0),d.unobserve(this))})},t).observe(this)}attemptShortAutoPlay(){this.isYouTubeShort()&&setTimeout(()=>{var t,s;(s=(t=this.shadowRoot.querySelector("iframe"))==null?void 0:t.contentWindow)==null||s.postMessage('{"event":"command","func":"playVideo","args":""}',"*")},2e3)}isYouTubeShort(){return this.getAttribute("short")===""&&window.matchMedia("(max-width: 40em)").matches}static addPrefetch(t,s){const n=document.createElement("link");n.rel=t,n.href=s,n.crossOrigin="true",document.head.append(n)}static warmConnections(){g.isPreconnected||window.liteYouTubeIsPreconnected||(g.addPrefetch("preconnect","https://i.ytimg.com/"),g.addPrefetch("preconnect","https://s.ytimg.com"),g.addPrefetch("preconnect","https://www.youtube.com"),g.addPrefetch("preconnect","https://www.google.com"),g.addPrefetch("preconnect","https://googleads.g.doubleclick.net"),g.addPrefetch("preconnect","https://static.doubleclick.net"),g.isPreconnected=!0,window.liteYouTubeIsPreconnected=!0)}}g.isPreconnected=!1;customElements.define("lite-youtube",g);const Y=()=>e.jsx("section",{className:"w-full p-20 max-w-[1400px] mx-auto",children:e.jsx("lite-youtube",{className:"relative z-10 overflow-hidden shadow-2xl shadow-white/10 rounded-xl",videoid:"dHl55OYa0hA",videotitle:"Alianza Sureña",style:{width:"100%",height:"100%"}})}),J=Y,G=()=>{const r=[{src:"/banner2.webp",alt:"Próximos Torneos",title:"Próximos Torneos",description:"Conoce los próximos torneos y regístrate para participar",button:"Ver Torneos",link:"/listarTorneos"},{src:"/banner1.webp",alt:"Torneos en Curso",title:"Torneos en Curso",description:"Sigue los torneos que están actualmente en juego",button:"Ver Torneos",link:"/torneosIniciados"},{src:"/banner3.webp",alt:"Torneos Finalizados",title:"Torneos Finalizados",description:"Revisa los resultados de los torneos finalizados",button:"Ver Torneos",link:"/finalizadosTorneos"}],[t,s]=x.useState(0),n=f=>{window.location.href=f},d=()=>{const f=t===0?r.length-1:t-1;s(f)},m=()=>{const f=t===r.length-1?0:t+1;s(f)};return e.jsx("div",{className:"relative w-full",children:e.jsxs("div",{className:"relative overflow-hidden rounded-lg h-56 sm:h-72 md:h-96 lg:h-[36rem]",children:[e.jsx("div",{className:"absolute w-full h-full",children:r.map((f,p)=>e.jsxs("div",{className:`absolute w-full h-full transition-opacity duration-1000 ${p===t?"opacity-100":"opacity-0"}`,children:[e.jsx("img",{src:f.src,alt:f.alt,className:"object-cover w-full h-full"}),e.jsx("div",{className:"absolute inset-0 flex items-center justify-center lg:justify-end",children:e.jsxs("div",{className:"relative flex items-center justify-center w-full h-full lg:justify-end",children:[e.jsx("div",{className:"absolute top-0 hidden w-full h-full origin-top-left transform -rotate-45 left-1/2 lg:block",style:{width:"150%",height:"200%",backgroundImage:"linear-gradient(290deg, rgb(112, 178, 38) 55%, rgba(0, 0, 0, 0.23) 47%)",color:"#333",lineHeight:"24px"}}),e.jsx("div",{className:"absolute inset-x-0 bottom-0 h-80 sm:h-2/3 bg-gradient-to-t from-black via-transparent to-transparent lg:inset-0 lg:bg-none"}),e.jsxs("div",{className:"relative z-10 flex flex-col items-center justify-center h-full p-6 text-center text-white lg:p-7 lg:text-right lg:items-start lg:mr-16",children:[e.jsx("h2",{className:"relative order-2 mb-2 text-2xl font-bold sm:text-3xl md:text-6xl lg:order-1",children:f.title}),e.jsx("p",{className:"relative order-3 mb-4 text-sm font-semibold sm:text-base md:text-xl lg:order-2",children:f.description}),e.jsx("button",{className:"relative self-center order-1 px-8 py-2 font-semibold text-white transition duration-300 transform rounded-full shadow-lg bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 hover:scale-105 hover:shadow-xl lg:self-end lg:order-3",onClick:()=>n(f.link),children:f.button})]})]})})]},p))}),e.jsxs("button",{onClick:d,className:"absolute z-30 flex items-center justify-center hidden w-10 h-10 text-white transform -translate-y-1/2 bg-black bg-opacity-50 rounded-full left-2 top-1/2 hover:bg-opacity-75 lg:flex",children:[e.jsx("span",{className:"sr-only",children:"Previous"}),e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M15 19l-7-7 7-7"})})]}),e.jsxs("button",{onClick:m,className:"absolute z-30 flex items-center justify-center hidden w-10 h-10 text-white transform -translate-y-1/2 bg-black bg-opacity-50 rounded-full right-2 top-1/2 hover:bg-opacity-75 lg:flex",children:[e.jsx("span",{className:"sr-only",children:"Next"}),e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M9 5l7 7-7 7"})})]})]})})},Q=G,_="Left",Z="Right",K="Up",ee="Down",M={delta:10,preventScrollOnSwipe:!1,rotationAngle:0,trackMouse:!1,trackTouch:!0,swipeDuration:1/0,touchEventOptions:{passive:!0}},$={first:!0,initial:[0,0],start:0,swiping:!1,xy:[0,0]},E="mousemove",D="mouseup",te="touchend",se="touchmove",oe="touchstart";function re(r,t,s,n){return r>t?s>0?Z:_:n>0?ee:K}function R(r,t){if(t===0)return r;const s=Math.PI/180*t,n=r[0]*Math.cos(s)+r[1]*Math.sin(s),d=r[1]*Math.cos(s)-r[0]*Math.sin(s);return[n,d]}function ne(r,t){const s=a=>{const i="touches"in a;i&&a.touches.length>1||r((l,h)=>{h.trackMouse&&!i&&(document.addEventListener(E,n),document.addEventListener(D,f));const{clientX:b,clientY:y}=i?a.touches[0]:a,j=R([b,y],h.rotationAngle);return h.onTouchStartOrOnMouseDown&&h.onTouchStartOrOnMouseDown({event:a}),Object.assign(Object.assign(Object.assign({},l),$),{initial:j.slice(),xy:j,start:a.timeStamp||0})})},n=a=>{r((i,l)=>{const h="touches"in a;if(h&&a.touches.length>1)return i;if(a.timeStamp-i.start>l.swipeDuration)return i.swiping?Object.assign(Object.assign({},i),{swiping:!1}):i;const{clientX:b,clientY:y}=h?a.touches[0]:a,[j,O]=R([b,y],l.rotationAngle),T=j-i.xy[0],S=O-i.xy[1],k=Math.abs(T),N=Math.abs(S),L=(a.timeStamp||0)-i.start,I=Math.sqrt(k*k+N*N)/(L||1),c=[T/(L||1),S/(L||1)],u=re(k,N,T,S),o=typeof l.delta=="number"?l.delta:l.delta[u.toLowerCase()]||M.delta;if(k<o&&N<o&&!i.swiping)return i;const v={absX:k,absY:N,deltaX:T,deltaY:S,dir:u,event:a,first:i.first,initial:i.initial,velocity:I,vxvy:c};v.first&&l.onSwipeStart&&l.onSwipeStart(v),l.onSwiping&&l.onSwiping(v);let w=!1;return(l.onSwiping||l.onSwiped||l[`onSwiped${u}`])&&(w=!0),w&&l.preventScrollOnSwipe&&l.trackTouch&&a.cancelable&&a.preventDefault(),Object.assign(Object.assign({},i),{first:!1,eventData:v,swiping:!0})})},d=a=>{r((i,l)=>{let h;if(i.swiping&&i.eventData){if(a.timeStamp-i.start<l.swipeDuration){h=Object.assign(Object.assign({},i.eventData),{event:a}),l.onSwiped&&l.onSwiped(h);const b=l[`onSwiped${h.dir}`];b&&b(h)}}else l.onTap&&l.onTap({event:a});return l.onTouchEndOrOnMouseUp&&l.onTouchEndOrOnMouseUp({event:a}),Object.assign(Object.assign(Object.assign({},i),$),{eventData:h})})},m=()=>{document.removeEventListener(E,n),document.removeEventListener(D,f)},f=a=>{m(),d(a)},p=(a,i)=>{let l=()=>{};if(a&&a.addEventListener){const h=Object.assign(Object.assign({},M.touchEventOptions),i.touchEventOptions),b=[[oe,s,h],[se,n,Object.assign(Object.assign({},h),i.preventScrollOnSwipe?{passive:!1}:{})],[te,d,h]];b.forEach(([y,j,O])=>a.addEventListener(y,j,O)),l=()=>b.forEach(([y,j])=>a.removeEventListener(y,j))}return l},P={ref:a=>{a!==null&&r((i,l)=>{if(i.el===a)return i;const h={};return i.el&&i.el!==a&&i.cleanUpTouch&&(i.cleanUpTouch(),h.cleanUpTouch=void 0),l.trackTouch&&a&&(h.cleanUpTouch=p(a,l)),Object.assign(Object.assign(Object.assign({},i),{el:a}),h)})}};return t.trackMouse&&(P.onMouseDown=s),[P,p]}function ae(r,t,s,n){return!t.trackTouch||!r.el?(r.cleanUpTouch&&r.cleanUpTouch(),Object.assign(Object.assign({},r),{cleanUpTouch:void 0})):r.cleanUpTouch?t.preventScrollOnSwipe!==s.preventScrollOnSwipe||t.touchEventOptions.passive!==s.touchEventOptions.passive?(r.cleanUpTouch(),Object.assign(Object.assign({},r),{cleanUpTouch:n(r.el,t)})):r:Object.assign(Object.assign({},r),{cleanUpTouch:n(r.el,t)})}function ie(r){const{trackMouse:t}=r,s=x.useRef(Object.assign({},$)),n=x.useRef(Object.assign({},M)),d=x.useRef(Object.assign({},n.current));d.current=Object.assign({},n.current),n.current=Object.assign(Object.assign({},M),r);let m;for(m in M)n.current[m]===void 0&&(n.current[m]=M[m]);const[f,p]=x.useMemo(()=>ne(C=>s.current=C(s.current,n.current),{trackMouse:t}),[t]);return s.current=ae(s.current,n.current,d.current,p),f}const le=({programaciones_faces:r})=>{const t=x.useRef(null),[s,n]=x.useState(!1),[d,m]=x.useState(0),[f,p]=x.useState(0),[C,P]=x.useState(0),[a,i]=x.useState(0);x.useEffect(()=>{const c=()=>{if(t.current){const u=t.current.querySelector(".card");if(u){const o=u.offsetWidth;P(o);const v=Math.floor(t.current.offsetWidth/o);i(v)}t.current.scrollLeft=0}};return c(),window.addEventListener("resize",c),()=>{window.removeEventListener("resize",c)}},[]);const l=c=>{t.current&&(n(!0),m(c.pageX-t.current.offsetLeft),p(t.current.scrollLeft))},h=()=>{n(!1)},b=c=>{if(!s||!t.current)return;c.preventDefault();const o=((c.pageX||c.touches[0].pageX)-d)*2;t.current.scrollLeft=f-o},y=c=>{b(c)},j=ie({onSwipedLeft:()=>{t.current&&t.current.scrollBy({left:C*a,behavior:"smooth"})},onSwipedRight:()=>{t.current&&t.current.scrollBy({left:-C*a,behavior:"smooth"})},preventDefaultTouchmoveEvent:!0,trackMouse:!0}),O=c=>{const u=new Date(c),o=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"],v=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],w=o[u.getUTCDay()],z=u.getUTCDate(),B=v[u.getUTCMonth()],U=u.getUTCFullYear();return`${w} ${z} ${B} de ${U}`},T=c=>{const u=new Date(c),o=u.getUTCDate(),w=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"][u.getUTCMonth()];return`${o} ${w}`},S=r.reduce((c,u)=>{const o=`${u.nombreFase}-${u.FechaPartido}`;return c[o]||(c[o]={fase:u.nombreFase,fecha:u.FechaPartido,matches:[]}),c[o].matches.push(u),c},{}),k=Object.values(S),N=c=>c.replace("Fútbol Club","FC").replace("Club Deportivo","CD").replace("Unión Deportiva","UD").replace("Unión","U.").replace("Deportivo","Dep.").replace("Universidad","U.").replace("Atlético","Atl.").replace("Unidad Deportiva del","UP"),L=(c,u=12)=>c.length>u?`${c.substring(0,u)}...`:c,I=c=>L(N(c));return e.jsxs("div",{className:"flex items-center justify-center text-white mt-28 bg-gradient-to-b from-gray-800 to-gray-900",children:[e.jsx("div",{className:"relative w-full p-4 overflow-hidden max-w-screen-2xl",style:{userSelect:"none"},ref:t,onMouseDown:l,onMouseLeave:h,onMouseUp:h,onMouseMove:b,onTouchStart:l,onTouchEnd:h,onTouchMove:y,...j,children:e.jsx("div",{className:"flex space-x-4 overflow-x-auto transition-transform duration-300 ease-in-out custom-scrollbar md:transition-none md:duration-0 md:ease-in-out",style:{scrollBehavior:"smooth"},children:k.map((c,u)=>e.jsxs("div",{className:"flex flex-col flex-none w-auto px-2",children:[e.jsxs("h2",{className:"mt-2 mb-2 text-xl font-semibold text-green-400 whitespace-nowrap",children:[c.fase," - ",O(c.fecha)]}),e.jsx("div",{className:"flex space-x-2",children:c.matches.map((o,v)=>e.jsx("div",{className:"relative flex-none w-auto h-auto p-2 card",children:e.jsxs("div",{className:"flex flex-col justify-between h-full p-3 border-l-4 rounded-lg shadow-lg bg-gradient-to-br from-gray-800 to-gray-700 border-neon-blue backdrop-blur-md",children:[e.jsxs("div",{className:"absolute top-0 right-0 flex flex-col items-end justify-center h-auto p-1 bg-green-700 rounded-bl-lg",children:[e.jsx("p",{className:"m-0 text-sm font-medium text-white capitalize",children:T(o.FechaPartido)}),e.jsx("p",{className:"m-0 text-sm font-medium text-white capitalize",children:new Date(`1970-01-01T${o.HoraPartido}`).toLocaleString("es-ES",{hour:"numeric",minute:"numeric",hour12:!0,timeZone:"America/Bogota"})})]}),e.jsxs("div",{className:"flex-grow",children:[e.jsx("div",{className:"flex items-center mb-2 min-h-[3rem]",children:e.jsxs("a",{href:`${o.geolocalizacion}`,target:"_blank",rel:"noopener noreferrer",className:"flex items-center text-green-400 capitalize transition-transform duration-300 transform hover:scale-110 hover:text-green-500 md:transition-none md:transform-none",children:[e.jsx("span",{role:"img","aria-label":"geolocalización",className:"mr-1 text-red-600",children:e.jsx("i",{className:"fa-solid fa-location-dot"})}),e.jsx("p",{className:"text-sm text-gray-300",children:o.nomLugar})]})}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"flex flex-col items-center justify-center w-1/3 mx-5",children:e.jsx(A,{href:`/Equipo/${o.idEquipoLocal}`,className:"flex flex-col items-center capitalize transition-transform duration-300 transform text-neon-blue hover:scale-110 hover:text-green-500 md:transition-none md:transform-none",children:e.jsxs("div",{className:"flex flex-row justify-between w-full",children:[e.jsxs("div",{className:"flex flex-col items-center w-1/2",children:[e.jsx("img",{src:`/storage/${o.escudoEquipoLocal}`,onError:w=>{w.target.onerror=null,w.target.src="/escudo.svg"},alt:o.nombreEquipoLocal,className:"w-10 h-10 mb-1 rounded-full shadow-md"}),e.jsx("p",{className:"text-sm font-medium text-center text-gray-200 capitalize truncate",children:o.nombreEquipoLocal?I(o.nombreEquipoLocal):`Posición: ${o.posicion_local}`})]}),e.jsxs("div",{className:"flex flex-col items-center w-1/2",children:[o.TarjetasAmarillasLocal>0?e.jsxs("span",{className:"text-yellow-400",children:[e.jsx("i",{className:"mr-1 fas fa-square"}),o.TarjetasAmarillasLocal]}):e.jsxs("span",{className:"text-transparent",children:[e.jsx("i",{className:"mr-1 fas fa-square"}),"0"]}),o.TarjetasRojasLocal>0?e.jsxs("span",{className:"ml-1 text-red-400",children:[e.jsx("i",{className:"mr-1 fas fa-square"}),o.TarjetasRojasLocal]}):e.jsxs("span",{className:"ml-1 text-transparent",children:[e.jsx("i",{className:"mr-1 fas fa-square"}),"0"]})]})]})})}),e.jsx("div",{className:"flex flex-col items-center justify-center w-1/3",children:e.jsx("div",{className:"w-1*",children:e.jsx(A,{href:`/resultados?partido=${o.partido}&torneo=${o.torneo}`,className:"flex flex-col items-center capitalize transition-transform duration-300 transform text-neon-blue hover:scale-110 hover:text-green-500 md:transition-none md:transform-none",children:e.jsxs("p",{className:"px-2 py-1 text-lg font-semibold text-center text-white capitalize bg-gray-900 bg-opacity-75 rounded-md",children:[o.GolesLocal," ","-"," ",o.GolesVisitante,e.jsx("span",{className:"block mt-1 text-sm text-gray-300",children:"Ver más"})]})})})}),e.jsx("div",{className:"flex flex-col items-center justify-center w-1/3 mx-5",children:e.jsx(A,{href:`/Equipo/${o.idEquipoVisitante}`,className:"flex flex-col items-center capitalize transition-transform duration-300 transform text-neon-blue hover:scale-110 hover:text-green-500 md:transition-none md:transform-none",children:e.jsxs("div",{className:"flex flex-row justify-between w-full",children:[e.jsxs("div",{className:"flex flex-col items-center w-1/2",children:[o.TarjetasAmarillasVisitante>0?e.jsxs("span",{className:"text-yellow-400",children:[o.TarjetasAmarillasVisitante,e.jsx("i",{className:"ml-1 fas fa-square"})]}):e.jsxs("span",{className:"text-transparent",children:["0",e.jsx("i",{className:"ml-1 fas fa-square"})]}),o.TarjetasRojasVisitante>0?e.jsxs("span",{className:"ml-1 text-red-400",children:[o.TarjetasRojasVisitante,e.jsx("i",{className:"ml-1 fas fa-square"})]}):e.jsxs("span",{className:"ml-1 text-transparent",children:["0",e.jsx("i",{className:"ml-1 fas fa-square"})]})]}),e.jsxs("div",{className:"flex flex-col items-center w-1/2",children:[e.jsx("img",{src:`/storage/${o.escudoEquipoVisitante}`,onError:w=>{w.target.onerror=null,w.target.src="/escudo.svg"},alt:o.nombreEquipoVisitante,className:"w-10 h-10 mb-1 rounded-full shadow-md"}),e.jsx("p",{className:"text-sm font-medium text-center text-gray-200 capitalize truncate",children:o.nombreEquipoVisitante?I(o.nombreEquipoVisitante):`Posición: ${o.posicion_visitante}`})]})]})})})]})]})]})},v))})]},u))})}),e.jsx("style",{children:`
        .custom-scrollbar::-webkit-scrollbar {
            height: 20px; /* Aumenta la altura aquí */
        }

        .custom-scrollbar::-webkit-scrollbar-track {
            background: #2d3748; /* Tailwind's gray-700 */
            border-radius: 100px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #38a169; /* Tailwind's green-500 */
            border-radius: 100px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #2f855a; /* Tailwind's green-600 */
        }

        .carousel-grabbing {
            cursor: grabbing !important;
        }

        .carousel-grab {
            cursor: grab !important;
        }
    `})]})},ce=le,de=()=>{const[r,t]=x.useState(null),s=d=>{t(d)},n=()=>{t(null)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
          .bento-img {
            border-radius: 8px;
            box-shadow: 0 0 30px 0 rgba(0, 0, 0, 0.1);
            width: 100%;
            height: auto;
            transition: transform .3s, box-shadow .3s;
            object-fit: cover;
            max-height: 200px;
            cursor: pointer;
            position: relative;
          }
          .bento-img:hover {
            transform: scale(1.05);
            box-shadow: 0 0 40px 0 rgba(0, 0, 0, 0.2);
          }
          .bento-caption {
            position: absolute;
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
            background-color: rgba(0, 0, 0, 0.7);
            color: #fff;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 14px;
            display: none;
            transition: opacity .3s;
          }
          .bento-img:hover + .bento-caption {
            display: block;
            opacity: 1;
          }
        `}),e.jsx("div",{className:"container px-4 mx-auto",children:e.jsx("div",{className:"flex flex-wrap justify-center gap-4",children:[{src:"/Bento/osbol.webp",alt:"Osbol Marketing Deportivo",link:"https://www.facebook.com/profile.php?id=853397289"},{src:"/Bento/fortaleza.webp",alt:"Fortaleza Tienda Deportiva",link:"https://www.facebook.com/profile.php?id=61552098326569"},{src:"/Bento/paisitas.webp",alt:"Los Paisitas",link:"https://festivaldefestivales.com"},{src:"/Bento/Baby.webp",alt:"Baby Futbol",link:"https://festivaldefestivales.com/festivales/futbol/"},{src:"/Bento/festival.webp",alt:"Festival Festivales",link:"https://www.facebook.com/CDLosPaisitas/?locale=es_LA"},{src:"/Bento/liganarino.webp",alt:"Liga Nariño",link:"https://www.facebook.com/ligafutbolnarino/"},{src:"/Bento/futurasEstrellas.webp",alt:"Futuras Estrellas",link:"https://www.facebook.com/oscararmando.futurasestrellas?locale=es_LA"},{src:"/Bento/chiquifutbol.webp",alt:"Chiquifutbol Vigor",link:"https://www.facebook.com/VigorColombia/?locale=es_LA"},{src:"/Bento/cafe.webp",alt:"Copa del Cafe",link:"https://www.facebook.com/stories/3625459694369756/?source=profile_highlight&locale=es_ES"}].map((d,m)=>e.jsx("div",{className:"relative w-full p-2 sm:w-1/2 md:w-1/3",children:e.jsxs("a",{href:d.link,target:"_blank",rel:"noopener noreferrer",children:[e.jsx("img",{className:`bento-img ${r===m?"transform scale-110":""}`,src:d.src,alt:d.alt,onMouseEnter:()=>s(m),onMouseLeave:n}),r===m&&e.jsxs("div",{className:"bento-caption",children:["Ir a ",d.alt]})]})},m))})})]})},ue=de,he=({torneoEnCurso:r})=>{const[t,s]=x.useState(""),n={rowsPerPageText:"Torneos por página",rangeSeparatorText:"de",selectAllRowsItem:!0,selectAllRowsItemText:"Todos"},d=[{name:"Nombre del Torneo",selector:p=>e.jsx("div",{className:"mb-4 text-center",children:e.jsx("a",{href:`/listarTorneos/${p.id}`,className:"text-2xl font-bold text-orange-600 transition-colors duration-300 hover:underline hover:text-orange-700",children:p.nombreTorneo})}),sortable:!0},{name:"",cell:p=>e.jsxs("div",{className:"flex flex-col items-center mt-4 space-y-2 md:flex-row md:space-y-0 md:space-x-4",children:[e.jsxs("a",{href:`/tablaGrupos?torneo_id=${p.id}`,className:"inline-flex items-center px-4 py-2 text-blue-600 transition-colors duration-300 bg-blue-100 rounded-lg shadow hover:text-blue-700 hover:bg-blue-200",children:[e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"w-6 h-6 mr-2",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M3 4a1 1 0 011-1h3.586a1 1 0 01.707.293l1.414 1.414a1 1 0 00.707.293h5.172a1 1 0 00.707-.293l1.414-1.414A1 1 0 0116.414 3H20a1 1 0 011 1v6a1 1 0 01-1 1h-1v6a1 1 0 01-1 1h-5v2h2a1 1 0 010 2H7a1 1 0 010-2h2v-2H4a1 1 0 01-1-1V11H2a1 1 0 01-1-1V4zm1 2h4v2H4V6z"})}),"Ver Grupos"]}),e.jsxs("a",{href:`/tablasJuego?torneo_id=${p.id}`,className:"inline-flex items-center px-4 py-2 text-blue-600 transition-colors duration-300 bg-blue-100 rounded-lg shadow hover:text-blue-700 hover:bg-blue-200",children:[e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"w-6 h-6 mr-2",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"})}),"Ver Partidos"]}),e.jsxs("a",{href:`/verResultados?torneo_id=${p.id}`,className:"inline-flex items-center px-4 py-2 text-blue-600 transition-colors duration-300 bg-blue-100 rounded-lg shadow hover:text-blue-700 hover:bg-blue-200",children:[e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"w-6 h-6 mr-2",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M5 12h.01M12 5h.01M19 12h.01M12 19h.01M7 7h10M7 12h10M7 17h10"})}),"Ver Resultados"]})]})}],m={rows:{style:{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:"20px",padding:"20px",backgroundColor:"#fff",borderRadius:"10px",boxShadow:"0 4px 8px rgba(0, 0, 0, 0.1)",transition:"transform 0.3s",textAlign:"center"},highlightOnHoverStyle:{backgroundColor:"#e2e8f0",borderBottomColor:"#94a3b8",borderRadius:"10px",outline:"1px solid #94a3b8",transform:"scale(1.02)",boxShadow:"0 4px 8px rgba(0, 0, 0, 0.1)"}},headCells:{style:{display:"none"}},cells:{style:{paddingLeft:"0",paddingRight:"0"}}},f=r.filter(p=>p.nombreTorneo&&p.nombreTorneo.toLowerCase().includes(t.toLowerCase()));return e.jsxs("section",{className:"pt-40 mx-4 lg:mx-20",children:[e.jsx("h2",{className:"p-4 text-2xl font-semibold text-center text-white uppercase rounded-lg shadow-lg lg:text-4xl bg-gradient-to-r from-blue-500 via-green-500 to-green-500",children:"CAMPEONATOS"}),e.jsxs("div",{className:"w-full mt-12",children:[e.jsx("div",{className:"mb-4",children:e.jsx("input",{type:"text",placeholder:"Buscar por nombre del torneo",className:"w-full p-2 border border-gray-300 rounded-lg",value:t,onChange:p=>s(p.target.value)})}),e.jsx(H,{columns:d,data:f,pagination:!0,paginationPerPage:5,paginationComponentOptions:n,noDataComponent:"No hay registros para mostrar",highlightOnHover:!0,responsive:!0,fixedHeader:!0,customStyles:m})]})]})},me=he;function ve({auth:r,torneoEnCurso:t,programaciones_faces:s}){return e.jsxs(e.Fragment,{children:[e.jsx(q,{title:"Alianza Sureña"}),e.jsx(V,{auth:r}),e.jsx(ce,{programaciones_faces:s}),e.jsx(Q,{}),e.jsx(me,{torneoEnCurso:t}),e.jsx(X,{}),e.jsx(ue,{}),e.jsx(J,{}),e.jsx(F,{}),e.jsx("style",{children:`
                @media (prefers-color-scheme: dark) {
                    .dark\\:bg-dots-lighter {
                        background-image: url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1.22676 0C1.91374 0 2.45351 0.539773 2.45351 1.22676C2.45351 1.91374 1.91374 2.45351 1.22676 2.45351C0.539773 2.45351 0 1.91374 0 1.22676C0 0.539773 0.539773 0 1.22676 0Z' fill='rgba(255,255,255,0.07)'/%3E%3C/svg%3E");
                    }
                }
                html {
                    font-family: 'Onest Variable', system-ui, sans-serif;
                    background: #F1F6DC;
                }

                h1 {
                    font-size: 3.5em;
                    font-weight: 700;
                    line-height: 1.2;
                    margin-bottom: 1em;
                    color: white;
                    font-family: 'Onest Variable', system-ui, sans-serif;
                }

                h3 {
                    font-weight: 700;
                    line-height: 1.2;
                    margin-bottom: 1em;
                    color: white;
                    font-family: 'Onest Variable', system-ui, sans-serif;
                }

                p {
                    color: rgba(255, 255, 255, 0.9);
                    line-height: 1.4;
                    margin-bottom: 1em;
                    font-weight: 100;
                    font-size: 1em;
                    letter-spacing: 0.5px;
                    font-family: 'Onest Variable', system-ui, sans-serif;
                }

                p strong {
                    color: white;
                    font-weight: 700;
                    font-family: 'Onest Variable', system-ui, sans-serif;
                }

                /* Media queries for responsiveness */
                @media (max-width: 768px) {
                    h1 {
                        font-size: 2.5em;
                    }
                }

                @media (max-width: 576px) {
                    h1 {
                        font-size: 2em;
                    }
                }
            `})]})}export{ve as default};
