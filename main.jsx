import React, { useState } from 'react';
import { 
  Map, 
  BarChart3, 
  Thermometer, 
  Building2, 
  Users, 
  ArrowRight, 
  Info, 
  Search, 
  AlertTriangle, 
  Leaf, 
  Wind, 
  Sun,
  Menu,
  X,
  ChevronRight,
  History
} from 'lucide-react';

// --- Data & Constants ---

const PAGES = {
  LANDING: 'landing',
  MAP: 'map',
  EMISSIONS: 'emissions',
  NEIGHBORHOOD: 'neighborhood',
  COMPARISON: 'comparison',
  POLICY: 'policy'
};

const MOCK_BUILDING_DATA = {
  address: "123 Mott Haven Ave, Bronx, NY",
  id: "BBL-202405",
  sqft: 50000,
  built: 1945,
  eui: 105, // kbtu/sf
  emissions: 450, // tons
  limit2024: 320,
  limit2030: 200,
  mainFuel: "Natural Gas",
  grade: "D"
};

const NEIGHBORHOOD_DATA = {
  name: "Mott Haven",
  borough: "Bronx",
  hviScore: 5,
  hviLabel: "Very High",
  seniorsAlone: "32%",
  energyBurden: "8.5%",
  incomeLevel: "Low Income"
};

const COMPARISON_DATA = [
  { label: 'Density (ppl/sq mi)', nyc: 27000, phx: 3100, max: 30000 },
  { label: 'Heat Deaths (per 100k)', nyc: 4.1, phx: 12.3, max: 15 },
  { label: 'Tree Canopy (%)', nyc: 22, phx: 9, max: 30 },
];

// --- Components ---

const Navigation = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: PAGES.LANDING, label: 'Overview', icon: Info },
    { id: PAGES.MAP, label: 'Heat Map', icon: Map },
    { id: PAGES.EMISSIONS, label: 'Emissions', icon: Building2 },
    { id: PAGES.NEIGHBORHOOD, label: 'Neighborhoods', icon: Users },
    { id: PAGES.COMPARISON, label: 'NYC vs PHX', icon: Sun },
    { id: PAGES.POLICY, label: 'Policy', icon: Leaf },
  ];

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setPage(PAGES.LANDING)}>
            <Thermometer className="h-8 w-8 text-orange-500 mr-2" />
            <span className="font-bold text-xl tracking-tight">NYC Heat-Equity</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center ${
                    currentPage === item.id 
                      ? 'bg-slate-800 text-orange-400' 
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <item.icon className="w-4 h-4 mr-1.5" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="bg-slate-800 p-2 rounded-md text-gray-400 hover:text-white">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setPage(item.id); setIsOpen(false); }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    currentPage === item.id ? 'bg-slate-900 text-orange-400' : 'text-slate-300 hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center">
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const LandingPage = ({ setPage }) => (
  <div className="relative min-h-[calc(100vh-64px)] flex flex-col">
    {/* Hero Background */}
    <div className="absolute inset-0 bg-slate-900 overflow-hidden">
      {/* Abstract City Grid Background */}
      <div className="absolute inset-0 opacity-20" 
           style={{
             backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)',
             backgroundSize: '40px 40px'
           }}>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900/40"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
      <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-8 animate-fade-in">
        <AlertTriangle className="w-4 h-4 mr-2" />
        <span>Urgent Action Required</span>
      </div>
      
      <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6 max-w-4xl">
        NYC Heat-Equity <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
          Retrofit Priority Dashboard
        </span>
      </h1>
      
      <p className="mt-4 text-xl text-slate-300 max-w-2xl mb-10">
        Mapping the intersection of extreme heat vulnerability, building emissions inefficiency, and social justice to prioritize retrofits where they matter most.
      </p>

      <button 
        onClick={() => setPage(PAGES.MAP)}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-orange-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600 hover:bg-orange-700 hover:scale-105"
      >
        Explore The Map
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Key Facts Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full max-w-6xl">
        {[
          { 
            icon: Thermometer, 
            color: "text-red-500", 
            title: "Deadliest Hazard", 
            desc: "Heat is NYC’s deadliest climate hazard, killing ~370 people annually." 
          },
          { 
            icon: Building2, 
            color: "text-blue-400", 
            title: "67% of Emissions", 
            desc: "Buildings generate two-thirds of the city's greenhouse gas emissions." 
          },
          { 
            icon: Users, 
            color: "text-purple-400", 
            title: "Equity Gap", 
            desc: "Heat risk is disproportionately highest in low-income neighborhoods." 
          }
        ].map((fact, idx) => (
          <div key={idx} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl text-left hover:border-slate-600 transition-colors">
            <fact.icon className={`w-8 h-8 ${fact.color} mb-4`} />
            <h3 className="text-xl font-bold text-white mb-2">{fact.title}</h3>
            <p className="text-slate-400">{fact.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MapPage = () => {
  const [activeLayers, setActiveLayers] = useState({
    hvi: true,
    ll97: false,
    age: false
  });

  const toggleLayer = (layer) => setActiveLayers(prev => ({...prev, [layer]: !prev[layer]}));

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] lg:flex-row bg-slate-900 text-white">
      {/* Sidebar Controls */}
      <div className="w-full lg:w-80 bg-slate-800 p-6 border-r border-slate-700 overflow-y-auto z-20 shadow-xl">
        <h2 className="text-xl font-bold mb-6 flex items-center">
          <Map className="w-5 h-5 mr-2 text-orange-400" /> Map Layers
        </h2>
        
        <div className="space-y-4">
          <div className="bg-slate-700/50 p-4 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">Vulnerability</h3>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={activeLayers.hvi} 
                onChange={() => toggleLayer('hvi')}
                className="w-5 h-5 rounded border-slate-500 text-orange-600 focus:ring-orange-500 bg-slate-800" 
              />
              <span className="text-slate-200">Heat Vulnerability Index</span>
            </label>
            <div className="mt-2 pl-8 flex items-center space-x-1 text-xs text-slate-400">
              <span>Low</span>
              <div className="h-2 w-20 bg-gradient-to-r from-blue-200 via-orange-300 to-red-600 rounded-full"></div>
              <span>High</span>
            </div>
          </div>

          <div className="bg-slate-700/50 p-4 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">Emissions (LL97)</h3>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={activeLayers.ll97} 
                onChange={() => toggleLayer('ll97')}
                className="w-5 h-5 rounded border-slate-500 text-red-600 focus:ring-red-500 bg-slate-800" 
              />
              <span className="text-slate-200">Emission Overages ({'>'}2024 Cap)</span>
            </label>
            <div className="mt-2 pl-8 flex items-center space-x-2 text-xs text-slate-400">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
              <span>Violating Building</span>
            </div>
          </div>

          <div className="bg-slate-700/50 p-4 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">Building Stock</h3>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={activeLayers.age} 
                onChange={() => toggleLayer('age')}
                className="w-5 h-5 rounded border-slate-500 text-yellow-600 focus:ring-yellow-500 bg-slate-800" 
              />
              <span className="text-slate-200">Pre-1950 Buildings</span>
            </label>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-600">
          <h3 className="text-lg font-bold mb-2 text-white">Current View Summary</h3>
          <div className="bg-orange-900/30 border border-orange-500/30 rounded-lg p-4">
            <p className="text-sm text-orange-200 mb-2 font-medium">South Bronx / Mott Haven</p>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>HVI Score:</span>
                <span className="text-red-400 font-bold">5 (Very High)</span>
              </div>
              <div className="flex justify-between">
                <span>LL97 Violators:</span>
                <span className="text-white font-bold">142</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Mockup Area */}
      <div className="flex-1 relative bg-slate-200 overflow-hidden group">
        {/* Real Map Background via OpenStreetMap Iframe */}
        <div className="absolute inset-0 bg-slate-800">
             {/* Using iframe to load real OSM tiles. 
                 'pointer-events-none' disables panning so mock dots stay aligned for the prototype. 
                 'grayscale' and 'invert' filters create a dark mode map effect. */}
             <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                scrolling="no" 
                marginHeight="0" 
                marginWidth="0" 
                src="https://www.openstreetmap.org/export/embed.html?bbox=-73.935,40.805,-73.910,40.820&layer=mapnik" 
                style={{ 
                    filter: 'grayscale(100%) invert(92%) hue-rotate(180deg) contrast(120%)',
                    opacity: 0.6,
                    pointerEvents: 'none' 
                }}
             ></iframe>
             
             {/* Attribution */}
             <div className="absolute bottom-1 right-1 text-[10px] text-slate-500 bg-slate-900/50 px-1 rounded z-0">
                © OpenStreetMap contributors
             </div>
        </div>

        {/* HVI Layer Overlay (Heatmap effect) */}
        {activeLayers.hvi && (
          <div className="absolute inset-0 bg-gradient-to-tr from-red-600/50 via-orange-500/30 to-transparent mix-blend-overlay pointer-events-none z-10"></div>
        )}

        {/* Interactive Dots */}
        <div className="absolute inset-0 p-10 z-20">
            {/* Mocking buildings scattered on map - positioned to roughly align with the OSM iframe content */}
            {Array.from({length: 15}).map((_, i) => {
                // Random positions constrained to look good on the specific iframe view
                const top = Math.random() * 70 + 15;
                const left = Math.random() * 70 + 15;
                const isViolator = i % 3 === 0;
                const isOld = i % 2 === 0;
                
                if (activeLayers.ll97 && !isViolator) return null;
                
                return (
                    <div 
                        key={i}
                        className={`absolute w-4 h-4 rounded-full border-2 border-white shadow-lg cursor-pointer transform hover:scale-150 transition-transform duration-200 flex items-center justify-center group/marker
                        ${activeLayers.ll97 && isViolator ? 'bg-red-500 z-10 w-6 h-6' : 'bg-slate-400'}
                        ${activeLayers.age && isOld ? 'ring-2 ring-yellow-400' : ''}
                        `}
                        style={{top: `${top}%`, left: `${left}%`}}
                    >
                        <div className="hidden group-hover/marker:block absolute bottom-full mb-2 w-48 bg-white text-slate-900 p-2 rounded shadow-xl text-xs z-50 pointer-events-none">
                            <p className="font-bold">Building #{2000+i}</p>
                            <p>EUI: {100 + i*5}</p>
                            {isViolator && <p className="text-red-600 font-bold">Exceeds 2024 Cap</p>}
                        </div>
                    </div>
                )
            })}
        </div>
        
        <div className="absolute bottom-6 right-6 bg-white/90 text-slate-900 px-4 py-2 rounded-lg shadow-lg text-xs font-mono z-30">
            Map View: Mott Haven, Bronx
        </div>
      </div>
    </div>
  );
};

const EmissionsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Building Emissions Explorer</h1>
        <div className="relative max-w-xl">
          <input 
            type="text" 
            placeholder="Search by Address, BBL, or ZIP Code..." 
            className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none shadow-sm"
          />
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Building Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-800">{MOCK_BUILDING_DATA.address}</h2>
                <p className="text-sm text-slate-500">ID: {MOCK_BUILDING_DATA.id} | Built {MOCK_BUILDING_DATA.built}</p>
              </div>
              <div className="flex items-center space-x-2">
                 <span className="px-3 py-1 bg-red-100 text-red-700 font-bold rounded text-sm">LL97 Non-Compliant</span>
                 <span className="w-10 h-10 flex items-center justify-center bg-slate-900 text-white font-bold rounded text-lg">{MOCK_BUILDING_DATA.grade}</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 uppercase font-semibold">Current EUI</p>
                  <p className="text-2xl font-bold text-slate-900">{MOCK_BUILDING_DATA.eui}</p>
                  <p className="text-xs text-slate-400">kBtu/sq ft</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 uppercase font-semibold">Total Emissions</p>
                  <p className="text-2xl font-bold text-slate-900">{MOCK_BUILDING_DATA.emissions}</p>
                  <p className="text-xs text-slate-400">tCO2e/year</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 uppercase font-semibold">Primary Fuel</p>
                  <p className="text-lg font-bold text-slate-900 pt-1">{MOCK_BUILDING_DATA.mainFuel}</p>
                </div>
              </div>

              <h3 className="text-lg font-bold mb-4">Local Law 97 Compliance Path</h3>
              <div className="space-y-6">
                {/* 2024 Chart Row */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-700">2024 Limit vs Actual</span>
                    <span className="text-red-600 font-bold">Over Limit by {(MOCK_BUILDING_DATA.emissions - MOCK_BUILDING_DATA.limit2024)} tons</span>
                  </div>
                  <div className="h-10 bg-slate-100 rounded-full overflow-hidden relative">
                    {/* Limit Marker */}
                    <div className="absolute top-0 bottom-0 border-r-2 border-dashed border-slate-400 z-10" style={{left: '70%'}}></div>
                    <div className="absolute top-1 right-1/3 text-xs text-slate-500 -mt-6">Cap: {MOCK_BUILDING_DATA.limit2024}</div>
                    
                    {/* Actual Bar */}
                    <div className="h-full bg-red-500 w-[90%] flex items-center justify-end pr-2 text-white text-xs font-bold">
                        Actual: {MOCK_BUILDING_DATA.emissions}
                    </div>
                  </div>
                </div>

                {/* 2030 Chart Row */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-700">2030 Strict Limit</span>
                    <span className="text-red-700 font-bold">Projected Massive Penalty</span>
                  </div>
                  <div className="h-10 bg-slate-100 rounded-full overflow-hidden relative">
                    <div className="absolute top-0 bottom-0 border-r-2 border-dashed border-slate-400 z-10" style={{left: '40%'}}></div>
                    <div className="h-full bg-red-600 w-[90%] opacity-70"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Info Panel */}
        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
            <h3 className="font-bold text-orange-800 mb-2 flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2" /> Retrofit Opportunity
            </h3>
            <p className="text-sm text-orange-700 mb-4">
              This building relies heavily on natural gas. Electrification (Heat Pumps) combined with window sealing could reduce emissions by 40%.
            </p>
            <button className="w-full py-2 bg-white border border-orange-300 text-orange-700 font-bold rounded-lg hover:bg-orange-100 transition-colors">
              View Retrofit Cost Analysis
            </button>
          </div>

           <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-slate-800 mb-4">Monthly Usage (Electric)</h3>
            <div className="h-40 flex items-end justify-between space-x-2">
                {[40, 35, 30, 35, 50, 80, 95, 90, 60, 40, 35, 45].map((h, i) => (
                    <div key={i} className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors relative group" style={{height: `${h}%`}}>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100">{h}%</div>
                    </div>
                ))}
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>J</span><span>F</span><span>M</span><span>A</span><span>M</span><span>J</span><span>J</span><span>A</span><span>S</span><span>O</span><span>N</span><span>D</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NeighborhoodPage = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="mb-10 border-b border-slate-200 pb-6">
                <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-4xl font-extrabold text-slate-900">{NEIGHBORHOOD_DATA.name}</h1>
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase rounded-full tracking-wide">High Priority Zone</span>
                </div>
                <p className="text-xl text-slate-500">{NEIGHBORHOOD_DATA.borough}, NY</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                    <div className="text-sm text-slate-500 font-semibold uppercase mb-2">Heat Vulnerability Index</div>
                    <div className="text-5xl font-black text-red-600 mb-1">{NEIGHBORHOOD_DATA.hviScore}/5</div>
                    <div className="text-red-500 font-medium">{NEIGHBORHOOD_DATA.hviLabel} Risk</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                    <div className="text-sm text-slate-500 font-semibold uppercase mb-2">Seniors Living Alone</div>
                    <div className="text-5xl font-black text-slate-800 mb-1">{NEIGHBORHOOD_DATA.seniorsAlone}</div>
                    <div className="text-slate-500">Critical At-Risk Population</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                    <div className="text-sm text-slate-500 font-semibold uppercase mb-2">Energy Burden</div>
                    <div className="text-5xl font-black text-slate-800 mb-1">{NEIGHBORHOOD_DATA.energyBurden}</div>
                    <div className="text-slate-500">% Income spent on Utilities</div>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-slate-900">The Causal Chain of Vulnerability</h2>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mb-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative">
                    {[
                        { title: "Heat Island", sub: "Low tree canopy + Concrete", icon: Sun },
                        { title: "High AC Demand", sub: "Old, leaky buildings", icon: Wind },
                        { title: "Energy Burden", sub: "High bills for low income", icon: AlertTriangle },
                        { title: "Health Risk", sub: "Heat stroke & Stress", icon: Thermometer }
                    ].map((step, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center z-10 w-full">
                            <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center mb-4 border-2 border-slate-100">
                                <step.icon className="w-8 h-8 text-slate-700" />
                            </div>
                            <h3 className="font-bold text-lg text-slate-800">{step.title}</h3>
                            <p className="text-center text-sm text-slate-500">{step.sub}</p>
                            {idx < 3 && <ArrowRight className="hidden md:block absolute top-8 text-slate-300 w-8 h-8" style={{left: `calc(${25 * (idx + 1)}% - 16px)`}} />}
                        </div>
                    ))}
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-slate-900">Recommended Interventions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { title: "Heat Pumps", desc: "Replace old gas boilers to provide both cooling and heating efficiently.", icon: Wind },
                    { title: "Envelope Retrofits", desc: "Seal windows and insulate roofs to keep cool air inside.", icon: Building2 },
                    { title: "Green Infrastructure", desc: "Plant street trees to reduce ambient street temperature.", icon: Leaf }
                ].map((item, i) => (
                    <div key={i} className="flex items-start p-6 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
                        <div className="p-3 bg-green-50 text-green-600 rounded-lg mr-4">
                            <item.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ComparisonPage = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-slate-900">Urban Contrast: NYC vs Phoenix</h1>
                <p className="text-slate-500 mt-2">Different climates, distinct strategies, shared urgency.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm mb-12">
                {/* NYC Column */}
                <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 bg-blue-50/30">
                    <h2 className="text-2xl font-black text-slate-800 mb-6 text-center tracking-tight">New York City</h2>
                    <div className="space-y-8">
                        {COMPARISON_DATA.map((d, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-sm font-medium mb-1 text-slate-600">
                                    <span>{d.label}</span>
                                    <span>{d.nyc.toLocaleString()}</span>
                                </div>
                                <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-600 rounded-full" style={{width: `${(d.nyc/d.max)*100}%`}}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-4 bg-white rounded-lg border border-blue-100 shadow-sm">
                        <h4 className="font-bold text-blue-900 mb-2">Strategy: Mandates</h4>
                        <p className="text-sm text-slate-600">NYC relies on strict legal limits (Local Law 97) to force existing buildings to decarbonize.</p>
                    </div>
                </div>

                {/* Phoenix Column */}
                <div className="p-8 bg-orange-50/30">
                    <h2 className="text-2xl font-black text-slate-800 mb-6 text-center tracking-tight">Phoenix</h2>
                    <div className="space-y-8">
                        {COMPARISON_DATA.map((d, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-sm font-medium mb-1 text-slate-600">
                                    <span>{d.phx.toLocaleString()}</span>
                                    <span>{d.label}</span>
                                </div>
                                <div className="h-3 bg-slate-200 rounded-full overflow-hidden flex justify-end">
                                    <div className="h-full bg-orange-500 rounded-full" style={{width: `${(d.phx/d.max)*100}%`}}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-4 bg-white rounded-lg border border-orange-100 shadow-sm">
                        <h4 className="font-bold text-orange-900 mb-2">Strategy: Governance</h4>
                        <p className="text-sm text-slate-600">Phoenix established a dedicated "Heat Office" focusing on public health, cooling centers, and behavioral change.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PolicyPage = () => {
    return (
        <div className="max-w-5xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">From Data to Action</h1>
            
            {/* Existing Policy Landscape Timeline - NEW SECTION */}
            <div className="mb-16">
                <div className="flex items-center space-x-2 mb-8">
                    <History className="w-6 h-6 text-slate-500" />
                    <h2 className="text-2xl font-bold text-slate-900">Existing Policy Landscape</h2>
                </div>
                
                <div className="relative border-l-2 border-slate-200 ml-3 space-y-10 pb-4">
                    {[
                        { 
                          year: "2009", 
                          title: "Local Law 84 (Benchmarking)", 
                          desc: "Requires buildings >25k sq ft to annually report energy and water usage. Created the first transparent dataset for building emissions." 
                        },
                        { 
                          year: "2009", 
                          title: "Local Law 87 (Audits & Retro-commissioning)", 
                          desc: "Mandates energy audits every 10 years to identify inefficiencies and requires retro-commissioning to optimize existing systems." 
                        },
                        { 
                          year: "2019", 
                          title: "Local Law 97 (Climate Mobilization Act)", 
                          desc: "The 'Stick'. Sets strict carbon emission caps for buildings >25k sq ft starting in 2024. Massive fines for non-compliance." 
                        },
                        { 
                          year: "2021", 
                          title: "Local Law 154 (All-Electric New Buildings)", 
                          desc: "Bans fossil fuel combustion in new construction (phased in starting 2024), effectively mandating electrification for future growth." 
                        }
                    ].map((policy, i) => (
                         <div key={i} className="relative pl-10">
                            {/* Timeline Dot */}
                            <span className="absolute -left-[9px] top-1 h-5 w-5 rounded-full border-4 border-white bg-slate-400 shadow-sm"></span>
                            
                            <div className="flex flex-col sm:flex-row sm:items-baseline mb-2">
                                <span className="font-bold text-orange-600 mr-3 text-xl">{policy.year}</span>
                                <h3 className="font-bold text-slate-800 text-lg">{policy.title}</h3>
                            </div>
                            <p className="text-slate-600 max-w-2xl leading-relaxed">{policy.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-8 mb-12 shadow-xl">
                <h2 className="text-xl font-bold mb-6 text-orange-400">Retrofit Prioritization Pipeline</h2>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex-1 bg-slate-800 p-4 rounded-lg border border-slate-700 w-full text-center">
                        <div className="font-bold mb-1">Step 1: Identify</div>
                        <div className="text-sm text-slate-400">Overlay HVI + LL97 Data</div>
                    </div>
                    <ChevronRight className="hidden md:block text-slate-600" />
                    <div className="flex-1 bg-slate-800 p-4 rounded-lg border border-slate-700 w-full text-center">
                        <div className="font-bold mb-1">Step 2: Verify</div>
                        <div className="text-sm text-slate-400">Check Community Profile</div>
                    </div>
                    <ChevronRight className="hidden md:block text-slate-600" />
                    <div className="flex-1 bg-slate-800 p-4 rounded-lg border border-slate-700 w-full text-center">
                        <div className="font-bold mb-1">Step 3: Deploy</div>
                        <div className="text-sm text-slate-400">Targeted Subsidies</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                        <Building2 className="w-5 h-5 mr-2 text-blue-600" /> NYC Policy Priorities
                    </h3>
                    <ul className="space-y-3">
                        {["Accelerate electrification in HVI-5 zones.", "Close the loophole for high-emissions residential buildings.", "Subsidize cooling centers in boiler-dependent buildings."].map((item, i) => (
                            <li key={i} className="flex items-start bg-slate-50 p-3 rounded-lg border border-slate-200">
                                <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mr-3 mt-0.5">{i+1}</span>
                                <span className="text-slate-700 text-sm">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                        <Sun className="w-5 h-5 mr-2 text-orange-600" /> Lessons from Phoenix
                    </h3>
                    <ul className="space-y-3">
                        {["Create a Chief Heat Officer for NYC.", "Integrate tree planting with building code.", "Emergency response protocols for grid failure."].map((item, i) => (
                            <li key={i} className="flex items-start bg-slate-50 p-3 rounded-lg border border-slate-200">
                                <span className="bg-orange-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mr-3 mt-0.5">{i+1}</span>
                                <span className="text-slate-700 text-sm">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

// --- Main App Component ---

const App = () => {
  const [currentPage, setCurrentPage] = useState(PAGES.LANDING);

  const renderPage = () => {
    switch(currentPage) {
      case PAGES.LANDING: return <LandingPage setPage={setCurrentPage} />;
      case PAGES.MAP: return <MapPage />;
      case PAGES.EMISSIONS: return <EmissionsPage />;
      case PAGES.NEIGHBORHOOD: return <NeighborhoodPage />;
      case PAGES.COMPARISON: return <ComparisonPage />;
      case PAGES.POLICY: return <PolicyPage />;
      default: return <LandingPage setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navigation currentPage={currentPage} setPage={setCurrentPage} />
      <main className="animate-fade-in">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;