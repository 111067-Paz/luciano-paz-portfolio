import { TestBed } from '@angular/core/testing';
import { ProjectScreenshot } from '../../../core/models/portfolio.models';
import { LanguageService } from '../../../core/services/language.service';
import { ProjectGalleryComponent } from './project-gallery.component';

const MOCK_SCREENSHOTS: readonly ProjectScreenshot[] = [
  {
    src: '/shot-1.webp',
    alt: { es: 'Tablero de partida', en: 'Match board' },
    caption: { es: 'Tablero en tiempo real', en: 'Real-time board' },
  },
  {
    src: '/shot-2.webp',
    alt: { es: 'Deck Builder', en: 'Deck Builder' },
    caption: { es: 'Armador de mazos', en: 'Deck Builder view' },
  },
];

describe('ProjectGalleryComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ProjectGalleryComponent],
    }).compileComponents();
  });

  function createGallery() {
    const i18n = TestBed.inject(LanguageService);
    i18n.setLanguage('en');

    const fixture = TestBed.createComponent(ProjectGalleryComponent);
    fixture.componentRef.setInput('images', MOCK_SCREENSHOTS);
    fixture.detectChanges();
    return fixture;
  }

  it('should render lazy-loaded thumbnails with no lightbox dialog initially', () => {
    const fixture = createGallery();
    const el = fixture.nativeElement as HTMLElement;

    const images = el.querySelectorAll('img');
    expect(images.length).toBe(2);
    expect(images[0].getAttribute('loading')).toBe('lazy');
    expect(images[1].getAttribute('loading')).toBe('lazy');
    expect(el.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should open lightbox on click, navigate with Next and ArrowLeft, and close on Escape', () => {
    const fixture = createGallery();
    const el = fixture.nativeElement as HTMLElement;

    const firstThumbButton = el.querySelector('figure button') as HTMLButtonElement;
    firstThumbButton.click();
    fixture.detectChanges();

    const dialog = el.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain('1 / 2');
    expect(dialog?.textContent).toContain('Real-time board');

    const nextButton = dialog?.querySelector(
      'button[aria-label="Next screenshot"]',
    ) as HTMLButtonElement;
    nextButton.click();
    fixture.detectChanges();

    expect(dialog?.textContent).toContain('2 / 2');
    expect(dialog?.textContent).toContain('Deck Builder view');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    fixture.detectChanges();
    expect(dialog?.textContent).toContain('1 / 2');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(el.querySelector('[role="dialog"]')).toBeNull();
  });
});
