import { Controller, Post, Body, Get } from '@nestjs/common';
import { AppointmentService } from './appointment.service';

@Controller('appointments')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Post()
  create(@Body() body: any) {
    return this.appointmentService.createAppointment(body);
  }

  @Get()
  findAll() {
    return this.appointmentService.getAllAppointments();
  }
}
