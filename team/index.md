---
title: Team
nav:
  order: 1
  tooltip: About our team
---

# {% include icon.html icon="fa-solid fa-users" %}Team

The Needham Lab is a new research group in the Department of Chemistry at the University of Warwick. We bring together chemistry, physics and biology to build new single-molecule technologies, and we're growing. [Find out about joining us](../join-us).

{% include section.html %}

{% include list.html data="members" component="portrait" filter="role == 'principal-investigator'" %}
{% include list.html data="members" component="portrait" filter="role != 'principal-investigator'" %}
