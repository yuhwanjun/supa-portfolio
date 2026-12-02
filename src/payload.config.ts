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
      slug: 'burgers',
      labels: { singular: '버거', plural: '버거 메뉴' },
      admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'price', 'visible', 'sortOrder'] },
      access: {
        read: ({ req }) => req.user ? true : { visible: { equals: true } },
        create: signedIn, update: signedIn, delete: signedIn,
      },
      fields: [
        { name: 'name', label: '버거 이름', type: 'text', required: true },
        { name: 'englishName', label: '영문 이름', type: 'text' },
        { name: 'category', label: '종류', type: 'text', required: true },
        { name: 'price', label: '가격 (원)', type: 'number', required: true, min: 0,
          validate: (value: number | null | undefined) => value != null && Number.isSafeInteger(value) && value >= 0 ? true : '0 이상의 정수 금액을 입력해주세요.' },
        { name: 'description', label: '설명', type: 'textarea' },
        { name: 'badge', label: '배지', type: 'text' },
        { name: 'imageUrl', label: '이미지 주소', type: 'text', required: true,
          admin: { description: '기존 이미지 경로(/bun-club/classic.jpg) 또는 공개 HTTPS 이미지 주소를 입력하세요.' },
          validate: (value: string | null | undefined) => {
            if (value && /^\/(?!\/)[^\s\\]*$/.test(value)) return true
            try {
              const url = new URL(value ?? '')
              if (url.protocol === 'https:' && !url.username && !url.password) return true
            } catch {}
            return '사이트 내 경로 또는 HTTPS 이미지 주소를 입력해주세요.'
          },
        },
        { name: 'visible', label: '공개 메뉴에 표시', type: 'checkbox', defaultValue: true, required: true },
        { name: 'sortOrder', label: '정렬 순서', type: 'number', defaultValue: 0, required: true },
      ],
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
