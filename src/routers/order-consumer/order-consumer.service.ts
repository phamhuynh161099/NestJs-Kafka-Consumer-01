import { Injectable } from '@nestjs/common';
import { CreateOrderConsumerDto } from './dto/create-order-consumer.dto';
import { UpdateOrderConsumerDto } from './dto/update-order-consumer.dto';

@Injectable()
export class OrderConsumerService {
  create(createOrderConsumerDto: CreateOrderConsumerDto) {
    return 'This action adds a new orderConsumer';
  }

  findAll() {
    return `This action returns all orderConsumer`;
  }

  findOne(id: number) {
    return `This action returns a #${id} orderConsumer`;
  }

  update(id: number, updateOrderConsumerDto: UpdateOrderConsumerDto) {
    return `This action updates a #${id} orderConsumer`;
  }

  remove(id: number) {
    return `This action removes a #${id} orderConsumer`;
  }
}
