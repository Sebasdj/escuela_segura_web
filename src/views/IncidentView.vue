<template>
    <form @submit.prevent="handleSubmit">
        <CustomInput v-model:value="values.name" :error="errors['name']" label="Nombre" name="name"
            placeholder="Ingresa tu nombre" />
        <button type="submit" :disabled="isSubmitting">Enviar</button>
    </form>
</template>


<script setup lang="ts">

import CustomInput from '@/components/form/CustomInput.vue'

import { useFormHandler } from '@/composables/useFormHandler'
import { studentSchema, type StudentFormSchema } from '@/validationSchemas/studentSchema'

const { values, errors, handleSubmit, isSubmitting } = useFormHandler<StudentFormSchema>({
    schema: studentSchema,
    initialValues: {
        name: '',
        lastName: '',
        birthDate: new Date('2000-01-01'),
        state: 1,
    },
    onSubmit: async (vals) => {
        console.log('✅ enviado', vals)
    },
})
</script>
