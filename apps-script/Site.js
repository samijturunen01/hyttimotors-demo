/**
 * Site-specific settings for the contact form backend (Code.js) – Hyttimotors.
 * Nothing secret here: RECAPTCHA_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Mirrors the frontend form "huoltopyynto" (src/forms.ts). The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from the frontend spec.
 * NOT ACTIVE: the demo never sends anything. Configure only after the customer approves production.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'huoltopyynto',
  name: 'Hyttimotors',
  senderName: 'Hyttimotors – verkkosivujen huoltopyyntö',
  subjectPrefix: 'Uusi huoltopyyntö verkkosivuilta',
  /** Must match site.config.ts → forms.recaptchaAction. */
  recaptchaAction: 'contact',
  minScore: 0.5,
  /**
   * Hostnames a reCAPTCHA token may come from (subdomains included). Add the production domain
   * (e.g. hyttimotors.com) when the customer approves production. Never deploy an empty list.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (logo red). */
  accentColor: '#BF1400',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * Conditional fields (machine, product) are optional on the server.
   */
  fields: [
    {
      key: 'topic',
      label: 'Aihe',
      required: true,
      max: 200,
      options: {
        peramoottori: 'Perämoottorin huolto tai korjaus',
        moottorikelkka: 'Moottorikelkan huolto tai korjaus',
        iskunvaimennin: 'Iskunvaimentimen huolto',
        ecu: 'Rotax E-TEC -avaimen ohjelmointi',
        varaosa: 'Varaosa tai myytävä tuote',
        muu: 'Muu asia',
      },
    },
    { key: 'machine', label: 'Laite (merkki, malli, vuosimalli)', max: 120 },
    { key: 'product', label: 'Tuote tai osanumero', max: 160 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
    { key: 'message', label: 'Viesti', required: true, min: 10, max: 2000, type: 'long' },
  ],
}
