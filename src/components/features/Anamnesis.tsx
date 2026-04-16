import React, { useState } from 'react';
import { X, Plus, Save } from 'lucide-react';
import { VetRecord } from '../../types/vet-record';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface AnamnesisProps {
  record: VetRecord;
  onSave: (data: VetRecord) => void;
}

export const Anamnesis: React.FC<AnamnesisProps> = ({ record, onSave }) => {
  const [formData, setFormData] = useState(record);
  const [newTag, setNewTag] = useState({ type: '', value: '' });

  const handleAddTag = (field: keyof typeof record.anamnesis) => {
    if (!newTag.value.trim()) return;
    const currentArray = formData.anamnesis[field] as string[];
    setFormData({
      ...formData,
      anamnesis: {
        ...formData.anamnesis,
        [field]: [...currentArray, newTag.value.trim()],
      },
    });
    setNewTag({ type: '', value: '' });
  };

  const handleRemoveTag = (field: keyof typeof record.anamnesis, index: number) => {
    const currentArray = formData.anamnesis[field] as string[];
    setFormData({
      ...formData,
      anamnesis: {
        ...formData.anamnesis,
        [field]: currentArray.filter((_, i) => i !== index),
      },
    });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <Card className="card-surface">
        <CardHeader>
          <CardTitle className="text-sm font-bold">Información de Consulta</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs text-label uppercase tracking-wider">Motivo de Consulta</label>
              <Textarea 
                placeholder="Describa el motivo..."
                value={formData.anamnesis.motivo_consulta}
                onChange={(e) => setFormData({...formData, anamnesis: {...formData.anamnesis, motivo_consulta: e.target.value}})}
                className="bg-black/40 border-white/10 focus-visible:ring-primary min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-label uppercase tracking-wider">Antecedentes</label>
              <Textarea 
                placeholder="Antecedentes relevantes..."
                value={formData.anamnesis.antecedentes}
                onChange={(e) => setFormData({...formData, anamnesis: {...formData.anamnesis, antecedentes: e.target.value}})}
                className="bg-black/40 border-white/10 focus-visible:ring-primary min-h-[100px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs text-label uppercase tracking-wider">Alimentación</label>
              <Input 
                value={formData.anamnesis.alimentacion}
                onChange={(e) => setFormData({...formData, anamnesis: {...formData.anamnesis, alimentacion: e.target.value}})}
                className="bg-black/40 border-white/10 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-label uppercase tracking-wider">Ambiente</label>
              <Select 
                value={formData.anamnesis.ambiente} 
                onValueChange={(val) => setFormData({...formData, anamnesis: {...formData.anamnesis, ambiente: val as any}})}
              >
                <SelectTrigger className="bg-black/40 border-white/10 focus:ring-primary">
                  <SelectValue placeholder="Seleccione ambiente" />
                </SelectTrigger>
                <SelectContent className="bg-surface border-white/10 text-white">
                  <SelectItem value="interior">Interior</SelectItem>
                  <SelectItem value="exterior">Exterior</SelectItem>
                  <SelectItem value="mixto">Mixto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tags Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Alergias */}
        <Card className="card-surface">
          <CardHeader>
            <CardTitle className="text-sm font-bold">Alergias</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {formData.anamnesis.alergias.map((tag, i) => (
                <Badge key={i} variant="secondary" className="bg-white/5 border-white/10 text-white gap-2 py-1 px-3">
                  {tag}
                  <button onClick={() => handleRemoveTag('alergias', i)} className="hover:text-primary transition-colors">
                    <X size={12} />
                  </button>
                </Badge>
              ))}
              {formData.anamnesis.alergias.length === 0 && <p className="text-xs text-text-muted italic">No hay alergias registradas</p>}
            </div>
            <div className="flex gap-2">
              <Input 
                placeholder="Nueva alergia..."
                value={newTag.type === 'alergias' ? newTag.value : ''}
                onChange={(e) => setNewTag({ type: 'alergias', value: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTag('alergias')}
                className="bg-black/40 border-white/10 focus-visible:ring-primary h-8 text-xs"
              />
              <Button size="sm" variant="outline" onClick={() => handleAddTag('alergias')} className="h-8 border-primary/30 text-primary hover:bg-primary/10">
                <Plus size={14} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Medicamentos Actuales */}
        <Card className="card-surface">
          <CardHeader>
            <CardTitle className="text-sm font-bold">Medicamentos Actuales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {formData.anamnesis.medicamentos_actuales.map((tag, i) => (
                <Badge key={i} variant="secondary" className="bg-white/5 border-white/10 text-white gap-2 py-1 px-3">
                  {tag}
                  <button onClick={() => handleRemoveTag('medicamentos_actuales', i)} className="hover:text-primary transition-colors">
                    <X size={12} />
                  </button>
                </Badge>
              ))}
              {formData.anamnesis.medicamentos_actuales.length === 0 && <p className="text-xs text-text-muted italic">No hay medicamentos registrados</p>}
            </div>
            <div className="flex gap-2">
              <Input 
                placeholder="Nuevo medicamento..."
                value={newTag.type === 'medicamentos_actuales' ? newTag.value : ''}
                onChange={(e) => setNewTag({ type: 'medicamentos_actuales', value: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTag('medicamentos_actuales')}
                className="bg-black/40 border-white/10 focus-visible:ring-primary h-8 text-xs"
              />
              <Button size="sm" variant="outline" onClick={() => handleAddTag('medicamentos_actuales')} className="h-8 border-primary/30 text-primary hover:bg-primary/10">
                <Plus size={14} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={() => onSave(formData)} className="bg-primary hover:bg-primary-hover text-white px-8">
          <Save size={16} className="mr-2" /> Guardar Anamnesis
        </Button>
      </div>
    </div>
  );
};
