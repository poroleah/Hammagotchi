<template>
  <div class="sidebar">
    <div class="sidebar-title">EXPLORER</div>
    <div class="file-tree">
      <div class="folder open">
        <span>📂 hammagotchi</span>
      </div>
      <div class="file" :class="{ active: pet.activeTab === 'code' }" @click="pet.activeTab = 'code'">
        <span>　🐹 hammagotchi.js</span>
      </div>
      <div class="file" :class="{ active: pet.activeTab === 'readme' }" @click="pet.activeTab = 'readme'">
        <span>　📄 README.md</span>
      </div>
      <div class="file">
        <span>　📦 package.json</span>
      </div>
    </div>
    <div class="pet-area">
      <button class="change-pet-btn" @click="pet.showSelector = true">🎨 캐릭터 선택</button>
      <PetSprite />
    </div>
    <PetSelector v-if="pet.showSelector" />
  </div>
</template>

<script setup>
import PetSprite from '@/components/pet/PetSprite.vue'
import PetSelector from '@/components/pet/PetSelector.vue'
import { usePetStore } from '@/stores/pet'

const pet = usePetStore()
</script>

<style scoped>
.sidebar {
  width: 200px;
  background: #252526;
  border-right: 1px solid #1e1e1e;
  font-size: 13px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.sidebar-title {
  padding: 10px 16px;
  font-size: 11px;
  color: #bbbbbb;
  letter-spacing: 1px;
}

.file-tree {
  display: flex;
  flex-direction: column;
}

.folder, .file {
  padding: 3px 8px;
  cursor: pointer;
  color: #d4d4d4;
}

.file:hover, .folder:hover {
  background: #2a2d2e;
}

.file.active {
  background: #37373d;
  color: #ffffff;
}

.pet-area {
  margin-top: auto;
  border-top: 1px solid #3c3c3c;
}

.change-pet-btn {
  width: 100%;
  background: none;
  border: none;
  border-bottom: 1px solid #3c3c3c;
  color: #888;
  font-size: 10px;
  font-family: 'JetBrains Mono', monospace;
  padding: 5px 8px;
  cursor: pointer;
  text-align: left;
  letter-spacing: 0.5px;
}
.change-pet-btn:hover {
  color: #d4d4d4;
  background: #2a2d2e;
}
</style>