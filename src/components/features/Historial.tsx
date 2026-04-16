import React, { useState } from 'react';
import { History, Search, Filter, ChevronDown, ChevronUp, Stethoscope, Syringe, AlertCircle, Scissors, Heart, Activity } from 'lucide-react';
import { VetRecord } from '../../types/vet-record';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

interface HistorialProps {
  record: VetRecord;
}

export const Historial: React.FC<HistorialProps> = ({ record }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<string[]>([]);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const getIcon = (tipo: string) => {
    switch (tipo) {
      case 'consulta': return <Stethoscope size={16} />;
      case 'vacuna': return <Syringe size={16} />;
      case 'emergencia': return <AlertCircle size={16} className="text-warning" />;
      case 'grooming': return <Scissors size={16} />;
      case 'control': return <Activity size={16} />;
      default: return <Heart size={16} />;
    }
  };

  const filteredHistorial = filter.length > 0 
    ? record.historial.filter(item => filter.includes(item.tipo))
    : record.historial;

  const types = ['consulta', 'cirugia', 'emergencia', 'control', 'vacuna', 'grooming'];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="flex flex-wrap gap-3">
          {types.map(type => (
            <button
              key={type}
              onClick={() => setFilter(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type])}
              className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold border transition-all ${
                filter.includes(type) 
                  ? 'bg-primary border-primary text-white' 
                  : 'bg-white/5 border-white/10 text-text-label hover:border-white/20'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-label" />
          <Input 
            placeholder="Buscar en historial..." 
            className="bg-white/[0.03] border-white/10 pl-10 h-10 text-xs focus-visible:ring-primary rounded-lg"
          />
        </div>
      </div>

      {/* Table-like List */}
      <div className="border border-border rounded-xl overflow-hidden">
        <div className="grid grid-cols-[120px_1fr_150px_150px_40px] gap-4 px-6 py-4 bg-white/[0.02] border-b border-border">
          <span className="text-[10px] font-bold text-text-label uppercase tracking-widest">Fecha</span>
          <span className="text-[10px] font-bold text-text-label uppercase tracking-widest">Motivo / Diagnóstico</span>
          <span className="text-[10px] font-bold text-text-label uppercase tracking-widest">Tipo</span>
          <span className="text-[10px] font-bold text-text-label uppercase tracking-widest">Profesional</span>
          <span className="text-[10px] font-bold text-text-label uppercase tracking-widest text-right"></span>
        </div>
        
        <div className="divide-y divide-border">
          {filteredHistorial.map((item, i) => (
            <div key={i} className="group cursor-pointer" onClick={() => toggleExpand(i)}>
              <div className="grid grid-cols-[120px_1fr_150px_150px_40px] gap-4 px-6 py-6 hover:bg-white/[0.01] transition-colors items-center">
                <div className="font-mono text-[12px] text-white font-medium">{item.fecha}</div>
                <div className="space-y-1">
                  <div className="text-[14px] font-bold text-white group-hover:text-primary transition-colors">{item.motivo}</div>
                  <div className="text-[12px] text-text-label">{item.diagnostico}</div>
                </div>
                <div>
                  <span className="inline-flex px-2 py-0.5 rounded border border-white/10 text-text-label text-[10px] font-bold uppercase tracking-wider">
                    {item.tipo}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-[10px] font-bold text-primary">
                      {item.profesional.split(' ')[1][0]}
                    </div>
                    <span className="text-[12px] font-bold text-white">{item.profesional.split(' ')[1]}</span>
                  </div>
                </div>
                <div className="text-right">
                  {expandedIndex === i ? <ChevronUp size={16} className="text-text-label" /> : <ChevronDown size={16} className="text-text-label" />}
                </div>
              </div>

              {expandedIndex === i && (
                <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
                  <div className="ml-[136px] p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                    <p className="text-[10px] text-text-label uppercase tracking-widest mb-2 font-bold">Tratamiento / Indicaciones</p>
                    <p className="text-[13px] leading-relaxed text-white/80">
                      {item.tratamiento || 'Sin indicaciones adicionales registradas.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {filteredHistorial.length === 0 && (
        <div className="py-20 text-center border border-dashed border-border rounded-xl">
          <p className="text-sm text-text-label italic">No se encontraron registros con los filtros seleccionados.</p>
        </div>
      )}
    </div>
  );
};
