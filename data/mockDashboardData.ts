export type Metric = {
  label: string;
  value: string;
  delta: string;
  description: string;
};

export type ActivityEvent = {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  badge: string;
};

export type CardPreviewData = {
  title: string;
  name: string;
  role: string;
  company: string;
  tags: string[];
  stats: {
    scanned: number;
    nfc: number;
    connections: number;
  };
};

export type NavItem = {
  label: string;
  href: string;
  active?: boolean;
};

export type PanelData = {
  category: string;
  title: string;
  description: string;
  placeholder: string;
};

export const dashboardData = {
  navigation: [
    { label: 'Overview', href: '/dashboard', active: true },
    { label: 'QR / NFC', href: '/dashboard#qr-nfc' },
    { label: 'Analytics', href: '/dashboard#analytics' },
    { label: 'Team', href: '/dashboard#team' },
    { label: 'Settings', href: '/dashboard#settings' }
  ] as NavItem[],
  metrics: [
    { label: 'Card scans', value: '18.2K', delta: '+12.6%', description: 'Interactions this week' },
    { label: 'Active shares', value: '4.3K', delta: '+8.4%', description: 'Shared connections' },
    { label: 'NFC taps', value: '2.1K', delta: '+5.2%', description: 'Card tap triggers' },
    { label: 'Revenue', value: '$14.6K', delta: '+9.1%', description: 'Estimated value' }
  ] as Metric[],
  activityFeed: [
    { id: '1', title: 'New connection added', detail: 'Maria Luna scanned the card and joined the network.', timestamp: '2m ago', badge: 'Connections' },
    { id: '2', title: 'Analytics update', detail: 'Weekly QR performance improved by 12.6%.', timestamp: '35m ago', badge: 'Analytics' },
    { id: '3', title: 'NFC campaign launched', detail: 'Targeted NFC ping sent to premium leads.', timestamp: '1h ago', badge: 'Campaign' },
    { id: '4', title: 'Team note posted', detail: 'Design team updated the card messaging.', timestamp: '3h ago', badge: 'Team' }
  ] as ActivityEvent[],
  cardPreview: {
    title: 'Smart Card Preview',
    name: 'Avery Kim',
    role: 'Head of Growth',
    company: 'CardFlow Labs',
    tags: ['NFC', 'QR Code', 'Analytics'],
    stats: {
      scanned: 18234,
      nfc: 2147,
      connections: 162
    }
  } as CardPreviewData,
  panels: [
    {
      category: 'Experience',
      title: 'QR & NFC insights',
      description: 'Track how users interact with shared cards across touchpoints.',
      placeholder: 'Design custom QR campaigns and NFC landing flows.'
    },
    {
      category: 'Analytics',
      title: 'Engagement score',
      description: 'Monitor the health of your business card ecosystem.',
      placeholder: 'Configure analytics targets and retention windows.'
    },
    {
      category: 'Management',
      title: 'Team and settings',
      description: 'Manage collaborators and card access in one place.',
      placeholder: 'Invite teammates, update permissions, and preview settings.'
    }
  ] as PanelData[]
};
