import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
const cream="#fbf8f1", ink="#4c443b", gold="#b99a62";
const scenes=[{start:0,end:82},{start:70,end:158},{start:146,end:224},{start:212,end:292},{start:280,end:360}];
const opacity=(f:number,a:number,b:number)=>interpolate(f,[a,a+10,b-10,b],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
const Copy:React.FC<{eyebrow?:string;title:string;sub?:string;top?:number}>=({eyebrow,title,sub,top=110})=><div style={{position:"absolute",top,width:"100%",textAlign:"center",padding:"0 42px",boxSizing:"border-box"}}>{eyebrow&&<div style={{fontSize:16,letterSpacing:4,color:gold,marginBottom:18}}>{eyebrow}</div>}<div style={{fontSize:38,fontWeight:600,letterSpacing:3,color:ink,lineHeight:1.45}}>{title}</div>{sub&&<div style={{fontSize:19,letterSpacing:2,color:"#8b8172",marginTop:14}}>{sub}</div>}</div>;
const Photo:React.FC<{src:string;fit?:"cover"|"contain";position?:string}>=({src,fit="cover",position="center"})=><Img src={src} style={{width:"100%",height:"100%",objectFit:fit,objectPosition:position}}/>;
export const BabyCreamFilm:React.FC=()=>{
 const f=useCurrentFrame(); const op=scenes.map(s=>opacity(f,s.start,s.end));
 return <AbsoluteFill style={{background:cream,color:ink,fontFamily:"'Noto Sans SC','Microsoft YaHei',sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 38%,#fff 0%,#fbf8f1 72%,#f1ecdf 100%)"}}/>
  <div style={{position:"absolute",top:32,width:"100%",textAlign:"center",fontSize:13,letterSpacing:5,color:"#a99b84"}}>TUTU MAMA · BABY SKINCARE</div>
  <AbsoluteFill style={{opacity:op[0],alignItems:"center",justifyContent:"center"}}>
   <Copy eyebrow="0+岁宝宝适用" title="给宝宝的每一寸肌肤" sub="温柔滋润 · 倍润养护" top={135}/>
   <div style={{position:"absolute",top:330,width:570,height:700}}><Photo src="/images/product.webp" fit="contain"/></div>
   <div style={{position:"absolute",bottom:82,fontSize:22,letterSpacing:3,color:gold}}>兔头妈妈倍润乳脂霜</div>
  </AbsoluteFill>
  <AbsoluteFill style={{opacity:op[1],alignItems:"center"}}>
   <Copy eyebrow="BEDTIME CARE" title="睡前温柔养护" sub="给肌肤一份细致滋润" top={115}/>
   <div style={{position:"absolute",top:330,width:560,height:800,borderRadius:22,overflow:"hidden",boxShadow:"0 16px 44px #9e927c25"}}><Photo src="/images/baby-care.webp" position="center 40%"/></div>
   <div style={{position:"absolute",bottom:62,fontSize:18,color:gold,letterSpacing:2}}>保湿 · 锁水 · 滋润</div>
  </AbsoluteFill>
  <AbsoluteFill style={{opacity:op[2],alignItems:"center",justifyContent:"center"}}>
   <Copy eyebrow="BIO-MFG" title="不只是面霜" sub="更是精华霜" top={140}/>
   <div style={{position:"absolute",top:355,width:520,height:650}}><Photo src="/images/product.webp" fit="contain"/></div>
   <div style={{position:"absolute",bottom:88,fontSize:19,color:"#897a61",letterSpacing:2}}>专研仿生乳脂球</div>
  </AbsoluteFill>
  <AbsoluteFill style={{opacity:op[3],alignItems:"center",justifyContent:"center"}}>
   <Copy eyebrow="THOUGHTFUL DESIGN" title="双层真空按压泵" sub="每一次按压，都是细致呵护" top={145}/>
   <div style={{position:"absolute",top:350,width:530,height:690}}><Photo src="/images/product.webp" fit="contain"/></div>
   <div style={{position:"absolute",bottom:82,fontSize:17,color:"#9a8a72",letterSpacing:2}}>洁净设计 · 轻松取用</div>
  </AbsoluteFill>
  <AbsoluteFill style={{opacity:op[4],alignItems:"center",justifyContent:"center"}}>
   <Copy eyebrow="OUTDOOR CARE" title="户外冷风之后" sub="及时滋润呵护" top={95}/>
   <div style={{position:"absolute",top:300,width:560,height:840,borderRadius:20,overflow:"hidden",boxShadow:"0 16px 44px #9e927c25"}}><Photo src="/images/outdoor.webp" position="center 36%"/></div>
   <div style={{position:"absolute",bottom:54,fontSize:17,color:gold,letterSpacing:2}}>户外冻红补救 · 随时温柔养护</div>
  </AbsoluteFill>
  <div style={{position:"absolute",right:26,bottom:22,width:42,height:42,opacity:.88}}><Photo src="/images/brand-mark.webp" fit="contain"/></div>
 </AbsoluteFill>;
};