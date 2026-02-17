import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookBlock } from './book-block';

describe('BookBlock', () => {
  let component: BookBlock;
  let fixture: ComponentFixture<BookBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookBlock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookBlock);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
