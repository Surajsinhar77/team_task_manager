import morgan from 'morgan';
import chalk from 'chalk';

// Define a custom theme for morgan tokens
const morganTheme = {
  method: (tokens, req, res) => {
    const method = tokens.method(req, res);
    // Color methods based on type
    switch (method) {
      case 'GET':
        return chalk.blue(method);
      case 'POST':
        return chalk.green(method);
      case 'PUT':
        return chalk.yellow(method);
      case 'DELETE':
        return chalk.red(method);
      default:
        return chalk.white(method);
    }
  },
  status: (tokens, req, res) => {
    const status = tokens.status(req, res);
    if (!status) return chalk.white(status || '');
    // Color status codes based on their range
    const statusNum = parseInt(status, 10);
    if (statusNum >= 500) return chalk.red(status);
    if (statusNum >= 400) return chalk.yellow(status);
    if (statusNum >= 300) return chalk.cyan(status);
    if (statusNum >= 200) return chalk.green(status);
    return chalk.white(status);
  },
  responseTime: (tokens, req, res) => {
    return chalk.magenta(`${tokens['response-time'](req, res)} ms`);
  },
  url: (tokens, req, res) => {
    return chalk.white(tokens.url(req, res));
  },
};


// Define the custom format using the 'dev' format as a base and our theme
const customMorganFormat = (tokens, req, res) => {
  return [
    morganTheme.method(tokens, req, res),
    morganTheme.status(tokens, req, res),
    morganTheme.url(tokens, req, res),
    morganTheme.responseTime(tokens, req, res),
  ].join(' ');
};

const morganMiddleware = morgan(customMorganFormat);

export default morganMiddleware;
