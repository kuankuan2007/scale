<template>
  <div class="app-root" :class="{ fullscreen: fullscreen }">
    <page-header :hide="hideHeader" />
    <div class="app-body">
      <router-view
        v-model:titleValue="title"
        v-model:fullscreen="fullscreen"
        v-model:hide-header="hideHeader"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { title, fullscreen, hideHeader } from './router';
import PageHeader from '@/components/PageHeader.vue';
import { useHead } from '@unhead/vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const meta = computed(() => {
  const metaHead = route.meta.metaHead as
    | { summary: string; title: string; keywords: string }
    | undefined;
  if (!metaHead) return [];

  return [
    { name: 'keywords', content: metaHead.keywords },
    { property: 'og:description', content: metaHead.summary },
    { name: 'twitter:description', content: metaHead.summary },
    { name: 'twitter:title', content: metaHead.title },
  ];
});

useHead({
  title,
  htmlAttrs: { lang: 'zh-CN' },
  meta: computed(() => [{ property: 'og:title', content: title.value }, ...meta.value]),
});
</script>
<style scoped lang="scss">
.app-root {
  padding-top: 3.5em;
  &.fullscreen {
    padding-top: 0;
  }
  position: relative;
}
@media print {
  .app-root {
    padding-top: 0;
  }
}
</style>
