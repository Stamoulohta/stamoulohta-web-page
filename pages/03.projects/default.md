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
{{ p.title }}
{% endfor %}
