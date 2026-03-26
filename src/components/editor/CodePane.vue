<template>
  <div class="codepane">
    <div class="line-numbers">
      <span v-for="n in lineCount" :key="n">{{ n }}</span>
    </div>
    <div class="code-area">
      <textarea
        spellcheck="false"
        @input="onInput"
        @keydown="pet.onKeyPress"
        @scroll="syncScroll"
        ref="textareaRef"
        placeholder="// 코드를 입력하세요..."
      />
      <pre class="highlight-layer" ref="preRef"><code
        class="language-javascript"
        v-html="highlighted"
      /></pre>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePetStore } from '@/stores/pet'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import python from 'highlight.js/lib/languages/python'
import typescript from 'highlight.js/lib/languages/typescript'
import css from 'highlight.js/lib/languages/css'
import xml from 'highlight.js/lib/languages/xml'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'
import 'highlight.js/styles/vs2015.css'

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('python', python)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('css', css)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('json', json)
hljs.registerLanguage('bash', bash)

const pet = usePetStore()
const code = ref('')
const textareaRef = ref(null)
const preRef = ref(null)

const lineCount = computed(() => {
  const lines = code.value.split('\n').length
  return Math.max(20, lines)
})

const highlighted = computed(() => {
  if (!code.value) return ''
  return hljs.highlightAuto(code.value).value
})

function onInput(e) {
  code.value = e.target.value
  console.log('input:', code.value)
}

function syncScroll() {
  if (preRef.value && textareaRef.value) {
    preRef.value.scrollTop = textareaRef.value.scrollTop
    preRef.value.scrollLeft = textareaRef.value.scrollLeft
  }
}

</script>

<style scoped>
.codepane {
  flex: 1;
  display: flex;
  overflow: hidden;
  background: #1e1e1e;
}

.line-numbers {
  display: flex;
  flex-direction: column;
  padding: 16px 8px;
  color: #858585;
  font-size: 14px;
  line-height: 21px;
  text-align: right;
  min-width: 40px;
  user-select: none;
  border-right: 1px solid #2d2d2d;
}

.code-area {
  flex: 1;
  position: relative;
  overflow: hidden;
}

textarea {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 16px;
  background: transparent;
  border: none;
  outline: none;
  color: transparent;
  caret-color: #aeafad;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  line-height: 21px;
  resize: none;
  z-index: 2;
  white-space: pre;
  overflow: auto;
}

pre.highlight-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 16px;
  margin: 0;
  background: transparent;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  line-height: 21px;
  pointer-events: none;
  z-index: 1;
  white-space: pre;
  overflow: hidden;
}


pre.highlight-layer code {
  background: transparent !important;
  padding: 0;
  font-size: 14px;
  font-family: 'JetBrains Mono', monospace;
  line-height: 21px;
}

textarea::placeholder {
  color: #555;
}
</style>