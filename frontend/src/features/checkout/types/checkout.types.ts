import { z } from 'zod';

export const checkoutFormSchema = z.object({
  // Guest Information
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),

  // Payment Method
  paymentMethod: z.enum(['credit_card', 'paypal', 'bank_transfer']),

  // Credit Card Details (Conditional, depending on payment method)
  cardNumber: z.string().optional(),
  expiryDate: z.string().optional(),
  cvv: z.string().optional(),

  // Billing Address
  sameAsGuest: z.boolean(),
  streetAddress: z.string().optional(),
  city: z.string().optional(),
  zipCode: z.string().optional(),
}).superRefine((data, ctx) => {
  // If payment method is credit card, require card details
  if (data.paymentMethod === 'credit_card') {
    if (!data.cardNumber || data.cardNumber.length < 15) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cardNumber'],
        message: 'Valid card number is required',
      });
    }
    if (!data.expiryDate || !/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(data.expiryDate)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['expiryDate'],
        message: 'Valid expiry date (MM/YY) is required',
      });
    }
    if (!data.cvv || data.cvv.length < 3) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cvv'],
        message: 'Valid CVV is required',
      });
    }
  }

  // If billing address is NOT the same, require billing details
  if (!data.sameAsGuest) {
    if (!data.streetAddress) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['streetAddress'],
        message: 'Street address is required',
      });
    }
    if (!data.city) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['city'],
        message: 'City is required',
      });
    }
    if (!data.zipCode) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['zipCode'],
        message: 'Zip code is required',
      });
    }
  }
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export interface CheckoutSummary {
  subtotal: number;
  serviceFee: number;
  taxes: number;
  total: number;
}
