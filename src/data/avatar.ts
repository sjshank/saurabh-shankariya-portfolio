import { existsSync } from 'node:fs';
import { join } from 'node:path';

const basePath = process.env.PAGES_BASE_PATH ?? '';

export const resolveAvatar = (avatar: string): string | null =>
  existsSync(join(process.cwd(), 'public', avatar)) ? `${basePath}${avatar}` : null;
