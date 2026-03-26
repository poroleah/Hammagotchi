import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const PETS = [
  { id: 'golden', name: '골든', body: '#cc8844', belly: '#f2c87a', earInner: '#f5b8a8', cheek: '#e8a07a', nose: '#b04040' },
  { id: 'grey',   name: '그레이', body: '#8a8686', belly: '#d8d2cc', earInner: '#c4a8a4', cheek: '#c09090', nose: '#7a5050' },
  { id: 'cream',  name: '크림',  body: '#d8c8aa', belly: '#f5eedc', earInner: '#f0c0b0', cheek: '#e8a898', nose: '#c07060' },
  { id: 'black',  name: '블랙',  body: '#5a4848', belly: '#8a7070', earInner: '#7a6060', cheek: '#9a7070', nose: '#3a2020' },
  { id: 'pink',   name: '핑크',  body: '#e89aac', belly: '#f5d0dc', earInner: '#f5b0c0', cheek: '#f08898', nose: '#c05070' },
]

export const usePetStore = defineStore('pet', () => {
  // 🐹 기본 상태
  const name = ref('Hammy')
  const petType = ref('golden')
  const showSelector = ref(false)
  const activeTab = ref('code')
  const hunger = ref(85)      // 배고픔 0~100, 낮을수록 배고픔
  const happiness = ref(50)  // 행복도 0~100
  const energy = ref(90)      // 에너지 0~100
  const commits = ref(0)      // 오늘 먹이 준 횟수
  const keystrokes = ref(0)   // 총 타이핑 수
  const animation = ref('idle') // idle | type | eat | dance | sleep

  // 💬 하단 상태바 메시지
const statusMessage = computed(() => {
  if (hunger.value < 20) return `🍙 ${name.value}가 배고파요...`
  if (energy.value < 20) return `💤 ${name.value}가 졸려요...`
  if (keystrokes.value % 50 === 0 && keystrokes.value > 0) return `🔥 열심히 코딩 중...`
  if (happiness.value > 90) return `✅ 오늘 커밋 ${commits.value}개 완료`
  return `🐹 ${name.value} 재직 중`
})

  // ⌨️ 타이핑할 때
  function onKeyPress() {
    keystrokes.value++
    happiness.value = Math.min(100, happiness.value + 0.5)
    energy.value = Math.max(0, energy.value - 0.2)
    animation.value = 'type'
    setTimeout(() => { animation.value = 'idle' }, 500)
  }

  // 🍙 먹이주기
  function feed() {
    hunger.value = Math.min(100, hunger.value + 30)
    happiness.value = Math.min(100, happiness.value + 10)
    commits.value++
    animation.value = 'eat'
    setTimeout(() => { animation.value = 'idle' }, 1500)
  }

  // 🖱️ 쓰다듬기
  function poke() {
    happiness.value = Math.min(100, happiness.value + 15)
    animation.value = 'dance'
    setTimeout(() => { animation.value = 'idle' }, 1200)
  }

  // 😴 재우기
  function sleep() {
    energy.value = Math.min(100, energy.value + 40)
    animation.value = 'sleep'
    setTimeout(() => { animation.value = 'idle' }, 2000)
  }

  // ⏰ 시간 경과 (10초마다 자동 감소)
  function tick() {
    hunger.value = Math.max(0, hunger.value - 1)
    energy.value = Math.max(0, energy.value - 0.5)
    happiness.value = Math.max(0, happiness.value - 0.3)
  }

  function setPetType(id) { petType.value = id }

  // 타이머 시작
  function startTimer() {
    setInterval(tick, 10000)
  }

  return {
    name, hunger, happiness, energy,
    commits, keystrokes, animation, petType, showSelector, activeTab,
    statusMessage,
    onKeyPress, feed, poke, sleep, startTimer, setPetType
  }
})