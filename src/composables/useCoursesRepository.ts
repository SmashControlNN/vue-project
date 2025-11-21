import { ref } from 'vue'
import { supabase } from '@/services/supabaseClient'

// --- Типы данных (Read) ---

export interface CourseAuthor {
  id: number
  full_name: string
  avatar_url: string | null
  telegram_username: string | null
}

export interface CourseCategory {
  id: number
  name: string
  slug: string
  icon_emoji: string | null
}

export interface CourseTag {
  id: number
  name: string
  slug: string
}

export interface Lesson {
  id: number
  title: string
  order_index: number
  has_test: boolean
  is_published?: boolean // Если есть в БД
}

export interface Course {
  id: number
  title: string
  description: string | null
  image_url: string | null
  slug: string
  difficulty_level: 'beginner' | 'intermediate' | 'advanced'
  total_lessons: number
  total_enrolled: number
  average_rating: number
  is_published: boolean
  published_at: string | null
  created_at: string
  author_id: number
  category_id: number | null
  // Связи
  author?: CourseAuthor
  category?: CourseCategory
  tags?: CourseTag[]
  lessons?: Lesson[]
}

// --- Типы данных (Write) ---

export interface CoursePayload {
  title: string
  slug: string
  description?: string
  category_id?: number | null
  difficulty_level?: 'beginner' | 'intermediate' | 'advanced'
  image_url?: string
  is_published?: boolean
}

export interface CourseFilterOptions {
  search?: string
  categoryId?: number
  difficulty?: string
  limit?: number
  page?: number
  authorId?: number // Добавлено для фильтра "Мои курсы"
}

// --- Composable ---

export function useCoursesRepository() {
  const loading = ref(false)
  const error = ref<string | null>(null)

  // ==========================================
  // GETTERS (Чтение)
  // ==========================================

  const getCourses = async (options: CourseFilterOptions = {}) => {
    loading.value = true
    error.value = null

    try {
      const {
        search,
        categoryId,
        difficulty,
        authorId,
        limit = 10,
        page = 1
      } = options

      let query = supabase
        .from('courses')
        .select(`
          *,
          author:profiles(id, full_name, avatar_url),
          category:course_categories(id, name, slug)
        `, { count: 'exact' })
        .order('created_at', { ascending: false })

      // Если не указан автор, показываем только опубликованные (для каталога)
      // Если указан authorId, показываем всё (для админки преподавателя)
      if (!authorId) {
        query = query.eq('is_published', true)
      } else {
        query = query.eq('author_id', authorId)
      }

      if (search) query = query.ilike('title', `%${search}%`)
      if (categoryId) query = query.eq('category_id', categoryId)
      if (difficulty) query = query.eq('difficulty_level', difficulty)

      const from = (page - 1) * limit
      const to = from + limit - 1
      query = query.range(from, to)

      const { data, error: dbError, count } = await query

      if (dbError) throw dbError

      return { data: data as Course[], count }
    } catch (err: any) {
      error.value = err.message
      console.error('Error fetching courses:', err)
      return { data: [], count: 0 }
    } finally {
      loading.value = false
    }
  }

  const getCourseBySlug = async (slug: string) => {
    loading.value = true
    error.value = null

    try {
      const { data, error: dbError } = await supabase
        .from('courses')
        .select(`
          *,
          author:profiles(id, full_name, avatar_url, telegram_username, prof_position),
          category:course_categories(*),
          tags:course_tags(*),
          lessons(id, title, order_index, has_test, description)
        `)
        .eq('slug', slug)
        .single()

      if (dbError) throw dbError

      if (data && data.lessons) {
        data.lessons.sort((a: Lesson, b: Lesson) => a.order_index - b.order_index)
      }

      return data as Course
    } catch (err: any) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  const getCourseById = async (id: number) => {
    // Упрощенная версия для админки, чтобы получить данные для формы редактирования
    loading.value = true
    try {
      const { data, error: dbError } = await supabase
        .from('courses')
        .select(`*, tags:course_tags(id)`) // Нам нужны ID тегов для привязки
        .eq('id', id)
        .single()

      if (dbError) throw dbError
      return data
    } catch (err: any) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  const getCategories = async () => {
    const { data } = await supabase.from('course_categories').select('*').order('name')
    return data || []
  }

  const getTags = async () => {
    const { data } = await supabase.from('course_tags').select('*').order('name')
    return data || []
  }

  // ==========================================
  // ACTIONS (Редактирование)
  // ==========================================

  /**
   * Создание нового курса
   */
  const createCourse = async (payload: CoursePayload, authorId: number) => {
    loading.value = true
    error.value = null

    try {
      const { data, error: dbError } = await supabase
        .from('courses')
        .insert([
          {
            ...payload,
            author_id: authorId,
            // Если публикуем сразу, ставим дату
            published_at: payload.is_published ? new Date().toISOString() : null
          }
        ])
        .select()
        .single()

      if (dbError) throw dbError
      return data as Course
    } catch (err: any) {
      error.value = err.message
      console.error('Error creating course:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Обновление курса
   */
  const updateCourse = async (id: number, payload: CoursePayload) => {
    loading.value = true
    error.value = null

    try {
      // Убираем tags из payload, т.к. это связь M2M, обновляется отдельно
      const { tags, ...cleanPayload } = payload as any

      // Логика для published_at
      const updates: any = { ...cleanPayload, updated_at: new Date().toISOString() }

      if (payload.is_published) {
        updates.published_at = new Date().toISOString()
      } else if (payload.is_published === false) {
        updates.published_at = null
      }

      const { data, error: dbError } = await supabase
        .from('courses')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (dbError) throw dbError
      return data as Course
    } catch (err: any) {
      error.value = err.message
      console.error('Error updating course:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * Удаление курса
   */
  const deleteCourse = async (id: number) => {
    loading.value = true
    error.value = null
    try {
      // Сначала удаляем связи M2M с тегами (если каскад не настроен в БД)
      await supabase.from('course_has_tags').delete().eq('course_id', id)

      // Удаляем сам курс
      // Примечание: В БД должны быть настроены Cascade Delete для enrollments/lessons/ratings,
      // иначе база выдаст ошибку foreign key constraint.
      const { error: dbError } = await supabase
        .from('courses')
        .delete()
        .eq('id', id)

      if (dbError) throw dbError
      return true
    } catch (err: any) {
      error.value = err.message
      console.error('Error deleting course:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  /**
   * Обновление тегов курса (Many-to-Many)
   * Удаляет старые связи и создает новые
   */
  const updateCourseTags = async (courseId: number, tagIds: number[]) => {
    try {
      // 1. Удаляем старые связи
      const { error: deleteError } = await supabase
        .from('course_has_tags')
        .delete()
        .eq('course_id', courseId)

      if (deleteError) throw deleteError

      if (tagIds.length === 0) return true

      // 2. Подготавливаем новые
      const inserts = tagIds.map(tagId => ({
        course_id: courseId,
        tag_id: tagId
      }))

      // 3. Вставляем
      const { error: insertError } = await supabase
        .from('course_has_tags')
        .insert(inserts)

      if (insertError) throw insertError

      return true
    } catch (err: any) {
      console.error('Error updating tags:', err)
      error.value = "Ошибка при обновлении тегов"
      return false
    }
  }

  /**
   * Загрузка обложки курса (Storage)
   */
  const uploadCourseImage = async (file: File) => {
    loading.value = true
    try {
      // Генерируем уникальное имя
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `covers/${fileName}`

      // Предполагается, что бакет называется 'public_assets' или 'courses'
      // Замените 'course-images' на название вашего бакета в Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('course-images')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      // Получаем публичную ссылку
      const { data } = supabase.storage
        .from('course-images')
        .getPublicUrl(filePath)

      return data.publicUrl
    } catch (err: any) {
      error.value = err.message
      console.error('Upload error:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    // Getters
    getCourses,
    getCourseBySlug,
    getCourseById,
    getCategories,
    getTags,
    // Actions
    createCourse,
    updateCourse,
    deleteCourse,
    updateCourseTags,
    uploadCourseImage
  }
}