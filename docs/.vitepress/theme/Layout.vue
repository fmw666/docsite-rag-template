<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import NotFound from './NotFound.vue'
import ArticleMetadata from './ArticleMetadata.vue'

const VPLayout = DefaultTheme.Layout
</script>

<template>
  <component :is="VPLayout">
    <template #not-found>
      <NotFound />
    </template>
    <template #doc-before>
      <ArticleMetadata />
    </template>
  </component>
</template>

