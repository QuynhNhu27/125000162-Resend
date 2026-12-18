(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,494195,a=>{var b=a.i(153557),c=a.i(378571),d=a.i(113457);a.s(["f",0,({term:a,explanation:e,className:f})=>(0,b.jsx)(d.Tooltip,{delay:100,content:e,className:(0,c.f)("cursor-help appearance-none border-0 bg-transparent p-0 text-inherit underline decoration-dotted underline-offset-2",f),children:a})])},823664,a=>{var b=a.i(153557),c=a.i(930276);function d(a){return new Intl.DateTimeFormat("en-US",{timeZone:a,hour:"numeric",minute:"2-digit",hour12:!0}).format(new Date).toLowerCase()}a.s(["HumanLocalTime",0,function({timezone:a}){let[e,f]=c.useState(d(a));return c.useEffect(()=>{let b=setTimeout(()=>{f(d(a))},1e3);return()=>{clearTimeout(b)}},[e,a]),(0,b.jsxs)("span",{children:[e," (local time)"]})}])},512277,a=>{var b=a.i(153557),c=a.i(448931),d=a.i(621468),e=a.i(551265),f=a.i(550353),g=a.i(773452),h=a.i(213555),i=a.i(461752),j=a.i(174506),k=a.i(62545),l=a.i(405086),m=a.i(930276),n=a.i(499269),o=a.i(378571),p=a.i(337548),q=a.i(914313),r=a.i(667603),s=a.i(839029),t=a.i(823664);let u="relative flex w-full items-center justify-start gap-1.5",v=({href:a,icon:c,label:d})=>(0,b.jsxs)("div",{className:u,children:[c,(0,b.jsx)("a",{href:`https://${a}`,target:"_blank",rel:"noopener noreferrer",className:"transition-colors duration-200 ease-in-out hover:text-slate-12 focus:text-slate-12",onClick:a=>{a.stopPropagation()},children:d})]});a.s(["HumanHoverCard",0,({showAvatar:a=!0,showName:w=!1,className:x,id:y,avatar:z,name:A,title:B,location:C,github:D,timezone:E,clubs:F})=>{let G=(0,l.useRouter)(),[H,I]=m.useState(!1),J=F?.map(a=>n.z.find(b=>b.id===a)).filter(a=>!!a)??[],K=(0,b.jsxs)(k.default,{href:`/humans/${y}`,onClick:a=>{a.stopPropagation()},className:(0,o.f)("group/avatar relative inline-flex items-center justify-center gap-1.5 bg-transparent text-sm font-medium text-inherit md:gap-2","transition-colors duration-200 ease-in-out hover:text-slate-12 focus:text-slate-12 cursor-pointer",x),children:[a&&(0,b.jsxs)(s.f.Root,{className:"h-[24px] w-[24px] shrink-0",children:[(0,b.jsx)(s.f.Image,{src:z,alt:A}),(0,b.jsx)(s.f.Fallback,{children:A})]}),w&&(0,b.jsx)("span",{children:A})]});return(0,b.jsxs)(c.f.Root,{open:H,onOpenChange:a=>I(a),children:[(0,b.jsx)(d.f.Trigger,{render:K}),(0,b.jsx)(h.f,{children:H&&(0,b.jsx)(e.f.Portal,{children:(0,b.jsx)(f.f.Positioner,{side:"top",sideOffset:16,children:(0,b.jsxs)(g.f.Popup,{className:(0,o.f)("relative z-[100] flex max-w-72 min-w-56 items-center justify-center overflow-hidden","group/avatar-content rounded-xl border border-slate-5 bg-background p-0 text-slate-11 shadow-lg","transition-all transition-discrete duration-300 ease-[cubic-bezier(.075,.82,.165,1)]","hover:border-slate-6 focus:border-slate-6 focus-within:border-slate-6","group-focus-within/avatar:border-slate-6 group-hover/avatar:border-slate-6 group-focus/avatar:border-slate-6"),render:(0,b.jsx)(i.f.div,{initial:{opacity:0,y:24,scale:.96},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:18,scale:.96},transition:{duration:.3,ease:[.165,.84,.44,1]}}),children:[(0,b.jsx)("div",{className:"absolute -top-[.0375rem] right-0 h-px w-full hidden dark:block bg-[linear-gradient(90deg,#38BDF800_0%,#38BDF800_0%,#E8E8E833_36%,#8F8F8FAB_66%,#EC489900_96%)]"}),(0,b.jsxs)("div",{className:"w-full flex flex-col",children:[(0,b.jsxs)("div",{className:"flex w-full items-start justify-start gap-3 p-4 pr-5 pb-2",children:[(0,b.jsxs)(s.f.Root,{className:"h-[40px] w-[40px] shrink-0",children:[(0,b.jsx)(s.f.Image,{src:z,alt:A}),(0,b.jsx)(s.f.Fallback,{children:A})]}),(0,b.jsx)("div",{className:"flex flex-1 flex-col gap-1.5",children:(0,b.jsxs)("div",{className:"flex flex-col gap-0.5",children:[(0,b.jsx)("p",{className:"text-base font-semibold tracking-tight text-slate-12",children:A}),(0,b.jsx)("p",{className:"mb-3 font-semibold text-xs",children:B})]})})]}),(0,b.jsxs)("div",{className:"flex flex-col gap-1.5 border-t border-slate-3 p-4 text-xs",children:[(0,b.jsxs)("p",{className:u,children:[(0,b.jsx)(r.f,{size:16}),C]}),(0,b.jsxs)("p",{className:u,children:[(0,b.jsx)(q.f,{size:16}),(0,b.jsx)(t.HumanLocalTime,{timezone:E})]}),D&&(0,b.jsx)(v,{icon:(0,b.jsx)("div",{className:"relative flex h-4 w-4 overflow-hidden",children:(0,b.jsx)("span",{className:"absolute -inset-10 flex",children:(0,b.jsx)(p.f,{size:22,className:"m-auto"})})}),href:`github.com/${D}`,label:D}),J.length>0&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("hr",{className:"my-1.5 h-px w-full border-none bg-slate-3"}),(0,b.jsx)("div",{className:"flex w-full items-center justify-start gap-1.5",children:J.map(a=>(0,b.jsxs)(k.default,{href:`/clubs/${a.id}`,onClick:a=>{a.stopPropagation()},title:`${a.title} Club`,className:"relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-slate-3 p-1 transition-colors duration-200 ease-linear hover:bg-slate-4",children:[(0,b.jsxs)("span",{className:"sr-only",children:[a.title," Club"]}),(0,b.jsx)(j.default,{src:a.badge,alt:a.title,width:24,height:24,className:"relative h-full w-full object-contain object-center"})]},a.id))})]})]}),(0,b.jsx)("button",{type:"button",onClick:a=>{a.stopPropagation(),G.push(`/humans/${y}`)},className:(0,o.f)("relative flex w-full items-center justify-center border-t px-3 py-2.5 text-xs font-medium","border-slate-4 text-slate-11 bg-slate-2 ring-transparent outline-hidden","hover:bg-slate-3 hover:text-slate-12 focus:bg-slate-3 focus:text-slate-12 transition-colors duration-200 ease-[cubic-bezier(.77,0,.175,1)]"),children:(0,b.jsx)("span",{children:"See more"})})]})]})})})})]})}])},382753,a=>{var b=a.i(153557),c=a.i(378571),d=a.i(737048);let e=({className:a})=>(0,b.jsx)("span",{"aria-hidden":!0,className:(0,c.f)("relative -top-px block size-2 transition-colors duration-150",a)});a.s(["H",0,e,"P",0,({selected:a,onClick:f,children:g})=>(0,b.jsxs)("button",{"aria-pressed":a,className:"group flex cursor-pointer items-center gap-1.5 p-0 outline-none",onClick:f,tabIndex:-1,type:"button",children:[(0,b.jsx)(e,{className:a?"bg-slate-12":"bg-slate-6 group-hover:bg-slate-8"}),(0,b.jsx)(d.H,{className:(0,c.f)("transition-colors duration-150",a?"text-slate-12":"text-slate-8 group-hover:text-slate-11"),children:g})]}),"Q",0,({children:a,className:d,style:e})=>(0,b.jsx)("span",{"aria-hidden":!0,className:(0,c.f)("pointer-events-none absolute z-10 -translate-x-1/2 whitespace-pre border border-slate-6 bg-black px-2 py-1 font-mono text-[11px] uppercase leading-4 text-slate-12",d),style:e,children:a}),"q",0,(a,b)=>({onBlur:()=>a(null),onFocus:()=>a(b),onMouseEnter:()=>a(b),onMouseLeave:()=>a(null)})])},737048,a=>{var b=a.i(153557),c=a.i(685718),d=a.i(660037),e=a.i(378571),f=a.i(551561),g=a.i(367837),h=a.i(550643);let i=({paragraphs:a})=>(0,b.jsx)("div",{className:"flex w-full max-w-[604px] flex-col gap-5",children:a.map(a=>(0,b.jsx)(h.f,{as:"p",size:"3",children:(0,b.jsx)(c.f,{allowedElements:["p","strong"],components:{p:({children:a})=>a,strong:({children:a})=>(0,b.jsx)("strong",{className:"font-medium text-slate-12",children:a})},unwrapDisallowed:!0,children:a.trimStart()})},a))}),j=({children:a})=>(0,b.jsx)("div",{className:"-mx-6 my-6 w-[calc(100%+3rem)] [contain-intrinsic-size:auto_650px] [content-visibility:auto] md:mx-0 md:my-10 md:w-full",children:a});a.s(["A",0,"/static/product-pages/forge","H",0,({children:a,className:c,style:d})=>(0,b.jsx)("p",{className:(0,e.f)("forge-label text-slate-12",c),style:d,children:a}),"M",0,j,"Z",0,({title:a,intro:c,outro:h,illustration:k,children:l,className:m})=>(0,b.jsxs)(g.Z,{id:a?(0,f.f)(a):void 0,className:(0,e.f)("flex w-full scroll-mt-16 flex-col items-center px-0",m),children:[a?(0,b.jsx)(d.F,{align:"center",className:"mb-6 md:mb-10",children:(0,b.jsx)(d.a,{className:"max-w-[604px] whitespace-pre-line text-balance",size:"3",children:a})}):null,(0,b.jsx)(i,{paragraphs:c}),k?(0,b.jsx)(j,{children:k}):null,h?(0,b.jsx)(i,{paragraphs:h}):null,l]}),"e",0,({number:a,spammer:c=!1,numberAlign:d="right",className:f,...g})=>(0,b.jsxs)("div",{className:(0,e.f)("relative flex flex-1 flex-col justify-between border p-3 font-mono text-xs uppercase leading-4",c?"border-forge-red-solid bg-forge-red-solid/5":"border-forge-green-solid bg-forge-green-solid/5",f),...g,children:[(0,b.jsx)("span",{className:c?"text-forge-red-solid":"text-[#f0f0f0]",children:c?"Spammer":"Tenant"}),(0,b.jsx)("span",{className:(0,e.f)(c?"text-forge-red-solid":"text-forge-ink-muted","right"===d&&"text-right"),children:a}),c?(0,b.jsxs)("svg",{"aria-hidden":"true",className:"absolute inset-0 size-full stroke-forge-red-solid",preserveAspectRatio:"none",viewBox:"0 0 100 100",children:[(0,b.jsx)("line",{vectorEffect:"non-scaling-stroke",x1:0,x2:100,y1:0,y2:100}),(0,b.jsx)("line",{vectorEffect:"non-scaling-stroke",x1:100,x2:0,y1:0,y2:100})]}):null]}),"i",0,i,"x",0,({heights:a,className:c})=>(0,b.jsx)("div",{className:(0,e.f)("flex w-full items-end gap-[2px]",c),style:{"--forge-bar-count":a.length},children:a.map((a,c)=>(0,b.jsx)("div",{className:"min-w-px flex-1 bg-current",style:{height:a,"--forge-bar":c}},c))})])},919496,a=>{var b=a.i(153557),c=a.i(930276),d=a.i(378571),e=a.i(232610),f=a.i(382753),g=a.i(737048);a.s(["ForgeEngineLegend",0,()=>(0,b.jsxs)("div",{"aria-hidden":!0,className:"flex items-center gap-5",children:[(0,b.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,b.jsx)(f.H,{className:"bg-slate-6"}),(0,b.jsx)(g.H,{className:"text-slate-8",children:"Legacy"})]}),(0,b.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,b.jsx)(f.H,{className:"bg-forge-green/60"}),(0,b.jsx)(g.H,{className:"text-slate-8",children:"Forge"})]})]}),"ForgeSpeedComparison",0,({rows:a,legend:h,aside:i,className:j})=>{let[k,l]=(0,c.useState)("p50"),m=a=>Math.min(a,e.s),n=Math.max(...a.flatMap(a=>[m(a.percentiles[k].legacy),m(a.percentiles[k].forge)])),o=a=>`max(2px, calc((100% - 56px) * ${m(a)/n}))`;return(0,b.jsxs)("div",{className:j,children:[(0,b.jsxs)("div",{className:"flex flex-wrap items-start justify-between gap-x-6 gap-y-5",children:[h,(0,b.jsx)("div",{className:"flex items-center gap-3",children:e.w.map(a=>(0,b.jsx)(f.P,{onClick:()=>l(a),selected:a===k,children:a},a))}),(0,b.jsx)("div",{className:"basis-full forge-mid:basis-auto",children:i})]}),(0,b.jsx)("figure",{"aria-label":`Time to delivered, old sending engine versus Forge, ${k}`,className:"m-0 mt-8 flex flex-col gap-6 forge-wide:mt-10 forge-wide:gap-[39.5px]",children:a.map(a=>{let c=a.percentiles[k];return(0,b.jsxs)("div",{className:"grid grid-cols-[1fr_auto] items-start gap-y-2 forge-wide:h-[26px] forge-wide:grid-cols-[120px_1fr_96px] forge-wide:gap-y-0",children:[(0,b.jsx)(g.H,{children:a.name}),(0,b.jsxs)("div",{className:"order-3 col-span-2 flex flex-col forge-wide:order-none forge-wide:col-span-1",style:{gap:6},children:[(0,b.jsxs)("div",{className:"flex items-center gap-2",children:[(0,b.jsx)("span",{"aria-hidden":!0,className:"block shrink-0 bg-slate-6 transition-[width] duration-300",style:{height:10,width:o(c.legacy)}}),(0,b.jsx)(g.H,{className:"text-slate-8",children:c.legacyLabel})]}),(0,b.jsxs)("div",{className:"flex items-center gap-2",children:[(0,b.jsx)("span",{"aria-hidden":!0,className:"block shrink-0 bg-forge-green/60 transition-[width] duration-300",style:{height:10,width:o(c.forge)}}),(0,b.jsx)(g.H,{className:"text-forge-green/60",children:c.forgeLabel})]})]}),(0,b.jsx)(g.H,{className:(0,d.f)("order-2 text-right forge-wide:order-none",c.delta.endsWith("faster")?"text-slate-12":"text-slate-8"),children:c.delta})]},a.id)})})]})}])},290104,a=>{var b=a.i(153557),c=a.i(930276),d=a.i(378571),e=a.i(382753),f=a.i(737048);let g=4,h=({share:a,active:c,height:e=g})=>(0,b.jsx)("span",{"aria-hidden":!0,className:"block w-full bg-slate-6",style:{height:e},children:(0,b.jsx)("span",{className:(0,d.f)("block h-full transition-colors duration-150",c?"bg-forge-green/60":"bg-slate-8"),style:{width:`${Math.max(1,100*a)}%`}})});a.s(["ForgeWithin",0,({thresholds:a,className:g})=>{let[i,j]=(0,c.useState)(null);return(0,b.jsx)("figure",{"aria-label":"Share of Forge deliveries accepted within each threshold",className:(0,d.f)("m-0",g),children:a.map((a,c)=>{let g=i===c;return(0,b.jsxs)("button",{"aria-label":`Under ${a.label}: ${a.shareLabel}`,className:(0,d.f)("flex min-w-0 cursor-default flex-col items-stretch gap-3 p-0 text-left outline-none transition-opacity duration-150",null!==i&&!g&&"opacity-50"),...(0,e.q)(j,c),tabIndex:-1,type:"button",children:[(0,b.jsxs)(f.H,{className:"text-slate-8",children:["Under"," ",(0,b.jsx)("span",{className:(0,d.f)("transition-colors duration-150",g?"text-forge-green/60":"text-slate-12"),children:a.label})]}),(0,b.jsx)("span",{className:(0,d.f)("font-mono text-[30px] leading-none tracking-tight transition-colors duration-150 forge-mid:text-[36px]",g?"text-forge-green/60":"text-slate-12"),children:a.shareLabel}),(0,b.jsx)(h,{active:g,share:a.share}),(0,b.jsx)("span",{className:"flex flex-col gap-2",children:a.providers.map(a=>(0,b.jsxs)("span",{className:"flex flex-col gap-1",children:[(0,b.jsxs)(f.H,{className:"flex justify-between",children:[(0,b.jsx)("span",{className:"text-slate-8",children:a.name}),(0,b.jsx)("span",{className:(0,d.f)("transition-colors duration-150",g?"text-forge-green/60":"text-slate-11"),children:a.shareLabel})]}),(0,b.jsx)(h,{active:g,height:2,share:a.share})]},a.id))}),(0,b.jsxs)(f.H,{className:(0,d.f)("mt-1.5 flex flex-wrap justify-between gap-x-3 border px-2.5 py-1.5 text-slate-8 transition-colors duration-150",g?"border-slate-8":"border-slate-6"),children:[(0,b.jsx)("span",{children:"Legacy"}),(0,b.jsxs)("span",{className:"flex gap-3",children:[(0,b.jsx)("span",{className:"text-slate-11",children:a.legacyLabel}),(0,b.jsx)("span",{className:(0,d.f)("transition-colors duration-150",g?"text-forge-green/85":"text-forge-green/60"),children:a.gapLabel})]})]})]},a.seconds)})})}])},660037,864209,a=>{var b=a.i(153557),c=a.i(378571);let d=({children:a,className:d})=>(0,b.jsx)("span",{className:(0,c.f)("effect-font-gradient flex items-center justify-center gap-2 [&>svg]:w-[18px] [&>svg]:text-gray-11 [&>svg]:[-webkit-text-fill-color:currentColor]",d),children:a});a.s(["f",0,d],864209);var e=a.i(448861),f=a.i(367837);a.s(["F",0,({align:a="left",children:d,className:e})=>(0,b.jsx)("div",{className:(0,c.f)("flex flex-col mb-8 md:mb-16",{"text-center items-center justify-center":"center"===a},e),children:d}),"Z",0,({align:a="left",children:e,className:f})=>(0,b.jsx)(d,{className:(0,c.f)("mb-6",`${"left"===a&&"self-start"}`,f),children:e}),"a",0,({children:a,className:d,size:f="4"})=>(0,b.jsx)(e.f,{as:"h2",className:(0,c.f)("mb-2 effect-font-hero relative leading-none",d),color:"gradient",size:f,children:a}),"u",0,({children:a,className:d})=>(0,b.jsx)(f.u,{className:(0,c.f)(d),children:a})],660037)},232610,a=>{function b(a){let b=a/1e3;return b>=3600?`${(b/3600).toFixed(1)}h`:b>=60?`${Math.round(b/60)}min`:b>=10?`${Math.round(b)}s`:`${b.toFixed(1)}s`}new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",hour:"2-digit",hour12:!1,timeZone:"UTC"});let c=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"UTC"}),a.s(["B",0,b,"E",0,["google","yahoo","outlook","apple"],"O",0,function(a){return a>=36e5?">1h":b(a)},"U",0,function(a){return a.live?`the last ${a.windowDays} days`:`the ${a.windowDays} days ending ${c.format(new Date(a.acceptanceSeries.at(-1)?.timestamp??0))}`},"b",0,[{band:"bright",minimum:.99,label:"≥ 99%"},{band:"dim",minimum:.98,label:"98 – 99%"},{band:"low",minimum:0,label:"< 98%"}],"f",0,["p50","p90","p99"],"i",0,{google:"Google",yahoo:"Yahoo",outlook:"Outlook",apple:"Apple"},"s",0,36e5,"w",0,["p50","p90","p99"]])},337548,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{d:"M12 4C7.58267 4 4 7.67255 4 12.2022C4 15.8263 6.292 18.9007 9.47133 19.9855C9.87067 20.0614 10 19.8071 10 19.5911V18.0641C7.77467 18.5603 7.31133 17.0962 7.31133 17.0962C6.94733 16.1482 6.42267 15.896 6.42267 15.896C5.69667 15.3868 6.478 15.3977 6.478 15.3977C7.28133 15.4551 7.704 16.2432 7.704 16.2432C8.41733 17.4968 9.57533 17.1345 10.032 16.9247C10.1033 16.395 10.3107 16.0327 10.54 15.8283C8.76333 15.6198 6.89533 14.9165 6.89533 11.7744C6.89533 10.8783 7.208 10.1469 7.71933 9.57274C7.63667 9.36563 7.36267 8.53106 7.79733 7.40188C7.79733 7.40188 8.46933 7.18179 9.998 8.24261C10.636 8.06079 11.32 7.96989 12 7.96647C12.68 7.96989 13.3647 8.06079 14.004 8.24261C15.5313 7.18179 16.202 7.40188 16.202 7.40188C16.6373 8.53174 16.3633 9.36632 16.2807 9.57274C16.794 10.1469 17.104 10.8789 17.104 11.7744C17.104 14.9247 15.2327 15.6185 13.4513 15.8215C13.738 16.0758 14 16.5747 14 17.3403V19.5911C14 19.8091 14.128 20.0655 14.534 19.9848C17.7107 18.8987 20 15.8249 20 12.2022C20 7.67255 16.418 4 12 4Z",fill:"currentColor"})})])},914313,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M12.001 2c5.522 0 10 4.477 10 10s-4.478 10-10 10-10-4.477-10-10 4.477-10 10-10m0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 7a1 1 0 0 1 1 1v3.227a.5.5 0 0 0 .21.407l2.871 2.053a1 1 0 1 1-1.162 1.627l-3.291-2.351a1.5 1.5 0 0 1-.628-1.22V8a1 1 0 0 1 1-1"})})])},667603,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M12 2c.34 0 .546.366.425.685a6.4 6.4 0 0 0-.338 1.249C12.08 3.974 12.042 4 12 4c-.215 0-.949.226-1.747 1.823-.585 1.17-1.028 2.78-1.188 4.65a.49.49 0 0 0 .492.527h3.9c.324 0 .626.159.824.415.445.574.893 1.05 1.284 1.42l.043.041.046.04.134.115.043.037.045.036q.189.147.389.27c.374.23.636.632.582 1.068a16 16 0 0 1-.79 3.396c-.162.452.302.888.688.602a8 8 0 0 0 2.898-4.083c.103-.336.356-.605.674-.755q.425-.2.807-.498l.045-.036.043-.037.134-.115.046-.04.044-.041c.2-.19.534-.047.505.227C21.411 18.087 17.164 22 12 22 6.477 22 2 17.523 2 12S6.477 2 12 2M9.557 13a.49.49 0 0 0-.492.527c.16 1.87.603 3.48 1.188 4.65C11.05 19.774 11.785 20 12 20s.949-.226 1.747-1.823c.585-1.17 1.028-2.78 1.188-4.65a.49.49 0 0 0-.492-.527zM4.63 13c-.3 0-.535.264-.477.559a8 8 0 0 0 3.1 4.88c.387.286.85-.15.687-.602-.455-1.265-.768-2.75-.887-4.362A.51.51 0 0 0 6.549 13zM18.5 1a4 4 0 0 1 4 4c0 2.854-1.61 4.904-2.786 6.022l-.134.115a1.73 1.73 0 0 1-2.16 0l-.134-.116C16.11 9.904 14.5 7.855 14.5 5a4 4 0 0 1 4-4M7.941 6.162c.163-.452-.3-.888-.687-.602a8 8 0 0 0-3.1 4.881.474.474 0 0 0 .477.559h1.918a.51.51 0 0 0 .505-.475c.119-1.611.431-3.098.887-4.363M18.5 3a2 2 0 0 0-2 2c0 1.953 1.044 3.454 2 4.411.956-.957 2-2.458 2-4.411a2 2 0 0 0-2-2m0 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2"})})])},108726,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M13.5 20a1 1 0 1 1 0 2h-3a1 1 0 1 1 0-2zM12 2a7 7 0 0 1 4.594 12.28c-.403.35-.594.738-.594 1.069v.151a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3v-.151c0-.331-.191-.718-.594-1.069A7 7 0 0 1 12 2m0 2a5 5 0 0 0-3.28 8.772c.674.586 1.28 1.48 1.28 2.577v.151a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-.151c0-1.097.606-1.99 1.28-2.578A5 5 0 0 0 12 4"})})])},253433,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M6.343 9.585a1 1 0 0 1 .707 1.708l-1.414 1.414a4 4 0 1 0 5.656 5.656l1.414-1.414a1.001 1.001 0 0 1 1.415 1.414l-1.415 1.414a6 6 0 1 1-8.485-8.484l1.415-1.415c.187-.187.442-.293.707-.293m8.486-1.414a1 1 0 0 1 .707 1.707L9.88 15.535a1 1 0 0 1-1.414-1.414l5.657-5.657a1 1 0 0 1 .707-.293m.707-5.707a6 6 0 0 1 4.242 10.243l-1.414 1.414a1 1 0 0 1-1.414-1.414l1.414-1.414a4 4 0 0 0 0-5.657 4 4 0 0 0-5.657 0L11.293 7.05a1 1 0 0 1-1.414-1.414l1.414-1.414a6 6 0 0 1 4.243-1.758"})})])},401842,a=>{var b=a.i(153557),c=a.i(347692);a.s(["f",0,a=>(0,b.jsx)(c.f,{...a,children:(0,b.jsx)("path",{fill:"currentColor",d:"M12.054 2.015a3 3 0 0 1 1.825.864L19.12 8.12a3 3 0 0 1 .88 2.122V19a3 3 0 0 1-3 3H7l-.154-.004A3 3 0 0 1 4 19V5a3 3 0 0 1 3-3h4.758zM7 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-8.758a1 1 0 0 0-.293-.707l-5.242-5.242A1 1 0 0 0 11.758 4z"})})])},788850,a=>{var b=a.i(487028);let c="re_xxxxxxxxx",d="onboarding@resend.dev",e="delivered@resend.dev",f="Hello World",g="<strong>it works!</strong>";b.f;let h=`# Add these attributes to your settings.py file:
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
--highlight-end`;b.f,b.f,a.s(["A",0,N,"C",0,E,"D",0,O,"E",0,F,"G",0,z,"I",0,R,"K",0,k,"L",0,n,"M",0,i,"N",0,Q,"O",0,L,"P",0,K,"Q",0,A,"R",0,"/add-plugin resend","S",0,C,"T",0,w,"W",0,"copilot plugin install resend/resend-skills","X",0,G,"_",0,J,"a",0,S,"d",0,h,"e",0,m,"f",0,p,"h",0,q,"i",0,r,"j",0,I,"k",0,u,"l",0,H,"m",0,M,"n",0,s,"o",0,v,"p",0,P,"q",0,x,"s",0,y,"t",0,o,"u",0,t,"v",0,j,"w",0,"hermes plugins install resend/resend-skills --enable","x",0,l,"y",0,D,"z",0,B])},487028,a=>{a.s(["f",0,"github.com/resend/resend-go/v4"])},551561,a=>{a.s(["f",0,a=>a.toLowerCase().trim().replace(/\s+/g,"-").replace(/[^\w-]+/g,"").replace(/--+/g,"-")])},769950,a=>{let b=["bash","markup","tsx","typescript","javascript","ruby","php","python","go","java","rust","elixir","plaintext"];a.s(["f",0,a=>b.includes(a)?a:"javascript"])},839029,a=>{var b=a.i(153557),c=a.i(490054),d=a.i(767174),e=a.i(251969),f=a.i(378571);a.s(["f",0,{Root:function({children:a,className:d,...e}){return(0,b.jsx)(c.f.Root,{...e,className:(0,f.f)("relative inline-flex shrink-0 overflow-hidden rounded-full",d),children:a})},Fallback:function({children:a,className:c,delayMs:e=0,...g}){let h="string"==typeof a?a.charAt(0):a?.toString().charAt(0),i=h&&0!==h.length?h:"#";return(0,b.jsx)(d.f.Fallback,{...g,className:(0,f.f)("flex h-full w-full items-center justify-center rounded-full bg-slate-3 text-slate-11 font-medium uppercase",c),delay:e,children:(0,b.jsx)("span",{children:i})})},Image:function({className:a,src:c,alt:d,...g}){return c?(0,b.jsx)(e.f.Image,{src:c,alt:d,className:(0,f.f)("h-full w-full object-cover object-center",a),...g}):null}}])},448861,a=>{var b=a.i(153557),c=a.i(294237),d=a.i(378571);let e=(0,c.f)("font-display effect-font-styling",{variants:{size:{1:"text-base tracking-tighter",2:"text-xl leading-[130%]",3:"text-[2.25rem] tracking-tighter leading-[130%]",4:"text-[3rem] md:text-[3.5rem] tracking-tighter leading-[120%]",5:"font-domaine text-[4rem] md:text-[4.8rem] tracking-[-0.01em] leading-[100%]",6:"font-domaine text-[4rem] md:text-[6rem] tracking-[-0.01em] leading-[100%]"},color:{white:"text-slate-12",gradient:"effect-font-gradient"}},defaultVariants:{size:"4",color:"white"}});a.s(["f",0,({as:a="h2",size:c,className:f,color:g,children:h,...i})=>(0,b.jsx)(a,{className:(0,d.f)(e({color:g,size:c,className:f})),...i,children:h})])},367837,a=>{var b=a.i(153557),c=a.i(378571),d=a.i(448861),e=a.i(550643);a.s(["Z",0,({children:a,className:d,...e})=>(0,b.jsx)("section",{...e,className:(0,c.f)("mx-auto px-6 py-12 sm:py-24",d),children:a}),"n",0,({children:a,className:e,as:f="h2"})=>(0,b.jsx)(d.f,{as:f,className:(0,c.f)("mb-2",e),color:"gradient",children:a}),"u",0,({children:a,className:d})=>(0,b.jsx)(e.f,{as:"p",className:(0,c.f)("text-balance",d),size:"3",children:a})])},901599,a=>{var b=a.i(153557),c=a.i(930276),d=a.i(378571);function e({children:a,className:c,...f}){return(0,b.jsx)("div",{className:(0,d.f)("absolute bottom-0 top-0 flex items-center gap-1 text-default z-10 data-[side=left]:left-2 data-[side=right]:right-1",c),...f,children:a})}function f({className:a,type:c="text",error:e,state:g,...h}){let i=e?"invalid":g;return(0,b.jsxs)("div",{className:"relative w-full",children:[(0,b.jsx)("div",{"aria-hidden":!0,className:(0,d.f)("pointer-events-none absolute z-50 -inset-[61px] rounded-[calc(1rem+61px)]","border-[60px] border-transparent p-[1px]","backdrop-blur-xl backdrop-brightness-200","[mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)]","[mask-clip:content-box,padding-box]","[mask-composite:exclude]","[-webkit-mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)]","[-webkit-mask-clip:content-box,padding-box]","[-webkit-mask-composite:xor]")}),(0,b.jsx)("input",{className:(0,d.f)("relative w-full select-none appearance-none transition ease-in-out duration-200 disabled:cursor-not-allowed disabled:opacity-70 disabled:text-default",'text-white border-[2px] border-white/5 backdrop-blur-[25px] bg-origin-border bg-[url("/static/texture-btn.png"),linear-gradient(104deg,rgba(253,253,253,0.05)_5%,rgba(240,240,228,0.1)_100%)]',"focus-visible:ring-1 focus-visible:ring-white/20 focus-visible:outline-hidden","h-12 rounded-2xl px-4","pl-[var(--text-field-left-slot-width,1rem)] pr-[var(--text-field-right-slot-width,1rem)]",'data-[state="invalid"]:bg-error data-[state="invalid"]:border-error data-[state="invalid"]:focus-visible:ring-error',a),type:c,"data-state":i,"aria-invalid":"invalid"===i,"aria-describedby":e&&h.id?`${h.id}-error`:void 0,...h})]})}let g=c.useLayoutEffect;a.s(["f",0,{Root:function({children:a,className:h,...i}){let j=null,k=null,l=null,m=c.useRef(null),n=c.useRef(null),o=c.useRef(null);return c.Children.forEach(a,a=>{if(c.isValidElement(a)){if(a.type===f){l=a;return}if(a.type===e){if(j||l){k=c.cloneElement(a,{"data-side":"right",ref:a=>o.current=a});return}j=c.cloneElement(a,{"data-side":"left",ref:a=>n.current=a})}}}),g(()=>{let a=()=>{let a=n.current?.offsetWidth??0,b=o.current?.offsetWidth??0;m.current?.style.setProperty("--text-field-left-slot-width",`${a+12}px`),m.current?.style.setProperty("--text-field-right-slot-width",`${b+12}px`)},b=new ResizeObserver(a),c=new MutationObserver(a);return n.current&&b.observe(n.current,{box:"border-box"}),o.current&&b.observe(o.current,{box:"border-box"}),m.current&&c.observe(m.current,{childList:!0}),()=>{b.disconnect(),c.disconnect()}},[]),(0,b.jsxs)("div",{ref:m,className:(0,d.f)(h,"relative"),...i,children:[j,l,k]})},Slot:e,Input:f}])},448931,621468,551265,550353,773452,a=>{var b=a.i(930276),c=a.i(271650),d=a.i(211315),e=a.i(566365),f=a.i(850256),g=a.i(554127);let h=b.createContext(void 0);function i(a){let c=b.useContext(h);if(void 0===c&&!a)throw Error((0,g.f)(50));return c}var j=a.i(646044),k=a.i(446842),l=a.i(827083),m=a.i(111217),n=a.i(395706),o=a.i(737327),p=a.i(880269);function q(a,b,c,d){return{left:a,top:b,right:c,bottom:d,x:a,y:b,width:c-a,height:d-b}}function r(a){let b,c=[],d=1/0,e=1/0,f=-1/0,g=-1/0;for(let h of Array.from(a).sort((a,b)=>a.top-b.top)){if(d=Math.min(d,h.left),e=Math.min(e,h.top),f=Math.max(f,h.right),g=Math.max(g,h.bottom),!b||h.top-b.top>b.height/2)c.push({left:h.left,top:h.top,right:h.right,bottom:h.bottom,width:h.width,height:h.height});else{let a=c[c.length-1];a.left=Math.min(a.left,h.left),a.right=Math.max(a.right,h.right),a.bottom=Math.max(a.bottom,h.bottom),a.width=a.right-a.left,a.height=a.bottom-a.top}b=h}return{lines:c,fallback:q(d,e,f,g)}}function s(a,b,c){return a.findIndex(a=>b>a.left-2&&b<a.right+2&&c>a.top-2&&c<a.bottom+2)}function t(a){return q(a.left,a.top,a.right,a.bottom)}function u(a,b,c,d){let e=function(a,b,c){let{lines:d}=r(a.getClientRects());if(d.length<2)return;let e=s(d,b,c);return{x:b,y:c,lineIndex:-1===e?void 0:e,element:a}}(b,c,d);return a.current=e,e}var v=a.i(148592);let w={...n.j,instantType:a=>a.instantType,adaptiveOrigin:a=>a.adaptiveOrigin,closeDelay:a=>a.closeDelay};class x extends l.f{constructor(a,c,d){var e;let f=new o.f;super(function(a,b,c,d=!1){return{...(0,n.i)(b,c,d),instantType:void 0,adaptiveOrigin:void 0,closeDelay:300,...a}}(a,f,c,d),(e=f,{popupRef:b.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e,inlineRectCoordsRef:{current:void 0}}),w)}setOpen=(a,b)=>{let{inlineRectCoordsRef:c}=this.context;(0,m.c)(this,a,b,{onBeforeDispatch(){let d=b.event;a&&b.reason===v.f.triggerHover&&b.trigger&&"clientX"in d&&"clientY"in d&&c.current?.element!==b.trigger&&u(c,b.trigger,d.clientX,d.clientY)}})}}var y=a.i(153557);function z(a){let{open:c,defaultOpen:e=!1,onOpenChange:f,onOpenChangeComplete:g,actionsRef:i,handle:l,triggerId:n,defaultTriggerId:o=null,children:p}=a,q=(0,m.$)((a,b)=>new x({open:e,openProp:c,activeTriggerId:o,triggerIdProp:n},a,b));q.useControlledProp("openProp",c),q.useControlledProp("triggerIdProp",n),q.useContextCallback("onOpenChange",f),q.useContextCallback("onOpenChangeComplete",g);let r=q.useState("open"),s=q.useState("activeTriggerId"),t=q.useState("mounted"),u=q.useState("payload");(0,m._)(q,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v}=(0,m.L)(r,q,()=>{q.context.inlineRectCoordsRef.current=void 0});(0,d.f)(()=>{r&&null==s&&q.set("payload",void 0)},[q,s,r]),b.useImperativeHandle(i,()=>({unmount:v,close:()=>q.setOpen(!1,(0,j.j)(k.f.imperativeAction))}),[v,q]);let w=r||t||null!=l;return(0,y.jsxs)(h.Provider,{value:q,children:[l&&(0,y.jsx)(m.d,{handle:l,store:q}),w&&(0,y.jsx)(A,{store:q}),"function"==typeof p?p({payload:u}):p]})}function A({store:a}){let b=a.useState("floatingRootContext"),c=(0,e.f)(b);return(0,m.y)(a,{activeTriggerProps:c.reference,inactiveTriggerProps:c.trigger,popupProps:c.floating}),null}let B=(0,c.U)(function(a){return i(!0)?(0,y.jsx)(z,{...a}):(0,y.jsx)(f.V,{children:(0,y.jsx)(z,{...a})})}),C=b.createContext(void 0);var D=a.i(921575);let E=b.forwardRef(function(a,b){let{keepMounted:c=!1,...d}=a;return i().useState("mounted")||c?(0,y.jsx)(C.Provider,{value:c,children:(0,y.jsx)(D.f,{ref:b,...d})}):null});var F=a.i(389808),G=a.i(316666),H=a.i(534874),I=a.i(745707),J=a.i(683794),K=a.i(288438),L=a.i(102471);let M=(0,c.u)(function(a,c){let{render:d,className:e,delay:f,closeDelay:h,id:j,payload:k,handle:l,style:n,...o}=a,p=i(!0),q=(0,I.f)(l)??p;if(!q)throw Error((0,g.f)(89));let r=(0,H.f)(j),s=q.useState("isTriggerActive",r),t=q.useState("isOpenedByTrigger",r),v=q.useState("floatingRootContext"),w=q.context.inlineRectCoordsRef,x=b.useRef(null),y=f??600,z=h??300,{registerTrigger:A,isMountedByThisTrigger:B}=(0,m.F)(r,x,q,{payload:k,closeDelay:z}),C=(0,L.f)(v,{mouseOnly:!0,move:!1,handleClose:(0,J.f)(),delay:()=>({open:y,close:z}),triggerElementRef:x,isActiveTrigger:s,isClosing:()=>"ending"===q.select("transitionStatus")}),D=(0,K.f)(v,{delay:y}),E=q.useState("triggerProps",B),M=function(a,b){function c(c){b||u(a,c.currentTarget,c.clientX,c.clientY)}return{onFocus(){a.current=void 0},onMouseEnter:c,onMouseMove:c}}(w,t);return(0,G.a)("a",a,{state:{open:t},ref:[c,A,x],props:[C,D.reference,E,M,{id:r},o],stateAttributesMapping:F.J})}),N=b.createContext(void 0);var O=a.i(813887),P=a.i(307126),Q=a.i(270416);let R=b.forwardRef(function(a,c){let{render:e,className:h,anchor:j,positionMethod:k="absolute",side:l="bottom",align:m="center",sideOffset:n=0,alignOffset:o=0,collisionBoundary:u="clipping-ancestors",collisionPadding:v=5,arrowPadding:w=5,sticky:x=!1,disableAnchorTracking:z=!1,collisionAvoidance:A=P.n,style:B,...D}=a,E=i(),F=function(){let a=b.useContext(C);if(void 0===a)throw Error((0,g.f)(48));return a}(),G=(0,f.T)(),H=E.useState("open"),I=E.useState("mounted"),J=E.useState("floatingRootContext"),K=E.useState("instantType"),L=E.useState("transitionStatus"),M=E.useState("adaptiveOrigin"),R=E.context.inlineRectCoordsRef,S=(0,O.k)({anchor:j,floatingRootContext:J,positionMethod:k,mounted:I,side:l,sideOffset:n,align:m,alignOffset:o,arrowPadding:w,collisionBoundary:u,collisionPadding:v,sticky:x,disableAnchorTracking:z,keepMounted:F,nodeId:G,collisionAvoidance:A,adaptiveOrigin:M,inline:{name:"inline",async fn(a){let b=a.elements.reference;if("function"!=typeof b?.getClientRects)return{};let c="contextElement"in b&&b.contextElement?b.contextElement:(0,p.m)(b)?b:void 0,d=R.current,e=d?.element===b||d?.element===c?d:void 0,f=function(a,b,c){let{lines:d,fallback:e}=r(a.getClientRects());if(d.length<2)return null;let f=c?.x,g=c?.y,h=b[0];if(c?.lineIndex!=null&&d[c.lineIndex])return t(d[c.lineIndex]);if(null!=f&&null!=g){let a=s(d,f,g);if(-1!==a)return t(d[a])}if(2===d.length&&d[0].left>d[1].right&&null!=f&&null!=g)return e;if("t"===h||"b"===h){let a=d[0],b=d[d.length-1],c="t"===h?a:b;return q(c.left,a.top,c.right,b.bottom)}let i="l"===h,j=d[0].left,k=d[0].right,l=i?1/0:-1/0,m=d[0],n=d[0];for(let a of d){j=Math.min(j,a.left),k=Math.max(k,a.right);let b=i?a.left:a.right;i&&b<l||!i&&b>l?(l=b,m=a,n=a):b===l&&(n=a)}return q(j,m.top,k,n.bottom)}(b,a.placement,e);if(!f||"function"!=typeof a.platform.getElementRects)return{};let g=await a.platform.getElementRects({reference:{contextElement:c,getBoundingClientRect:()=>f},floating:a.elements.floating,strategy:a.strategy});return a.rects.reference.x===g.reference.x&&a.rects.reference.y===g.reference.y&&a.rects.reference.width===g.reference.width&&a.rects.reference.height===g.reference.height?{}:{reset:{rects:g}}}}}),T=S.update;(0,d.f)(()=>{H&&I&&T()},[H,I,T]);let U={open:H,side:S.side,align:S.align,anchorHidden:S.anchorHidden,instant:K},V=(0,Q.f)(a,U,{styles:S.positionerStyles,transitionStatus:L,props:D,refs:[c,E.useStateSetter("positionerElement")],hidden:!I,inert:!H});return(0,y.jsx)(N.Provider,{value:S,children:(0,y.jsx)(f.s,{id:G,children:V})})});var S=a.i(914420),T=a.i(947362),U=a.i(375719);let V=b.forwardRef(function(a,c){let{className:d,render:e,style:f,...h}=a,j=i(),{side:k,align:l}=function(){let a=b.useContext(N);if(void 0===a)throw Error((0,g.f)(49));return a}(),n=j.useState("open"),o=j.useState("instantType"),p=j.useState("transitionStatus"),q=j.useState("popupProps"),r=j.useState("floatingRootContext"),s=j.useState("closeDelay");return(0,S.f)({open:n,ref:j.context.popupRef,onComplete(){n&&j.context.onOpenChangeComplete?.(!0)}}),(0,U.f)(r,{closeDelay:s}),(0,G.a)("div",a,{state:{open:n,side:k,align:l,instant:o,transitionStatus:p},ref:[c,j.context.popupRef,j.useStateSetter("popupElement")],props:[m.X,q,(0,T.f)(p),h],stateAttributesMapping:F.M})});a.s(["Popup",0,V,"Portal",0,E,"Positioner",0,R,"Root",0,B,"Trigger",0,M],692104);var W=a.i(692104);a.s(["f",0,W],448931),a.s(["f",0,W],621468),a.s(["f",0,W],551265),a.s(["f",0,W],550353),a.s(["f",0,W],773452)},685718,a=>{var b=a.i(897802),c=a.i(702065),d=a.i(722259),e=a.i(153557);a.i(930276);var f=a.i(584038),g=a.i(652652),h=a.i(879302),i=a.i(216920),j=a.i(159902);let k=[],l={allowDangerousHtml:!0},m=/^(https?|ircs?|mailto|xmpp)$/i,n=[{from:"astPlugins",id:"remove-buggy-html-in-markdown-parser"},{from:"allowDangerousHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"allowNode",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowElement"},{from:"allowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"allowedElements"},{from:"className",id:"remove-classname"},{from:"disallowedTypes",id:"replace-allownode-allowedtypes-and-disallowedtypes",to:"disallowedElements"},{from:"escapeHtml",id:"remove-buggy-html-in-markdown-parser"},{from:"includeElementIndex",id:"#remove-includeelementindex"},{from:"includeNodeIndex",id:"change-includenodeindex-to-includeelementindex"},{from:"linkTarget",id:"remove-linktarget"},{from:"plugins",id:"change-plugins-to-remarkplugins",to:"remarkPlugins"},{from:"rawSourcePos",id:"#remove-rawsourcepos"},{from:"renderers",id:"change-renderers-to-components",to:"components"},{from:"source",id:"change-source-to-children",to:"children"},{from:"sourcePos",id:"#remove-sourcepos"},{from:"transformImageUri",id:"#add-urltransform",to:"urlTransform"},{from:"transformLinkUri",id:"#add-urltransform",to:"urlTransform"}];function o(a){let b=a.indexOf(":"),c=a.indexOf("?"),d=a.indexOf("#"),e=a.indexOf("/");return -1===b||-1!==e&&b>e||-1!==c&&b>c||-1!==d&&b>d||m.test(a.slice(0,b))?a:""}a.s(["f",0,function(a){var m;let p,q,r,s,t,u=(p=(m=a).rehypePlugins||k,q=m.remarkPlugins||k,r=m.remarkRehypeOptions?{...m.remarkRehypeOptions,...l}:l,(0,h.f)().use(f.f).use(q).use(g.f,r).use(p)),v=(s=a.children||"",t=new j.f,"string"==typeof s?t.value=s:(0,b.H)("Unexpected value `"+s+"` for `children` prop, expected `string`"),t);return function(a,f){let g=f.allowedElements,h=f.allowElement,j=f.components,k=f.disallowedElements,l=f.skipHtml,m=f.unwrapDisallowed,p=f.urlTransform||o;for(let a of n)Object.hasOwn(f,a.from)&&(0,b.H)("Unexpected `"+a.from+"` prop, "+(a.to?"use `"+a.to+"` instead":"remove it")+" (see <https://github.com/remarkjs/react-markdown/blob/main/changelog.md#"+a.id+"> for more info)");return g&&k&&(0,b.H)("Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other"),(0,i.f)(a,function(a,b,c){if("raw"===a.type&&c&&"number"==typeof b)return l?c.children.splice(b,1):c.children[b]={type:"text",value:a.value},b;if("element"===a.type){let b;for(b in d.f)if(Object.hasOwn(d.f,b)&&Object.hasOwn(a.properties,b)){let c=a.properties[b],e=d.f[b];(null===e||e.includes(a.tagName))&&(a.properties[b]=p(String(c||""),b,a))}}if("element"===a.type){let d=g?!g.includes(a.tagName):!!k&&k.includes(a.tagName);if(!d&&h&&"number"==typeof b&&(d=!h(a,b,c)),d&&c&&"number"==typeof b)return m&&a.children?c.children.splice(b,1,...a.children):c.children.splice(b,1),b}}),(0,c.f)(a,{Fragment:e.Fragment,components:j,ignoreInvalidStyle:!0,jsx:e.jsx,jsxs:e.jsxs,passKeys:!0,passNode:!0})}(u.runSync(u.parse(v),v),a)}],685718)},572376,a=>{let b;var c=a.i(930276),d=a.i(207102);a.s(["ERROR_REVALIDATE_EVENT",0,3,"FOCUS_EVENT",0,0,"MUTATE_EVENT",0,2,"RECONNECT_EVENT",0,1],292727);var e=Object.prototype.hasOwnProperty;let f=new WeakMap,g=()=>{},h=g(),i=Object,j=a=>a===h,k=(a,b)=>({...a,...b}),l={},m={},n="undefined",o=typeof window!=n,p=typeof document!=n,q=o&&"Deno"in window,r=(a,b)=>{let c=f.get(a);return[()=>!j(b)&&a.get(b)||l,d=>{if(!j(b)){let e=a.get(b);b in m||(m[b]=e),c[5](b,k(e,d),e||l)}},c[6],()=>!j(b)&&b in m?m[b]:!j(b)&&a.get(b)||l]},s=!0,[t,u]=o&&window.addEventListener?[window.addEventListener.bind(window),window.removeEventListener.bind(window)]:[g,g],v={initFocus:a=>(p&&document.addEventListener("visibilitychange",a),t("focus",a),()=>{p&&document.removeEventListener("visibilitychange",a),u("focus",a)}),initReconnect:a=>{let b=()=>{s=!0,a()},c=()=>{s=!1};return t("online",b),t("offline",c),()=>{u("online",b),u("offline",c)}}},w=!c.default.useId,x=!o||q,y=x?c.useEffect:c.useLayoutEffect,z="u">typeof navigator&&navigator.connection,A=!x&&z&&(["slow-2g","2g"].includes(z.effectiveType)||z.saveData),B=new WeakMap,C=(a,b)=>a===`[object ${b}]`,D=0,E=a=>{let b,c,d=typeof a,e=i.prototype.toString.call(a),f=C(e,"Date"),g=C(e,"RegExp"),h=C(e,"Object");if(i(a)!==a||f||g)b=f?a.toJSON():"symbol"==d?a.toString():"string"==d?JSON.stringify(a):""+a;else{if(b=B.get(a))return b;if(b=++D+"~",B.set(a,b),Array.isArray(a)){for(c=0,b="@";c<a.length;c++)b+=E(a[c])+",";B.set(a,b)}if(h){b="#";let d=i.keys(a).sort();for(;!j(c=d.pop());)j(a[c])||(b+=c+":"+E(a[c])+",");B.set(a,b)}}return b},F=a=>{if("function"==typeof a)try{a=a()}catch(b){a=""}let b=a;return[a="string"==typeof a?a:(Array.isArray(a)?a.length:a)?E(a):"",b]},G=0,H=()=>++G;async function I(...a){let[b,c,d,e]=a,g=k({populateCache:!0,throwOnError:!0},"boolean"==typeof e?{revalidate:e}:e||{}),i=g.populateCache,l=g.rollbackOnError,m=g.optimisticData,n=g.throwOnError;if("function"==typeof c){let a=[];for(let d of b.keys())!/^\$(inf|sub)\$/.test(d)&&c(b.get(d)._k)&&a.push(d);return Promise.all(a.map(o))}return o(c);async function o(c){let e,[k]=F(c);if(!k)return;let[o,p]=r(b,k),[q,s,t,u]=f.get(b),v=()=>{let a=q[k];return("function"==typeof g.revalidate?g.revalidate(o().data,c):!1!==g.revalidate)&&(delete t[k],delete u[k],a&&a[0])?a[0](2).then(()=>o().data):o().data};if(a.length<3)return v();let w=d,x=!1,y=H();s[k]=[y,0];let z=!j(m),A=o(),B=A.data,C=A._c,D=j(C)?B:C;if(z&&p({data:m="function"==typeof m?m(D,B):m,_c:D}),"function"==typeof w)try{w=w(D)}catch(a){e=a,x=!0}if(w&&"function"==typeof w.then){let a;if(w=await w.catch(a=>{e=a,x=!0}),y!==s[k][0]){if(x)throw e;return w}x&&z&&(a=e,"function"==typeof l?l(a):!1!==l)&&(i=!0,p({data:D,_c:h}))}if(i&&!x&&("function"==typeof i?p({data:i(w,D),error:h,_c:h}):p({data:w,error:h,_c:h})),s[k][1]=H(),Promise.resolve(v()).then(()=>{p({_c:h})}),x){if(n)throw e;return}return w}}let J=(a,b)=>{for(let c in a)a[c][0]&&a[c][0](b)},K=(a,b)=>{if(!f.has(a)){let c=k(v,b),d=Object.create(null),e=I.bind(h,a),i=g,j=Object.create(null),l=(a,b)=>{let c=j[a]||[];return j[a]=c,c.push(b),()=>c.splice(c.indexOf(b),1)},m=(b,c,d)=>{a.set(b,c);let e=j[b];if(e)for(let a of e)a(c,d)},n=()=>{if(!f.has(a)&&(f.set(a,[d,Object.create(null),Object.create(null),Object.create(null),e,m,l]),!x)){let b=c.initFocus(setTimeout.bind(h,J.bind(h,d,0))),e=c.initReconnect(setTimeout.bind(h,J.bind(h,d,1)));i=()=>{b&&b(),e&&e(),f.delete(a)}}};return n(),[a,e,n,i]}return[a,f.get(a)[4]]},[L,M]=K(new Map),N=k({onLoadingSlow:g,onSuccess:g,onError:g,onErrorRetry:(a,b,c,d,e)=>{let f=c.errorRetryCount,g=e.retryCount,h=~~((Math.random()+.5)*(1<<(g<8?g:8)))*c.errorRetryInterval;(j(f)||!(g>f))&&setTimeout(d,h,e)},onDiscarded:g,revalidateOnFocus:!0,revalidateOnReconnect:!0,revalidateIfStale:!0,shouldRetryOnError:!0,errorRetryInterval:A?1e4:5e3,focusThrottleInterval:5e3,dedupingInterval:2e3,loadingTimeout:A?5e3:3e3,compare:function a(b,c){var d,f;if(b===c)return!0;if(b&&c&&(d=b.constructor)===c.constructor){if(d===Date)return b.getTime()===c.getTime();if(d===RegExp)return b.toString()===c.toString();if(d===Array){if((f=b.length)===c.length)for(;f--&&a(b[f],c[f]););return -1===f}if(!d||"object"==typeof b){for(d in f=0,b)if(e.call(b,d)&&++f&&!e.call(c,d)||!(d in c)||!a(b[d],c[d]))return!1;return Object.keys(c).length===f}}return b!=b&&c!=c},isPaused:()=>!1,cache:L,mutate:M,fallback:{}},{isOnline:()=>s,isVisible:()=>{let a=p&&document.visibilityState;return j(a)||"hidden"!==a}}),O=(a,b)=>{let c=k(a,b);if(b){let{use:d,fallback:e}=a,{use:f,fallback:g}=b;d&&f&&(c.use=d.concat(f)),e&&g&&(c.fallback=k(e,g))}return c},P=(0,c.createContext)({});var Q=a.i(292727);let R=o&&window.__SWR_DEVTOOLS_USE__,S=(R?window.__SWR_DEVTOOLS_USE__:[]).concat(a=>(b,c,d)=>{let e=c&&((...a)=>{let[d]=F(b),[,,,e]=f.get(L);if(d.startsWith("$inf$"))return c(...a);let g=e[d];return j(g)?c(...a):(delete e[d],g)});return a(b,e,d)});R&&(window.__SWR_DEVTOOLS_REACT__=c.default);let T=()=>{},U=T(),V=(new WeakMap,c.default.use||(a=>{switch(a.status){case"pending":throw a;case"fulfilled":return a.value;case"rejected":throw a.reason;default:throw a.status="pending",a.then(b=>{a.status="fulfilled",a.value=b},b=>{a.status="rejected",a.reason=b}),a}})),W={dedupe:!0},X=Promise.resolve(h),Y=()=>g;i.defineProperty(a=>{let{value:b}=a,d=(0,c.useContext)(P),e="function"==typeof b,f=(0,c.useMemo)(()=>e?b(d):b,[e,d,b]),g=(0,c.useMemo)(()=>e?f:O(d,f),[e,d,f]),i=f&&f.provider,j=(0,c.useRef)(h);i&&!j.current&&(j.current=K(i(g.cache||L),f));let l=j.current;return l&&(g.cache=l[0],g.mutate=l[1]),y(()=>{if(l)return l[2]&&l[2](),l[3]},[]),(0,c.createElement)(P.Provider,k(a,{value:g}))},"defaultValue",{value:N});let Z=(b=(a,b,e)=>{let{cache:g,compare:i,suspense:l,fallbackData:m,revalidateOnMount:p,revalidateIfStale:q,refreshInterval:s,refreshWhenHidden:t,refreshWhenOffline:u,keepPreviousData:v,strictServerPrefetchWarning:z}=e,[A,B,C,D]=f.get(g),[E,G]=F(a),J=(0,c.useRef)(!1),K=(0,c.useRef)(!1),L=(0,c.useRef)(E),M=(0,c.useRef)(b),N=(0,c.useRef)(e),O=()=>N.current.isVisible()&&N.current.isOnline(),[P,R,S,T]=r(g,E),U=(0,c.useRef)({}).current,Z=j(m)?j(e.fallback)?h:e.fallback[E]:m,$=(a,b)=>{for(let c in U)if("data"===c){if(!i(a[c],b[c])&&(!j(a[c])||!i(ah,b[c])))return!1}else if(b[c]!==a[c])return!1;return!0},_=!J.current,aa=(0,c.useMemo)(()=>{let a=P(),c=T(),d=a=>{let c=k(a);return(delete c._k,(()=>{if(!E||!b||N.current.isPaused())return!1;if(_&&!j(p))return p;let a=j(Z)?c.data:Z;return j(a)||q})())?{isValidating:!0,isLoading:!0,...c}:c},e=d(a),f=a===c?e:d(c),g=e;return[()=>{let a=d(P());return $(a,g)?(g.data=a.data,g.isLoading=a.isLoading,g.isValidating=a.isValidating,g.error=a.error,g):(g=a,a)},()=>f]},[g,E]),ab=(0,d.useSyncExternalStore)((0,c.useCallback)(a=>S(E,(b,c)=>{$(c,b)||a()}),[g,E]),aa[0],aa[1]),ac=A[E]&&A[E].length>0,ad=ab.data,ae=j(ad)?Z&&"function"==typeof Z.then?V(Z):Z:ad,af=ab.error,ag=(0,c.useRef)(ae),ah=v?j(ad)?j(ag.current)?ae:ag.current:ad:ae,ai=E&&j(ae),aj=(0,c.useRef)(null);x||(0,d.useSyncExternalStore)(Y,()=>(aj.current=!1,aj),()=>(aj.current=!0,aj));let ak=aj.current;z&&ak&&!l&&ai&&console.warn(`Missing pre-initiated data for serialized key "${E}" during server-side rendering. Data fetching should be initiated on the server and provided to SWR via fallback data. You can set "strictServerPrefetchWarning: false" to disable this warning.`);let al=!(!E||!b||N.current.isPaused())&&(!ac||!!j(af))&&(_&&!j(p)?p:l?!j(ae)&&q:j(ae)||q),am=_&&al,an=j(ab.isValidating)?am:ab.isValidating,ao=j(ab.isLoading)?am:ab.isLoading,ap=(0,c.useCallback)(async a=>{let b,c,d=M.current;if(!E||!d||K.current||N.current.isPaused())return!1;let f=!0,g=a||{},k=!C[E]||!g.dedupe,l=()=>w?!K.current&&E===L.current&&J.current:E===L.current,m={isValidating:!1,isLoading:!1},n=()=>{R(m)},o=()=>{let a=C[E];a&&a[1]===c&&delete C[E]},p={isValidating:!0};j(P().data)&&(p.isLoading=!0);try{if(k&&(R(p),e.loadingTimeout&&j(P().data)&&setTimeout(()=>{f&&l()&&N.current.onLoadingSlow(E,e)},e.loadingTimeout),C[E]=[d(G),H()]),[b,c]=C[E],b=await b,k&&setTimeout(o,e.dedupingInterval),!C[E]||C[E][1]!==c)return k&&l()&&N.current.onDiscarded(E),!1;m.error=h;let a=B[E];if(!j(a)&&(c<=a[0]||c<=a[1]||0===a[1]))return n(),k&&l()&&N.current.onDiscarded(E),!1;let g=P().data;m.data=i(g,b)?g:b,k&&l()&&N.current.onSuccess(b,E,e)}catch(c){o();let a=N.current,{shouldRetryOnError:b}=a;!a.isPaused()&&(m.error=c,k&&l())&&(a.onError(c,E,a),(!0===b||"function"==typeof b&&b(c))&&(!N.current.revalidateOnFocus||!N.current.revalidateOnReconnect||O())&&a.onErrorRetry(c,E,a,a=>{let b=A[E];b&&b[0]&&b[0](Q.ERROR_REVALIDATE_EVENT,a)},{retryCount:(g.retryCount||0)+1,dedupe:!0}))}return f=!1,n(),!0},[E,g]),aq=(0,c.useCallback)((...a)=>I(g,L.current,...a),[]);if(y(()=>{M.current=b,N.current=e,j(ad)||(ag.current=ad)}),y(()=>{var a;let b;if(!E)return;let c=ap.bind(h,W),d=0;N.current.revalidateOnFocus&&(d=Date.now()+N.current.focusThrottleInterval);let e=(a=(a,b={})=>{if(a==Q.FOCUS_EVENT){let a=Date.now();N.current.revalidateOnFocus&&a>d&&O()&&(d=a+N.current.focusThrottleInterval,c())}else if(a==Q.RECONNECT_EVENT)N.current.revalidateOnReconnect&&O()&&c();else if(a==Q.MUTATE_EVENT)return ap();else if(a==Q.ERROR_REVALIDATE_EVENT)return ap(b)},(b=A[E]||(A[E]=[])).push(a),()=>{let c=b.indexOf(a);c>=0&&(b[c]=b[b.length-1],b.pop())});if(K.current=!1,L.current=E,J.current=!0,R({_k:G}),al&&!C[E])if(j(ae)||x)c();else o&&typeof window.requestAnimationFrame!=n?window.requestAnimationFrame(c):setTimeout(c,1);return()=>{K.current=!0,e()}},[E]),y(()=>{let a;function b(){let b="function"==typeof s?s(P().data):s;b&&-1!==a&&(a=setTimeout(c,b))}function c(){!P().error&&(t||N.current.isVisible())&&(u||N.current.isOnline())?ap(W).then(b):b()}return b(),()=>{a&&(clearTimeout(a),a=-1)}},[s,t,u,E]),(0,c.useDebugValue)(ah),l){if(!w&&x&&ai)throw Error("Fallback data is required when using Suspense in SSR.");ai&&(M.current=b,N.current=e,K.current=!1);let a=D[E];if(V(!j(a)&&ai?aq(a):X),!j(af)&&ai)throw af;let c=ai?ap(W):X;!j(ah)&&ai&&(c.status="fulfilled",c.value=!0),V(c)}return{mutate:aq,get data(){return U.data=!0,ah},get error(){return U.error=!0,af},get isValidating(){return U.isValidating=!0,an},get isLoading(){return U.isLoading=!0,ao}}},function(...a){let d,e=(d=(0,c.useContext)(P),(0,c.useMemo)(()=>k(N,d),[d])),[f,g,h]="function"==typeof a[1]?[a[0],a[1],a[2]||{}]:[a[0],null,(null===a[1]?a[2]:a[1])||{}],i=O(e,h),j=b,{use:l}=i,m=(l||[]).concat(S);for(let a=m.length;a--;)j=m[a](j);return j(f,g||i.fetcher||null,i)});a.s(["f",0,Z],572376)},120480,(a,b,c)=>{var d=a.r(930276),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useState,g=d.useEffect,h=d.useLayoutEffect,i=d.useDebugValue;function j(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!e(a,c)}catch(a){return!0}}var k="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(a,b){return b()}:function(a,b){var c=b(),d=f({inst:{value:c,getSnapshot:b}}),e=d[0].inst,k=d[1];return h(function(){e.value=c,e.getSnapshot=b,j(e)&&k({inst:e})},[a,c,b]),g(function(){return j(e)&&k({inst:e}),a(function(){j(e)&&k({inst:e})})},[a]),i(c),c};c.useSyncExternalStore=void 0!==d.useSyncExternalStore?d.useSyncExternalStore:k},207102,(a,b,c)=>{b.exports=a.r(120480)}]);})()

//# sourceMappingURL=3vkpaywitiuxs.js.map