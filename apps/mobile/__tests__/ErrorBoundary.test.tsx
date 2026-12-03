import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { setErrorReporter } from '@/shared/utils/logger';

let shouldThrow = true;
function Bomb() {
  if (shouldThrow) throw new Error('boom');
  return <Text>recovered</Text>;
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    shouldThrow = true;
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    jest.restoreAllMocks();
    setErrorReporter(null);
  });

  it('mostra o fallback, reporta o erro e se recupera ao tentar novamente', async () => {
    const reporter = jest.fn();
    setErrorReporter(reporter);
    await render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(reporter).toHaveBeenCalledWith('Unhandled render error', expect.any(Error), expect.anything());

    shouldThrow = false;
    await fireEvent.press(screen.getByText('Try again'));
    expect(screen.getByText('recovered')).toBeTruthy();
  });

  it('não interfere quando não há erro', async () => {
    shouldThrow = false;
    await render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );
    expect(screen.getByText('recovered')).toBeTruthy();
  });
});
