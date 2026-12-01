import { ArrowRight } from 'lucide-react'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FormValues } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { PhoneLink } from '../core/media/links'
import { company } from '../data/company'
import { inquiryForm } from '../forms'

const errorClass = 'mt-2 text-sm font-semibold text-ignition-deep'

function Label({ form, name, optional, hint }: { form: FormController; name: string; optional?: boolean; hint?: string }) {
  const field = form.spec.fields.find((f) => f.name === name)!
  return (
    <label htmlFor={form.ids[name]} className="block font-semibold">
      {field.label}
      {optional ? <span className="ml-1.5 font-normal text-ink-soft">(valinnainen)</span> : <span aria-hidden="true" className="ml-0.5 text-ignition">*</span>}
      {hint && <span className="mt-0.5 block text-sm font-normal text-ink-soft">{hint}</span>}
    </label>
  )
}

/**
 * Hyttimotors inquiry form ("huoltopyyntö"). The topic shows the one extra field that helps the
 * workshop answer: machine details for service topics, product / part number for spare parts.
 * Delivery goes through the build's transport (demo: nothing is sent or stored).
 */
export function InquiryForm({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(inquiryForm, { initialValues })
  const topic = inquiryForm.fields[0]

  return (
    <form {...form.formProps} className="space-y-7" aria-labelledby="huoltopyynto-otsikko">
      <ErrorSummary
        form={form}
        heading="Tarkista nämä kohdat:"
        className="border-l-4 border-ignition bg-white p-5 [&_a]:font-semibold [&_a]:underline [&_li]:mt-1 [&_p]:font-bold [&_ul]:mt-2"
      />
      <p className="text-sm text-ink-soft">
        Tähdellä <span className="text-ignition">*</span> merkityt kentät ovat pakollisia.
      </p>

      <fieldset>
        <legend className="font-semibold">
          {topic.label}
          <span aria-hidden="true" className="ml-0.5 text-ignition">
            *
          </span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {topic.options!.map((o) => (
            <label key={o.value} className="topic-option relative block cursor-pointer">
              <input {...form.option('topic', o.value)} />
              <span className="flex min-h-12 items-center gap-3 rounded-[2px] border-[1.5px] border-[#8b8d92] bg-white px-4 py-3 text-[0.98rem] font-semibold leading-snug">
                <span aria-hidden="true" className="topic-dot size-4 shrink-0 rounded-full border-2 border-[#8b8d92] bg-white" />
                {o.label}
              </span>
            </label>
          ))}
        </div>
        <FieldError form={form} name="topic" className={errorClass} />
      </fieldset>

      {form.isVisible('machine') && (
        <div>
          <Label form={form} name="machine" optional hint="Esim. Yamaha F80BET 2006 tai Ski-Doo MXZ 600 E-TEC 2014. Sarjanumero auttaa, jos se on käsillä." />
          <input {...form.input('machine')} className="field mt-2" />
          <FieldError form={form} name="machine" className={errorClass} />
        </div>
      )}

      {form.isVisible('product') && (
        <div>
          <Label form={form} name="product" optional hint="Osanumero tai tuotteen nimi – tai laitteen merkki, malli ja vuosimalli." />
          <input {...form.input('product')} className="field mt-2" />
          <FieldError form={form} name="product" className={errorClass} />
        </div>
      )}

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label form={form} name="name" />
          <input {...form.input('name')} className="field mt-2" />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="phone" />
          <input {...form.input('phone')} inputMode="tel" className="field mt-2" />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
      </div>

      <div>
        <Label form={form} name="email" optional />
        <input {...form.input('email')} inputMode="email" className="field mt-2" />
        <FieldError form={form} name="email" className={errorClass} />
      </div>

      <div>
        <Label form={form} name="message" hint="Mitä koneelle pitäisi tehdä, miten vika ilmenee tai mitä haluat kysyä." />
        <textarea {...form.input('message')} rows={5} className="field mt-2 resize-y" />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <Honeypot form={form} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button {...form.submitProps} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-56">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä huoltopyyntö'}
          {!form.isSubmitting && <ArrowRight aria-hidden="true" className="btn-arrow size-5" strokeWidth={2.4} />}
        </button>
        <p className="text-sm text-ink-soft">
          Kiireellinen asia? Soita{' '}
          <PhoneLink phone={company.phone} location="form" className="mono tabular font-medium text-ink underline underline-offset-4" />
        </p>
      </div>

      <FormStatusMessage
        form={form}
        className="empty:border-0 empty:p-0 border-l-4 border-ink bg-white p-5 font-semibold data-[form-status=error]:border-ignition data-[form-status=success]:border-[#1f7a3a]"
      />
    </form>
  )
}
