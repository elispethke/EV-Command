import React from 'react';
import { ProvedoresApp } from '@/app/providers';
import { NavegadorRaiz } from '@/app/navigation';
// Raiz do app (registrada em index.js): providers globais por fora, navegação por dentro.
function App() {
  return (
    <ProvedoresApp>
      <NavegadorRaiz />
    </ProvedoresApp>
  );
}

export default App;
