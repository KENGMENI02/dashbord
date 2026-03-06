import { TestBed } from '@angular/core/testing';

import { ChambreModelService } from './chambre-model.service';

describe('ChambreModelService', () => {
  let service: ChambreModelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChambreModelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
