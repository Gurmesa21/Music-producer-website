# Web3Forms Enquiry Integration

Official API reference: https://docs.web3forms.com/getting-started/api-reference
React example: https://docs.web3forms.com/how-to-guides/js-frameworks/react-js/simple-react-contact-form

- Endpoint: `https://api.web3forms.com/submit`
- Method: `POST`
- Use browser-side `fetch()` with a `FormData` body, as recommended in the Web3Forms React example. Append `access_key` from `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
- Include name, email, optional phone, requested service, artist/project, genre, preferred date, optional budget, message and privacy consent.
- Add the hidden `botcheck` honeypot field; follow Web3Forms' documented hidden-field pattern.
- Disable submit while a request is in flight. Check the parsed response's `success` field before showing a success message.
- On failure, preserve entered values and offer a mailto/contact fallback.
- Never claim delivery when the key is absent or the API reports an error.
- Verify real delivery with a test submission after the client configures the access key and recipient email in Web3Forms.
