import { Injectable } from '@nestjs/common';
import { CreateMonitorConsumerDto } from './dto/create-monitor-consumer.dto';
import { UpdateMonitorConsumerDto } from './dto/update-monitor-consumer.dto';

@Injectable()
export class MonitorConsumerService {
  create(createMonitorConsumerDto: CreateMonitorConsumerDto) {
    return 'This action adds a new monitorConsumer';
  }

  findAll() {
    return `This action returns all monitorConsumer`;
  }

  findOne(id: number) {
    return `This action returns a #${id} monitorConsumer`;
  }

  update(id: number, updateMonitorConsumerDto: UpdateMonitorConsumerDto) {
    return `This action updates a #${id} monitorConsumer`;
  }

  remove(id: number) {
    return `This action removes a #${id} monitorConsumer`;
  }
}
