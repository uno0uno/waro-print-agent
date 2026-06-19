export type AgentConfig = {
  host: string
  port: number
  allowedOrigins: string[]
}

const DEFAULT_PORT = 17891

function readPort(value: string | undefined): number {
  if (!value) return DEFAULT_PORT
  const port = Number(value)
  return Number.isInteger(port) && port > 0 && port < 65536 ? port : DEFAULT_PORT
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AgentConfig {
  return {
    host: env.WARO_PRINT_AGENT_HOST || '127.0.0.1',
    port: readPort(env.WARO_PRINT_AGENT_PORT),
    allowedOrigins: (env.WARO_PRINT_AGENT_ALLOWED_ORIGINS || 'http://localhost:8080,http://127.0.0.1:8080')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
  }
}
