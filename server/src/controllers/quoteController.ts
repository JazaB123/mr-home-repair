import type { Request, Response, NextFunction } from 'express';
import { sendQuoteEmail } from '../services/emailService';

export async function submitQuote(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { name, email, phone, serviceType, projectDescription, budget, timeline } =
      req.body as {
        name: string;
        email: string;
        phone: string;
        serviceType: string;
        projectDescription: string;
        budget: string;
        timeline: string;
      };

    await sendQuoteEmail({
      name,
      email,
      phone,
      serviceType,
      projectDescription,
      budget: budget ?? '',
      timeline: timeline ?? '',
    });

    res.status(200).json({ success: true, message: 'Quote request submitted successfully.' });
  } catch (err) {
    next(err);
  }
}
