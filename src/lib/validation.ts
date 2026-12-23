/** Checks one value. Returns a message for the visitor, or undefined when the value is fine. */
export type Validator = (value: string) => string | undefined

const banglaZero = '০'.charCodeAt(0)

/** Turns Bangla digits into 0-9, so ০১৯… is accepted like 019… */
export const toLatinDigits = (value: string): string =>
  value.replace(/[০-৯]/g, (digit) => String(digit.charCodeAt(0) - banglaZero))

export const required =
  (message: string): Validator =>
  (value) =>
    value.trim() === '' ? message : undefined

export const phoneNumber: Validator = (value) => {
  if (value.trim() === '') return undefined
  const number = toLatinDigits(value).replace(/[\s().-]/g, '')
  const bangladeshi = /^(?:\+?880|0)1[3-9]\d{8}$/
  const international = /^\+[1-9]\d{7,14}$/
  return bangladeshi.test(number) || international.test(number)
    ? undefined
    : 'Enter a full mobile number, such as 01712 345678. Start numbers from abroad with + and the country code.'
}

export const positiveAmount: Validator = (value) => {
  if (value.trim() === '') return undefined
  const amount = toLatinDigits(value).replace(/[,\s৳]/g, '')
  return /^\d+(?:\.\d+)?$/.test(amount) && Number(amount) > 0
    ? undefined
    : 'Enter the price in numbers, such as 250.'
}

const today = (): string => {
  const now = new Date()
  const pad = (part: number) => String(part).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export const notInFuture: Validator = (value) =>
  value !== '' && value > today() ? 'The delivery date can’t be in the future.' : undefined

/** Runs the checks in order and returns the first problem. */
export const firstProblem = (
  value: string,
  validators: readonly Validator[] = [],
): string | undefined => {
  for (const validate of validators) {
    const problem = validate(value)
    if (problem !== undefined) return problem
  }
  return undefined
}
