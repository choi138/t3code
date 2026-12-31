import { createContext } from "react";

/**
 * An app that shows the workspace above its own tab bar. On compact iOS layouts the workspace then
 * draws no bar: its other tabs open from a header menu, and compose floats above the host's bar.
 */
export interface WorkspaceTabBarHost {
  /** How far the host's bar reaches above the bottom safe area. */
  readonly barHeight: number;
  /** False from the start of a push until the tab's list starts to reappear. */
  readonly onBarVisibleChange: (visible: boolean) => void;
}

/** The compose button that floats above the host's bar. */
export const HOSTED_COMPOSE = { size: 56, edge: 16, gap: 12 } as const;

export const WorkspaceTabBarHostContext = createContext<WorkspaceTabBarHost | null>(null);
