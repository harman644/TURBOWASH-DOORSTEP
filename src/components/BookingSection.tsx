import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND, SERVICES } from '../data/detailingData';

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface BookingFormState {
  customerName: string;
  phoneNumber: string;
  vehicleModel: string;
  service: string;
  preferredDate: string;
  location: string;
  message: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({ selectedService, onServiceChange }: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    customerName: '',
    phoneNumber: '',
    vehicleModel: '',
    service: selectedService || SERVICES[0].title,
    preferredDate: '',
    location: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setSubmittedRequest(null);
    }
  }, [selectedService]);

  const validate = (values: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const digitsOnly = values.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phoneNumber = 'Enter a valid 10-digit mobile number.';
    }
    if (values.vehicleModel.trim().length < 2) {
      nextErrors.vehicleModel = 'Please enter your vehicle make and model.';
    }
    if (!values.service) {
      nextErrors.service = 'Please select a detailing service.';
    }
    if (!values.preferredDate) {
      nextErrors.preferredDate = 'Select your preferred appointment date.';
    } else if (values.preferredDate < getTodayIso()) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }
    if (values.location.trim().length < 3) {
      nextErrors.location = 'Please provide your locality or address in Patiala.';
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof BookingFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'service') {
      onServiceChange(value);
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRequest({ ...form });
  };

  const buildWhatsAppLink = (details: BookingFormState) => {
    const lines = [
      `Hello ${BRAND.name}, I would like to request a doorstep detailing appointment:`,
      `• Name: ${details.customerName.trim()}`,
      `• Phone: ${details.phoneNumber.trim()}`,
      `• Vehicle: ${details.vehicleModel.trim()}`,
      `• Service: ${details.service}`,
      `• Preferred Date: ${details.preferredDate}`,
      `• Patiala Location: ${details.location.trim()}`,
    ];
    if (details.message.trim()) {
      lines.push(`• Notes: ${details.message.trim()}`);
    }
    return `${BRAND.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section
      id="booking"
      className="border-b border-white/12 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Editorial Pitch + Direct WhatsApp Channel */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">
                Appointment Request
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.08] font-normal tracking-[0.06em] text-white">
                YOUR CAR DESERVES BETTER.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#BFC0C2] sm:text-lg">
                Share your vehicle details, preferred date, and location in Patiala. Once
                submitted, forward your request via WhatsApp or await our team’s scheduling call to
                finalize your doorstep slot.
              </p>

              <div className="mt-10 border border-white/12 bg-[#171717]/40 p-6 sm:p-8">
                <p className="text-xs tracking-[0.22em] text-[#BFC0C2] uppercase">
                  Direct Concierge
                </p>
                <p className="font-display mt-2 text-2xl text-white">
                  Prefer Instant WhatsApp Scheduling?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#BFC0C2]">
                  Message our Patiala team directly on WhatsApp to share your vehicle details and
                  preferred time.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-white bg-white px-6 py-3 text-xs tracking-[0.16em] text-[#050505] uppercase transition-colors hover:border-[#BFC0C2] hover:bg-[#BFC0C2]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Book via WhatsApp (+91 {BRAND.phoneRaw})</span>
                  </a>
                  <a
                    href={BRAND.telHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-white/30 px-6 py-3 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Call {BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="border border-white/15 bg-[#050505] p-6 sm:p-10 lg:col-span-7">
            {submittedRequest ? (
              <div className="flex flex-col justify-between space-y-6 py-4">
                <div>
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-white" aria-hidden="true" />
                    <span className="text-xs tracking-[0.22em] text-[#BFC0C2] uppercase">
                      Request Prepared · Pending Slot Confirmation
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-3xl font-normal tracking-[0.04em] text-white">
                    Your Detailing Request Is Ready
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#BFC0C2]">
                    Please note: appointments are finalized only after our team verifies
                    availability for your requested date and Patiala location. Send this request on
                    WhatsApp now for immediate coordination.
                  </p>
                </div>

                <dl className="grid grid-cols-1 gap-4 border-y border-white/12 py-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                      Customer Name
                    </dt>
                    <dd className="mt-1 text-base text-white">{submittedRequest.customerName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                      Phone Number
                    </dt>
                    <dd className="tabular-nums mt-1 text-base text-white">
                      {submittedRequest.phoneNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                      Vehicle Model
                    </dt>
                    <dd className="mt-1 text-base text-white">{submittedRequest.vehicleModel}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                      Selected Service
                    </dt>
                    <dd className="mt-1 text-base text-white">{submittedRequest.service}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                      Preferred Date
                    </dt>
                    <dd className="tabular-nums mt-1 text-base text-white">
                      {submittedRequest.preferredDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                      Customer Location
                    </dt>
                    <dd className="mt-1 text-base text-white">{submittedRequest.location}</dd>
                  </div>
                  {submittedRequest.message.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                        Additional Message
                      </dt>
                      <dd className="mt-1 text-base text-white">{submittedRequest.message}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap gap-4">
                  <a
                    href={buildWhatsAppLink(submittedRequest)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-white bg-white px-7 py-3 text-xs tracking-[0.16em] text-[#050505] uppercase transition-colors hover:border-[#BFC0C2] hover:bg-[#BFC0C2]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Request via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap border border-white/30 px-6 py-3 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
                  >
                    Edit Request Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Customer Name */}
                  <div>
                    <label
                      htmlFor="customerName"
                      className="block text-xs tracking-[0.18em] text-[#BFC0C2] uppercase"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      required
                      value={form.customerName}
                      onChange={(e) => handleFieldChange('customerName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.customerName)}
                      className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#171717]/60 px-4 py-2.5 text-base text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                    />
                    {errors.customerName && (
                      <p className="mt-1.5 text-xs text-white/90" role="alert">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-xs tracking-[0.18em] text-[#BFC0C2] uppercase"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      value={form.phoneNumber}
                      onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                      placeholder="10-digit mobile number"
                      aria-invalid={Boolean(errors.phoneNumber)}
                      className="tabular-nums mt-2 min-h-[46px] w-full border border-white/20 bg-[#171717]/60 px-4 py-2.5 text-base text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1.5 text-xs text-white/90" role="alert">
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>

                  {/* Vehicle Model */}
                  <div>
                    <label
                      htmlFor="vehicleModel"
                      className="block text-xs tracking-[0.18em] text-[#BFC0C2] uppercase"
                    >
                      Vehicle Model *
                    </label>
                    <input
                      id="vehicleModel"
                      name="vehicleModel"
                      type="text"
                      required
                      value={form.vehicleModel}
                      onChange={(e) => handleFieldChange('vehicleModel', e.target.value)}
                      placeholder="e.g., Range Rover, Fortuner, BMW 5 Series"
                      aria-invalid={Boolean(errors.vehicleModel)}
                      className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#171717]/60 px-4 py-2.5 text-base text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                    />
                    {errors.vehicleModel && (
                      <p className="mt-1.5 text-xs text-white/90" role="alert">
                        {errors.vehicleModel}
                      </p>
                    )}
                  </div>

                  {/* Select Service */}
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-xs tracking-[0.18em] text-[#BFC0C2] uppercase"
                    >
                      Select Service *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={form.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#171717] px-4 py-2.5 text-base text-white focus:border-white focus:outline-none"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title} className="bg-[#050505] text-white">
                          {item.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-white/90" role="alert">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs tracking-[0.18em] text-[#BFC0C2] uppercase"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      required
                      min={getTodayIso()}
                      value={form.preferredDate}
                      onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className="tabular-nums mt-2 min-h-[46px] w-full border border-white/20 bg-[#171717]/60 px-4 py-2.5 text-base text-white [color-scheme:dark] focus:border-white focus:outline-none"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs text-white/90" role="alert">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  {/* Customer Location */}
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs tracking-[0.18em] text-[#BFC0C2] uppercase"
                    >
                      Customer Location *
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => handleFieldChange('location', e.target.value)}
                      placeholder="Locality / Sector in Patiala"
                      aria-invalid={Boolean(errors.location)}
                      className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#171717]/60 px-4 py-2.5 text-base text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs text-white/90" role="alert">
                        {errors.location}
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs tracking-[0.18em] text-[#BFC0C2] uppercase"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Preferred time window, parking access notes, or specific focus areas"
                    className="mt-2 w-full border border-white/20 bg-[#171717]/60 px-4 py-3 text-base text-white placeholder:text-white/35 focus:border-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap border border-white bg-white px-8 py-3 text-xs tracking-[0.18em] text-[#050505] uppercase transition-colors duration-200 hover:border-[#BFC0C2] hover:bg-[#BFC0C2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    REQUEST AN APPOINTMENT
                  </button>
                  <span className="text-xs leading-relaxed text-[#BFC0C2]">
                    No automated commitment — slot confirmed personally by our team.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
