---
title: Join us
nav:
  order: 4
  tooltip: Vacancies and how to get in touch
---

# {% include icon.html icon="fa-solid fa-user-plus" %}Join us

We are an interdisciplinary group, and we value enthusiasm, curiosity and a willingness to learn new skills as much as any specific experience on your CV. We welcome applicants from all backgrounds, including those returning from a career break, and we support flexible working.


{%
  include button.html
  type="email"
  text="lisa-maria.needham@warwick.ac.uk"
  link="lisa-maria.needham@warwick.ac.uk"
%}

{%
  include button.html
  type="address"
  tooltip="Our location on Google Maps for easy navigation"
  link="https://maps.app.goo.gl/WLdpzNBhAyYkiYey7"
%}

{% include section.html %}

{% capture col1 %}

{%
  include figure.html
  image="images/photo.jpg"
  caption="Lorem ipsum"
%}

{% endcapture %}

{% capture col2 %}

{%
  include figure.html
  image="images/photo.jpg"
  caption="Lorem ipsum"
%}

{% endcapture %}

{% include cols.html col1=col1 col2=col2 %}

{% include section.html dark=true %}

{% capture col1 %}
Lorem ipsum dolor sit amet  
consectetur adipiscing elit  
sed do eiusmod tempor
{% endcapture %}

{% capture col2 %}
Lorem ipsum dolor sit amet  
consectetur adipiscing elit  
sed do eiusmod tempor
{% endcapture %}

{% capture col3 %}
Lorem ipsum dolor sit amet  
consectetur adipiscing elit  
sed do eiusmod tempor
{% endcapture %}

{% include cols.html col1=col1 col2=col2 col3=col3 %}
