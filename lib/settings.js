const GObject = require('bare-gtk/object')
const registry = require('bare-gobject-registry')
const wrap = require('bare-gtk/wrap')
const binding = require('../binding')

module.exports = exports = class WebKitSettings extends GObject {
  constructor(opts) {
    super(opts)

    // Settings that bare-gtk wraps from their tag have no tag of ours yet.
    if (this._settings === undefined) this._settings = registry.adopt(binding, this)
  }

  _init(opts) {
    const { webKitTag = binding.settingsInit() } = opts

    this._settings = webKitTag

    this._settingsToken = binding.claim(this._settings, this)

    return binding.handle(this._settings)
  }

  get enableDeveloperExtras() {
    return binding.settingsEnableDeveloperExtras(this._settings)
  }

  set enableDeveloperExtras(value) {
    binding.settingsEnableDeveloperExtras(this._settings, value)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: WebKitSettings },

      enableDeveloperExtras: this.enableDeveloperExtras
    }
  }
}

wrap.register('WebKitSettings', exports)
