/**
 * Generates a URL-friendly slug from a string.
 * @param text The text to slugify
 * @returns A slugified string
 */
export function slugify(text: string): string {
  if (!text) return "";
  
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")           // Replace spaces with -
    .replace(/[^\w-]+/g, "")         // Remove all non-word chars
    .replace(/--+/g, "-")            // Replace multiple - with single -
    .replace(/^-+/, "")              // Trim - from start of text
    .replace(/-+$/, "");             // Trim - from end of text
}

/**
 * Generates a unique-ish slug by appending the current year.
 * @param title The job/post title
 * @returns A slug with year appended
 */
export function generateSlug(title: string): string {
  if (!title) return "";
  const baseSlug = slugify(title);
  const year = new Date().getFullYear();
  return `${baseSlug}-${year}`;
}
