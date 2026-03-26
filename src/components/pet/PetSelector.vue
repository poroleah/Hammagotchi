<template>
  <Teleport to="body">
  <div class="selector-overlay" @click.self="pet.showSelector = false">
    <div class="selector-panel">
      <div class="selector-title">캐릭터 선택</div>
      <div class="selector-grid">
        <div
          v-for="p in PETS"
          :key="p.id"
          class="pet-option"
          :class="{ selected: previewing === p.id, active: pet.petType === p.id }"
          @click="handleClick(p.id)"
        >
          <div class="mini-hamster" :style="{ '--pet-body': p.body, '--pet-belly': p.belly, '--pet-ear-inner': p.earInner }">
            <div class="mini-ear left"></div>
            <div class="mini-ear right"></div>
            <div class="mini-belly"></div>
          </div>
          <span class="pet-name">{{ p.name }}</span>
        </div>
      </div>
    </div>
  </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'
import { PETS, usePetStore } from '@/stores/pet'

const pet = usePetStore()
const previewing = ref(pet.petType)

let clickTimer = null

function handleClick(id) {
  previewing.value = id
  if (clickTimer) {
    clearTimeout(clickTimer)
    clickTimer = null
    pet.setPetType(id)
    pet.showSelector = false
  } else {
    clickTimer = setTimeout(() => { clickTimer = null }, 300)
  }
}
</script>

<style scoped>
.selector-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.selector-panel {
  background: #252526;
  border: 1px solid #454545;
  border-radius: 8px;
  padding: 16px;
  min-width: 260px;
}

.selector-title {
  font-size: 11px;
  color: #bbbbbb;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.selector-grid {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.pet-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: border-color 0.15s, background 0.15s;
}
.pet-option:hover { background: #2a2d2e; }
.pet-option.selected {
  border-color: #0e7fd4;
  background: #1e3a50;
}
.pet-option.active {
  border-color: #555;
}

.selector-hint {
  font-size: 10px;
  color: #666;
  margin-bottom: 10px;
}

/* 미니 햄스터 */
.mini-hamster {
  position: relative;
  width: 38px;
  height: 38px;
  background: var(--pet-body);
  border-radius: 50%;
}
.mini-hamster .mini-belly {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 16px;
  background: var(--pet-belly);
  border-radius: 50%;
  opacity: 0.8;
}
.mini-hamster .mini-ear {
  position: absolute;
  width: 10px;
  height: 10px;
  background: var(--pet-body);
  border-radius: 50%;
  top: -4px;
  filter: brightness(1.1);
}
.mini-hamster .mini-ear.left { left: 4px; }
.mini-hamster .mini-ear.right { right: 4px; }

.pet-name {
  font-size: 10px;
  color: #d4d4d4;
}
</style>
