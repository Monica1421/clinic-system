import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // 🔍 Find user by username (for login)
  async findByUsername(username: string): Promise<User | null> {
    const user = await this.userRepo.findOne({
      where: {
        username: username,
      },
    });
    return user;
  }

  // ➕ Create new user with hashed password
  async createUser(username: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userRepo.create({
      username,
      password: hashedPassword,
    });
    return this.userRepo.save(user);
  }
}
