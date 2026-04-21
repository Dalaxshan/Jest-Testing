import { Test, TestingModule } from '@nestjs/testing';
import { ItemsController } from './items.controller';
import { ItemsService } from './items.service';

describe('ItemsController', () => {
  let controller: ItemsController;
  let service: ItemsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemsController],
      providers: [ItemsService],
    }).compile();

    controller = module.get<ItemsController>(ItemsController);
    service = module.get<ItemsService>(ItemsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create an item', () => {
    const dto = { name: 'Apple', description: 'Fruit', price: 1.5 };
    expect(controller.create(dto)).toMatchObject(dto);
  });

  it('should return all items', () => {
    controller.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
    expect(controller.findAll()).toHaveLength(1);
  });

  it('should find one item', () => {
    controller.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
    expect(controller.findOne(1)).toHaveProperty('id', 1);
  });

  it('should update an item', () => {
    controller.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
    expect(controller.update(1, { name: 'Mango' }).name).toBe('Mango');
  });

  it('should delete an item', () => {
    controller.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
    controller.remove(1);
    expect(controller.findAll()).toHaveLength(0);
  });
});
