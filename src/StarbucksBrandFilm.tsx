import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

const C = {cream:"#f8f5ed", ivory:"#fffdf8", gold:"#d8bd83", lilac:"#c9c8df", ink:"#51483d", blush:"#ead9d1"};
const serif = "Georgia, 'Noto Serif SC', serif";

const fade = (f:number,a:number,b:number) => interpolate(f,[a,a+12,b-10,b],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});

const Bottle:React.FC<{scale?:number; label?:boolean}> = ({scale=1,label=true}) => (
  <svg width={300*scale} height={560*scale} viewBox="0 0 300 560">
    <defs>
      <linearGradient id="glass" x1="0" x2="1"><stop stopColor="#fff" stopOpacity=".95"/><stop offset=".22" stopColor="#f4e4ad" stopOpacity=".65"/><stop offset=".75" stopColor="#fff6d9" stopOpacity=".9"/><stop offset="1" stopColor="#d6b66e" stopOpacity=".5"/></linearGradient>
      <linearGradient id="cream" x1="0" x2="1"><stop stopColor="#fff9df"/><stop offset=".55" stopColor="#f4e4ae"/><stop offset="1" stopColor="#fff8db"/></linearGradient>
      <linearGradient id="cap" x1="0" x2="1"><stop stopColor="#f1f0ff"/><stop offset=".5" stopColor="#c7c6dd"/><stop offset="1" stopColor="#f7f6ff"/></linearGradient>
    </defs>
    <ellipse cx="150" cy="532" rx="92" ry="14" fill="#b7a98e" opacity=".22"/>
    <rect x="91" y="10" width="118" height="145" rx="17" fill="url(#cap)" stroke="#b9b8d0" strokeWidth="2"/>
    <path d="M99 18 Q105 12 118 15 L190 15 Q203 16 204 28 L204 140 Q201 150 190 151 L108 151 Q96 149 96 137Z" fill="none" stroke="#fff" strokeWidth="5" opacity=".8"/>
    <rect x="83" y="147" width="134" height="15" rx="5" fill="#d5c48f"/>
    <rect x="57" y="158" width="186" height="348" rx="47" fill="url(#glass)" stroke="#d9c48d" strokeWidth="3"/>
    <rect x="68" y="178" width="164" height="312" rx="38" fill="url(#cream)" opacity=".9"/>
    <path d="M67 188 Q74 165 96 166 L201 166 Q226 169 232 195" fill="none" stroke="#fff" strokeWidth="7" opacity=".9"/>
    <path d="M69 200 L69 455" stroke="#fff" strokeWidth="6" opacity=".75"/>
    <path d="M229 206 L229 453" stroke="#fff" strokeWidth="4" opacity=".55"/>
    {label && <g textAnchor="middle">
      <text x="150" y="294" fontSize="12" fill="#d88b63" fontFamily="Arial">Moisturizing Bio-MFG</text>
      <text x="150" y="329" fontSize="22" fill="#443c34" fontWeight="600">倍润乳脂面霜</text>
      <path d="M126 383 Q126 365 138 365 L138 390 Q138 405 150 405 Q162 405 162 390 L162 365 Q174 365 174 383 L174 420 Q150 431 126 420Z" fill="none" stroke="#4b4640" strokeWidth="6" strokeLinejoin="round"/>
      <path d="M126 398 Q104 398 104 415 Q104 431 150 431 Q196 431 196 415 Q196 398 174 398" fill="none" stroke="#4b4640" strokeWidth="6"/>
    </g>}
    <path d="M90 493 Q150 512 210 493" fill="none" stroke="#fff" strokeWidth="6" opacity=".75"/>
  </svg>
);

const BabyScene:React.FC<{outdoor?:boolean}> = ({outdoor=false}) => (
  <svg viewBox="0 0 560 650" width="100%" height="100%">
    <defs><linearGradient id="room" x2="0" y2="1"><stop stopColor={outdoor?"#dfe9e6":"#e9edf0"}/><stop offset="1" stopColor={outdoor?"#f8f0e4":"#fffaf2"}/></linearGradient></defs>
    <rect width="560" height="650" fill="url(#room)"/>
    {outdoor ? <><rect x="0" y="0" width="560" height="360" fill="#e4eee9"/><path d="M0 380 Q130 300 250 380 T560 360 V650 H0Z" fill="#f3e7d8"/><path d="M25 80 Q100 20 190 78 M370 40 Q450 0 535 58" stroke="#fff" strokeWidth="18" opacity=".5" fill="none"/></> : <><rect x="35" y="45" width="490" height="360" rx="22" fill="#f8fbfc"/><path d="M0 450 Q160 385 300 455 T560 435 V650 H0Z" fill="#f8f3ec"/></>}
    <ellipse cx="286" cy="542" rx="180" ry="30" fill="#bba990" opacity=".16"/>
    <path d="M135 590 Q145 425 245 390 Q310 370 380 415 Q430 470 435 590Z" fill={outdoor?"#b94d4f":"#f5f2ec"}/>
    <ellipse cx="285" cy="285" rx="142" ry="165" fill="#f4d4c3"/>
    <path d="M145 260 Q130 100 285 100 Q440 105 428 268 Q395 190 350 188 Q265 155 190 212Z" fill="#493e3b"/>
    <path d="M155 238 Q150 170 205 145 M415 235 Q408 167 360 142" stroke="#493e3b" strokeWidth="30" strokeLinecap="round" fill="none"/>
    <ellipse cx="235" cy="288" rx="13" ry="18" fill="#342d2b"/><ellipse cx="335" cy="288" rx="13" ry="18" fill="#342d2b"/>
    <path d="M250 350 Q285 383 322 348" stroke="#b96e70" strokeWidth="9" fill="none" strokeLinecap="round"/>
    <circle cx="195" cy="333" r="24" fill="#e9a9a0" opacity=".35"/><circle cx="375" cy="333" r="24" fill="#e9a9a0" opacity=".35"/>
    {outdoor && <g transform="translate(390 360) rotate(7)"><rect width="115" height="160" rx="8" fill="#fffdf7" stroke="#d6c18c" strokeWidth="3"/><text x="57" y="38" textAnchor="middle" fontSize="12" fill="#c98a65">倍润乳脂面霜</text><path d="M35 72 Q35 55 48 55 L48 77 Q48 91 57 91 Q67 91 67 77 L67 55 Q80 55 80 72 L80 112 Q57 125 35 112Z" fill="none" stroke="#4e4841" strokeWidth="4"/></g>}
  </svg>
);

const Scene:React.FC<{children:React.ReactNode;opacity:number}> = ({children,opacity}) => <AbsoluteFill style={{opacity,alignItems:"center",justifyContent:"center"}}>{children}</AbsoluteFill>;

export const BabyCreamFilm:React.FC = () => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const bottleIn=spring({frame:Math.max(0,f-8),fps,config:{damping:18,stiffness:80}});
 const move=interpolate(f,[0,360],[0,-18]);
 const title=(top:number,size:number)=>({position:"absolute" as const,top,width:"100%",textAlign:"center" as const,fontFamily:serif,fontSize:size,color:C.ink,letterSpacing:2,fontWeight:400});
 return <AbsoluteFill style={{background:C.cream,overflow:"hidden",fontFamily:"Arial,'Noto Sans SC',sans-serif"}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 43%, #fffefa 0%, #f8f5ed 68%, #eee9df 100%)"}}/>
  <div style={{position:"absolute",top:50,width:"100%",textAlign:"center",fontFamily:serif,fontSize:17,color:"#9d907c",letterSpacing:4}}>TUTU MAMA · BABY SKINCARE</div>
  <Scene opacity={fade(f,0,80)}>
    <div style={{...title(155,34)}}>给宝宝的每一寸肌肤</div>
    <div style={{...title(205,46),fontWeight:600}}>温柔加倍</div>
    <div style={{transform:`translateY(${move}px) scale(${bottleIn})`,marginTop:110}}><Bottle scale={.88}/></div>
    <div style={{position:"absolute",bottom:118,fontSize:20,color:"#9d8665",letterSpacing:3}}>兔头妈妈倍润乳脂霜</div>
  </Scene>
  <Scene opacity={fade(f,70,150)}>
    <div style={{...title(145,32)}}>不只是面霜</div>
    <div style={{...title(192,48),fontWeight:600}}>更是精华霜</div>
    <div style={{width:500,height:560,marginTop:145,borderRadius:26,overflow:"hidden",boxShadow:"0 18px 50px #b9ad9828"}}><BabyScene/></div>
    <div style={{position:"absolute",bottom:90,fontSize:19,color:"#9d8665",letterSpacing:2}}>轻柔滋润 · 日常养护</div>
  </Scene>
  <Scene opacity={fade(f,140,215)}>
    <div style={{...title(145,31)}}>专研仿生乳脂球</div>
    <div style={{...title(195,23),color:"#9d8665"}}>滋润 · 锁水 · 养护</div>
    <div style={{marginTop:130,transform:`scale(${interpolate(f,[140,170],[.8,1],{extrapolateRight:"clamp"})})`}}><Bottle scale={.92}/></div>
    <div style={{position:"absolute",bottom:108,width:520,textAlign:"center",fontSize:18,lineHeight:1.8,color:"#817461"}}>为宝宝肌肤补充滋润呵护<br/>柔润肤感，守护日常干燥时刻</div>
  </Scene>
  <Scene opacity={fade(f,205,275)}>
    <div style={{...title(145,31)}}>双层真空按压泵</div>
    <div style={{...title(195,22),color:"#9d8665"}}>洁净设计 · 轻松取用</div>
    <div style={{marginTop:130,transform:"scale(1.02)"}}><Bottle scale={.95}/></div>
    <div style={{position:"absolute",bottom:108,fontSize:18,color:"#817461",letterSpacing:2}}>每一次按压，都是细致呵护</div>
  </Scene>
  <Scene opacity={fade(f,265,325)}>
    <div style={{...title(145,32)}}>户外冷风之后</div>
    <div style={{...title(195,45),fontWeight:600}}>及时滋润呵护</div>
    <div style={{width:500,height:565,marginTop:145,borderRadius:26,overflow:"hidden",boxShadow:"0 18px 50px #b9ad9828"}}><BabyScene outdoor/></div>
    <div style={{position:"absolute",bottom:90,fontSize:18,color:"#9d8665",letterSpacing:2}}>户外冻红补救 · 随时温柔养护</div>
  </Scene>
  <Scene opacity={fade(f,315,360)}>
    <div style={{...title(165,32)}}>从户外到睡前</div>
    <div style={{...title(212,44),fontWeight:600}}>给宝宝柔润守护</div>
    <div style={{marginTop:125,transform:`scale(${interpolate(f,[315,350],[.86,1],{extrapolateRight:"clamp"})})`}}><Bottle scale={.9}/></div>
    <div style={{position:"absolute",bottom:110,fontSize:23,color:"#8d785b",letterSpacing:3}}>兔头妈妈倍润乳脂霜</div>
    <div style={{position:"absolute",bottom:75,fontSize:14,color:"#aa9b86",letterSpacing:2}}>0+岁宝宝适用</div>
  </Scene>
 </AbsoluteFill>;
};
