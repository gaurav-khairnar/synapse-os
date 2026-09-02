import type { ContactModel } from './contact.types';

export const contactModel: ContactModel = {
  heading: 'Contact',
  statement: 'Vishakha Sarode is open to internship and engineering conversations.',
  channels: [
    {
      id: 'email',
      type: 'email',
      label: 'sarodevishakha47@gmail.com',
      href: 'mailto:sarodevishakha47@gmail.com',
      description: 'Email',
    },
    {
      id: 'linkedin',
      type: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vishakha-sarode-405443354',
      description: 'Professional profile',
      external: true,
    },
  ],
};
