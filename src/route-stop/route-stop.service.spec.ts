import { Test, TestingModule } from '@nestjs/testing';
import { RouteStopService } from './route-stop.service';

describe('RouteStopService', () => {
  let service: RouteStopService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RouteStopService],
    }).compile();

    service = module.get<RouteStopService>(RouteStopService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
