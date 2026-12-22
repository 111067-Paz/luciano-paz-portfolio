import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('should switch between Spanish and English dictionaries', () => {
    const service = TestBed.inject(LanguageService);

    service.setLanguage('es');
    expect(service.language()).toBe('es');
    expect(service.t().projects.title).toBe('Proyectos Destacados');

    service.setLanguage('en');
    expect(service.language()).toBe('en');
    expect(service.t().projects.title).toBe('Featured Projects');

    expect(service.pick({ es: 'Hola', en: 'Hello' })).toBe('Hello');
  });
});
