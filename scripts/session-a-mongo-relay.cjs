const { spawn } = require('node:child_process');
const { createServer } = require('node:net');

if (process.platform !== 'win32') throw new Error('This relay is for the Windows-to-WSL lab connection');

const pipe = [
  'exec 3<>/dev/tcp/127.0.0.1/27028 || exit 1',
  'cat <&3 & reader=$!',
  "trap 'kill $reader 2>/dev/null || true' EXIT",
  'cat >&3',
].join('; ');
const server = createServer((socket) => {
  const child = spawn('wsl.exe', [
    '-d', 'Debian', '--exec', 'docker', 'exec', '-i', 'studynotion-session-a-mongo', 'bash', '-c', pipe,
  ], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });

  socket.pipe(child.stdin);
  child.stdout.pipe(socket);
  socket.on('error', () => child.stdin.destroy());
  socket.on('close', () => child.stdin.destroy());
  child.stdin.on('error', () => socket.destroy());
  child.on('error', () => socket.destroy());
  child.on('exit', () => socket.end());
});
server.maxConnections = 40;
server.on('error', (error) => {
  console.error('Session A loopback relay: ' + error.code);
  process.exitCode = 1;
});
server.listen(27028, '127.0.0.1', () => console.log('Session A MongoDB relay listening on Windows loopback'));
