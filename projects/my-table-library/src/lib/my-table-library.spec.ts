import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyTableLibrary } from './my-table-library';

describe('MyTableLibrary', () => {
  let component: MyTableLibrary;
  let fixture: ComponentFixture<MyTableLibrary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyTableLibrary]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MyTableLibrary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('должен создать компонент', () => {
    expect(component).toBeTruthy();
  });

  it('должен содержать 10 цветов по умолчанию', () => {
    expect(component.colors.length).toBe(10);
  });

  it('должен правильно подсчитывать количество тёплых цветов', () => {
    const warmCount = component.getWarmCount();
    expect(warmCount).toBe(5);
  });

  it('должен правильно подсчитывать количество холодных цветов', () => {
    const coolCount = component.getCoolCount();
    expect(coolCount).toBe(5);
  });
});
