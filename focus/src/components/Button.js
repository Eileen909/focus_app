import Link from 'next/link';

export default function Button({ 
  href, 
  onClick, 
  children, 
  variant = 'primary', 
  size = 'medium',
  className = '',
  ...props 
}) {
  const baseClasses = 'rounded-lg font-medium transition-opacity hover:opacity-90';
  
  const variants = {
    primary: 'text-white',
    secondary: 'border',
  };
  
  const sizes = {
    small: 'px-3 py-1 text-sm',
    medium: 'px-4 py-2 text-sm',
    large: 'px-6 py-3',
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;
  
  const style = variant === 'primary' 
    ? { backgroundColor: 'var(--color-accent)' }
    : { 
        backgroundColor: 'var(--color-surface)', 
        borderColor: 'var(--color-border)',
        color: 'var(--color-text-primary)' 
      };

  if (href) {
    return (
      <Link href={href} className={classes} style={style} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} style={style} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
