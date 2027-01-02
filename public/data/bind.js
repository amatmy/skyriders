/**
 * Populates every [data-bind="group.key"] node from Payload data
 * (window.__PAYLOAD_DATA__) without fetching static JSON files.
 * Decodes HTML entities so "&amp;" renders as "&".
 */
(function () {
  const get = (obj, path) =>
    path.split('.').reduce((a, k) => (a && a[k] !== undefined ? a[k] : undefined), obj);

  const decode = (val) =>
    typeof val === 'string'
      ? val
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
      : val;

  const apply = (data) => {
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const val = get(data, el.dataset.bind);
      if (val !== undefined) el.textContent = decode(val);
    });
  };

  if (window.__PAYLOAD_DATA__) {
    apply(window.__PAYLOAD_DATA__);
    return;
  }
  console.warn('[bind.js] Missing window.__PAYLOAD_DATA__');
})();
