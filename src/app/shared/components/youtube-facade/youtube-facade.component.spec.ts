import { TestBed } from '@angular/core/testing';
import { YoutubeFacadeComponent } from './youtube-facade.component';

describe('YoutubeFacadeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YoutubeFacadeComponent],
    }).compileComponents();
  });

  function createFacade(url: string) {
    const fixture = TestBed.createComponent(YoutubeFacadeComponent);
    fixture.componentRef.setInput('url', url);
    fixture.componentRef.setInput('title', 'AulaQuest Official Presentation - Part 1');
    fixture.componentRef.setInput('channel', 'TUP-FRC-UTN');
    fixture.componentRef.setInput('playLabel', 'Play presentation');
    fixture.componentRef.setInput('externalLinkLabel', 'Open on YouTube');
    fixture.detectChanges();
    return fixture;
  }

  it('should render maxresdefault thumbnail centered as background, play button, external link, and no iframe initially', () => {
    const fixture = createFacade('https://youtu.be/gnN83pAGz1g');
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('iframe')).toBeNull();
    const img = el.querySelector('img');
    expect(img?.getAttribute('src')).toBe(
      'https://i.ytimg.com/vi/gnN83pAGz1g/maxresdefault.jpg',
    );
    expect(img?.classList.contains('absolute')).toBe(true);
    expect(img?.classList.contains('inset-0')).toBe(true);
    expect(el.querySelector('button')?.getAttribute('aria-label')).toBe(
      'Play presentation: AulaQuest Official Presentation - Part 1',
    );
    expect(el.querySelector('a')?.getAttribute('href')).toBe('https://youtu.be/gnN83pAGz1g');
    expect(el.querySelector('a')?.textContent).toContain('Open on YouTube');
  });

  it('should fall back to hqdefault thumbnail if maxresdefault fails to load', () => {
    const fixture = createFacade('https://youtu.be/gnN83pAGz1g');
    const el = fixture.nativeElement as HTMLElement;

    const img = el.querySelector('img') as HTMLImageElement;
    img.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(img.getAttribute('src')).toBe('https://i.ytimg.com/vi/gnN83pAGz1g/hqdefault.jpg');
  });

  it('should render youtube-nocookie iframe after clicking play', () => {
    const fixture = createFacade('https://youtu.be/gnN83pAGz1g');
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector('button')?.click();
    fixture.detectChanges();

    const iframe = el.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute('src')).toBe(
      'https://www.youtube-nocookie.com/embed/gnN83pAGz1g?autoplay=1&rel=0',
    );
    expect(iframe?.getAttribute('referrerpolicy')).toBe('strict-origin-when-cross-origin');
  });

  it('should not render an iframe for an invalid or non-YouTube URL even after clicking', () => {
    const fixture = createFacade('https://example.com/not-youtube');
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('img')).toBeNull();
    el.querySelector('button')?.click();
    fixture.detectChanges();

    expect(el.querySelector('iframe')).toBeNull();
  });
});
