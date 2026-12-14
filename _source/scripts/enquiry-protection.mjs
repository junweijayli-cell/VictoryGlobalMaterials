// FormSubmit discards submissions when its _honey field has a value.
// Keep the text field out of the visual layout and keyboard navigation, but
// present in the form so simple automated form fillers can encounter it.
// Do not disable FormSubmit's default reCAPTCHA screening.
export const enquiryProtection = (label) => `<div class="enquiry-trap" aria-hidden="true"><label for="enquiry-trap">${label}</label><input id="enquiry-trap" type="text" name="_honey" tabindex="-1" autocomplete="off" value=""></div>`;
