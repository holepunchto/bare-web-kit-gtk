# Conventions

Each API maps to one WebKitGTK API, under the same name, and does not combine calls or invent names. This document describes how WebKitGTK's API is translated to JavaScript.

GObject Introspection describes how WebKitGTK maps to languages other than C, and GJS and PyGObject follow it. Where this document gives no rule of its own, such as for which arguments are nullable, the introspection data decides.

## Classes

A class keeps its name without the `WebKit` prefix, so `WebKitWebView` is `WebView` and `WebKitSettings` is `Settings`. The declarations of a class name it after its library, such as `WebKitWebView`.

```js
const { Settings, WebView } = require('bare-web-kit-gtk')
```

A web view is a widget of `bare-gtk`, so it goes anywhere a widget goes, and has every property, method and event that a widget has.

An object lives as long as its wrapper, or as long as WebKitGTK holds it, so nothing that counts references is exposed. An object has one wrapper, so reading the same object twice gives the same wrapper. It is wrapped as the most specific class that this module or bare-gtk binds, going by its GType, so a `WebKitWebView` read through bare-gtk's `get_first_child()` is a `WebView`. Handing an object to WebKitGTK, such as setting `settings`, does not keep its wrapper. WebKitGTK keeps the object, and reading it back after the wrapper is gone gives a new wrapper of the same class. An object keeps its wrapper while the wrapper has a listener or an answer, so an object that WebKitGTK holds keeps reporting its signals without you holding on to it. The wrapper keeps the object alive until its last listener and answer are removed, even once WebKitGTK no longer holds it, so remove them when you are done with an object.

## Constructors

The `new` function of a class, such as `webkit_web_view_new()`, is its constructor, and takes the same arguments in the same order.

```js
// webkit_web_view_new()
const webView = new WebView()

// webkit_settings_new()
const settings = new Settings()
```

A class that WebKitGTK does not let you construct throws a `TypeError` when constructed.

## Properties

A GObject property is a JavaScript property, named in camel case: `enable-developer-extras` is `enableDeveloperExtras`. A property that WebKitGTK only reads is only read. A getter that has no setter and holds no GObject property is a method like any other function, so `webkit_web_view_get_main_resource()` would be `webView.getMainResource()`.

```js
webView.settings.enableDeveloperExtras = true
```

## Methods

A function that takes the object as its first argument is a method, named in camel case without the type prefix: `webkit_web_view_load_uri()` is `webView.loadUri()`.

The other arguments keep their order. Every argument must be given, as C has no overloads. Where WebKitGTK takes `NULL`, the argument takes `null`. Only `null` stands for `NULL`, so `undefined` throws.

```js
// webkit_web_view_load_html(web_view, content, base_uri)
webView.loadHtml('<p>Hello</p>', null)
```

A function that returns nothing returns the object it was called on, so calls can be chained.

An argument of the wrong type throws a `TypeError` before WebKitGTK is called. That includes an object of the wrong class, and `null` where WebKitGTK does not take `NULL`.

## Values

A string is a JavaScript string, and `NULL` is `null`, both ways. WebKitGTK takes a string as a C string, which ends at its first NUL, so a string that holds a NUL throws a `TypeError`.

```js
webView.loadUri('https://example.com/\0') // throws
```

A name keeps the casing that the introspection data gives it, so an acronym is cased as a word: `load_uri` is `loadUri` and `load_html` is `loadHtml`.
