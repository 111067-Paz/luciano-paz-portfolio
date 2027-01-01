import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../../../core/services/language.service';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
    }).compileComponents();
  });

  it('should render semantic 3-column Spanish colophon, copyright line, and safe CC BY 4.0 links', () => {
    const i18n = TestBed.inject(LanguageService);
    i18n.setLanguage('es');

    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const dl = el.querySelector('dl');
    expect(dl?.getAttribute('aria-label')).toBe('Autoría, privacidad y créditos');
    expect(el.querySelectorAll('dt').length).toBe(3);
    expect(el.querySelectorAll('dd').length).toBe(3);

    const text = el.textContent ?? '';
    expect(text).toContain('Autoría y marcas');
    expect(text).toContain('Privacidad y seguridad');
    expect(text).toContain('Créditos y licencias');
    expect(text).toContain('Luciano Paz');
    expect(text).toContain('Construido con Angular 22');
    expect(text).not.toContain(';');
    expect(text).not.toContain('\u2014');
    expect(text).not.toContain('\u2013');

    const links = Array.from(el.querySelectorAll('a'));
    const endeLink = links.find((a) => a.getAttribute('href') === 'https://ende.app/en');
    const ccLink = links.find(
      (a) => a.getAttribute('href') === 'https://ende.app/en/standard-license',
    );
    expect(endeLink?.getAttribute('target')).toBe('_blank');
    expect(endeLink?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(ccLink?.getAttribute('target')).toBe('_blank');
    expect(ccLink?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('should switch colophon copy cleanly to English without semicolons or em/en dashes', () => {
    const i18n = TestBed.inject(LanguageService);
    i18n.setLanguage('en');

    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const text = el.textContent ?? '';
    expect(text).toContain('Authorship and trademarks');
    expect(text).toContain('Privacy and security');
    expect(text).toContain('Credits and licenses');
    expect(text).toContain('Built with Angular 22');
    expect(text).not.toContain(';');
    expect(text).not.toContain('\u2014');
    expect(text).not.toContain('\u2013');
  });
});
