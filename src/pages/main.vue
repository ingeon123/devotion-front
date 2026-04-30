<template>
  <div class="home-page">
    <header class="header">
      <div class="header__inner">
        <div class="logo-box">
          <div class="logo-box__icon">N</div>
          <span class="logo-box__text">Dev Notion</span>
        </div>

        <nav class="nav">
          <a href="#features" class="nav__link">기능</a>
          <a href="#templates" class="nav__link">템플릿</a>
          <a href="#workflow" class="nav__link">워크플로우</a>
        </nav>

        <div class="header__actions">
          <button type="button" class="btn btn--ghost" @click="moveLogin">
            로그인
          </button>
          <button type="button" class="btn btn--primary" @click="moveStart">
            시작하기
          </button>
        </div>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="hero__inner">
          <div class="hero__content">
            <p class="hero__eyebrow">개발자를 위한 문서 협업 플랫폼</p>
            <h1 class="hero__title">
              개발 산출물을
              <br />
              더 빠르고 체계적으로 관리하세요
            </h1>
            <p class="hero__description">
              요구사항정의서, API 명세서, 회의록, ERD 문서를 템플릿 기반으로 작성하고
              프로젝트별로 관리할 수 있는 개발자 전용 협업 공간입니다.
            </p>

            <div class="hero__buttons">
              <button type="button" class="btn btn--primary btn--large" @click="moveStart">
                무료로 시작하기
              </button>
              <button type="button" class="btn btn--secondary btn--large" @click="moveTemplates">
                템플릿 둘러보기
              </button>
            </div>

            <ul class="hero__tags">
              <li class="tag">요구사항 정의서</li>
              <li class="tag">API 명세서</li>
              <li class="tag">ERD 문서</li>
              <li class="tag">회의록</li>
            </ul>
          </div>

          <div class="hero__preview">
            <div class="preview-card">
              <div class="preview-card__top">
                <div class="preview-card__traffic">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div class="preview-card__title">프로젝트 문서 대시보드</div>
              </div>

              <div class="preview-card__body">
                <aside class="preview-sidebar">
                  <div class="preview-sidebar__title">프로젝트</div>
                  <ul class="preview-sidebar__menu">
                    <li class="is-active">서비스 기획</li>
                    <li>요구사항 정의</li>
                    <li>API 명세</li>
                    <li>ERD 설계</li>
                    <li>회의록</li>
                  </ul>
                </aside>

                <section class="preview-content">
                  <div class="preview-content__header">
                    <span class="badge">Template</span>
                    <h3>개발자용 요구사항 정의서</h3>
                    <p>
                      프로젝트 개요, 사용자 유형, 기능 요구사항, 비기능 요구사항을
                      표준 형식으로 빠르게 작성할 수 있습니다.
                    </p>
                  </div>

                  <div class="preview-grid">
                    <div class="preview-box">
                      <strong>기능 요구사항</strong>
                      <p>문서 생성, 템플릿 적용, 댓글, 권한 관리</p>
                    </div>
                    <div class="preview-box">
                      <strong>진행 상태</strong>
                      <p>초안 작성 중 · 팀원 4명 참여</p>
                    </div>
                    <div class="preview-box preview-box--wide">
                      <strong>최근 편집</strong>
                      <p>API 명세서 섹션이 업데이트되었습니다.</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" class="section">
        <div class="section__inner">
          <div class="section-heading">
            <p class="section-heading__eyebrow">핵심 기능</p>
            <h2 class="section-heading__title">문서 작업 흐름을 하나로 묶었습니다</h2>
            <p class="section-heading__description">
              단순 메모가 아니라 실제 개발 산출물을 작성하고 공유하는 흐름에 맞춰 설계했습니다.
            </p>
          </div>

          <div class="feature-grid">
            <article v-for="feature in featureList" :key="feature.title" class="feature-card">
              <div class="feature-card__icon">{{ feature.icon }}</div>
              <h3 class="feature-card__title">{{ feature.title }}</h3>
              <p class="feature-card__description">{{ feature.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="templates" class="section section--gray">
        <div class="section__inner">
          <div class="section-heading">
            <p class="section-heading__eyebrow">기본 템플릿</p>
            <h2 class="section-heading__title">바로 사용할 수 있는 개발 문서 템플릿</h2>
          </div>

          <div class="template-grid">
            <article v-for="template in templateList" :key="template.name" class="template-card">
              <div class="template-card__head">
                <span class="template-card__label">{{ template.category }}</span>
                <span class="template-card__count">{{ template.count }}</span>
              </div>
              <h3 class="template-card__title">{{ template.name }}</h3>
              <p class="template-card__description">{{ template.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="workflow" class="section">
        <div class="section__inner">
          <div class="workflow-box">
            <div class="workflow-box__content">
              <p class="section-heading__eyebrow">협업 흐름</p>
              <h2 class="section-heading__title">프로젝트 단위로 문서를 정리하고 공유하세요</h2>
              <p class="workflow-box__description">
                문서를 프로젝트에 묶고, 팀원을 초대하고, 템플릿으로 초안을 빠르게 만든 뒤
                댓글과 이력으로 협업할 수 있습니다.
              </p>

              <ol class="workflow-list">
                <li>프로젝트 생성</li>
                <li>템플릿 선택</li>
                <li>문서 작성 및 자동 저장</li>
                <li>팀원 공유 및 피드백</li>
              </ol>
            </div>

            <div class="workflow-box__stats">
              <div class="stat-card">
                <strong>12+</strong>
                <span>기본 템플릿</span>
              </div>
              <div class="stat-card">
                <strong>Project</strong>
                <span>프로젝트별 문서 관리</span>
              </div>
              <div class="stat-card">
                <strong>Role</strong>
                <span>권한 기반 협업 지원</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="cta-section">
        <div class="cta-section__inner">
          <h2>개발 문서 작업을 더 단순하게 시작해보세요</h2>
          <p>
            기획부터 API 설계, 회의록 정리까지 하나의 흐름으로 연결할 수 있습니다.
          </p>
          <button type="button" class="btn btn--primary btn--large" @click="moveStart">
            지금 시작하기
          </button>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import '../assets/styles/main.css'

const router = useRouter()

const featureList = [
  {
    icon: '📄',
    title: '문서 템플릿 제공',
    description:
      '요구사항정의서, API 명세서, ERD 문서, 회의록 등 개발 문서를 템플릿으로 빠르게 생성할 수 있습니다.'
  },
  {
    icon: '🧩',
    title: '블록 기반 편집',
    description:
      '텍스트, 제목, 코드, 표, 체크리스트를 블록 단위로 구성해 유연하게 문서를 작성할 수 있습니다.'
  },
  {
    icon: '👥',
    title: '프로젝트 협업',
    description:
      '프로젝트 단위로 문서를 묶고 팀원별 권한을 설정해 함께 관리할 수 있습니다.'
  },
  {
    icon: '🔎',
    title: '검색과 구조화',
    description:
      '문서 제목과 내용 검색, 트리 구조, 프로젝트별 분류로 필요한 문서를 빠르게 찾을 수 있습니다.'
  }
]

const templateList = [
  {
    category: '기획',
    count: '4개 섹션',
    name: '요구사항 정의서',
    description:
      '프로젝트 개요, 사용자 유형, 기능/비기능 요구사항을 체계적으로 정리합니다.'
  },
  {
    category: '설계',
    count: '5개 섹션',
    name: 'API 명세서',
    description:
      '엔드포인트, 요청/응답 값, 에러 코드, 인증 정책을 일관된 형식으로 정리합니다.'
  },
  {
    category: 'DB',
    count: '3개 섹션',
    name: 'ERD 문서',
    description:
      '테이블 구조, 컬럼 설명, 관계 정의, 인덱스 방향을 문서화할 수 있습니다.'
  },
  {
    category: '협업',
    count: '기본 제공',
    name: '회의록',
    description:
      '회의 내용, 결정 사항, 담당자, 일정 등을 빠르게 정리하고 공유합니다.'
  }
]

const moveLogin = () => {
  router.push('/login')
}

const moveStart = () => {
  router.push('/login')
}

const moveTemplates = () => {
  const target = document.getElementById('templates')
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: #f8fafc;
  color: #1e293b;
}

.header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(248, 250, 252, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e2e8f0;
}

.header__inner {
  max-width: 1200px;
  margin: 0 auto;
  height: 76px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-box {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-box__icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-box__text {
  font-size: 18px;
  font-weight: 700;
}

.nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav__link {
  color: #475569;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
}

.nav__link:hover {
  color: #2563eb;
}

.header__actions {
  display: flex;
  gap: 12px;
}

.btn {
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn--ghost {
  background: transparent;
  color: #334155;
  padding: 12px 16px;
}

.btn--ghost:hover {
  background: #eef2ff;
}

.btn--primary {
  background: #2563eb;
  color: #ffffff;
  padding: 12px 18px;
}

.btn--primary:hover {
  background: #1d4ed8;
}

.btn--secondary {
  background: #e2e8f0;
  color: #0f172a;
  padding: 12px 18px;
}

.btn--secondary:hover {
  background: #cbd5e1;
}

.btn--large {
  height: 52px;
  padding: 0 22px;
  font-size: 15px;
}

.hero {
  padding: 70px 24px 40px;
}

.hero__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 48px;
  align-items: center;
}

.hero__eyebrow,
.section-heading__eyebrow {
  margin: 0 0 12px;
  color: #2563eb;
  font-size: 14px;
  font-weight: 700;
}

.hero__title,
.section-heading__title {
  margin: 0;
  font-size: 48px;
  line-height: 1.2;
  font-weight: 800;
  color: #0f172a;
}

.hero__description,
.section-heading__description,
.workflow-box__description {
  margin-top: 20px;
  color: #475569;
  font-size: 17px;
  line-height: 1.7;
}

.hero__buttons {
  margin-top: 28px;
  display: flex;
  gap: 14px;
}

.hero__tags {
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag {
  padding: 10px 14px;
  border-radius: 999px;
  background: #e0e7ff;
  color: #1d4ed8;
  font-size: 14px;
  font-weight: 600;
}

.hero__preview {
  display: flex;
  justify-content: center;
}

.preview-card {
  width: 100%;
  max-width: 560px;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.12);
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.preview-card__top {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.preview-card__traffic {
  display: flex;
  gap: 6px;
}

.preview-card__traffic span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #cbd5e1;
}

.preview-card__title {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.preview-card__body {
  display: grid;
  grid-template-columns: 180px 1fr;
  min-height: 360px;
}

.preview-sidebar {
  padding: 20px 16px;
  background: #f8fafc;
  border-right: 1px solid #e2e8f0;
}

.preview-sidebar__title {
  font-size: 13px;
  font-weight: 700;
  color: #64748b;
  margin-bottom: 16px;
}

.preview-sidebar__menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.preview-sidebar__menu li {
  padding: 10px 12px;
  border-radius: 10px;
  color: #475569;
  font-size: 14px;
  margin-bottom: 8px;
}

.preview-sidebar__menu li.is-active {
  background: #dbeafe;
  color: #1d4ed8;
  font-weight: 700;
}

.preview-content {
  padding: 24px;
}

.preview-content__header h3 {
  margin: 12px 0 10px;
  font-size: 22px;
  color: #0f172a;
}

.preview-content__header p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: #64748b;
}

.badge {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
}

.preview-grid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.preview-box {
  padding: 18px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.preview-box--wide {
  grid-column: 1 / -1;
}

.preview-box strong {
  display: block;
  margin-bottom: 8px;
  color: #0f172a;
  font-size: 14px;
}

.preview-box p {
  margin: 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.6;
}

.section {
  padding: 100px 24px;
}

.section--gray {
  background: #f1f5f9;
}

.section__inner {
  max-width: 1200px;
  margin: 0 auto;
}

.section-heading {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 48px;
}

.section-heading__title {
  font-size: 38px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.feature-card {
  padding: 28px 24px;
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.feature-card__icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 18px;
}

.feature-card__title {
  margin: 0 0 12px;
  font-size: 20px;
  color: #0f172a;
}

.feature-card__description {
  margin: 0;
  color: #64748b;
  line-height: 1.7;
  font-size: 15px;
}

.template-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.template-card {
  padding: 24px;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
}

.template-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.template-card__label,
.template-card__count {
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
}

.template-card__title {
  margin: 0 0 12px;
  font-size: 20px;
  color: #0f172a;
}

.template-card__description {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: #64748b;
}

.workflow-box {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 24px;
  padding: 36px;
  background: linear-gradient(135deg, #ffffff, #eff6ff);
  border: 1px solid #dbeafe;
  border-radius: 28px;
}

.workflow-list {
  margin: 28px 0 0;
  padding-left: 20px;
  color: #334155;
  line-height: 2;
  font-weight: 600;
}

.workflow-box__stats {
  display: grid;
  gap: 16px;
}

.stat-card {
  padding: 24px;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid #dbeafe;
}

.stat-card strong {
  display: block;
  margin-bottom: 8px;
  font-size: 28px;
  color: #1d4ed8;
}

.stat-card span {
  color: #475569;
  font-size: 14px;
}

.cta-section {
  padding: 0 24px 100px;
}

.cta-section__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 32px;
  border-radius: 28px;
  background: #0f172a;
  text-align: center;
}

.cta-section__inner h2 {
  margin: 0;
  color: #ffffff;
  font-size: 36px;
}

.cta-section__inner p {
  margin: 16px 0 28px;
  color: #cbd5e1;
  font-size: 16px;
}

@media (max-width: 1100px) {
  .hero__inner,
  .workflow-box,
  .feature-grid,
  .template-grid {
    grid-template-columns: 1fr 1fr;
  }

  .hero__content {
    grid-column: 1 / -1;
  }

  .hero__preview {
    grid-column: 1 / -1;
  }
}

@media (max-width: 768px) {
  .header__inner {
    height: auto;
    padding: 18px 20px;
    flex-direction: column;
    gap: 16px;
  }

  .nav {
    gap: 16px;
  }

  .hero__title,
  .section-heading__title,
  .cta-section__inner h2 {
    font-size: 30px;
  }

  .hero__inner,
  .feature-grid,
  .template-grid,
  .workflow-box,
  .preview-card__body {
    grid-template-columns: 1fr;
  }

  .preview-sidebar {
    border-right: none;
    border-bottom: 1px solid #e2e8f0;
  }

  .hero__buttons,
  .header__actions {
    flex-direction: column;
    width: 100%;
  }

  .btn--large,
  .btn--primary,
  .btn--secondary,
  .btn--ghost {
    width: 100%;
  }

  .section {
    padding: 72px 20px;
  }

  .cta-section {
    padding: 0 20px 72px;
  }

  .cta-section__inner {
    padding: 40px 24px;
  }
}
</style>