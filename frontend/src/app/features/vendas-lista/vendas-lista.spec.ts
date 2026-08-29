import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VendasLista } from './vendas-lista';

describe('VendasLista', () => {
  let component: VendasLista;
  let fixture: ComponentFixture<VendasLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VendasLista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VendasLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
