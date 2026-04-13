import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  MonitorPlay, 
  FileCheck, 
  MessageCircleQuestion, 
  Tag,
  ChevronDown,
  Check,
  ArrowRight,
  Download
} from 'lucide-react';

export default function App() {
  const [path, setPath] = useState<'aggiornamento' | 'completo'>('completo');

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-gray-900 selection:bg-gray-200">
      <Navbar />
      <main>
        <Hero />
        <ValuePillars />
        <MasterCourseFlow path={path} setPath={setPath} />
        <PricingTable />
        <SummaryCard path={path} />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/60 bg-[#F8F9FA]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="flex h-8 items-center justify-center font-extrabold tracking-tighter text-2xl">
            Eutekne<span className="text-gray-400">.</span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
          <a href="#metodo" className="hover:text-gray-900 transition-colors">Metodo</a>
          <a href="#piani" className="hover:text-gray-900 transition-colors">Piani</a>
          <a href="#assistenza" className="hover:text-gray-900 transition-colors">Assistenza</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:inline-flex h-11 items-center justify-center rounded-full bg-gray-900 px-6 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 focus:ring-offset-[#F8F9FA]">
            Configura Percorso
          </button>
          <button className="md:hidden p-2 text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-20 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-gray-600 mb-8 uppercase">
              <span className="flex h-1.5 w-1.5 rounded-full bg-gray-900 mr-2.5"></span>
              Master 2026-2027
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-gray-900 leading-[1.05] mb-6 uppercase">
              Professionisti <br/>
              <span className="text-gray-400 font-light lowercase text-4xl md:text-5xl lg:text-6xl italic tracking-normal">al fianco dei</span> <br/>
              Professionisti
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-medium">
              12 mesi di formazione continua. Massima flessibilità. Valore garantito.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex h-14 items-center justify-center rounded-full bg-gray-900 px-8 text-base font-medium text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 focus:ring-offset-[#F8F9FA]">
                Configura Percorso
              </button>
              <button className="inline-flex h-14 items-center justify-center rounded-full border border-gray-300 bg-transparent px-8 text-base font-medium text-gray-900 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:ring-offset-[#F8F9FA]">
                Scopri il Metodo
              </button>
            </div>
          </motion.div>

          {/* Right Image Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center lg:justify-end"
          >
            {/* Split Image Placeholder */}
            <div className="relative w-full max-w-md aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden bg-gray-200 shadow-2xl">
              <div className="absolute inset-0 flex">
                {/* Left Character Placeholder */}
                <div className="w-1/2 h-full bg-gray-300 relative border-r-[6px] border-white z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
                    alt="Professional 1" 
                    className="w-full h-full object-cover grayscale opacity-90 mix-blend-multiply"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gray-900/5 mix-blend-overlay"></div>
                </div>
                {/* Right Character Placeholder */}
                <div className="w-1/2 h-full bg-gray-200 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                    alt="Professional 2" 
                    className="w-full h-full object-cover grayscale opacity-90 mix-blend-multiply"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gray-900/5 mix-blend-overlay"></div>
                </div>
              </div>
              
              {/* Decorative Element */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/40 z-20">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" alt="User" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" alt="User" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-900 border-2 border-white flex items-center justify-center text-xs font-bold text-white tracking-tight">+5k</div>
                  </div>
                  <div className="text-sm font-semibold text-gray-900 leading-tight">
                    Professionisti <br/><span className="text-gray-500 font-normal">già iscritti</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background decorative blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-gray-200/50 to-transparent rounded-full blur-3xl -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

const pillars = [
  {
    icon: Calendar,
    title: "Formazione su 12 mesi",
    description: "Un percorso continuo che ti accompagna per tutto l'anno, senza interruzioni."
  },
  {
    icon: MapPin,
    title: "30+ Sedi",
    description: "Capillarità sul territorio per essere sempre vicini a te e al tuo studio."
  },
  {
    icon: MonitorPlay,
    title: "Diretta e Differita",
    description: "Scegli tu come e quando seguire le lezioni, in base ai tuoi impegni."
  },
  {
    icon: FileCheck,
    title: "Iscrizione semplificata",
    description: "Processo rapido e senza burocrazia inutile, per farti risparmiare tempo."
  },
  {
    icon: MessageCircleQuestion,
    title: "Video-risposte",
    description: "I nostri esperti rispondono ai tuoi dubbi in video, in modo chiaro e diretto."
  },
  {
    icon: Tag,
    title: "Offerta Pre-adesione",
    description: "Vantaggi esclusivi e condizioni agevolate per chi si iscrive in anticipo."
  }
];

function ValuePillars() {
  return (
    <section className="py-24 lg:py-32 bg-white border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-6">
            I pilastri del nostro metodo
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Tutto ciò che serve per la tua crescita professionale, progettato intorno alle tue esigenze e al tuo tempo.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col group"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 text-gray-900 transition-colors group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900">
                <pillar.icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-tight">
                {pillar.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

type Category = 'aggiornamento' | 'approfondimento' | 'revisione' | 'elearning' | 'sostenibilita';

interface Course {
  id: string;
  title: string;
  category: Category;
  hours: number;
  cfp: number;
  mef: number;
}

interface MonthSchedule {
  month: string;
  courses: Course[];
}

const categoryStyles: Record<Category, { border: string, bg: string, text: string, label: string }> = {
  aggiornamento: { border: 'border-emerald-500', bg: 'bg-emerald-50', text: 'text-emerald-700', label: 'Modulo Aggiornamento' },
  approfondimento: { border: 'border-blue-600', bg: 'bg-blue-50', text: 'text-blue-700', label: 'Modulo Approfondimento' },
  revisione: { border: 'border-rose-800', bg: 'bg-rose-50', text: 'text-rose-800', label: 'Revisione Legale' },
  elearning: { border: 'border-orange-500', bg: 'bg-orange-50', text: 'text-orange-700', label: 'E-Learning' },
  sostenibilita: { border: 'border-sky-400', bg: 'bg-sky-50', text: 'text-sky-700', label: 'Novità/Sostenibilità' },
};

const schedule: MonthSchedule[] = [
  {
    month: 'Giugno 2026',
    courses: [
      { id: 'c1', title: 'Novità fiscali e dichiarazioni', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c2', title: 'Bilancio e principi contabili', category: 'approfondimento', hours: 4, cfp: 4, mef: 4 },
    ]
  },
  {
    month: 'Luglio 2026',
    courses: [
      { id: 'c3', title: 'Contenzioso tributario', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c4', title: 'Pianificazione e controllo', category: 'revisione', hours: 5, cfp: 5, mef: 5 },
    ]
  },
  {
    month: 'Agosto 2026',
    courses: [
      { id: 'c5', title: 'Antiriciclaggio e privacy', category: 'elearning', hours: 5, cfp: 5, mef: 5 },
    ]
  },
  {
    month: 'Settembre 2026',
    courses: [
      { id: 'c6', title: 'Operazioni straordinarie', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c7', title: 'Fiscalità internazionale', category: 'approfondimento', hours: 4, cfp: 4, mef: 0 },
    ]
  },
  {
    month: 'Ottobre 2026',
    courses: [
      { id: 'c8', title: 'IVA e imposte indirette', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c9', title: 'Procedure concorsuali', category: 'revisione', hours: 5, cfp: 5, mef: 5 },
    ]
  },
  {
    month: 'Novembre 2026',
    courses: [
      { id: 'c10', title: 'Rendicontazione ESG', category: 'sostenibilita', hours: 4, cfp: 4, mef: 0 },
      { id: 'c11', title: 'Terzo settore', category: 'approfondimento', hours: 4, cfp: 4, mef: 0 },
    ]
  },
  {
    month: 'Dicembre 2026',
    courses: [
      { id: 'c12', title: 'Deontologia professionale', category: 'elearning', hours: 5, cfp: 5, mef: 5 },
    ]
  },
  {
    month: 'Gennaio 2027',
    courses: [
      { id: 'c13', title: 'Legge di Bilancio 2027', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c14', title: 'Accertamento e riscossione', category: 'approfondimento', hours: 4, cfp: 4, mef: 0 },
    ]
  },
  {
    month: 'Febbraio 2027',
    courses: [
      { id: 'c15', title: 'Reddito d\'impresa', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c16', title: 'Valutazione d\'azienda', category: 'revisione', hours: 5, cfp: 5, mef: 5 },
    ]
  },
  {
    month: 'Marzo 2027',
    courses: [
      { id: 'c17', title: 'Transizione ecologica', category: 'sostenibilita', hours: 4, cfp: 4, mef: 0 },
      { id: 'c18', title: 'Welfare aziendale', category: 'approfondimento', hours: 4, cfp: 4, mef: 0 },
    ]
  },
  {
    month: 'Aprile 2027',
    courses: [
      { id: 'c19', title: 'Dichiarazioni dei redditi', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c20', title: 'Crisi d\'impresa', category: 'revisione', hours: 5, cfp: 5, mef: 5 },
    ]
  },
  {
    month: 'Maggio 2027',
    courses: [
      { id: 'c21', title: 'Novità giurisprudenziali', category: 'aggiornamento', hours: 4, cfp: 4, mef: 0 },
      { id: 'c22', title: 'Casi pratici e simulazioni', category: 'elearning', hours: 5, cfp: 5, mef: 5 },
    ]
  },
];

function MasterCourseFlow({ path, setPath }: { path: 'aggiornamento' | 'completo', setPath: (p: 'aggiornamento' | 'completo') => void }) {
  // Calculate totals based on selected path
  const activeCategories = path === 'aggiornamento' 
    ? ['aggiornamento', 'elearning'] 
    : ['aggiornamento', 'elearning', 'approfondimento', 'revisione', 'sostenibilita'];

  return (
    <section id="piani" className="py-24 lg:py-32 bg-[#F8F9FA]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
            Il Master 2026-2027 è flessibile
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Esplora il calendario didattico e scopri i moduli inclusi in ciascun percorso.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {/* Main Content Area */}
          <div className="flex flex-col gap-12">
            
            {/* 1. Path Toggles */}
            <div className="grid sm:grid-cols-2 gap-6">
              <button 
                onClick={() => setPath('aggiornamento')}
                className={`relative p-8 text-left rounded-3xl border-2 transition-all duration-300 ${
                  path === 'aggiornamento' 
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-lg shadow-emerald-500/10' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`text-sm font-bold tracking-wider uppercase ${path === 'aggiornamento' ? 'text-emerald-600' : 'text-gray-500'}`}>
                    Percorso
                  </div>
                  {path === 'aggiornamento' && <div className="h-6 w-6 rounded-full bg-emerald-500 flex items-center justify-center text-white"><Check className="w-4 h-4" /></div>}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Aggiornamento</h3>
              </button>

              <button 
                onClick={() => setPath('completo')}
                className={`relative p-8 text-left rounded-3xl border-2 transition-all duration-300 ${
                  path === 'completo' 
                    ? 'border-blue-600 bg-blue-50/50 shadow-lg shadow-blue-600/10' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`text-sm font-bold tracking-wider uppercase ${path === 'completo' ? 'text-blue-600' : 'text-gray-500'}`}>
                    Percorso
                  </div>
                  {path === 'completo' && <div className="h-6 w-6 rounded-full bg-blue-600 flex items-center justify-center text-white"><Check className="w-4 h-4" /></div>}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Completo</h3>
              </button>
            </div>

            {/* 2. Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {schedule.map((monthData, idx) => (
                <div key={idx} className="flex flex-col gap-4">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-2">
                    {monthData.month}
                  </h4>
                  <div className="flex flex-col gap-3">
                    {monthData.courses.map(course => {
                      const isActive = activeCategories.includes(course.category);
                      const style = categoryStyles[course.category];
                      
                      return (
                        <div 
                          key={course.id}
                          className={`p-4 rounded-xl border-l-4 bg-white shadow-sm transition-all duration-500 ${style.border} ${isActive ? 'opacity-100' : 'opacity-20 pointer-events-none grayscale'}`}
                        >
                          <div className={`text-[10px] font-bold uppercase tracking-wider mb-1.5 ${style.text}`}>
                            {style.label}
                          </div>
                          <h5 className="font-semibold text-gray-900 text-sm mb-3 leading-snug">
                            {course.title}
                          </h5>
                          <div className="flex flex-wrap gap-2 text-xs font-medium">
                            <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                              {course.hours} Ore
                            </span>
                            <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                              {course.cfp} CFP
                            </span>
                            {course.mef > 0 && (
                              <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                {course.mef} MEF
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Download Brochure CTA */}
            <div className="mt-16 flex justify-center">
              <button className="inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-gray-900 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm hover:shadow-md">
                <Download className="w-5 h-5" />
                Scarica la brochure completa
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function PricingTable() {
  return (
    <section className="py-24 lg:py-32 bg-[#F8F9FA]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
            Quote di partecipazione
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Scegli il percorso più adatto a te. Approfitta dell'offerta di pre-adesione.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr>
                <th className="pb-8 font-bold text-gray-900 text-lg w-1/3"></th>
                <th className="pb-8 font-bold text-gray-900 text-xl w-1/3">Percorso Completo</th>
                <th className="pb-8 font-bold text-gray-900 text-xl w-1/3">Percorso Aggiornamento</th>
              </tr>
            </thead>
            <tbody className="text-gray-900">
              <tr>
                <td className="py-10 font-bold text-lg align-top pr-8">Quota Pre-adesione</td>
                <td className="py-10 align-top pr-8">
                  <div className="text-3xl font-extrabold text-gray-900 tracking-tight">€ 890,00</div>
                  <div className="text-base text-gray-500 mt-2 font-medium">anziché € 1.100,00</div>
                </td>
                <td className="py-10 align-top">
                  <div className="text-3xl font-extrabold text-gray-900 tracking-tight">€ 490,00</div>
                  <div className="text-base text-gray-500 mt-2 font-medium">anziché € 650,00</div>
                </td>
              </tr>
              <tr>
                <td className="py-10 font-bold text-lg align-top pr-8">Abbonati Sistema Integrato</td>
                <td className="py-10 align-top pr-8">
                  <div className="text-3xl font-extrabold text-gray-900 tracking-tight">€ 790,00</div>
                  <div className="text-base text-gray-500 mt-2 font-medium">anziché € 990,00</div>
                </td>
                <td className="py-10 align-top">
                  <div className="text-3xl font-extrabold text-gray-900 tracking-tight">€ 450,00</div>
                  <div className="text-base text-gray-500 mt-2 font-medium">anziché € 590,00</div>
                </td>
              </tr>
              <tr>
                <td className="py-10 font-bold text-lg align-top pr-8">Praticanti</td>
                <td className="py-10 align-top pr-8">
                  <div className="text-3xl font-extrabold text-gray-900 tracking-tight">€ 490,00</div>
                  <div className="text-base text-gray-500 mt-2 font-medium">anziché € 600,00</div>
                </td>
                <td className="py-10 align-top">
                  <div className="text-3xl font-extrabold text-gray-900 tracking-tight">€ 290,00</div>
                  <div className="text-base text-gray-500 mt-2 font-medium">anziché € 350,00</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#F8F9FA] pb-24 lg:pb-32 pt-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Agevolazioni Box */}
        <div className="mb-32 max-w-3xl">
          <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight">
            Agevolazioni Fondo Professionisti
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed font-medium">
            Per il Master 2026-2027 è stato richiesto l’accreditamento a Fondoprofessioni: richiedi il rimborso dell'80% per i dipendenti.
          </p>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pt-12 border-t border-gray-200/60">
          <div className="text-sm font-semibold text-gray-500 tracking-wide uppercase">
            Offerta di Pre-adesione valida fino al 6/7/2026
          </div>
          
          <div className="flex items-center gap-10">
            {/* Eutekne Logo */}
            <div className="text-2xl font-extrabold tracking-tighter text-gray-900">
              Eutekne<span className="text-gray-400">.</span>
            </div>
            {/* Sistemi Logo */}
            <div className="text-2xl font-extrabold tracking-tighter text-gray-900">
              Sistemi<span className="text-gray-400">.</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

function SummaryCard({ path }: { path: 'aggiornamento' | 'completo' }) {
  return (
    <section className="py-24 lg:py-32 bg-[#F8F9FA]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
            Riepilogo del Valore
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Confronta i contenuti inclusi nei due percorsi.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Card 1: Aggiornamento */}
          <div className={`bg-white rounded-3xl p-10 border transition-all duration-300 flex flex-col ${
            path === 'aggiornamento' 
              ? 'border-emerald-500 shadow-xl shadow-emerald-500/10 ring-1 ring-emerald-500 scale-[1.02]' 
              : 'border-gray-200 opacity-70 hover:opacity-100'
          }`}>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-6 uppercase tracking-tight">Percorso di Aggiornamento</h3>
            <ul className="space-y-6 mb-10 flex-grow">
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-emerald-100 text-emerald-600 rounded-full p-1"><Check className="w-4 h-4" /></div>
                <span className="text-lg text-gray-700 font-medium">11 incontri di Aggiornamento tributario</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-emerald-100 text-emerald-600 rounded-full p-1"><Check className="w-4 h-4" /></div>
                <span className="text-lg text-gray-700 font-medium">0 ore in E-learning Materie obbligatorie</span>
              </li>
            </ul>
            <div className="pt-8 border-t border-gray-100 flex flex-col gap-2">
              <span className="text-gray-500 font-medium">Totale crediti inclusi</span>
              <span className="text-lg font-bold text-emerald-600 leading-snug">00 crediti CNDCEC | fino a 0 crediti MEF | fino a 0 crediti OCDL</span>
            </div>
          </div>

          {/* Card 2: Completo */}
          <div className={`bg-white rounded-3xl p-10 border transition-all duration-300 flex flex-col ${
            path === 'completo' 
              ? 'border-blue-600 shadow-xl shadow-blue-600/10 ring-1 ring-blue-600 scale-[1.02]' 
              : 'border-gray-200 opacity-70 hover:opacity-100'
          }`}>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-6 uppercase tracking-tight">Percorso Completo (Revisione 25 ore inclusa)</h3>
            <ul className="space-y-6 mb-10 flex-grow">
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><Check className="w-4 h-4" /></div>
                <span className="text-lg text-gray-700 font-medium">11 incontri di Aggiornamento tributario</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><Check className="w-4 h-4" /></div>
                <span className="text-lg text-gray-700 font-medium">6 incontri di Approfondimento</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><Check className="w-4 h-4" /></div>
                <span className="text-lg text-gray-700 font-medium">12 ore di dirette web sulla Revisione Legale (caratterizzanti)</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><Check className="w-4 h-4" /></div>
                <span className="text-lg text-gray-700 font-medium">5 ore su ESG e Sostenibilità</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><Check className="w-4 h-4" /></div>
                <span className="text-lg text-gray-700 font-medium">3 ore in E-learning Materie obbligatorie</span>
              </li>
            </ul>
            <div className="pt-8 border-t border-gray-100 flex flex-col gap-2">
              <span className="text-gray-500 font-medium">Totale crediti inclusi</span>
              <span className="text-lg font-bold text-blue-600 leading-snug">89 crediti CNDCEC | fino a 28 crediti MEF | fino a 4 crediti OCDL | fino a 5 crediti ESG</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}