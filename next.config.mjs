import { withPayload } from '@payloadcms/next/withPayload'

export default withPayload({
  outputFileTracingIncludes: { '/*': ['./supabase/certs/*.crt'] },
})
