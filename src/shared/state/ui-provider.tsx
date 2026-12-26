'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

const TOAST_DURATION_MS = 2200;

interface Toast {
  message: string;
  tone: 'success' | 'error';
}

interface DiagramRef {
  id: string;
  firstNodeId: string;
}

interface UiContextValue {
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  togglePalette: () => void;
  diagramId: string;
  nodeId: string;
  selectDiagram: (diagramId: string) => void;
  selectNode: (nodeId: string) => void;
  selectNextDiagram: () => void;
  toast: Toast | null;
  copy: (value: string, label: string) => Promise<void>;
}

interface UiProviderProps {
  diagrams: DiagramRef[];
  toastMessages: { copied: string; failed: string };
  children: ReactNode;
}

const UiContext = createContext<UiContextValue | null>(null);

export const UiProvider = ({ diagrams, toastMessages, children }: UiProviderProps) => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [selection, setSelection] = useState({
    diagramId: diagrams[0]?.id ?? '',
    nodeId: diagrams[0]?.firstNodeId ?? '',
  });
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const togglePalette = useCallback(() => setPaletteOpen((open) => !open), []);

  const selectNode = useCallback(
    (nodeId: string) => setSelection((current) => ({ ...current, nodeId })),
    [],
  );

  const selectDiagram = useCallback(
    (diagramId: string) => {
      const diagram = diagrams.find(({ id }) => id === diagramId);
      if (diagram) setSelection({ diagramId, nodeId: diagram.firstNodeId });
    },
    [diagrams],
  );

  const selectNextDiagram = useCallback(() => {
    const index = diagrams.findIndex(({ id }) => id === selection.diagramId);
    const next = diagrams[(index + 1) % diagrams.length];
    if (next) selectDiagram(next.id);
  }, [diagrams, selectDiagram, selection.diagramId]);

  const copy = useCallback(
    async (value: string, label: string) => {
      let nextToast: Toast;
      try {
        await navigator.clipboard.writeText(value);
        nextToast = { message: `${label} ${toastMessages.copied}`, tone: 'success' };
      } catch {
        nextToast = { message: `${label} ${toastMessages.failed}`, tone: 'error' };
      }
      setToast(nextToast);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), TOAST_DURATION_MS);
    },
    [toastMessages],
  );

  const value = useMemo(
    () => ({
      paletteOpen,
      setPaletteOpen,
      togglePalette,
      ...selection,
      selectDiagram,
      selectNode,
      selectNextDiagram,
      toast,
      copy,
    }),
    [
      paletteOpen,
      togglePalette,
      selection,
      selectDiagram,
      selectNode,
      selectNextDiagram,
      toast,
      copy,
    ],
  );

  return <UiContext value={value}>{children}</UiContext>;
};

export const useUi = (): UiContextValue => {
  const context = useContext(UiContext);
  if (!context) throw new Error('useUi must be used inside UiProvider');
  return context;
};
