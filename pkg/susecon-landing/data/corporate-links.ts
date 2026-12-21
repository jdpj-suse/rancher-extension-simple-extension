export interface CorporateLink {
  id: string;
  category: 'Documentation' | 'Observability' | 'Operations' | 'Security';
  title: string;
  description: string;
  url: string;
}

export const CORPORATE_LINKS: CorporateLink[] = [
  {
    id: 'k8s-docs',
    category: 'Documentation',
    title: 'Kubernetes Docs',
    description: 'Official API reference, workloads, and kubectl guides.',
    url: 'https://kubernetes.io/docs/',
  },
  {
    id: 'rancher-docs',
    category: 'Documentation',
    title: 'Rancher Docs',
    description: 'Cluster management, RBAC, and extension SDK manuals.',
    url: 'https://ranchermanager.docs.rancher.com/',
  },
  {
    id: 'observability',
    category: 'Observability',
    title: 'SUSE Observability',
    description: 'AI Observability for VMs and containers.',
    url: 'https://www.suse.com/products/rancher/observability/',
  },
  {
    id: 'security',
    category: 'Security',
    title: 'SUSE Security',
    description: 'SUSE Security is the only fully open source, Zero Trust container security platform and AI agent enhanced.',
    url: 'https://www.suse.com/products/rancher/security/'
  },
  {
    id: 'appco',
    category: 'Security',
    title: 'Application Collection',
    description: 'A curated and trusted collection of developer and infrastructure applications built, packaged, tested and distributed by SUSE.',
    url: 'https://apps.rancher.io/',
  },
];
