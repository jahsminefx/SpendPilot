import { useEffect } from 'react';

export const SEO = ({ title, description }) => {
  const defaultDesc =
    'SpendPilot is the complete SME Financial Operations Platform for expense tracking, budgeting, double-entry accounting, invoicing, payroll, and cash flow analytics.';

  useEffect(() => {
    document.title = `${title} | SpendPilot - FinOps & Financial Management Platform`;

    let metaDescription = document.querySelector("meta[name='description']");
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description || defaultDesc);
  }, [title, description]);

  return null;
};
