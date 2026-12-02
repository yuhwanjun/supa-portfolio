import { postgresAdapter } from '@payloadcms/db-postgres'
import { buildConfig, type Access } from 'payload'
import path from 'node:path'

const signedIn: Access = ({ req }) => Boolean(req.user)

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET ?? '',
  admin: { user: 'users', importMap: { baseDir: path.resolve('src') } },
  db: postgresAdapter({
    schemaName: 'payload',
    push: false,
    disableCreateDatabase: true,
    pool: { connectionString: process.env.DATABASE_URL, max: 3 },
  }),
  collections: [
    {
      slug: 'users',
      auth: true,
      admin: { useAsTitle: 'email' },
      access: { create: signedIn, read: signedIn, update: signedIn, delete: signedIn },
      fields: [],
    },
    {
      slug: 'projects',
      admin: { useAsTitle: 'title' },
      access: { read: () => true, create: signedIn, update: signedIn, delete: signedIn },
      fields: [
        { name: 'slug', type: 'text', required: true, unique: true },
        { name: 'title', label: '프로젝트명', type: 'text', required: true },
        { name: 'summary', label: '소개', type: 'textarea' },
      ],
    },
  ],
  typescript: { outputFile: path.resolve('src/payload-types.ts') },
})
