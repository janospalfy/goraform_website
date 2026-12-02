import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { handleContactRequest } from './contact-handler.js';

const publicDirectory = resolve(process.cwd(), 'dist');
const contentTypes: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function isMissingPathError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error.code === 'ENOENT' || error.code === 'ENOTDIR')
  );
}

function sendError(response: ServerResponse, statusCode: number) {
  response.statusCode = statusCode;
  response.setHeader('Content-Type', 'text/plain; charset=utf-8');
  response.end(statusCode === 404 ? 'Not Found' : 'Internal Server Error');
}

async function serveStatic(request: IncomingMessage, response: ServerResponse) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    sendError(response, 405);
    return;
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(
      new URL(request.url ?? '/', 'http://localhost').pathname,
    );
  } catch {
    sendError(response, 400);
    return;
  }

  const filePath = resolve(publicDirectory, `.${pathname}`);
  if (
    filePath !== publicDirectory &&
    !filePath.startsWith(`${publicDirectory}${sep}`)
  ) {
    sendError(response, 404);
    return;
  }

  let targetPath = filePath;
  let statusCode = 200;
  try {
    const fileStat = await stat(targetPath);
    if (fileStat.isDirectory()) targetPath = resolve(targetPath, 'index.html');
    else if (!fileStat.isFile()) {
      sendError(response, 404);
      return;
    }
  } catch (error) {
    if (!isMissingPathError(error)) throw error;
    if (extname(pathname)) {
      sendError(response, 404);
      return;
    }
    targetPath = resolve(publicDirectory, '404.html');
    statusCode = 404;
  }

  try {
    const fileStat = await stat(targetPath);
    if (!fileStat.isFile()) {
      sendError(response, 404);
      return;
    }
    response.statusCode = statusCode;
    response.setHeader(
      'Content-Type',
      contentTypes[extname(targetPath)] ?? 'application/octet-stream',
    );
    response.setHeader('Content-Length', fileStat.size);
    response.setHeader('X-Content-Type-Options', 'nosniff');
    if (request.method === 'HEAD') {
      response.end();
      return;
    }
    const stream = createReadStream(targetPath);
    stream.on('error', (error: Error) => {
      console.error('Static file stream failed.', error);
      if (!response.headersSent) sendError(response, 500);
      else response.destroy(error);
    });
    stream.pipe(response);
  } catch (error) {
    if (isMissingPathError(error)) {
      sendError(response, 404);
      return;
    }
    throw error;
  }
}

const server = createServer((request, response) => {
  let pathname: string;
  try {
    pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
  } catch {
    sendError(response, 400);
    return;
  }
  if (pathname === '/api/contact') {
    void handleContactRequest(request, response).catch((error: unknown) => {
      console.error('Contact API request failed.', error);
      if (!response.headersSent) {
        response.statusCode = 500;
        response.setHeader('Content-Type', 'application/json; charset=utf-8');
        response.end(JSON.stringify({ error: 'internal_error' }));
      }
    });
    return;
  }

  void serveStatic(request, response).catch((error: unknown) => {
    console.error('Static file request failed.', error);
    if (!response.headersSent) sendError(response, 500);
  });
});

const port = Number(process.env.PORT ?? 3001);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

server.listen(port, '0.0.0.0', () => {
  console.log(`Goraform server listening on port ${port}.`);
});
