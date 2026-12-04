<script setup lang="ts">
import type { Driver } from '../../src/adapters';
import type { ListColumnDef } from '../../src/types';

interface Props {
  driver: Driver;
  config: Record<string, unknown>;
  features: unknown;
}

defineProps<Props>();

const columns: ListColumnDef[] = [
  {
    key: 'type',
    label: 'Type',
    value: (item) => (item.type === 'dir' ? 'Folder' : item.mime_type),
    sortable: true,
    width: '10rem',
  },
  {
    key: 'visibility',
    label: 'Visibility',
    value: (item) => item.visibility,
    width: '6rem',
    align: 'center',
  },
  'size',
  'date',
];
</script>

<template>
  <vue-finder
    id="list_columns_example"
    :driver="driver"
    :config="{ ...config, view: 'list' }"
    :features="features"
    :list-columns="columns"
  >
    <template #list-cell="{ column, value }">
      <em v-if="column === 'visibility' && value !== 'public'">{{ value }}</em>
      <template v-else>{{ value }}</template>
    </template>
  </vue-finder>
</template>
