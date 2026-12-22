import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    TestBed.configureTestingModule({});
  });

  it('should default to dark theme and toggle cleanly between dark and light', () => {
    const service = TestBed.inject(ThemeService);

    expect(service.theme()).toBe('dark');
    expect(service.isDark()).toBe(true);

    service.toggle();
    expect(service.theme()).toBe('light');
    expect(service.isDark()).toBe(false);

    service.toggle();
    expect(service.theme()).toBe('dark');
  });
});
