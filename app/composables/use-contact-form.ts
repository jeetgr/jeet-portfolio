export interface ContactForm {
  name: string
  email: string
  message: string
}

export type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export const useContactForm = () => {
  const form = reactive<ContactForm>({
    name: '',
    email: '',
    message: '',
  })

  const status = ref<FormStatus>('idle')
  const errorMessage = ref('')

  const isValid = computed(() => {
    return (
      form.name.trim().length > 0 && form.email.includes('@') && form.message.trim().length > 10
    )
  })

  const reset = () => {
    form.name = ''
    form.email = ''
    form.message = ''
    status.value = 'idle'
    errorMessage.value = ''
  }

  const submit = async () => {
    if (!isValid.value) return

    status.value = 'loading'
    errorMessage.value = ''

    try {
      await $fetch('/api/contact', {
        method: 'POST',
        body: { ...form },
      })
      status.value = 'success'
      setTimeout(reset, 4000)
    } catch {
      status.value = 'error'
      errorMessage.value = 'Something went wrong. Please try again.'
    }
  }

  return {
    form,
    status,
    errorMessage,
    isValid,
    submit,
    reset,
  }
}
