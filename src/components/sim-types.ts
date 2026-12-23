import type { ComponentType } from 'react';
import type { SimCore, Step } from '../engine/types';
import type { CodeFile } from './CodePanel';

export interface ViewProps<I, S, A> {
  step: Step<S>;
  input: I;
  aux: A;
}

export interface EditorProps<I, A> {
  text: string;
  input: I | null;
  onText(t: string): void;
  aux: A;
  setAux(a: A): void;
}

/** Một mô phỏng hoàn chỉnh: phần thuật toán (SimCore) + khung vẽ + code. */
export interface SimDef<I, S, A = undefined> extends SimCore<I, S> {
  lessonCode: string;
  View: ComponentType<ViewProps<I, S, A>>;
  Editor?: ComponentType<EditorProps<I, A>>;
  editorLabel?: string;
  initialAux: A;
  files: CodeFile[];
  lineNotes: Record<string, string>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnySimDef = SimDef<any, any, any>;
