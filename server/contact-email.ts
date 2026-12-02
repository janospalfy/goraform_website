import type { ContactPayload } from './contact-validation.js';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return character;
    }
  });
}

export function createContactEmail(contact: ContactPayload) {
  const text = [
    'Új kapcsolatfelvétel a Goraform weboldaláról',
    '',
    `Név: ${contact.name}`,
    `Cégnév: ${contact.company}`,
    `E-mail: ${contact.email}`,
    '',
    'Üzenet:',
    contact.message,
    '',
    'Az adatkezelési hozzájárulást a beküldő megadta.',
  ].join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;color:#0e4243;line-height:1.5">
      <h1 style="font-size:20px">Új kapcsolatfelvétel</h1>
      <p>Üzenet érkezett a Goraform weboldaláról.</p>
      <p>
        <strong>Név:</strong> ${escapeHtml(contact.name)}<br>
        <strong>Cégnév:</strong> ${escapeHtml(contact.company)}<br>
        <strong>E-mail:</strong> ${escapeHtml(contact.email)}
      </p>
      <p><strong>Üzenet:</strong><br>${escapeHtml(contact.message).replace(/\r\n|\r|\n/g, '<br>')}</p>
      <p>Az adatkezelési hozzájárulást a beküldő megadta.</p>
    </div>
  `;

  return { subject: 'Új Goraform kapcsolatfelvétel', text, html };
}
