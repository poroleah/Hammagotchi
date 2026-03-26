<template>
  <div class="readme-pane">
    <div class="readme-content">

      <div class="doc-header">
        <div class="doc-logo">🐹</div>
        <div class="doc-title-block">
          <div class="doc-title">Hammagotchi</div>
          <div class="doc-subtitle">Virtual Hamster Companion — 제품 사용설명서</div>
        </div>
        <div class="doc-meta">
          <div>문서번호: HMG-2026-001</div>
          <div>버전: v1.0.0</div>
          <div>발행일: 2026. 03. 26.</div>
        </div>
      </div>

      <div class="warning-box">
        ⚠️ &nbsp;본 제품을 사용하기 전에 이 설명서를 반드시 끝까지 읽으십시오.<br />
        햄스터가 방치될 경우 발생하는 정신적 피해에 대해 제조사는 책임을 지지 않습니다.
      </div>

      <section>
        <div class="section-title">제 1 조 &nbsp;제품 개요</div>
        <p>
          본 제품 <strong>Hammagotchi</strong>는 소프트웨어 개발자의 코딩 세션 중 정서적 안정을 도모하기 위해
          설계된 가상 햄스터 동반자 시스템입니다. 사용자의 키 입력을 실시간으로 감지하여
          햄스터의 상태를 변화시키며, 지속적인 상호작용을 통해 최적의 개발 환경을 조성합니다.
        </p>
        <table>
          <tbody>
            <tr><td class="spec-key">제품명</td><td>Hammagotchi (햄마고치)</td></tr>
            <tr><td class="spec-key">모델번호</td><td>HMG-2026-GOLDEN</td></tr>
            <tr><td class="spec-key">동작 환경</td><td>VS Code 유사 에디터 내부</td></tr>
            <tr><td class="spec-key">캐릭터 종류</td><td>5종 (골든, 그레이, 크림, 블랙, 핑크)</td></tr>
            <tr><td class="spec-key">상태 갱신 주기</td><td>10초</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <div class="section-title">제 2 조 &nbsp;각 부위 명칭 및 기능</div>
        <table>
          <thead><tr><th>부위</th><th>명칭</th><th>기능 설명</th></tr></thead>
          <tbody>
            <tr><td>👁️ 눈</td><td>감정 표시부</td><td>애니메이션 상태에 따라 표정 변화</td></tr>
            <tr><td>🟤 볼</td><td>포켓 저장부</td><td>햄스터 특유의 볼 포켓. 밥을 줄 때 활성화</td></tr>
            <tr><td>👂 귀</td><td>청각 감지부</td><td>키보드 소리를 감지하여 반응 (사실은 장식)</td></tr>
            <tr><td>🤲 팔</td><td>상호작용 수행부</td><td>클릭 시 춤출 때 흔들림</td></tr>
            <tr><td>🦶 발</td><td>이동 보조부</td><td>기능 없음. 귀여움 담당</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <div class="section-title">제 3 조 &nbsp;상태 지표 사양</div>
        <p>본 제품은 아래 3가지 상태 지표를 통해 햄스터의 컨디션을 표시합니다.</p>
        <table>
          <thead><tr><th>지표</th><th>단위</th><th>감소 조건</th><th>복구 방법</th></tr></thead>
          <tbody>
            <tr>
              <td><span class="badge hunger">🍙 배고픔</span></td>
              <td>0 ~ 100</td>
              <td>10초마다 자동 감소 (−1)</td>
              <td>밥주기 버튼 (+30)</td>
            </tr>
            <tr>
              <td><span class="badge happiness">😊 행복도</span></td>
              <td>0 ~ 100</td>
              <td>10초마다 자동 감소 (−0.3)</td>
              <td>타이핑 (+0.5), 쓰다듬기 (+15)</td>
            </tr>
            <tr>
              <td><span class="badge energy">⚡ 에너지</span></td>
              <td>0 ~ 100</td>
              <td>타이핑 시 (−0.2), 자동 (−0.5)</td>
              <td>재우기 버튼 (+40)</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <div class="section-title">제 4 조 &nbsp;조작 방법</div>
        <table>
          <thead><tr><th>조작</th><th>햄스터 반응</th><th>효과</th></tr></thead>
          <tbody>
            <tr><td>⌨️ 키보드 타이핑</td><td>타이핑 애니메이션</td><td>행복도 +0.5 / 에너지 −0.2</td></tr>
            <tr><td>🖱️ 햄스터 클릭</td><td>댄스 애니메이션</td><td>행복도 +15</td></tr>
            <tr><td>🍙 밥주기 버튼</td><td>먹기 애니메이션</td><td>배고픔 +30 / 행복도 +10</td></tr>
            <tr><td>😴 재우기 버튼</td><td>수면 애니메이션</td><td>에너지 +40</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <div class="section-title">제 5 조 &nbsp;캐릭터 선택 방법</div>
        <ol>
          <li>좌측 하단의 <strong>🎨 캐릭터 선택</strong> 버튼을 클릭합니다.</li>
          <li>팝업 창에서 원하는 햄스터 색상을 확인합니다.</li>
          <li>선택할 색상을 <strong>더블클릭</strong>합니다.</li>
          <li>햄스터 색상이 즉시 변경됩니다. 팝업이 자동으로 닫힙니다.</li>
        </ol>
        <table>
          <thead><tr><th>색상명</th><th>색상</th><th>모델번호</th></tr></thead>
          <tbody>
            <tr v-for="(p, i) in PETS" :key="p.id">
              <td>{{ p.name }}</td>
              <td><span class="color-dot" :style="{ background: p.body }"></span></td>
              <td>HMG-2026-{{ p.id.toUpperCase() }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <div class="section-title">제 6 조 &nbsp;이용약관 및 면책조항</div>
        <div class="terms">
          <p>① 본 햄스터는 가상의 존재이며, 실제 동물 복지법의 적용을 받지 않습니다. 단, 사용자의 양심에 따라 정기적인 먹이 공급 및 수면을 권장합니다.</p>
          <p>② 사용자가 장시간 코딩에 몰입하여 햄스터를 방치할 경우, 발생하는 게이지 감소에 대해 제조사는 책임을 지지 않습니다.</p>
          <p>③ 본 제품은 실제 개발 생산성 향상을 보장하지 않습니다. 단, 약간의 귀여움은 보장합니다.</p>
          <p>④ 햄스터를 과도하게 클릭(쓰다듬기)하는 행위는 사용자의 자유이나, 이로 인한 손목 피로에 대해 제조사는 책임을 지지 않습니다.</p>
          <p>⑤ 본 설명서의 내용은 예고 없이 변경될 수 있습니다.</p>
        </div>
      </section>

      <div class="doc-footer">
        <div>© 2026 Hammagotchi Inc. All rights reserved.</div>
        <div>문의: hammy@hammagotchi.dev</div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { PETS } from '@/stores/pet'
</script>

<style scoped>
.readme-pane {
  flex: 1;
  overflow-y: auto;
  background: #1e1e1e;
  padding: 40px 60px;
}

.readme-content {
  max-width: 720px;
  margin: 0 auto;
  color: #c8c8c8;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12.5px;
  line-height: 1.8;
}

/* 헤더 */
.doc-header {
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid #444;
  border-bottom: 2px solid #666;
  padding: 16px 20px;
  margin-bottom: 20px;
}
.doc-logo {
  font-size: 36px;
  line-height: 1;
}
.doc-title-block {
  flex: 1;
}
.doc-title {
  font-size: 20px;
  font-weight: 700;
  color: #e8e8e8;
  letter-spacing: 2px;
}
.doc-subtitle {
  font-size: 11px;
  color: #888;
  margin-top: 2px;
}
.doc-meta {
  text-align: right;
  font-size: 10px;
  color: #666;
  line-height: 1.9;
}

/* 경고 박스 */
.warning-box {
  border: 1px solid #8a6000;
  background: #1e1800;
  color: #c8a040;
  padding: 10px 16px;
  font-size: 11.5px;
  line-height: 1.7;
  margin-bottom: 24px;
}

/* 섹션 */
section {
  margin-bottom: 28px;
}

.section-title {
  font-size: 12px;
  font-weight: 700;
  color: #e8e8e8;
  letter-spacing: 1px;
  border-left: 3px solid #888;
  padding: 4px 10px;
  background: #252526;
  margin-bottom: 12px;
}

p {
  margin: 0 0 10px;
  color: #b0b0b0;
}

ol {
  padding-left: 22px;
  margin: 0 0 12px;
  color: #b0b0b0;
}
ol li { margin-bottom: 5px; }

/* 테이블 */
table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 10px;
  font-size: 12px;
}
th {
  text-align: left;
  padding: 5px 12px;
  background: #2a2a2a;
  color: #999;
  font-weight: 500;
  border: 1px solid #3a3a3a;
  letter-spacing: 0.5px;
}
td {
  padding: 6px 12px;
  border: 1px solid #2e2e2e;
  vertical-align: middle;
  color: #c0c0c0;
}
.spec-key {
  width: 140px;
  color: #888;
  background: #222;
}

/* 뱃지 */
.badge {
  display: inline-block;
  padding: 1px 8px;
  border-radius: 2px;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}
.badge.hunger    { background: #2e2000; color: #e8a030; border: 1px solid #5a3a00; }
.badge.happiness { background: #002210; color: #50c878; border: 1px solid #005020; }
.badge.energy    { background: #001228; color: #5090e8; border: 1px solid #003080; }

/* 색상 점 */
.color-dot {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  vertical-align: middle;
  border: 1px solid #555;
}

/* 약관 */
.terms {
  border: 1px solid #333;
  padding: 12px 16px;
  background: #1a1a1a;
}
.terms p {
  margin: 0 0 8px;
  font-size: 11.5px;
  color: #888;
}
.terms p:last-child { margin-bottom: 0; }

/* 푸터 */
.doc-footer {
  border-top: 1px solid #3a3a3a;
  margin-top: 32px;
  padding-top: 12px;
  font-size: 10px;
  color: #555;
  display: flex;
  justify-content: space-between;
}
</style>
