/* Meta ad budget calculator. Fills every <div data-budget-calculator>.
   Pricing rule: setup covers the first 7 days; after that the fee is 20% of
   the ad budget for the remaining days. The ad budget itself goes to Meta. */
(function () {
  var SETUP = 1000, SETUP_DAYS = 7, FEE_RATE = 0.2;
  var BUDGETS = [150, 200, 300, 500], DAYS = [7, 15, 30];
  var MAX_BUDGET = 100000, MAX_DAYS = 365;
  var WHATSAPP = '917009732517';

  function calculate(perDay, days) {
    var extraDays = Math.max(0, days - SETUP_DAYS);
    var budget = perDay * days, extraBudget = perDay * extraDays;
    var fee = Math.round(extraBudget * FEE_RATE);
    return {
      budget: budget, setup: SETUP, extraDays: extraDays, extraBudget: extraBudget,
      fee: fee, charges: SETUP + fee, total: budget + SETUP + fee
    };
  }
  function inr(n) { return '₹' + n.toLocaleString('en-IN'); }
  function plural(n) { return n + (n === 1 ? ' day' : ' days'); }

  function choices(name, legend, values, selected, label, customLabel, max) {
    return '<fieldset><legend>' + legend + '</legend><div class="bc-options">' +
      values.map(function (v) {
        return '<label class="bc-chip"><input type="radio" name="' + name + '" value="' + v + '"' +
          (v === selected ? ' checked' : '') + '><span>' + label(v) + '</span></label>';
      }).join('') +
      '<label class="bc-chip"><input type="radio" name="' + name + '" value="custom"><span>Custom</span></label></div>' +
      '<label class="bc-custom" data-custom="' + name + '" hidden><span>' + customLabel + '</span>' +
      '<input type="number" inputmode="numeric" min="1" max="' + max + '" step="1"></label></fieldset>';
  }

  function mount(root, index) {
    var b = 'bc-budget-' + index, d = 'bc-days-' + index;
    root.innerHTML = '<div class="bc"><form class="bc-form" novalidate>' +
      choices(b, 'Ad budget per day', BUDGETS, 150, inr, 'Your budget per day (₹)', MAX_BUDGET) +
      choices(d, 'How many days should the ad run?', DAYS, 15, plural, 'Number of days', MAX_DAYS) +
      '<p class="bc-help">The ₹1,000 setup covers our work for the first 7 days. After that, our fee is 20% of the ad budget for the remaining days.</p>' +
      '</form><div class="bc-result" aria-live="polite"></div></div>';
    var form = root.querySelector('form'), out = root.querySelector('.bc-result');

    function read(name, max) {
      var picked = form.querySelector('input[name="' + name + '"]:checked').value;
      var box = form.querySelector('[data-custom="' + name + '"]');
      box.hidden = picked !== 'custom';
      var value = Number(picked === 'custom' ? box.querySelector('input').value : picked);
      return value >= 1 && value <= max && Math.floor(value) === value ? value : null;
    }
    function row(label, detail, amount, cls) {
      return '<div class="bc-row' + (cls ? ' ' + cls : '') + '"><dt>' + label +
        '<small>' + detail + '</small></dt><dd>' + amount + '</dd></div>';
    }
    function update() {
      var perDay = read(b, MAX_BUDGET), days = read(d, MAX_DAYS);
      if (perDay === null || days === null) {
        out.innerHTML = '<p class="bc-empty">' + (perDay === null
          ? 'Enter a budget per day in whole rupees, from ₹1 to ₹1,00,000.'
          : 'Enter the number of days, from 1 to 365.') + '</p>';
        return;
      }
      var r = calculate(perDay, days);
      var text = 'Hello, I used the budget calculator on your website.\n' +
        'Ad budget: ' + inr(perDay) + ' per day for ' + plural(days) + ' = ' + inr(r.budget) + '\n' +
        'Your charges: ' + inr(r.charges) + '\nTotal: ' + inr(r.total) + '\nI want to start my ad.';
      out.innerHTML = '<dl>' +
        row('Ad budget', inr(perDay) + ' × ' + plural(days) + ', paid to Meta', inr(r.budget)) +
        row('Setup charges', 'Covers the first 7 days', inr(r.setup)) +
        row('Our 20% fee', r.extraDays
          ? 'Remaining ' + plural(r.extraDays) + ': 20% of ' + inr(r.extraBudget)
          : 'No days after the first 7', inr(r.fee)) +
        row('Our total charges', 'Setup + 20% fee', inr(r.charges), 'bc-sub') +
        row('Total cost', 'Ad budget + our charges', inr(r.total), 'bc-total') + '</dl>' +
        (root.hasAttribute('data-enquiries')
          ? '<p class="bc-note">At our past average of ₹27.30 per chat, ' + inr(r.budget) + ' of ads would bring about ' +
            Math.round(r.budget / 27.3).toLocaleString('en-IN') + ' WhatsApp enquiries. This is not a promise.</p>' : '') +
        '<a class="bc-wa" target="_blank" rel="noopener" href="https://wa.me/' + WHATSAPP + '?text=' +
        encodeURIComponent(text) + '">Start this plan on WhatsApp</a>' +
        '<p class="bc-note">Taxes charged by Meta are not included.</p>';
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('input', update);
    form.addEventListener('change', function (e) {
      update();
      if (e.target.value === 'custom' && e.target.type === 'radio') {
        form.querySelector('[data-custom="' + e.target.name + '"] input').focus();
      }
    });
    update();
  }

  window.lasBudgetCalculator = { calculate: calculate };
  document.querySelectorAll('[data-budget-calculator]').forEach(mount);
})();
