let timer: ReturnType<typeof setTimeout> | undefined

export function useToast() {
  const message = useState('toast', () => '')
  function show(text: string) {
    message.value = text
    clearTimeout(timer)
    timer = setTimeout(() => { message.value = '' }, 2200)
  }
  return { message, show }
}
