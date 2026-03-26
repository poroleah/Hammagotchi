<template>
  <div class="pet-wrapper" @click="pet.poke">
    <div class="speech-bubble" v-if="showBubble">{{ bubbleText }}</div>
    <div class="hamster" :class="pet.animation" :style="petStyle">
      <!-- 몸 -->
      <div class="body">
        <!-- 귀 -->
        <div class="ear left"></div>
        <div class="ear right"></div>
        <!-- 얼굴 -->
        <div class="face">
          <div class="eye left"></div>
          <div class="eye right"></div>
          <div class="cheek left"></div>
          <div class="cheek right"></div>
          <div class="nose"></div>
          <div class="mouth" :class="pet.animation"></div>
        </div>
        <!-- 팔 -->
        <div class="arm left"></div>
        <div class="arm right"></div>
      </div>
      <!-- 발 -->
      <div class="feet">
        <div class="foot left"></div>
        <div class="foot right"></div>
      </div>
    </div>
    <!-- 게이지 -->
    <div class="gauges">
      <div class="gauge">
        <span>🍙</span>
        <div class="gauge-bar">
          <div class="gauge-fill hunger" :style="{ width: pet.hunger + '%' }"></div>
        </div>
      </div>
      <div class="gauge">
        <span>😊</span>
        <div class="gauge-bar">
          <div class="gauge-fill happiness" :style="{ width: pet.happiness + '%' }"></div>
        </div>
      </div>
      <div class="gauge">
        <span>⚡</span>
        <div class="gauge-bar">
          <div class="gauge-fill energy" :style="{ width: pet.energy + '%' }"></div>
        </div>
      </div>
    </div>
    <!-- 버튼 -->
    <div class="actions">
      <button @click.stop="pet.feed">🍙 밥주기</button>
      <button @click.stop="pet.sleep">😴 재우기</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { usePetStore, PETS } from '@/stores/pet'

const pet = usePetStore()

const currentPet = computed(() => PETS.find(p => p.id === pet.petType) || PETS[0])
const petStyle = computed(() => ({
  '--pet-body':      currentPet.value.body,
  '--pet-belly':     currentPet.value.belly,
  '--pet-ear-inner': currentPet.value.earInner,
  '--pet-cheek':     currentPet.value.cheek,
  '--pet-nose':      currentPet.value.nose,
}))
const showBubble = ref(false)
const bubbleText = ref('')

const bubbles = {
  idle: '🐹 ...',
  type: '⌨️ 열심히!',
  eat: '🍙 냠냠!',
  dance: '💃 신난다!',
  sleep: '💤 zzz...',
}

watch(() => pet.animation, (val) => {
  bubbleText.value = bubbles[val] || '🐹'
  showBubble.value = true
  setTimeout(() => { showBubble.value = false }, 1500)
})
</script>

<style scoped>
.pet-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 36px 12px 12px;
  cursor: pointer;
  user-select: none;
}

/* 말풍선 */
.speech-bubble {
  background: #3c3c3c;
  border: 1px solid #555;
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 11px;
  color: #d4d4d4;
  white-space: nowrap;
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
}
.speech-bubble::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%);
  border: 6px solid transparent;
  border-top-color: #555;
  border-bottom: none;
}

/* 햄스터 전체 */
.hamster {
  position: relative;
  width: 84px;
  height: 84px;
}

/* 몸 - 크고 통통하게 */
.body {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: 62px;
  height: 56px;
  background: var(--pet-body);
  border-radius: 50% 50% 46% 46%;
  box-shadow: inset 0 -6px 12px rgba(0,0,0,0.12);
}

/* 배 - 밝은 패치 */
.body::before {
  content: '';
  position: absolute;
  bottom: 7px;
  left: 50%;
  transform: translateX(-50%);
  width: 36px;
  height: 28px;
  background: var(--pet-belly);
  border-radius: 50%;
  opacity: 0.75;
}

/* 귀 */
.ear {
  position: absolute;
  width: 17px;
  height: 17px;
  background: var(--pet-body);
  border-radius: 50%;
  top: -9px;
}
.ear.left { left: 4px; }
.ear.right { right: 4px; }
.ear::after {
  content: '';
  position: absolute;
  width: 9px;
  height: 9px;
  background: var(--pet-ear-inner);
  border-radius: 50%;
  top: 4px;
  left: 4px;
}

/* 얼굴 */
.face {
  position: absolute;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  height: 38px;
}

/* 눈 - 크고 반짝이게 */
.eye {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #1a0a06;
  border-radius: 50%;
  top: 3px;
}
.eye.left { left: 4px; }
.eye.right { right: 4px; }
.eye::after {
  content: '';
  position: absolute;
  width: 3px;
  height: 3px;
  background: white;
  border-radius: 50%;
  top: 1px;
  left: 1px;
}

/* 볼 포켓 - 햄스터 특유의 통통한 볼 */
.cheek {
  position: absolute;
  width: 16px;
  height: 14px;
  background: var(--pet-cheek);
  border-radius: 50%;
  top: 18px;
  opacity: 0.8;
}
.cheek.left { left: -3px; }
.cheek.right { right: -3px; }

/* 코 */
.nose {
  position: absolute;
  width: 8px;
  height: 5px;
  background: var(--pet-nose);
  border-radius: 50%;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
}

/* 입 */
.mouth {
  position: absolute;
  width: 10px;
  height: 5px;
  border: 2px solid var(--pet-nose);
  border-top: none;
  border-radius: 0 0 5px 5px;
  top: 21px;
  left: 50%;
  transform: translateX(-50%);
}
.mouth.eat {
  border-radius: 50%;
  height: 7px;
  border-top: 2px solid var(--pet-nose);
}
.mouth.dance {
  border-bottom: none;
  border-top: 2px solid var(--pet-nose);
  border-radius: 4px 4px 0 0;
  top: 23px;
}

/* 팔 */
.arm {
  position: absolute;
  width: 12px;
  height: 20px;
  background: var(--pet-body);
  border-radius: 6px;
  bottom: 6px;
}
.arm.left {
  left: -10px;
  transform: rotate(15deg);
}
.arm.right {
  right: -10px;
  transform: rotate(-15deg);
}

/* 발 */
.feet {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
}
.foot {
  width: 18px;
  height: 12px;
  background: var(--pet-body);
  border-radius: 50%;
}

/* 애니메이션 */
@keyframes idle-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
@keyframes type-shake {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-5deg); }
  75% { transform: rotate(5deg); }
}
@keyframes eat-nod {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(3px); }
}
@keyframes dance-jump {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-8px) rotate(-10deg); }
  75% { transform: translateY(-8px) rotate(10deg); }
}
@keyframes sleep-sway {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}

.hamster.idle { animation: idle-bounce 2s ease-in-out infinite; }
.hamster.type { animation: type-shake 0.2s ease-in-out infinite; }
.hamster.eat { animation: eat-nod 0.4s ease-in-out infinite; }
.hamster.dance { animation: dance-jump 0.4s ease-in-out infinite; }
.hamster.sleep { animation: sleep-sway 1s ease-in-out infinite; }

/* 게이지 */
.gauges {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}
.gauge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
}
.gauge-bar {
  flex: 1;
  height: 5px;
  background: #3c3c3c;
  border-radius: 3px;
  overflow: hidden;
}
.gauge-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s ease;
}
.gauge-fill.hunger { background: #e8a030; }
.gauge-fill.happiness { background: #50c878; }
.gauge-fill.energy { background: #5090e8; }

/* 버튼 */
.actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}
.actions button {
  background: #3c3c3c;
  border: 1px solid #555;
  color: #d4d4d4;
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
}
.actions button:hover {
  background: #505050;
}
</style>