"use client";

import { useTranslations } from "next-intl";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CreditCard, Wallet, Building2, ShieldCheck, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { checkoutFormSchema, type CheckoutFormData } from "../types/checkout.types";

interface CheckoutFormProps {
    onSubmit: (data: CheckoutFormData) => void;
    isSubmitting?: boolean;
}

export function CheckoutForm({ onSubmit, isSubmitting }: CheckoutFormProps) {
    const t = useTranslations("Checkout");

    const {
        register,
        handleSubmit,
        control,
        watch,
        formState: { errors },
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutFormSchema),
        defaultValues: {
            paymentMethod: "credit_card",
            sameAsGuest: true,
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            cardNumber: "",
            expiryDate: "",
            cvv: "",
        },
    });

    const paymentMethod = watch("paymentMethod");
    const sameAsGuest = watch("sameAsGuest");

    return (
        <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* 1. Guest Information */}
            <section className="bg-[#1C1917] rounded-2xl p-6 shadow-sm border border-white/5">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-[#181511] flex items-center justify-center font-bold text-sm">1</div>
                    <h2 className="text-xl font-bold text-white">{t("guest_info")}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-zinc-300">{t("first_name")}</Label>
                        <Input id="firstName" placeholder="e.g. Elena" {...register("firstName")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.firstName ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                        {errors.firstName && <p className="text-sm text-red-500">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-zinc-300">{t("last_name")}</Label>
                        <Input id="lastName" placeholder="e.g. Rodriguez" {...register("lastName")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.lastName ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                        {errors.lastName && <p className="text-sm text-red-500">{errors.lastName.message}</p>}
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="email" className="text-zinc-300">{t("email")}</Label>
                        <Input id="email" type="email" placeholder="elena.r@example.com" {...register("email")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                        {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="phone" className="text-zinc-300">{t("phone")}</Label>
                        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" {...register("phone")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.phone ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                        {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
                    </div>
                </div>
            </section>

            {/* 2. Payment Method */}
            <section className="bg-[#1C1917] rounded-2xl p-6 shadow-sm border border-white/5">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-[#181511] flex items-center justify-center font-bold text-sm">2</div>
                    <h2 className="text-xl font-bold text-white">{t("payment_method")}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {/* Credit Card */}
                    <Controller
                        name="paymentMethod"
                        control={control}
                        render={({ field }) => (
                            <label className={`relative flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${field.value === 'credit_card' ? 'border-orange-500 bg-orange-500/10 shadow-sm' : 'border-white/10 hover:border-orange-400/50'}`}>
                                <input type="radio" className="sr-only" {...field} value="credit_card" />
                                {field.value === 'credit_card' && (
                                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center">
                                        <Check className="w-3 h-3 text-[#181511]" />
                                    </div>
                                )}
                                <CreditCard className={`w-6 h-6 mb-2 ${field.value === 'credit_card' ? 'text-orange-500' : 'text-zinc-400'}`} />
                                <span className={`text-sm font-medium ${field.value === 'credit_card' ? 'text-orange-400' : 'text-zinc-300'}`}>{t("credit_card")}</span>
                            </label>
                        )}
                    />

                    {/* PayPal */}
                    <Controller
                        name="paymentMethod"
                        control={control}
                        render={({ field }) => (
                            <label className={`relative flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${field.value === 'paypal' ? 'border-orange-500 bg-orange-500/10 shadow-sm' : 'border-white/10 hover:border-orange-400/50'}`}>
                                <input type="radio" className="sr-only" {...field} value="paypal" />
                                {field.value === 'paypal' && (
                                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center">
                                        <Check className="w-3 h-3 text-[#181511]" />
                                    </div>
                                )}
                                <Wallet className={`w-6 h-6 mb-2 ${field.value === 'paypal' ? 'text-orange-500' : 'text-zinc-400'}`} />
                                <span className={`text-sm font-medium ${field.value === 'paypal' ? 'text-orange-400' : 'text-zinc-300'}`}>{t("paypal")}</span>
                            </label>
                        )}
                    />

                    {/* Bank Transfer */}
                    <Controller
                        name="paymentMethod"
                        control={control}
                        render={({ field }) => (
                            <label className={`relative flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${field.value === 'bank_transfer' ? 'border-orange-500 bg-orange-500/10 shadow-sm' : 'border-white/10 hover:border-orange-400/50'}`}>
                                <input type="radio" className="sr-only" {...field} value="bank_transfer" />
                                {field.value === 'bank_transfer' && (
                                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center">
                                        <Check className="w-3 h-3 text-[#181511]" />
                                    </div>
                                )}
                                <Building2 className={`w-6 h-6 mb-2 ${field.value === 'bank_transfer' ? 'text-orange-500' : 'text-zinc-400'}`} />
                                <span className={`text-sm font-medium ${field.value === 'bank_transfer' ? 'text-orange-400' : 'text-zinc-300'}`}>{t("bank_transfer")}</span>
                            </label>
                        )}
                    />
                </div>

                <AnimatePresence>
                    {paymentMethod === "credit_card" && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                                <div className="space-y-2 md:col-span-2 relative">
                                    <Label htmlFor="cardNumber" className="text-zinc-300">{t("card_number")}</Label>
                                    <div className="relative">
                                        <Input id="cardNumber" placeholder="0000 0000 0000 0000" {...register("cardNumber")} className={`pl-4 pr-10 bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.cardNumber ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                                        <CreditCard className="absolute right-3 top-2.5 h-5 w-5 text-zinc-400" />
                                    </div>
                                    {errors.cardNumber && <p className="text-sm text-red-500">{errors.cardNumber.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="expiryDate" className="text-zinc-300">{t("expiry_date")}</Label>
                                    <Input id="expiryDate" placeholder="MM / YY" {...register("expiryDate")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.expiryDate ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                                    {errors.expiryDate && <p className="text-sm text-red-500">{errors.expiryDate.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="cvv" className="text-zinc-300">{t("cvv")}</Label>
                                    <Input id="cvv" placeholder="123" {...register("cvv")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.cvv ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                                    {errors.cvv && <p className="text-sm text-red-500">{errors.cvv.message}</p>}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* 3. Billing Address */}
            <section className="bg-[#1C1917] rounded-2xl p-6 shadow-sm border border-white/5">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-500 text-[#181511] flex items-center justify-center font-bold text-sm">3</div>
                        <h2 className="text-xl font-bold text-white">{t("billing_address")}</h2>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" {...register("sameAsGuest")} className="w-4 h-4 rounded text-orange-500 focus:ring-orange-500 border-white/20 bg-[#27272A]" />
                        <span className="text-sm text-zinc-300">{t("same_as_guest")}</span>
                    </label>
                </div>

                <AnimatePresence>
                    {!sameAsGuest && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="streetAddress" className="text-zinc-300">{t("street_address")}</Label>
                                    <Input id="streetAddress" placeholder="123 Adventure Lane" {...register("streetAddress")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.streetAddress ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                                    {errors.streetAddress && <p className="text-sm text-red-500">{errors.streetAddress.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="city" className="text-zinc-300">{t("city")}</Label>
                                    <Input id="city" placeholder="New York" {...register("city")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.city ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                                    {errors.city && <p className="text-sm text-red-500">{errors.city.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="zipCode" className="text-zinc-300">{t("zip_code")}</Label>
                                    <Input id="zipCode" placeholder="10001" {...register("zipCode")} className={`bg-[#27272A] border-white/10 text-white placeholder:text-zinc-500 ${errors.zipCode ? "border-red-500 focus-visible:ring-red-500" : ""}`} />
                                    {errors.zipCode && <p className="text-sm text-red-500">{errors.zipCode.message}</p>}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-6 pt-4 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{t("ssl_secure")}</span>
                </div>
                <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <Building2 className="w-4 h-4" />
                </div>
                <span className="lowercase normal-case">{t("encrypted_checkout")}</span>
            </div>
        </form>
    );
}
