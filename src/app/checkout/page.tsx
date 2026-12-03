'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useShopStore, calculateCartTotals } from '@/store/useShopStore';
import { formatPrice } from '@/lib/format';
import { ModaroImage } from '@/components/ui/ModaroImage';

const checkoutSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().min(5, 'Phone number is required'),
  address: z.string().min(3, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State / Region is required'),
  postalCode: z.string().min(3, 'Postal code is required'),
  country: z.string().min(2, 'Country is required'),
  method: z.enum(['standard', 'express']),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useShopStore((s) => s.cart);
  const promoCode = useShopStore((s) => s.promoCode);
  const addOrderPreview = useShopStore((s) => s.addOrderPreview);
  const clearCart = useShopStore((s) => s.clearCart);

  const [step, setStep] = useState<1 | 2 | 3>(1);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: '',
      firstName: '',
      lastName: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'United States',
      method: 'standard',
    },
  });

  const shippingMethod = watch('method');
  const formValues = watch();

  const { subtotalCents, discountCents, shippingCents, totalCents } =
    calculateCartTotals(cart, promoCode, shippingMethod);

  const fillSampleDetails = () => {
    setValue('email', 'alex.morgan@example.com');
    setValue('firstName', 'Alex');
    setValue('lastName', 'Morgan');
    setValue('phone', '555-0148');
    setValue('address', '742 Mercer Street, Apt 4B');
    setValue('city', 'New York');
    setValue('state', 'NY');
    setValue('postalCode', '10012');
    setValue('country', 'United States');
  };

  const onSubmit = (data: CheckoutForm) => {
    const reference = `MDR-${Math.floor(100000 + Math.random() * 900000)}`;
    addOrderPreview({
      reference,
      createdAt: new Date().toISOString(),
      contact: {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
      },
      shipping: {
        address: data.address,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
        method: data.method,
      },
      items: cart,
      subtotalCents,
      discountCents,
      shippingCents,
      totalCents,
      promoCode: promoCode ?? undefined,
    });
    clearCart();
    router.push(`/order-confirmation?ref=${reference}`);
  };

  if (cart.length === 0) {
    return (
      <div className="modaro-container py-16 text-center">
        <h1 className="text-2xl font-extrabold text-[#171717]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#525252]">
          Add items to your shopping bag before previewing checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
            Checkout Preview
          </h1>
          <p className="mt-1 text-xs text-[#626262]">
            Demonstration checkout—no real payment is collected and no real order is placed.
          </p>
        </div>
        <button
          type="button"
          onClick={fillSampleDetails}
          className="self-start rounded-full border border-[#171717] px-4 py-2 text-xs font-semibold text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
        >
          Use Sample Details
        </button>
      </div>

      {/* Stepper */}
      <div className="mb-8 flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
        <span className={step >= 1 ? 'text-[#F47721]' : 'text-[#626262]'}>
          01 — Contact
        </span>
        <span className="text-[#E5E5E5]">/</span>
        <span className={step >= 2 ? 'text-[#F47721]' : 'text-[#626262]'}>
          02 — Delivery
        </span>
        <span className="text-[#E5E5E5]">/</span>
        <span className={step >= 3 ? 'text-[#F47721]' : 'text-[#626262]'}>
          03 — Order Review
        </span>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-7 space-y-6">
          {step === 1 && (
            <div className="rounded-xl border border-[#E5E5E5] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#171717]">
                01 — Contact Information
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#171717]">
                    Email
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#D95B12]">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717]">
                    First Name
                  </label>
                  <input
                    {...register('firstName')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-[#D95B12]">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717]">
                    Last Name
                  </label>
                  <input
                    {...register('lastName')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-[#D95B12]">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#171717]">
                    Phone
                  </label>
                  <input
                    {...register('phone')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#D95B12]">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  const ok = await trigger(['email', 'firstName', 'lastName', 'phone']);
                  if (ok) setStep(2);
                }}
                className="rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
              >
                Continue to Delivery
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="rounded-xl border border-[#E5E5E5] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#171717]">
                02 — Delivery
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#171717]">
                    Street Address
                  </label>
                  <input
                    {...register('address')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-[#D95B12]">
                      {errors.address.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717]">
                    City
                  </label>
                  <input
                    {...register('city')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717]">
                    State / Region
                  </label>
                  <input
                    {...register('state')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717]">
                    Postal Code
                  </label>
                  <input
                    {...register('postalCode')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#171717]">
                    Country
                  </label>
                  <input
                    {...register('country')}
                    className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#171717]">
                  Illustrative Delivery Method
                </p>
                <label className="flex items-center justify-between rounded-lg border border-[#E5E5E5] p-3.5 text-sm cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      value="standard"
                      {...register('method')}
                      className="accent-[#F47721]"
                    />
                    Standard Delivery (Free $99+, otherwise $8)
                  </span>
                  <span className="font-semibold">
                    {subtotalCents - discountCents >= 9900 ? 'Free' : '$8'}
                  </span>
                </label>
                <label className="flex items-center justify-between rounded-lg border border-[#E5E5E5] p-3.5 text-sm cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      value="express"
                      {...register('method')}
                      className="accent-[#F47721]"
                    />
                    Express Delivery
                  </span>
                  <span className="font-semibold">$18</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-[#E5E5E5] px-6 py-3 text-sm font-semibold text-[#171717]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await trigger([
                      'address',
                      'city',
                      'state',
                      'postalCode',
                      'country',
                    ]);
                    if (ok) setStep(3);
                  }}
                  className="rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
                >
                  Review Order
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="rounded-xl border border-[#E5E5E5] p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#171717]">
                03 — Order Review
              </h2>
              <div className="rounded-lg bg-[#F6F6F4] p-4 text-sm space-y-1">
                <p className="font-semibold text-[#171717]">
                  {formValues.firstName} {formValues.lastName}
                </p>
                <p className="text-[#525252]">{formValues.email}</p>
                <p className="text-[#525252]">
                  {formValues.address}, {formValues.city}, {formValues.state}{' '}
                  {formValues.postalCode}, {formValues.country}
                </p>
              </div>

              <div className="rounded-lg border border-[#D95B12]/30 bg-[#FAE7DB]/40 p-4 text-xs text-[#171717]">
                No payment card details are collected. Clicking{' '}
                <strong>Preview Order</strong> generates a local demonstration
                order reference.
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-full border border-[#E5E5E5] px-6 py-3 text-sm font-semibold text-[#171717]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#F47721] px-8 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
                >
                  Preview Order
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[#E5E5E5] bg-[#F6F6F4] p-6">
            <h2 className="text-base font-bold text-[#171717]">
              Bag Summary ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
            <ul className="mt-4 divide-y divide-[#E5E5E5]">
              {cart.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <div className="h-14 w-12 shrink-0 overflow-hidden rounded bg-white">
                    <ModaroImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-xs">
                    <p className="font-semibold text-[#171717]">{item.name}</p>
                    <p className="text-[#626262]">
                      {item.color} · {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#171717]">
                    {formatPrice(item.priceCents * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#E5E5E5] pt-4 text-sm">
              <div className="flex justify-between text-[#525252]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotalCents)}</span>
              </div>
              {discountCents > 0 && (
                <div className="flex justify-between text-[#D95B12] font-medium">
                  <span>Discount ({promoCode})</span>
                  <span>-{formatPrice(discountCents)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#525252]">
                <span>Illustrative Shipping</span>
                <span>
                  {shippingCents === 0 ? 'Free' : formatPrice(shippingCents)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5E5E5] pt-3 text-base font-bold text-[#171717]">
                <span>Total</span>
                <span>{formatPrice(totalCents)}</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
