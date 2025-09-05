import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  ////# Version 1
  // const app = await NestFactory.createMicroservice<MicroserviceOptions>(
  //   AppModule,
  //   {
  //     transport: Transport.KAFKA,
  //     options: {
  //       client: {
  //         clientId: 'ecom-sakata-producer',
  //         brokers: ['160.25.81.153:9092'],
  //       },
  //       consumer: {
  //         groupId: 'ecom-sakata-consumer',
  //         allowAutoTopicCreation: true,
  //       },
  //     },
  //   },
  // );
  // app.listen();




  //# Version 2
  // Tạo HTTP app
  const app = await NestFactory.create(AppModule);

  // Kết nối microservice Kafka
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: 'ecom-sakata-producer',
        brokers: ['160.25.81.153:9092'],
      },
      consumer: {
        groupId: 'ecom-sakata-consumer-1',
        allowAutoTopicCreation: true,
      },
    },
  });

  // Khởi động microservice
  await app.startAllMicroservices();

  // Khởi động HTTP server
  await app.listen(3003);
  console.log('Application is running on: http://localhost:3003');
}
bootstrap();
