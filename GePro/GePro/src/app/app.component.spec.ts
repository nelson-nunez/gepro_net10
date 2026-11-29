import { hexToRgb, readToken } from './core/theme/theme-test-helpers';
import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([])
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'GePro'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('GePro');
  });

  it('should render the title in the header', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('header h1')?.textContent).toContain('GePro');
  });

  it('should render header, sidebar and content areas', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('header.app-header')).toBeTruthy();
    expect(compiled.querySelector('nav.app-sidebar')).toBeTruthy();
    expect(compiled.querySelector('main.app-content')).toBeTruthy();
  });
});

describe('AppComponent barra lateral', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [AppComponent],
    }).compileComponents();
  });

  it('el ítem activo usa text-on-sidebar en negrita y no el naranja de acento', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.nativeElement.style.display = 'block';
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const item = fixture.nativeElement.querySelector('.app-sidebar-item-active') as HTMLElement;

    const style = getComputedStyle(item);

    expect(style.color).toBe(hexToRgb(readToken('--text-on-sidebar')));
    expect(Number(style.fontWeight)).toBeGreaterThanOrEqual(600);
    fixture.nativeElement.remove();
  });
});

describe('AppComponent botón de modo', () => {
  beforeEach(async () => {
    localStorage.removeItem('gepro-theme');
    document.documentElement.removeAttribute('data-theme');
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [AppComponent],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.removeItem('gepro-theme');
    document.documentElement.removeAttribute('data-theme');
  });

  it('la cabecera tiene un botón que alterna el modo y lo aplica al documento', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('header button.theme-toggle') as HTMLButtonElement;
    const before = document.documentElement.getAttribute('data-theme');

    button.click();
    fixture.detectChanges();

    const after = document.documentElement.getAttribute('data-theme');
    expect(after === 'light' || after === 'dark').toBeTrue();
    expect(after).not.toBe(before);
    expect(localStorage.getItem('gepro-theme')).toBe(after!);
  });
});
