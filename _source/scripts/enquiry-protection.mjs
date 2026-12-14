// FormSubmit silently discards populated _honey traps and submissions matching
// _blacklist phrases. Replace its slow interactive reCAPTCHA with these filters.
// Keep the list narrow to avoid rejecting genuine procurement enquiries.
const blockedPhrases = [
  'buy backlinks',
  'guaranteed first page of google',
  'guaranteed google ranking',
  'casino welcome bonus',
  'crypto trading signals',
  'forex trading signals',
  'buy viagra online',
  'adult webcam'
];

export const enquiryProtection = (label) => `<input type="hidden" name="_captcha" value="false"><input type="hidden" name="_blacklist" value="${blockedPhrases.join(', ')}"><div class="enquiry-trap" aria-hidden="true"><label for="enquiry-trap">${label}</label><input id="enquiry-trap" type="text" name="_honey" tabindex="-1" autocomplete="off" value=""></div>`;
