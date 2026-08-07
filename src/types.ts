export interface QuoteRequest {
  lastName: string
  firstName: string
  email: string
  message: string
}

export type QuoteRequestErrors = Partial<Record<keyof QuoteRequest, string>>
