---
title: News
layout: profile
section: news
permalink: /news/
description: Research news, awards and presentations from Víctor Sabanza-Gil.
---

<header class="page-intro"><h1>News</h1></header>
<div class="news-list">
  {% assign updates = site.news | sort: 'date' | reverse %}
  {% for post in updates %}
  <article>
    <a class="news-entry" href="{{ post.url | relative_url }}">
      <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%-d %b %Y' }}</time>
      <div>
        <h2>{{ post.title | escape }}</h2>
        {% if post.summary %}<p>{{ post.summary | escape }}</p>{% endif %}
      </div>
      {% if post.image %}
      <img src="{{ post.image | prepend: '/images/' | relative_url }}" alt="{{ post.image_alt | escape }}" loading="lazy">
      {% endif %}
      <span aria-hidden="true">→</span>
    </a>
  </article>
  {% endfor %}
</div>
