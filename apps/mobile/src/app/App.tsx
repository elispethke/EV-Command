import React from 'react';
import { AppProviders } from '@/app/providers';
import { RootNavigator } from '@/app/navigation';
import { initMonitoring, wrapWithMonitoring } from '@/shared/monitoring';

initMonitoring();

function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

export default wrapWithMonitoring(App);
