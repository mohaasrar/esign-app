import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SignatureEntity } from './entities/signature.entity';
import { CreateSignatureDto } from './dto/signature.dto';
import { PDFDocument, rgb } from 'pdf-lib';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class SignatureService {
  constructor(
    @InjectRepository(SignatureEntity)
    private signatureRepository: Repository<SignatureEntity>,
  ) {}

  async createSignature(createSignatureDto: CreateSignatureDto, ip: string, userAgent: string) {
    const { signature, ...contractData } = createSignatureDto;
    
    // Create uploads directory if it doesn't exist
    const uploadsDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Save signature PNG
    const signatureFileName = `signature_${Date.now()}.png`;
    const signaturePath = path.join(uploadsDir, signatureFileName);
    const signatureBuffer = Buffer.from(signature.replace(/^data:image\/png;base64,/, ''), 'base64');
    fs.writeFileSync(signaturePath, signatureBuffer);

    // Generate PDF with contract data and embedded signature
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]);
    const { width, height } = page.getSize();

    // Add contract content
    page.drawText('CONTRACT AGREEMENT', {
      x: 50,
      y: height - 50,
      size: 24,
      color: rgb(0, 0, 0),
    });

    page.drawText(`Company: ${contractData.companyName}`, {
      x: 50,
      y: height - 100,
      size: 12,
      color: rgb(0, 0, 0),
    });

    page.drawText(`Price: $${contractData.price}`, {
      x: 50,
      y: height - 130,
      size: 12,
      color: rgb(0, 0, 0),
    });

    page.drawText(`Validity Date: ${contractData.validityDate}`, {
      x: 50,
      y: height - 160,
      size: 12,
      color: rgb(0, 0, 0),
    });

    page.drawText(`Amount: $${contractData.amount}`, {
      x: 50,
      y: height - 190,
      size: 12,
      color: rgb(0, 0, 0),
    });

    page.drawText(`Non-compliance Fee: $${contractData.noncomplianceFee}`, {
      x: 50,
      y: height - 220,
      size: 12,
      color: rgb(0, 0, 0),
    });

    // Embed signature image
    const signatureImage = await pdfDoc.embedPng(signatureBuffer);
    page.drawImage(signatureImage, {
      x: 50,
      y: height - 350,
      width: 200,
      height: 100,
    });

    page.drawText('Digital Signature:', {
      x: 50,
      y: height - 320,
      size: 12,
      color: rgb(0, 0, 0),
    });

    // Save PDF
    const pdfBytes = await pdfDoc.save();
    const pdfFileName = `contract_${contractData.contractId}_${Date.now()}.pdf`;
    const pdfPath = path.join(uploadsDir, pdfFileName);
    fs.writeFileSync(pdfPath, pdfBytes);

    // Save to database
    const signatureEntity = this.signatureRepository.create({
      ...contractData,
      signaturePath: signatureFileName,
      pdfPath: pdfFileName,
      ip,
      userAgent,
    });

    const savedSignature = await this.signatureRepository.save(signatureEntity);

    return {
      signedPdfUrl: `/uploads/${pdfFileName}`,
      signatureId: savedSignature.id,
    };
  }
}
