import { Controller, Get, Head, NotFoundException, Param, Req, Res, UnauthorizedException } from '@nestjs/common';
import { once } from 'node:events';
import { open, realpath } from 'node:fs/promises';
import { join } from 'node:path';
import { Request, Response } from 'express';
import { absoluteSetting } from './config';
import { CourseAccessService, objectId } from './course-access.service';
import { SessionService } from './session.service';

const maxRangeBytes = 8 * 1024 * 1024;
const chunkBytes = 128 * 1024;

export function parseRange(header: string, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2]) || size < 1) return null;
  const first = match[1] ? Number(match[1]) : null;
  const last = match[2] ? Number(match[2]) : null;
  if ((first !== null && !Number.isSafeInteger(first)) ||
      (last !== null && !Number.isSafeInteger(last))) return null;
  const start = first ?? Math.max(0, size - Math.min(last ?? 0, maxRangeBytes));
  const end = Math.min(first === null ? size - 1 : last ?? size - 1, size - 1, start + maxRangeBytes - 1);
  return start <= end ? { start, end } : null;
}

@Controller('/api/v1/media')
export class PrivateMediaController {
  constructor(private readonly sessions: SessionService, private readonly access: CourseAccessService) {}

  @Head(':assetId')
  head(@Param('assetId') id: string, @Req() req: Request, @Res() res: Response) {
    return this.serve(id, req, res);
  }

  @Get(':assetId')
  get(@Param('assetId') id: string, @Req() req: Request, @Res() res: Response) {
    return this.serve(id, req, res);
  }

  private async serve(assetId: string, req: Request, res: Response) {
    const principal = await this.sessions.resolve(req);
    if (!principal) throw new UnauthorizedException();
    const id = objectId(assetId, true);
    const asset = await this.access.media(id, principal.account);
    if (!/^[\da-f-]{36}\.mp4$/.test(asset.file)) throw new NotFoundException();
    const root = await realpath(absoluteSetting('SESSION_A_MEDIA_DIR'));
    const path = join(root, asset.file);
    const resolved = await realpath(path).catch(() => null);
    if (resolved !== path) throw new NotFoundException();
    const file = await open(path, 'r').catch(() => null);
    if (!file) throw new NotFoundException();
    const client = new AbortController();
    const onClose = () => client.abort();
    res.once('close', onClose);
    try {
      const stat = await file.stat();
      if (!stat.isFile() || !stat.size) throw new NotFoundException();

      const range = req.headers.range ? parseRange(req.headers.range, stat.size) : null;
      if (req.headers.range && !range) {
        res.status(416).set('Content-Range', 'bytes */' + stat.size).end();
        return;
      }
      const { start, end } = range ?? { start: 0, end: stat.size - 1 };
      res.status(range ? 206 : 200).set({
        'Accept-Ranges': 'bytes',
        'Content-Length': String(end - start + 1),
        'Content-Type': 'video/mp4',
      });
      if (range) res.set('Content-Range', 'bytes ' + start + '-' + end + '/' + stat.size);
      if (req.method === 'HEAD') {
        res.end();
        return;
      }

      for (let offset = start; offset <= end && !client.signal.aborted;) {
        const chunk = Buffer.allocUnsafe(Math.min(chunkBytes, end - offset + 1));
        const { bytesRead } = await file.read(chunk, 0, chunk.length, offset);
        if (!bytesRead) throw new Error('Private media changed while open');

        const current = await this.sessions.resolve(req);
        if (!current || current.id !== principal.id) throw new UnauthorizedException();
        const eligible = await this.access.media(id, current.account);
        if (eligible.revision !== asset.revision || eligible.file !== asset.file) throw new NotFoundException();
        if (client.signal.aborted) return;
        if (!res.write(chunk.subarray(0, bytesRead))) await once(res, 'drain', { signal: client.signal });
        offset += bytesRead;
      }
      if (!client.signal.aborted) res.end();
    } catch (error) {
      if (client.signal.aborted) return;
      if (res.headersSent) {
        res.destroy();
        return;
      }
      res.removeHeader('Accept-Ranges');
      res.removeHeader('Content-Range');
      res.removeHeader('Content-Length');
      res.removeHeader('Content-Type');
      throw error;
    } finally {
      res.off('close', onClose);
      await file.close();
    }
  }
}
