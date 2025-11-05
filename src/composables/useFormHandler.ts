import { reactive, ref, watch } from "vue"
import type { AnyObjectSchema } from "yup"

interface UseFormHandlerOptions<T extends Record<string, unknown>> {
  schema: AnyObjectSchema
  initialValues: T
  onSubmit: (values: T) => Promise<void> | void
}

export function useFormHandler<T extends Record<string, unknown>>({
  schema,
  initialValues,
  onSubmit,
}: UseFormHandlerOptions<T>) {
  const values = reactive({ ...initialValues }) as T
  const errors = reactive<Record<string, string | null>>({})

  // Inicializamos las keys de error
  for (const key of Object.keys(initialValues)) {
    errors[key] = null
  }

  const isSubmitting = ref(false)

  const validateField = async (field: string): Promise<void> => {
    try {
      await schema.validateAt(field, values)
      errors[field] = null
    } catch (err) {
      if (err instanceof Error) errors[field] = err.message
    }
  }

  const validateAll = async (): Promise<boolean> => {
    try {
      await schema.validate(values, { abortEarly: false })
      for (const key in errors) errors[key] = null
      return true
    } catch (err: unknown) {
      for (const key in errors) errors[key] = null
      if (err instanceof Error && "inner" in err && Array.isArray(err.inner)) {
        const innerErrors = err.inner
        for (const e of innerErrors) {
          if (e.path) errors[e.path] = e.message
        }
      }
      return false
    }
  }

  watch(
    () => ({ ...values }),
    (newVal, oldVal) => {
      console.log("Values changed:", newVal)
      for (const key in newVal) {
        if (newVal[key] !== oldVal?.[key]) {
          validateField(key)
        }
      }
    },
    { deep: true }
  )

  const handleSubmit = async (): Promise<void> => {
    isSubmitting.value = true
    const valid = await validateAll()
    if (valid) await onSubmit(values)
    isSubmitting.value = false
  }

  const reset = (): void => {
    for (const key in initialValues) {
      values[key] = initialValues[key]
      errors[key] = null
    }
  }

  return {
    values,
    errors,
    isSubmitting,
    handleSubmit,
    reset,
  }
}
