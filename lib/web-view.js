const GTKWidget = require('bare-gtk/widget')
const registry = require('bare-gobject-registry')
const wrap = require('bare-gtk/wrap')
const binding = require('../binding')
const WebKitSettings = require('./settings')

module.exports = exports = class WebKitWebView extends GTKWidget {
  constructor(opts) {
    super(opts)

    // A web view that bare-gtk wraps from its tag has no tag of ours yet.
    if (this._webView === undefined) this._webView = registry.adopt(binding, this)
  }

  _init(opts) {
    this._webView = binding.webViewInit()

    this._webViewToken = binding.claim(this._webView, this)

    return binding.handle(this._webView)
  }

  get settings() {
    const webKitTag = binding.webViewSettings(this._webView)

    return binding.wrapper(webKitTag) || new WebKitSettings({ webKitTag })
  }

  set settings(value) {
    binding.webViewSettings(this._webView, value._settings)
  }

  loadUri(uri) {
    binding.webViewLoadUri(this._webView, uri)

    return this
  }

  loadHtml(content, baseUri) {
    binding.webViewLoadHtml(this._webView, content, baseUri)

    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: WebKitWebView }
    }
  }
}

wrap.register('WebKitWebView', exports)
