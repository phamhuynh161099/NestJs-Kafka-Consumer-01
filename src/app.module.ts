import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MonitorConsumerModule } from './routers/monitor-consumer/monitor-consumer.module';
import { OrderConsumerModule } from './routers/order-consumer/order-consumer.module';

@Module({
  imports: [MonitorConsumerModule, OrderConsumerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
