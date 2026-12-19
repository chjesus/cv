export type ExperienceItem = {
  info: string
  period: string
  place: string
  periodLink?: {
    label: string
    url: string
  }
  responsibilities?: string[]
  certificateUrl?: string
}
