import GTKWidget = require('bare-gtk/widget')
import WebKitSettings = require('./settings')

/** A widget that shows web content with WebKitGTK, as a `WebKitWebView`. */
interface WebKitWebView extends GTKWidget {
  settings: WebKitSettings

  /** Load `uri`. */
  loadUri(uri: string): this

  /**
   * Load `content` as the page. Relative links resolve against `baseUri`, or nothing when it is
   * `null`.
   */
  loadHtml(content: string, baseUri: string | null): this
}

declare class WebKitWebView {
  /** Create a web view with nothing loaded. */
  constructor()
}

export = WebKitWebView
