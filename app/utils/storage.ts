// LocalStorage utility functions for data persistence

export interface StudyData {
  date: string
  hours: number
}

export interface SleepData {
  date: string
  hours: number
  quality: number
}

export interface HabitData {
  id: number
  name: string
  icon: string
  completedDates: string[]
}

export interface YoutubeLink {
  id: number
  title: string
  url: string
}

// Study Data
export const getStudyData = (): StudyData[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('studyData')
  return data ? JSON.parse(data) : []
}

export const saveStudyData = (data: StudyData[]): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('studyData', JSON.stringify(data))
}

// Sleep Data
export const getSleepData = (): SleepData[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('sleepData')
  return data ? JSON.parse(data) : []
}

export const saveSleepData = (data: SleepData[]): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('sleepData', JSON.stringify(data))
}

// Habits Data
export const getHabitsData = (): HabitData[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('habitsData')
  return data ? JSON.parse(data) : []
}

export const saveHabitsData = (data: HabitData[]): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('habitsData', JSON.stringify(data))
}

// YouTube Links
export const getYoutubeLinks = (): YoutubeLink[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('youtubeLinks')
  return data ? JSON.parse(data) : []
}

export const saveYoutubeLinks = (data: YoutubeLink[]): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('youtubeLinks', JSON.stringify(data))
}
