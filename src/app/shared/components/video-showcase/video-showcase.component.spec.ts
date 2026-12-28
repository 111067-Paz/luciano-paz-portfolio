import { TestBed } from '@angular/core/testing';
import { VideoShowcaseComponent } from './video-showcase.component';

describe('VideoShowcaseComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoShowcaseComponent],
    }).compileComponents();
  });

  function createShowcase() {
    const fixture = TestBed.createComponent(VideoShowcaseComponent);
    fixture.componentRef.setInput('src', '/videos/pokemon-tcg-demo.mp4');
    fixture.componentRef.setInput('poster', '/videos/pokemon-tcg-demo.jpg');
    fixture.componentRef.setInput('title', 'Pokémon TCG Fullstack Walkthrough');
    fixture.componentRef.setInput('caption', 'Narrated walkthrough using real screens.');
    fixture.componentRef.setInput('playLabel', 'Play product demo video');
    fixture.detectChanges();
    return fixture;
  }

  it('should render centered poster facade with no video element initially', () => {
    const fixture = createShowcase();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('video')).toBeNull();
    const img = el.querySelector('img');
    expect(img?.getAttribute('src')).toBe('/videos/pokemon-tcg-demo.jpg');
    expect(img?.classList.contains('absolute')).toBe(true);
    expect(img?.classList.contains('inset-0')).toBe(true);
    expect(el.querySelector('button')?.getAttribute('aria-label')).toBe(
      'Play product demo video: Pokémon TCG Fullstack Walkthrough',
    );
  });

  it('should mount video element with controls after clicking play', () => {
    const fixture = createShowcase();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector('button')?.click();
    fixture.detectChanges();

    const video = el.querySelector('video');
    expect(video).not.toBeNull();
    expect(video?.getAttribute('src')).toBe('/videos/pokemon-tcg-demo.mp4');
    expect(video?.hasAttribute('controls')).toBe(true);
  });
});
