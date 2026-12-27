---
layout: page
title: Moments
hide_title: true
permalink: /activities/
nav: true
nav_order: 6
---

<style>
  .post-title {
    display: none;
  }

  .moments-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
  }

  .moments-toolbar h1 {
    margin: 0;
    font-size: clamp(1.5rem, 4vw, 2.125rem);
    font-weight: 700;
  }

  .moments-toolbar .moment-publish {
    background: #ac0a99;
    color: #fff;
    border-radius: 6px;
    padding: 10px 16px;
    line-height: 1.5;
    font-weight: 600;
    white-space: nowrap;
  }

  .moments-toolbar .moment-publish:hover,
  .moments-toolbar .moment-publish:focus-visible {
    background: #890779;
    color: #fff;
    text-decoration: none;
  }

  .activities-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 30px;
  }

  .activities-grid > div {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .moment-cover {
    display: grid;
    place-items: center;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 8px;
    background: var(--global-code-bg-color);
    color: var(--global-theme-color);
  }

  #moment-detail {
    max-width: 900px;
    margin: auto;
    overflow-wrap: anywhere;
  }

  #moment-detail p {
    white-space: pre-wrap;
    line-height: 1.9;
  }

  .moment-photos {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .moment-photos img {
    width: 100%;
    border-radius: 8px;
  }

  .moment-photos a:first-child:nth-last-child(odd) {
    grid-column: 1 / -1;
  }

  .activities-grid > div > p {
    margin: 10px 0 0 !important;
    text-align: center;
  }

  @media (max-width: 768px) {
    .activities-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 576px) {
    .moments-toolbar .moment-publish {
      font-size: 0.875rem;
      padding: 12px 10px;
    }

    .activities-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

<section id="moment-detail" hidden></section>
<div id="moment-list">
<div class="moments-toolbar">
  <h1>Moments</h1>
  <a class="moment-publish" href="https://moments-admin.yangzewen21.workers.dev/new" rel="noreferrer" title="仅站主可登录发布">＋ 发布新动态</a>
</div>
<p id="moment-status" role="status" hidden></p>
<div class="activities-grid">

  <div data-day="2026-12-03">
    <a href="/activities/bar-night-at-placa-catalunya/">
      <img src="/assets/img/bar-night-at-placa-catalunya-1.jpg" alt="加泰罗尼亚广场的酒吧之夜" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/bar-night-at-placa-catalunya/"><strong>加泰罗尼亚广场的酒吧之夜</strong></a>
    </p>
  </div>

  <div data-day="2026-10-18">
    <a href="/activities/weekend-notes/">
      <img src="/assets/img/weekend-notes.jpg" alt="咖啡厅内的电脑、平板和咖啡" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/weekend-notes/"><strong>周末随记</strong></a>
    </p>
  </div>

  <div data-day="2026-10-14">
    <a href="/activities/international-food-exchange/">
      <img src="/assets/img/international-food-exchange.jpg" alt="课题组成员分享各国食物" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/international-food-exchange/"><strong>课题组国际饮食交流</strong></a>
    </p>
  </div>

  <div data-day="2026-10-09">
    <a href="/activities/friday-group-gathering/">
      <img src="/assets/img/friday-group-gathering.jpg" alt="课题组成员周五聚会合影" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/friday-group-gathering/"><strong>周五课题组小聚</strong></a>
    </p>
  </div>

  <div data-day="2026-10-09">
    <a href="/activities/waiting-for-news/">
      <img src="/assets/img/waiting-for-news.jpg" alt="窗外晴朗安静的校园景色" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/waiting-for-news/"><strong>等待的日子</strong></a>
    </p>
  </div>

  <div data-day="2026-09-16">
    <a href="/activities/analyzing-data-with-animation/">
      <img src="/assets/img/data-analysis-with-gif.gif" alt="用动图分析数据" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/analyzing-data-with-animation/"><strong>用动图分析数据</strong></a>
    </p>
  </div>

  <div data-day="2026-09-07">
    <a href="/activities/beer-weekend-after-submission/">
      <img src="/assets/img/beer-weekend-after-submission-1.jpg" alt="清爽周末" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/beer-weekend-after-submission/"><strong>清爽周末</strong></a>
    </p>
  </div>

  <div data-day="2026-09-01">
    <a href="/activities/model-development-journey/">
      <img src="/assets/img/model-development-journey.png" alt="模型开发的路程" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; object-position: left center; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/model-development-journey/"><strong>模型开发的路程</strong></a>
    </p>
  </div>

  <div data-day="2026-08-31">
    <a href="/activities/conflicted-feelings-in-barcelona/">
      <img src="/assets/img/conflicted-feelings-in-barcelona.jpg" alt="矛盾的心情" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/conflicted-feelings-in-barcelona/"><strong>矛盾的心情</strong></a>
    </p>
  </div>

  <div data-day="2026-08-20">
    <a href="/activities/after-dinner-gathering/">
      <img src="/assets/img/after-dinner-gathering-1.png" alt="晚饭后的短聚" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/after-dinner-gathering/"><strong>晚饭后的短聚</strong></a>
    </p>
  </div>

  <div data-day="2026-08-08">
    <a href="/activities/europe-trip-with-my-wife/">
      <img src="/assets/img/europe-trip-colosseum.jpg" alt="和老婆的欧洲之旅" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/europe-trip-with-my-wife/"><strong>和老婆的欧洲之旅</strong></a>
    </p>
  </div>

  <div data-day="2026-08-02">
    <a href="/activities/cat-at-home/">
      <img src="/assets/img/cat-at-home.png" alt="家里留守的小猫咪" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/cat-at-home/"><strong>家里留守的小猫咪</strong></a>
    </p>
  </div>

  <div data-day="2026-07-29">
    <a href="/activities/dinner-with-my-supervisors-family/">
      <img src="/assets/img/dinner-with-supervisors-family.jpg" alt="感谢导师一家的招待" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/dinner-with-my-supervisors-family/"><strong>感谢导师一家的招待</strong></a>
    </p>
  </div>

  <div data-day="2026-06-27">
    <a href="/activities/a-relaxing-coffee-moment/">
      <img src="/assets/img/a-relaxing-coffee-moment.jpg" alt="咖啡惬意时刻" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/a-relaxing-coffee-moment/"><strong>咖啡惬意时刻</strong></a>
    </p>
  </div>

  <div data-day="2026-06-17">
    <a href="/activities/a-terrible-day/">
      <img src="/assets/img/a-terrible-day.jpg" alt="心情糟糕透了！" style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/a-terrible-day/"><strong>心情糟糕透了！</strong></a>
    </p>
  </div>

  <div data-day="2026-04-02">
    <a href="/activities/drinking-with-daniel/">
      <img src="/assets/img/drinking-with-daniel.jpg" style="width: 100%; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/drinking-with-daniel/"><strong>Drinking with Daniel</strong></a>
    </p>
  </div>

  <div data-day="2026-03-22">
    <a href="/activities/calcot-party/">
      <img src="/assets/img/calcot-party.jpg" style="width: 100%; border-radius: 8px;">
    </a>
    <p style="margin-top: 10px; font-size: 1.1em;">
      <a href="/activities/calcot-party/"><strong>Calcot party</strong></a>
    </p>
  </div>

</div>
</div>
<script defer src="{{ '/assets/js/public-moments.js' | relative_url }}"></script>
