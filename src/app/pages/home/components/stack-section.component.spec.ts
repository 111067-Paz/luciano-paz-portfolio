import { TestBed } from '@angular/core/testing';
import { STACK_DATA } from '../../../core/data/stack.data';
import { StackSectionComponent } from './stack-section.component';

describe('StackSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StackSectionComponent],
    }).compileComponents();
  });

  it('should render all 6 cards without sm:col-span-2 so the grid stays a balanced 2x3', () => {
    const fixture = TestBed.createComponent(StackSectionComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const cards = Array.from(el.querySelectorAll('.grid > div'));
    expect(cards.length).toBe(STACK_DATA.length);
    expect(cards.length % 2).toBe(0);

    for (const card of cards) {
      expect(card.classList.contains('sm:col-span-2')).toBe(false);
    }
  });
});
