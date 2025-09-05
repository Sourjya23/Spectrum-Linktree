// Simple utility function for class names (similar to shadcn's cn)
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
