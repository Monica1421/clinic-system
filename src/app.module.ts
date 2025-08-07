import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorModule } from './doctor/doctor.module';
import { QueueModule } from './queue/queue.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { AppointmentModule } from './appointment/appointment.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',         
      password: 'root', 
      database: 'clinic_system',
      autoLoadEntities: true,
      synchronize: true,
    }),
    DoctorModule,
    QueueModule,
    UserModule,
    AuthModule,
    AppointmentModule,
  ],
})
export class AppModule {}
