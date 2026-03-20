import * as v from 'valibot'

export const ProjectSchema = v.object({
  title: v.pipe(v.string(), v.nonEmpty('Title is required'), v.maxLength(100)),
  description: v.pipe(
    v.string(),
    v.nonEmpty('Description is required'),
    v.maxLength(200),
  ),
  longDescription: v.pipe(
    v.string(),
    v.nonEmpty('Long description is required'),
  ),
  tags: v.array(v.string()),
  github: v.nullable(v.pipe(v.string(), v.url('Must be a valid URL'))),
  live: v.nullable(v.pipe(v.string(), v.url('Must be a valid URL'))),
  featured: v.boolean(),
  order: v.number(),
})

export const UpdateProjectSchema = v.object({
  id: v.number(),
  ...ProjectSchema.entries,
})

export const DeleteProjectSchema = v.object({
  id: v.number(),
})

export type ProjectInput = v.InferInput<typeof ProjectSchema>
