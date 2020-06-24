---
title: 'Improving web performance by reducing LCP using Web Vitals'
date: '2020-06-02'
coverImage: '/images/posts/reducing-lcp-using-web-vitals/web-vitals.png'
---

One of the most amazing things when you are building a website or web application is the launching to production. You have been working in
your project for a long time and you want to make it real and algo want externals users to use it and record some feedback from them in
order to improve.

In addition, you have to be aware that today is not enough having a website looking great in a desktop browser, it must perform well on mobile devices. I considered it at the begining and my development work was always focused on how the website will behave on mobile devices.

However, when I came to ask Google to check my website I got the following:

![image](/images/posts/reducing-lcp-using-web-vitals/first-check.png)

It wasn't perfect at all, but there is something that quickly got my attention: **_Largest Contentful Paint_**.

### Largest Contentful Paint

This is a metric that was recently introduced by Google in [Web Vitals](https://web.dev/vitals). They define it as it follows:

> _The Largest Contentful Paint (LCP) metric reports the render time of the largest content element visible within the viewport._

So, the time needed for rendering the biggest element on your website.

Next step here was to identify what was the element that was causing this big loading time. I found it quickly in the report:

![image](/images/posts/reducing-lcp-using-web-vitals/lcp-element.png)

```javascript
let i = 0;
const a => (c: string, d: any) => return x;
```
