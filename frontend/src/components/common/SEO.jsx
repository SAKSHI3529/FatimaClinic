import React, { useEffect } from 'react';

export const SEO = ({ title, description }) => {
  useEffect(() => {
    const defaultTitle = "Fatima Clinic | Consultation • Treatment • Care";
    document.title = title ? `${title} | Fatima Clinic` : defaultTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        description ||
          "Fatima Clinic - Premier Dermatology, Laser & Skincare Clinic. Personalized skin, hair and laser treatments with professional doctor consultation."
      );
    }
  }, [title, description]);

  return null;
};
