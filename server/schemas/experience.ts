import * as v from 'valibot'

export const ExperienceSchema = v.object({
  role: v.pipe(v.string(), v.nonEmpty('Role is required')),
  company: v.pipe(v.string(), v.nonEmpty('Company is required')),
  location: v.pipe(v.string(), v.nonEmpty('Location is required')),
  startDate: v.pipe(v.string(), v.nonEmpty('Start date is required')),
  endDate: v.nullable(v.string()),
  order: v.number(),
})

export const UpdateExperienceSchema = v.object({
  id: v.number(),
  ...ExperienceSchema.entries,
})

export const DeleteExperienceSchema = v.object({
  id: v.number(),
})

export type ExperienceInput = v.InferInput<typeof ExperienceSchema>
