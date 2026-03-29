import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading',
  template: `
    <div class="loading-card" role="status" aria-live="polite">
      <span class="spinner" aria-hidden="true"></span>
      <div>
        <p class="title">{{ title() }}</p>
        <p class="message">{{ message() }}</p>
      </div>
    </div>
  `,
  styles: `
    .loading-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--line);
      background: var(--surface-strong);
    }

    .spinner {
      width: 2rem;
      height: 2rem;
      border: 3px solid rgba(157, 61, 18, 0.15);
      border-top-color: var(--accent);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    .title,
    .message {
      margin: 0;
    }

    .title {
      font-weight: 700;
    }

    .message {
      color: var(--muted);
      margin-top: 0.25rem;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class LoadingComponent {
  readonly title = input('Consultando datos...');
  readonly message = input('Espera un momento mientras llegan los libros.');
}
