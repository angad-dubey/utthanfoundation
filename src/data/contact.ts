export const contactEmail = 'hello.utthanfoundation@gmail.com';

export const emailBody = (message: string, messagePrompt: string) => [
  'Hello Utthan Foundation,',
  '',
  `Website enquiry: ${message}`,
  '',
  'NAME: [ENTER YOUR NAME]',
  'PHONE / WHATSAPP: [ENTER YOUR NUMBER]',
  `MESSAGE: [${messagePrompt}]`,
  '',
  'Thank you.',
].join('\n');

export const gmailComposeHref = (subject: string, body: string) =>
  `https://mail.google.com/mail/u/0/?${new URLSearchParams({
    tf: 'cm',
    to: contactEmail,
    su: subject,
    body,
  })}`;

export const generalContactHref = gmailComposeHref(
  'Website enquiry | Utthan Foundation',
  emailBody('I would like to connect and explore your work.', 'WRITE YOUR MESSAGE'),
);
