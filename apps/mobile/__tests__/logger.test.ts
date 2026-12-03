import { logger, setErrorReporter } from '@/shared/utils/logger';

describe('logger', () => {
  afterEach(() => setErrorReporter(null));

  it('encaminha erros para o reporter registrado (Sentry)', () => {
    const reporter = jest.fn();
    setErrorReporter(reporter);
    const err = new Error('x');
    logger.error('falhou', err, { screen: 'Home' });
    expect(reporter).toHaveBeenCalledWith('falhou', err, { screen: 'Home' });
  });
  it('sem reporter, erro não quebra', () => {
    expect(() => logger.error('falhou')).not.toThrow();
  });
});
