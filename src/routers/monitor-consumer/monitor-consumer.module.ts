import { Module } from '@nestjs/common';
import { MonitorConsumerService } from './monitor-consumer.service';
import { MonitorConsumerController } from './monitor-consumer.controller';

@Module({
  controllers: [MonitorConsumerController],
  providers: [MonitorConsumerService],
})
export class MonitorConsumerModule {}
