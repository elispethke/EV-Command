import React from 'react';
import { View } from 'react-native';
import { ErrorState } from '@/shared/components/ErrorState';
import { i18n } from '@/shared/i18n';
import { logger } from '@/shared/utils/logger';
import { ErrorBoundaryProps, ErrorBoundaryState } from './ErrorBoundary.types';
import { styles } from './ErrorBoundary.styles';

// Última barreira: um erro de renderização em qualquer tela mostra um fallback com "tentar novamente"
// em vez de derrubar o app. Error boundaries só existem como classe no React.
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('Unhandled render error', error, { componentStack: info.componentStack });
  }

  private reset = () => this.setState({ hasError: false });

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <View style={styles.root}>
        <ErrorState title={i18n.t('errors.boundaryTitle')} message={i18n.t('errors.boundaryMessage')} onRetry={this.reset} />
      </View>
    );
  }
}
