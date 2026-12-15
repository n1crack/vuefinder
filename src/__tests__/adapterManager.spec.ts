import { afterEach, describe, expect, it } from 'vitest';
import { onlineManager } from '@tanstack/vue-query';
import { AdapterManager } from '../adapters/AdapterManager';
import { ArrayDriver } from '../adapters/ArrayDriver';

describe('AdapterManager', () => {
  afterEach(() => onlineManager.setOnline(true));

  // #279: a host app's mounted QueryClient makes the global onlineManager report
  // offline; our own (never mounted) client must still list instead of pausing forever.
  it('lists while the global onlineManager reports offline', async () => {
    onlineManager.setOnline(false);
    const driver = new ArrayDriver({
      storage: 'local',
      files: [
        {
          dir: 'local://',
          path: 'local://fixture.txt',
          basename: 'fixture.txt',
          type: 'file',
          file_size: 30,
          mime_type: 'text/plain',
          last_modified: 1000,
          extension: 'txt',
          storage: 'local',
          visibility: 'public',
        },
      ],
    });
    const data = await new AdapterManager(driver).list('local://');
    expect(data.files.map((f) => f.basename)).toEqual(['fixture.txt']);
  });
});
