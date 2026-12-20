import {spawn} from 'node:child_process';
import net from 'node:net';

const port = 3000;

function portFree() {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => {
      server.close(() => resolve(true));
    });
    server.listen(port, '0.0.0.0');
  });
}

if (!(await portFree())) {
  console.error(`Port ${port} is already in use.`);
  console.error(`Free it with: fuser -k ${port}/tcp`);
  console.error('Then run: npm run preview');
  process.exit(1);
}

const child = spawn('npx', ['serve', 'out', '-l', String(port), '--no-clipboard'], {
  stdio: 'inherit',
});

child.on('exit', (code) => process.exit(code ?? 0));
