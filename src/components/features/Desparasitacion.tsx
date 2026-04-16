import React from 'react';
import { Pill, Calendar, Plus, ShieldCheck, Clock, AlertCircle, Bug } from 'lucide-react';
import { VetRecord } from '../../types/vet-record';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface DesparasitacionProps {
  record: VetRecord;
}

export const Desparasitacion: React.FC<DesparasitacionProps> = ({ record }) => {
  const getStatus = (proximaAplicacion: string | undefined) => {
    if (!proximaAplicacion) return { label: 'Al día', variant: 'teal' as const, icon: <ShieldCheck size={14} /> };
    const nextDate = new Date(proximaAplicacion);
    const now = new Date();
    const diffDays = Math.ceil((nextDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { label: 'Vencida', variant: 'default' as const, icon: <AlertCircle size={14} className="text-text-muted" /> };
    if (diffDays < 15) return { label: 'Próxima', variant: 'warning' as const, icon: <Clock size={14} /> };
    return { label: 'Al día', variant: 'teal' as const, icon: <ShieldCheck size={14} /> };
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-widest">Control Antiparasitario</h3>
        <Button size="sm" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
          <Plus size={14} className="mr-2" /> Agregar Control
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {record.desparasitacion.map((item, i) => {
          const status = getStatus(item.proxima_aplicacion);
          return (
            <Card key={i} className="card-surface group hover:border-primary/30 transition-all">
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Bug size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{item.producto}</p>
                      <Badge variant="secondary" className="bg-white/5 border-white/10 text-[10px] uppercase tracking-wider mt-1">
                        {item.tipo}
                      </Badge>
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
                    <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Última Dosis</p>
                    <div className="flex items-center gap-2 text-xs tabular-nums">
                      <Calendar size={12} className="text-text-muted" />
                      {item.fecha}
                    </div>
                  </div>
                  {item.proxima_aplicacion && (
                    <div>
                      <p className="text-[10px] text-text-muted uppercase tracking-widest mb-1">Próxima Dosis</p>
                      <div className={`flex items-center gap-2 text-xs tabular-nums font-bold ${status.variant === 'warning' ? 'text-warning' : 'text-primary'}`}>
                        <Clock size={12} />
                        {item.proxima_aplicacion}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {record.desparasitacion.length === 0 && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-text-muted space-y-4 border border-dashed border-white/10 rounded-lg">
            <Bug size={48} className="opacity-20" />
            <div className="text-center">
              <p className="text-sm font-medium">No hay registros de desparasitación</p>
              <p className="text-xs opacity-60">Mantenga a su mascota protegida de parásitos.</p>
            </div>
            <Button size="sm" variant="outline" className="border-primary/30 text-primary">
              Registrar primera dosis
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
