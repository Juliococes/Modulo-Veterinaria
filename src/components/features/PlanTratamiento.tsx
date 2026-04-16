import React from 'react';
import { Pill, Clock, CheckCircle2, XCircle, Plus, Calendar, AlertCircle } from 'lucide-react';
import { VetRecord } from '../../types/vet-record';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PlanTratamientoProps {
  record: VetRecord;
}

export const PlanTratamiento: React.FC<PlanTratamientoProps> = ({ record }) => {
  const getStatusBadge = (estado: string) => {
    switch (estado) {
      case 'en_curso': return <Badge variant="outline" className="border-primary/30 text-primary bg-primary/10 flex items-center gap-1.5 py-1 px-2"><Clock size={14} /> En curso</Badge>;
      case 'completado': return <Badge variant="outline" className="border-teal-500/30 text-teal-500 bg-teal-500/10 flex items-center gap-1.5 py-1 px-2"><CheckCircle2 size={14} /> Completado</Badge>;
      case 'cancelado': return <Badge variant="outline" className="border-white/10 text-text-muted bg-white/5 flex items-center gap-1.5 py-1 px-2"><XCircle size={14} /> Cancelado</Badge>;
      default: return <Badge variant="outline" className="border-warning/30 text-warning bg-warning/10 flex items-center gap-1.5 py-1 px-2"><AlertCircle size={14} /> Pendiente</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest">Planes de Tratamiento</h3>
        <Button size="sm" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
          <Plus size={14} className="mr-2" /> Nuevo Plan
        </Button>
      </div>

      <div className="space-y-4">
        {record.planes_tratamiento.map((plan, i) => (
          <Card key={i} className={`card-surface overflow-hidden ${plan.estado === 'completado' || plan.estado === 'cancelado' ? 'opacity-60 grayscale' : ''}`}>
            <CardHeader className="pb-4 border-b border-white/5">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3">
                    <p className="font-bold text-sm">{plan.descripcion}</p>
                    {getStatusBadge(plan.estado)}
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1.5 text-[10px] text-text-muted uppercase tracking-widest">
                      <Calendar size={12} />
                      Inicio: {plan.fecha_inicio}
                    </div>
                    {plan.fecha_fin && (
                      <div className="flex items-center gap-1.5 text-[10px] text-text-muted uppercase tracking-widest">
                        <Calendar size={12} />
                        Fin: {plan.fecha_fin}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/5 text-text-muted uppercase text-[9px] tracking-widest">
                    <tr>
                      <th className="px-6 py-3 font-medium">Medicamento</th>
                      <th className="px-6 py-3 font-medium">Dosis</th>
                      <th className="px-6 py-3 font-medium">Frecuencia</th>
                      <th className="px-6 py-3 font-medium">Duración</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {plan.medicamentos.map((med, j) => (
                      <tr key={j} className="group hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-bold flex items-center gap-2">
                          <Pill size={14} className="text-primary" />
                          {med.nombre}
                        </td>
                        <td className="px-6 py-4 tabular-nums">{med.dosis}</td>
                        <td className="px-6 py-4">{med.frecuencia}</td>
                        <td className="px-6 py-4 font-medium text-primary">{med.duracion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))}
        {record.planes_tratamiento.length === 0 && (
          <div className="py-12 flex flex-col items-center justify-center text-text-muted space-y-4 border border-dashed border-white/10 rounded-lg">
            <Pill size={48} className="opacity-20" />
            <div className="text-center">
              <p className="text-sm font-medium">No hay planes de tratamiento activos</p>
              <p className="text-xs opacity-60">Cree un plan para el seguimiento médico del paciente.</p>
            </div>
            <Button size="sm" variant="outline" className="border-primary/30 text-primary">
              Crear primer plan
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
