import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

const ink = "#20231f";
const green = "#087a4b";
const serif = "Georgia, 'Times New Roman', serif";

const Cup: React.FC<{large?: boolean; iced?: boolean}> = ({large=false, iced=false}) => (
  <svg width={large ? 340 : 230} height={large ? 470 : 330} viewBox="0 0 230 330">
    <ellipse cx="115" cy="310" rx="82" ry="12" fill="#c8c8c0" opacity=".35"/>
    {iced && <><path d="M53 57 L177 57 L160 270 Q115 292 70 270Z" fill="#b8875d"/><path d="M58 83 L172 83 L157 268 Q115 284 73 268Z" fill="#704b37"/><path d="M70 85 L160 85 L149 258 Q116 276 82 258Z" fill="#d5c2aa"/><path d="M79 91 L151 91 L143 252 Q114 268 88 252Z" fill="#684b3d"/><path d="M95 50 L107 5 M126 50 L139 4 M145 52 L158 12" stroke="#087a4b" strokeWidth="7" strokeLinecap="round"/></>}
    {!iced && <><path d="M45 54 L185 54 L166 287 Q115 306 64 287Z" fill="#fff" stroke="#e5e3dc" strokeWidth="3"/><path d="M39 43 Q115 28 191 43 L186 65 Q115 76 44 65Z" fill="#fdfdfb" stroke="#deddd6" strokeWidth="3"/><path d="M48 39 Q115 23 182 39" fill="none" stroke="#d4d3cd" strokeWidth="5"/></>}
    <circle cx="115" cy="165" r="44" fill={green}/>
    <circle cx="115" cy="165" r="35" fill="#fff"/>
    <path d="M115 133 C96 136 92 156 99 171 C105 185 125 185 132 170 C139 154 131 138 115 133 M104 148 Q115 138 126 148 M103 173 Q115 181 127 173" fill="none" stroke={green} strokeWidth="4" strokeLinecap="round"/>
    <path d="M99 146 Q115 135 131 146" fill="none" stroke={green} strokeWidth="3"/>
  </svg>
);

const Petal: React.FC<{x:number;y:number;rot:number;scale?:number}> = ({x,y,rot,scale=1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <ellipse cx="0" cy="0" rx="17" ry="64" fill="#11130f"/>
  </g>
);

const Backdrop: React.FC<{frame:number}> = ({frame}) => {
  const drift = interpolate(frame,[0,360],[0,28]);
  return <AbsoluteFill style={{background:"linear-gradient(145deg,#f7f7f2 0%,#eceee9 55%,#f7f7f2 100%)"}}>
    <svg width="100%" height="100%" viewBox="0 0 720 1280" style={{position:"absolute"}}>
      <g opacity=".055" transform="translate(360 625) scale(2.5)">
        <circle r="115" fill="none" stroke="#777d74" strokeWidth="8"/>
        <path d="M-65 -42 Q-40 -120 0 -86 Q40 -120 65 -42 L52 62 Q0 110 -52 62Z" fill="#777d74"/>
        <path d="M-32 -20 Q0 -55 32 -20 M-27 30 Q0 52 27 30" fill="none" stroke="#f5f5f0" strokeWidth="8"/>
      </g>
      <path d={`M-100 ${270+drift} C80 ${350+drift},180 ${470+drift},360 ${475+drift} S610 ${560+drift},820 ${690+drift}`} fill="none" stroke={green} strokeWidth="24"/>
      <g opacity=".95">
        <Petal x={650} y={140+drift} rot={42}/><Petal x={685} y={250+drift} rot={-38} scale=".75"/>
        <Petal x={45} y={930-drift} rot={-42} scale=".9"/><Petal x={12} y={1050-drift} rot={40} scale=".8"/>
      </g>
    </svg>
  </AbsoluteFill>;
};

const Card: React.FC<{frame:number; start:number; end:number; title:string; kind:"store"|"city"|"cafe"|"work"}> = ({frame,start,end,title,kind}) => {
  const p = spring({frame:Math.max(0,frame-start),fps:30,config:{damping:18,stiffness:105}});
  const out = interpolate(frame,[end-8,end],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const y = interpolate(p,[0,1],[95,0]);
  return <div style={{position:"absolute",left:95,top:350,width:530,height:550,opacity:p*out,transform:`translateY(${y}px) scale(${interpolate(p,[0,1],[.88,1])})`,borderRadius:28,overflow:"hidden",boxShadow:"0 24px 55px rgba(35,43,37,.22)",background:kind==="store"?"linear-gradient(150deg,#17231e,#714b2f 65%,#e4a25e)":kind==="city"?"linear-gradient(160deg,#092d3d,#1c5361 48%,#071a25)":kind==="cafe"?"linear-gradient(140deg,#7e4725,#d9a56c 45%,#3a2b20)": "linear-gradient(145deg,#725033,#d6a66e 45%,#352c23)"}}>
    {kind==="store" && <svg viewBox="0 0 530 550" width="100%" height="100%"><rect x="70" y="90" width="390" height="390" rx="8" fill="#171a17"/><rect x="92" y="160" width="346" height="290" fill="#a15e2d"/><path d="M92 160 H438 V450 H92Z" fill="#261e18"/>{Array.from({length:5},(_,i)=><rect key={i} x={110+i*65} y="190" width="48" height="240" fill="#e7a45f" opacity=".7"/>)}<path d="M60 150 L265 55 L470 150Z" fill="#202b25"/><circle cx="265" cy="315" r="55" fill={green}/><circle cx="265" cy="315" r="40" fill="#f5f2e8"/><text x="265" y="324" textAnchor="middle" fontSize="18" fill={green} fontWeight="bold">STARBUCKS</text></svg>}
    {kind==="city" && <svg viewBox="0 0 530 550" width="100%" height="100%"><path d="M0 0 H530 V550 H0Z" fill="#092f42"/>{Array.from({length:34},(_,i)=><circle key={i} cx={(i*83)%530} cy={(i*137)%540} r={i%3===0?7:3} fill="#b6d5d2" opacity=".45"/>)}<path d="M250 0 L320 550 M200 0 L110 550 M330 0 L450 550" stroke="#8eb2b3" strokeWidth="2" opacity=".4"/><ellipse cx="265" cy="480" rx="180" ry="30" fill="#b4d3d0" opacity=".2"/><circle cx="265" cy="275" r="22" fill="#101b20"/><path d="M245 300 L285 300 L300 430 L230 430Z" fill="#101b20"/><path d="M245 430 L225 520 M285 430 L310 520" stroke="#101b20" strokeWidth="16"/></svg>}
    {kind==="cafe" && <svg viewBox="0 0 530 550" width="100%" height="100%"><rect width="530" height="550" fill="#c58b50"/><rect x="35" y="65" width="460" height="360" fill="#3a2419"/><rect x="70" y="100" width="390" height="290" fill="#e4b77e"/><path d="M70 100 L260 20 L460 100Z" fill="#56331f"/><rect x="100" y="130" width="130" height="250" fill="#8a512d"/><rect x="265" y="130" width="155" height="140" fill="#f0d3a5"/><path d="M90 420 H450" stroke="#35261e" strokeWidth="18"/><path d="M150 420 V510 M400 420 V510" stroke="#35261e" strokeWidth="12"/><circle cx="350" cy="315" r="45" fill="#744329"/></svg>}
    {kind==="work" && <svg viewBox="0 0 530 550" width="100%" height="100%"><rect width="530" height="550" fill="#ad7444"/><path d="M0 100 L530 0 V550 H0Z" fill="#593d2b"/><rect x="100" y="110" width="330" height="220" rx="12" fill="#181c1a"/><rect x="115" y="125" width="300" height="190" fill="#a9c2b4"/><path d="M115 250 L200 170 L270 230 L340 160 L415 255 V315 H115Z" fill="#597b6c"/><path d="M40 390 H490 L440 440 H90Z" fill="#d3a36e"/><rect x="145" y="350" width="240" height="18" rx="8" fill="#30271f"/><circle cx="265" cy="430" r="30" fill="#d7b38d"/></svg>}
  </div>;
};

export const StarbucksBrandFilm: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const appear=(s:number,e:number)=>interpolate(frame,[s*fps,(s+.35)*fps,(e-.25)*fps,e*fps],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const cupScale=spring({frame:Math.max(0,frame-14),fps,config:{damping:15,stiffness:90}});
  const titleStyle:React.CSSProperties={fontFamily:serif,fontStyle:"italic",color:ink,textAlign:"center",fontWeight:400};
  return <AbsoluteFill style={{fontFamily:"Arial, sans-serif",color:ink,overflow:"hidden"}}>
    <Backdrop frame={frame}/>
    <AbsoluteFill style={{alignItems:"center",justifyContent:"center"}}>
      <div style={{position:"absolute",top:22,fontFamily:serif,fontSize:22,fontStyle:"italic",letterSpacing:1,opacity:.65}}>Brand Studio</div>
      <div style={{position:"absolute",top:140,width:590,textAlign:"center",opacity:appear(0,1.65)}}>
        <div style={{fontSize:28,fontStyle:"italic"}}>This is how</div><div style={{...titleStyle,fontSize:58,fontWeight:700,marginTop:-4}}>Starbucks</div>
        <div style={{...titleStyle,fontSize:31,marginTop:4}}>built</div><div style={{...titleStyle,fontSize:46,marginTop:-12}}>lifestyle</div>
      </div>
      <div style={{position:"absolute",top:350,transform:`scale(${cupScale})`,opacity:appear(.35,1.9)}}><Cup/></div>
      <div style={{position:"absolute",top:170,opacity:appear(1.75,3.85),textAlign:"center"}}>
        <div style={{...titleStyle,fontSize:34}}>More than</div>
        <div style={{transform:"scale(1.1)",marginTop:8}}><Cup iced large/></div>
        <div style={{...titleStyle,fontSize:40,marginTop:-2}}>just coffee</div>
      </div>
      <Card frame={frame} start={3.55*fps} end={5.75*fps} title="They focused on experience" kind="store"/>
      <Card frame={frame} start={5.65*fps} end={7.3*fps} title="Morning routines" kind="city"/>
      <Card frame={frame} start={7.25*fps} end={8.75*fps} title="cozy cafés" kind="cafe"/>
      <Card frame={frame} start={8.65*fps} end={9.8*fps} title="work sessions" kind="work"/>
      <div style={{position:"absolute",top:245,opacity:appear(9.35,10.55),textAlign:"center"}}>
        <div style={{...titleStyle,fontSize:31}}>It wasn't</div><div style={{transform:"scale(.8)",marginTop:-12}}><Cup/></div><div style={{...titleStyle,fontSize:42,marginTop:-25}}>about coffee</div>
      </div>
      <div style={{position:"absolute",top:350,left:-75,opacity:appear(10.25,12.03),display:"flex",alignItems:"center",gap:12}}>
        <div style={{transform:"scale(1.6)"}}><Cup/></div>
        <div style={{width:300,...titleStyle,textAlign:"left"}}>
          <div style={{fontSize:36}}>It was</div><div style={{fontSize:32,marginLeft:28}}>about the</div><div style={{fontSize:58,fontWeight:700}}>feeling</div>
        </div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};