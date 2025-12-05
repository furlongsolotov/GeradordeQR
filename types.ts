export enum QRType {
  URL = 'URL',
  TEXT = 'TEXT',
  WIFI = 'WIFI',
  EMAIL = 'EMAIL',
  WHATSAPP = 'WHATSAPP',
  INSTAGRAM = 'INSTAGRAM',
  FACEBOOK = 'FACEBOOK',
  TIKTOK = 'TIKTOK',
  TWITTER = 'TWITTER',
  YOUTUBE = 'YOUTUBE'
}

export interface QRData {
  url: string;
  text: string;
  // Wifi
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
  // Email
  email: string;
  subject: string;
  body: string;
  // Social & WhatsApp
  socialUsername: string; // Used for Insta, FB, TikTok, Twitter, YT
  whatsappPhone: string;
  whatsappMessage: string;
}

export interface QRCodeSettings {
  bgColor: string;
  fgColor: string;
  size: number;
  level: 'L' | 'M' | 'Q' | 'H';
  includeImage: boolean;
}

export interface AIResponseEmail {
  subject: string;
  body: string;
}