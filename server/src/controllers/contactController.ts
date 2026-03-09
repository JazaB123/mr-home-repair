import type { Request, Response, NextFunction } from 'express';
import { sendContactEmail } from '../services/emailService';

export async function submitContact(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { name, email, phone, message } = req.body as {
      name: string;
      email: string;
      phone: string;
      message: string;
    };

    await sendContactEmail({ name, email, phone, message });

    res.status(200).json({ success: true, message: 'Message sent successfully.' });
  } catch (err) {
    next(err);
  }
}
