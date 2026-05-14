import { supabase } from './supabase'
import { getSessionId } from './session'
import { villains } from '../data/villains'
import type { ResultMatch, UserProfile, Villain } from '../types'

export const ALGO_VERSION = 'v1'

export interface StoredAnswer {
  q: number
  c: number
}

export interface SaveResultInput {
  villain: Villain
  user: UserProfile
  answers: StoredAnswer[]
}

export interface ResultRow {
  id: string
  created_at: string
  session_id: string | null
  villain_id: string
  user_score: UserProfile
  answers: StoredAnswer[]
  algo_version: string
}

export async function saveResult(input: SaveResultInput): Promise<string> {
  const { data, error } = await supabase
    .from('results')
    .insert({
      session_id: getSessionId(),
      villain_id: input.villain.id,
      user_score: input.user,
      answers: input.answers,
      algo_version: ALGO_VERSION,
      locale: navigator.language?.split('-')[0] ?? 'ko',
      ua: navigator.userAgent.slice(0, 500),
    })
    .select('id')
    .single()

  if (error) throw error
  return data.id as string
}

export async function loadResult(id: string): Promise<ResultMatch | null> {
  const { data, error } = await supabase
    .from('results')
    .select('id, villain_id, user_score, answers, algo_version, created_at')
    .eq('id', id)
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  const row = data as Pick<
    ResultRow,
    'id' | 'villain_id' | 'user_score' | 'answers' | 'algo_version' | 'created_at'
  >
  const villain = villains.find((v) => v.id === row.villain_id)
  if (!villain) return null

  return {
    villain,
    distance: 0,
    user: row.user_score,
  }
}

export async function listMyResults(limit = 10): Promise<ResultRow[]> {
  const sessionId = getSessionId()
  const { data, error } = await supabase
    .from('results')
    .select('id, created_at, session_id, villain_id, user_score, answers, algo_version')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error
  return (data ?? []) as ResultRow[]
}
