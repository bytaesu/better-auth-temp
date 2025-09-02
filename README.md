Temporary repository for https://github.com/better-auth/better-auth/issues/4356

## Description

**Run the dev server:**  
`pnpm dev` (http://localhost:8787)

**If an API error occurs, it redirects to the errorUrl:**  
`/api/callback/google` -> `/custom-error`

**Even if an errorUrl is specified, the default error page still exists:**  
`/api/error`
