import { Controller, Post, Get, Body } from '@nestjs/common';
import { ExaminationService } from './examination.service';
import { CreateExaminationDto } from './dto/create-examination.dto';

@Controller('examinations')
export class ExaminationController {
  constructor(private readonly examinationService: ExaminationService) {}

  @Post()
  async create(@Body() body: CreateExaminationDto) {
    return this.examinationService.createExamination(body);
  }

  @Get()
  async findAll() {
    return this.examinationService.findAll();
  }
}
