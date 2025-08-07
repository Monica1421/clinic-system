import { Controller, Post, Body, Get, Patch, Param } from '@nestjs/common';
import { QueueService } from './queue.service';

@Controller('queue')
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Post()
  add(@Body() body: { patientName: string }) {
    return this.queueService.addToQueue(body.patientName);
  }

  @Get()
  findAll() {
    return this.queueService.findAll();
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: number, @Body() body: { status: string }) {
    return this.queueService.updateStatus(id, body.status);
  }
}
