import { PartialType } from '@nestjs/mapped-types';
import { CreateMonitorConsumerDto } from './create-monitor-consumer.dto';

export class UpdateMonitorConsumerDto extends PartialType(CreateMonitorConsumerDto) {}
