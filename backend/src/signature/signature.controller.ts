import { Controller, Post, Body, Req, Res } from '@nestjs/common';
import { SignatureService } from './signature.service';
import { CreateSignatureDto } from './dto/signature.dto';
import { Request, Response } from 'express';

@Controller('signature')
export class SignatureController {
  constructor(private readonly signatureService: SignatureService) {}

  @Post()
  async createSignature(
    @Body() createSignatureDto: CreateSignatureDto,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    try {
      const ip = req.ip || req.connection.remoteAddress || 'unknown';
      const userAgent = req.get('User-Agent') || 'unknown';

      const result = await this.signatureService.createSignature(
        createSignatureDto,
        ip,
        userAgent,
      );

      return res.json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Failed to process signature',
        message: error.message,
      });
    }
  }
}
