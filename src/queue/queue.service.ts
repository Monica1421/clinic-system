import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Queue } from './queue.entity';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(Queue)
    private queueRepo: Repository<Queue>,
  ) {}

  async addToQueue(patientName: string): Promise<Queue> {
    const count = await this.queueRepo.count();
    const queue = this.queueRepo.create({
      patientName,
      queueNumber: count + 1,
      status: 'Waiting',
    });
    return this.queueRepo.save(queue);
  }

  findAll() {
    return this.queueRepo.find({ order: { queueNumber: 'ASC' } });
  }

  updateStatus(id: number, status: string) {
    return this.queueRepo.update(id, { status });
  }
}
