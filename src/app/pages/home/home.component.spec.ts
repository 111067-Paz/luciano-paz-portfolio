import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { LanguageService } from '../../core/services/language.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter(routes)],
      deferBlockBehavior: DeferBlockBehavior.Manual,
    }).compileComponents();
  });

  it('should render verified profile name, webp portrait, both featured projects, and Spanish CV download link', () => {
    const i18n = TestBed.inject(LanguageService);
    i18n.setLanguage('es');

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('Luciano Paz');
    expect(el.querySelector('img')?.getAttribute('src')).toBe('/photo.webp');
    expect(el.textContent).toContain('AulaQuest');
    expect(el.textContent).toContain('Pokémon TCG Fullstack');
    expect(el.textContent).toContain('Otros proyectos y trayectoria académica');
    expect(el.textContent).toContain('TEG: Táctica y Estrategia de la Guerra');
    expect(el.textContent).toContain('El Estanciero (Motor en Java)');
    expect(el.textContent).toContain('Colección de Prácticas (Prog. III)');
    const hrefs = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href') ?? '');
    expect(hrefs).toContain('https://github.com/111067-Paz/teg-strategy-backend');
    expect(hrefs).toContain('https://github.com/111067-Paz/teg-strategy-frontend');
    expect(hrefs).toContain('https://github.com/111067-Paz/estanciero-java-game');
    expect(hrefs).toContain('https://github.com/111067-Paz/utn-prog3-practice');
    const cvLink = Array.from(el.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Descargar CV'),
    );
    expect(cvLink?.getAttribute('href')).toBe('/cv/Luciano-Brandon-Paz-CV-ES.pdf');
    expect(cvLink?.hasAttribute('download')).toBe(true);
    expect(el.textContent).toContain('pazluciano817@gmail.com');
  });

  it('should update rendered copy including deferred stack section when switching language to English', async () => {
    const i18n = TestBed.inject(LanguageService);
    i18n.setLanguage('en');

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    const deferBlocks = await fixture.getDeferBlocks();
    expect(deferBlocks.length).toBeGreaterThan(0);
    await deferBlocks[0].render(DeferBlockState.Complete);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;

    const cvLink = Array.from(el.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Download Resume'),
    );
    expect(cvLink?.getAttribute('href')).toBe('/cv/Luciano-Brandon-Paz-CV-EN.pdf');
    expect(el.textContent).toContain('Featured Projects');
    expect(el.textContent).toContain('More Projects & Coursework');
    expect(el.textContent).toContain('TEG: Strategy Board Game');
    expect(el.textContent).toContain('El Estanciero (Java Game Engine)');
    expect(el.textContent).toContain('Programming III Practice Collection');
    expect(el.textContent).toContain('How I Work');
    expect(el.textContent).toContain('Stack & Skills');
    expect(el.textContent).toContain('Cross-Team Communication');
  });
});
