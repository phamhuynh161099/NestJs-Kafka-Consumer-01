import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrderConsumerService } from './order-consumer.service';
import { CreateOrderConsumerDto } from './dto/create-order-consumer.dto';
import { UpdateOrderConsumerDto } from './dto/update-order-consumer.dto';

@Controller('order-consumer')
export class OrderConsumerController {
  constructor(private readonly orderConsumerService: OrderConsumerService) {}

  @Post()
  create(@Body() createOrderConsumerDto: CreateOrderConsumerDto) {
    return this.orderConsumerService.create(createOrderConsumerDto);
  }

  @Get()
  findAll() {
    return this.orderConsumerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.orderConsumerService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrderConsumerDto: UpdateOrderConsumerDto) {
    return this.orderConsumerService.update(+id, updateOrderConsumerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.orderConsumerService.remove(+id);
  }
}
