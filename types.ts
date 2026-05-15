export interface Page {
  id: string;
  title: string;
  content: string;
}

export interface DocumentSettings {
  paperType: string;
  paperSize: string;
  borderStyle: string;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
}

export type PaperType = {
  id: string;
  name: string;
  className: string;
  preview: string;
};

export type PaperSize = {
  id: string;
  name: string;
  width: number;
  height: number;
  description: string;
};

export type BorderStyleOption = {
  id: string;
  name: string;
  className: string;
};

export type FontOption = {
  id: string;
  name: string;
  family: string;
  category: string;
  preview: string;
};

export interface SiteSettings {
  siteName: string;
  siteSubtitle: string;
  logoUrl: string;
  primaryColor: string;
  uiFontSize: 'small' | 'medium' | 'large';
  features: SiteFeature[];
  announcement: string;
  showAnnouncement: boolean;
}

export interface SiteFeature {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  icon: string;
}
