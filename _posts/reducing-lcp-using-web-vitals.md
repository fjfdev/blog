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

This meaure is applied to the following items:

- `<img>` elements
- `<image>` elements inside an `<svg>` element
- `<video>` elements
- Loading images using `url()` function within _background-image_ property.
- Block-level elements containing text nodes or other inline-level text elements children.

However, this list could be update in future iterations.

### Improving LCP

After having a look at the common causes of a poor LCP:

- Slow server response times
- Render-blocking JavaScript and CSS
- Slow resource load times
- Client-side rendering

And checking the report for the LCP in my project:

![image](/images/posts/reducing-lcp-using-web-vitals/lcp-element.png)

It was clear to me that my problem was related to a _slow resource load times_ and thanks to the lighthouse report, I knew exactly the point for taking action in order to improve the metrics.

### Image optimization

There are different ways for optimize your images in order to gain performance. In my case, I just needed to focus on two actions:

- Image compression
- Using of `srcset` attribute

#### Image compression

As you probably guess, this is about to reduce image size. Sometimes we use third party images, and don't take care about sizes, however I would say that the size of images is usually larger than we need.

There are plenty of tools for that porpuse, in my case I used [imagemin](https://www.npmjs.com/package/imagemin), in its cli version [imagemin-cli](https://www.npmjs.com/package/imagemin-cli)

It is super easy to use and it allowed me to reduce image sizing without a remarkable losing of quality.

#### `srcset` attribute

Here it comes a key concept which could be crutial for reducing LCP.

`srcset` attribute will help us by using responsive images. We can set which images we want to display according to the current display resolution.

We achieve this by using both `srcset` and `sizes`:

With `srcset` we are defining which are the images (and its width) that are going to be displayed.

Using `sizes` we set the media conditions that will trigger an image change based con conditons defined previously on `srcset`.

So, if we define our image in the following way:

```html
<img srcset="fjfdev-480w.jpg 480w, fjfdev-800w.jpg 800w" sizes="(max-width: 600px) 480px, 800px" src="fjfdev-800w.jpg" alt="fjfdev testing image" />
```

It means that:

- We have an default image _fjfedev-800w.jpg_.
- The browser can choose between _fjfedev-800w.jpg_ and _fjfedev-480w.jpg_ according to the conditions we have in **sizes**.
- When _(max-width: 600px)_ is triggered, we tell the browser that the best image width to chose is 480px, if not, we tell the browser that **800px** will be the better option.
