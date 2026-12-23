// script.js - interactive behaviour of the registration form (jQuery)
$(document).ready(function () {
  var thisYear = new Date().getFullYear();
  var today = new Date().toISOString().split('T')[0];
  $('#dob').attr('max', today);          // cannot pick a future date
  // ---------------------------------------------------------
  // helper functions to read the value of any field
  // ---------------------------------------------------------
  function val(name) {                   // text / select / textarea
    return $.trim($('[name="' + name + '"]').val());
  }
  function radio(name) {                 // returns selected radio value or ''
    return $('input[name="' + name + '"]:checked').val() || '';
  }
  function age() {                       // age from the date of birth box
    var d = new Date($('#dob').val());
    if (isNaN(d)) { return -1; }
    var now = new Date();
    var a = now.getFullYear() - d.getFullYear();
    var m = now.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < d.getDate())) { a--; }
    return a;
  }
  // ---------------------------------------------------------
  // validation rules: each one returns an error message,
  // or '' when the field is correct. "sec" = section number.
  // ---------------------------------------------------------
  var rules = {
    fullname: { sec: 1, check: function () {
      var v = val('fullname');
      if (v === '') return 'Please enter your full name.';
      if (!/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(v)) return 'Use only letters and spaces.';
      return '';
    }},
    fathername: { sec: 1, check: function () {
      var v = val('fathername');
      if (v === '') return 'Please enter father / guardian name.';
      if (!/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(v)) return 'Use only letters and spaces.';
      return '';
    }},
    dob: { sec: 1, check: function () {
      var v = $('#dob').val();
      if (v === '') return 'Please select your date of birth.';
      if (v > today) return 'Date of birth cannot be in the future.';
      if (age() < 15) return 'You must be at least 15 years old.';
      return '';
    }},
    gender: { sec: 1, check: function () {
      return radio('gender') ? '' : 'Please select your gender.';
    }},
    nationality: { sec: 1, check: function () {
      var v = val('nationality');
      if (v === '') return 'Please enter your nationality.';
      if (!/^[A-Za-z ]{3,30}$/.test(v)) return 'Use only letters.';
      return '';
    }},
    email: { sec: 2, check: function () {
      var v = val('email');
      if (v === '') return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address.';
      return '';
    }},
    mobile: { sec: 2, check: function () {
      var v = val('mobile');
      if (v === '') return 'Please enter your mobile number.';
      if (!/^[6-9][0-9]{9}$/.test(v)) return 'Enter 10 digits starting with 6, 7, 8 or 9.';
      return '';
    }},
    parentmobile: { sec: 2, check: function () {
      var v = val('parentmobile');
      if (v === '') return '';           // optional field
      if (!/^[6-9][0-9]{9}$/.test(v)) return 'Enter 10 digits starting with 6, 7, 8 or 9.';
      if (v === val('mobile')) return 'Parent number should be different from yours.';
      return '';
    }},
    address: { sec: 2, check: function () {
      var v = val('address');
      if (v === '') return 'Please enter your address.';
      if (v.length < 10) return 'Address is too short (minimum 10 characters).';
      return '';
    }},
    city: { sec: 2, check: function () {
      var v = val('city');
      if (v === '') return 'Please enter your city.';
      if (!/^[A-Za-z .-]{2,40}$/.test(v)) return 'Use only letters.';
      return '';
    }},
    state: { sec: 2, check: function () {
      return val('state') === '' ? 'Please select your state.' : '';
    }},
    pin: { sec: 2, check: function () {
      var v = val('pin');
      if (v === '') return 'Please enter your PIN code.';
      if (!/^[1-9][0-9]{5}$/.test(v)) return 'PIN code must be 6 digits.';
      return '';
    }},
    qualification: { sec: 3, check: function () {
      return val('qualification') === '' ? 'Please select your qualification.' : '';
    }},
    institution: { sec: 3, check: function () {
      var v = val('institution');
      if (v === '') return 'Please enter your school / college name.';
      if (v.length < 3) return 'Name is too short.';
      return '';
    }},
    board: { sec: 3, check: function () {
      return val('board') === '' ? 'Please select your board / university.' : '';
    }},
    passyear: { sec: 3, check: function () {
      var v = val('passyear');
      if (v === '') return 'Please enter the year of passing.';
      if (!/^[0-9]{4}$/.test(v)) return 'Enter a 4-digit year.';
      if (v < 2000 || v > thisYear) return 'Year must be between 2000 and ' + thisYear + '.';
      return '';
    }},
    percentage: { sec: 3, check: function () {
      var v = val('percentage');
      if (v === '') return 'Please enter your percentage.';
      if (!/^[0-9]{1,3}(\.[0-9]{1,2})?$/.test(v)) return 'Enter a number like 85 or 89.5';
      if (parseFloat(v) < 35 || parseFloat(v) > 100) return 'Percentage must be between 35 and 100.';
      return '';
    }},
    course: { sec: 3, check: function () {
      return val('course') === '' ? 'Please select a course.' : '';
    }},
    entrance: { sec: 3, check: function () {
      return radio('entrance') ? '' : 'Please select one option.';
    }},
    skills: { sec: 4, check: function () {
      return $('input[name="skills[]"]:checked').length ? '' : 'Select at least one skill.';
    }},
    level: { sec: 4, check: function () {
      return radio('level') ? '' : 'Please select your skill level.';
    }},
    project: { sec: 4, check: function () {
      return radio('project') ? '' : 'Please select Yes or No.';
    }},
    projecttitle: { sec: 4, check: function () {
      if (radio('project') !== 'Yes') return '';     // only needed when answer is Yes
      var v = val('projecttitle');
      if (v === '') return 'Please enter your project title.';
      if (v.length < 3) return 'Project title is too short.';
      return '';
    }},
    reason: { sec: 4, check: function () {
      var v = val('reason');
      if (v.length < 10) return 'Please write at least 10 characters.';
      return '';
    }},
    terms: { sec: 5, check: function () {
      return $('#terms').is(':checked') ? '' : 'Please tick the confirmation box.';
    }}
  };
  // ---------------------------------------------------------
  // show / clear the error of one field
  // ---------------------------------------------------------
  function validateField(name, showGood) {
    var box = $('[data-field="' + name + '"]');
    var msg = rules[name].check();
    if (msg) {
      box.removeClass('valid').addClass('invalid').find('.err').first().text(msg);
      return false;
    }
    box.removeClass('invalid');
    box.find('.err').first().text('');
    if (showGood) { box.addClass('valid'); }
    return true;
  }
  // ---------------------------------------------------------
  // progress bar and section ticks (no error messages shown)
  // ---------------------------------------------------------
  function updateProgress() {
    var done = 0;
    for (var s = 1; s <= 4; s++) {
      var complete = true;
      $.each(rules, function (name, r) {
        if (r.sec === s && r.check() !== '') { complete = false; }
      });
      $('#sec' + s).toggleClass('done', complete);
      if (complete) { done++; }
    }
    $('#doneCount').text(done);
    $('#progressFill').css('width', (done * 25) + '%');
  }
  // ---------------------------------------------------------
  // input helpers
  // ---------------------------------------------------------
  // only digits in mobile, parent mobile, pin and year
  $('#mobile, #parentmobile, #pin, #passyear').on('input', function () {
    $(this).val($(this).val().replace(/[^0-9]/g, ''));
  });
  // only digits and a dot in percentage
  $('#percentage').on('input', function () {
    $(this).val($(this).val().replace(/[^0-9.]/g, ''));
  });
  // character counters
  $('#address').on('input', function () { $('#addrCount').text($(this).val().length); });
  $('#reason').on('input',  function () { $('#reasonCount').text($(this).val().length); });
  // show age below the date of birth box
  $('#dob').on('change', function () {
    var a = age();
    $('#ageText').text(a >= 0 ? 'Age: ' + a + ' years' : '');
  });
  // project title box appears only when "Yes" is selected
  $('input[name="project"]').on('change', function () {
    if (radio('project') === 'Yes') {
      $('#projectBox').slideDown(200);
    } else {
      $('#projectBox').slideUp(200);
      $('#projecttitle').val('');
      $('#projectBox').removeClass('invalid valid');
    }
    updateProgress();
  });
  // ---------------------------------------------------------
  // validate when the user leaves / changes a field
  // ---------------------------------------------------------
  $('#regForm').on('blur change', 'input, select, textarea', function () {
    var name = $(this).attr('name');
    if (!name) { return; }
    name = name.replace('[]', '');
    if (rules[name]) { validateField(name, true); }
    if (name === 'mobile' && val('parentmobile') !== '') { validateField('parentmobile', true); }
    updateProgress();
  });
  // while typing: clear an old error as soon as the value becomes correct
  $('#regForm').on('input', 'input, textarea', function () {
    var name = $(this).attr('name');
    if (!name) { return; }
    name = name.replace('[]', '');
    if (rules[name] && $('[data-field="' + name + '"]').hasClass('invalid')) {
      validateField(name, true);
    }
    updateProgress();
  });
  // ---------------------------------------------------------
  // submit button
  // ---------------------------------------------------------
  $('#regForm').on('submit', function (e) {
    var errors = 0;
    $.each(rules, function (name) {
      if (!validateField(name, false)) { errors++; }
    });
    updateProgress();
    if (errors > 0) {
      e.preventDefault();
      $('#summary').text('Please correct the ' + errors + ' highlighted field' +
                         (errors > 1 ? 's' : '') + ' and submit again.').slideDown(150);
      $('html, body').animate({ scrollTop: $('.invalid').first().offset().top - 90 }, 300);
      return;
    }
    $('#summary').hide();
    $('#submitBtn').prop('disabled', true).val('Submitting...');
  });
  // ---------------------------------------------------------
  // reset button
  // ---------------------------------------------------------
  $('#resetBtn').on('click', function () {
    $('.r').removeClass('invalid valid');
    $('.err').text('');
    $('#summary').hide();
    $('#projectBox').hide();
    $('#addrCount, #reasonCount').text('0');
    $('#ageText').text('');
    setTimeout(updateProgress, 0);       // run after the browser clears the form
  });
  updateProgress();
});