#include <assert.h>
#include <bare.h>
#include <js.h>
#include <utf.h>

#include <webkit/webkit.h>

#include "lib/bridging.h"
#include "lib/settings.h"
#include "lib/web-view.h"

static js_value_t *
bare_web_kit_gtk_exports(js_env_t *env, js_value_t *exports) {
  int err;

  bare_gobject_registry_t *registry = bare_gobject_registry_create(env, exports);

#define V(name, fn) \
  { \
    js_value_t *val; \
    err = js_create_function(env, name, -1, fn, registry, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, exports, name, val); \
    assert(err == 0); \
  }

  V("claim", bare_gobject_claim)
  V("wrapper", bare_gobject_wrapper)
  V("registrySize", bare_gobject_registry_size)
  V("handle", bare_gobject_handle)
  V("adopt", bare_gobject_adopt)

  V("webViewInit", bare_web_kit_gtk_web_view_init)
  V("webViewLoadUri", bare_web_kit_gtk_web_view_load_uri)
  V("webViewLoadHtml", bare_web_kit_gtk_web_view_load_html)
  V("webViewSettings", bare_web_kit_gtk_web_view_settings)

  V("settingsInit", bare_web_kit_gtk_settings_init)
  V("settingsEnableDeveloperExtras", bare_web_kit_gtk_settings_enable_developer_extras)
#undef V

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_int32(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, exports, name, val); \
    assert(err == 0); \
  }
#undef V

  return exports;
}

BARE_MODULE(bare_web_kit_gtk, bare_web_kit_gtk_exports)
