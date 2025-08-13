import React from "react";

interface ServiceCardProps {
  as?: React.ElementType;
  href?: string;
  target?: string;
  onClick?: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
  actionText: string;
  children?: React.ReactNode;
  className?: string;
  'data-testid'?: string;
}

export default function ServiceCard({ 
  as: Component = 'div',
  icon, 
  title, 
  description, 
  actionText,
  className = "",
  ...props 
}: ServiceCardProps) {
  return (
    <Component
      className={`card block bg-brand-white rounded-xl shadow-md overflow-hidden group text-left ${className}`}
      {...props}
    >
      <div className="p-6 flex flex-col h-full">
        <div>
          <div className="flex items-center gap-3">
            {icon}
            <h2 className="text-xl font-bold text-brand-black">{title}</h2>
          </div>
          <p className="mt-2 text-brand-black/70">{description}</p>
        </div>
        <div className="mt-auto pt-4">
          <span className="font-semibold card-action-text">{actionText}</span>
        </div>
      </div>
    </Component>
  );
}
