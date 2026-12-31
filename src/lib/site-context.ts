import { createContext, useContext } from 'react';

export interface SiteActions {
  /** Scroll to a home-page section, navigating home first when on another route. */
  goToSection: (id: string) => void;
  copyEmail: () => void;
  openPalette: () => void;
}

export const SiteContext = createContext<SiteActions>({
  goToSection: () => {},
  copyEmail: () => {},
  openPalette: () => {},
});

export const useSite = () => useContext(SiteContext);
