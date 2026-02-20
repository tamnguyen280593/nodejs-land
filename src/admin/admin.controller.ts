import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';
import { join } from 'path';
import { readFileSync } from 'fs';

@Controller('admin')
export class AdminController {
  @Get()
  getDashboard(@Res() res: Response) {
    const htmlPath = join(__dirname, '../../public/admin.html');
    try {
      const html = readFileSync(htmlPath, 'utf8');
      res.send(html);
    } catch (error) {
      res.status(500).send('Dashboard not found');
    }
  }
}

