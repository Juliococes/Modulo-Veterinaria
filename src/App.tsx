import React, { useState, useMemo, useEffect } from 'react';
import { 
  Dog, Cat, Bird, Heart, ChevronRight, User, 
  Activity, ShieldCheck, History, Pill, Stethoscope,
  Syringe, Bug, ListTodo, Info
} from 'lucide-react';
import { MOCK_PATIENTS } from './data/mock-data';
import { VetRecord } from './types/vet-record';
import { Resumen } from './components/features/Resumen';
import { Anamnesis } from './components/features/Anamnesis';
import { SignosVitales } from './components/features/SignosVitales';
import { Vacunas } from './components/features/Vacunas';
import { Desparasitacion } from './components/features/Desparasitacion';
import { Historial } from './components/features/Historial';
import { PlanTratamiento } from './components/features/PlanTratamiento';
import { ConnectProviderModal } from './components/features/ConnectProviderModal';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function App() {
  const [patients, setPatients] = useState<VetRecord[]>(MOCK_PATIENTS);
  const [selectedId, setSelectedId] = useState<string>(MOCK_PATIENTS[0].paciente.id);
  const [activeTab, setActiveTab] = useState('resumen');
  const [isLoading, setIsLoading] = useState(false);

  const selectedPatient = useMemo(() => 
    patients.find(p => p.paciente.id === selectedId)!, 
    [patients, selectedId]
  );

  const handlePatientSelect = (id: string) => {
    if (id === selectedId) return;
    setIsLoading(true);
    setSelectedId(id);
    // Simulate loading
    setTimeout(() => setIsLoading(false), 300);
  };

  const handleUpdateRecord = (updated: VetRecord) => {
    setPatients(prev => prev.map(p => p.paciente.id === updated.paciente.id ? updated : p));
    // Simulated toast/feedback
    console.log('Record updated successfully');
  };

  const getSpeciesIcon = (especie: string) => {
    switch (especie) {
      case 'canino': return <Dog size={20} />;
      case 'felino': return <Cat size={20} />;
      case 'ave': return <Bird size={20} />;
      default: return <Heart size={20} />;
    }
  };

  const tabs = [
    { id: 'resumen', label: 'Resumen', icon: <Info size={14} /> },
    { id: 'anamnesis', label: 'Anamnesis', icon: <Stethoscope size={14} /> },
    { id: 'signos_vitales', label: 'Signos vitales', icon: <Activity size={14} /> },
    { id: 'vacunas', label: 'Vacunas', icon: <Syringe size={14} /> },
    { id: 'desparasitacion', label: 'Desparasitación', icon: <Bug size={14} /> },
    { id: 'historial', label: 'Historial', icon: <History size={14} /> },
    { id: 'plan_tratamiento', label: 'Plan tratamiento', icon: <ListTodo size={14} /> },
  ];

  return (
    <div className="dark min-h-screen w-full relative overflow-x-hidden selection:bg-primary/30 selection:text-primary-hover bg-background text-white">
      <div className="dot-grid" />

      {/* TOP BAR */}
      <header className="h-16 border-b border-border bg-background/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-white">
              S
            </div>
            <span className="font-bold text-xl tracking-tight text-white">SurGira</span>
          </div>
          <div className="h-6 w-[1px] bg-border mx-2" />
          <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary text-[10px] h-6 px-2 rounded-full font-bold">
            Plan Pro
          </Badge>
        </div>
        
        <div className="flex items-center gap-6">
          <ConnectProviderModal />
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[12px] font-bold text-white">Clínica Veterinaria San Bernardo</p>
              <p className="text-[10px] text-text-label font-medium">Sede Providencia</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#1e293b] border border-border flex items-center justify-center font-bold text-primary text-sm">
              AP
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto p-8 space-y-10">
        
        {/* PAGE HEADER */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white tracking-tight">Expediente Clínico</h1>
          <p className="text-text-label text-sm">Gestiona la información y salud de tus pacientes en tiempo real.</p>
        </div>

        {/* PATIENT SELECTOR ROW */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {patients.map((p) => (
            <button
              key={p.paciente.id}
              onClick={() => handlePatientSelect(p.paciente.id)}
              className={`stat-card text-left transition-all group ${
                selectedId === p.paciente.id 
                  ? 'border-primary ring-1 ring-primary/30 bg-primary/[0.02]' 
                  : 'hover:border-white/20'
              }`}
            >
              <div className="stat-label">
                {p.paciente.especie === 'canino' ? <Dog size={14} /> : p.paciente.especie === 'felino' ? <Cat size={14} /> : <Bird size={14} />}
                {p.paciente.especie}
              </div>
              <div className="stat-value">{p.paciente.nombre}</div>
              <div className="text-[11px] text-text-label font-medium">
                {p.paciente.raza} • {p.paciente.edad_aproximada}
              </div>
            </button>
          ))}
        </section>

        {/* MAIN RECORD PANEL */}
        <div className="space-y-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full gap-10">
            <TabsList className="bg-transparent h-auto p-0 gap-8 justify-start border-b border-border w-full rounded-none">
              {tabs.map(tab => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="bg-transparent border-none p-0 pb-4 rounded-none text-sm font-bold text-text-label data-active:text-white data-active:border-b-[3px] data-active:border-primary transition-all hover:text-white flex-none"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {isLoading ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24 bg-white/5 rounded-lg" />)}
                </div>
                <Skeleton className="h-64 bg-white/5 rounded-lg w-full" />
              </div>
            ) : (
              <>
                <TabsContent value="resumen" className="m-0 focus-visible:outline-none">
                  <Resumen record={selectedPatient} />
                </TabsContent>
                <TabsContent value="anamnesis" className="m-0 focus-visible:outline-none">
                  <Anamnesis record={selectedPatient} onSave={handleUpdateRecord} />
                </TabsContent>
                <TabsContent value="signos_vitales" className="m-0 focus-visible:outline-none">
                  <SignosVitales record={selectedPatient} onSave={handleUpdateRecord} />
                </TabsContent>
                <TabsContent value="vacunas" className="m-0 focus-visible:outline-none">
                  <Vacunas record={selectedPatient} />
                </TabsContent>
                <TabsContent value="desparasitacion" className="m-0 focus-visible:outline-none">
                  <Desparasitacion record={selectedPatient} />
                </TabsContent>
                <TabsContent value="historial" className="m-0 focus-visible:outline-none">
                  <Historial record={selectedPatient} />
                </TabsContent>
                <TabsContent value="plan_tratamiento" className="m-0 focus-visible:outline-none">
                  <PlanTratamiento record={selectedPatient} />
                </TabsContent>
              </>
            )}
          </Tabs>
        </div>
      </main>
    </div>
  );
}
