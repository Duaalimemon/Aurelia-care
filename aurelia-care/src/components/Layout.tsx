import { Link, NavLink, Outlet } from 'react-router-dom';
import { Heart, Menu } from 'lucide-react';
import { useState } from 'react';

const links = [['Learn','/learn'],['Assessment','/assessment'],['My dashboard','/dashboard']];
export default function Layout() {
  const [open,setOpen]=useState(false);
  return <div className="min-h-screen bg-cream text-charcoal"><header className="site-header"><div className="nav-wrap"><Link to="/" className="brand"><span className="brand-mark"><Heart size={17}/></span><span>Aurelia <i>care</i></span></Link><button className="mobile-menu" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}><Menu/></button><nav className={open?'nav-links open':'nav-links'}>{links.map(([label,to])=><NavLink key={to} to={to}>{label}</NavLink>)}<Link className="nav-cta" to="/assessment">Find your rhythm <span>↗</span></Link></nav></div></header><main><Outlet/></main><footer className="footer"><div><Link to="/" className="brand"><span className="brand-mark"><Heart size={17}/></span><span>Aurelia <i>care</i></span></Link><p>Care for your skin, in context.</p></div><div className="footer-note">For education and reflection only. This site does not diagnose, treat, or replace care from a qualified health professional.</div><span>© 2025 Aurelia Care</span></footer><nav className="bottom-nav">{links.map(([label,to])=><NavLink key={to} to={to}>{label}</NavLink>)}</nav></div>;
}
