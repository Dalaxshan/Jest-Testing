import { Test, TestingModule } from '@nestjs/testing';
import { ItemsService } from './items.service';
import { NotFoundException } from '@nestjs/common';

describe('ItemsService', () => {
  let service: ItemsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ItemsService],
    }).compile();

    service = module.get<ItemsService>(ItemsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create an item', () => {
      const dto = { name: 'Apple', description: 'A fruit', price: 1.5 };
      const result = service.create(dto);
      expect(result).toMatchObject({ id: 1, ...dto });
    });
  });

  describe('findAll', () => {
    it('should return all items', () => {
      service.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
      expect(service.findAll()).toHaveLength(1);
    });
  });

  describe('findOne', () => {
    it('should return an item by id', () => {
      service.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
      expect(service.findOne(1)).toHaveProperty('id', 1);
    });

    it('should throw NotFoundException for missing item', () => {
      expect(() => service.findOne(99)).toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update an item', () => {
      service.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
      const updated = service.update(1, { name: 'Orange' });
      expect(updated.name).toBe('Orange');
    });
  });

  describe('remove', () => {
    it('should delete an item', () => {
      service.create({ name: 'Apple', description: 'Fruit', price: 1.5 });
      service.remove(1);
      expect(service.findAll()).toHaveLength(0);
    });

    it('should throw NotFoundException when deleting missing item', () => {
      expect(() => service.remove(99)).toThrow(NotFoundException);
    });
  });
});