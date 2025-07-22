declare module 'amp-story' {
  export interface AmpStory {
    standalone: boolean;
    title: string;
    publisher: string;
    'publisher-logo-src': string;
    'poster-portrait-src': string;
  }

  export interface AmpStoryPage {
    id: string;
    'amp-story-grid-layer': AmpStoryGridLayer[];
  }

  export interface AmpStoryGridLayer {
    template: string;
    children: React.ReactNode;
  }

  export interface AmpImg {
    src: string;
    width: number;
    height: number;
    layout: string;
    alt: string;
  }
}