export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // The Clipboard API is missing on plain http (e.g. a phone on the local network) and in old browsers.
    const previous = document.activeElement as HTMLElement | null
    const area = document.createElement('textarea')
    area.value = text
    area.readOnly = true
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'
    document.body.append(area)
    area.focus({ preventScroll: true })
    area.setSelectionRange(0, text.length)
    const copied = document.execCommand('copy')
    area.remove()
    previous?.focus({ preventScroll: true })
    return copied
  }
}
