// composables/useCourseForm.ts
import { ref, computed } from 'vue'
import type { CoursePayload } from '@/composables/useCoursesRepository'

export function useCourseForm(initialData?: Partial<CoursePayload>) {
  const form = ref<CoursePayload>({
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    description: initialData?.description || '',
    category_id: initialData?.category_id || null,
    difficulty_level: initialData?.difficulty_level || 'beginner',
    image_url: initialData?.image_url || '',
    is_published: initialData?.is_published || false
  })

  const errors = ref<Record<string, string>>({})

  const validate = () => {
    errors.value = {}

    if (!form.value.title.trim()) {
      errors.value.title = 'Название обязательно'
    }

    if (!form.value.slug.trim()) {
      errors.value.slug = 'Slug обязателен'
    } else if (!/^[a-z0-9-]+$/.test(form.value.slug)) {
      errors.value.slug = 'Slug может содержать только a-z, 0-9 и дефис'
    }

    return Object.keys(errors.value).length === 0
  }

  const resetForm = () => {
    form.value = {
      title: '',
      slug: '',
      description: '',
      category_id: null,
      difficulty_level: 'beginner',
      image_url: '',
      is_published: false
    }
    errors.value = {}
  }

  const isValid = computed(() => {
    return form.value.title.trim() !== '' && form.value.slug.trim() !== ''
  })

  return {
    form,
    errors,
    validate,
    resetForm,
    isValid
  }
}
