import { useAtomValue } from "@effect/atom-react";
import * as AsyncResult from "effect/reactivity/AsyncResult";
import { useGT, useMessages } from "gt-react-native";

import type { AppBarMenu } from "../../../components/ui/AppBar.types";
import { mobilePreferencesAtom } from "../../../state/preferences";
import { enabledNavigationTabs } from "./navigation-tab-order";
import {
  NAVIGATION_TAB_ICONS,
  WORKSPACE_TAB_LABELS,
  useNavigationTabOrder,
} from "./navigation-tabs";
import { useSelectWorkspaceTab } from "./useSelectWorkspaceTab";
import { useWorkspaceTabBarHost } from "./useSystemWorkspaceTabBar";
import { useWorkspaceTabs } from "./WorkspaceTabsContext";
import { hostedWorkspaceTabs } from "./workspace-tabs-state";

// UIKit menus take SF Symbols only, and the issue glyph is not one.
const MENU_ICONS = {
  ...NAVIGATION_TAB_ICONS,
  issues: "smallcircle.filled.circle",
  settings: "gearshape",
} as const;

/** Reaches the workspace's tabs from the header while a host app draws the tab bar. */
export function useHostedWorkspaceTabs(): {
  readonly menu: AppBarMenu;
  /** Set on every tab but the home one. */
  readonly onBack: (() => void) | undefined;
} | null {
  const gt = useGT();
  const m = useMessages();
  const tabBarHost = useWorkspaceTabBarHost();
  const workspace = useWorkspaceTabs();
  const selectTab = useSelectWorkspaceTab();
  const order = useNavigationTabOrder();
  const preferences = useAtomValue(mobilePreferencesAtom);
  if (!tabBarHost || !workspace) return null;
  // Pull requests and issues share a slot in the bar; the menu has room for both.
  const enabled = enabledNavigationTabs(
    order,
    AsyncResult.isSuccess(preferences) ? preferences.value.hiddenNavigationTabs : undefined,
  );
  const open = workspace.settingsOpen ? "settings" : workspace.state.selectedTab;
  const home = enabled[0];
  return {
    menu: {
      title: gt`More actions`,
      icon: "ellipsis",
      items: hostedWorkspaceTabs(enabled, open).map((tab) => ({
        id: tab,
        title: tab === "settings" ? gt`Settings` : m(WORKSPACE_TAB_LABELS[tab]),
        icon: MENU_ICONS[tab],
        selected: tab === open,
        onPress: () => selectTab(tab),
      })),
    },
    onBack: home !== undefined && open !== home ? () => selectTab(home) : undefined,
  };
}
