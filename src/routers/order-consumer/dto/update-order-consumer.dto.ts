import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderConsumerDto } from './create-order-consumer.dto';

export class UpdateOrderConsumerDto extends PartialType(CreateOrderConsumerDto) {}
