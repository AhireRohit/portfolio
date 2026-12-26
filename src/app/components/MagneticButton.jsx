export default function MagneticButton({
  as = 'button',
  children,
  className = '',
  ...props
}) {
  const Tag = as;
  return (
    <Tag className={`action-btn ${className}`} {...props}>
      {children}
    </Tag>
  );
}
