import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Info, Send } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { submitInquiry, type InquiryResult } from '../../utils/inquiryService';

const inquirySchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  companyName: z.string().min(2, 'Please enter your company name'),
  email: z.string().email('Please enter a valid business email'),
  phone: z.string().min(8, 'Please enter a valid phone number'),
  productCategory: z.string().min(1, 'Please select a product category'),
  requiredQuantity: z.string().min(1, 'Please specify required quantity'),
  message: z.string().min(10, 'Please include project or specification details (min 10 characters)'),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

interface InquiryFormProps {
  initialProduct?: string;
}

export function InquiryForm({ initialProduct = '' }: InquiryFormProps) {
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      companyName: '',
      email: '',
      phone: '',
      productCategory: initialProduct,
      requiredQuantity: '',
      message: '',
    },
  });

  useEffect(() => {
    if (initialProduct) {
      setValue('productCategory', initialProduct);
    }
  }, [initialProduct, setValue]);

  const onSubmit = async (data: InquiryFormValues) => {
    setSubmitError(null);
    try {
      const res = await submitInquiry(data);
      setResult(res);
      reset({ productCategory: data.productCategory });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit inquiry right now.');
    }
  };

  return (
    <div id="inquiry" className="rounded-2xl border border-[#dcdedd] bg-white p-6 shadow-[0_2px_12px_rgba(1,16,28,0.05)] sm:p-8">
      <h3 className="text-2xl font-bold text-[#01101c]">Business &amp; Bulk Order Inquiry</h3>
      <p className="mt-2 text-sm text-[#4a4a4ab3]">
        Share your tape specifications and volume requirements. Our Ahmedabad sales engineering team responds within 1 business day.
      </p>

      {result && (
        <div
          role="status"
          className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
            result.status === 'sent'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-[#2762f5]/30 bg-[#2762f5]/5 text-[#01101c]'
          }`}
        >
          {result.status === 'sent' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2762f5]" />
          )}
          <div>
            <p className="font-semibold">Reference: {result.referenceId}</p>
            <p className="mt-1 leading-relaxed">{result.message}</p>
          </div>
        </div>
      )}

      {submitError && (
        <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2" noValidate>
        <div>
          <label htmlFor="inq-name" className="block text-xs font-semibold uppercase tracking-wider text-[#01101c]">
            Name *
          </label>
          <input
            id="inq-name"
            type="text"
            {...register('name')}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-[#dcdedd] bg-[#f5f5f5]/50 px-3.5 py-2.5 text-sm text-[#01101c] outline-none transition-colors focus:border-[#2762f5] focus:bg-white"
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="inq-company" className="block text-xs font-semibold uppercase tracking-wider text-[#01101c]">
            Company Name *
          </label>
          <input
            id="inq-company"
            type="text"
            {...register('companyName')}
            placeholder="Organization / EPC / OEM"
            className="mt-1.5 w-full rounded-lg border border-[#dcdedd] bg-[#f5f5f5]/50 px-3.5 py-2.5 text-sm text-[#01101c] outline-none transition-colors focus:border-[#2762f5] focus:bg-white"
          />
          {errors.companyName && <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>}
        </div>

        <div>
          <label htmlFor="inq-email" className="block text-xs font-semibold uppercase tracking-wider text-[#01101c]">
            Email *
          </label>
          <input
            id="inq-email"
            type="email"
            {...register('email')}
            placeholder="procurement@company.com"
            className="mt-1.5 w-full rounded-lg border border-[#dcdedd] bg-[#f5f5f5]/50 px-3.5 py-2.5 text-sm text-[#01101c] outline-none transition-colors focus:border-[#2762f5] focus:bg-white"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="inq-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#01101c]">
            Phone *
          </label>
          <input
            id="inq-phone"
            type="tel"
            {...register('phone')}
            placeholder="+91 ..."
            className="mt-1.5 w-full rounded-lg border border-[#dcdedd] bg-[#f5f5f5]/50 px-3.5 py-2.5 text-sm text-[#01101c] outline-none transition-colors focus:border-[#2762f5] focus:bg-white"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="inq-product" className="block text-xs font-semibold uppercase tracking-wider text-[#01101c]">
            Product Category *
          </label>
          <select
            id="inq-product"
            {...register('productCategory')}
            className="mt-1.5 w-full rounded-lg border border-[#dcdedd] bg-[#f5f5f5]/50 px-3.5 py-2.5 text-sm text-[#01101c] outline-none transition-colors focus:border-[#2762f5] focus:bg-white"
          >
            <option value="">Select a product category</option>
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Multiple / Custom Industrial Tapes">Multiple / Custom Industrial Tapes</option>
          </select>
          {errors.productCategory && <p className="mt-1 text-xs text-red-600">{errors.productCategory.message}</p>}
        </div>

        <div>
          <label htmlFor="inq-qty" className="block text-xs font-semibold uppercase tracking-wider text-[#01101c]">
            Required Quantity *
          </label>
          <input
            id="inq-qty"
            type="text"
            {...register('requiredQuantity')}
            placeholder="e.g. 5,000 rolls / 20 cartons"
            className="mt-1.5 w-full rounded-lg border border-[#dcdedd] bg-[#f5f5f5]/50 px-3.5 py-2.5 text-sm text-[#01101c] outline-none transition-colors focus:border-[#2762f5] focus:bg-white"
          />
          {errors.requiredQuantity && <p className="mt-1 text-xs text-red-600">{errors.requiredQuantity.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="inq-message" className="block text-xs font-semibold uppercase tracking-wider text-[#01101c]">
            Message / Specifications *
          </label>
          <textarea
            id="inq-message"
            rows={4}
            {...register('message')}
            placeholder="Specify width, thickness, density, brand preference (Rio / Elite), or delivery schedule..."
            className="mt-1.5 w-full rounded-lg border border-[#dcdedd] bg-[#f5f5f5]/50 px-3.5 py-2.5 text-sm text-[#01101c] outline-none transition-colors focus:border-[#2762f5] focus:bg-white"
          />
          {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2762f5] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1470a8] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{isSubmitting ? 'Submitting...' : 'Submit Business Inquiry'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
