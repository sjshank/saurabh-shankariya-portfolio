import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const resolveAvatar = (avatar: string): string | null =>
  existsSync(join(process.cwd(), 'public', avatar)) ? avatar : null;
