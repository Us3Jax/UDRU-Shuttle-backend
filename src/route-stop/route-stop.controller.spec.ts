import { Test, TestingModule } from '@nestjs/testing';
import { RouteStopController } from './route-stop.controller';

describe('RouteStopController', () => {
  let controller: RouteStopController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RouteStopController],
    }).compile();

    controller = module.get<RouteStopController>(RouteStopController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
