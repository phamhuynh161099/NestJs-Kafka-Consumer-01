import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MonitorConsumerService } from './monitor-consumer.service';
import { CreateMonitorConsumerDto } from './dto/create-monitor-consumer.dto';
import { UpdateMonitorConsumerDto } from './dto/update-monitor-consumer.dto';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';

@Controller('monitor-consumer')
export class MonitorConsumerController {
  constructor(private readonly monitorConsumerService: MonitorConsumerService) { }

  @Post()
  create(@Body() createMonitorConsumerDto: CreateMonitorConsumerDto) {
    return this.monitorConsumerService.create(createMonitorConsumerDto);
  }

  @Get()
  findAll() {
    return this.monitorConsumerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.monitorConsumerService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMonitorConsumerDto: UpdateMonitorConsumerDto) {
    return this.monitorConsumerService.update(+id, updateMonitorConsumerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.monitorConsumerService.remove(+id);
  }

  // Trung key sẽ khong kich hoat
  @MessagePattern('monitor.tracking.something')
  MontitorTracking(@Payload() message: any) {
    console.log('monitor-consumer::', message)

    return `monitor-consumer::done::${message}`;
  }

  // Trung key sẽ khong kich hoat
  @MessagePattern('monitor.tracking.something')
  MontitorTracking01(@Payload() message: any) {
    console.log('monitor-consumer-01::', message)

    return `monitor-consumer::done-01::${message}`;
  }

  @MessagePattern('monitor.tracking.something')
  MontitorTracking02(@Payload() message: any) {
    console.log('monitor-consumer-02::', message)

    return `monitor-consumer::done-02::${message}`;
  }

  @EventPattern('monitor.tracking.ep.something')
  EPMontitorTracking(@Payload() message: any) {
    console.log('EventPattern-consumer::', message)
  }

  @EventPattern('monitor.tracking.ep.something')
  EPMontitorTracking01(@Payload() message: any) {
    console.log('EventPattern-consumer::01', message)
  }
}
