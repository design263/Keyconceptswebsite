import { showInfoModal } from '@/components/info-modal'

export const shareContent = async (title, text, url) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title,
          text,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        showInfoModal('Link copied to clipboard', {
          title: 'Link copied',
          variant: 'success',
        });
      }
    } catch (error) {
      console.warn('Error sharing:', error);
    }
  };