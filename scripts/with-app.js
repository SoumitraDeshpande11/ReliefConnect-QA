// Starts ReliefConnect with fresh sample data, runs one command, then stops everything.
//
//   node scripts/with-app.js mvn test     run "mvn test" against the app
//   node scripts/with-app.js              just keep the app running (Ctrl+C stops it)
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')
const BACKEND = path.join(ROOT, 'backend')
const FRONTEND = path.join(ROOT, 'frontend')

// Runs a command and waits for it to finish
function run(command, folder, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, { cwd: folder, shell: true, stdio: 'inherit', env: { ...process.env, ...env } })
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`"${command}" failed`))))
  })
}

// Waits until a server answers
async function waitFor(url) {
  for (let second = 0; second < 30; second++) {
    try {
      await fetch(url)
      return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }
  }
  throw new Error(`${url} did not start`)
}

async function main() {
  // 1. Install and build, only the first time
  for (const folder of [__dirname, BACKEND, FRONTEND]) {
    if (!fs.existsSync(path.join(folder, 'node_modules'))) await run('npm ci --legacy-peer-deps', folder)
  }
  if (!fs.existsSync(path.join(FRONTEND, 'build'))) await run('npm run build', FRONTEND, { CI: 'false' })

  // 2. Start a temporary MongoDB and fill it with the sample data
  const { MongoMemoryServer } = require('mongodb-memory-server')
  const mongo = await MongoMemoryServer.create()
  const env = { MONGODB_URI: mongo.getUri('reliefconnect'), JWT_SECRET: 'test-secret', PORT: '5001' }
  await run('node utils/seed.js', BACKEND, env)

  // 3. Start the backend and the frontend
  const backend = spawn('node', ['server.js'], { cwd: BACKEND, stdio: 'inherit', env: { ...process.env, ...env } })
  const serve = require.resolve('serve/build/main.js')
  const frontend = spawn('node', [serve, '-s', 'build', '-l', '3000'], { cwd: FRONTEND, stdio: 'ignore' })
  await waitFor('http://localhost:5001')
  await waitFor('http://localhost:3000')
  console.log('ReliefConnect is running at http://localhost:3000')

  // 4. Run the command, then stop everything
  const command = process.argv.slice(2).join(' ')
  try {
    if (command) await run(command, ROOT)
    else await new Promise(() => {})
  } finally {
    backend.kill()
    frontend.kill()
    await mongo.stop()
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error.message)
    process.exit(1)
  })
