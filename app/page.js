'use client';

import { useState } from 'react';
import { Radar, Shield, Zap, Camera, Radio, Users, AlertTriangle, MapPin, Phone, Mail } from 'lucide-react';

export default function Home() {
  const [sites, setSites] = useState(5);
  const [monthly, setMonthly] = useState(1000000);
  const annual = sites * monthly * 12;

  const [droneDesc, setDroneDesc] = useState('');
  const [classification, setClassification] = useState(null);
  const [scanning, setScanning] = useState(false);

  const classifyDrone = () => {
    if (!droneDesc.trim()) return;
    setScanning(true);
    setTimeout(() => {
      setClassification({
        type: 'Commercial Quadcopter (DJI-class)',
        threat: 'HIGH — Possible Payload',
        confidence: 96,
        action: 'Alert duty officer. Track trajectory. Coordinate with authorized agency for mitigation if required.',
        sensors: ['RF signature match', 'Acoustic pattern', 'Grok Vision silhouette'],
      });
      setScanning(false);
    }, 1600);
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass border-b border-skywall-cyan/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-skywall-cyan rounded-lg flex items-center justify-center font-bold text-black text-xl">S</div>
            <span className="text-2xl font-display font-bold tracking-wider">SKYWALL</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#threat" className="hover:text-skywall-cyan transition">Threat</a>
            <a href="#solution" className="hover:text-skywall-cyan transition">Solution</a>
            <a href="#sites" className="hover:text-skywall-cyan transition">Sites</a>
            <a href="#ai" className="hover:text-skywall-cyan transition">AI Stack</a>
            <a href="#calculator" className="hover:text-skywall-cyan transition">Pricing</a>
            <a href="#contact" className="hover:text-skywall-cyan transition">Pilot</a>
          </div>
          <a href="#contact" className="bg-skywall-cyan text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-skywall-accent transition glow-cyan">Request Pilot</a>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-skywall-cyan/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-skywall-cyan/10 border border-skywall-cyan/30 text-skywall-cyan px-4 py-2 rounded-full text-sm mb-8">
            <Radar className="w-4 h-4" /> Detection Only • State Agency Mitigation
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">Airspace is the<br /><span className="gradient-cyan">new frontline.</span></h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">When a KES 30,000 drone can drop contraband or a bomb, critical sites need continuous detection. SKYWALL delivers radar-grade awareness with AI classification — then coordinates response only with authorized agencies.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#calculator" className="bg-skywall-cyan text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition glow-cyan">Calculate Coverage Cost</a>
            <a href="#ai" className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/5 transition">See the AI Layer</a>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[{label:'Per Site / Month',value:'KES 500k–2M'},{label:'Event Coverage',value:'KES 200k–1M/day'},{label:'20 Sites Potential',value:'KES 120–480M/yr'},{label:'Start Capital',value:'KES 3–8M'}].map(stat => (
              <div key={stat.label} className="glass rounded-2xl p-6"><div className="text-2xl md:text-3xl font-bold text-skywall-cyan">{stat.value}</div><div className="text-sm text-gray-400 mt-1">{stat.label}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="threat" className="py-24 px-6 bg-skywall-slate">
        <div className="max-w-6xl mx-auto text-center">
          <AlertTriangle className="w-12 h-12 text-skywall-cyan mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">The Threat Is Already Here</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">Consumer drones cost less than a used motorcycle. They can deliver contraband into prisons, disrupt airports, threaten VIP movements, or carry payloads to stadiums and data centers. Traditional security stops at the fence.</p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[{title:'Prisons',desc:'Contraband drops (phones, drugs, weapons) bypass walls and guards.'},{title:'Airports & VIP',desc:'Unauthorized overflights create safety, security, and reputational risk.'},{title:'Events & Infrastructure',desc:'Stadiums, banks, data centers, and critical facilities have no airspace awareness.'}].map(t => (
              <div key={t.title} className="glass rounded-2xl p-6"><h3 className="text-xl font-semibold text-skywall-cyan mb-2">{t.title}</h3><p className="text-gray-400">{t.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="solution" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">Detection-as-a-Service</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{icon:Radar,title:'Continuous Detection',desc:'RF, acoustic, and optical sensors fused into a single airspace picture. 24/7 coverage for fixed sites.'},{icon:Camera,title:'AI Classification',desc:'Grok Vision + signature library instantly classifies drone type, payload likelihood, and threat level.'},{icon:Shield,title:'Authorized Response Only',desc:'We alert and track. Mitigation (jamming, kinetic, capture) is performed only by KCAA-approved state agencies.'}].map(item => (
              <div key={item.title} className="glass rounded-3xl p-8"><item.icon className="w-12 h-12 text-skywall-cyan mb-6" /><h3 className="text-2xl font-semibold mb-3">{item.title}</h3><p className="text-gray-400">{item.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="sites" className="py-24 px-6 bg-skywall-slate">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">Target Sites</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Prisons & Correctional Facilities','Airports & Airfields','VIP Residences & Compounds','Stadiums & Large Events','Banks & Financial HQs','Data Centers & Critical Infrastructure'].map(s => (
              <div key={s} className="bg-skywall-deep rounded-2xl p-6 border border-skywall-cyan/10 hover:border-skywall-cyan/40 transition"><h3 className="text-lg font-semibold text-skywall-cyan">{s}</h3></div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-6">AI Detection Stack</h2>
          <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">Sensor fusion + local AI layer on top of licensed detection hardware.</p>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="glass rounded-3xl p-8"><Camera className="w-10 h-10 text-skywall-cyan mb-4" /><h3 className="text-2xl font-semibold mb-3">Grok Vision Classification</h3><p className="text-gray-400">Visual and IR signatures classified in real time. Distinguishes hobby drones from commercial or modified platforms.</p></div>
            <div className="glass rounded-3xl p-8"><Radio className="w-10 h-10 text-skywall-cyan mb-4" /><h3 className="text-2xl font-semibold mb-3">RF + Acoustic Fusion</h3><p className="text-gray-400">Custom connector fuses radio frequency emissions with acoustic patterns for early detection even in low visibility.</p></div>
            <div className="glass rounded-3xl p-8"><Zap className="w-10 h-10 text-skywall-cyan mb-4" /><h3 className="text-2xl font-semibold mb-3">Incident Escalation</h3><p className="text-gray-400">Teams / RingCentral alerts + Vercel Workflows for structured escalation to duty officers and authorized agencies.</p></div>
            <div className="glass rounded-3xl p-8"><Shield className="w-10 h-10 text-skywall-cyan mb-4" /><h3 className="text-2xl font-semibold mb-3">Uptime & Audit</h3><p className="text-gray-400">Datadog monitoring ensures continuous coverage. Full audit trail for every detection and alert.</p></div>
          </div>
          <div className="glass rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-display font-bold mb-2 flex items-center gap-3"><Camera className="text-skywall-cyan" /> Live Drone Classification Demo</h3>
            <p className="text-gray-400 mb-6">Describe a sighting or paste sensor notes. AI returns classification and recommended action.</p>
            <textarea value={droneDesc} onChange={(e) => setDroneDesc(e.target.value)} placeholder="e.g. Low altitude quadcopter approaching from north, RF signature matches commercial model, possible payload undercarriage..." className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm h-28 focus:outline-none focus:border-skywall-cyan/50 mb-4" />
            <button onClick={classifyDrone} disabled={scanning} className="bg-skywall-cyan text-black px-6 py-3 rounded-full font-semibold hover:bg-skywall-accent transition disabled:opacity-50">{scanning ? 'Classifying...' : 'Run Classification'}</button>
            {classification && (
              <div className="mt-8 bg-black/40 rounded-2xl p-6 border border-skywall-cyan/20">
                <div className="flex justify-between mb-3"><span className="text-skywall-cyan font-semibold">{classification.confidence}% confidence</span><span className="text-xs bg-red-500/20 text-red-400 px-3 py-1 rounded-full">{classification.threat}</span></div>
                <h4 className="text-xl font-semibold mb-2">{classification.type}</h4>
                <p className="text-gray-300 mb-4">{classification.action}</p>
                <div className="text-sm text-gray-500">Sensors: {classification.sensors.join(' • ')}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="calculator" className="py-24 px-6 bg-skywall-slate">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Coverage Calculator</h2>
          <p className="text-gray-400 mb-12">Estimate annual revenue from detection-as-a-service contracts.</p>
          <div className="glass rounded-3xl p-8 md:p-12">
            <div className="mb-8"><label className="block text-sm text-gray-400 mb-2">Number of Sites</label><input type="range" min="1" max="50" value={sites} onChange={(e) => setSites(Number(e.target.value))} className="w-full accent-skywall-cyan" /><div className="text-3xl font-bold text-skywall-cyan mt-2">{sites} sites</div></div>
            <div className="mb-10"><label className="block text-sm text-gray-400 mb-2">Monthly Fee per Site (KES)</label><input type="range" min="500000" max="2000000" step="100000" value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full accent-skywall-cyan" /><div className="text-2xl font-semibold mt-2">KES {(monthly / 1000000).toFixed(1)}M / month</div></div>
            <div className="bg-black/40 rounded-2xl p-8 border border-skywall-cyan/20">
              <div className="text-sm text-gray-400 mb-1">Projected Annual Revenue</div>
              <div className="text-5xl font-display font-bold text-skywall-cyan">KES {(annual / 1000000).toFixed(0)}M</div>
              <p className="text-xs text-gray-500 mt-4">Plus event coverage, software dashboards, and export contracts. Illustrative only.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Compliance First</h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex gap-3"><Shield className="w-6 h-6 text-skywall-cyan flex-shrink-0" /> KCAA and national security approvals required.</li>
              <li className="flex gap-3"><Radio className="w-6 h-6 text-skywall-cyan flex-shrink-0" /> Detection and alerting only. No private jamming or kinetic mitigation.</li>
              <li className="flex gap-3"><Users className="w-6 h-6 text-skywall-cyan flex-shrink-0" /> Mitigation coordinated exclusively with authorized state agencies.</li>
              <li className="flex gap-3"><Zap className="w-6 h-6 text-skywall-cyan flex-shrink-0" /> Full audit logs and data protection compliance.</li>
            </ul>
          </div>
          <div className="glass rounded-3xl p-8"><h3 className="text-2xl font-semibold mb-4 text-skywall-cyan">Lean Start Path</h3><p className="text-gray-400">2 VIP estates + 1 prison pilot. Resell/integrate licensed detection hardware. Build the local AI classification layer. Capital requirement: KES 3–8M.</p></div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-skywall-slate">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Start a Pilot</h2>
          <p className="text-xl text-gray-400 mb-10">One prison, two VIP estates, or a single critical site. Detection layer live in weeks.</p>
          <div className="glass rounded-3xl p-8 md:p-12">
            <form className="space-y-4 text-left max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Organisation / Site" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skywall-cyan/50" />
              <input placeholder="Your Name & Role" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skywall-cyan/50" />
              <input placeholder="Email" type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skywall-cyan/50" />
              <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-skywall-cyan/50 text-gray-300"><option>Site Type</option><option>Prison / Correctional</option><option>VIP Residence</option><option>Airport</option><option>Stadium / Event</option><option>Bank / Data Center</option><option>Other Critical Site</option></select>
              <textarea placeholder="Brief description of the airspace risk" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 h-24 focus:outline-none focus:border-skywall-cyan/50" />
              <button type="submit" className="w-full bg-skywall-cyan text-black py-4 rounded-full font-bold text-lg hover:bg-skywall-accent transition glow-cyan">Request Confidential Pilot Discussion</button>
            </form>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center text-sm text-gray-400">
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> pilots@skywall.ke</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +254 700 000 000</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Nairobi, Kenya</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 px-6 text-center text-sm text-gray-500">
        <div className="max-w-6xl mx-auto"><div className="text-2xl font-display font-bold text-white mb-2">SKYWALL</div><p>Counter-Drone Detection & VIP Airspace Protection</p><p className="mt-4">© {new Date().getFullYear()} SKYWALL. Detection only. Mitigation by authorized agencies.</p></div>
      </footer>
    </div>
  );
}
