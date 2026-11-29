import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { providePrimeNG } from 'primeng/config';
import { TableModule } from 'primeng/table';
import { GeProPreset } from './gepro-preset';
import { hexToRgb, readToken } from './theme-test-helpers';

@Component({
  selector: 'app-prime-host',
  standalone: true,
  imports: [ButtonModule, InputTextModule, TableModule],
  template: `
    <p-button label="Guardar" />
    <input pInputText placeholder="Nombre" />
    <p-table [value]="rows">
      <ng-template pTemplate="body" let-row>
        <tr><td>{{ row.name }}</td></tr>
      </ng-template>
    </p-table>
  `,
})
class PrimeHostComponent {
  rows = [{ name: 'Fila' }];
}

describe('PrimeNG con los tokens de GePro', () => {
  let fixture: ComponentFixture<PrimeHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeHostComponent],
      providers: [
        provideNoopAnimations(),
        providePrimeNG({
          theme: { preset: GeProPreset, options: { darkModeSelector: '[data-theme="dark"]' } },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PrimeHostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.nativeElement.remove();
    document.documentElement.removeAttribute('data-theme');
  });

  ['light', 'dark'].forEach((mode) => {
    describe(`modo ${mode}`, () => {
      beforeEach(() => {
        document.documentElement.setAttribute('data-theme', mode);
      });

      it('el botón usa accent de fondo y text-on-accent de texto', () => {
        const button = fixture.nativeElement.querySelector('button.p-button') as HTMLElement;

        const style = getComputedStyle(button);

        expect(style.backgroundColor).toBe(hexToRgb(readToken('--accent')));
        expect(style.color).toBe(hexToRgb(readToken('--text-on-accent')));
      });

      it('el input usa border-strong, bg-surface y text-primary', () => {
        const input = fixture.nativeElement.querySelector('input.p-inputtext') as HTMLElement;

        const style = getComputedStyle(input);

        expect(style.borderTopColor).toBe(hexToRgb(readToken('--border-strong')));
        expect(style.backgroundColor).toBe(hexToRgb(readToken('--bg-surface')));
        expect(style.color).toBe(hexToRgb(readToken('--text-primary')));
      });

      it('la grilla usa bg-surface en sus filas', () => {
        const row = fixture.nativeElement.querySelector('.p-datatable-tbody > tr') as HTMLElement;

        const style = getComputedStyle(row);

        expect(style.backgroundColor).toBe(hexToRgb(readToken('--bg-surface')));
      });
    });
  });
});
