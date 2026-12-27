import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';

import { TutorialsListComponent } from './tutorials-list.component';
import { TutorialService } from '../../services/tutorial.service';

describe('TutorialsListComponent', () => {
  let component: TutorialsListComponent;
  let fixture: ComponentFixture<TutorialsListComponent>;
  const tutorialService = jasmine.createSpyObj<TutorialService>('TutorialService', [
    'getAll',
    'deleteAll',
    'findByTitle',
  ]);

  beforeEach(async () => {
    tutorialService.getAll.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      declarations: [TutorialsListComponent],
      imports: [FormsModule],
      providers: [{ provide: TutorialService, useValue: tutorialService }],
      schemas: [NO_ERRORS_SCHEMA],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TutorialsListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('AC1 uses Good evening at 19:00 IST', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-27T13:30:00.000Z'));

    fixture.detectChanges();

    const greeting = (component as unknown as { greeting: string }).greeting;
    expect(greeting).toBe('Good evening');

    jasmine.clock().uninstall();
  });

  it('AC2 uses Good evening at 23:59 IST', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-27T18:29:00.000Z'));

    fixture.detectChanges();

    expect(component.greeting).toBe('Good evening');

    jasmine.clock().uninstall();
  });

  it('AC3 uses Good morning at 18:59 IST', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-27T13:29:00.000Z'));

    fixture.detectChanges();

    expect(component.greeting).toBe('Good morning');

    jasmine.clock().uninstall();
  });

  it('AC4 uses Good morning at 00:00 IST', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-26T18:30:00.000Z'));

    fixture.detectChanges();

    expect(component.greeting).toBe('Good morning');

    jasmine.clock().uninstall();
  });

  it('AC5 uses IST when browser-local hour differs', () => {
    jasmine.clock().install();
    const date = new Date('2026-12-27T13:30:00.000Z');
    jasmine.clock().mockDate(date);

    const browserHour = Number(
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles',
        hour: '2-digit',
        hourCycle: 'h23',
      }).formatToParts(date).find((part) => part.type === 'hour')?.value
    );
    const istHour = Number(
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        hourCycle: 'h23',
      }).formatToParts(date).find((part) => part.type === 'hour')?.value
    );

    expect(browserHour).not.toBe(istHour);

    fixture.detectChanges();

    expect(component.greeting).toBe('Good evening');

    jasmine.clock().uninstall();
  });

  it('AC6 renders only Good morning at 18:59 IST', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-27T13:29:00.000Z'));

    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    const heading = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(heading?.textContent?.trim()).toBe('Good morning');
    expect(text).toContain('Good morning');
    expect(text).not.toContain('Good evening');

    jasmine.clock().uninstall();
  });

  it('AC7 renders only Good evening at 19:00 IST', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-27T13:30:00.000Z'));

    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    const heading = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(heading?.textContent?.trim()).toBe('Good evening');
    expect(text).toContain('Good evening');
    expect(text).not.toContain('Good morning');

    jasmine.clock().uninstall();
  });

  it('AC8 recreates the fixture and renders exactly one morning greeting', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-27T13:29:00.000Z'));

    fixture = TestBed.createComponent(TutorialsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const headingElements = (fixture.nativeElement as HTMLElement).querySelectorAll('h1');
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(headingElements.length).toBe(1);
    expect(text.includes('Good morning') && text.includes('Good evening')).toBeFalse();

    jasmine.clock().uninstall();
  });

  it('AC8 recreates the fixture and renders exactly one evening greeting', () => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-27T13:30:00.000Z'));

    fixture = TestBed.createComponent(TutorialsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const headingElements = (fixture.nativeElement as HTMLElement).querySelectorAll('h1');
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(headingElements.length).toBe(1);
    expect(text.includes('Good morning') && text.includes('Good evening')).toBeFalse();

    jasmine.clock().uninstall();
  });
});
