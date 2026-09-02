export type ContactChannelType = 'email' | 'linkedin' | 'github' | 'website' | 'other';

export type ContactChannel = {
  id: string;
  type: ContactChannelType;
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

export type ContactModel = {
  heading: string;
  statement: string;
  channels: readonly ContactChannel[];
};
