// Char codes rather than a literal string, so the address isn't a plain
// scannable substring in the page source (same approach as the Contact page).
(function () {
  var email = String.fromCharCode(
    116, 101, 114, 114, 121, 107, 105, 109, 119, 111, 114, 107, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109
  );
  var href = 'mailto:' + email + '?subject=' + encodeURIComponent('GCal Widget');
  document.querySelectorAll('.js-email').forEach(function (el) {
    el.href = href;
    el.textContent = email;
  });
  document.querySelectorAll('.js-email-btn').forEach(function (el) {
    el.href = href;
  });
})();
