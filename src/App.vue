<template>
  <header class="header">
    <RouterLink to="/" class="logo">MarketScope</RouterLink>
    <span class="notice">가상 데이터 기반 포트폴리오 프로젝트</span>
  </header>

  <main class="content">
    <RouterView />
  </main>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--line);
}

.logo {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}

.notice {
  font-size: 12px;
  color: var(--sub);
}

.content {
  padding: 24px;
}
</style>
