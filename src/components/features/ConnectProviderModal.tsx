import React, { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { 
  Cloud, 
  CheckCircle2, 
  Loader2, 
  X, 
  ExternalLink, 
  Shield, 
  Database,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Provider {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  status: 'disconnected' | 'connecting' | 'connected';
}

export const ConnectProviderModal: React.FC = () => {
  const [providers, setProviders] = useState<Provider[]>([
    { 
      id: 'labcorp', 
      name: 'LabCorp Integration', 
      icon: <Database className="text-primary" size={20} />, 
      description: 'Sincroniza resultados de laboratorio automáticamente.',
      status: 'disconnected' 
    },
    { 
      id: 'vetsync', 
      name: 'VetSync Cloud', 
      icon: <Cloud className="text-primary" size={20} />, 
      description: 'Respaldo en la nube y acceso multi-dispositivo.',
      status: 'disconnected' 
    },
    { 
      id: 'globalvet', 
      name: 'GlobalVet Registry', 
      icon: <Globe className="text-primary" size={20} />, 
      description: 'Acceso a registros internacionales de microchips.',
      status: 'disconnected' 
    }
  ]);

  const handleConnect = (id: string) => {
    setProviders(prev => prev.map(p => p.id === id ? { ...p, status: 'connecting' } : p));
    
    // Simulate OAuth flow
    setTimeout(() => {
      setProviders(prev => prev.map(p => p.id === id ? { ...p, status: 'connected' } : p));
    }, 2000);
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger className="btn-primary flex items-center gap-2 text-xs h-9">
        <Shield size={14} />
        Conectar Proveedor
      </Dialog.Trigger>
      
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] animate-in fade-in duration-300" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-background border border-border rounded-xl shadow-2xl z-[101] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
          
          <div className="p-8 border-b border-border flex justify-between items-center bg-white/[0.01]">
            <div>
              <Dialog.Title className="text-2xl font-bold text-white tracking-tight">Conectar Servicios</Dialog.Title>
              <Dialog.Description className="text-sm text-text-label mt-1">
                Integra herramientas externas para potenciar tu clínica.
              </Dialog.Description>
            </div>
            <Dialog.Close className="text-text-label hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
              <X size={20} />
            </Dialog.Close>
          </div>

          <div className="p-6 space-y-4">
            {providers.map((provider) => (
              <div 
                key={provider.id}
                className="border border-border rounded-xl p-5 flex items-center justify-between group hover:border-primary/50 transition-all bg-white/[0.01]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    {provider.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{provider.name}</h4>
                    <p className="text-[11px] text-text-label font-medium mt-0.5">{provider.description}</p>
                  </div>
                </div>

                <div>
                  {provider.status === 'disconnected' && (
                    <button 
                      onClick={() => handleConnect(provider.id)}
                      className="text-[10px] font-bold text-primary hover:text-primary-hover flex items-center gap-1.5 uppercase tracking-[0.1em] px-3 py-1.5 rounded-lg border border-primary/20 hover:bg-primary/5"
                    >
                      Conectar <ExternalLink size={12} />
                    </button>
                  )}
                  {provider.status === 'connecting' && (
                    <div className="flex items-center gap-2 text-[10px] text-text-label font-bold uppercase tracking-[0.1em]">
                      <Loader2 size={14} className="animate-spin text-primary" />
                      Vinculando
                    </div>
                  )}
                  {provider.status === 'connected' && (
                    <div className="flex items-center gap-1.5 text-[10px] text-success font-bold uppercase tracking-[0.1em]">
                      <CheckCircle2 size={14} />
                      Activo
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 bg-white/[0.02] border-t border-border">
            <div className="flex gap-4 items-start">
              <Shield size={18} className="text-primary mt-0.5" />
              <p className="text-[11px] text-text-label leading-relaxed font-medium">
                Tus datos están cifrados de extremo a extremo. Al conectar un servicio, aceptas compartir la información clínica necesaria para la sincronización.
              </p>
            </div>
            <div className="mt-8">
              <Dialog.Close className="btn-primary w-full h-12 text-sm">
                Finalizar Configuración
              </Dialog.Close>
            </div>
          </div>

        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
