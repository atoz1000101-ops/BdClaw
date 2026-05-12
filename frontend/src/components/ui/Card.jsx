import { cn } from '../../utils/cn';

export default function Card({
  children,
  className,
  hover = true,
  ...props
}) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700',
        hover && 'transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-gray-900/50 hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
