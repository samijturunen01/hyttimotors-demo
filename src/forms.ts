/**
 * PROJECT FORM REGISTRY – Hyttimotors has one inquiry form ("huoltopyyntö") that serves service
 * requests, spare-part questions and questions about items for sale. The topic decides which
 * extra field is shown. apps-script/Site.js mirrors this spec (apps-script/site-sync.test.ts).
 *
 * Phone is required because a workshop typically calls back; email is optional to keep the form
 * short. Nothing is sent in the demo build ("Demoversio – viestiä ei lähetetty.").
 */
import type { FormSpec } from './core/forms/types'

export const INQUIRY_TOPICS = [
  { value: 'peramoottori', label: 'Perämoottorin huolto tai korjaus' },
  { value: 'moottorikelkka', label: 'Moottorikelkan huolto tai korjaus' },
  { value: 'iskunvaimennin', label: 'Iskunvaimentimen huolto' },
  { value: 'ecu', label: 'Rotax E-TEC -avaimen ohjelmointi' },
  { value: 'varaosa', label: 'Varaosa tai myytävä tuote' },
  { value: 'muu', label: 'Muu asia' },
] as const

export type InquiryTopic = (typeof INQUIRY_TOPICS)[number]['value']

const MACHINE_TOPICS: readonly string[] = ['peramoottori', 'moottorikelkka', 'iskunvaimennin', 'ecu']

export const inquiryForm: FormSpec = {
  id: 'huoltopyynto',
  fields: [
    {
      name: 'topic',
      label: 'Mitä asiasi koskee?',
      type: 'radio',
      required: true,
      options: INQUIRY_TOPICS,
      messages: { required: 'Valitse, mitä asiasi koskee.' },
    },
    {
      name: 'machine',
      label: 'Laitteen merkki, malli ja vuosimalli',
      type: 'text',
      maxLength: 120,
      showWhen: (v) => MACHINE_TOPICS.includes(v.topic ?? ''),
    },
    {
      name: 'product',
      label: 'Tuote tai osanumero',
      type: 'text',
      maxLength: 160,
      showWhen: (v) => v.topic === 'varaosa',
    },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
    {
      name: 'message',
      label: 'Viesti',
      type: 'textarea',
      required: true,
      minLength: 10,
      maxLength: 2000,
      messages: { required: 'Kerro lyhyesti, mitä koneelle pitäisi tehdä tai mitä haluat kysyä.' },
    },
  ],
}

export const forms: Record<string, FormSpec> = {
  [inquiryForm.id]: inquiryForm,
}
