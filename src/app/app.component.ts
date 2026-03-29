import { Component, HostListener, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

type ThemeMode = 'light' | 'dark';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  readonly theme = signal<ThemeMode>('light');
  readonly isOnline = signal(true);

  ngOnInit(): void {
    const storedTheme = this.readStoredTheme();
    this.applyTheme(storedTheme);
    this.syncConnectionStatus();
  }

  toggleTheme(): void {
    const nextTheme: ThemeMode = this.theme() === 'light' ? 'dark' : 'light';
    this.applyTheme(nextTheme);
  }

  @HostListener('window:online')
  onConnectionRestored(): void {
    this.syncConnectionStatus();
  }

  @HostListener('window:offline')
  onConnectionLost(): void {
    this.syncConnectionStatus();
  }

  private applyTheme(theme: ThemeMode): void {
    this.theme.set(theme);
    if (isPlatformBrowser(this.platformId) && this.document.body) {
      this.document.body.dataset['theme'] = theme;
    }

    if (isPlatformBrowser(this.platformId) && typeof localStorage !== 'undefined') {
      localStorage.setItem('nyt-theme', theme);
    }
  }

  private readStoredTheme(): ThemeMode {
    if (!isPlatformBrowser(this.platformId) || typeof localStorage === 'undefined') {
      return 'light';
    }

    const savedTheme = localStorage.getItem('nyt-theme');
    return savedTheme === 'dark' ? 'dark' : 'light';
  }

  private syncConnectionStatus(): void {
    if (!isPlatformBrowser(this.platformId) || typeof navigator === 'undefined') {
      this.isOnline.set(true);
      return;
    }

    this.isOnline.set(navigator.onLine);
  }
}
