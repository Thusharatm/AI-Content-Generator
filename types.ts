export enum Platform {
  LinkedIn = 'LinkedIn',
  Twitter = 'Twitter/X',
  Instagram = 'Instagram',
}

export enum Tone {
  Professional = 'Professional',
  Witty = 'Witty',
  Urgent = 'Urgent',
}

export enum AspectRatio {
  Square = '1:1',
  Landscape = '16:9',
  PortraitShort = '4:3',
  PortraitTall = '9:16',
  PortraitWide = '3:4',
}


export interface GeneratedContent {
  platform: Platform;
  text: string;
  imagePrompt: string;
  imageUrl: string;
  aspectRatio: AspectRatio;
}
