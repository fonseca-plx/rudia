'use client';

import DrawerServico from './DrawerServico/DrawerServico';
import DrawerViagem from './DrawerViagem/DrawerViagem';

type DrawerProps =
    | {
          type: 'VIAGEM';
          open: boolean;
          onClose: () => void;
          viagemId: number;
          verPerfilRudiero?: () => void;
      }
    | {
          type: 'SERVICO';
          open: boolean;
          onClose: () => void;
          servicoId: number;
          verPerfilParceiro?: () => void;
      };

export default function DrawerBase(props: DrawerProps) {
    if (!props.open) return null;

    const ComponenteDrawer =
        props.type === 'VIAGEM' ? (
            <DrawerViagem 
                onClose={props.onClose}
                viagemId={props.viagemId}
                onVerPerfilRudiero={props.verPerfilRudiero}
            />
        ) : (
            <DrawerServico
                onClose={props.onClose}
                servicoId={props.servicoId}
                onVerPerfilParceiro={props.verPerfilParceiro}
            />
        );

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
                onClick={props.onClose}
            />

            {/* Drawer Lateral */}
            <aside
                className="
                fixed top-0 right-0 z-50
                bg-white 
                flex flex-col
                w-full sm:w-[500px] h-full 
                rounded-l-md overflow-hidden shadow-2xl
                transition-transform duration-300 animate-slide-in
            "
            >
                {ComponenteDrawer}
            </aside>
        </>
    );
}
