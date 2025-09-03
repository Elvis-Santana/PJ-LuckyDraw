import { TestBed } from '@angular/core/testing';
import { DbService } from '@/shered/services/db/db.service';
import { TypeLuckyDraw } from "@/shered/enums/Type-lucky-draw";

describe('DbService', () => {
  let service: DbService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
