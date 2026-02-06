export type DistroBase = 'Ubuntu' | 'Arch' | 'Linux Mint' | 'LFS';
export type DesktopEnv = 'XFCE' | 'Cinnamon' | 'KDE Plasma' | 'Hyprland';
export type ColorScheme = 'Classic Pink' | 'Pastel Goth' | 'Strawberry Red';

export interface OsConfig {
  distro: DistroBase;
  desktopEnv: DesktopEnv;
  colorScheme: ColorScheme;
  kernelName: string;
  includeOffice: boolean;
  includeGames: boolean;
  useWayland: boolean;
}

export interface GeneratedAsset {
  filename: string;
  content: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
