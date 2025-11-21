// composables/useLessonsRepository.ts
import { ref } from 'vue'
import { supabase } from '@/services/supabaseClient'

export interface LessonBlock {
  id?: number
  lesson_id?: number
  type: 'text' | 'heading' | 'quote' | 'warning' | 'info' | 'image' | 'video' | 'code'
  content: string | null
  media_url: string | null
  order_index: number
}

export interface LessonPayload {
  course_id: number
  title: string
  description?: string
  order_index: number
  has_test?: boolean
}

export interface Lesson extends LessonPayload {
  id: number
  total_views: number
  created_at: string
  updated_at: string
  blocks?: LessonBlock[]
}

export function useLessonsRepository() {
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Получить уроки курса
  const getLessonsByCourse = async (courseId: number) => {
    loading.value = true
    try {
      const { data, error: dbError } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_id', courseId)
        .order('order_index')

      if (dbError) throw dbError
      return data as Lesson[]
    } catch (err: any) {
      error.value = err.message
      return []
    } finally {
      loading.value = false
    }
  }

  // Получить урок с блоками
  const getLessonById = async (id: number) => {
    loading.value = true
    try {
      const { data, error: dbError } = await supabase
        .from('lessons')
        .select(`
          *,
          blocks:lesson_blocks(*)
        `)
        .eq('id', id)
        .single()

      if (dbError) throw dbError
      
      // Сортируем блоки
      if (data.blocks) {
        data.blocks.sort((a: LessonBlock, b: LessonBlock) => 
          a.order_index - b.order_index
        )
      }

      return data as Lesson
    } catch (err: any) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  // Создать урок
  const createLesson = async (payload: LessonPayload) => {
    loading.value = true
    try {
      const { data, error: dbError } = await supabase
        .from('lessons')
        .insert([payload])
        .select()
        .single()

      if (dbError) throw dbError

      // Обновляем счетчик уроков в курсе
      await supabase.rpc('increment_course_lessons', { 
        course_id: payload.course_id 
      })

      return data as Lesson
    } catch (err: any) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  // Обновить урок
  const updateLesson = async (id: number, payload: Partial<LessonPayload>) => {
    loading.value = true
    try {
      const { data, error: dbError } = await supabase
        .from('lessons')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()

      if (dbError) throw dbError
      return data as Lesson
    } catch (err: any) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  // Удалить урок
  const deleteLesson = async (id: number) => {
    loading.value = true
    try {
      // Сначала удаляем блоки
      await supabase.from('lesson_blocks').delete().eq('lesson_id', id)

      const { error: dbError } = await supabase
        .from('lessons')
        .delete()
        .eq('id', id)

      if (dbError) throw dbError
      return true
    } catch (err: any) {
      error.value = err.message
      return false
    } finally {
      loading.value = false
    }
  }

  // Сохранить блоки урока
  const saveLessonBlocks = async (lessonId: number, blocks: LessonBlock[]) => {
    try {
      // Удаляем старые блоки
      await supabase.from('lesson_blocks').delete().eq('lesson_id', lessonId)

      if (blocks.length === 0) return true

      // Добавляем lesson_id ко всем блокам
      const blocksToInsert = blocks.map(block => ({
        ...block,
        lesson_id: lessonId
      }))

      const { error: dbError } = await supabase
        .from('lesson_blocks')
        .insert(blocksToInsert)

      if (dbError) throw dbError
      return true
    } catch (err: any) {
      error.value = err.message
      return false
    }
  }

  return {
    loading,
    error,
    getLessonsByCourse,
    getLessonById,
    createLesson,
    updateLesson,
    deleteLesson,
    saveLessonBlocks
  }
}
