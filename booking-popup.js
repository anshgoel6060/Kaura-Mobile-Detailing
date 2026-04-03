/* ===== KAURA SHARED BOOKING POPUP ===== */

/* ---- PRICING TABLE ----
   Structure: PRICING[service][vehicle] = [ {label, price}, ... ]
   Add more services here as needed.
--------------------------------------------------------- */
var PRICING = {
  'Ceramic Coating': {
    'Sedan': [
      { label: '2 Year Ceramic Coating', price: 450, desc: 'Nano-ceramic shield, hydrophobic finish, 2-year protection' },
      { label: '5 Year Ceramic Coating', price: 800, desc: 'Premium-grade coating, deep gloss, 5-year durability guarantee' }
    ],
    'SUV 5 Seater': [
      { label: '2 Year Ceramic Coating', price: 500, desc: 'Nano-ceramic shield, hydrophobic finish, 2-year protection' },
      { label: '5 Year Ceramic Coating', price: 850, desc: 'Premium-grade coating, deep gloss, 5-year durability guarantee' }
    ],
    'SUV 7 Seater': [
      { label: '2 Year Ceramic Coating', price: 550, desc: 'Nano-ceramic shield, hydrophobic finish, 2-year protection' },
      { label: '5 Year Ceramic Coating', price: 1000, desc: 'Premium-grade coating, deep gloss, 5-year durability guarantee' }
    ],
    'Pickup Truck': [
      { label: '2 Year Ceramic Coating', price: 650, desc: 'Nano-ceramic shield, hydrophobic finish, 2-year protection' },
      { label: '5 Year Ceramic Coating', price: 1150, desc: 'Premium-grade coating, deep gloss, 5-year durability guarantee' }
    ]
  },
  'Full Interior + Exterior': {
    'Sedan': [
      { label: 'Basic', price: 200, desc: 'Vacuum, wipe-down, exterior hand wash & tire dressing' },
      { label: 'Intermediate', price: 300, desc: 'Everything in Basic + steam clean, window polish & odour treatment' },
      { label: 'Top Notch', price: 370, desc: 'Full deep clean inside & out, leather conditioning, paint sealant & showroom finish' }
    ],
    'SUV': [
      { label: 'Basic', price: 230, desc: 'Vacuum, wipe-down, exterior hand wash & tire dressing' },
      { label: 'Intermediate', price: 330, desc: 'Everything in Basic + steam clean, window polish & odour treatment' },
      { label: 'Top Notch', price: 400, desc: 'Full deep clean inside & out, leather conditioning, paint sealant & showroom finish' }
    ],
    'SUV 5 Seater': [
      { label: 'Basic', price: 240, desc: 'Vacuum, wipe-down, exterior hand wash & tire dressing' },
      { label: 'Intermediate', price: 350, desc: 'Everything in Basic + steam clean, window polish & odour treatment' },
      { label: 'Top Notch', price: 430, desc: 'Full deep clean inside & out, leather conditioning, paint sealant & showroom finish' }
    ],
    'Pickup Truck': [
      { label: 'Basic', price: 250, desc: 'Vacuum, wipe-down, exterior hand wash & tire dressing' },
      { label: 'Intermediate', price: 370, desc: 'Everything in Basic + steam clean, window polish & odour treatment' },
      { label: 'Top Notch', price: 450, desc: 'Full deep clean inside & out, leather conditioning, paint sealant & showroom finish' }
    ]
  },
  'Interior Detailing': {
    'Sedan': [
      { label: 'Basic', price: 120, desc: 'Full vacuum, dashboard wipe, door panels & window clean' },
      { label: 'Intermediate', price: 180, desc: 'Everything in Basic + carpet shampoo, seat scrub & odour eliminator' },
      { label: 'Top Notch', price: 250, desc: 'Complete deep interior detail, steam clean, leather treatment & stain removal' }
    ],
    'SUV': [
      { label: 'Basic', price: 140, desc: 'Full vacuum, dashboard wipe, door panels & window clean' },
      { label: 'Intermediate', price: 200, desc: 'Everything in Basic + carpet shampoo, seat scrub & odour eliminator' },
      { label: 'Top Notch', price: 270, desc: 'Complete deep interior detail, steam clean, leather treatment & stain removal' }
    ],
    'SUV 7 Seater': [
      { label: 'Basic', price: 140, desc: 'Full vacuum, dashboard wipe, door panels & window clean' },
      { label: 'Intermediate', price: 200, desc: 'Everything in Basic + carpet shampoo, seat scrub & odour eliminator' },
      { label: 'Top Notch', price: 270, desc: 'Complete deep interior detail, steam clean, leather treatment & stain removal' }
    ],
    'Pickup Truck': [
      { label: 'Basic', price: 150, desc: 'Full vacuum, dashboard wipe, door panels & window clean' },
      { label: 'Intermediate', price: 200, desc: 'Everything in Basic + carpet shampoo, seat scrub & odour eliminator' },
      { label: 'Top Notch', price: 280, desc: 'Complete deep interior detail, steam clean, leather treatment & stain removal' }
    ]
  },
  'Exterior Detailing': {
    'Sedan': [
      { label: 'Basic', price: 100, desc: 'Hand wash, rinse, dry & tire dressing' },
      { label: 'Top Notch', price: 250, desc: 'Hand wash, clay bar, machine polish, paint sealant, wax & wheel detail' }
    ],
    'SUV': [
      { label: 'Basic', price: 130, desc: 'Hand wash, rinse, dry & tire dressing' },
      { label: 'Top Notch', price: 270, desc: 'Hand wash, clay bar, machine polish, paint sealant, wax & wheel detail' }
    ],
    'SUV 7 Seater': [
      { label: 'Basic', price: 130, desc: 'Hand wash, rinse, dry & tire dressing' },
      { label: 'Top Notch', price: 300, desc: 'Hand wash, clay bar, machine polish, paint sealant, wax & wheel detail' }
    ],
    'Pickup Truck': [
      { label: 'Basic', price: 140, desc: 'Hand wash, rinse, dry & tire dressing' },
      { label: 'Top Notch', price: 380, desc: 'Hand wash, clay bar, machine polish, paint sealant, wax & wheel detail' }
    ]
  }
};

/* Services that have vehicle+package selection */
var SERVICES_WITH_PACKAGES = ['Ceramic Coating', 'Full Interior + Exterior', 'Interior Detailing', 'Exterior Detailing'];

/* Starting prices shown on service cards (lowest package price) */
var SERVICE_STARTING_PRICE = {
  'Ceramic Coating': 450,
  'Full Interior + Exterior': 200,
  'Interior Detailing': 120,
  'Exterior Detailing': 100
};

(function () {
  var html = `
  <div id="booking-popup" class="hidden fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
    <div class="bg-zinc-900 rounded-3xl w-full max-w-2xl max-h-[94vh] overflow-hidden shadow-2xl border border-zinc-700/80 flex flex-col">

      <!-- Header -->
      <div class="flex-shrink-0 px-7 pt-6 pb-0 bg-gradient-to-b from-zinc-950 to-zinc-900">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white text-sm">
              <i class="fas fa-car"></i>
            </div>
            <div>
              <div class="font-bold text-lg leading-none">Book Your Detailing</div>
              <div id="booking-step-label" class="text-zinc-400 text-xs mt-0.5">Step 1 of 6 &mdash; Choose Service</div>
            </div>
          </div>
          <button onclick="closeBookingPopup()" class="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-all text-lg">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="w-full bg-zinc-800 rounded-full h-1 mb-0">
          <div id="booking-progress-bar" style="width:16.6%"></div>
        </div>
      </div>

      <!-- Steps -->
      <div class="flex-1 overflow-y-auto p-7">

        <!-- Step 1: Service -->
        <div id="step-1" class="booking-step">
          <p class="text-zinc-400 text-sm mb-5">&#x1F4A1; Tap a service to continue.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button onclick="selectService(this)" data-service="Ceramic Coating"
              class="service-btn text-left p-5 border-2 border-zinc-700 rounded-2xl bg-zinc-800/50">
              <div class="text-3xl mb-2">&#x2728;</div>
              <div class="font-semibold text-base">Ceramic Coating</div>
              <div class="text-zinc-400 text-xs mt-1 mb-3">Nano-ceramic shield for long-lasting gloss & paint protection</div>
              <div class="text-teal-400 font-bold text-lg">From $450</div>
            </button>
            <button onclick="selectService(this)" data-service="Full Interior + Exterior"
              class="service-btn text-left p-5 border-2 border-zinc-700 rounded-2xl bg-zinc-800/50">
              <div class="text-3xl mb-2">&#x1F697;</div>
              <div class="font-semibold text-base">Full Interior + Exterior</div>
              <div class="text-zinc-400 text-xs mt-1 mb-3">Complete inside & out detail — fresh, clean, showroom ready</div>
              <div class="text-teal-400 font-bold text-lg">From $200</div>
            </button>
            <button onclick="selectService(this)" data-service="Interior Detailing"
              class="service-btn text-left p-5 border-2 border-zinc-700 rounded-2xl bg-zinc-800/50">
              <div class="text-3xl mb-2">&#x1F6CB;&#xFE0F;</div>
              <div class="font-semibold text-base">Interior Detailing</div>
              <div class="text-zinc-400 text-xs mt-1 mb-3">Deep clean seats, carpets, dash & every surface inside</div>
              <div class="text-teal-400 font-bold text-lg">From $120</div>
            </button>
            <button onclick="selectService(this)" data-service="Exterior Detailing"
              class="service-btn text-left p-5 border-2 border-zinc-700 rounded-2xl bg-zinc-800/50">
              <div class="text-3xl mb-2">&#x1F9FC;</div>
              <div class="font-semibold text-base">Exterior Detailing</div>
              <div class="text-zinc-400 text-xs mt-1 mb-3">Hand wash, polish, wax & tire dressing for a head-turning finish</div>
              <div class="text-teal-400 font-bold text-lg">From $100</div>
            </button>
          </div>
        </div>

        <!-- Step 2: Vehicle -->
        <div id="step-2" class="booking-step hidden">
          <p class="text-zinc-400 text-sm mb-5">&#x1F69B; What type of vehicle are we detailing?</p>
          <div id="vehicle-options" class="grid grid-cols-2 gap-4"></div>
        </div>

        <!-- Step 3: Package (only for services with packages) -->
        <div id="step-3" class="booking-step hidden">
          <p class="text-zinc-400 text-sm mb-2">&#x1F4E6; Choose your package.</p>
          <p id="package-vehicle-label" class="text-teal-400 text-sm font-medium mb-5"></p>
          <div id="package-options" class="space-y-3"></div>
        </div>

        <!-- Step 4: Summary -->
        <div id="step-4" class="booking-step hidden">
          <p class="text-zinc-400 text-sm mb-5">&#x1F4CB; Here's what you've selected.</p>
          <div id="summary-content" class="bg-zinc-800/60 border border-zinc-700 rounded-2xl p-5 mb-5 space-y-3 text-base"></div>
          <div class="flex items-center gap-3 bg-teal-600/10 border border-teal-500/30 rounded-2xl p-4 mb-5">
            <span class="text-xl">&#x1F3F7;&#xFE0F;</span>
            <span class="text-teal-300 text-sm">First-time booking? Use code <strong>KAURA15</strong> for 15% off!</span>
          </div>
          <button onclick="goToNextStep(5)" class="w-full bg-teal-600 hover:bg-teal-500 py-4 rounded-2xl font-semibold transition-all hover:scale-[1.02]">
            Continue to Date &amp; Time &#x2192;
          </button>
        </div>

        <!-- Step 5: Date & Time -->
        <div id="step-5" class="booking-step hidden">
          <p class="text-zinc-400 text-sm mb-5">&#x1F4C5; Pick a date and time that works for you.</p>
          <div class="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label class="block text-sm font-medium text-zinc-300 mb-2">
                <i class="fas fa-calendar-alt text-teal-400 mr-1"></i> Preferred Date <span class="text-red-400">*</span>
              </label>
              <input type="date" id="booking-date" required
                class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-base">
            </div>
            <div>
              <label class="block text-sm font-medium text-zinc-300 mb-2">
                <i class="fas fa-clock text-teal-400 mr-1"></i> Time Slot <span class="text-red-400">*</span>
              </label>
              <select id="booking-time" required
                class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-base">
                <option value="">Select a time slot</option>
                <option value="09:00 AM - 11:00 AM">&#x1F305; 09:00 AM &ndash; 11:00 AM</option>
                <option value="11:00 AM - 01:00 PM">&#x2600;&#xFE0F; 11:00 AM &ndash; 01:00 PM</option>
                <option value="01:00 PM - 03:00 PM">&#x1F324;&#xFE0F; 01:00 PM &ndash; 03:00 PM</option>
                <option value="03:00 PM - 05:00 PM">&#x1F307; 03:00 PM &ndash; 05:00 PM</option>
              </select>
            </div>
          </div>
          <div class="flex items-start gap-3 bg-zinc-800/50 border border-zinc-700 rounded-2xl p-4 mb-5 text-sm text-zinc-400">
            <i class="fas fa-info-circle text-teal-400 mt-0.5 flex-shrink-0"></i>
            We'll confirm your exact slot within 1 hour via phone or email.
          </div>
          <button onclick="goToNextStep(6)" class="w-full bg-teal-600 hover:bg-teal-500 py-4 rounded-2xl font-semibold transition-all hover:scale-[1.02]">
            Continue to Contact Details &#x2192;
          </button>
        </div>

        <!-- Step 6: Contact -->
        <div id="step-6" class="booking-step hidden">
          <p class="text-zinc-400 text-sm mb-5">&#x1F4DE; Almost done! Just your contact details.</p>
          <form id="contact-form" onsubmit="submitBooking(event)" class="space-y-4">
            <div class="relative">
              <i class="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"></i>
              <input type="text" id="name" placeholder="Full Name" required
                class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl pl-11 pr-5 py-4 text-base">
            </div>
            <div class="relative">
              <i class="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"></i>
              <input type="tel" id="phone" placeholder="Phone Number" required
                class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl pl-11 pr-5 py-4 text-base">
            </div>
            <div class="relative">
              <i class="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"></i>
              <input type="email" id="email" placeholder="Email Address" required
                class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl pl-11 pr-5 py-4 text-base">
            </div>
            <div class="relative">
              <i class="fas fa-comment-alt absolute left-4 top-4 text-zinc-500 pointer-events-none"></i>
              <textarea id="notes" rows="3" placeholder="Any special requests or notes..."
                class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl pl-11 pr-5 py-4 text-base resize-none"></textarea>
            </div>
            <button type="submit" id="booking-submit-btn"
              class="w-full bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg shadow-teal-900/30">
              <i class="fas fa-check-circle mr-2"></i> Confirm Booking Request
            </button>
            <p class="text-center text-zinc-500 text-xs">&#x1F512; Your info is safe. We only use it to confirm your booking.</p>
          </form>
        </div>

      </div>

      <!-- Success Screen -->
      <div id="success-message" class="hidden flex-col items-center justify-center p-10 text-center">
        <div class="success-icon w-20 h-20 rounded-full bg-teal-600/20 border-2 border-teal-500 flex items-center justify-center mx-auto mb-6">
          <i class="fas fa-check text-teal-400 text-3xl"></i>
        </div>
        <h3 class="text-3xl font-bold mb-3">Booking Received! &#x1F389;</h3>
        <p class="text-zinc-400 text-lg mb-2">Thank you! We'll contact you shortly<br>to confirm your appointment.</p>
        <p class="text-teal-400 text-sm mb-8">&#x1F4DE; +1-778-636-9441 &bull; Lower Mainland, BC</p>
        <button onclick="closeBookingPopup()"
          class="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-10 py-3 rounded-2xl font-medium transition-all hover:scale-105">
          Close Window
        </button>
      </div>

    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', html);
})();

/* ===== BOOKING LOGIC ===== */
var selectedService = '', selectedVehicle = '', selectedPackage = '', selectedPrice = 0;

/* Vehicle options per service */
var VEHICLES = {
  'Ceramic Coating': [
    { key: 'Sedan',        icon: '&#x1F697;', label: 'Sedan' },
    { key: 'SUV 5 Seater', icon: '&#x1F699;', label: 'SUV 5 Seater' },
    { key: 'SUV 7 Seater', icon: '&#x1F699;', label: 'SUV 7 Seater' },
    { key: 'Pickup Truck', icon: '&#x1F6FB;', label: 'Pickup Truck' }
  ],
  'Full Interior + Exterior': [
    { key: 'Sedan',        icon: '&#x1F697;', label: 'Sedan' },
    { key: 'SUV',          icon: '&#x1F699;', label: 'SUV' },
    { key: 'SUV 5 Seater', icon: '&#x1F699;', label: 'SUV 5 Seater' },
    { key: 'Pickup Truck', icon: '&#x1F6FB;', label: 'Pickup Truck' }
  ],
  'Interior Detailing': [
    { key: 'Sedan',        icon: '&#x1F697;', label: 'Sedan' },
    { key: 'SUV',          icon: '&#x1F699;', label: 'SUV' },
    { key: 'SUV 7 Seater', icon: '&#x1F699;', label: 'SUV 7 Seater' },
    { key: 'Pickup Truck', icon: '&#x1F6FB;', label: 'Pickup Truck' }
  ],
  'Exterior Detailing': [
    { key: 'Sedan',        icon: '&#x1F697;', label: 'Sedan' },
    { key: 'SUV',          icon: '&#x1F699;', label: 'SUV' },
    { key: 'SUV 7 Seater', icon: '&#x1F699;', label: 'SUV 7 Seater' },
    { key: 'Pickup Truck', icon: '&#x1F6FB;', label: 'Pickup Truck' }
  ],
  'default': [
    { key: 'Sedan',        icon: '&#x1F697;', label: 'Sedan' },
    { key: 'SUV',          icon: '&#x1F699;', label: 'SUV' },
    { key: 'SUV 7 Seater', icon: '&#x1F699;', label: 'SUV 7 Seater' },
    { key: 'Pickup Truck', icon: '&#x1F6FB;', label: 'Pickup Truck' }
  ]
};

var TOTAL_STEPS = 6;

var stepLabels = {
  1: 'Step 1 of 6 \u2014 Choose Service',
  2: 'Step 2 of 6 \u2014 Vehicle Type',
  3: 'Step 3 of 6 \u2014 Choose Package',
  4: 'Step 4 of 6 \u2014 Summary',
  5: 'Step 5 of 6 \u2014 Date & Time',
  6: 'Step 6 of 6 \u2014 Contact Info'
};

function setBookingStep(n) {
  document.querySelectorAll('.booking-step').forEach(function(s) { s.classList.add('hidden'); });
  var el = document.getElementById('step-' + n);
  if (el) el.classList.remove('hidden');
  var bar = document.getElementById('booking-progress-bar');
  if (bar) bar.style.width = ((n / TOTAL_STEPS) * 100) + '%';
  var lbl = document.getElementById('booking-step-label');
  if (lbl) lbl.textContent = stepLabels[n] || '';
}

function openBookingPopup() {
  var popup = document.getElementById('booking-popup');
  popup.classList.remove('hidden');
  document.getElementById('success-message').classList.remove('flex');
  document.getElementById('success-message').classList.add('hidden');
  selectedService = ''; selectedVehicle = ''; selectedPackage = ''; selectedPrice = 0;
  setBookingStep(1);
}

function openBookingWithService(service) {
  selectedService = service;
  var popup = document.getElementById('booking-popup');
  popup.classList.remove('hidden');
  document.getElementById('success-message').classList.remove('flex');
  document.getElementById('success-message').classList.add('hidden');
  buildVehicleStep(service);
  setBookingStep(2);
}

function closeBookingPopup() {
  document.getElementById('booking-popup').classList.add('hidden');
}

function selectService(btn) {
  selectedService = btn.getAttribute('data-service');
  document.querySelectorAll('.service-btn').forEach(function(b) { b.classList.remove('selected'); });
  btn.classList.add('selected');
  buildVehicleStep(selectedService);
  setTimeout(function() { setBookingStep(2); }, 280);
}

function buildVehicleStep(service) {
  var vehicles = VEHICLES[service] || VEHICLES['default'];
  var html = vehicles.map(function(v) {
    return '<button onclick="selectVehicle(this)" data-vehicle="' + v.key + '"' +
      ' class="vehicle-btn p-6 border-2 border-zinc-700 rounded-2xl bg-zinc-800/50 text-center">' +
      '<div class="text-4xl mb-2">' + v.icon + '</div>' +
      '<div class="font-semibold">' + v.label + '</div>' +
      '</button>';
  }).join('');
  document.getElementById('vehicle-options').innerHTML = html;
}

function selectVehicle(btn) {
  selectedVehicle = btn.getAttribute('data-vehicle');
  document.querySelectorAll('.vehicle-btn').forEach(function(b) { b.classList.remove('selected'); });
  btn.classList.add('selected');

  if (SERVICES_WITH_PACKAGES.indexOf(selectedService) !== -1) {
    buildPackageStep(selectedService, selectedVehicle);
    setTimeout(function() { setBookingStep(3); }, 280);
  } else {
    // No packages for this service — go straight to summary
    selectedPackage = '';
    buildSummary();
    setTimeout(function() { setBookingStep(4); }, 280);
  }
}

function buildPackageStep(service, vehicle) {
  var packages = (PRICING[service] && PRICING[service][vehicle]) ? PRICING[service][vehicle] : [];
  document.getElementById('package-vehicle-label').textContent = vehicle + ' \u2014 ' + service;

  var html = packages.map(function(pkg, i) {
    var badge = '';
    if (pkg.label === 'Top Notch') badge = '<span class="text-xs bg-teal-600/20 text-teal-400 border border-teal-500/30 px-2 py-0.5 rounded-full ml-2">Best Value</span>';
    if (pkg.label === 'Intermediate') badge = '<span class="text-xs bg-zinc-700 text-zinc-300 border border-zinc-600 px-2 py-0.5 rounded-full ml-2">Popular</span>';
    return '<button onclick="selectPackage(this)" data-label="' + pkg.label + '" data-price="' + pkg.price + '"' +
      ' class="pkg-btn w-full flex items-center justify-between p-5 border-2 border-zinc-700 rounded-2xl bg-zinc-800/50 text-left transition-all hover:border-teal-500/60">' +
      '<div class="flex-1 pr-4">' +
        '<div class="flex items-center"><span class="font-semibold text-base">' + pkg.label + '</span>' + badge + '</div>' +
        '<div class="text-zinc-400 text-xs mt-1 leading-relaxed">' + (pkg.desc || '') + '</div>' +
      '</div>' +
      '<div class="text-teal-400 font-bold text-2xl whitespace-nowrap">$' + pkg.price + '</div>' +
      '</button>';
  }).join('');

  document.getElementById('package-options').innerHTML = html;
}

function selectPackage(btn) {
  selectedPackage = btn.getAttribute('data-label');
  selectedPrice = parseInt(btn.getAttribute('data-price'));
  document.querySelectorAll('.pkg-btn').forEach(function(b) {
    b.classList.remove('selected');
    b.querySelector('.text-teal-400').classList.remove('text-3xl');
  });
  btn.classList.add('selected');
  buildSummary();
  setTimeout(function() { setBookingStep(4); }, 280);
}

function buildSummary() {
  var svcIcons = {
    'Ceramic Coating': '&#x2728;',
    'Full Interior + Exterior': '&#x1F697;',
    'Interior Detailing': '&#x1F6CB;&#xFE0F;',
    'Exterior Detailing': '&#x1F9FC;'
  };
  var vIcons = {
    'Sedan': '&#x1F697;',
    'SUV 5 Seater': '&#x1F699;',
    'SUV 7 Seater': '&#x1F699;',
    'Pickup Truck': '&#x1F6FB;'
  };

  var rows = '';

  rows += '<div class="flex items-center gap-3 pb-3 border-b border-zinc-700">' +
    '<span class="text-2xl">' + (svcIcons[selectedService] || '&#x1F697;') + '</span>' +
    '<div class="flex-1"><div class="text-xs text-zinc-400 uppercase tracking-wide">Service</div>' +
    '<div class="font-semibold">' + selectedService + '</div></div>' +
    '</div>';

  rows += '<div class="flex items-center gap-3 py-3 border-b border-zinc-700">' +
    '<span class="text-2xl">' + (vIcons[selectedVehicle] || '&#x1F697;') + '</span>' +
    '<div class="flex-1"><div class="text-xs text-zinc-400 uppercase tracking-wide">Vehicle</div>' +
    '<div class="font-semibold">' + selectedVehicle + '</div></div>' +
    '</div>';

  if (selectedPackage) {
    rows += '<div class="flex items-center gap-3 py-3 border-b border-zinc-700">' +
      '<span class="text-2xl">&#x1F4E6;</span>' +
      '<div class="flex-1"><div class="text-xs text-zinc-400 uppercase tracking-wide">Package</div>' +
      '<div class="font-semibold">' + selectedPackage + '</div></div>' +
      '</div>';
  }

  rows += '<div class="flex items-center justify-between pt-3">' +
    '<div class="text-zinc-400 font-medium">Total</div>' +
    '<div class="text-teal-400 font-bold text-2xl">$' + selectedPrice + '</div>' +
    '</div>';

  document.getElementById('summary-content').innerHTML = rows;
}

function goToNextStep(step) {
  if (step === 6) {
    var date = document.getElementById('booking-date').value;
    var time = document.getElementById('booking-time').value;
    if (!date || !time) { alert('Please select both a date and time slot.'); return; }
  }
  setBookingStep(step);
}

function submitBooking(e) {
  e.preventDefault();
  var data = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    service: selectedService,
    vehicle: selectedVehicle,
    package: selectedPackage || 'N/A',
    price: '$' + selectedPrice,
    date: document.getElementById('booking-date').value,
    time: document.getElementById('booking-time').value,
    notes: document.getElementById('notes').value || 'No special requests'
  };
  if (typeof emailjs !== 'undefined') {
    emailjs.send('service_x65vgcq', 'template_pwbznmd', data).catch(function(e) { console.log(e); });
    emailjs.send('service_x65vgcq', 'template_cra6stq', data).catch(function(e) { console.log(e); });
  }
  document.getElementById('step-6').classList.add('hidden');
  var sm = document.getElementById('success-message');
  sm.classList.remove('hidden');
  sm.classList.add('flex');
  sm.style.flexDirection = 'column';
}

// Close on backdrop click
document.addEventListener('click', function(e) {
  var popup = document.getElementById('booking-popup');
  if (e.target === popup) { closeBookingPopup(); }
});
