<template>
  <div class="statusbar">
    <div class="statusbar-left">
      <span>🌿 main</span>
      <span>⚠️ 0</span>
      <span>❌ 0</span>
    </div>
    <div class="statusbar-center">
      {{ pet.statusMessage }}
    </div>
    <div class="statusbar-right">
      <span>JavaScript</span>
      <span>UTF-8</span>
      <span>Ln {{ pet.keystrokes }}, Col 1</span>
    </div>
  </div>
</template>

<script setup>
import { usePetStore } from '@/stores/pet'
const pet = usePetStore()
</script>

<style scoped>
.statusbar {
  height: 22px;
  background: #007acc;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  font-size: 12px;
  color: white;
  flex-shrink: 0;
}

.statusbar-left, .statusbar-right {
  display: flex;
  gap: 16px;
}

.statusbar-center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
}
</style>