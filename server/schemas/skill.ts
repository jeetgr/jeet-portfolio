import * as v from 'valibot'

export const SkillSchema = v.object({
  name: v.pipe(v.string(), v.nonEmpty('Name is required')),
  icon: v.pipe(v.string(), v.nonEmpty('Icon is required')),
  category: v.picklist(['Frontend', 'Backend', 'Databases', 'DevOps & Tools']),
  level: v.picklist(['primary', 'secondary']),
  order: v.number(),
})

export const UpdateSkillSchema = v.object({
  id: v.number(),
  ...SkillSchema.entries,
})

export const DeleteSkillSchema = v.object({
  id: v.number(),
})

export type SkillInput = v.InferInput<typeof SkillSchema>
