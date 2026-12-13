import { useEffect, useState } from "react";
import { Activity, BrainCircuit, ChartNoAxesCombined, CircleDollarSign, HeartPulse, LayoutDashboard, Leaf, Settings2, ShieldCheck, Utensils, Wifi, WifiOff } from "lucide-react";
import { getHealth } from "./api";

const areas = [
  {name:"Performance",detail:"Garmin, training, sleep, HRV and recovery",icon:HeartPulse},
  {name:"Nutrition",detail:"Food, energy and macronutrients",icon:Utensils},
  {name:"Finance",detail:"Watchlists, holdings and performance",icon:CircleDollarSign},
  {name:"Lifestyle",detail:"Habits, challenges and personal goals",icon:Leaf},
  {name:"Intelligence",detail:"Patterns and personal insights",icon:BrainCircuit},
];
const nav = [{name:"Overview",icon:LayoutDashboard},...areas,{name:"Settings",icon:Settings2}];

export default function App() {
  const [active,setActive]=useState("Overview");
  const [health,setHealth]=useState(false);
  useEffect(()=>{getHealth().then(()=>setHealth(true)).catch(()=>setHealth(false));},[]);
  const selected=nav.find(x=>x.name===active) ?? nav[0];
  const SelectedIcon=selected.icon;
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Activity/></div><div><b>everything<span>.</span></b><small>PERSONAL HUB</small></div></div>
      <label>WORKSPACE</label>
      <nav>{nav.map(item=>{const Icon=item.icon;return <button key={item.name} className={active===item.name?"selected":""} onClick={()=>setActive(item.name)}><Icon size={18}/>{item.name}</button>;})}</nav>
      <div className="privacy"><ShieldCheck size={18}/><div><b>Local-first</b><small>Your data stays on this device.</small></div></div>
    </aside>
    <main>
      <header><span>Workspace　/　<b>{active}</b></span><div className={health?"online":"offline"}>{health?<Wifi size={15}/>:<WifiOff size={15}/>} {health?"API connected":"API not connected"}</div></header>
      <section className="content">
        <div className="eyebrow">YOUR PERSONAL OPERATING SYSTEM</div>
        <h1>{active==="Overview"?"One place. Your whole picture.":active}</h1>
        <p className="sub">A clearer view of the things that move your life forward.</p>
        {active==="Overview"?<>
          <section className="hero"><div className="eyebrow">THE BIGGER PICTURE</div><h2>Your life, connected.</h2><p>Training, nutrition, finances and habits — brought together in one calm, useful workspace. We are building the foundation first, then connecting your real data safely.</p><span>● BUILDING YOUR HUB　　VERSION 0.1.0</span></section>
          <div className="section-title"><div><small>YOUR ECOSYSTEM</small><h2>Everything, organized.</h2></div><small>CORE AREAS</small></div>
          <div className="cards">{areas.filter(x=>x.name!=="Intelligence").map(item=>{const Icon=item.icon;return <button className="card" key={item.name} onClick={()=>setActive(item.name)}><Icon/><small>PLANNED</small><h3>{item.name}</h3><p>{item.detail}</p></button>;})}</div>
          <div className="status"><div><small>PLATFORM STATUS</small><h3>Foundation health</h3><p>Frontend <b>Running</b></p><p>Backend <b>{health?"Connected":"Waiting"}</b></p><p>Database <b>{health?"Connected":"Waiting"}</b></p></div><div><small>UP NEXT</small><h3>Connect your first data source</h3><p>We will start with Garmin, then bring across existing history without changing the old Hub.</p></div></div>
        </>:<section className="placeholder"><div className="placeholder-icon"><SelectedIcon/></div><small>MODULE WORKSPACE</small><h2>{active} is part of the plan.</h2><p>This area is not connected to personal data yet. We will build it when its data model and migration have been tested, so nothing from the existing Hub gets lost.</p><button onClick={()=>setActive("Overview")}>Back to overview</button></section>}
        <footer>EVERYTHING HUB · LOCAL DEVELOPMENT <span>BUILT TO GROW.</span></footer>
      </section>
    </main>
  </div>;
}
