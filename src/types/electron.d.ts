export {};

declare global {
  interface Window {
    electronAPI?: {
      isElectron?: boolean;
      platform?: string;
      saveFullBackup?: (jsonText: string) => Promise<{ success?: boolean; canceled?: boolean; filePath?: string; error?: string }>;
      readFullBackup?: () => Promise<{ success?: boolean; canceled?: boolean; filePath?: string; jsonText?: string; error?: string }>;
      getDataLocation?: () => Promise<{ portable: boolean; profilePath: string; backupPath: string }>;
    };
  }
}
