import { ref } from 'vue'
import { supabase } from '@/services/supabaseClient'

export interface Profile {
    id?: string
    created_at?: string
    telegram_id?: number
    telegram_username?: string
    first_name?: string
    last_name?: string
    full_name?: string
    avatar_url?: string
    role_id?: number
    courses_completed?: number
    total_points?: number
    last_active_at?: string
    is_active?: boolean
    updated_at?: string
    phone?: string
    city?: string
    prof_position?: string
}

export const useProfilesRepository = () => {
    const profiles = ref<Profile[]>([])
    const loading = ref(false)
    const error = ref<string | null>(null)

    const fetchProfiles = async () => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase
                .from('profiles')
                .select()
            if (supabaseError) throw supabaseError
            profiles.value = data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const createProfile = async (profile: Profile) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase
                .from('profiles')
                .insert([profile])
                .select()
                .single()
            if (supabaseError) throw supabaseError
            if (!data) throw new Error('Профиль не был создан')
            profiles.value.push(data)
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
            throw err
        } finally {
            loading.value = false
        }
    }
    const updateProfile = async (profile: Profile) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase
                .from('profiles')
                .update(profile)
                .eq('id', profile.id)
            if (supabaseError) throw supabaseError
            profiles.value = profiles.value.map(p => p.id === profile.id ? profile : p)
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const deleteProfile = async (profileId: string) => {
        try {
            loading.value = true
            error.value = null
            const { error: supabaseError } = await supabase.from('profiles').delete().eq('id', profileId)
            if (supabaseError) throw supabaseError
            profiles.value = profiles.value.filter(p => p.id !== profileId)
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfileById = async (profileId: string) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase.from('profiles').select().eq('id', profileId).single()
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfilesByTelegramId = async (telegramId: number) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase
                .from('profiles')
                .select().eq('telegram_id', telegramId)
                .single()
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfilesByTelegramUsername = async (telegramUsername: string) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase.from('profiles').select().eq('telegram_username', telegramUsername)
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfilesByFullName = async (fullName: string) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase.from('profiles').select().eq('full_name', fullName)
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfilesByRole = async (roleId: number) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase.from('profiles').select().eq('role_id', roleId)
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfilesByCoursesCompleted = async (coursesCompleted: number) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase.from('profiles').select().eq('courses_completed', coursesCompleted)
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfilesByTotalPoints = async (totalPoints: number) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase.from('profiles').select().eq('total_points', totalPoints)
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }
    const getProfilesByLastActiveAt = async (lastActiveAt: string) => {
        try {
            loading.value = true
            error.value = null
            const { data, error: supabaseError } = await supabase.from('profiles').select().eq('last_active_at', lastActiveAt)
            if (supabaseError) throw supabaseError
            return data
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Unknown error'
        } finally {
            loading.value = false
        }
    }

    return {
        profiles,
        loading,
        error,
        fetchProfiles,
        createProfile,
        updateProfile,
        deleteProfile,
        getProfileById,
        getProfilesByTelegramId,
        getProfilesByTelegramUsername,
        getProfilesByFullName,
        getProfilesByRole,
        getProfilesByCoursesCompleted,
        getProfilesByTotalPoints,
        getProfilesByLastActiveAt
    }
}


