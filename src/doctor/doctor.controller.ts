import { Controller, Get, Post, Body } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { Doctor } from './doctor.entity';

@Controller('doctors')
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Post()
  create(@Body() doctorData: Partial<Doctor>) {
    return this.doctorService.create(doctorData);
  }

  @Get()
  findAll() {
    return this.doctorService.findAll();
  }
}
