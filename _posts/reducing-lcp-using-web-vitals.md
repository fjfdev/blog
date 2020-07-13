---
title: '5 ways to optimize your images for improving web performance'
date: '2020-07-20'
coverImage: '/images/posts/reducing-lcp-using-web-vitals/web-vitals.png'
---

Images has become the new way for comunication, we manage tons of them everyday directly or not in our social media, in the news, in our mobile applications.

Images are everywhere so, when we develop a piece of sotware that has to manage images, specially a web application, we have to pay attention about how are we managing our images.

In this post I am going to give you X quick tips regarding image optimization that can make a significant impact on the performance of your web application

### Image compression

As you probably guess, this is about reducing image size. Sometimes we use third party images, and don't take care about sizes. I would say that the size of images is usually larger than we need.

There are plenty of tools for that purpose, in my case I recommend [imagemin](https://www.npmjs.com/package/imagemin), in its cli version [imagemin-cli](https://www.npmjs.com/package/imagemin-cli)

It is super easy to use and I have experienced how it reduces image sizing without a remarkable losing of quality.

### Using `srcset` and `sizes` attributes

With these two new attributes we can make our images responsive so they can behave differently for different screen sizes.

With `srcset` attribute we can set which images are available for being picked up by the browser depending on the current screen resolution.

we want to display according to the current display resolution.

Using `sizes` we set the media conditions that will trigger an image change based con conditons defined previously on `srcset`.

So, if we define our image in the following way:

```html
<img srcset="fjfdev-480w.jpg 480w, fjfdev-800w.jpg 800w" sizes="(max-width: 600px) 480px, 800px" src="fjfdev-800w.jpg" alt="fjfdev testing image" />
```

It means that:

- We have an default image _fjfedev-800w.jpg_.
- The browser can choose between _fjfedev-800w.jpg_ and _fjfedev-480w.jpg_ according to the conditions we have in **sizes**.
- When _(max-width: 600px)_ is triggered, we tell the browser that the best image width to chose is 480px, if not, we tell the browser that **800px** will be the better option.

### Use a external CDN

### Check new image formats for the web
