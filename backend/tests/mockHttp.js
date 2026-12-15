import EventEmitter from 'node:events';
import { Readable } from 'node:stream';
import app from '../app.js';

export function request(endpoint, { method = 'GET', body = null, headers = {}, token = null } = {}) {
  return new Promise((resolve, reject) => {
    const reqHeaders = {
      'content-type': 'application/json',
      ...headers
    };
    if (token) {
      reqHeaders['authorization'] = `Bearer ${token}`;
    }

    const payload = body ? JSON.stringify(body) : '';
    reqHeaders['content-length'] = Buffer.byteLength(payload);

    // Create mock request stream
    const req = new Readable({
      read() {
        if (payload) {
          this.push(payload);
        }
        this.push(null);
      }
    });

    req.url = endpoint;
    req.originalUrl = endpoint;
    req.method = method;
    req.headers = reqHeaders;
    req.connection = { remoteAddress: '127.0.0.1' };
    req.ip = '127.0.0.1';

    // Create mock response
    const res = new EventEmitter();
    let statusCode = 200;
    const resHeaders = {};
    const chunks = [];

    res.setHeader = (key, val) => {
      resHeaders[key.toLowerCase()] = val;
    };
    res.getHeader = (key) => resHeaders[key.toLowerCase()];
    res.writeHead = (code, headersObj = {}) => {
      statusCode = code;
      Object.entries(headersObj).forEach(([k, v]) => res.setHeader(k, v));
    };
    res.status = (code) => {
      statusCode = code;
      return res;
    };
    res.write = (chunk) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      return true;
    };
    res.end = (chunk) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      res.emit('finish');
      const responseText = Buffer.concat(chunks).toString('utf8');
      let json = null;
      try {
        json = JSON.parse(responseText);
      } catch (e) {
        json = responseText;
      }
      resolve({
        status: statusCode,
        ok: statusCode >= 200 && statusCode < 300,
        headers: resHeaders,
        body: json
      });
    };

    // Invoke Express app directly in memory
    try {
      app(req, res);
    } catch (err) {
      reject(err);
    }
  });
}
