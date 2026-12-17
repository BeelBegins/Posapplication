import type { AppPlatform, ProductId } from "../config/product-profile";

export interface PlatformCapabilities {
  desktopPrinting: boolean;
  customerDisplay: boolean;
  keyboardShortcuts: boolean;
  androidPrinting: boolean;
  cameraScanner: boolean;
  pushNotifications: boolean;
  /** App can update itself (electron-updater / GitHub installers). False in Microsoft Store (MSIX) builds, where the Store owns updates. */
  selfUpdate: boolean;
}

export interface RuntimeInfo {
  platform: AppPlatform;
  product: ProductId;
  capabilities: PlatformCapabilities;
}
