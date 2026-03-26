<template>
  <div class="editor-container">
    <TitleBar />
    <div class="editor-body">
      <SideBar />
      <CodePane v-if="pet.activeTab === 'code'" />
      <ReadmePane v-else />
    </div>
    <StatusBar />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import TitleBar from '@/components/editor/TitleBar.vue'
import SideBar from '@/components/editor/SideBar.vue'
import CodePane from '@/components/editor/CodePane.vue'
import ReadmePane from '@/components/editor/ReadmePane.vue'
import StatusBar from '@/components/editor/StatusBar.vue'
import { usePetStore } from '@/stores/pet'

const pet = usePetStore()
onMounted(() => {
  pet.startTimer()
})
</script>

<style scoped>
.editor-container {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  background: #1e1e1e;
}

.editor-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}
</style>