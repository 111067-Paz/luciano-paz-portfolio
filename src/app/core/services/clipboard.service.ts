import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ClipboardService {
  private readonly copiedSignal = signal(false);
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  readonly copied = this.copiedSignal.asReadonly();

  async copy(text: string): Promise<boolean> {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        this.markCopied();
        return true;
      }
    } catch {
      // Fall through to failure
    }
    return false;
  }

  private markCopied(): void {
    if (this.resetTimer) {
      clearTimeout(this.resetTimer);
    }
    this.copiedSignal.set(true);
    this.resetTimer = setTimeout(() => {
      this.copiedSignal.set(false);
      this.resetTimer = null;
    }, 2000);
  }
}
