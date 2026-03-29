import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-message',
  template: `
    <section class="error-card" aria-live="assertive">
      <p class="eyebrow">Error</p>
      <h3>{{ title() }}</h3>
      <p>{{ message() }}</p>
      <button type="button" (click)="retry.emit()">Reintentar</button>
    </section>
  `,
  styles: `
    .error-card {
      padding: 1.4rem;
      border-radius: var(--radius-md);
      border: 1px solid rgba(157, 61, 18, 0.18);
      background: rgba(157, 61, 18, 0.08);
    }

    .eyebrow,
    h3,
    p {
      margin: 0;
    }

    .eyebrow {
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: var(--accent);
      font-size: 0.78rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }

    h3 {
      margin-bottom: 0.5rem;
    }

    p {
      color: var(--muted);
      line-height: 1.6;
    }

    button {
      margin-top: 1rem;
      border: 0;
      border-radius: 999px;
      padding: 0.8rem 1.1rem;
      background: var(--accent);
      color: white;
      cursor: pointer;
    }
  `,
})
export class ErrorMessageComponent {
  readonly title = input('No fue posible cargar la información.');
  readonly message = input('Revisa tu API Key, la conexión o los parámetros enviados al endpoint.');
  readonly retry = output<void>();
}
