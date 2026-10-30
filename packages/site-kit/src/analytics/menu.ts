/**
 * The banner steps out of the way of an open mobile menu (it would cover the menu's items). "Open" is not enough: a menu left
 * open when the window grows past its breakpoint is display:none, and the banner must come back then. So the page says
 * whether an open menu is actually ON SCREEN (it has layout boxes), and the stylesheet reacts to that.
 */

/** The panels of the sites' mobile menus while open: the landings' <details class="mobile-nav">, the kit header's .dt-mobile-menu. (Starlight's docs menu is a popover and has its own rule.) */
export const OPEN_MENUS = ".mobile-nav[open] nav, .dt-mobile-menu[data-open='true']";

export interface MenuPanel {
  getClientRects(): { length: number };
}
export interface MenuWatch {
  panels(): Iterable<MenuPanel>;
  setShown(shown: boolean): void;
  /** Calls `refresh` whenever a menu may have opened or closed, or the layout may have changed. */
  onChange(refresh: () => void): void;
}

export function trackOpenMenu({ panels, setShown, onChange }: MenuWatch): void {
  const refresh = (): void => setShown([...panels()].some((panel) => panel.getClientRects().length > 0));
  onChange(refresh);
  refresh();
}
