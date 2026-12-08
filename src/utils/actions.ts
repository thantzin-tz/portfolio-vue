/**
 * Trigger browser download of the static CV PDF.
 */
export function downloadCV(): void {
  const link = document.createElement('a');
  link.href = '/cv/Thant-Zin-Lin-CV.pdf';
  link.download = 'Thant-Zin-Lin-CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Copy text to the clipboard using the async Clipboard API with a textarea fallback.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand fallback when Clipboard API is blocked.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
