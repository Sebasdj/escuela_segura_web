import type { AnyObjectSchema } from "yup"

// src/components/form/form.ts
export interface SubmitConfig<T extends Record<string, unknown>> {
  label: string
  onSubmit: (values: T) => Promise<void> | void
  twOptions?: string
}

interface FormConfig<T extends Record<string, unknown>> {
  schema: AnyObjectSchema
  data: T
  errors: Record<string, string[]>
  submitLabel: string
  onSubmit: (values: T) => Promise<void> | void
  twOptions?: string
}
