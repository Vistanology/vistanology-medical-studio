import { describe, expect, it } from 'vitest';
import {
  createNotFoundRecoveryScript,
  getRouteRecovery,
  getSafeRecoveredRoute,
  normalizeBasePath,
} from './routeRecovery';

const origin = 'https://user.github.io';

function recoveryFor(route: string, basePath = '/repo/') {
  const url = new URL('/repo/?keep=1#current', origin);
  url.searchParams.set('__route', route);
  return getRouteRecovery(url.href, basePath);
}

describe('route recovery', () => {
  it.each([
    ['/', '/'],
    ['repo', '/repo/'],
    ['/repo', '/repo/'],
    ['/repo/', '/repo/'],
    ['  /repo/  ', '/repo/'],
    ['', '/'],
  ])('normalizes the base %j to %j', (value, expected) => {
    expect(normalizeBasePath(value)).toBe(expected);
  });

  it.each(['https://example.test', '//example.test', '/repo?query=1', '/repo#section', '/repo\\editor'])(
    'rejects an unsafe base %j',
    (value) => {
      expect(() => normalizeBasePath(value)).toThrow(/caminho relativo/);
    },
  );

  it('does nothing when the recovery parameter is absent', () => {
    expect(getRouteRecovery(`${origin}/repo/editor/abc?template=clinical#details`, '/repo/')).toBeNull();
  });

  it('restores a project route with its query and hash', () => {
    expect(recoveryFor('/repo/editor/abc?template=clinical#details')).toEqual({
      url: '/repo/editor/abc?template=clinical#details',
      restored: true,
    });
  });

  it('normalizes the recovered base directory with a trailing slash', () => {
    expect(getSafeRecoveredRoute('/repo', 'repo', origin)).toBe('/repo/');
    expect(getSafeRecoveredRoute('/repo?keep=1#section', 'repo', origin)).toBe('/repo/?keep=1#section');
  });

  it('restores routes at the root base', () => {
    const url = new URL('/?__route=%2Fpreview%2Fabc%3Fview%3Dmobile%23hero', origin);
    expect(getRouteRecovery(url.href, '/')).toEqual({
      url: '/preview/abc?view=mobile#hero',
      restored: true,
    });
  });

  it.each([
    '//evil.test/path',
    'https://evil.test/path',
    'https://user.github.io/repo/editor/abc',
    '\\evil.test/path',
    '/repo/../outside',
    '/repo/%2e%2e/outside',
    '/repository/editor/abc',
    '/editor/abc',
    'editor/abc',
    '/repo/\t/editor/abc',
    'javascript:alert(1)',
  ])('rejects the unsafe or out-of-base route %j', (route) => {
    expect(getSafeRecoveredRoute(route, '/repo/', origin)).toBeNull();
  });

  it('keeps external-looking query values inside the recovered same-origin route', () => {
    expect(getSafeRecoveredRoute('/repo/editor/abc?next=//evil.test#//evil.test', '/repo/', origin))
      .toBe('/repo/editor/abc?next=//evil.test#//evil.test');
  });

  it('removes an invalid recovery parameter without changing the current route', () => {
    expect(recoveryFor('//evil.test/path')).toEqual({
      url: '/repo/?keep=1#current',
      restored: false,
    });
  });

  it('removes every recovery parameter while preserving unrelated query values', () => {
    const url = new URL(`${origin}/repo/?__route=invalid&keep=1&__route=%2F%2Fevil.test#current`);
    expect(getRouteRecovery(url.href, '/repo/')).toEqual({
      url: '/repo/?keep=1#current',
      restored: false,
    });
  });

  it('returns null for a malformed current URL', () => {
    expect(getRouteRecovery('not a URL', '/repo/')).toBeNull();
  });
});

describe('404 recovery script', () => {
  it('redirects to the normalized base with the complete route encoded', () => {
    const script = createNotFoundRecoveryScript('repo');
    const source = script.replace(/^<script>\n|\n<\/script>$/g, '');
    const replacements: string[] = [];
    const fakeWindow = {
      location: {
        pathname: '/repo/editor/abc',
        search: '?template=clinical',
        hash: '#details',
        replace: (url: string) => replacements.push(url),
      },
    };

    new Function('window', source)(fakeWindow);

    expect(replacements).toEqual([
      '/repo/?__route=%2Frepo%2Feditor%2Fabc%3Ftemplate%3Dclinical%23details',
    ]);
  });

  it('escapes HTML script delimiters in the serialized base', () => {
    const script = createNotFoundRecoveryScript('/repo/</script><script>alert(1)</script>/');
    expect(script).not.toContain('</script><script>');
    expect(script).toContain('\\u003c/script>\\u003cscript>');
  });
});
