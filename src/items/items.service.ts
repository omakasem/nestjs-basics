import { Injectable, NotFoundException } from "@nestjs/common";
import { Item } from "./entities/item.entity";
import { CreateItemDto } from "./dto/create-item.dto";
import { UpdateItemDto } from "./dto/update-item.dto";

@Injectable()
export class ItemsService {
  private items: Item[] = [
    { id: 1, name: "노트북", description: "맥북 프로 16인치", price: 3500000 },
    { id: 2, name: "키보드", description: "기계식 키보드", price: 150000 },
    { id: 3, name: "마우스", description: "무선 마우스", price: 80000 },
  ];
  private nextId = 4;

  findAll(): Item[] {
    return this.items;
  }

  findOne(id: number): Item {
    const item = this.items.find((item) => item.id === id);
    if (!item) {
      throw new NotFoundException(`ID ${id}인 아이템을 찾을 수 없습니다`);
    }
    return item;
  }

  create(createItemDto: CreateItemDto): Item {
    const newItem: Item = {
      id: this.nextId++,
      ...createItemDto,
    };
    this.items.push(newItem);
    return newItem;
  }

  update(id: number, updateItemDto: UpdateItemDto): Item {
    const itemIndex = this.items.findIndex((item) => item.id === id);
    if (itemIndex === -1) {
      throw new NotFoundException(`ID ${id}인 아이템을 찾을 수 없습니다`);
    }
    const updatedItem = { ...this.items[itemIndex], ...updateItemDto };
    this.items[itemIndex] = updatedItem;
    return updatedItem;
  }

  remove(id: number): void {
    const itemIndex = this.items.findIndex((item) => item.id === id);
    if (itemIndex === -1) {
      throw new NotFoundException(`ID ${id}인 아이템을 찾을 수 없습니다`);
    }
    this.items.splice(itemIndex, 1);
  }
}
