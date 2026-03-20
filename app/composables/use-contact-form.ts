import { ContactInputSchema } from '~~/server/schemas/contact'

export type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export const useContactForm = () => {
  const { $client } = useNuxtApp()

  const validationSchema = toTypedSchema(ContactInputSchema)

  const { handleSubmit, resetForm, isSubmitting, errors, defineField } =
    useForm({
      validationSchema,
      initialValues: {
        name: '',
        email: '',
        message: '',
      },
    })

  const [name, nameAttrs] = defineField('name')
  const [email, emailAttrs] = defineField('email')
  const [message, messageAttrs] = defineField('message')

  const status = ref<FormStatus>('idle')
  const errorMessage = ref('')

  const submit = handleSubmit(async (values) => {
    status.value = 'loading'
    errorMessage.value = ''

    try {
      const result = await $client.contact.submit(values)

      if (result.success) {
        status.value = 'success'
        setTimeout(() => {
          resetForm()
          status.value = 'idle'
        }, 4000)
      }
    } catch {
      status.value = 'error'
      errorMessage.value = 'Something went wrong. Please try again.'
    }
  })

  return {
    // field values
    name,
    nameAttrs,
    email,
    emailAttrs,
    message,
    messageAttrs,
    // state
    errors,
    status,
    errorMessage,
    isSubmitting,
    // actions
    submit,
  }
}
