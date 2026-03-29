import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <section class="empty-card">
      <p class="eyebrow">{{ label() }}</p>
      <h3>{{ title() }}</h3>
      <p>{{ message() }}</p>
    </section>
  `,
  styles: `
    .empty-card {
      padding: 1.4rem;
      border-radius: var(--radius-md);
      border: 1px dashed var(--line);
      background: rgba(255, 253, 248, 0.74);
      text-align: center;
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

    p {
      color: var(--muted);
      margin-top: 0.5rem;
      line-height: 1.6;
    }
  `,
})
export class EmptyStateComponent {
  readonly label = input('Sin resultados');
  readonly title = input('Todavia no hay libros para mostrar.');
  readonly message = input('Prueba otra fecha o revisa si la API Key fue configurada correctamente.');
}
