// The four TikTok videos shown under the hero. Each card shows a still; the TikTok player
// only loads once someone taps it, so the page stays light.
import type { ImageMetadata } from 'astro';
import cover1 from '../assets/tiktok/7687688096791547158.jpg';
import cover2 from '../assets/tiktok/7398523318531296545.jpg';
import cover3 from '../assets/tiktok/7653101544740556054.jpg';
import cover4 from '../assets/tiktok/7493505412986080534.jpg';

export interface TikTokVideo {
  /** TikTok video ID: the number at the end of the video's share link. */
  id: string;
  /** Read by screen readers on the play button. */
  label: string;
  poster: ImageMetadata;
  /** CSS object-position for the still, so the interesting part stays in frame. */
  posterPosition: string;
}

// Covers are screenshots from each video, cropped to 9:16 (TikTok's oEmbed no longer gives them).
export const tiktokVideos: TikTokVideo[] = [
  {
    id: '7687688096791547158',
    label: 'TikTok video 1',
    poster: cover1,
    posterPosition: 'center',
  },
  {
    id: '7398523318531296545',
    label: 'TikTok video 2',
    poster: cover2,
    posterPosition: 'center',
  },
  {
    id: '7653101544740556054',
    label: 'TikTok video 3',
    poster: cover3,
    posterPosition: 'center',
  },
  {
    id: '7493505412986080534',
    label: 'TikTok video 4',
    poster: cover4,
    posterPosition: 'center',
  },
];
