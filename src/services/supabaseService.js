import { supabase } from './supabaseClient'

// Получить все курсы
export async function getCourses() {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select()
      .order('id', { ascending: true })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Ошибка при загрузке курсов:', error)
    return []
  }
}

// Получить курс по ID
export async function getCourseById(courseId) {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select()
      .eq('id', courseId)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error(`Ошибка при загрузке курса ${courseId}:`, error)
    return null
  }
}

// Получить все уроки для курса
export async function getLessonsByCourse(courseId) {
  try {
    const { data, error } = await supabase
      .from('lessons')
      .select()
      .eq('course_id', courseId)
      .order('order_index', { ascending: true }) // Изменено с position на order_index

    if (error) throw error
    return data || []
  } catch (error) {
    console.error(`Ошибка при загрузке уроков для курса ${courseId}:`, error)
    return []
  }
}

// Получить урок по ID
export async function getLessonById(lessonId) {
  try {
    const { data, error } = await supabase
      .from('lessons')
      .select()
      .eq('id', lessonId)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error(`Ошибка при загрузке урока ${lessonId}:`, error)
    return null
  }
}

// Получить блоки контента для урока
export async function getLessonBlocks(lessonId) {
  try {
    const { data, error } = await supabase
      .from('lesson_blocks')
      .select()
      .eq('lesson_id', lessonId)
      .order('order_index', { ascending: true }) // Изменено с position на order_index

    if (error) throw error
    return data || []
  } catch (error) {
    console.error(`Ошибка при загрузке блоков урока ${lessonId}:`, error)
    return []
  }
}

// Получить соседние уроки (предыдущий и следующий)
export async function getAdjacentLessons(courseId, currentLessonOrderIndex) {
  try {
    const { data, error } = await supabase
      .from('lessons')
      .select('id, order_index')
      .eq('course_id', courseId)
      .or(`order_index.lt.${currentLessonOrderIndex},order_index.gt.${currentLessonOrderIndex}`)
      .order('order_index', { ascending: true })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Ошибка при загрузке соседних уроков:', error)
    return []
  }
}

// Получить прогресс пользователя по курсу
export async function getUserCourseProgress(profileId, courseId) {
  try {
    const { data, error } = await supabase
      .from('course_progress')
      .select()
      .eq('profile_id', profileId)
      .eq('course_id', courseId)
      .single()

    if (error && error.code !== 'PGRST116') throw error
    return data || null
  } catch (error) {
    console.error('Ошибка при загрузке прогресса пользователя:', error)
    return null
  }
}

// Обновить прогресс пользователя
export async function updateUserProgress(profileId, courseId, completedLessons) {
  try {
    const { data, error } = await supabase
      .from('course_progress')
      .upsert(
        {
          profile_id: profileId,
          course_id: courseId,
          completed_lessons: completedLessons,
          progress_percent: 0,
          updated_at: new Date().toISOString()
        },
        { onConflict: ['profile_id', 'course_id'] }
      )
      .select()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Ошибка при обновлении прогресса:', error)
    return null
  }
}

// Записать активность пользователя
export async function logUserActivity(profileId, lessonId, action, metadata = {}) {
  try {
    const { data, error } = await supabase
      .from('user_activity')
      .insert({
        profile_id: profileId,
        lesson_id: lessonId,
        action,
        metadata,
        created_at: new Date().toISOString()
      })

    if (error) throw error
    return data
  } catch (error) {
    console.error('Ошибка при логировании активности:', error)
    return null
  }
}
