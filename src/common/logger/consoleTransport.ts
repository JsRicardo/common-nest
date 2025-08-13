import { utilities } from 'nest-winston';
import { format } from 'winston';
import { Console } from 'winston/lib/winston/transports';
import DailyRotateFile from 'winston-daily-rotate-file';

export const consoleTransport = new Console({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.colorize(),
    format.simple(),
    utilities.format.nestLike(),
  ),
});

export function createDailyRotateTransport(level: string, filename: string) {
  return new DailyRotateFile({
    level,
    dirname: 'logs',
    filename: `${filename}-%DATE%.log`,
    datePattern: 'YYYY-MM-DD-HH',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d',
    format: format.combine(format.timestamp(), format.simple()),
  });
}
