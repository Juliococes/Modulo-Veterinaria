import React from 'react';
import { Syringe, Calendar, Plus, ShieldCheck, Clock, AlertCircle } from 'lucide-react';
import { VetRecord } from '../../types/vet-record';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface VacunasProps {
  record: VetRecord;
}

export const Vacunas: React.FC<VacunasProps> = ({ record }) => {
  const getStatus = (proximaDosis: string | undefined) => {
    if (!proximaDosis) return { label: 'Al día', variant: 'teal' as const, icon: <ShieldCheck size={14} /> };
    const nextDate = new Date(proximaDosis);
    const now = new Date();
    const diffDays = Math.ceil((nextDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { label: 'Vencida', variant: 'default' as const, icon: <AlertCircle size={14} className="text-text-muted" /> };
    if (diffDays < 30) return { label: 'Próxima', variant: 'warning' as const, icon: <Clock size={14} /> };
    return { label: 'Al día', variant: 'teal' as const, icon: <ShieldCheck size={14} /> };
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* Header with Micro-chart */}
      <Card className="card-surface overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Syringe size={16} className="text-primary" /> Calendario de Vacunación
              </h3>
              <p className="text-xs text-text-muted mt-1">Esquema estándar para {record.paciente.especie}</p>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="flex-1 md:w-48 h-2 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary" 
                  style={{ width: `${(record.vacunas.length / 5) * 100}%` }} 
                />
              </div>
              <span className="text-[10px] text-text-muted uppercase font-bold">{record.vacunas.length}/5 Aplicadas</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest">Vacunas Aplicadas</h3>
        <Button size="sm" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
          <Plus size={14} className="mr-2" /> Agregar Vacuna
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {record.vacunas.map((vacuna, i) => {
          const status = getStatus(vacuna.proxima_dosis);
          return (
            <Card key={i} className="card-surface group hover:border-primary/30 transition-all">
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Syringe size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{vacuna.tipo}</p>
                      <p className="text-[10px] text-text-muted uppercase tracking-wider mt-0.5">{vacuna.laboratorio || 'Laboratorio N/A'}</p>
                    </div>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`
                      ${status.variant === 'teal' ? 'border-primary/30 text-primary bg-primary/10' : ''}
                      ${status.variant === 'warning' ? 'border-warning/30 text-warning bg-warning/10' : ''}
                      ${status.variant === 'default' ? 'border-white/10 text-text-muted bg-white/5' : ''}
                      flex items-center gap-1.5 py-1 px-2
                    `}
                  >
                    {status.icon}
                    {status.label}
                  </Badge>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                  <div>
                    <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Aplicación</p>
                    <div className="flex items-center gap-2 text-xs tabular-nums">
                      <Calendar size={12} className="text-text-muted" />
                      {vacuna.fecha_aplicacion}
                    </div>
                  </div>
                  {vacuna.proxima_dosis && (
                    <div>
                      <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Próxima Dosis</p>
                      <div className={`flex items-center gap-2 text-xs tabular-nums font-bold ${status.variant === 'warning' ? 'text-warning' : 'text-primary'}`}>
                        <Clock size={12} />
                        {vacuna.proxima_dosis}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <p className="text-[10px] text-text-muted italic">Lote: {vacuna.lote || '-'}</p>
                  <p className="text-[10px] text-text-muted">{vacuna.profesional}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {record.vacunas.length === 0 && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-text-muted space-y-4 border border-dashed border-white/10 rounded-lg">
            <Syringe size={48} className="opacity-20" />
            <div className="text-center">
              <p className="text-sm font-medium">No hay vacunas registradas</p>
              <p className="text-xs opacity-60">Inicie el plan de vacunación para este paciente.</p>
            </div>
            <Button size="sm" variant="outline" className="border-primary/30 text-primary">
              Agregar primera vacuna
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
