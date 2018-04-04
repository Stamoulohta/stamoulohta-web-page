---
title: Projects
content:
    items: @self.children
    order:
        by: default
        dir: desc
    pagination: true
---

# Projects

&nbsp;

&nbsp;

&nbsp;

{% for p in page.collection %}
<!--##{{ p.title }}-->
{% set sum = str_replace("h1", "h2", p.summary) %}
{{ sum }}
{% endfor %}
