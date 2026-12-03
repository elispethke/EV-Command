import React from 'react';
import { View } from 'react-native';
import { EstadoErro } from '@/shared/components/ErrorState';
import { i18n } from '@/shared/i18n';
import { logger } from '@/shared/utils/logger';
import { LimiteDeErroProps, LimiteDeErroState } from './LimiteDeErro.tipos';
import { styles } from './LimiteDeErro.estilos';

// Última barreira: um erro de renderização em qualquer tela mostra um fallback com "tentar novamente"
// em vez de derrubar o app. Error boundaries só existem como classe no React.
export class LimiteDeErro extends React.Component<LimiteDeErroProps, LimiteDeErroState> {
  state: LimiteDeErroState = { hasError: false };

  static getDerivedStateFromError(): LimiteDeErroState {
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
        <EstadoErro title={i18n.t('errors.boundaryTitle')} message={i18n.t('errors.boundaryMessage')} onRetry={this.reset} />
      </View>
    );
  }
}
