module.exports = {
  apps: [
    {
      name: 'whatsnotify',
      script: 'node_modules/.bin/tsx',
      // API_KEY y OWNER_PHONE se leen de .env, que no se sube a Git
      args: '--env-file=.env index.ts',
      interpreter: 'none',
      env: {
        NODE_ENV: 'production',
        PORT: '3001',
      },
      // Reinicio automático si el proceso cae
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      // Logs
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
    },
  ],
};