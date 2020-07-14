---
title: '4 ways to optimize your images for improving web performance'
date: '2020-07-20'
coverImage: '/images/posts/optimize-images-performance/images-performance.png'
---

Images have become the new way for comunication, we manage tons of them everyday in the social media, in the news, in our mobile applications...

Images are everywhere so, when we develop a piece of sotware that has to deal with images, specially a web application, we have to pay attention about how are we managing those images.

In this post I am going to give you 4 quick tips regarding image optimization that can make a significant impact on the performance of your web application.

## Image compression

As you probably guess, this is about reducing image size. Sometimes we use third party images, and we don't take care about sizes. I would say that the size of images is usually larger than we need.

There are plenty of tools for that purpose, in my case I recommend [imagemin](https://www.npmjs.com/package/imagemin), in its cli version [imagemin-cli](https://www.npmjs.com/package/imagemin-cli)

It is super easy to use and I have experienced how it reduces image size without a remarkable losing of quality.

## Using `srcset` and `sizes` attributes

Using these two new attributes we can make our images responsive so they can behave differently for different screen sizes.

With `srcset` we set which images are available for being picked up by the browser depending on the current screen resolution.

As you can see, every entry within `srcset` is a combination of:

- Image path
- A space
- Image real size expressed in _w_, not in _px_.

By using `sizes`, we set the media conditions that will match with each of the conditons defined previously on `srcset`.

So, if we define our image in the following way:

```html
<img srcset="fjfdev-small.jpg 480x, fjfdev-medium.jpg 800x" sizes="(max-width: 500px) 480px, 800px" alt="fjfdev testing image" />
```

It means that:

- The browser can choose between _fjfedev-small.jpg_ and _fjfedev-medium.jpg_ according to the conditions we have in **sizes**.
- When _(max-width: 500px)_ is triggered, we tell the browser that the best image width to chose is 480px, if not, we tell the browser that **800px** will be the better option.

So when the browser comes to our page and sees that `<img>` tag, it evaluates the first true media condition set in sizes, then, it looks the slot where the image is going to be displayed and it puts there the image that has the same size.

If there is not an image with that size, the browser will pick a bigger one among the ones we have defined.

## Use a external CDN

Maybe this is not a solution for small or medium web applications, but if your application is dealing with hundreds of images maybe you should consider to use a _CDN (Content Delivery Network)_ because the difference will be more measurable.

Using a CDN can provide you a full set of tools for managing your images. Not just a solution for storage but a way for manipulating them, so you can transform your images into different sizes, convert them into new formats and even more (those features could be different depeding on the CDN provider).

And the most important thing, the CDN will take care for serving your images as fast as possible, taking into account the region where the request comes from so the image can be delivered from the server with the best location.

## Check new image formats for the web

There are a couple of new image formats ([JPEG 2000](https://jpeg.org/jpeg2000/index.html), [JPEG XR](https://jpeg.org/jpegxr), or [WebP](https://developers.google.com/speed/webp/?hl=en-EN)) which can provide a better compresion that the common JPG or PNG that are usually used.

This is specially relevant in mobile devices, where loading images faster means less cellular data consumed.

If you want to learn more about these new image formats, bear in mind compatibiliy, not all of them are cross browser compatible so you might need to load images in different formats depending on the browser used.

## Recap

Here I have shown you 4 tips for optimizing images and getting a better performance that have helped me in different projects.

Depending of the project, you might need to put attention to all of them or maybe to just a few. I hope you have found it interesting and useful for your projects. &#x1F600;
