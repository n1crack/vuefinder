import { describe, expect, it, vi } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import FileItem from '../components/FileItem.vue';

vi.mock('../composables/useApp', () => ({
  useApp: () => ({
    fs: { isCut: () => false, isReadOnly: () => false },
    config: { get: () => [] },
    listColumns: null,
  }),
}));

vi.mock('../composables/useFeature', () => ({
  useFeature: () => ({ enabled: () => false }),
}));

describe('FileItem title', () => {
  it('renders a shortened grid name without splitting either pair', async () => {
    const basename = 'a'.repeat(13) + '😀' + '---😀1234567';
    const item = {
      dir: '',
      basename,
      extension: '',
      path: 'local://sample',
      storage: 'local',
      type: 'file' as const,
      file_size: null,
      last_modified: null,
      mime_type: null,
      visibility: 'public',
    };
    const wrapper = shallowMount(FileItem, {
      props: { item, view: 'grid', explorerId: 'test' },
    });

    expect(wrapper.get('.vuefinder__explorer__item-title').text()).toBe(
      'a'.repeat(13) + '..😀1234567'
    );
    await wrapper.setProps({ view: 'list' });
    expect(wrapper.get('.vuefinder__explorer__item-name').text()).toBe(basename);
    wrapper.unmount();
  });
});
