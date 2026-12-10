const { test } = require('bare-tap')
const { Fixed, Widget, Window } = require('bare-gtk')
const { Settings, WebView } = require('.')

test('is a widget', (t) => {
  t.ok(new WebView() instanceof Widget)
})

test('is the same web view wherever GTK gives it back', (t) => {
  const webView = new WebView()
  const fixed = new Fixed()

  webView.insertBefore(fixed, null)

  t.ok(fixed.getFirstChild() === webView, 'as a child')

  webView.unparent()

  const window = new Window()

  t.teardown(() => window.destroy())

  window.child = webView

  t.ok(window.child === webView, 'as the child of a window')
})

test('is a web view when GTK gives it back after its wrapper is gone', async (t) => {
  const fixed = new Fixed()

  await collect(addWebView(fixed))

  const webView = fixed.getFirstChild()

  t.ok(webView instanceof WebView, 'a web view')
  t.equal(webView.settings.enableDeveloperExtras, false, 'with its settings')
})

function addWebView(parent) {
  const webView = new WebView()

  webView.insertBefore(parent, null)

  return new WeakRef(webView)
}

test('gives back settings it was handed after their wrapper is gone', async (t) => {
  const webView = new WebView()

  await collect(handSettings(webView))

  t.ok(webView.settings instanceof Settings, 'as settings')
  t.equal(webView.settings.enableDeveloperExtras, true, 'with their values')
})

function handSettings(webView) {
  const settings = new Settings()

  settings.enableDeveloperExtras = true

  webView.settings = settings

  return new WeakRef(settings)
}

test('round trips its settings', (t) => {
  const webView = new WebView()
  const settings = webView.settings

  t.equal(settings.enableDeveloperExtras, false, 'off by default')

  settings.enableDeveloperExtras = true

  t.ok(webView.settings === settings, 'same wrapper')
  t.equal(webView.settings.enableDeveloperExtras, true, 'on')
})

test('takes constructed settings', (t) => {
  const webView = new WebView()
  const settings = new Settings()

  settings.enableDeveloperExtras = true

  webView.settings = settings

  t.ok(webView.settings === settings, 'same wrapper')
  t.equal(webView.settings.enableDeveloperExtras, true, 'their values')
})

test('takes only settings', (t) => {
  const webView = new WebView()

  t.throws(
    () => {
      webView.settings = null
    },
    TypeError,
    'not null'
  )
  t.throws(
    () => {
      webView.settings = new WebView()
    },
    TypeError,
    'not a web view'
  )
})

test('loads HTML with or without a base URI', (t) => {
  const webView = new WebView()

  t.ok(webView.loadHtml('<p>Hello</p>', null) === webView, 'without')
  t.ok(webView.loadHtml('<p>Hello</p>', 'https://example.com/') === webView, 'with')

  t.throws(() => webView.loadHtml('<p>Hello</p>'), TypeError, 'a base URI or null, not undefined')
  t.throws(() => webView.loadHtml(null, null), TypeError, 'content, not null')
})

test('loads only strings without a NUL', (t) => {
  const webView = new WebView()

  t.throws(() => webView.loadUri(42), TypeError, 'a URI, not a number')
  t.throws(() => webView.loadUri('https://example.com/\0'), TypeError, 'a URI')
  t.throws(() => webView.loadHtml('<p>\0</p>', null), TypeError, 'content')
  t.throws(
    () => webView.loadHtml('<p>Hello</p>', 'https://example.com/\0'),
    TypeError,
    'a base URI'
  )
  t.throws(() => webView.loadHtml('<p>Hello</p>', 42), TypeError, 'a base URI, not a number')
})

// Nothing can ask for a garbage collection, so this allocates until the target
// of `ref` is collected, and throws if it is not.
async function collect(ref) {
  let garbage = []

  for (let rounds = 0; ref.deref() !== undefined; rounds++) {
    if (rounds === 500) throw new Error('The target was not collected')

    garbage.push(new Array(1e6).fill(0))

    if (garbage.length > 16) garbage = []

    await new Promise((resolve) => setTimeout(resolve, 0))
  }
}
