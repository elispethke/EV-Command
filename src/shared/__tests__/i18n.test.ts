import { changeLanguage, i18n, translate } from '@/shared/i18n';
import { en } from '@/shared/i18n/locales/en';
import { pt } from '@/shared/i18n/locales/pt';

const flatten = (o: object, prefix = ''): string[] =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`]));

describe('i18n', () => {
  afterEach(async () => {
    await changeLanguage('en');
  });

  it('inglês e português têm exatamente as mesmas chaves', () => {
    expect(flatten(pt).sort()).toEqual(flatten(en).sort());
  });
  it('troca de idioma em tempo de execução', async () => {
    expect(i18n.t('tabs.home')).toBe('Home');
    await changeLanguage('pt');
    expect(i18n.t('tabs.home')).toBe('Início');
  });
  it('aplica plural e interpolação', () => {
    expect(i18n.t('stations.nearby', { count: 1 })).toBe('1 station nearby');
    expect(i18n.t('stations.nearby', { count: 3 })).toBe('3 stations nearby');
  });
  it('translate resolve chaves vindas de mensagens de validação', async () => {
    expect(translate('validation.emailRequired')).toBe('Email is required');
    await changeLanguage('pt');
    expect(translate('validation.emailRequired')).toBe('Informe o e-mail');
  });
});
