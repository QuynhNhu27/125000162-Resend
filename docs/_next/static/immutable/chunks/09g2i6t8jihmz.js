(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[595919,a=>{var b=a.i(153557),c=a.i(240348),d=a.i(516642);a.s(["f",0,({value:a,...e})=>(0,b.jsx)(c.CopyButton,{...e,value:(0,d.f)(a)})])},62241,641526,39689,a=>{var b=a.i(153557),c=a.i(461752),d=a.i(930276),e=a.i(378571);let f=a=>{let b=a.trim();return"--highlight-start"===b?"start":"--highlight-end"===b?"end":null};function g(a){let b=[];for(let c=0;c<a.length;c+=2){let d=a[c+1];b.push({types:a[c]?a[c].split(" "):["plain"],content:d,..."\n"===d&&{empty:!0}})}return b}a.s(["f",0,f],641526),a.s(["D",0,g,"L",0,function(a){return a.map(a=>a.flatMap(({types:a,content:b})=>[1===a.length&&"plain"===a[0]?"":a.join(" "),b]))},"O",0,function(a){return a.map(a=>a.filter((b,c)=>c%2==1&&"\n"!==a[c]).join("")).join("\n")}],39689);var h=a.i(91930);let i=d.memo(function({className:a,showLines:i=!0,size:j="2",syntax:k,theme:l,tokens:m,...n}){let{theme:o}=(0,h.f)(k,l),p=d.useMemo(()=>(a=>{let b={};for(let{types:c,style:d}of a.styles)for(let a of c)b[a]={...b[a],...d};return b.root=a.plain,b.plain={...a.plain,backgroundColor:void 0},b})(o),[o]),q=d.useMemo(()=>{let a,b;return(b=[{directive:"end",index:-1},...(a=m.map(g)).flatMap((a,b)=>{let c=f(a.map(a=>a.content).join(""));return null===c?[]:[{directive:c,index:b}]})]).flatMap((c,d)=>{let e=b[d+1]?.index??a.length;return a.slice(c.index+1,e).map(a=>({tokens:a,shouldHighlight:"start"===c.directive}))})},[m]);return(0,b.jsx)("div",{className:(0,e.f)("disable-children-scrolling z-20 w-full overflow-auto bg-white selection:bg-black/10 selection:text-black dark:bg-black dark:selection:bg-white/20 dark:selection:text-white",a),children:(0,b.jsx)("div",{className:"h-full w-full overflow-auto",...n,children:(0,b.jsx)(c.f.pre,{translate:"no",className:(0,e.f)("relative overflow-auto py-4 pr-2.5 leading-6 h-full",{"text-xs":"1"===j,"text-sm":"2"===j}),layout:"position",style:p.root,transition:{duration:.25},children:q.map((a,c)=>(0,b.jsxs)("div",{className:"token-line relative pl-3.5",style:p.plain,children:[a.shouldHighlight&&(0,b.jsxs)("div",{className:"pointer-events-none absolute inset-0","aria-hidden":!0,children:[(0,b.jsx)("span",{className:"absolute inset-0 border-l-2 border-l-[var(--highlight-border,var(--blue-a8))] bg-[var(--highlight-bg,var(--blue-a2))]"}),(0,b.jsx)("span",{className:"absolute inset-0 bg-gradient-to-r from-[var(--highlight-light,rgba(255,255,255,.054))] mix-blend-soft-light"})]}),i&&(0,b.jsx)("span",{className:"relative inline-block w-8 shrink-0 select-none pr-4 text-right text-gray-4 dark:text-gray-7",children:c+1}),a.tokens.map((a,c)=>(0,b.jsx)("span",{className:`token ${a.types.join(" ")} relative font-mono`,style:((a,{types:b,empty:c})=>1===b.length&&"plain"===b[0]?c?{display:"inline-block"}:void 0:1===b.length&&c?a[b[0]]:Object.assign(c?{display:"inline-block"}:{},...b.map(b=>a[b])))(p,a),children:a.content},c))]},c))})})})});a.s(["f",0,i],62241)},657269,a=>{var b=a.i(153557),c=a.i(930276),d=a.i(62241),e=a.i(547785),f=a.i(39689);a.g.Prism=e.p,a.r(438683),a.r(254996),a.r(939011),a.r(762140),a.r(530480),a.r(115172),a.r(871965),a.r(850792),a.r(754807),a.r(2827),a.r(361425),a.r(941591),a.r(148523);let g=c.memo(function({syntax:a,value:g,...h}){let i=c.useMemo(()=>(function(a,b){let c=e.p.languages[b];if(!c)return(0,f.L)((0,e.g)([a]));let d={code:a,grammar:c,language:b,tokens:[]};return e.p.hooks.run("before-tokenize",d),d.tokens=e.p.tokenize(a,c),e.p.hooks.run("after-tokenize",d),(0,f.L)((0,e.g)(d.tokens))})(g,a),[g,a]);return(0,b.jsx)(d.f,{syntax:a,tokens:i,...h})});a.s(["f",0,g],657269)},431585,a=>{var b=a.i(153557),c=a.i(930276),d=a.i(547785),e=a.i(378571),f=a.i(240348),g=a.i(292257),h=a.i(91930);a.g.Prism=d.p,a.r(438683),a.r(254996),a.r(762140),a.r(530480),a.r(115172),a.r(871965),a.r(850792),a.r(754807),a.r(2827),a.r(361425),a.r(941591),a.r(148523),a.s(["Code",0,({value:a,language:i,height:j,isCopyable:k,skipFormat:l,className:m,theme:n,copyButtonClassName:o,copyButtonPropsClassName:p,style:q={},...r})=>{let[s,t]=c.useState(a);c.useEffect(()=>{l?t(a):"markup"===i?(0,g.W)(a).then(t):"javascript"===i?(0,g.p)(a).then(t):t(a)},[a,i,l]);let{theme:u,isLight:v}=(0,h.f)(i,n),w={...u,plain:{...u.plain,color:v?"#37352f":"#f8f8f8"}};return(0,b.jsx)(d.W,{code:s,language:i,theme:w,children:({style:a,tokens:d,getLineProps:g,getTokenProps:h})=>(0,b.jsxs)("div",{className:"relative selection:bg-black/10! selection:text-black! dark:selection:bg-white/20! dark:selection:text-white!",children:[k&&(0,b.jsx)("div",{className:(0,e.f)("absolute right-2 top-2",o),children:(0,b.jsx)(f.CopyButton,{value:s,buttonClassName:p})}),(0,b.jsx)("pre",{translate:"no",className:(0,e.f)("overflow-auto p-4 text-sm !bg-white dark:!bg-black",m),style:{height:j,...a,...q},...r,children:d.map((a,b)=>(0,c.createElement)("div",{...g({line:a,key:b}),key:b},a.map((a,b)=>(0,c.createElement)("span",{...h({token:a,key:b,className:"font-mono"}),key:b}))))})]})})}])},288141,a=>{var b=a.i(153557),c=a.i(132025),d=a.i(899929),e=a.i(931552),f=a.i(941426),g=a.i(448861),h=a.i(550643);let i={morning:"this morning",afternoon:"this afternoon",night:"tonight",weekend:"this weekend"};a.s(["CallToAction",0,function({description:a=(0,b.jsxs)(b.Fragment,{children:["Resend delivers mission-critical emails for some",(0,b.jsx)("br",{}),"of the fastest growing teams."]}),ctaLabel:j="Sign up for free",ctaLink:k="/signup",transitionTypes:l}){let m=(0,e.f)(),n=m?i[m]:"in minutes";return(0,b.jsxs)("div",{className:"mt-[10vh] flex flex-col items-center justify-center px-0 py-32",children:[(0,b.jsx)(c.j,{className:"mb-8",size:80}),(0,b.jsxs)(g.f,{className:"effect-font-hero mb-2 text-center",color:"gradient",size:"4",children:["Start sending ",n]}),(0,b.jsx)(h.f,{as:"p",className:"mb-8 text-center",size:"3",children:a}),(0,b.jsx)(f.t,{href:k,size:"3",transitionTypes:l,onClick:()=>(0,d.I)({cta:"signup",location:"footer_cta",href:k}),children:j})]})}])},473545,a=>{var b=a.i(153557),c=a.i(213555),d=a.i(62545),e=a.i(909748),f=a.i(660037),g=a.i(313423),h=a.i(801658),i=a.i(638265),j=a.i(299278),k=a.i(452365),l=a.i(263715),m=a.i(788850),n=a.i(941426),o=a.i(367837);a.s(["EmailApiEndpoints",0,({sendBatchEmailsCode:a})=>{let p;return(0,b.jsx)(c.f,{mode:"wait",children:(0,b.jsxs)(o.Z,{className:"relative mt-[calc(10vh-2rem)] flex w-full flex-col items-center justify-center overflow-hidden px-0",children:[(0,b.jsx)(g.f,{}),(0,b.jsxs)(f.F,{align:"center",className:"z-10",children:[(0,b.jsxs)(f.Z,{align:"center",children:[(0,b.jsx)(j.f,{}),"Extensible"]}),(0,b.jsxs)(f.a,{children:["An API endpoint ",(0,b.jsx)("br",{className:"hidden sm:block"})," for any use case"]}),(0,b.jsxs)(f.u,{className:"w-full",children:["Do more with your emails using flexible API endpoints."," ",(0,b.jsx)("br",{className:"hidden sm:block"})," Send attachments, schedule using natural language, or trigger batch emails with ease."]}),(0,b.jsxs)("div",{className:"mx-auto mt-8 flex flex-col justify-center gap-4 sm:flex-row",children:[(0,b.jsx)(n.f,{asChild:!0,iconRight:(0,b.jsx)(i.f,{size:14}),size:"3",className:"gap-2",children:(0,b.jsx)("a",{href:"https://resend.com/docs/api-reference/emails/send-email",children:"See API Docs"})}),(0,b.jsx)(n.f,{asChild:!0,appearance:"fade",iconRight:(0,b.jsx)(i.f,{size:14}),className:"gap-2",size:"3",children:(0,b.jsx)(d.default,{href:"/api-keys",children:"Get API key"})})]})]}),(0,b.jsx)("div",{className:"md:px-32 w-full pb-24",children:(0,b.jsx)(e.f,{tabs:(p=a,[{value:"01",icon:h.f,httpMethod:"POST",title:"Schedule email",description:"Send emails at a specific time without additional complexity.",snippets:[{label:"Node.js",value:"nodejs",syntax:"javascript",code:m.G},{label:"Ruby",value:"ruby",syntax:"ruby",code:m.S},{label:"PHP",value:"php",syntax:"php",code:m.z},{label:"Python",value:"python",syntax:"python",code:m.Q},{label:"Go",value:"go",syntax:"go",code:m.y},{label:"Rust",value:"rust",syntax:"rust",code:m.C},{label:"Java",value:"java",syntax:"java",code:m.E},{label:".NET",value:"csharp",syntax:"csharp",code:m.X},{label:"REST",value:"rest",syntax:"bash",code:m.l},{label:"CLI",value:"cli",syntax:"bash",code:m.j}]},{value:"02",icon:k.f,httpMethod:"POST",title:"Batch emails",description:"Trigger a high volume of emails at once using a single API call.",snippets:[{label:"Node.js",value:"nodejs",syntax:"javascript",code:p["Node.js"]??""},{label:"Ruby",value:"ruby",syntax:"ruby",code:p.Ruby??""},{label:"PHP",value:"php",syntax:"php",code:p.PHP??""},{label:"Python",value:"python",syntax:"python",code:p.Python??""},{label:"Go",value:"go",syntax:"go",code:p.Go??""},{label:"Rust",value:"rust",syntax:"rust",code:p.Rust??""},{label:"Java",value:"java",syntax:"java",code:p.Java??""},{label:".NET",value:"csharp",syntax:"csharp",code:p[".NET"]??""},{label:"REST",value:"rest",syntax:"bash",code:p.cURL??""},{label:"CLI",value:"cli",syntax:"bash",code:p.CLI??""}]},{value:"03",icon:l.f,httpMethod:"POST",title:"Send attachment",description:"Process files from a remote file or upload a local file using Base64.",snippets:[{label:"Node.js",value:"nodejs",syntax:"javascript",code:m._},{label:"Ruby",value:"ruby",syntax:"ruby",code:m.m},{label:"PHP",value:"php",syntax:"php",code:m.O},{label:"Python",value:"python",syntax:"python",code:m.P},{label:"Go",value:"go",syntax:"go",code:m.A},{label:"Rust",value:"rust",syntax:"rust",code:m.D},{label:"Java",value:"java",syntax:"java",code:m.p},{label:".NET",value:"csharp",syntax:"csharp",code:m.N},{label:"REST",value:"rest",syntax:"bash",code:m.I},{label:"CLI",value:"cli",syntax:"bash",code:m.a}]}])})})]})})}])},438096,a=>{var b=a.i(153557),c=a.i(461752),d=a.i(501361),e=a.i(770753),f=a.i(374649),g=a.i(235764),h=a.i(930276);a.s(["BackgroundScrollOpacity",0,function({children:a,onVisibilityChange:i}){let{scrollY:j}=(0,g.f)(),k=(0,e.f)(1),l=(0,h.useRef)(!0);return(0,f.f)(j,"change",a=>{let b=(0,d.f)(a,[window.innerHeight/2,window.innerHeight-100],[1,0]);k.set(b);let c=b>0;c!==l.current&&(l.current=c,i?.(c))}),(0,b.jsx)(c.f.div,{className:"bg-background w-full h-full left-1/2 -translate-x-1/2 fixed top-0 pointer-events-none","aria-hidden":!0,style:{opacity:k},children:a})}])},437576,a=>{var b=a.i(153557),c=a.i(989990),d=a.i(772480),e=a.i(141455),f=a.i(51395),g=a.i(213555),h=a.i(461752),i=a.i(174506),j=a.i(378571),k=a.i(448861),l=a.i(550643);let m={green:{beforeFrom:"group-data-active:before:from-green-500",iconText:"group-data-active:text-green-500"},orange:{beforeFrom:"group-data-active:before:from-automation-orange",iconText:"group-data-active:text-automation-orange"}};a.s(["Carousel",0,({items:a,activeOverlayColor:n="green"})=>{let o=m[n];return(0,b.jsxs)(c.f.Root,{defaultValue:a[0].title,children:[(0,b.jsx)(d.f.List,{className:"mb-3 grid grid-cols-1 gap-3 md:mb-8 md:gap-8 lg:grid-cols-3",children:a.map(a=>(0,b.jsxs)(e.f.Tab,{className:(0,j.f)("group relative flex h-[3.75rem] overflow-hidden rounded-2xl bg-slate-6 md:h-[5.625rem] cursor-pointer","outline-hidden focus-visible:ring-2 focus-visible:ring-slate-6",!0===a.showDescription&&"h-fit! min-h-full!"),value:a.title,children:[(0,b.jsx)("span",{"aria-hidden":"true",className:(0,j.f)("absolute inset-0 z-0 scale-x-[1.5] blur-xs","group-data-active:before:absolute group-data-active:before:from-0% group-data-active:before:inset-0 group-data-active:before:top-1/2 group-data-active:before:w-[400px] group-data-active:before:animate-disco-border group-data-active:before:bg-conic group-data-active:before:via-transparent group-data-active:before:to-transparent",o.beforeFrom)}),(0,b.jsx)("span",{className:(0,j.f)("absolute inset-px rounded-2xl","bg-black group-data-active:bg-linear-to-b group-data-active:from-white/3 group-data-active:via-white/1 group-data-active:to-black")}),(0,b.jsxs)("div",{className:"relative flex *:relative h-full w-full flex-wrap items-center gap-2 px-4 py-2 text-left md:gap-4 md:p-6",children:[a.icon?(0,b.jsx)("div",{className:(0,j.f)("align-center border-slate-6 text-slate-12 relative flex h-10 w-10 justify-center overflow-hidden rounded-xl bg-linear-to-bl from-white/6 p-2 transition-all duration-150 ease-in-out group-data-active:from-white/10 md:border",o.iconText),children:(0,b.jsx)("div",{className:"relative flex h-full w-full items-center justify-center",children:a.icon})}):null,(0,b.jsx)(k.f,{as:"h3",size:"1",children:a.title}),!0===a.showDescription&&(0,b.jsx)(l.f,{size:"2",children:a.description})]})]},a.title))}),a.map(a=>(0,b.jsx)(f.f.Panel,{className:"data-active:opacity-100 outline-hidden data-hidden:opacity-0 data-active:transition-opacity data-active:duration-500 data-active:ease-in-out",value:a.title,children:(0,b.jsx)(g.f,{children:(0,b.jsx)(h.f.div,{animate:{opacity:1,y:0},exit:{opacity:0,y:8},initial:{opacity:0,y:8},transition:{duration:.5},children:a.media??(a.src?(0,b.jsx)(i.default,{alt:a.alt??"",className:"w-full rounded-2xl border border-slate-6",height:657,src:a.src,width:1232,quality:100}):null)})})},a.title))]})}])},517936,a=>{var b=a.i(153557),c=a.i(25857),d=a.i(526112),e=a.i(247031),f=a.i(415366),g=a.i(50525),h=a.i(979519),i=a.i(674001),j=a.i(111162),k=a.i(582169),l=a.i(202722),m=a.i(192287),n=a.i(439485),o=a.i(840316),p=a.i(573721),q=a.i(930276),r=a.i(595919),s=a.i(657269),t=a.i(378571),u=a.i(974940),v=a.i(112169),w=a.i(12539),x=a.i(839249);function y({children:a,...c}){return(0,b.jsxs)(n.f.Item,{className:"text-slate-10 data-[highlighted]:bg-slate-3 data-[highlighted]:text-slate-12 relative flex h-8 cursor-pointer select-none items-center rounded-xl px-6 py-2 text-sm leading-none transition-colors ease-[cubic-bezier(.36,.66,.6,1)] data-[disabled]:pointer-events-none data-[highlighted]:outline-hidden",...c,children:[(0,b.jsx)(o.f.ItemText,{children:a}),(0,b.jsx)(p.f.ItemIndicator,{className:"absolute left-0 inline-flex w-6 items-center justify-center text-slate-12",children:(0,b.jsx)(u.f,{size:10})})]})}let z=({snippets:a,onSelect:n,defaultValue:o,selectedSnippet:p})=>(0,b.jsxs)(c.f.Root,{items:a,defaultValue:o,value:p.value,onValueChange:b=>{let c=a.find(a=>a.value===b);c&&n(c)},children:[(0,b.jsxs)(d.f.Trigger,{className:"flex group h-8 z-[3] m-0 items-center relative justify-center gap-1 rounded-xl border border-transparent bg-transparent pr-2 pl-3 py-2 leading-5 text-slate-11 outline-hidden focus-visible:ring-2 focus-visible:ring-slate-6 hover:bg-white/5 data-[placeholder]:text-slate-10 data-[popup-open]:bg-white/5","aria-label":"Select SDK",children:[(0,b.jsx)(e.f.Value,{placeholder:"Select an SDK…"}),(0,b.jsx)(f.f.Icon,{children:(0,b.jsx)(v.f,{size:14})})]}),(0,b.jsx)(g.f.Portal,{children:(0,b.jsx)(h.f.Positioner,{children:(0,b.jsxs)(i.f.Popup,{id:"select-portal",className:"z-50 translate-y-px overflow-y-auto rounded-2xl bg-black border border-slate-4 shadow-lg",children:[(0,b.jsx)(j.f.ScrollUpArrow,{className:"flex h-6 cursor-default items-center justify-center text-slate-11",children:(0,b.jsx)(w.f,{size:12})}),(0,b.jsx)(k.f.List,{className:"p-1",children:(0,b.jsx)(l.f.Group,{children:a.map(a=>(0,b.jsx)(y,{value:a.value,children:a.label},a.value))})}),(0,b.jsx)(m.f.ScrollDownArrow,{className:"flex h-6 cursor-default items-center justify-center text-slate-11",children:(0,b.jsx)(v.f,{size:12})})]})})})]});a.s(["CodeSnippet",0,({snippets:a,defaultSnippet:c,className:d,compact:e,showLines:f})=>{let[g,h]=(0,x.f)("selected-code-snippet","Node.js"),i=q.useRef(null),[j,k]=q.useState(!1);q.useEffect(()=>{k(!0)},[]);let l=(j?a.find(a=>a.label===g):void 0)??c??a[0];return(0,b.jsx)("div",{className:(0,t.f)("relative flex w-full flex-col self-center overflow-hidden rounded-3xl bg-black text-sm shadow-xs",e?"h-auto":"h-full min-h-[24rem] max-h-[24rem]",d),children:(0,b.jsxs)("div",{className:(0,t.f)("border-slate-5 relative z-[3] flex w-full flex-col gap-3 overflow-auto rounded-3xl border-[.0313rem] bg-black pt-3",!e&&"min-h-0 flex-1"),children:[(0,b.jsxs)("div",{className:"relative flex flex-row items-center justify-between gap-2 pr-3 pl-4",children:[(0,b.jsxs)("div",{"aria-hidden":!0,className:"pointer-events-none grid grid-flow-row grid-cols-3 gap-[.375rem]",children:[(0,b.jsx)("span",{className:"w-[.625rem] h-[.625rem] rounded-full border border-solid border-white/20"}),(0,b.jsx)("span",{className:"w-[.625rem] h-[.625rem] rounded-full border border-solid border-white/20"}),(0,b.jsx)("span",{className:"w-[.625rem] h-[.625rem] rounded-full border border-solid border-white/20"})]}),(0,b.jsxs)("div",{className:"flex items-center gap-1",children:[a.length>1?(0,b.jsx)(z,{snippets:a,onSelect:a=>{h(a.label),i.current&&(i.current.scrollTop=-24)},defaultValue:l.value,selectedSnippet:l}):null,(0,b.jsx)(r.f,{value:l.code})]})]}),(0,b.jsx)(s.f,{ref:i,className:(0,t.f)("!bg-transparent relative w-full min-h-0",!e&&"h-full"),showLines:f,syntax:l.syntax,value:l.code},l.code)]})})}])},909748,a=>{var b=a.i(153557),c=a.i(989990),d=a.i(772480),e=a.i(51395),f=a.i(930276),g=a.i(517936),h=a.i(378571);let i=a=>j[a]||j.POST,j={DEL:{color:"#E5484D",borderColor:"#260F0F",backgroundColor:"bg-red-8",shadowColor:"var(--red-a9)",iconColorClass:"text-red-9",highlightClass:"[--highlight-bg:var(--red-a2)] [--highlight-border:var(--red-a8)]"},GET:{color:"#30A46C",borderColor:"#0F261B",backgroundColor:"bg-green-8",shadowColor:"var(--green-a9)",iconColorClass:"text-green-9",highlightClass:"[--highlight-bg:var(--green-a2)] [--highlight-border:var(--green-a8)]"},PATCH:{color:"#F76B15",borderColor:"#26190F",backgroundColor:"bg-orange-8",shadowColor:"var(--orange-a9)",iconColorClass:"text-orange-9",highlightClass:"[--highlight-bg:var(--orange-a2)] [--highlight-border:var(--orange-a8)]"},POST:{color:"#0090FF",borderColor:"#0F1226",backgroundColor:"bg-blue-8",shadowColor:"var(--blue-a9)",iconColorClass:"text-blue-9"},PUT:{color:"#6E56CF",borderColor:"#160F26",backgroundColor:"bg-violet-8",shadowColor:"var(--violet-a9)",iconColorClass:"text-violet-9",highlightClass:"[--highlight-bg:var(--violet-a2)] [--highlight-border:var(--violet-a8)]"}};var k=a.i(141455),l=a.i(461752);let m={repeat:1/0,duration:5,ease:"linear"},n=({className:a,size:c=60,transition:d,delay:e,onAnimationComplete:f,style:g})=>(0,b.jsx)("div",{className:"pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",children:(0,b.jsx)(l.f.div,{className:(0,h.f)("absolute aspect-square bg-zinc-500",a),animate:{offsetDistance:["0%","100%"]},transition:{...d??m,delay:e},onAnimationComplete:f,style:{width:c,offsetPath:`rect(0 auto auto 0 round ${c}px)`,...g}})}),o={expanded:{height:"auto",opacity:1},collapsed:{height:0,opacity:0}},p={hidden:{pathLength:0,opacity:0},visible:{pathLength:1,opacity:1,transition:{pathLength:{delay:.06,duration:.4,ease:[.4,0,.2,1]},opacity:{duration:.02}}}},q={hidden:{opacity:0,y:10},visible:{opacity:1,y:0,transition:{delay:.3,duration:.4,ease:[.4,0,.2,1]}}},r=({httpMethod:a="POST",isActive:c=!1})=>{let d=i(a);return(0,b.jsxs)("div",{className:"relative -mr-[.75rem] flex items-center justify-center",children:[(0,b.jsx)(l.f.div,{initial:"hidden",animate:c?"visible":"hidden",className:"absolute inset-0",children:(0,b.jsx)("svg",{"aria-hidden":"true",className:"h-full w-full",width:"52.62",height:"28",viewBox:"0 0 52.62 28",fill:"none",xmlns:"http://www.w3.org/2000/svg",preserveAspectRatio:"none",children:(0,b.jsx)(l.f.path,{d:`
              M14,1 
              h24.62 
              a13,13 0 0 1 13,13 
              v0 
              a13,13 0 0 1 -13,13 
              h-24.62
              a13,13 0 0 1 -13,-13 
              v0 
              a13,13 0 0 1 13,-13
              z
            `,stroke:d.borderColor,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",variants:p})})}),(0,b.jsx)(l.f.span,{variants:q,initial:"hidden",animate:c?"visible":"hidden",className:"relative inline-flex items-center justify-center overflow-hidden px-3 py-1.5 text-xs font-semibold leading-4",style:{color:d.color},children:a})]})},s=({value:a,icon:c,httpMethod:d,title:e,description:f,isActive:g})=>{let j=i(d);return(0,b.jsxs)(k.f.Tab,{value:a,className:"p-px relative w-full rounded-3xl overflow-hidden border border-solid border-slate-5 outline-none focus-visible:ring-2 focus-visible:ring-white/40",children:[g&&(0,b.jsx)("div",{className:"absolute inset-0 rounded-3xl overflow-hidden",children:(0,b.jsx)(n,{className:j.backgroundColor,style:{boxShadow:`0px 0px 60px 30px ${j.shadowColor}`},size:42})}),(0,b.jsxs)(l.f.div,{className:(0,h.f)("flex items-start justify-start flex-col relative rounded-3xl overflow-hidden bg-black p-6 pr-10"),children:[(0,b.jsxs)("div",{className:"flex flex-row gap-3 justify-between items-center w-full",children:[(0,b.jsxs)("div",{className:"flex flex-row gap-3 justify-center items-center",children:[(0,b.jsx)("div",{className:(0,h.f)("relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-solid border-white/20 bg-gradient-to-br from-white/10 transition-colors ease-[cubic-bezier(0.36,0.66,0.6,1)]",g&&j.iconColorClass),children:c}),(0,b.jsx)("h2",{className:"text-lg font-display font-medium",children:e})]}),(0,b.jsx)(r,{httpMethod:d,isActive:g})]}),(0,b.jsxs)(l.f.p,{initial:"collapsed",animate:g?"expanded":"collapsed",variants:o,className:"text-sm leading-6 text-white/60 text-left",children:[(0,b.jsx)("br",{}),f]})]})]})};a.s(["f",0,({tabs:a,className:j,defaultTab:k=a[0].value,orientation:l="horizontal"})=>{let[m,n]=f.useState(k),o=a.find(a=>a.value===m);return(0,b.jsxs)(c.f.Root,{orientation:l,value:m,onValueChange:n,className:(0,h.f)("relative grid w-full grid-cols-1 items-stretch gap-[.875rem] md:grid-cols-[minmax(24rem,27.5rem)_minmax(0,1fr)] md:gap-9",j),children:[(0,b.jsx)(d.f.List,{className:"flex w-full flex-col gap-[.875rem]",children:a.map(a=>(0,b.jsx)(s,{value:a.value,icon:(0,b.jsx)(a.icon,{size:18,className:m===a.value?void 0:"effect-icon-gradient"}),httpMethod:a.httpMethod,title:a.title,description:a.description,isActive:m===a.value},a.value))}),(0,b.jsx)("div",{className:"relative h-full min-h-0 min-w-0",children:o&&(0,b.jsx)(e.f.Panel,{value:o.value,className:(0,h.f)("h-full w-full rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-white/40",i(o.httpMethod).highlightClass),children:(0,b.jsx)(g.CodeSnippet,{snippets:o.snippets,defaultSnippet:o.snippets[0],showLines:!1,className:"self-stretch md:min-h-0 md:max-h-none"})})})]})}],909748)},340084,a=>{var b=a.i(153557),c=a.i(461752),d=a.i(378571),e=a.i(448861),f=a.i(550643);a.s(["Description",0,({children:a,className:c})=>(0,b.jsx)(f.f,{as:"p",size:"2",className:(0,d.f)("mt-1 leading-[1.72]",c),children:a}),"Item",0,({children:a,className:e,animate:f=!0})=>{let g=(0,d.f)("grid-list flex w-full text-pretty flex-col gap-3 px-4 py-4 md:gap-2 md:px-10 md:pt-9 md:pb-12 lg:border-r lg:border-slate-5",e);return f?(0,b.jsx)(c.f.div,{className:g,initial:{opacity:0,y:20},viewport:{once:!0,margin:"-100px"},whileInView:{opacity:1,y:0},children:a}):(0,b.jsx)("div",{className:g,children:a})},"Root",0,({children:a,className:c})=>(0,b.jsx)("div",{className:(0,d.f)("relative mx-auto grid w-full max-w-5xl grid-cols-1 sm:grid-cols-2 md:flex-row lg:grid-cols-3",c),children:a}),"Title",0,({children:a,className:c})=>(0,b.jsx)("div",{className:(0,d.f)(c),children:(0,b.jsx)(e.f,{as:"h4",className:"leading-8 md:leading-none",size:"2",children:a})})])},660037,864209,a=>{var b=a.i(153557),c=a.i(378571);let d=({children:a,className:d})=>(0,b.jsx)("span",{className:(0,c.f)("effect-font-gradient flex items-center justify-center gap-2 [&>svg]:w-[18px] [&>svg]:text-gray-11 [&>svg]:[-webkit-text-fill-color:currentColor]",d),children:a});a.s(["f",0,d],864209);var e=a.i(448861),f=a.i(367837);a.s(["F",0,({align:a="left",children:d,className:e})=>(0,b.jsx)("div",{className:(0,c.f)("flex flex-col mb-8 md:mb-16",{"text-center items-center justify-center":"center"===a},e),children:d}),"Z",0,({align:a="left",children:e,className:f})=>(0,b.jsx)(d,{className:(0,c.f)("mb-6",`${"left"===a&&"self-start"}`,f),children:e}),"a",0,({children:a,className:d,size:f="4"})=>(0,b.jsx)(e.f,{as:"h2",className:(0,c.f)("mb-2 effect-font-hero relative leading-none",d),color:"gradient",size:f,children:a}),"u",0,({children:a,className:d})=>(0,b.jsx)(f.u,{className:(0,c.f)(d),children:a})],660037)},313423,a=>{var b=a.i(153557);a.s(["f",0,()=>(0,b.jsx)("div",{className:"absolute left-1/2 top-1/2 h-[calc(100%+2rem)] w-[112vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden",style:{maskImage:"linear-gradient(to top, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 15%, rgba(0, 0, 0, 1) 85%, rgba(0, 0, 0, 0) 100%)"},children:(0,b.jsx)("div",{className:"absolute inset-0 bg-[radial-gradient(#2B2B2B_1px,transparent_1px)] [background-size:16px_16px]",style:{maskImage:"linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 30%, rgba(0, 0, 0, 1) 70%, rgba(0, 0, 0, 0) 100%)"}})})])},801658,452365,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M20.962 17.25q.048 0 .096.005a1 1 0 0 1 .611 1.702l-2.437 2.437a3 3 0 0 1-.249.213 2.5 2.5 0 0 1-3.29-.22l-.902-.906a1 1 0 0 1 1.418-1.41l.901.906a.5.5 0 0 0 .296.142l.059.004.052-.004a.5.5 0 0 0 .301-.14l2.437-2.436a1 1 0 0 1 .707-.293M15 2a1 1 0 0 1 .995.897l.01.206A1 1 0 0 0 17 4h2a3 3 0 0 1 3 3v6.366c0 .515-.494.887-1.009.884-.508-.004-.99-.374-.991-.883V13a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h5.792c.402 0 .725.31.817.7.14.59-.246 1.3-.851 1.3H5l-.154-.004a3 3 0 0 1-2.842-2.842L2 19V7a3 3 0 0 1 3-3h2a1 1 0 0 0 .995-.897l.01-.206a1 1 0 0 1 1.99 0l.01.206A1 1 0 0 0 11 4h2a1 1 0 0 0 .995-.897l.01-.206A1 1 0 0 1 15 2M5 6a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2a1 1 0 0 0-.995.897l-.01.206a1 1 0 0 1-1.99 0l-.01-.206A1 1 0 0 0 13 6h-2a1 1 0 0 0-.995.897l-.01.206a1 1 0 0 1-1.99 0l-.01-.206A1 1 0 0 0 7 6z"})})],801658),a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M21 4.999a1 1 0 0 1 1 1v9.013a4 4 0 0 1-4 4h-1.372a.5.5 0 0 0-.354.853l.428.428a1 1 0 0 1-1.414 1.414l-2.987-2.986a1 1 0 0 1-.015-1.4l2.987-3.117a1 1 0 0 1 1.444 1.385l-.553.577a.5.5 0 0 0 .36.846H18a2 2 0 0 0 2-2V5.999a1 1 0 0 1 1-1M9.5 17.005a1 1 0 1 1 0 2H3a1 1 0 0 1 0-2zM16 11a1 1 0 1 1 0 2H3a1 1 0 1 1 0-2zm0-5.987a1 1 0 1 1 0 2H3a1 1 0 0 1 0-2z"})})],452365)},638265,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M9.20705 4.29295C8.81652 3.90243 8.18351 3.90243 7.79298 4.29295C7.40246 4.68348 7.40246 5.31649 7.79298 5.70702L13.3788 11.2929C13.7694 11.6834 13.7694 12.3166 13.3788 12.7071L7.79298 18.293C7.40246 18.6835 7.40246 19.3165 7.79298 19.707C8.18351 20.0975 8.81652 20.0975 9.20705 19.707L16.207 12.707C16.5976 12.3165 16.5976 11.6835 16.207 11.293L9.20705 4.29295Z"})})])},12539,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M4.29301 14.793C3.90249 15.1835 3.90249 15.8165 4.29301 16.207C4.68354 16.5975 5.31655 16.5975 5.70708 16.207L11.2929 10.6212C11.6835 10.2306 12.3166 10.2306 12.7072 10.6212L18.293 16.207C18.6835 16.5975 19.3166 16.5975 19.7071 16.207C20.0976 15.8165 20.0976 15.1835 19.7071 14.793L12.7071 7.79295C12.3166 7.40243 11.6835 7.40243 11.293 7.79295L4.29301 14.793Z"})})])},299278,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsxs)(c.f,{...a,children:[(0,b.jsx)("path",{fill:"currentColor",d:"M17.5 17.5a3 3 0 0 1-3 3H6.3a3 3 0 0 1-2.8-2.8V9.3a3 3 0 0 1 2.8-2.8h3.2a2 2 0 0 1 2 2v3q0 1 1 1h3a2 2 0 0 1 2 2zm-11-9a1 1 0 0 0-1 1v2q0 1 1 1h2q1 0 1-1v-2q0-1-1-1zm0 6a1 1 0 0 0-1 1v2q0 1 1 1h2q1 0 1-1v-2q0-1-1-1zm6 0a1 1 0 0 0-1 1v2q0 1 1 1h2q1 0 1-1v-2q0-1-1-1z"}),(0,b.jsx)("rect",{width:"6",height:"6",x:"19.5",y:"4.5",stroke:"currentColor",strokeWidth:"2",rx:"2",transform:"rotate(90 19.5 4.5)"})]})])},263715,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M11.88 3.467a4.882 4.882 0 0 1 6.905 6.904l-6.314 6.314a2.942 2.942 0 0 1-4.159-4.16l5.765-5.764a1 1 0 0 1 1.414 1.414L9.726 13.94a.941.941 0 0 0 1.331 1.33l6.314-6.314a2.881 2.881 0 1 0-4.075-4.075l-6.864 6.862a4.823 4.823 0 0 0 6.822 6.82l6.862-6.862a1 1 0 0 1 1.414 1.415l-6.862 6.863a6.824 6.824 0 0 1-9.65-9.65z"})})])},788850,a=>{var b=a.i(487028);let c="re_xxxxxxxxx",d="onboarding@resend.dev",e="delivered@resend.dev",f="Hello World",g="<strong>it works!</strong>";b.f;let h=`# Add these attributes to your settings.py file:
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
RESEND_SMTP_HOST = 'smtp.resend.com'
RESEND_SMTP_PORT = 587
RESEND_SMTP_USERNAME = 'resend'
RESEND_SMTP_PASSWORD = '${c}'

# Use Django's get_connection and EmailMessage:
with get_connection(
    host=settings.RESEND_SMTP_HOST,
    port=settings.RESEND_SMTP_PORT,
    username=settings.RESEND_SMTP_USERNAME,
    password=settings.RESEND_SMTP_PASSWORD,
    use_tls=True,
    ) as connection:
        r = EmailMessage(
            from_email="${d}",
            subject="${f}",
            to=["${e}"],
            body=message,
            connection=connection).send()
`,i=`// Add this to your .env file:
MAIL_MAILER=smtp
MAIL_HOST=smtp.resend.com
MAIL_PORT=587
MAIL_ENCRYPTION=tls
MAIL_USERNAME=resend
MAIL_PASSWORD=${c}`,j=`<?php

require __DIR__ . '/vendor/autoload.php';

use PHPMailer\\PHPMailer\\PHPMailer;
use PHPMailer\\PHPMailer\\Exception;

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.resend.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'resend';
    $mail->Password = '${c}';
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->isHTML(true);
    $mail->setFrom('${d}');
    $mail->addAddress('${e}');
    $mail->Subject = '${f}';
    $mail->Body = '${g}';

    $mail->send();
    echo 'Email successfully sent';
} catch (Exception $e) {
    error_log('Mailer Error: ' . $mail->ErrorInfo);
    echo 'There was an error sending the email.';
}`,k=`import NextAuth from 'next-auth';
import EmailProvider from 'next-auth/providers/email';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default NextAuth({
  // Email magic links require a database adapter (Prisma shown; Drizzle, etc. also work)
  adapter: PrismaAdapter(prisma),
  providers: [
    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT),
        secure: true,
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM,
    }),
  ],
});

// Add this to your .env file:
// EMAIL_SERVER_USER=resend
// EMAIL_SERVER_PASSWORD=${c}
// EMAIL_SERVER_HOST=smtp.resend.com
// EMAIL_SERVER_PORT=465
// EMAIL_FROM=${d}`,l=`import nodemailer from 'nodemailer';

async function main() {
  const transporter = nodemailer.createTransport({
    host: 'smtp.resend.com',
    secure: true,
    port: 465,
    auth: {
      user: 'resend',
      pass: '${c}',
    },
  });

  const info = await transporter.sendMail({
    from: '${d}',
    to: '${e}',
    subject: '${f}',
    html: '${g}',
  });

  console.log('Message sent: %s', info.messageId);
}

main().catch(console.error);`,m=`# Add this to config/environments/environment.rb:
config.action_mailer.delivery_method = :smtp
config.action_mailer.smtp_settings = {
  :address   => 'smtp.resend.com',
  :port      => 465,
  :user_name => 'resend',
  :password  => '${c}',
  :tls => true
}

# Create class definition on app/mailers/user_mailer.rb:
class UserMailer < ApplicationMailer
  default from: '${d}'
  def welcome_email
    @user = params[:user]
    @url = 'http://example.com/login'
    mail(to: ["${e}"], subject: '${f}')
  end
end`;b.f;let n=`claude plugin install resend@claude-plugins-official

# Then run /mcp in Claude Code to complete authentication. `,o=`/install-plugin resend

# Then add RESEND_API_KEY so Grok Bot can send on your behalf.`,p="https://mcp.resend.com/mcp",q=`openclaw mcp add resend --url ${p} --transport streamable-http`,r=`codex mcp add resend --url ${p}`,s=`{
  "mcpServers": {
    "resend": {
      "transport": "HTTP",
      "url": "${p}"
    }
  }
}`,t=`{
  "mcpServers": {
    "resend": {
      "httpUrl": "${p}"
    }
  }
}`,u=`{
  "mcpServers": {
    "resend": {
      "serverUrl": "${p}"
    }
  }
}`,v=`{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "resend": {
      "type": "remote",
      "url": "${p}",
      "enabled": true
    }
  }
}`,w=`{
  "resend": {
    "serverUrl": "${p}"
  }
}`,x=`{
  "context_servers": {
    "resend": {
      "url": "${p}"
    }
  }
}`,y=`curl -fsSL https://fx.sh/setup.sh | bash
fx mcp add --transport http resend ${p}`,z=`import { Resend } from 'resend';

const resend = new Resend('re_xxxxxxxxx');

await resend.emails.send({
  from: 'Acme <onboarding@resend.dev>',
  to: ['delivered@resend.dev'],
  subject: 'hello world',
  html: '<p>it works!</p>',
--highlight-start
  scheduledAt: 'in 1 min',
--highlight-end
});`,A=`import resend

resend.api_key = "re_xxxxxxxxx"

params: resend.Emails.SendParams = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<p>it works!</p>",
--highlight-start
  "scheduled_at": "in 1 min"
--highlight-end
}

resend.Emails.send(params)`,B=`$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'hello world',
  'html' => '<p>it works!</p>',
--highlight-start
  'scheduled_at' => 'in 1 min'
--highlight-end
]);`,C=`require "resend"

Resend.api_key = "re_xxxxxxxxx"

params = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<p>it works!</p>",
--highlight-start
  "scheduled_at": "in 1 min"
--highlight-end
}

Resend::Emails.send(params)`,D=`import (
	"context"
	"fmt"

	"${b.f}"
)

func main() {
  ctx := context.TODO()
  client := resend.NewClient("re_xxxxxxxxx")

  params := &resend.SendEmailRequest{
    From:        "Acme <onboarding@resend.dev>",
    To:          []string{"delivered@resend.dev"},
    Subject:     "hello world",
    Html:        "<p>it works!</p>",
--highlight-start
    ScheduledAt: "in 1 min",
--highlight-end
  }

  sent, err := client.Emails.SendWithContext(ctx, params)

  if err != nil {
    panic(err)
  }
  fmt.Println(sent.Id)
}`,E=`use resend_rs::types::CreateEmailBaseOptions;
use resend_rs::{Resend, Result};

#[tokio::main]
async fn main() -> Result<()> {
  let resend = Resend::new("re_xxxxxxxxx");

  let from = "Acme <onboarding@resend.dev>";
  let to = ["delivered@resend.dev"];
  let subject = "hello world";

  let email = CreateEmailBaseOptions::new(from, to, subject)
    .with_html("<p>it works!</p>")
--highlight-start
    .with_scheduled_at("in 1 min");
--highlight-end

  let _email = resend.emails.send(email).await?;

  Ok(())
}`,F=`import com.resend.*;
import com.resend.core.exception.ResendException;
import com.resend.services.emails.model.CreateEmailOptions;
import com.resend.services.emails.model.CreateEmailResponse;

public class Main {
    public static void main(String[] args) throws ResendException {
        Resend resend = new Resend("re_xxxxxxxxx");

        CreateEmailOptions params = CreateEmailOptions.builder()
                .from("Acme <onboarding@resend.dev>")
                .to("delivered@resend.dev")
                .subject("hello world")
                .html("<p>it works!</p>")
--highlight-start
                .scheduledAt("in 1 min")
--highlight-end
                .build();

        CreateEmailResponse data = resend.emails().send(params);
    }
}`,G=`using Resend;

IResend resend = ResendClient.Create( "re_xxxxxxxxx" );

var resp = await resend.EmailSendAsync( new EmailMessage()
{
    From = "Acme <onboarding@resend.dev>",
    To = "delivered@resend.dev",
    Subject = "hello world",
    HtmlBody = "<p>it works!</p>",
--highlight-start
    MomentSchedule = DateTime.UtcNow.AddMinutes( 1 ),
--highlight-end
} );
Console.WriteLine( "Email Id={0}", resp.Content );`,H=`curl -X POST 'https://api.resend.com/emails' \\
 -H 'Authorization: Bearer re_xxxxxxxxx' \\
 -H 'Content-Type: application/json' \\
 -d $'{
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<p>it works!</p>",
--highlight-start
  "scheduled_at": "in 1 min"
--highlight-end
}'`,I=`resend emails send \\
  --from 'Acme <onboarding@resend.dev>' \\
  --to 'delivered@resend.dev' \\
  --subject 'hello world' \\
  --html '<p>it works!</p>' \\
--highlight-start
  --scheduled-at 'in 1 min'
--highlight-end`,J=`import { Resend } from 'resend';

const resend = new Resend('re_xxxxxxxxx');

await resend.emails.send({
  from: 'Acme <onboarding@resend.dev>',
  to: ['delivered@resend.dev'],
  subject: 'Receipt for your payment',
  html: '<p>Thanks for the payment</p>',
--highlight-start
  attachments: [
    {
      path: 'https://resend.com/static/sample/invoice.pdf',
      filename: 'invoice.pdf',
    },
  ],
--highlight-end
});`,K=`import resend

resend.api_key = "re_xxxxxxxxx"

--highlight-start
attachment: resend.Attachment = {
  "path": "https://resend.com/static/sample/invoice.pdf",
  "filename": "invoice.pdf",
}
--highlight-end

params: resend.Emails.SendParams = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "Receipt for your payment",
  "html": "<p>Thanks for the payment</p>",
--highlight-start
  "attachments": [attachment],
--highlight-end
}

resend.Emails.send(params)`,L=`$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'Receipt for your payment',
  'html' => '<p>Thanks for the payment</p>',
--highlight-start
  'attachments' => [
    [
      'path' => 'https://resend.com/static/sample/invoice.pdf',
      'filename' => 'invoice.pdf'
    ]
  ]
--highlight-end
]);`,M=`require "resend"

Resend.api_key = "re_xxxxxxxxx"

params = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "Receipt for your payment",
  "html": "<p>Thanks for the payment</p>",
--highlight-start
  "attachments": [
    {
      "path": "https://resend.com/static/sample/invoice.pdf",
      "filename": 'invoice.pdf',
    }
  ]
--highlight-end
}

Resend::Emails.send(params)`,N=`import (
	"context"
	"fmt"

	"${b.f}"
)

func main() {
  ctx := context.TODO()
  client := resend.NewClient("re_xxxxxxxxx")

--highlight-start
  attachment := &resend.Attachment{
    Path:  "https://resend.com/static/sample/invoice.pdf",
    Filename: "invoice.pdf",
  }
--highlight-end

  params := &resend.SendEmailRequest{
      From:        "Acme <onboarding@resend.dev>",
      To:          []string{"delivered@resend.dev"},
      Subject:     "Receipt for your payment",
      Html:        "<p>Thanks for the payment</p>",
--highlight-start
      Attachments: []*resend.Attachment{attachment},
--highlight-end
  }

  sent, err := client.Emails.SendWithContext(ctx, params)

  if err != nil {
    panic(err)
  }
  fmt.Println(sent.Id)
}`,O=`use resend_rs::types::{Attachment, CreateEmailBaseOptions};
use resend_rs::{Resend, Result};

#[tokio::main]
async fn main() -> Result<()> {
  let resend = Resend::new("re_xxxxxxxxx");

  let from = "Acme <onboarding@resend.dev>";
  let to = ["delivered@resend.dev"];
  let subject = "Receipt for your payment";

--highlight-start
  let path = "https://resend.com/static/sample/invoice.pdf";
  let filename = "invoice.pdf";
--highlight-end

  let email = CreateEmailBaseOptions::new(from, to, subject)
    .with_html("<p>Thanks for the payment</p>")
--highlight-start
    .with_attachment(Attachment::from_path(path).with_filename(filename));
--highlight-end

  let _email = resend.emails.send(email).await?;

  Ok(())
}`,P=`import com.resend.*;
import com.resend.core.exception.ResendException;
import com.resend.services.emails.model.Attachment;
import com.resend.services.emails.model.CreateEmailOptions;
import com.resend.services.emails.model.CreateEmailResponse;

public class Main {
    public static void main(String[] args) throws ResendException {
        Resend resend = new Resend("re_xxxxxxxxx");

--highlight-start
        Attachment att = Attachment.builder()
                .path("https://resend.com/static/sample/invoice.pdf")
                .fileName("invoice.pdf")
                .build();
--highlight-end

        CreateEmailOptions params = CreateEmailOptions.builder()
                .from("Acme <onboarding@resend.dev>")
                .to("delivered@resend.dev")
                .subject("Receipt for your payment")
                .html("<p>Thanks for the payment</p>")
--highlight-start
                .attachments(att)
--highlight-end
                .build();

        CreateEmailResponse data = resend.emails().send(params);
    }
}`,Q=`using Resend;
using System.Collections.Generic;

IResend resend = ResendClient.Create( "re_xxxxxxxxx" );

var message = new EmailMessage()
{
    From = "Acme <onboarding@resend.dev>",
    To = "delivered@resend.dev",
    Subject = "Receipt for your payment",
    HtmlBody = "<p>Thanks for the payment</p>",
};

message.Attachments = new List<EmailAttachment>();
--highlight-start
message.Attachments.Add( new EmailAttachment() {
  Filename = "invoice.pdf",
  Path = "https://resend.com/static/sample/invoice.pdf",
} );
--highlight-end

var resp = await resend.EmailSendAsync( message );
Console.WriteLine( "Email Id={0}", resp.Content );`,R=`curl -X POST 'https://api.resend.com/emails' \\
 -H 'Authorization: Bearer re_xxxxxxxxx' \\
 -H 'Content-Type: application/json' \\
 -d $'{
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "Receipt for your payment",
  "html": "<p>it works!</p>",
--highlight-start
  "attachments": [
    {
      "path": "https://resend.com/static/sample/invoice.pdf",
      "filename": "invoice.pdf"
    }
  ]
--highlight-end
}'`,S=`resend emails send \\
  --from 'Acme <onboarding@resend.dev>' \\
  --to 'delivered@resend.dev' \\
  --subject 'Receipt for your payment' \\
  --html '<p>it works!</p>' \\
--highlight-start
  --attachment 'https://resend.com/static/sample/invoice.pdf'
--highlight-end`;b.f,b.f,a.s(["A",0,N,"C",0,E,"D",0,O,"E",0,F,"G",0,z,"I",0,R,"K",0,k,"L",0,n,"M",0,i,"N",0,Q,"O",0,L,"P",0,K,"Q",0,A,"R",0,"/add-plugin resend","S",0,C,"T",0,w,"W",0,"copilot plugin install resend/resend-skills","X",0,G,"_",0,J,"a",0,S,"d",0,h,"e",0,m,"f",0,p,"h",0,q,"i",0,r,"j",0,I,"k",0,u,"l",0,H,"m",0,M,"n",0,s,"o",0,v,"p",0,P,"q",0,x,"s",0,y,"t",0,o,"u",0,t,"v",0,j,"w",0,"hermes plugins install resend/resend-skills --enable","x",0,l,"y",0,D,"z",0,B])},487028,a=>{a.s(["f",0,"github.com/resend/resend-go/v4"])},516642,a=>{var b=a.i(641526);a.s(["f",0,a=>{let c=a.includes("\r\n")?"\r\n":"\n";return a.split(/\r?\n/).filter(a=>null===(0,b.f)(a)).join(c)}])},931552,a=>{var b=a.i(930276);a.s(["f",0,function(){let[a,c]=b.useState(void 0);return b.useEffect(()=>{let a,b;c((b=(a=new Date).getHours(),6===a.getDay()||0===a.getDay()?"weekend":b<12?"morning":b<18?"afternoon":"night"))},[]),a}])},578038,a=>{var b=a.i(153557),c=a.i(359795),d=a.i(639285),e=a.i(40387),f=a.i(810602),g=a.i(522972),h=a.i(378571),i=a.i(638265),j=a.i(871202);a.s(["Content",0,function({children:a,className:c,...d}){return(0,b.jsx)(g.f.Panel,{hiddenUntilFound:!0,className:(0,h.f)("h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-300 ease-in-out data-starting-style:h-0 data-starting-style:opacity-0 data-ending-style:h-0 data-ending-style:opacity-0 [&[hidden]:not([hidden='until-found'])]:hidden",c),...d,children:(0,b.jsx)(j.f,{as:"p",className:"pb-4 pl-10 pr-4",size:"3",children:a})})},"Item",0,function({className:a,...c}){return(0,b.jsx)(d.f.Item,{...c,className:(0,h.f)("mb-4 rounded-2xl border border-gray-3 bg-gray-1 transition ease-in-out hover:bg-gray-2",a)})},"Root",0,function({type:a,collapsible:d,...e}){return(0,b.jsx)(c.f.Root,{multiple:"multiple"===a,...e})},"Trigger",0,function({children:a,className:c,...d}){return(0,b.jsx)(e.f.Header,{className:"flex flex-row",children:(0,b.jsxs)(f.f.Trigger,{className:(0,h.f)("group w-full p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-gray-4 rounded-2xl flex items-center",c),...d,children:[(0,b.jsx)(i.f,{"aria-hidden":!0,className:"mr-2 inline-block text-emphasis transition-transform duration-300 ease-in-out group-data-[panel-open]:rotate-90",size:14}),(0,b.jsx)(j.f,{as:"p",color:"white",size:"3",children:a})]})})}])},448861,a=>{var b=a.i(153557),c=a.i(294237),d=a.i(378571);let e=(0,c.f)("font-display effect-font-styling",{variants:{size:{1:"text-base tracking-tighter",2:"text-xl leading-[130%]",3:"text-[2.25rem] tracking-tighter leading-[130%]",4:"text-[3rem] md:text-[3.5rem] tracking-tighter leading-[120%]",5:"font-domaine text-[4rem] md:text-[4.8rem] tracking-[-0.01em] leading-[100%]",6:"font-domaine text-[4rem] md:text-[6rem] tracking-[-0.01em] leading-[100%]"},color:{white:"text-slate-12",gradient:"effect-font-gradient"}},defaultVariants:{size:"4",color:"white"}});a.s(["f",0,({as:a="h2",size:c,className:f,color:g,children:h,...i})=>(0,b.jsx)(a,{className:(0,d.f)(e({color:g,size:c,className:f})),...i,children:h})])},367837,a=>{var b=a.i(153557),c=a.i(378571),d=a.i(448861),e=a.i(550643);a.s(["Z",0,({children:a,className:d,...e})=>(0,b.jsx)("section",{...e,className:(0,c.f)("mx-auto px-6 py-12 sm:py-24",d),children:a}),"n",0,({children:a,className:e,as:f="h2"})=>(0,b.jsx)(d.f,{as:f,className:(0,c.f)("mb-2",e),color:"gradient",children:a}),"u",0,({children:a,className:d})=>(0,b.jsx)(e.f,{as:"p",className:(0,c.f)("text-balance",d),size:"3",children:a})])},359795,639285,40387,810602,522972,a=>{var b=a.i(930276),c=a.i(175425),d=a.i(185839),e=a.i(559671),f=a.i(407043),g=a.i(554127);let h=b.createContext(void 0);function i(){let a=b.useContext(h);if(void 0===a)throw Error((0,g.f)(10));return a}var j=a.i(316666),k=a.i(153557);let l={value:()=>null},m=b.forwardRef(function(a,g){let{render:i,className:m,disabled:n=!1,hiddenUntilFound:o,keepMounted:p,loopFocus:q,onValueChange:r,multiple:s=!1,orientation:t="vertical",value:u,defaultValue:v,style:w,...x}=a,y=v??e.v,z=b.useRef([]),[A,B]=(0,c.f)({controlled:u,default:y,name:"Accordion",state:"value"}),C=(0,d.f)((a,b,c)=>{let d;d=s?b?[...A,a]:A.filter(b=>b!==a):A[0]===a?[]:[a],r?.(d,c),c.isCanceled||B(d)}),D=b.useMemo(()=>({value:A,disabled:n,orientation:t}),[A,n,t]),E=b.useMemo(()=>({disabled:n,handleValueChange:C,hiddenUntilFound:o??!1,keepMounted:p??!1,state:D,value:A}),[n,C,o,p,D,A]),F=(0,j.a)("div",a,{state:D,ref:g,props:x,stateAttributesMapping:l});return(0,k.jsx)(h.Provider,{value:E,children:(0,k.jsx)(f.f,{elementsRef:z,children:F})})});var n=a.i(534874),o=a.i(800827),p=a.i(365619),q=a.i(50483);let r=b.createContext(void 0);function s(){let a=b.useContext(r);if(void 0===a)throw Error((0,g.f)(9));return a}var t=a.i(359208),u=a.i(223676);let v={...t.l,index:a=>({"data-index":String(a)}),...u.f,value:()=>null},w=b.forwardRef(function(a,c){let{className:e,disabled:f=!1,onOpenChange:g,render:h,value:l,style:m,...s}=a,{ref:t,index:u}=(0,q.f)(),{disabled:w,handleValueChange:x,state:y,value:z}=i(),A=(0,n.f)(),B=l??A,C=f||w,D=z.includes(B),E=(0,d.f)((a,b)=>{g?.(a,b),b.isCanceled||x(B,a,b)}),F=(0,o.f)({open:D,onOpenChange:E,disabled:C}),G=b.useMemo(()=>({...F,onOpenChange:E,state:{open:F.open,disabled:F.disabled,transitionStatus:F.transitionStatus}}),[F,E]),H=b.useMemo(()=>({...y,hidden:!D&&!F.mounted,index:u,disabled:C,open:D}),[F.mounted,C,u,D,y]),I=(0,n.f)(),[J,K]=b.useState(),L=null===J?void 0:J??I,M=b.useMemo(()=>({defaultTriggerId:I,open:D,state:H,setTriggerId:K,triggerId:L}),[I,D,H,K,L]),N=(0,j.a)("div",a,{state:H,ref:[c,t],props:s,stateAttributesMapping:v});return(0,k.jsx)(p.p.Provider,{value:G,children:(0,k.jsx)(r.Provider,{value:M,children:N})})}),x=b.forwardRef(function(a,b){let{render:c,className:d,style:e,...f}=a,{state:g}=s();return(0,j.a)("h3",a,{state:g,ref:b,props:f,stateAttributesMapping:v})});var y=a.i(211315),z=a.i(564992);let A={...v,...t.J},B=b.forwardRef(function(a,b){let{disabled:c,className:d,id:e,render:f,nativeButton:g=!0,style:h,...i}=a,{panelId:k,open:l,handleTrigger:m,disabled:n}=(0,p.$)(),{getButtonProps:o,buttonRef:q}=(0,z.f)({disabled:c||n,native:g}),{defaultTriggerId:r,state:t,setTriggerId:u}=s(),v=e||void 0;return(0,y.f)(()=>(u(a=>v??(null===a?void 0:a)),()=>{u(a=>a===v?null:a)}),[v,u]),(0,j.a)("button",a,{state:t,ref:[b,q],props:[{"aria-controls":l?k:void 0,"aria-expanded":l,id:v??r,onClick:m},i,o],stateAttributesMapping:A})});var C=a.i(95439),D=a.i(771676);let E=b.forwardRef(function(a,b){let{className:c,hiddenUntilFound:d,keepMounted:e,id:f,render:g,style:h,...k}=a,{hiddenUntilFound:l,keepMounted:m}=i(),{defaultPanelId:n,mounted:o,onOpenChange:q,open:r,setMounted:t,setOpen:u,setPanelIdState:w,transitionStatus:x}=(0,p.$)(),z=f||void 0,A=f??n;(0,y.f)(()=>(w(a=>z??(null===a?void 0:a)),()=>{w(a=>a===z?null:a)}),[z,w]);let{height:B,props:E,ref:F,shouldPreventOpenAnimation:G,shouldRender:H,transitionStatus:I,width:J}=(0,D.f)({externalRef:b,hiddenUntilFound:d??l,id:A,keepMounted:e??m,mounted:o,onOpenChange:q,open:r,setMounted:t,setOpen:u,transitionStatus:x}),{state:K,triggerId:L}=s(),M={...K,transitionStatus:I},N=(0,C.f)(h,M),O=(0,j.a)("div",{...a,style:void 0},{state:M,ref:F,props:[E,{"aria-labelledby":L,role:"region",style:{"--accordion-panel-height":void 0===B?"auto":`${B}px`,"--accordion-panel-width":void 0===J?"auto":`${J}px`}},k,N?{style:N}:void 0,G?{style:{animationName:"none"}}:void 0],stateAttributesMapping:v});return H?O:null});a.s(["Header",0,x,"Item",0,w,"Panel",0,E,"Root",0,m,"Trigger",0,B],643343);var F=a.i(643343);a.s(["f",0,F],359795),a.s(["f",0,F],639285),a.s(["f",0,F],40387),a.s(["f",0,F],810602),a.s(["f",0,F],522972)},800827,365619,359208,771676,a=>{var b=a.i(930276),c=a.i(175425),d=a.i(185839),e=a.i(534874),f=a.i(646044),g=a.i(775275),h=a.i(962892);a.s(["f",0,function(a){let{open:i,defaultOpen:j=!1,onOpenChange:k,disabled:l}=a,[m,n]=(0,c.f)({controlled:i,default:j,name:"Collapsible",state:"open"}),{mounted:o,setMounted:p,transitionStatus:q}=(0,h.f)(m,!0,!0),r=(0,e.f)(),[s,t]=b.useState(),u=null===s?void 0:s??r,v=(0,d.f)(a=>{let b=!m,c=(0,f.j)(g.f.triggerPress,a.nativeEvent);k(b,c),c.isCanceled||n(b)});return b.useMemo(()=>({defaultPanelId:r,disabled:l,handleTrigger:v,mounted:o,open:m,panelId:u,setMounted:p,setOpen:n,setPanelIdState:t,transitionStatus:q}),[r,l,v,o,m,u,p,n,t,q])}],800827);var i=a.i(554127);let j=b.createContext(void 0);a.s(["$",0,function(){let a=b.useContext(j);if(void 0===a)throw Error((0,i.f)(15));return a},"p",0,j],365619);var k=a.i(747842),l=a.i(950065);let m=k.f.startingStyle;l.f.endingStyle;let n={"data-open":""},o={"data-closed":""};a.s(["J",0,{open:a=>a?{"data-panel-open":""}:null},"l",0,{open:a=>a?n:o}],359208);var p=a.i(680322),q=a.i(211315),r=a.i(317202),s=a.i(887676),t=a.i(119519),u=a.i(686079),v=a.i(479995),w=a.i(831372),x=a.i(914420),y=a.i(359640);let z={height:void 0,width:void 0};function A(a){return{height:a.scrollHeight,width:a.scrollWidth}}function B(a){return a.split(",").map(a=>a.trim()).some(a=>""!==a&&Number.parseFloat(a)>0)}function C(a,b,c){let d=a.style.getPropertyValue(b),e=a.style.getPropertyPriority(b);return a.style.setProperty(b,c),()=>{""===d?a.style.removeProperty(b):a.style.setProperty(b,d,e)}}a.s(["f",0,function(a){let{externalRef:c,hiddenUntilFound:e,id:g,keepMounted:h,mounted:i,onOpenChange:j,open:k,setMounted:l,setOpen:n,transitionStatus:o}=a,D=b.useRef(null),E=b.useRef(null),[F,G]=b.useState(z),H=b.useRef(z),I=b.useRef(!1),J=b.useRef(k),K=b.useRef(!1),[L,M]=b.useState(!1),N=b.useRef(null),O=(0,r.A)(c,D),P=(0,u.f)(k),Q=(0,y.f)(D),R=!k&&!i,S=L?"idle":o,T=k&&(J.current||K.current),U=!k&&i&&"css-animation"===E.current&&void 0===F.height&&void 0===F.width?H.current:F,V=e&&R&&"css-animation"!==E.current,W=(0,d.f)((a,b=!0)=>{b&&(H.current=a),G(a)}),X=(0,d.f)(()=>{N.current?.(),N.current=null}),Y=(0,d.f)(a=>{X(),N.current=()=>{N.current=null,a()}}),Z=(0,d.f)(()=>{k&&i&&"css-animation"===E.current&&(K.current=!0)});(0,q.f)(()=>{L&&"starting"!==o&&M(!1)},[L,o]),b.useEffect(()=>()=>{Z(),X()},[Z,X]),(0,q.f)(()=>{var a,b;let c,d,e;k||(J.current=!1,K.current=!1);let f=D.current;if(!f)return;!k&&N.current&&X();let g=(a=f,b=T,d=((c=(0,v.f)(a).getComputedStyle(a)).animationName.split(",").map(a=>a.trim()).some(a=>""!==a&&"none"!==a)||b)&&B(c.animationDuration),e=B(c.transitionDuration),d&&e||e?"css-transition":d?"css-animation":"none");if(E.current=g,k&&"idle"===o&&J.current&&"css-animation"===g){H.current=A(f);return}if(k&&"starting"===o){let a=I.current;if(I.current=!1,"none"===g){W(A(f)),M(!0);return}if("css-transition"===g){let b=function(a){let b={"justify-content":a.style.justifyContent,"align-items":a.style.alignItems,"align-content":a.style.alignContent,"justify-items":a.style.justifyItems};function c(){Object.entries(b).forEach(([b,c])=>{""===c?a.style.removeProperty(b):a.style.setProperty(b,c)})}Object.keys(b).forEach(b=>{a.style.setProperty(b,"initial","important")});let d=s.$.request(c);return()=>{s.$.cancel(d),c()}}(f);return W(A(f)),a&&(Y(C(f,"transition-duration","0s")),M(!0)),b}W(A(f));let b=C(f,"animation-name","none");if(!a)return void b();let c=C(f,"animation-duration","0s");return b(),Y(c),void M(!0)}if(!k&&i&&("idle"===o||"starting"===o)){if("none"===g){W(z,!1),l(!1);return}W(A(f));return}if("ending"!==o)return;if("none"===g)return void l(!1);let h=A(f);h.height>0||h.width>0?(W(h),"css-animation"===g&&C(f,"animation-name","none")()):l(!1)},[i,k,X,W,l,Y,T,o]),(0,x.f)({enabled:k&&i&&"idle"===S,open:!0,ref:D,onComplete(){k&&W(z,!1)}}),b.useEffect(()=>{if(k||!i||"ending"!==S)return;if(!D.current){l(!1),W(z,!1);return}let a=new AbortController,b=-1;function c(){P.current||(l(!1),W(z,!1))}return b=s.$.request(()=>{Q(c,a.signal)}),()=>{s.$.cancel(b),a.abort()}},[P,i,k,S,Q,W,l]),(0,q.f)(()=>{let a=D.current;a&&e&&R&&a.setAttribute("hidden","until-found")},[R,e]),b.useEffect(function(){let a=D.current;if(!a)return;let b=t.U.create(),c=-1,d=(d,e)=>{b.start(0,()=>{P.current||(c=s.$.request(()=>{P.current||(d&&(I.current=!1),e&&a.setAttribute(m,""),a.setAttribute("hidden","until-found"))}))})},e=(0,p.f)(a,"beforematch",b=>{let c=(0,f.j)(w.f.none,b);if(j(!0,c),c.isCanceled)return void d(!1,!1);I.current=!0;let e=a.hasAttribute(m);a.removeAttribute(m),n(!0),d(!0,e)});return()=>{b.clear(),s.$.cancel(c),e()}},[P,j,n]);let $=h||e||i||k;return{height:U.height,props:{...V?{[m]:""}:void 0,hidden:R,id:g},ref:O,shouldPreventOpenAnimation:T,shouldRender:$,transitionStatus:S,width:U.width}}],771676)},303609,a=>{var b=a.i(930276);let c=b.createContext(void 0),d={disableStyleElements:!1};a.s(["f",0,function(){return b.useContext(c)??d}])},319036,a=>{let b={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},c={disabled:!1,...b};a.s(["S",0,b,"q",0,c,"s",0,{valid:a=>null===a?null:a?{"data-valid":""}:{"data-invalid":""}},"t",0,{badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1}],319036)},834316,a=>{var b=a.i(211315),c=a.i(533317),d=a.i(398845);a.s(["f",0,function(a,e,f,g,h=!0,i){let{registerFieldControl:j}=(0,d.U)(),k=(0,c.f)(()=>Symbol());(0,b.f)(()=>{let b=k.current;h?j(b,{controlRef:a,getValue:g,id:e,name:i,value:f}):j(b,void 0)},[a,h,g,e,i,j,k,f]),(0,b.f)(()=>{let a=k.current;return()=>{j(a,void 0)}},[j,k])}])},398845,a=>{var b=a.i(554127),c=a.i(930276),d=a.i(559671),e=a.i(319036);let f={invalid:void 0,name:void 0,validityData:{state:e.t,errors:[],error:"",value:"",initialValue:null},setValidityData:d.x,disabled:void 0,setTouched:d.x,setDirty:d.x,setFilled:d.x,setFocused:d.x,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:e.q,registerFieldControl:d.x,validation:{getValidationProps:(a,b=d.w)=>b,inputRef:{current:null},registeredInputs:new Map,registerInput:d.x,getInputControl:()=>null,commit:async()=>{},change:d.x}},g=c.createContext(f);a.s(["H",0,g,"T",0,f,"U",0,function(a=!0){let e=c.useContext(g);if(e.setValidityData===d.x&&!a)throw Error((0,b.f)(28));return e}])},621938,a=>{var b=a.i(211315),c=a.i(185839),d=a.i(398845);a.s(["f",0,function(a,e,f){let{setFocused:g,focusOwnerRef:h}=(0,d.U)(),i=(0,c.f)(b=>{(b?a:h.current!==i)||(h.current=b&&i,f?.(b),g(b))});return(0,b.f)(()=>{let a=e.current,b=a?.getRootNode();return b?.activeElement===a&&i(!0),()=>i(!1)},[a,e,i]),i}])},373155,a=>{var b=a.i(930276),c=a.i(559671);let d=b.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:c.x,validationMode:"onSubmit",submitCountRef:{current:0}});a.s(["f",0,function(){return b.useContext(d)}])},427022,a=>{var b=a.i(930276),c=a.i(559671);let d=b.createContext({controlId:void 0,registerControlId:c.x,resetControlId:c.x,labelId:void 0,setLabelId:c.x,messageIds:[],setMessageIds:c.x,getDescriptionProps:a=>a});a.s(["f",0,function(){return b.useContext(d)}])},511304,a=>{var b=a.i(930276),c=a.i(211315),d=a.i(185839),e=a.i(533317),f=a.i(559671),g=a.i(534874),h=a.i(427022);a.s(["f",0,function(a={}){let{id:i,enabled:j=!0}=a,{controlId:k,registerControlId:l,resetControlId:m}=(0,h.f)(),n=(0,g.f)(),o=(0,e.f)(()=>Symbol()),p=b.useRef(!1),q=b.useRef(!1),r=(0,d.f)(()=>{p.current&&l!==f.x&&(p.current=!1,l(o.current,void 0))});return(0,c.f)(()=>{let a;if(!j||l===f.x)return void r();if(void 0!==i)q.current=!0,a=i;else{if(!q.current)return void m();a=n}void 0===a?r():(p.current=!0,l(o.current,a))},[i,j,l,m,n,o,r]),(0,c.f)(()=>r,[r]),(j?k:void 0)??i??n}])},92078,a=>{a.s(["f",0,function(a){if(null==a)return"";if("string"==typeof a)return a;try{return JSON.stringify(a)}catch{return String(a)}}])},202722,a=>{var b=a.i(422410);a.s(["f",0,b])},51395,a=>{var b=a.i(340943);a.s(["f",0,b])},989990,340943,772480,141455,a=>{var b=a.i(930276),c=a.i(175425),d=a.i(211315),e=a.i(185839),f=a.i(316666),g=a.i(407043),h=a.i(554127);let i=b.createContext(void 0);function j(){let a=b.useContext(i);if(void 0===a)throw Error((0,h.f)(64));return a}let k={tabActivationDirection:a=>({"data-activation-direction":a})};var l=a.i(646044),m=a.i(261078),m=m,n=m,o=a.i(844383),p=a.i(153557);let q=b.forwardRef(function(a,h){let{className:j,defaultValue:q=0,onValueChange:t,orientation:u="horizontal",render:v,value:w,style:x,...y}=a,z=void 0!==a.defaultValue,A=b.useRef([]),[B,C]=b.useState(()=>new Map),[D,E]=(0,c.f)({controlled:w,default:q,name:"Tabs",state:"value"}),F=void 0!==w,[G,H]=b.useState(()=>new Map),I=b.useRef(void 0),J=b.useCallback(a=>r(G,a),[G]),[K,L]=b.useState(()=>({previousValue:D,tabActivationDirection:"none"})),{previousValue:M,tabActivationDirection:N}=K,O=N,P=!1;M!==D&&(O=s(M,D,u,G),P=null!=M&&null!=D&&null==J(D));let Q=P?M:D,R=M!==Q||N!==O;(0,d.f)(()=>{R&&L({previousValue:Q,tabActivationDirection:O})},[Q,R,O]);let S=(0,e.f)((a,b)=>{b.activationDirection=s(D,a,u,G),t?.(a,b),b.isCanceled||E(()=>a)}),T=(0,e.f)((a,b)=>{t?.(a,(0,l.j)(b,void 0,void 0,{activationDirection:"none"}))}),U=(0,e.f)((a,b)=>(C(c=>{let d=new Map(c);return d.set(a,b),d}),()=>{C(c=>{if(c.get(a)!==b)return c;let d=new Map(c);return d.delete(a),d})})),V=b.useCallback(a=>B.get(a),[B]),W=b.useCallback(a=>{for(let b of G.values())if(a===b.value)return b.id},[G]),X=b.useMemo(()=>({getTabElementBySelectedValue:J,getTabIdByPanelValue:W,getTabPanelIdByValue:V,onValueChange:S,orientation:u,registerMountedTabPanel:U,setTabMap:H,tabActivationDirection:O,value:D}),[J,W,V,S,u,U,H,O,D]),Y=b.useMemo(()=>{for(let a of G.values())if(a.value===D)return a},[G,D]),Z=b.useMemo(()=>{for(let a of G.values())if(!a.disabled)return a.value},[G]),$=b.useRef(!z),_=b.useRef(q),aa=b.useRef(z),ab=b.useRef(!1);(0,d.f)(()=>{if(F)return;function a(a,b){E(()=>a),L({previousValue:a,tabActivationDirection:"none"}),T(a,b),$.current=!1}if(0===G.size){ab.current&&null!==D&&!I.current?.isConnected&&a(null,n.missing);return}ab.current=!0,I.current=G.keys().next().value;let b=Y?.disabled,c=null==Y&&null!==D;if(b||D!==_.current||(aa.current=!1),aa.current&&b&&D===_.current)return;let d=$.current;if(b||c){let c=Z??null;if(D===c){$.current=!1;return}let e=n.missing;d?e=m.initial:b&&(e=o.f.disabled),a(c,e);return}d&&null!=Y&&(T(D,m.initial),$.current=!1)},[Z,F,T,Y,E,G,D]);let ac={orientation:u,tabActivationDirection:O},ad=(0,f.a)("div",a,{state:ac,ref:h,props:y,stateAttributesMapping:k});return(0,p.jsx)(i.Provider,{value:X,children:(0,p.jsx)(g.f,{elementsRef:A,children:ad})})});function r(a,b){for(let[c,d]of a.entries())if(b===d.value)return c;return null}function s(a,b,c,d){if(null==a||null==b)return"none";let[e,f,g]="horizontal"===c?["left","left","right"]:["top","up","down"],h=r(d,a),i=r(d,b);if(null==h||null==i)return h!==i&&("number"==typeof a||"string"==typeof a)&&typeof a==typeof b?b>a?g:f:"none";let j=h.getBoundingClientRect()[e],k=i.getBoundingClientRect()[e];return k<j?f:k>j?g:"none"}var t=a.i(593407),u=a.i(534874),v=a.i(564992),w=a.i(739993),x=a.i(232363),y=a.i(137599);let z=b.createContext(void 0);var A=a.i(831372),B=a.i(459092);let C=b.forwardRef(function(a,c){let{className:g,disabled:i=!1,render:m,value:n,id:o,nativeButton:p=!0,style:q,...r}=a,{value:s,getTabPanelIdByValue:C,onValueChange:D,orientation:E,tabActivationDirection:F}=j(),{activateOnFocus:G,registerTabResizeObserverElement:H,tabsListElement:I}=function(){let a=b.useContext(z);if(void 0===a)throw Error((0,h.f)(65));return a}(),{highlightedIndex:J,onHighlightedIndexChange:K}=(0,y.o)(),L=(0,u.f)(o),M=b.useMemo(()=>({disabled:i,id:L,value:n}),[i,L,n]),{compositeProps:N,compositeRef:O,index:P}=(0,x.f)({metadata:M}),Q=n===s,R=b.useRef(!1),S=b.useRef(null),T=(0,e.f)(a=>{S.current?.(),S.current=a?H(a):null});(0,d.f)(()=>{if(R.current){R.current=!1;return}if(Q&&P>-1&&J!==P){if(null!=I){let a=(0,B.T)((0,t.f)(I));if(a&&(0,B.I)(I,a))return}i||K(P)}},[Q,P,J,K,i,I]);let{getButtonProps:U,buttonRef:V}=(0,v.f)({disabled:i,native:p,focusableWhenDisabled:!0}),W=C(n),X=b.useRef(!1),Y=b.useRef(!1);function Z(a){D(n,(0,l.j)(A.f.none,a.nativeEvent,void 0,{activationDirection:"none"}))}return(0,f.a)("button",a,{state:{disabled:i,active:Q,orientation:E,tabActivationDirection:F},ref:[c,V,O,T],props:[N,{role:"tab","aria-controls":W,"aria-selected":Q,id:L,onClick:function(a){Q||i||Z(a)},onFocus:function(a){Q||i||G&&(!X.current||Y.current)&&Z(a)},onPointerDown:function(a){if(Q||i)return;X.current=!0,Y.current=0===a.button;let b=(0,t.f)(a.currentTarget);function c(){X.current=!1,Y.current=!1,b.removeEventListener("pointerup",c),b.removeEventListener("pointercancel",c)}b.addEventListener("pointerup",c),b.addEventListener("pointercancel",c)},[w.f]:Q?"":void 0,onKeyDownCapture(){R.current=!0}},r,U],stateAttributesMapping:k})});var D=a.i(213064),E=a.i(223676),F=a.i(914420),G=a.i(962892),H=a.i(50483),I=a.i(747842),J=a.i(950065);I.f.startingStyle,J.f.endingStyle;let K={...k,...E.f},L=b.forwardRef(function(a,c){let{className:e,value:g,render:h,keepMounted:i=!1,style:k,...l}=a,{value:m,getTabIdByPanelValue:n,orientation:o,tabActivationDirection:p,registerMountedTabPanel:q}=j(),r=(0,u.f)(),{ref:s,index:t}=(0,H.f)(),v=g===m,{mounted:w,transitionStatus:x,setMounted:y}=(0,G.f)(v),z=!w,A=n(g),B=b.useRef(null),C=(0,f.a)("div",a,{state:{hidden:z,orientation:o,tabActivationDirection:p,transitionStatus:x},ref:[c,s,B],props:[{"aria-labelledby":A,hidden:z,id:r,role:"tabpanel",tabIndex:v?0:-1,inert:(0,D.f)(!v),"data-index":t},l],stateAttributesMapping:K});return((0,F.f)({open:v,ref:B,onComplete(){v||y(!1)}}),(0,d.f)(()=>{if(null!=r&&(!z||i))return q(g,r)},[z,i,g,r,q]),i||w)?C:null});var M=a.i(559671),N=a.i(340198);let O=b.forwardRef(function(a,c){let{activateOnFocus:f=!1,className:g,loopFocus:h=!0,render:i,style:l,...m}=a,{orientation:n,setTabMap:o,tabActivationDirection:q}=j(),[r,s]=b.useState(0),[t,u]=b.useState(null),v=b.useRef(new Set),w=b.useRef(new Set),x=b.useRef(null);(0,d.f)(()=>{if("u"<typeof ResizeObserver)return;let a=new ResizeObserver(()=>{v.current.forEach(a=>{a()})});return x.current=a,t&&a.observe(t),w.current.forEach(b=>{a.observe(b)}),()=>{a.disconnect(),x.current=null}},[t]);let y=(0,e.f)(a=>(v.current.add(a),()=>{v.current.delete(a)})),A=(0,e.f)(a=>(w.current.add(a),x.current?.observe(a),()=>{w.current.delete(a),x.current?.unobserve(a)})),B=b.useMemo(()=>({activateOnFocus:f,registerIndicatorUpdateListener:y,registerTabResizeObserverElement:A,tabsListElement:t}),[f,y,A,t]);return(0,p.jsx)(z.Provider,{value:B,children:(0,p.jsx)(N.f,{render:i,className:g,style:l,state:{orientation:n,tabActivationDirection:q},refs:[c,u],props:[{"aria-orientation":"vertical"===n?"vertical":void 0,role:"tablist"},m],stateAttributesMapping:k,highlightedIndex:r,enableHomeAndEndKeys:!0,loopFocus:h,orientation:n,onHighlightedIndexChange:s,onMapChange:o,disabledIndices:M.v})})});a.s(["List",0,O,"Panel",0,L,"Root",0,q,"Tab",0,C],340943);var P=a.i(340943);a.s(["f",0,P],989990),a.s(["f",0,P],772480),a.s(["f",0,P],141455)},751686,a=>{var b=a.i(856429);a.s(["S",0,1,"j",0,function(a,b){return Math.max(0,a-b)},"k",0,function(a,c){if(c<=0)return 0;let d=(0,b.f)(a,0,c),e=c-d,f=d<=1,g=e<=1;return f&&g?d<=e?0:c:f?0:g?c:d}])},861201,a=>{var b=a.i(153557);let c="base-ui-disable-scrollbar";a.s(["f",0,{className:c,getElement:a=>(0,b.jsx)("style",{nonce:a,href:c,precedence:"base-ui:low",children:`.${c}{scrollbar-width:none}.${c}::-webkit-scrollbar{display:none}`})}])},188864,949344,a=>{a.s(["f",0,function(a,b,c=Object.is){let{length:d}=a;if(d!==b.length)return!1;for(let e=0;e<d;e+=1)if(!c(a[e],b[e]))return!1;return!0}],188864),a.s(["$",0,function(a,b){return a??b},"u",0,function(a){return null==a?void 0:`${a}-label`}],949344)},140779,163803,182199,99409,934269,972928,a=>{var b=a.i(930276);a.s(["f",0,function(a){let c=b.useRef(!0);c.current&&(c.current=!1,a())}],140779);var c=a.i(188864);let d=(a,b)=>Object.is(a,b);function e(a,b,c){return null==a||null==b?Object.is(a,b):c(a,b)}function f(a,b,c){return!!a&&a.some(a=>void 0!==a&&e(b,a,c))}function g(a,b,c){return a?a.findIndex(a=>void 0!==a&&e(a,b,c)):-1}function h(a,b,c,e){let h=e&&Array.isArray(b)?a.findIndex(function(a,b){if(b!==d)return c=>f(a,c,b);let c=new Set(a);return c.delete(void 0),b=>c.has(b)&&(0!==b||a.some(a=>Object.is(b,a)))}(b,c)):g(a,b,c);return -1===h?null:h}a.s(["H",0,function(a,b,d){return Array.isArray(a)&&Array.isArray(b)?!(0,c.f)(a,b,(a,b)=>e(a,b,d)):a!==b},"b",0,function(a,b,c,d,e,g){return f(d,b,e)?null!=g&&a>g&&f(d,c[g],e)?g:a:a===g?h(c,d,e,!0):g},"i",0,e,"j",0,function(a,b,c){return a.filter(a=>!e(b,a,c))},"m",0,h,"t",0,d,"u",0,g,"v",0,f],163803);var i=a.i(92078),j=a.i(153557);function k(a){var b;return"object"==typeof(b=a?.[0])&&null!=b&&Array.isArray(b.items)}function l(a){return k(a)?a.flatMap(a=>a.items):a}function m(a,b){if(b&&null!=a)return b(a)??"";if(a&&"object"==typeof a){if("label"in a&&null!=a.label)return String(a.label);if("value"in a)return String(a.value)}return(0,i.f)(a)}function n(a,b,c){if(c&&null!=a)return c(a);if(a&&"object"==typeof a&&"label"in a&&null!=a.label)return a.label;if(b&&!Array.isArray(b))return(Object.hasOwn(b,a)?b[a]:void 0)??m(a,c);if(Array.isArray(b)){let d=l(b);if(null==a||"object"!=typeof a){let b=d.find(b=>b.value===a);return b&&null!=b.label?b.label:m(a,c)}if("value"in a){let b=d.find(b=>b&&b.value===a.value);if(b&&null!=b.label)return b.label}}return m(a,c)}a.s(["B",0,m,"P",0,function(a,b){return b&&null!=a?b(a)??"":a&&"object"==typeof a&&"value"in a&&"label"in a?(0,i.f)(a.value):(0,i.f)(a)},"Y",0,function(a){if(!Array.isArray(a))return null!=a&&"null"in a;if(k(a)){for(let b of a)for(let a of b.items)if(a&&null==a.value&&null!=a.label)return!0;return!1}for(let b of a)if(b&&null==b.value&&null!=b.label)return!0;return!1},"b",0,n,"i",0,k,"j",0,l,"u",0,function(a,c,d){return a.reduce((a,e,f)=>(f>0&&a.push(", "),a.push((0,j.jsx)(b.Fragment,{children:n(e,c,d)},f)),a),[])}],182199);var o=a.i(115636);a.s(["f",0,o],99409);var p=a.i(962892),q=a.i(914420),r=a.i(316666),s=a.i(223676);let t=b.memo(b.forwardRef(function(a,c){let{render:d,className:e,style:f,keepMounted:g,selected:h,...i}=a,j=b.useRef(null),{transitionStatus:k,setMounted:l}=(0,p.f)(h),m=(0,r.a)("span",a,{ref:[c,j],state:{selected:h,transitionStatus:k},props:[{"aria-hidden":!0,children:"✔️"},i],stateAttributesMapping:s.f});return(0,q.f)({batch:!0,enabled:!h,open:h,ref:j,onComplete(){h||l(!1)}}),m}));a.s(["f",0,t],934269);let u=b.forwardRef(function(a,b){let{className:c,render:d,orientation:e="horizontal",style:f,...g}=a;return(0,r.a)("div",a,{state:{orientation:e},ref:b,props:[{role:"presentation"},g]})});a.s(["f",0,u],972928)},374649,a=>{var b=a.i(930276);a.s(["f",0,function(a,c,d){(0,b.useInsertionEffect)(()=>a.on(c,d),[a,c,d])}])},770753,a=>{var b=a.i(985617),c=a.i(930276),d=a.i(663060),e=a.i(962883);a.s(["f",0,function(a){let f=(0,e.f)(()=>(0,b.o)(a)),{isStatic:g}=(0,c.useContext)(d.f);if(g){let[,b]=(0,c.useState)(a);(0,c.useEffect)(()=>f.on("change",b),[])}return f}])},235764,a=>{var b=a.i(453527),c=a.i(244627),d=a.i(985617);a.i(741354);var e=a.i(930276),f=a.i(418288),g=a.i(449828),h=a.i(636199),i=a.i(756953),j=a.i(419008),k=a.i(901641),l=a.i(374561),m=a.i(239475);let n=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),o=()=>({time:0,x:n(),y:n()}),p={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},q=new WeakMap,r={start:0,center:.5,end:1};function s(a,b,c=0){let d=0;if(a in r&&(a=r[a]),"string"==typeof a){let b=parseFloat(a);a.endsWith("px")?d=b:a.endsWith("%")?a=b/100:a.endsWith("vw")?d=b/100*document.documentElement.clientWidth:a.endsWith("vh")?d=b/100*document.documentElement.clientHeight:a=b}return"number"==typeof a&&(d=b*a),c+d}let t=[0,0];function u(a,b,c,d){let e=Array.isArray(a)?a:t,f=0;return"number"==typeof a?e=[a,a]:"string"==typeof a&&(e=(a=a.trim()).includes(" ")?a.split(" "):[a,r[a]?a:"0"]),(f=s(e[0],c,d))-s(e[1],b)}let v=[[0,0],[1,1]];var w=a.i(221158);let x=new WeakMap,y=new WeakMap,z=new WeakMap,A=new WeakMap,B=a=>a===document.scrollingElement?window:a;function C(a,{container:b=document.scrollingElement,trackContentSize:c=!1,...d}={}){if(!b)return g.f;let e=z.get(b);e||(e=new Set,z.set(b,e));let f=function(a,b,c,d={}){let{target:e}=d,f=e||d.offset;return{measure:b=>{if(f){for(let a in c.time=b.time,p){let{offset:d}=c[a];Object.assign(c[a],b[a]),c[a].offset=d}if(e&&e!==a){let b=function(a,b){let c={x:0,y:0},d=a;for(;d&&d!==b;)if((0,w.f)(d))c.x+=d.offsetLeft,c.y+=d.offsetTop,d=d.offsetParent;else if("svg"===d.tagName){let a=d.getBoundingClientRect(),b=(d=d.parentElement).getBoundingClientRect();c.x+=a.left-b.left,c.y+=a.top-b.top}else if(d instanceof SVGGraphicsElement){let{x:a,y:b}=d.getBBox();c.x+=a,c.y+=b;let e=null,f=d.parentNode;for(;!e;)"svg"===f.tagName&&(e=f),f=d.parentNode;d=e}else break;return c}(e,a),d="getBBox"in e&&"svg"!==e.tagName?e.getBBox():{width:e.clientWidth,height:e.clientHeight};c.x.targetOffset=b.x,c.y.targetOffset=b.y,c.x.targetLength=d.width,c.y.targetLength=d.height}!function(a,{offset:b=v}){for(let c in p){let d=a[c];d.offset.length=0;for(let a=0;a<b.length;a++)d.offset[a]=u(b[a],d.containerLength,d.targetLength,d.targetOffset);d.progress=(0,k.f)(0,1,function(a,b){let c=a.length-1;if(c<1)return 0;let d=a[0]>a[c],e=b=>a[d?c-b:b];if(a[0]===a[1]&&b<e(0))return+!!d;let f=0;for(;f<c-1&&b>=e(f+1);)f++;let g=(f+(0,l.f)(e(f),e(f+1),b))/c;return d?1-g:g}(d.offset,d.current))}}(c,d)}},notify:a=>b(f?c:a)}}(b,a,o(),d);if(e.add(f),!x.has(b)){let a=o(),c=()=>{var c=j.f.timestamp;for(let d in p)!function(a,b,c,d){let e=c[b],{length:f,position:g}=p[b],h=e.current,i=c.time,j=a[`scroll${g}`];e.current=!function(a,b){let c=a===document.scrollingElement,d=c&&document.body||a,e=q.get(d);e||q.set(d,e=getComputedStyle(d));let{writingMode:f,flexDirection:g}=e,h="x"===b!==/^[vs]/.test(f);return(h?"rtl"===e.direction!=("sideways-lr"===f):f.endsWith("rl"))!==(!c&&e.display.includes("flex")&&(h!==("c"===g[0])?g:e.flexWrap).endsWith("reverse"))}(a,b)?j:-j||0,e.containerLength=a[`client${f}`],e.targetLength=a[`scroll${f}`],e.scrollLength=e.targetLength-e.containerLength,e.offset.length=0,e.offset[0]=0,e.offset[1]=e.scrollLength,e.progress=(0,k.f)(0,1,(0,l.f)(0,e.scrollLength,e.current));let n=d-i;e.velocity=n>50?0:(0,m.f)(e.current-h,n)}(b,d,a,c);for(let b of(a.time=c,e))b.measure(a);i.y.preUpdate(d)},d=()=>{for(let b of e)b.notify(a)},f=()=>i.y.read(c);x.set(b,f);let g=B(b);window.addEventListener("resize",f),b!==document.documentElement&&y.set(b,(0,h.f)(b,f)),g.addEventListener("scroll",f),f()}if(c&&!A.has(b)){let a=x.get(b),c={width:b.scrollWidth,height:b.scrollHeight},d=i.y.read(()=>{let d=b.scrollWidth,e=b.scrollHeight;(c.width!==d||c.height!==e)&&(a(),c.width=d,c.height=e)},!0);A.set(b,d)}let n=x.get(b);return i.y.read(n,!1,!0),()=>{(0,i.Y)(n);let a=z.get(b);if(!a||(a.delete(f),a.size))return;z.delete(b);let c=x.get(b);x.delete(b),c&&(B(b).removeEventListener("scroll",c),y.get(b)?.(),window.removeEventListener("resize",c));let d=A.get(b);d&&((0,i.Y)(d),A.delete(b))}}let D=new Map,E=a=>{if(/v/u.test(a))return[];let b=u(a,0,0,0);return[u(a,0,1,0)-b,b-u(a,1,0,0),b]},F=([a,b,c])=>!c&&(0===b||1===b)&&`${b?"entry":"exit"}-crossing ${100*a}%`;function G(a=v){if(2!==a.length)return;let[b,c]=a.map(E),d=[F(b),F(c)],e=c[0]-b[0],f=b[1]-c[1];if(d[0]&&d[1]&&(e||f))return{points:d,a:e,b:f,cover:!b[0]&&1===e&&1===f}}function H(a,{axis:b="y",source:d,container:e=document.scrollingElement,...i}={}){if(!e)return g.f;let j={axis:b,container:d||e,...i};if("function"==typeof a){let c=(0,f.h)(a);return(0,f.q)(C(a=>c(a[b].progress,a),j))}return(0,f.q)(function(a,b){let d,{target:e,container:f,axis:g}=b,i=e&&G(b.offset),j=!("u"<typeof window)&&(e?(0,c.G)():(0,c.a)())&&(e?!!i:!b.offset),k=new Map,l=new Set,m=!1,n=(a,b)=>{let[c,d]=i.points;b.effect.updateTiming({direction:m?"normal"===a?"reverse":"alternate-reverse":a}),Object.assign(b,{rangeStart:m?d:c,rangeEnd:m?c:d}),b.play()},o=[a.attachTimeline({get timeline(){return j?function({container:a,target:b,axis:c}){let d=D.get(a);d||(d=new Map,D.set(a,d));let e=b??"self",f=d.get(e);return f||(f={},d.set(e,f)),f[c]||(f[c]=b?new ViewTimeline({subject:b,axis:c}):new ScrollTimeline({source:a,axis:c}))}(b):void 0},onAttach:i&&(a=>{let b=a.effect.getTiming().direction;k.set(a,b),n(b,a)}),observe:a=>(a.pause(),l.add(a),d||(d=C(a=>{l.forEach(b=>{b.time=b.iterationDuration*a[g].progress})},b)),()=>l.delete(a))})];if(j&&i){let{a,b}=i,c="y"===g?"clientHeight":"clientWidth",d=()=>{m!==(m=a*e[c]+b*f[c]<0)&&k.forEach(n)};d(),a*b<0&&o.push((0,h.f)(d),(0,h.f)([e,f],d))}return()=>{o.forEach(a=>a()),d?.()}}(a,j))}var I=a.i(962883),J=a.i(40005);let K=()=>({scrollX:(0,d.o)(0),scrollY:(0,d.o)(0),scrollXProgress:(0,d.o)(0),scrollYProgress:(0,d.o)(0),scrollXLength:(0,d.o)(0),scrollYLength:(0,d.o)(0)}),L=a=>!!a&&!a.current;function M(a,c,d,e){return{factory:f=>{let g,h=()=>{L(d)||L(e)?b.t.read(h):g=H(f,{...c,axis:a,container:d?.current||void 0,target:e?.current||void 0})};return b.t.read(h),()=>{(0,b.w)(h),g?.()}},times:[0,1],keyframes:[0,1],ease:a=>a,duration:1}}a.s(["f",0,function({container:a,target:d,...f}={}){var g;let h=(0,I.f)(K);g=f.offset,!("u"<typeof window)&&(d?(0,c.G)()&&!!G(g):(0,c.a)()&&!g)&&(h.scrollXProgress.accelerate=M("x",f,a,d),h.scrollYProgress.accelerate=M("y",f,a,d));let i=(0,e.useRef)(null),j=(0,e.useRef)(!1),k=(0,e.useCallback)(()=>(i.current=H((a,{x:b,y:c})=>{h.scrollX.set(b.current),h.scrollXProgress.set(b.progress),h.scrollXLength.set(b.scrollLength),h.scrollY.set(c.current),h.scrollYProgress.set(c.progress),h.scrollYLength.set(c.scrollLength)},{...f,container:a?.current||void 0,target:d?.current||void 0}),()=>{i.current?.()}),[a,d,JSON.stringify(f.offset)]);return(0,J.f)(()=>{if(j.current=!1,!(L(a)||L(d)))return k();j.current=!0},[k]),(0,e.useEffect)(()=>{let c;if(!j.current)return;let e=()=>{let b=L(a),e=L(d);b||e||(c=k())};return b.t.read(e),()=>{(0,b.w)(e),c?.()}},[k]),h}],235764)},501361,a=>{var b=a.i(441438);a.s(["f",0,function(...a){let c=!Array.isArray(a[0]),d=c?0:-1,e=a[0+d],f=a[1+d],g=a[2+d],h=a[3+d],i=(0,b.f)(f,g,h);return c?i(e):i}])}]})(),939011,(a,b,c)=>{Prism.languages.go=Prism.languages.extend("clike",{string:{pattern:/(^|[^\\])"(?:\\.|[^"\\\r\n])*"|`[^`]*`/,lookbehind:!0,greedy:!0},keyword:/\b(?:break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go(?:to)?|if|import|interface|map|package|range|return|select|struct|switch|type|var)\b/,boolean:/\b(?:_|false|iota|nil|true)\b/,number:[/\b0(?:b[01_]+|o[0-7_]+)i?\b/i,/\b0x(?:[a-f\d_]+(?:\.[a-f\d_]*)?|\.[a-f\d_]+)(?:p[+-]?\d+(?:_\d+)*)?i?(?!\w)/i,/(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?[\d_]+)?i?(?!\w)/i],operator:/[*\/%^!=]=?|\+[=+]?|-[=-]?|\|[=|]?|&(?:=|&|\^=?)?|>(?:>=?|=)?|<(?:<=?|=|-)?|:=|\.\.\./,builtin:/\b(?:append|bool|byte|cap|close|complex|complex(?:64|128)|copy|delete|error|float(?:32|64)|u?int(?:8|16|32|64)?|imag|len|make|new|panic|print(?:ln)?|real|recover|rune|string|uintptr)\b/}),Prism.languages.insertBefore("go","string",{char:{pattern:/'(?:\\.|[^'\\\r\n]){0,10}'/,greedy:!0}}),delete Prism.languages.go["class-name"]}]);

//# sourceMappingURL=3gyybz4uh5j5f.js.map