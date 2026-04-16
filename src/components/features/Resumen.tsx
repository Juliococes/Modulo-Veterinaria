import React from 'react';
import { Dog, Cat, Bird, Heart, User, Phone, Mail, History, Activity, AlertTriangle, Shield } from 'lucide-react';
import { VetRecord } from '../../types/vet-record';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ResumenProps {
  record: VetRecord;
}

export const Resumen: React.FC<ResumenProps> = ({ record }) => {
  const getSpeciesIcon = (especie: string) => {
    switch (especie) {
      case 'canino': return <Dog size={24} />;
      case 'felino': return <Cat size={24} />;
      case 'ave': return <Bird size={24} />;
      default: return <Heart size={24} />;
    }
  };

  const lastVisit = record.historial[0];

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Paciente */}
        <div className="stat-card">
          <div className="stat-label">
            <Shield size={14} className="text-primary" />
            Identificación
          </div>
          <div className="stat-value text-2xl">MC #{record.paciente.microchip || '985123456789'}</div>
          <div className="text-[11px] text-text-label font-medium capitalize">
            {record.paciente.sexo} • {record.paciente.esterilizado ? 'Esterilizada' : 'No Esterilizada'}
          </div>
        </div>

        {/* Tutor */}
        <div className="stat-card">
          <div className="stat-label">
            <User size={14} className="text-primary" />
            Tutor Responsable
          </div>
          <div className="stat-value text-2xl">{record.tutor.nombre.split(' ')[0]}</div>
          <div className="text-[11px] text-primary font-bold tracking-wider">
            {record.tutor.telefono}
          </div>
        </div>

        {/* Alertas */}
        <div className="stat-card">
          <div className="stat-label">
            <AlertTriangle size={14} className="text-warning" />
            Alertas Activas
          </div>
          <div className="flex flex-col gap-2">
            {record.anamnesis.alergias.length > 0 ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-warning" />
                <span className="text-sm font-bold text-white uppercase tracking-tight">Alergia: {record.anamnesis.alergias[0]}</span>
              </div>
            ) : (
              <span className="text-sm font-bold text-text-label">Sin alertas</span>
            )}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-[11px] font-bold text-primary uppercase tracking-wider">Plan en curso</span>
            </div>
          </div>
        </div>

        {/* Ultima Visita */}
        <div className="stat-card">
          <div className="stat-label">
            <Activity size={14} className="text-primary" />
            Último Peso
          </div>
          <div className="stat-value text-2xl font-mono">{record.paciente.peso_kg} kg</div>
          <div className="text-[11px] text-success font-bold flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-success" />
            Tendencia: Estable
          </div>
        </div>
      </div>

      {/* Historial Reciente Table-like */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white tracking-tight">Historial Reciente</h3>
            <button className="text-[11px] font-bold text-primary uppercase tracking-widest hover:text-primary-hover transition-colors">
              Ver todo el historial
            </button>
          </div>
          
          <div className="border border-border rounded-xl overflow-hidden">
            <div className="grid grid-cols-[120px_1fr_150px] gap-4 px-6 py-3 bg-white/[0.02] border-b border-border">
              <span className="text-[10px] font-bold text-text-label uppercase tracking-widest">Fecha</span>
              <span className="text-[10px] font-bold text-text-label uppercase tracking-widest">Motivo / Diagnóstico</span>
              <span className="text-[10px] font-bold text-text-label uppercase tracking-widest text-right">Profesional</span>
            </div>
            
            <div className="divide-y divide-border">
              {record.historial.slice(0, 3).map((item, i) => (
                <div key={i} className="grid grid-cols-[120px_1fr_150px] gap-4 px-6 py-5 hover:bg-white/[0.01] transition-colors group">
                  <div className="font-mono text-[12px] text-white font-medium">{item.fecha}</div>
                  <div className="space-y-1">
                    <div className="text-[14px] font-bold text-white group-hover:text-primary transition-colors">{item.motivo}</div>
                    <div className="text-[12px] text-text-label">{item.diagnostico}</div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider">
                      {item.profesional.split(' ')[1]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Vitals & Tasks */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-[0.1em]">Signos Vitales</h3>
            <div className="border border-border rounded-xl p-6 space-y-4 bg-white/[0.01]">
              <div className="space-y-3">
                {[
                  { label: 'Temperatura', value: `${record.signos_vitales[0]?.temperatura_c ?? '--'} °C` },
                  { label: 'F. Cardíaca', value: `${record.signos_vitales[0]?.frecuencia_cardiaca ?? '--'} lpm` },
                  { label: 'F. Resp.', value: `${record.signos_vitales[0]?.frecuencia_respiratoria ?? '--'} rpm` },
                  { label: 'Capilar', value: '2 seg' },
                  { label: 'Condición', value: `${record.signos_vitales[0]?.condicion_corporal ?? '--'} / 9` },
                ].map((stat, i) => (
                  <div key={i} className="flex justify-between items-center text-[12px]">
                    <span className="text-text-label font-medium">{stat.label}</span>
                    <span className="font-mono text-white font-bold">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-[0.1em]">Próximas Tareas</h3>
            <div className="space-y-3">
              <div className="flex gap-3 p-4 border border-border rounded-xl bg-white/[0.01]">
                <div className="w-1 h-8 bg-primary rounded-full shrink-0" />
                <div>
                  <div className="text-[13px] font-bold text-white">Control Otitis</div>
                  <div className="text-[10px] text-text-label uppercase font-bold tracking-wider">17 MAR 2024</div>
                </div>
              </div>
              <div className="flex gap-3 p-4 border border-border rounded-xl bg-white/[0.01]">
                <div className="w-1 h-8 bg-warning rounded-full shrink-0" />
                <div>
                  <div className="text-[13px] font-bold text-white">Vacuna Rabia</div>
                  <div className="text-[10px] text-text-label uppercase font-bold tracking-wider">20 MAY 2024</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
