import { useState, useEffect, useRef, createContext, useContext } from "react";

// ============================================================
// THEME SYSTEM
// ============================================================
const THEMES = {
  light: {
    key: "light",
    label: "Light",
    emoji: "☀️",
    primary: "#2D6F54",
    primaryLight: "#3A8E6C",
    primaryDark: "#1E5A42",
    primaryFaded: "#E8F5EE",
    primaryGlow: "rgba(45,111,84,0.12)",
    primarySurface: "rgba(45,111,84,0.06)",
    accent: "#F5A623",
    accentLight: "#FFF3DC",
    bg: "#F5F6F8",
    bgAlt: "#EEF0F3",
    card: "#FFFFFF",
    cardAlt: "#F9FAFB",
    cardBorder: "#E5E7EB",
    headerGradientStart: "#2D6F54",
    headerGradientEnd: "#1E5A42",
    text: "#1A1D21",
    textSecondary: "#6B7280",
    textLight: "#9CA3AF",
    textInverse: "#FFFFFF",
    border: "#E5E7EB",
    borderLight: "#F3F4F6",
    divider: "#F0F0F0",
    success: "#16A34A",
    error: "#DC2626",
    warning: "#F59E0B",
    inputBg: "#FFFFFF",
    inputBorder: "#E5E7EB",
    inputFocus: "#2D6F54",
    skeleton: "#E5E7EB",
    overlay: "rgba(0,0,0,0.5)",
    shadow: "rgba(0,0,0,0.06)",
    shadowMd: "rgba(0,0,0,0.08)",
    statusBar: "#2D6F54",
    navBg: "#FFFFFF",
    navBorder: "#E5E7EB",
    navInactive: "#9CA3AF",
    tabBg: "#F3F4F6",
    tagBg: "#EEF0FF",
    tagText: "#4F46E5",
    qrCardBg: "linear-gradient(160deg, #2D6F54, #1E5A42)",
    successGradient: "linear-gradient(180deg, #2D6F54 0%, #1E5A42 100%)",
    balanceCard: "rgba(255,255,255,0.10)",
    balanceCardBorder: "rgba(255,255,255,0.12)",
    balanceSubCard: "rgba(255,255,255,0.12)",
    headerText: "#FFFFFF",
    headerTextSub: "rgba(255,255,255,0.7)",
    headerIcon: "rgba(255,255,255,0.15)",
    quickActionBg: "#FFFFFF",
    quickActionShadow: "0 2px 8px rgba(0,0,0,0.04)",
    sectionBg: "#FFFFFF",
    logoutBg: "#FEF2F2",
    logoutText: "#DC2626",
    keypadBg: "#F3F4F6",
    pinDotActive: "#2D6F54",
    pinDotInactive: "#E5E7EB",
    scannerBg: "#000000",
    notchBg: "#1A1D21",
    frameBorder: "#1A1D21",
    frameOuterBorder: "#333",
    frameShellBg: "#E8ECF0",
  },
  dark: {
    key: "dark",
    label: "Dark",
    emoji: "🌙",
    primary: "#3D9970",
    primaryLight: "#4DB882",
    primaryDark: "#2D7A58",
    primaryFaded: "rgba(61,153,112,0.15)",
    primaryGlow: "rgba(61,153,112,0.20)",
    primarySurface: "rgba(61,153,112,0.08)",
    accent: "#F5A623",
    accentLight: "rgba(245,166,35,0.15)",
    bg: "#141518",
    bgAlt: "#1A1B1F",
    card: "#1E2024",
    cardAlt: "#25272C",
    cardBorder: "#2E3036",
    headerGradientStart: "#1A2E24",
    headerGradientEnd: "#0F1D16",
    text: "#E8EAED",
    textSecondary: "#8B9099",
    textLight: "#5C6370",
    textInverse: "#FFFFFF",
    border: "#2E3036",
    borderLight: "#25272C",
    divider: "#25272C",
    success: "#4ADE80",
    error: "#F87171",
    warning: "#FBBF24",
    inputBg: "#25272C",
    inputBorder: "#353840",
    inputFocus: "#3D9970",
    skeleton: "#2E3036",
    overlay: "rgba(0,0,0,0.7)",
    shadow: "rgba(0,0,0,0.25)",
    shadowMd: "rgba(0,0,0,0.35)",
    statusBar: "#1A2E24",
    navBg: "#1A1B1F",
    navBorder: "#2E3036",
    navInactive: "#5C6370",
    tabBg: "#25272C",
    tagBg: "rgba(99,102,241,0.15)",
    tagText: "#A5B4FC",
    qrCardBg: "linear-gradient(160deg, #1A3D2C, #0F2A1D)",
    successGradient: "linear-gradient(180deg, #1A3D2C 0%, #0F2A1D 100%)",
    balanceCard: "rgba(255,255,255,0.05)",
    balanceCardBorder: "rgba(255,255,255,0.08)",
    balanceSubCard: "rgba(255,255,255,0.06)",
    headerText: "#FFFFFF",
    headerTextSub: "rgba(255,255,255,0.6)",
    headerIcon: "rgba(255,255,255,0.10)",
    quickActionBg: "#1E2024",
    quickActionShadow: "0 2px 8px rgba(0,0,0,0.2)",
    sectionBg: "#1E2024",
    logoutBg: "rgba(248,113,113,0.1)",
    logoutText: "#F87171",
    keypadBg: "#25272C",
    pinDotActive: "#3D9970",
    pinDotInactive: "#353840",
    scannerBg: "#000000",
    notchBg: "#000000",
    frameBorder: "#000000",
    frameOuterBorder: "#1A1B1F",
    frameShellBg: "#0A0A0C",
  },
  midnight: {
    key: "midnight",
    label: "Midnight",
    emoji: "🌌",
    primary: "#50B488",
    primaryLight: "#6CCAA0",
    primaryDark: "#3D9970",
    primaryFaded: "rgba(80,180,136,0.12)",
    primaryGlow: "rgba(80,180,136,0.18)",
    primarySurface: "rgba(80,180,136,0.06)",
    accent: "#FFB84D",
    accentLight: "rgba(255,184,77,0.12)",
    bg: "#000000",
    bgAlt: "#0A0A0A",
    card: "#111111",
    cardAlt: "#1A1A1A",
    cardBorder: "#222222",
    headerGradientStart: "#0A1F15",
    headerGradientEnd: "#050F0A",
    text: "#F0F2F4",
    textSecondary: "#7A8290",
    textLight: "#4A5060",
    textInverse: "#FFFFFF",
    border: "#222222",
    borderLight: "#1A1A1A",
    divider: "#1A1A1A",
    success: "#4ADE80",
    error: "#F87171",
    warning: "#FBBF24",
    inputBg: "#1A1A1A",
    inputBorder: "#2A2A2A",
    inputFocus: "#50B488",
    skeleton: "#222222",
    overlay: "rgba(0,0,0,0.8)",
    shadow: "rgba(0,0,0,0.4)",
    shadowMd: "rgba(0,0,0,0.5)",
    statusBar: "#0A1F15",
    navBg: "#0A0A0A",
    navBorder: "#1A1A1A",
    navInactive: "#4A5060",
    tabBg: "#1A1A1A",
    tagBg: "rgba(129,140,248,0.12)",
    tagText: "#A5B4FC",
    qrCardBg: "linear-gradient(160deg, #0F2E1F, #071A10)",
    successGradient: "linear-gradient(180deg, #0F2E1F 0%, #071A10 100%)",
    balanceCard: "rgba(255,255,255,0.04)",
    balanceCardBorder: "rgba(255,255,255,0.06)",
    balanceSubCard: "rgba(255,255,255,0.05)",
    headerText: "#FFFFFF",
    headerTextSub: "rgba(255,255,255,0.5)",
    headerIcon: "rgba(255,255,255,0.08)",
    quickActionBg: "#111111",
    quickActionShadow: "0 2px 10px rgba(0,0,0,0.4)",
    sectionBg: "#111111",
    logoutBg: "rgba(248,113,113,0.08)",
    logoutText: "#F87171",
    keypadBg: "#1A1A1A",
    pinDotActive: "#50B488",
    pinDotInactive: "#2A2A2A",
    scannerBg: "#000000",
    notchBg: "#000000",
    frameBorder: "#000000",
    frameOuterBorder: "#111111",
    frameShellBg: "#050505",
  },
};

const ThemeContext = createContext(THEMES.light);
const useTheme = () => useContext(ThemeContext);
const CURRENCY = (amt) => `$${amt.toFixed(2)}`;

// ============================================================
// ICONS
// ============================================================
const I = {
  Back: () => <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>,
  Eye: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>,
  EyeOff: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>,
  Bell: () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#FFF" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>,
  CheckW: () => <svg width="64" height="64" fill="none" viewBox="0 0 24 24" stroke="#FFF" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  Fp: () => { const T = useTheme(); return <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke={T.primary} strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 10v4m0 0a2 2 0 104 0v-2a6 6 0 00-12 0v2a8 8 0 0016 0v-1M8 12v1a4 4 0 008 0v-1a4 4 0 00-8 0z"/></svg>; },
  Ph: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>,
  Sh: () => { const T = useTheme(); return <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke={T.primary} strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>; },
  Dl: () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>,
  Shr: () => <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>,
  Sc: () => <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4h4M4 4v4m16-4h-4m4 0v4M4 20h4m-4 0v-4m16 4h-4m4 0v-4"/><rect x="7" y="7" width="10" height="10" rx="1" strokeDasharray="2 2"/></svg>,
  Us: () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>,
  Wl: () => { const T = useTheme(); return <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke={T.primary} strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-3M16 14a1 1 0 100-2 1 1 0 000 2z"/></svg>; },
  Sd: () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-5 5m5-5l5 5"/></svg>,
  X: () => <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>,
  Ch: () => { const T = useTheme(); return <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke={T.textLight} strokeWidth="2"><path strokeLinecap="round" d="M9 5l7 7-7 7"/></svg>; },
  Ck: () => { const T = useTheme(); return <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke={T.primary} strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>; },
};

// ============================================================
// QR CODE
// ============================================================
function QRCode({ data, size = 180 }) {
  const T = useTheme();
  const seed = data.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const g = 21, cs = size / g, cells = [];
  for (let r = 0; r < g; r++) for (let c = 0; c < g; c++) {
    const tl = r < 7 && c < 7, tr = r < 7 && c >= g - 7, bl = r >= g - 7 && c < 7;
    if (tl || tr || bl) { const fr = tl ? r : tr ? r : r-(g-7), fc = tl ? c : tr ? c-(g-7) : c; cells.push({r,c,f:(fr===0||fr===6||fc===0||fc===6)||(fr>=2&&fr<=4&&fc>=2&&fc<=4)}); }
    else cells.push({r,c,f:((seed*(r*g+c+1)*31)%100)<45});
  }
  return (<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}><rect width={size} height={size} fill={T.key==="light"?"#FFF":T.card} rx="4"/>{cells.filter(c=>c.f).map((c,i)=><rect key={i} x={c.c*cs} y={c.r*cs} width={cs} height={cs} fill={T.primaryDark} rx={0.5}/>)}</svg>);
}

// ============================================================
// COMPONENTS
// ============================================================
function PhoneFrame({ children }) {
  const T = useTheme();
  return (
    <div style={{ display:"flex",justifyContent:"center",alignItems:"center",minHeight:"100vh",background:T.frameShellBg,fontFamily:"'DM Sans','Segoe UI',system-ui,sans-serif",transition:"background 0.4s" }}>
      <div style={{ width:390,height:844,borderRadius:44,overflow:"hidden",background:T.bg,position:"relative",boxShadow:`0 25px 80px ${T.shadow},0 0 0 11px ${T.frameBorder},0 0 0 13px ${T.frameOuterBorder}`,transition:"all 0.4s" }}>
        <div style={{ height:54,background:T.statusBar,display:"flex",alignItems:"flex-end",justifyContent:"space-between",padding:"0 28px 6px",position:"relative",zIndex:100,transition:"background 0.4s" }}>
          <span style={{color:"#FFF",fontSize:14,fontWeight:600}}>9:41</span>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            <svg width="16" height="12" fill="#FFF" viewBox="0 0 16 12"><rect x="0" y="5" width="3" height="7" rx=".5"/><rect x="4.5" y="3" width="3" height="9" rx=".5"/><rect x="9" y="1" width="3" height="11" rx=".5"/><rect x="13" y="0" width="3" height="12" rx=".5" opacity=".4"/></svg>
            <svg width="26" height="12" viewBox="0 0 26 12"><rect x="0" y="1" width="22" height="10" rx="2" stroke="#FFF" strokeWidth="1" fill="none"/><rect x="23" y="4" width="2" height="4" rx=".5" fill="#FFF" opacity=".5"/><rect x="1.5" y="2.5" width="17" height="7" rx="1" fill="#FFF"/></svg>
          </div>
        </div>
        <div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:150,height:34,background:T.notchBg,borderRadius:"0 0 20px 20px",zIndex:200}}/>
        <div style={{height:"calc(100% - 54px)",overflow:"hidden",position:"relative"}}>{children}</div>
        <div style={{position:"absolute",bottom:8,left:"50%",transform:"translateX(-50%)",width:134,height:5,background:T.text,borderRadius:3,opacity:.15,zIndex:200}}/>
      </div>
    </div>
  );
}
function Header({title,onBack,right}){const T=useTheme();return(<div style={{height:56,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 16px",background:`linear-gradient(160deg,${T.headerGradientStart},${T.headerGradientEnd})`,color:T.headerText,transition:"background 0.4s"}}>{onBack?<button onClick={onBack} style={{background:"none",border:"none",color:"inherit",cursor:"pointer",padding:4}}><I.Back/></button>:<div style={{width:32}}/>}<span style={{fontSize:17,fontWeight:600,letterSpacing:-.3}}>{title}</span>{right||<div style={{width:32}}/>}</div>);}
function Btn({children,onClick,disabled,style:s}){const T=useTheme();return(<button onClick={onClick} disabled={disabled} style={{width:"100%",padding:"16px 24px",borderRadius:14,background:disabled?T.skeleton:T.primary,color:"#FFF",border:"none",fontSize:16,fontWeight:600,cursor:disabled?"default":"pointer",boxShadow:disabled?"none":`0 4px 16px ${T.primaryGlow}`,transition:"all .25s",letterSpacing:-.2,fontFamily:"inherit",...s}}>{children}</button>);}
function Btn2({children,onClick,style:s}){const T=useTheme();return(<button onClick={onClick} style={{width:"100%",padding:"14px 24px",borderRadius:14,background:"transparent",color:T.primary,border:`2px solid ${T.primary}`,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .25s",...s}}>{children}</button>);}
function Inp({label,value,onChange,placeholder,type="text",icon}){const T=useTheme();const[show,setShow]=useState(false);const isPw=type==="password";return(<div style={{marginBottom:16}}>{label&&<label style={{fontSize:13,fontWeight:600,color:T.textSecondary,marginBottom:6,display:"block"}}>{label}</label>}<div style={{display:"flex",alignItems:"center",border:`1.5px solid ${T.inputBorder}`,borderRadius:12,padding:"0 14px",background:T.inputBg,transition:"all .3s"}}>{icon&&<span style={{marginRight:10,color:T.textSecondary}}>{icon}</span>}<input type={isPw&&!show?"password":"text"} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{flex:1,border:"none",outline:"none",padding:"14px 0",fontSize:15,fontFamily:"inherit",color:T.text,background:"transparent"}}/>{isPw&&<button onClick={()=>setShow(!show)} style={{background:"none",border:"none",cursor:"pointer",color:T.textSecondary}}>{show?<I.EyeOff/>:<I.Eye/>}</button>}</div></div>);}
function OTP({length=6,value,onChange}){const T=useTheme();const refs=useRef([]);const d=value.split("");return(<div style={{display:"flex",gap:10,justifyContent:"center"}}>{Array.from({length}).map((_,i)=><input key={i} ref={el=>refs.current[i]=el} type="text" inputMode="numeric" maxLength={1} value={d[i]||""} onChange={e=>{if(!/^\d?$/.test(e.target.value))return;const n=[...d];n[i]=e.target.value;onChange(n.join(""));if(e.target.value&&i<length-1)refs.current[i+1]?.focus();}} onKeyDown={e=>{if(e.key==="Backspace"&&!d[i]&&i>0)refs.current[i-1]?.focus();}} style={{width:48,height:56,borderRadius:12,border:`2px solid ${d[i]?T.primary:T.inputBorder}`,textAlign:"center",fontSize:22,fontWeight:700,fontFamily:"inherit",outline:"none",color:T.text,background:d[i]?T.primaryFaded:T.inputBg,transition:"all .2s"}}/>)}</div>);}
function PIN({value,onChange,label="Enter your PIN"}){const T=useTheme();return(<div style={{textAlign:"center"}}><p style={{fontSize:16,color:T.textSecondary,marginBottom:24}}>{label}</p><div style={{display:"flex",gap:12,justifyContent:"center",marginBottom:32}}>{[0,1,2,3,4,5].map(i=><div key={i} style={{width:16,height:16,borderRadius:8,background:i<value.length?T.pinDotActive:T.pinDotInactive,transition:"all .15s",transform:i<value.length?"scale(1.2)":"scale(1)"}}/>)}</div><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,maxWidth:280,margin:"0 auto"}}>{[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((k,i)=><button key={i} onClick={()=>{if(k==="")return;if(k==="⌫")onChange(value.slice(0,-1));else if(value.length<6)onChange(value+k);}} style={{width:72,height:56,borderRadius:14,border:"none",background:k===""?"transparent":T.keypadBg,fontSize:k==="⌫"?20:24,fontWeight:600,cursor:k===""?"default":"pointer",color:T.text,fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto",transition:"background .3s"}}>{k}</button>)}</div></div>);}
function Nav({active,onNavigate}){const T=useTheme();const items=[{key:"home",label:"Home",d:"M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z"},{key:"transfer",label:"Transfer",d:"M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"},{key:"qr",label:"QR Pay"},{key:"payment",label:"Payments",d:"M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"},{key:"more",label:"More"}];return(<div style={{position:"absolute",bottom:0,left:0,right:0,height:80,background:T.navBg,borderTop:`1px solid ${T.navBorder}`,display:"flex",alignItems:"flex-start",justifyContent:"space-around",paddingTop:8,paddingBottom:20,zIndex:50,transition:"all .4s"}}>{items.map(it=>{const isQR=it.key==="qr",isMore=it.key==="more",isA=active===it.key,col=isA?T.primary:T.navInactive;return(<button key={it.key} onClick={()=>onNavigate(it.key)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",padding:0,position:"relative",top:isQR?-18:0}}>{isQR?<div style={{width:56,height:56,borderRadius:16,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 16px ${T.primaryGlow}`,transform:isA?"scale(1.08)":"scale(1)",transition:"all .2s"}}><svg width="24" height="24" fill="#FFF" viewBox="0 0 24 24"><path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm10-2h2v2h-2v-2zm4 0h2v2h-2v-2zm-4 4h2v2h-2v-2zm4 0h2v2h-2v-2zm-2 2h2v2h-2v-2z"/></svg></div>:isMore?<svg width="24" height="24" fill={col} viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>:<svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke={col} strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d={it.d}/></svg>}<span style={{fontSize:10,fontWeight:isA?700:500,color:col,marginTop:isQR?4:0,transition:"color .3s"}}>{it.label}</span></button>);})}</div>);}
function Success({title,subtitle,details,onDone,buttonText="Done"}){const T=useTheme();return(<div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32,background:T.successGradient}}><div style={{width:100,height:100,borderRadius:50,background:"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:24}}><I.CheckW/></div><h2 style={{color:"#FFF",fontSize:22,fontWeight:700,textAlign:"center",marginBottom:8}}>{title}</h2>{subtitle&&<p style={{color:"rgba(255,255,255,.8)",fontSize:14,textAlign:"center",marginBottom:24,lineHeight:1.5}}>{subtitle}</p>}{details&&<div style={{background:"rgba(255,255,255,.10)",borderRadius:16,padding:20,width:"100%",marginBottom:32}}>{details.map(([l,v],i)=><div key={i} style={{display:"flex",justifyContent:"space-between",marginBottom:i<details.length-1?12:0}}><span style={{color:"rgba(255,255,255,.7)",fontSize:13}}>{l}</span><span style={{color:"#FFF",fontSize:13,fontWeight:600}}>{v}</span></div>)}</div>}<Btn onClick={onDone} style={{background:"#FFF",color:T.primary}}>{buttonText}</Btn></div>);}
function ThemeSwitch({current,onChange}){const T=useTheme();return(<div style={{display:"flex",gap:6,padding:4,borderRadius:14,background:T.bgAlt,transition:"background .4s"}}>{Object.values(THEMES).map(theme=><button key={theme.key} onClick={()=>onChange(theme.key)} style={{flex:1,padding:"10px 4px",borderRadius:10,border:"none",background:current===theme.key?T.card:"transparent",boxShadow:current===theme.key?`0 2px 8px ${T.shadow}`:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4,transition:"all .3s"}}><span style={{fontSize:16}}>{theme.emoji}</span><span style={{fontSize:10,fontWeight:current===theme.key?700:500,color:current===theme.key?T.primary:T.textSecondary,transition:"color .3s"}}>{theme.label}</span></button>)}</div>);}

// ============================================================
// APP
// ============================================================
export default function App() {
  const [themeName, setThemeName] = useState("light");
  const T = THEMES[themeName];
  const [screen, setScreen] = useState("splash");
  const [activeTab, setActiveTab] = useState("home");
  const [balVis, setBalVis] = useState(true);
  const [obType, setObType] = useState(null);
  const [obStep, setObStep] = useState(0);
  const [accNum, setAccNum] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [pin, setPin] = useState("");
  const [cPin, setCPin] = useState("");
  const [lPin, setLPin] = useState("");
  const [tType, setTType] = useState(null);
  const [tStep, setTStep] = useState(0);
  const [tAmt, setTAmt] = useState("");
  const [tDest, setTDest] = useState("");
  const [tNote, setTNote] = useState("");
  const [qrM, setQrM] = useState(null);
  const [qrA, setQrA] = useState("");
  const [spStep, setSpStep] = useState(0);
  const [pType, setPType] = useState(null);
  const [pStep, setPStep] = useState(0);
  const nav = s => setScreen(s);

  useEffect(()=>{if(screen==="splash"){const t=setTimeout(()=>nav("welcome"),2200);return()=>clearTimeout(t);}},[screen]);
  useEffect(()=>{if(otp.length===6&&screen==="onboard"){const t=setTimeout(()=>setObStep(s=>s+1),600);return()=>clearTimeout(t);}},[otp,screen]);
  useEffect(()=>{if(lPin.length===6&&screen==="login"){const t=setTimeout(()=>{setLPin("");nav("main");setActiveTab("home");},500);return()=>clearTimeout(t);}},[lPin,screen]);

  const wrap = c => <ThemeContext.Provider value={T}>{c}</ThemeContext.Provider>;

  // SPLASH
  if(screen==="splash")return wrap(<PhoneFrame><div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:`linear-gradient(160deg,${T.headerGradientStart},${T.headerGradientEnd},${T.key==="light"?"#163D2E":"#050F0A"})`}}><div style={{width:88,height:88,borderRadius:22,background:"rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20,border:"1px solid rgba(255,255,255,.15)"}}><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="7" cy="14" r="1" fill="#FFF"/></svg></div><h1 style={{color:"#FFF",fontSize:28,fontWeight:700,letterSpacing:-.5,marginBottom:4}}>SereyBank</h1><p style={{color:"rgba(255,255,255,.5)",fontSize:13,letterSpacing:2,fontWeight:500,textTransform:"uppercase"}}>Mobile Banking</p><div style={{marginTop:48}}><div style={{width:36,height:36,border:"3px solid rgba(255,255,255,.2)",borderTopColor:"#FFF",borderRadius:"50%",animation:"spin .8s linear infinite"}}/></div><style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style></div></PhoneFrame>);

  // WELCOME
  if(screen==="welcome")return wrap(<PhoneFrame><div style={{height:"100%",display:"flex",flexDirection:"column",background:`linear-gradient(180deg,${T.headerGradientStart},${T.headerGradientEnd})`,padding:"0 28px"}}><div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><div style={{width:140,height:140,borderRadius:"50%",marginBottom:32,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)",display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.08)",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="1.2"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 18h.01"/><circle cx="12" cy="10" r="3" strokeDasharray="2 1.5"/></svg></div></div><h1 style={{color:"#FFF",fontSize:26,fontWeight:700,textAlign:"center",marginBottom:12,lineHeight:1.3}}>Welcome to SereyBank</h1><p style={{color:"rgba(255,255,255,.6)",fontSize:14,textAlign:"center",lineHeight:1.6,maxWidth:300}}>Your money, your way. Transfer, pay, and manage with Bakong integration.</p></div><div style={{paddingBottom:48}}><Btn onClick={()=>{setObType("activate");setObStep(0);nav("onboard");}} style={{background:"#FFF",color:T.primary,marginBottom:12}}>Activate Mobile Banking</Btn><Btn2 onClick={()=>{setObType("new");setObStep(0);nav("onboard");}} style={{color:"#FFF",borderColor:"rgba(255,255,255,.3)"}}>Open New Account</Btn2><button onClick={()=>nav("login")} style={{width:"100%",marginTop:16,background:"none",border:"none",color:"rgba(255,255,255,.6)",fontSize:14,cursor:"pointer",fontFamily:"inherit",padding:8}}>Already registered? <span style={{fontWeight:700,color:"#FFF"}}>Sign In</span></button></div></div></PhoneFrame>);

  // ONBOARD
  if(screen==="onboard"){const isA=obType==="activate",total=isA?6:7,prog=((obStep+1)/total)*100,cs=isA?2:3,ps=isA?3:4,cps=isA?4:5,bs=isA?5:6;
    const step=()=>{
      if(obStep===0)return<div style={{padding:"20px 24px"}}><h2 style={{fontSize:22,fontWeight:700,color:T.text,marginBottom:8}}>{isA?"Activate Your Account":"Create Your Account"}</h2><p style={{fontSize:14,color:T.textSecondary,marginBottom:28,lineHeight:1.5}}>{isA?"Enter your account number and phone.":"Enter your phone number to begin."}</p>{isA&&<Inp label="Account Number" value={accNum} onChange={setAccNum} placeholder="Enter account number" icon={<I.Wl/>}/>}<Inp label="Phone Number" value={phone} onChange={setPhone} placeholder="+855 XX XXX XXXX" icon={<I.Ph/>}/><div style={{marginTop:16}}><Btn onClick={()=>setObStep(1)} disabled={isA?!accNum||!phone:!phone}>Continue</Btn></div></div>;
      if(obStep===1)return<div style={{padding:"20px 24px",textAlign:"center"}}><div style={{width:64,height:64,borderRadius:16,background:T.primaryFaded,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}><I.Sh/></div><h2 style={{fontSize:22,fontWeight:700,color:T.text,marginBottom:8}}>Verify Your Number</h2><p style={{fontSize:14,color:T.textSecondary,marginBottom:28,lineHeight:1.5}}>We sent a 6-digit code to<br/><strong style={{color:T.text}}>{phone||"+855 12 345 678"}</strong></p><OTP value={otp} onChange={setOtp}/><p style={{fontSize:13,color:T.textLight,marginTop:24}}>Didn't receive? <span style={{color:T.primary,fontWeight:600,cursor:"pointer"}}>Resend 0:45</span></p></div>;
      if(obStep===2&&!isA)return<div style={{padding:"20px 24px",textAlign:"center"}}><div style={{width:64,height:64,borderRadius:16,background:T.primaryFaded,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",color:T.primary}}><I.Us/></div><h2 style={{fontSize:22,fontWeight:700,color:T.text,marginBottom:8}}>Verify Your Identity</h2><p style={{fontSize:14,color:T.textSecondary,marginBottom:28}}>Prepare your National ID or Passport.</p><div onClick={()=>setObStep(3)} style={{background:T.primaryFaded,borderRadius:16,padding:20,marginBottom:16,border:`1px dashed ${T.primary}`,cursor:"pointer"}}><svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke={T.primary} strokeWidth="1.5" style={{margin:"0 auto 8px",display:"block"}}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M15 9h2m-2 3h2M3 17l4-4 2 2 4-4 4 4"/></svg><p style={{fontSize:14,fontWeight:600,color:T.primary}}>Scan ID Document</p></div><div onClick={()=>setObStep(3)} style={{background:T.cardAlt,borderRadius:16,padding:20,border:`1px dashed ${T.border}`,cursor:"pointer"}}><svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke={T.textSecondary} strokeWidth="1.5" style={{margin:"0 auto 8px",display:"block"}}><circle cx="12" cy="10" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg><p style={{fontSize:14,fontWeight:600,color:T.text}}>Take a Selfie</p></div></div>;
      if(obStep===cs)return<div style={{padding:"20px 24px"}}><h2 style={{fontSize:22,fontWeight:700,color:T.text,marginBottom:8}}>Create Your Login</h2><p style={{fontSize:14,color:T.textSecondary,marginBottom:28}}>Set up username and password.</p><Inp label="Username" value={user} onChange={setUser} placeholder="Choose a username" icon={<I.Us/>}/><Inp label="Password" value={pass} onChange={setPass} placeholder="Create a strong password" type="password"/><Btn onClick={()=>setObStep(s=>s+1)} disabled={!user||!pass}>Continue</Btn></div>;
      if(obStep===ps)return<div style={{padding:"20px 24px"}}><h2 style={{fontSize:22,fontWeight:700,color:T.text,marginBottom:8,textAlign:"center"}}>Set Your PIN</h2><div style={{marginTop:16}}><PIN value={pin} onChange={v=>{setPin(v);if(v.length===6)setTimeout(()=>setObStep(s=>s+1),400);}}/></div></div>;
      if(obStep===cps)return<div style={{padding:"20px 24px"}}><h2 style={{fontSize:22,fontWeight:700,color:T.text,marginBottom:8,textAlign:"center"}}>Confirm PIN</h2><div style={{marginTop:16}}><PIN value={cPin} onChange={v=>{setCPin(v);if(v.length===6)setTimeout(()=>setObStep(s=>s+1),400);}} label="Re-enter 6-digit PIN"/></div></div>;
      if(obStep===bs)return<div style={{padding:"20px 24px",textAlign:"center"}}><div style={{width:100,height:100,borderRadius:50,background:T.primaryFaded,display:"flex",alignItems:"center",justifyContent:"center",margin:"20px auto"}}><I.Fp/></div><h2 style={{fontSize:22,fontWeight:700,color:T.text,marginBottom:8}}>Enable Biometric Login</h2><p style={{fontSize:14,color:T.textSecondary,marginBottom:32,lineHeight:1.5}}>Use fingerprint or Face ID for quick access.</p><Btn onClick={()=>nav("ob-ok")}>Enable Biometrics</Btn><button onClick={()=>nav("ob-ok")} style={{width:"100%",marginTop:12,background:"none",border:"none",color:T.textSecondary,fontSize:14,cursor:"pointer",fontFamily:"inherit",padding:12}}>Skip for now</button></div>;
      return null;
    };
    return wrap(<PhoneFrame><div style={{height:"100%",display:"flex",flexDirection:"column",background:T.card,transition:"background .4s"}}><div style={{display:"flex",alignItems:"center",padding:"12px 16px",borderBottom:`1px solid ${T.border}`}}><button onClick={()=>obStep>0?setObStep(s=>s-1):nav("welcome")} style={{background:"none",border:"none",cursor:"pointer",color:T.text,padding:4}}><I.Back/></button><div style={{flex:1,margin:"0 16px"}}><div style={{height:4,background:T.skeleton,borderRadius:2}}><div style={{height:4,background:T.primary,borderRadius:2,width:`${prog}%`,transition:"width .4s"}}/></div></div><span style={{fontSize:12,color:T.textSecondary,fontWeight:600}}>{obStep+1}/{total}</span></div><div style={{flex:1,overflowY:"auto"}}>{step()}</div></div></PhoneFrame>);
  }
  if(screen==="ob-ok")return wrap(<PhoneFrame><Success title="You're All Set! 🎉" subtitle={obType==="activate"?"Mobile banking activated!":"New account created!"} details={[["Account","****4821"],["Username",user||"john_doe"],["Status","Active"],["Biometric","Enabled"]]} onDone={()=>nav("login")} buttonText="Sign In Now"/></PhoneFrame>);

  // LOGIN
  if(screen==="login")return wrap(<PhoneFrame><div style={{height:"100%",display:"flex",flexDirection:"column",background:T.card,transition:"background .4s"}}><div style={{background:`linear-gradient(160deg,${T.headerGradientStart},${T.headerGradientEnd})`,padding:"32px 24px 40px",textAlign:"center",borderRadius:"0 0 32px 32px"}}><div style={{width:64,height:64,borderRadius:16,background:"rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg></div><h2 style={{color:"#FFF",fontSize:20,fontWeight:700}}>Welcome Back</h2><p style={{color:"rgba(255,255,255,.6)",fontSize:13,marginTop:4}}>Enter PIN to continue</p></div><div style={{flex:1,padding:"32px 24px",display:"flex",flexDirection:"column"}}><PIN value={lPin} onChange={setLPin}/><div style={{flex:1}}/><div style={{textAlign:"center",paddingBottom:24}}><button onClick={()=>nav("welcome")} style={{background:"none",border:"none",color:T.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Forgot PIN?</button></div></div></div></PhoneFrame>);

  // MAIN
  if(screen==="main"){
    const hn=tab=>{setActiveTab(tab);if(tab==="qr")setQrM(null);setTType(null);setTStep(0);setPType(null);setPStep(0);};
    // HOME
    const home=()=><div style={{height:"100%",overflowY:"auto",paddingBottom:90}}><div style={{background:`linear-gradient(160deg,${T.headerGradientStart},${T.headerGradientEnd})`,padding:"4px 20px 28px",borderRadius:"0 0 28px 28px",transition:"background .4s"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}><div style={{display:"flex",alignItems:"center",gap:12}}><div style={{width:42,height:42,borderRadius:14,background:T.headerIcon,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:18}}>👤</span></div><div><p style={{color:T.headerTextSub,fontSize:12}}>Good morning</p><p style={{color:T.headerText,fontSize:16,fontWeight:700}}>Sokha Vann</p></div></div><button style={{background:T.headerIcon,border:"none",borderRadius:12,padding:10,cursor:"pointer",position:"relative"}}><I.Bell/><div style={{position:"absolute",top:6,right:6,width:8,height:8,borderRadius:4,background:T.accent}}/></button></div><div style={{background:T.balanceCard,borderRadius:20,padding:20,border:`1px solid ${T.balanceCardBorder}`}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><p style={{color:T.headerTextSub,fontSize:13}}>Total Balance</p><button onClick={()=>setBalVis(!balVis)} style={{background:"none",border:"none",color:T.headerTextSub,cursor:"pointer"}}>{balVis?<I.Eye/>:<I.EyeOff/>}</button></div><h1 style={{color:T.headerText,fontSize:32,fontWeight:800,letterSpacing:-1,marginBottom:4}}>{balVis?"$12,458.50":"••••••••"}</h1><p style={{color:"rgba(255,255,255,.5)",fontSize:12}}>{balVis?"៛50,820,375":"••••••••"} KHR</p><div style={{display:"flex",gap:8,marginTop:16}}>{[["Savings •4821","$8,458.50"],["Current •7392","$4,000.00"]].map(([l,a],i)=><div key={i} style={{flex:1,background:T.balanceSubCard,borderRadius:10,padding:"10px 12px"}}><p style={{color:"rgba(255,255,255,.5)",fontSize:10}}>{l}</p><p style={{color:T.headerText,fontSize:14,fontWeight:700}}>{balVis?a:"••••"}</p></div>)}</div></div></div><div style={{padding:"20px 20px 0"}}><p style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:14}}>Quick Actions</p><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>{[{icon:<I.Sd/>,label:"Transfer",color:T.key==="light"?"#EBF5FF":"rgba(37,99,235,.12)",ic:"#2563EB",a:()=>hn("transfer")},{icon:<I.Sc/>,label:"Scan QR",color:T.primaryFaded,ic:T.primary,a:()=>{hn("qr");setTimeout(()=>setQrM("scan"),0);}},{icon:<div style={{width:22,height:22,borderRadius:4,background:"linear-gradient(135deg,#0052CC,#0747A6)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#FFF",fontSize:10,fontWeight:800}}>B</span></div>,label:"Bakong",color:T.key==="light"?"#EEF0FF":"rgba(79,70,229,.12)",ic:"#4F46E5",a:()=>{setActiveTab("transfer");setTType("bakong");setTStep(1);}},{icon:<I.Ph/>,label:"Top Up",color:T.key==="light"?"#FFF3E0":"rgba(245,124,0,.12)",ic:"#F57C00",a:()=>{setActiveTab("payment");setPType("topup");setPStep(1);}}].map((it,i)=><button key={i} onClick={it.a} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:"14px 8px",borderRadius:16,border:"none",background:T.quickActionBg,cursor:"pointer",boxShadow:T.quickActionShadow,transition:"all .3s"}}><div style={{width:44,height:44,borderRadius:12,background:it.color,display:"flex",alignItems:"center",justifyContent:"center",color:it.ic}}>{it.icon}</div><span style={{fontSize:11,fontWeight:600,color:T.text}}>{it.label}</span></button>)}</div></div><div style={{padding:"20px 20px 0"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}><p style={{fontSize:15,fontWeight:700,color:T.text}}>Recent Transactions</p><button style={{background:"none",border:"none",color:T.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>See All</button></div>{[{n:"KHQR Payment",d:"Brown Coffee",a:-4.50,t:"Today, 9:12 AM",i:"☕"},{n:"Bakong Transfer",d:"To Dara Sok",a:-150,t:"Today, 8:30 AM",i:"🔄"},{n:"Salary Received",d:"From ABC Co",a:1850,t:"Yesterday",i:"💰"},{n:"EDC Electricity",d:"Bill Payment",a:-42.30,t:"Jan 28",i:"⚡"},{n:"Cellcard Top-up",d:"Mobile Recharge",a:-5,t:"Jan 27",i:"📱"}].map((tx,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 0",borderBottom:i<4?`1px solid ${T.divider}`:"none"}}><div style={{width:44,height:44,borderRadius:12,background:T.tabBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,transition:"background .3s"}}>{tx.i}</div><div style={{flex:1}}><p style={{fontSize:14,fontWeight:600,color:T.text}}>{tx.n}</p><p style={{fontSize:12,color:T.textSecondary}}>{tx.d}</p></div><div style={{textAlign:"right"}}><p style={{fontSize:14,fontWeight:700,color:tx.a>0?T.success:T.text}}>{tx.a>0?"+":""}{CURRENCY(Math.abs(tx.a))}</p><p style={{fontSize:11,color:T.textLight}}>{tx.t}</p></div></div>)}</div></div>;

    // TRANSFER
    const transfer=()=>{
      if(tType&&tStep>=1){
        if(tStep===1){const bk=tType==="bakong"||tType==="bakong-wallet";return<div style={{height:"100%",display:"flex",flexDirection:"column"}}><Header title={tType==="own"?"Own Account":tType==="bakong"?"Bakong Interbank":tType==="bakong-wallet"?"Bakong Wallet":"Transfer"} onBack={()=>{setTStep(0);setTType(null);}}/><div style={{flex:1,overflowY:"auto",padding:"20px 20px 100px",background:T.bg,transition:"background .4s"}}><Inp label={bk?"Bakong ID / Phone":tType==="own"?"To Account":"Recipient"} value={tDest} onChange={setTDest} placeholder={bk?"+855 12 345 678":"Account number"}/>{bk&&tDest.length>5&&<div style={{background:T.primaryFaded,borderRadius:12,padding:12,marginBottom:16,display:"flex",alignItems:"center",gap:10}}><div style={{width:36,height:36,borderRadius:10,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#FFF",fontSize:14,fontWeight:700}}>DS</span></div><div><p style={{fontSize:14,fontWeight:600,color:T.text}}>Dara Sok</p><p style={{fontSize:12,color:T.textSecondary}}>{tType==="bakong"?"ACLEDA Bank":"Bakong Wallet"}</p></div><I.Ck/></div>}<Inp label="Amount (USD)" value={tAmt} onChange={setTAmt} placeholder="0.00"/>{tAmt&&<p style={{fontSize:12,color:T.textSecondary,marginTop:-8,marginBottom:16}}>≈ ៛{(parseFloat(tAmt||0)*4080).toLocaleString()} KHR</p>}<Inp label="Note (Optional)" value={tNote} onChange={setTNote} placeholder="Add a note"/><Btn onClick={()=>setTStep(2)} disabled={!tAmt||!tDest}>Continue</Btn></div></div>;}
        if(tStep===2)return<div style={{height:"100%",display:"flex",flexDirection:"column"}}><Header title="Confirm Transfer" onBack={()=>setTStep(1)}/><div style={{flex:1,padding:"20px 20px 100px",background:T.bg,transition:"background .4s"}}><div style={{background:T.card,borderRadius:20,padding:24,boxShadow:`0 2px 16px ${T.shadow}`,transition:"all .4s"}}><div style={{textAlign:"center",marginBottom:24}}><p style={{fontSize:13,color:T.textSecondary}}>You are sending</p><h2 style={{fontSize:36,fontWeight:800,color:T.primary,marginTop:4}}>${parseFloat(tAmt||0).toFixed(2)}</h2></div>{[["From","Savings •4821"],["To",tDest||"+855 12 345 678"],["Recipient","Dara Sok"],["Channel",tType==="bakong"?"Bakong Interbank":tType==="bakong-wallet"?"Bakong Wallet":"Internal"],["Note",tNote||"—"],["Fee","Free"]].map(([l,v],i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"12px 0",borderTop:`1px solid ${T.divider}`}}><span style={{fontSize:14,color:T.textSecondary}}>{l}</span><span style={{fontSize:14,fontWeight:600,color:T.text}}>{v}</span></div>)}</div><div style={{marginTop:24}}><Btn onClick={()=>setTStep(3)}>Confirm & Send</Btn></div></div></div>;
        if(tStep===3)return<Success title="Transfer Successful!" subtitle={`$${parseFloat(tAmt||0).toFixed(2)} sent successfully.`} details={[["To","Dara Sok"],["Amount",`$${parseFloat(tAmt||0).toFixed(2)}`],["Channel",tType==="bakong"?"Bakong":"Internal"],["Ref","TRF20260201093012"],["Date","01 Feb 2026"]]} onDone={()=>{setTType(null);setTStep(0);setTAmt("");setTDest("");setTNote("");}}/>;
      }
      return<div style={{height:"100%",overflowY:"auto",paddingBottom:90}}><Header title="Transfer"/><div style={{padding:"16px 20px"}}><p style={{fontSize:14,color:T.textSecondary,marginBottom:16}}>Select transfer type</p>{[{k:"own",i:"🔄",t:"Own Account",d:"Between your accounts"},{k:"intra",i:"🏦",t:"Same Bank",d:"To another SereyBank account"},{k:"bakong",i:"🌐",t:"Bakong Interbank",d:"Transfer via Bakong",tag:"Bakong"},{k:"bakong-wallet",i:"📱",t:"Bakong Wallet",d:"Send to Bakong wallet",tag:"Bakong"},{k:"ncs",i:"🏛️",t:"NCS Transfer",d:"National Clearing System"},{k:"scheduled",i:"📅",t:"Scheduled",d:"Set up recurring transfers"}].map((it,i)=><button key={i} onClick={()=>{setTType(it.k);setTStep(1);}} style={{width:"100%",display:"flex",alignItems:"center",gap:14,padding:16,marginBottom:8,borderRadius:16,background:T.card,border:`1px solid ${T.cardBorder}`,cursor:"pointer",textAlign:"left",boxShadow:`0 1px 4px ${T.shadow}`,transition:"all .3s"}}><div style={{width:48,height:48,borderRadius:14,background:it.tag?T.tagBg:T.tabBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,transition:"background .3s"}}>{it.i}</div><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:6}}><p style={{fontSize:15,fontWeight:600,color:T.text}}>{it.t}</p>{it.tag&&<span style={{fontSize:9,fontWeight:700,color:T.tagText,background:T.tagBg,padding:"2px 6px",borderRadius:4,textTransform:"uppercase",letterSpacing:.5}}>{it.tag}</span>}</div><p style={{fontSize:12,color:T.textSecondary,marginTop:2}}>{it.d}</p></div><I.Ch/></button>)}</div></div>;
    };

    // QR
    const qr=()=>{
      if(qrM==="scan"){
        if(spStep===0)return<div style={{height:"100%",display:"flex",flexDirection:"column",background:T.scannerBg}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 16px",zIndex:10}}><button onClick={()=>{setQrM(null);setSpStep(0);}} style={{background:"none",border:"none",color:"#FFF",cursor:"pointer",padding:4}}><I.X/></button><span style={{color:"#FFF",fontSize:17,fontWeight:600}}>Scan KHQR</span><div style={{width:32}}/></div><div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}><div style={{width:240,height:240,border:"3px solid rgba(255,255,255,.6)",borderRadius:20,position:"relative"}}>{[{top:0,left:0,br:"8px 0 0 0"},{top:0,right:0,br:"0 8px 0 0"},{bottom:0,left:0,br:"0 0 0 8px"},{bottom:0,right:0,br:"0 0 8px 0"}].map((p,i)=><div key={i} style={{position:"absolute",...p,width:24,height:24,borderTop:p.top!==undefined?`3px solid ${T.accent}`:"none",borderBottom:p.bottom!==undefined?`3px solid ${T.accent}`:"none",borderLeft:p.left!==undefined?`3px solid ${T.accent}`:"none",borderRight:p.right!==undefined?`3px solid ${T.accent}`:"none",borderRadius:p.br}}/>)}<div style={{position:"absolute",left:10,right:10,height:2,background:`linear-gradient(90deg,transparent,${T.accent},transparent)`,animation:"sl 2s ease-in-out infinite",top:"50%"}}/></div><style>{`@keyframes sl{0%,100%{top:10%}50%{top:85%}}`}</style></div><div style={{padding:"20px 24px 40px",textAlign:"center"}}><p style={{color:"rgba(255,255,255,.6)",fontSize:14,marginBottom:20}}>Position KHQR within the frame</p><Btn onClick={()=>setSpStep(1)} style={{background:T.accent,boxShadow:"0 4px 16px rgba(245,166,35,.4)"}}>Simulate Scan</Btn></div></div>;
        if(spStep===1)return<div style={{height:"100%",display:"flex",flexDirection:"column",background:T.bg,transition:"background .4s"}}><Header title="Payment Details" onBack={()=>setSpStep(0)}/><div style={{flex:1,padding:20,overflowY:"auto"}}><div style={{textAlign:"center",marginBottom:24}}><div style={{width:64,height:64,borderRadius:16,background:T.primaryFaded,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",fontSize:28}}>☕</div><h3 style={{fontSize:18,fontWeight:700,color:T.text}}>Brown Coffee Sen Sok</h3><p style={{fontSize:13,color:T.textSecondary}}>MC-20241205-0034</p><div style={{display:"inline-flex",alignItems:"center",marginTop:6,background:T.tagBg,padding:"4px 10px",borderRadius:6}}><span style={{fontSize:11,fontWeight:600,color:T.tagText}}>KHQR Verified</span></div></div><Inp label="Amount (USD)" value={tAmt} onChange={setTAmt} placeholder="0.00"/>{tAmt&&<p style={{fontSize:12,color:T.textSecondary,marginTop:-8,marginBottom:16}}>≈ ៛{(parseFloat(tAmt||0)*4080).toLocaleString()} KHR</p>}<div style={{marginBottom:16}}><label style={{fontSize:13,fontWeight:600,color:T.textSecondary,marginBottom:6,display:"block"}}>Pay From</label><div style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",borderRadius:12,background:T.cardAlt,border:`1.5px solid ${T.border}`,transition:"all .3s"}}><div style={{width:36,height:36,borderRadius:10,background:T.primaryFaded,display:"flex",alignItems:"center",justifyContent:"center"}}><I.Wl/></div><div style={{flex:1}}><p style={{fontSize:14,fontWeight:600,color:T.text}}>Savings •4821</p><p style={{fontSize:12,color:T.textSecondary}}>$8,458.50</p></div></div></div><Btn onClick={()=>setSpStep(2)} disabled={!tAmt}>Pay Now</Btn></div></div>;
        if(spStep===2)return<Success title="Payment Successful!" subtitle="KHQR payment processed." details={[["Merchant","Brown Coffee"],["Amount",`$${parseFloat(tAmt||0).toFixed(2)}`],["From","Savings •4821"],["Ref","KHQR20260201094522"],["Date","01 Feb 2026"]]} onDone={()=>{setSpStep(0);setQrM(null);setTAmt("");setActiveTab("home");}} buttonText="Back to Home"/>;
      }
      if(qrM==="myqr")return<div style={{height:"100%",display:"flex",flexDirection:"column",background:T.bg,transition:"background .4s"}}><Header title="My KHQR" onBack={()=>setQrM(null)}/><div style={{flex:1,overflowY:"auto",padding:20}}><div style={{background:T.qrCardBg,borderRadius:24,padding:"28px 24px",textAlign:"center",boxShadow:`0 8px 32px ${T.primaryGlow}`}}><p style={{color:"rgba(255,255,255,.7)",fontSize:13,marginBottom:4}}>Sokha Vann</p><p style={{color:"rgba(255,255,255,.5)",fontSize:12,marginBottom:20}}>Savings •4821</p><div style={{background:T.key==="light"?"#FFF":T.card,borderRadius:16,padding:20,display:"inline-block"}}><QRCode data={`KHQR:SokhaVann:4821:${qrA||"0"}`} size={180}/>{qrA&&<p style={{fontSize:20,fontWeight:800,color:T.primary,marginTop:12}}>${parseFloat(qrA).toFixed(2)}</p>}</div><div style={{display:"inline-flex",marginTop:16,background:"rgba(255,255,255,.12)",padding:"6px 12px",borderRadius:8}}><span style={{fontSize:11,fontWeight:600,color:"#FFF"}}>KHQR Standard</span></div></div><div style={{marginTop:20}}><Inp label="Set Amount (Optional)" value={qrA} onChange={setQrA} placeholder="Dynamic QR amount"/></div><div style={{display:"flex",gap:12,marginTop:8}}><button style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:14,borderRadius:14,background:T.primaryFaded,border:"none",cursor:"pointer",color:T.primary,fontWeight:600,fontSize:14,fontFamily:"inherit"}}><I.Dl/> Save</button><button style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:14,borderRadius:14,background:T.primary,border:"none",cursor:"pointer",color:"#FFF",fontWeight:600,fontSize:14,fontFamily:"inherit",boxShadow:`0 4px 16px ${T.primaryGlow}`}}><I.Shr/> Share</button></div></div></div>;
      return<div style={{height:"100%",overflowY:"auto",paddingBottom:90}}><Header title="QR Pay"/><div style={{padding:20}}><div style={{display:"flex",gap:12,marginBottom:24}}><button onClick={()=>setQrM("scan")} style={{flex:1,padding:"28px 16px",borderRadius:20,background:`linear-gradient(160deg,${T.headerGradientStart},${T.headerGradientEnd})`,border:"none",cursor:"pointer",textAlign:"center",boxShadow:`0 8px 24px ${T.primaryGlow}`}}><div style={{width:56,height:56,borderRadius:16,background:"rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",color:"#FFF"}}><I.Sc/></div><p style={{color:"#FFF",fontSize:16,fontWeight:700}}>Scan & Pay</p><p style={{color:"rgba(255,255,255,.6)",fontSize:12,marginTop:4}}>Scan KHQR</p></button><button onClick={()=>setQrM("myqr")} style={{flex:1,padding:"28px 16px",borderRadius:20,background:T.card,border:`2px solid ${T.cardBorder}`,cursor:"pointer",textAlign:"center",transition:"all .3s"}}><div style={{width:56,height:56,borderRadius:16,background:T.primaryFaded,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",color:T.primary}}><svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="4" height="4" rx=".5"/><path d="M21 14h-3v7h3"/></svg></div><p style={{color:T.text,fontSize:16,fontWeight:700}}>My QR</p><p style={{color:T.textSecondary,fontSize:12,marginTop:4}}>Receive payments</p></button></div><p style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:14}}>Recent QR Payments</p>{[{n:"Brown Coffee",a:4.50,t:"Today",i:"☕"},{n:"Lucky Supermarket",a:23.80,t:"Yesterday",i:"🛒"},{n:"Grab Cambodia",a:3.25,t:"Jan 28",i:"🚗"}].map((it,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",marginBottom:8,borderRadius:14,background:T.card,border:`1px solid ${T.cardBorder}`,transition:"all .3s"}}><div style={{width:40,height:40,borderRadius:10,background:T.tabBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{it.i}</div><div style={{flex:1}}><p style={{fontSize:14,fontWeight:600,color:T.text}}>{it.n}</p><p style={{fontSize:12,color:T.textSecondary}}>{it.t}</p></div><p style={{fontSize:14,fontWeight:700,color:T.text}}>-${it.a.toFixed(2)}</p></div>)}</div></div>;
    };

    // PAYMENT
    const payment=()=>{
      if(pType&&pStep===1){const inf={topup:{t:"Mobile Top-Up",i:"📱",p:["Cellcard","Smart","Metfone"]},electricity:{t:"Electricity",i:"⚡",p:["EDC","EAC"]},water:{t:"Water Supply",i:"💧",p:["PPWSA"]},internet:{t:"Internet & TV",i:"📡",p:["EZECOM","SINET","OneTV"]}}[pType]||{t:"Payment",i:"💳",p:[]};return<div style={{height:"100%",display:"flex",flexDirection:"column"}}><Header title={inf.t} onBack={()=>{setPStep(0);setPType(null);}}/><div style={{flex:1,overflowY:"auto",padding:"20px 20px 100px",background:T.bg,transition:"background .4s"}}><div style={{textAlign:"center",marginBottom:20}}><span style={{fontSize:40}}>{inf.i}</span></div>{inf.p.length>0&&<div style={{marginBottom:16}}><label style={{fontSize:13,fontWeight:600,color:T.textSecondary,marginBottom:8,display:"block"}}>Provider</label><div style={{display:"flex",gap:8}}>{inf.p.map((p,i)=><button key={i} style={{flex:1,padding:"12px 8px",borderRadius:12,border:`2px solid ${i===0?T.primary:T.border}`,background:i===0?T.primaryFaded:T.card,cursor:"pointer",fontSize:13,fontWeight:600,color:i===0?T.primary:T.text,fontFamily:"inherit",transition:"all .3s"}}>{p}</button>)}</div></div>}{pType==="topup"?<><Inp label="Phone Number" value={tDest} onChange={setTDest} placeholder="+855 XX XXX XXXX"/><label style={{fontSize:13,fontWeight:600,color:T.textSecondary,marginBottom:8,display:"block"}}>Amount</label><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:16}}>{["$1","$2","$5","$10","$20","$50"].map((a,i)=><button key={i} onClick={()=>setTAmt(a.slice(1))} style={{padding:14,borderRadius:12,border:`2px solid ${tAmt===a.slice(1)?T.primary:T.border}`,background:tAmt===a.slice(1)?T.primaryFaded:T.card,cursor:"pointer",fontSize:16,fontWeight:700,color:tAmt===a.slice(1)?T.primary:T.text,fontFamily:"inherit",transition:"all .3s"}}>{a}</button>)}</div></>:<><Inp label="Bill Reference" value={tDest} onChange={setTDest} placeholder="Enter reference"/>{tDest.length>3&&<div style={{background:T.cardAlt,borderRadius:12,padding:14,marginBottom:16,border:`1px solid ${T.border}`,transition:"all .3s"}}><p style={{fontSize:13,color:T.textSecondary}}>Outstanding</p><p style={{fontSize:22,fontWeight:800,color:T.text}}>$42.30</p><p style={{fontSize:12,color:T.textSecondary}}>Due: Feb 15, 2026</p></div>}<Inp label="Amount (USD)" value={tAmt} onChange={setTAmt} placeholder="0.00"/></>}<Btn onClick={()=>setPStep(2)} disabled={!tAmt}>Pay Now</Btn></div></div>;}
      if(pType&&pStep===2)return<Success title="Payment Successful!" details={[["Service",pType==="topup"?"Mobile Top-Up":pType==="electricity"?"Electricity":pType==="water"?"Water":"Internet & TV"],["Amount",`$${parseFloat(tAmt||0).toFixed(2)}`],["Ref","PAY20260201101234"],["Date","01 Feb 2026"]]} onDone={()=>{setPType(null);setPStep(0);setTAmt("");setTDest("");}}/>;
      return<div style={{height:"100%",overflowY:"auto",paddingBottom:90}}><Header title="Payments"/><div style={{padding:"16px 20px"}}><p style={{fontSize:14,color:T.textSecondary,marginBottom:16}}>Payment Categories</p><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>{[{k:"topup",i:"📱",l:"Mobile\nTop-up",c:T.key==="light"?"#FFF3E0":"rgba(245,124,0,.12)"},{k:"electricity",i:"⚡",l:"Electricity",c:T.key==="light"?"#FFF9C4":"rgba(245,158,11,.12)"},{k:"water",i:"💧",l:"Water",c:T.key==="light"?"#E3F2FD":"rgba(37,99,235,.12)"},{k:"internet",i:"📡",l:"Internet\n& TV",c:T.key==="light"?"#F3E5F5":"rgba(168,85,247,.12)"},{k:"gov",i:"🏛️",l:"Governance",c:T.key==="light"?"#E8EAF6":"rgba(99,102,241,.12)"},{k:"re",i:"🏠",l:"Real Estate",c:T.key==="light"?"#E0F2F1":"rgba(20,184,166,.12)"},{k:"ins",i:"🛡️",l:"Insurance",c:T.key==="light"?"#FBE9E7":"rgba(239,68,68,.1)"},{k:"edu",i:"🎓",l:"Education",c:T.key==="light"?"#E8F5E9":"rgba(34,197,94,.12)"},{k:"chr",i:"❤️",l:"Charity",c:T.key==="light"?"#FCE4EC":"rgba(236,72,153,.12)"}].map((it,i)=>{const ok=["topup","electricity","water","internet"].includes(it.k);return<button key={i} onClick={()=>{if(ok){setPType(it.k);setPStep(1);}}} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:"18px 8px",borderRadius:16,border:"none",background:T.quickActionBg,cursor:ok?"pointer":"default",boxShadow:T.quickActionShadow,opacity:ok?1:.4,transition:"all .3s"}}><div style={{width:48,height:48,borderRadius:14,background:it.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,transition:"background .3s"}}>{it.i}</div><span style={{fontSize:11,fontWeight:600,color:T.text,textAlign:"center",lineHeight:1.3,whiteSpace:"pre-line"}}>{it.l}</span></button>;})}</div><div style={{marginTop:24}}><p style={{fontSize:15,fontWeight:700,color:T.text,marginBottom:14}}>Loan Repayment</p><div style={{padding:16,borderRadius:16,background:T.card,border:`1px solid ${T.cardBorder}`,boxShadow:`0 2px 8px ${T.shadow}`,transition:"all .3s"}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><p style={{fontSize:14,fontWeight:600,color:T.text}}>Personal Loan •1234</p><span style={{fontSize:11,fontWeight:600,color:T.warning,background:T.accentLight,padding:"2px 8px",borderRadius:4}}>Due Feb 15</span></div><p style={{fontSize:22,fontWeight:800,color:T.text}}>$350.00</p><p style={{fontSize:12,color:T.textSecondary,marginBottom:12}}>Outstanding: $4,200.00</p><Btn2 style={{padding:10,fontSize:13}}>Make Payment</Btn2></div></div></div></div>;
    };

    // MORE
    const more=()=><div style={{height:"100%",overflowY:"auto",paddingBottom:90}}><Header title="More"/><div style={{padding:"8px 20px"}}><div style={{display:"flex",alignItems:"center",gap:14,padding:16,borderRadius:16,background:T.card,marginBottom:16,boxShadow:`0 2px 8px ${T.shadow}`,transition:"all .3s"}}><div style={{width:52,height:52,borderRadius:16,background:T.primaryFaded,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>👤</div><div><p style={{fontSize:16,fontWeight:700,color:T.text}}>Sokha Vann</p><p style={{fontSize:13,color:T.textSecondary}}>+855 12 345 678</p></div></div><div style={{marginBottom:16}}><p style={{fontSize:12,fontWeight:700,color:T.textSecondary,textTransform:"uppercase",letterSpacing:1,marginBottom:8,paddingLeft:4}}>Appearance</p><div style={{background:T.card,borderRadius:16,padding:14,boxShadow:`0 2px 8px ${T.shadow}`,transition:"all .3s"}}><ThemeSwitch current={themeName} onChange={setThemeName}/></div></div>{[{s:"Account",items:[{i:"👁️",l:"Account Details"},{i:"📊",l:"E-Statement"},{i:"👥",l:"Manage Beneficiaries"}]},{s:"Security",items:[{i:"🔑",l:"Change PIN"},{i:"🔒",l:"Change Password"},{i:"📱",l:"Device Management"}]},{s:"Settings",items:[{i:"🌐",l:"Language (English)"},{i:"🔔",l:"Notifications"},{i:"💱",l:"Exchange Rate"}]},{s:"Support",items:[{i:"📍",l:"ATM Locator"},{i:"💬",l:"Contact Us"},{i:"❓",l:"FAQ & Help"},{i:"📄",l:"Terms & Privacy"}]}].map((g,gi)=><div key={gi} style={{marginBottom:16}}><p style={{fontSize:12,fontWeight:700,color:T.textSecondary,textTransform:"uppercase",letterSpacing:1,marginBottom:8,paddingLeft:4}}>{g.s}</p><div style={{background:T.card,borderRadius:16,overflow:"hidden",boxShadow:`0 2px 8px ${T.shadow}`,transition:"all .3s"}}>{g.items.map((it,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",borderBottom:i<g.items.length-1?`1px solid ${T.divider}`:"none",cursor:"pointer"}}><span style={{fontSize:18}}>{it.i}</span><span style={{flex:1,fontSize:14,fontWeight:500,color:T.text}}>{it.l}</span><I.Ch/></div>)}</div></div>)}<button onClick={()=>{nav("welcome");setLPin("");}} style={{width:"100%",padding:14,borderRadius:14,background:T.logoutBg,border:"none",cursor:"pointer",color:T.logoutText,fontSize:15,fontWeight:600,fontFamily:"inherit",marginBottom:20,transition:"all .3s"}}>Sign Out</button></div></div>;

    const tab=()=>{switch(activeTab){case"home":return home();case"transfer":return transfer();case"qr":return qr();case"payment":return payment();case"more":return more();default:return home();}};
    const hideNav=(qrM==="scan"&&spStep===0)||tStep===3||pStep===2;
    return wrap(<PhoneFrame><div style={{height:"100%",position:"relative",background:T.bg,transition:"background .4s"}}>{tab()}{!hideNav&&<Nav active={activeTab} onNavigate={hn}/>}</div></PhoneFrame>);
  }

  return wrap(<PhoneFrame><div style={{padding:40,textAlign:"center",color:T.text}}>Loading...</div></PhoneFrame>);
}
