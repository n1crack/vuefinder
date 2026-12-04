<template>
  <div class="vf-demo-wrapper">
    <ClientOnly>
      <vue-finder
        v-if="driver"
        id="demo-custom-list-columns"
        :driver="driver"
        :config="{ initialPath: 'local://', persist: false, view: 'list' }"
        :list-columns="columns"
      >
        <template #list-cell="{ column, value }">
          <code v-if="column === 'extension' && value">.{{ value }}</code>
          <template v-else>{{ value }}</template>
        </template>
      </vue-finder>
      <template #fallback>
        <div class="vf-demo-loading">Loading demo...</div>
      </template>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Driver, ListColumnDef } from 'vuefinder';

const columns: ListColumnDef[] = [
  {
    key: 'type',
    label: 'Type',
    value: (item) => (item.type === 'dir' ? 'Folder' : item.mime_type),
    sortable: true,
    width: '8rem',
  },
  {
    key: 'extension',
    label: 'Ext',
    value: (item) => item.extension,
    sortable: true,
    width: '4rem',
    align: 'center',
  },
  'size',
  'date',
];

const driver = ref<Driver | null>(null);

onMounted(async () => {
  const { RemoteDriver } = await import('vuefinder');
  driver.value = new RemoteDriver({
    baseURL: 'https://vuefinder-api.ozdemir.be/api/files',
  });
});
</script>

<style scoped>
.vf-demo-wrapper {
  border-radius: 8px;
  background: var(--vp-c-bg);
  height: 340px;
}

.vf-demo-loading {
  padding: 2rem;
  text-align: center;
  color: var(--vp-c-text-2);
}
</style>
