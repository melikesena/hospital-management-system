import { ExaminationService } from './examination.service';
import { CreateExaminationDto } from './dto/create-examination.dto';
export declare class ExaminationController {
    private readonly examinationService;
    constructor(examinationService: ExaminationService);
    create(body: CreateExaminationDto): Promise<import("./interfaces/examination.interface").Examination>;
    findAll(): Promise<import("./interfaces/examination.interface").Examination[]>;
}
