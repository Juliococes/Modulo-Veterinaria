import React, { useState } from 'react';
import { Activity, TrendingUp, TrendingDown, Minus, Save, History } from 'lucide-react';
import { VetRecord } from '../../types/vet-record';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SignosVitalesProps {
  record: VetRecord;
  onSave: (data: VetRecord) => void;
}

export const SignosVitales: React.FC<SignosVitalesProps> = ({ record, onSave }) => {
  const [newEntry, setNewEntry] = useState({
    fecha: new Date().toISOString(),
    temperatura_c: 0,
    frecuencia_cardiaca: 0,
    frecuencia_respiratoria: 0,
    mucosas: 'rosadas' as any,
    hidratacion: 'normal' as any,
    condicion_corporal: 5,
    peso_kg: record.paciente.peso_kg || 0,
    notas: '',
  });

  const handleSave = () => {
    const updatedRecord = {
      ...record,
      signos_vitales: [newEntry, ...record.signos_vitales],
      paciente: {
        ...record.paciente,
        peso_kg: newEntry.peso_kg,
      }
    };
    onSave(updatedRecord);
  };

  const getTrend = (current: number | undefined, previous: number | undefined) => {
    if (current === undefined || previous === undefined) return <Minus size={12} className="text-text-muted" />;
    if (current > previous) return <TrendingUp size={12} className="text-primary" />;
    if (current < previous) return <TrendingDown size={12} className="text-warning" />;
    return <Minus size={12} className="text-text-muted" />;
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <Card className="card-surface">
        <CardHeader>
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <Activity size={16} className="text-primary" /> Nuevo Registro de Signos Vitales
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">Temperatura (°C)</label>
              <Input 
                type="number" 
                step="0.1"
                value={newEntry.temperatura_c}
                onChange={(e) => setNewEntry({...newEntry, temperatura_c: parseFloat(e.target.value)})}
                className="bg-black/40 border-white/10 focus-visible:ring-primary font-mono tabular-nums"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">FC (lpm)</label>
              <Input 
                type="number" 
                value={newEntry.frecuencia_cardiaca}
                onChange={(e) => setNewEntry({...newEntry, frecuencia_cardiaca: parseInt(e.target.value)})}
                className="bg-black/40 border-white/10 focus-visible:ring-primary font-mono tabular-nums"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">FR (rpm)</label>
              <Input 
                type="number" 
                value={newEntry.frecuencia_respiratoria}
                onChange={(e) => setNewEntry({...newEntry, frecuencia_respiratoria: parseInt(e.target.value)})}
                className="bg-black/40 border-white/10 focus-visible:ring-primary font-mono tabular-nums"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">Peso (kg)</label>
              <Input 
                type="number" 
                step="0.01"
                value={newEntry.peso_kg}
                onChange={(e) => setNewEntry({...newEntry, peso_kg: parseFloat(e.target.value)})}
                className="bg-black/40 border-white/10 focus-visible:ring-primary font-mono tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">Mucosas</label>
              <Select 
                value={newEntry.mucosas} 
                onValueChange={(val) => setNewEntry({...newEntry, mucosas: val as any})}
              >
                <SelectTrigger className="bg-black/40 border-white/10 focus:ring-primary">
                  <SelectValue placeholder="Seleccione estado" />
                </SelectTrigger>
                <SelectContent className="bg-surface border-white/10 text-white">
                  <SelectItem value="rosadas">Rosadas</SelectItem>
                  <SelectItem value="palidas">Pálidas</SelectItem>
                  <SelectItem value="ictericas">Ictéricas</SelectItem>
                  <SelectItem value="cianoticas">Cianóticas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">Hidratación</label>
              <Select 
                value={newEntry.hidratacion} 
                onValueChange={(val) => setNewEntry({...newEntry, hidratacion: val as any})}
              >
                <SelectTrigger className="bg-black/40 border-white/10 focus:ring-primary">
                  <SelectValue placeholder="Seleccione estado" />
                </SelectTrigger>
                <SelectContent className="bg-surface border-white/10 text-white">
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="leve">Leve (5%)</SelectItem>
                  <SelectItem value="moderada">Moderada (8%)</SelectItem>
                  <SelectItem value="severa">Severa (10%+)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-text-muted uppercase tracking-wider">Condición Corporal (1-9)</label>
              <div className="flex items-center gap-2">
                <Input 
                  type="range" 
                  min="1" 
                  max="9" 
                  value={newEntry.condicion_corporal}
                  onChange={(e) => setNewEntry({...newEntry, condicion_corporal: parseInt(e.target.value)})}
                  className="accent-primary h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-mono w-4">{newEntry.condicion_corporal}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSave} className="bg-primary hover:bg-primary-hover text-white">
              <Save size={16} className="mr-2" /> Guardar Registro
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* History Table */}
      <Card className="card-surface">
        <CardHeader>
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <History size={16} className="text-primary" /> Historial de Signos Vitales
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/5 text-text-muted uppercase text-[10px] tracking-widest">
                  <th className="pb-4 font-medium">Fecha</th>
                  <th className="pb-4 font-medium">Temp</th>
                  <th className="pb-4 font-medium">FC</th>
                  <th className="pb-4 font-medium">FR</th>
                  <th className="pb-4 font-medium">Peso</th>
                  <th className="pb-4 font-medium">Condición</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {record.signos_vitales.map((entry, i) => {
                  const prev = record.signos_vitales[i + 1];
                  return (
                    <tr key={i} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4 tabular-nums text-text-muted">{new Date(entry.fecha).toLocaleDateString()}</td>
                      <td className="py-4 tabular-nums">
                        <div className="flex items-center gap-2">
                          {entry.temperatura_c}°C
                          {getTrend(entry.temperatura_c, prev?.temperatura_c)}
                        </div>
                      </td>
                      <td className="py-4 tabular-nums">
                        <div className="flex items-center gap-2">
                          {entry.frecuencia_cardiaca} lpm
                          {getTrend(entry.frecuencia_cardiaca, prev?.frecuencia_cardiaca)}
                        </div>
                      </td>
                      <td className="py-4 tabular-nums">
                        <div className="flex items-center gap-2">
                          {entry.frecuencia_respiratoria} rpm
                          {getTrend(entry.frecuencia_respiratoria, prev?.frecuencia_respiratoria)}
                        </div>
                      </td>
                      <td className="py-4 tabular-nums">
                        <div className="flex items-center gap-2">
                          {entry.peso_kg} kg
                          {getTrend(entry.peso_kg, prev?.peso_kg)}
                        </div>
                      </td>
                      <td className="py-4 tabular-nums">{entry.condicion_corporal}/9</td>
                    </tr>
                  );
                })}
                {record.signos_vitales.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-text-muted italic">No hay registros históricos</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
