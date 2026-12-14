# Victory Global Materials

Static website at https://victoryglobalmaterials.com, published by the existing GitHub Pages deployment from `main` and the repository root.

The site introduces Victory as a China-registered independent trading company and distributor of LESSO Vietnam, with Vietnam and Ho Chi Minh City as the primary market. Malaysia and Singapore remain secondary markets. The existing ten English product pages are retained; Vietnamese pages include five priority product guides, a market guide, a LESSO distribution page and four procurement articles. Specifications are catalogue references and are confirmed for each enquiry.

WhatsApp: +65 8525 9379. Telephone and WeChat: +86 18664333510.

## Maintenance

Edit the shared catalogue and homepage translations in `_source/data`, layout in `_source/src`, rendering in `_source/scripts`, and public styles/behavior in `assets`. Build with Node.js (built-in modules only):

```text
npm run build
npm run check
```

The optional check uses Python and BeautifulSoup. It checks public pages, internal links, metadata, schema, indexing and production configuration without sending enquiries. For HTTP checks, run the checker with `--base` against the published origin.

GitHub Pages excludes `_source` and maintenance files through `_config.yml`. Local beta review notes, internal business planning and test screenshots are not included in the production release.

Both enquiry forms use FormSubmit with recipient `victoryglobalmaterials@gmail.com` and redirect to the custom-domain thank-you page. A new recipient may need first-submission email confirmation from FormSubmit before delivery is active. The existing analytics property is initialized only on the production domain; events record contact clicks, form submission and confirmation page visits without sending form data. The thank-you page remains noindex; indexable pages are included in the sitemap. Reciprocal hreflang links connect the English and Vietnamese equivalents.

Victory's LESSO Vietnam distributor relationship is owner-confirmed. Do not infer exclusive rights, product-specific authorizations, prices, stock, certification or completed project track records. Confirm the actual product documentation and commercial route for each enquiry.

### Enquiry spam protection

Both forms share a visually hidden, non-focusable `_honey` text field. The browser blocks submissions that fill this field; FormSubmit independently discards submissions with a populated honeypot. The slow interactive reCAPTCHA is disabled using FormSubmit's supported `_captcha=false` setting and replaced with a narrowly scoped, shared `_blacklist` of common spam phrases evaluated by FormSubmit. The recipient and thank-you redirect are unchanged, and required fields and email-format validation remain in place. This is a low-friction filter, not a guarantee against bots: sophisticated senders may skip the honeypot or evade content filters. Review spam and legitimate enquiries periodically, and avoid adding generic procurement words to the blocklist. See [FormSubmit documentation](https://formsubmit.co/documentation).
