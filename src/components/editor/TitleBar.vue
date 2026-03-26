<template>
  <div class="titlebar">
    <div class="titlebar-tabs">
      <div class="tab" :class="{ active: pet.activeTab === 'code' }" @click="pet.activeTab = 'code'">
        <span class="tab-icon">🐹</span>
        <span class="tab-name">hammagotchi.js</span>
      </div>
      <div class="tab" :class="{ active: pet.activeTab === 'readme' }" @click="pet.activeTab = 'readme'">
        <span class="tab-icon">📄</span>
        <span class="tab-name">README.md</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { usePetStore } from '@/stores/pet'
const pet = usePetStore()
</script>

<style scoped>
.titlebar {
  height: 35px;
  background: #252526;
  display: flex;
  align-items: flex-end;
  border-bottom: 1px solid #1e1e1e;
}

.titlebar-tabs {
  display: flex;
}

.tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 16px;
  height: 35px;
  font-size: 13px;
  color: #969696;
  cursor: pointer;
  border-right: 1px solid #1e1e1e;
}

.tab.active {
  background: #1e1e1e;
  color: #d4d4d4;
}

.tab-close {
  font-size: 16px;
  opacity: 0.5;
  margin-left: 4px;
}

.tab-close:hover {
  opacity: 1;
}
</style>