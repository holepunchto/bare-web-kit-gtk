import GObject = require('bare-gtk/object')

/** The settings of a web view, as a `WebKitSettings`. */
interface WebKitSettings extends GObject {
  /** Whether the web inspector can be opened from the context menu. Defaults to `false`. */
  enableDeveloperExtras: boolean
}

declare class WebKitSettings {
  /** Create settings with the default values. */
  constructor()
}

export = WebKitSettings
