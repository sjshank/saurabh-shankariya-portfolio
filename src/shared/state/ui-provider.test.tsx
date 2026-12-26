import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { UiProvider, useUi } from './ui-provider';

const Harness = () => {
  const { diagramId, nodeId, toast, copy, selectNextDiagram } = useUi();
  return (
    <>
      <output aria-label="selection">{`${diagramId}/${nodeId}`}</output>
      <output aria-label="toast">{toast ? `${toast.tone}: ${toast.message}` : ''}</output>
      <button onClick={selectNextDiagram}>next</button>
      <button onClick={() => void copy('me@example.com', 'Email')}>copy</button>
    </>
  );
};

const renderHarness = () =>
  render(
    <UiProvider
      diagrams={['one', 'two', 'three'].map((id) => ({ id, firstNodeId: `${id}-node` }))}
      toastMessages={{ copied: 'copied', failed: 'failed' }}
    >
      <Harness />
    </UiProvider>,
  );

const click = (name: string) =>
  act(async () => {
    screen.getByRole('button', { name }).click();
  });

const mockClipboard = (writeText: () => Promise<void>) =>
  vi.stubGlobal('navigator', { clipboard: { writeText } });

describe('UiProvider', () => {
  beforeEach(() => vi.unstubAllGlobals());

  it('cycles through every diagram and wraps around', async () => {
    renderHarness();
    const selection = screen.getByLabelText('selection');
    expect(selection).toHaveTextContent('one/one-node');
    await click('next');
    await click('next');
    expect(selection).toHaveTextContent('three/three-node');
    await click('next');
    expect(selection).toHaveTextContent('one/one-node');
  });

  it('confirms a successful copy', async () => {
    mockClipboard(() => Promise.resolve());
    renderHarness();
    await click('copy');
    expect(screen.getByLabelText('toast')).toHaveTextContent('success: Email copied');
  });

  it('reports a failed copy', async () => {
    mockClipboard(() => Promise.reject(new Error('denied')));
    renderHarness();
    await click('copy');
    expect(screen.getByLabelText('toast')).toHaveTextContent('error: Email failed');
  });
});
