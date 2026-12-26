window.ZapVilla = window.ZapVilla || {};

(function () {
  const villaStayTypes = {
    "Overnight stay": true,
    "Celebration or gathering": true,
    "Family or barkada getaway": true,
  };

  function requiredMark() {
    return ' <span class="text-danger" aria-hidden="true">*</span><span class="sr-only"> required</span>';
  }

  function fieldError(id) {
    return '<p class="field-error hidden" id="' + id + '-error"></p>';
  }

  function formHtml() {
    const cfg = window.ZapVilla.config;
    const email = resortEmail();
    return (
      '<form id="inquiry-form" class="grid gap-4" novalidate>' +
      '<div class="hidden rounded-2xl border border-danger/20 bg-cream p-4" id="inquiry-errors" role="alert" tabindex="-1" aria-labelledby="inquiry-error-title">' +
      '<p class="font-semibold text-danger" id="inquiry-error-title">There is a problem</p>' +
      '<ul class="mt-2 grid gap-1 text-sm text-danger" id="inquiry-error-list"></ul></div>' +
      '<div class="grid gap-4 sm:grid-cols-2">' +
      '<div><label class="label" for="full_name">Full name' +
      requiredMark() +
      '</label><input class="input" id="full_name" name="full_name" required maxlength="120" autocomplete="name" aria-describedby="full_name-error">' +
      fieldError("full_name") +
      "</div>" +
      '<div><label class="label" for="phone">Mobile number' +
      requiredMark() +
      '</label><input class="input" id="phone" name="phone" required maxlength="20" autocomplete="tel" inputmode="tel" aria-describedby="phone-error">' +
      fieldError("phone") +
      "</div></div>" +
      '<div><label class="label" for="email">Email' +
      requiredMark() +
      '</label><input class="input" id="email" name="email" type="email" required maxlength="120" autocomplete="email" aria-describedby="email-error">' +
      fieldError("email") +
      "</div>" +
      '<div><label class="label" for="room_type">Inquiry type' +
      requiredMark() +
      '</label><select class="input" id="room_type" name="room_type" required aria-describedby="room_type-error">' +
      '<option value="">Select an inquiry type</option>' +
      '<option value="Overnight stay">Overnight stay</option>' +
      '<option value="Celebration or gathering">Celebration or gathering</option>' +
      '<option value="Family or barkada getaway">Family or barkada getaway</option>' +
      '<option value="Restobar dining or venue">Restobar dining or venue</option>' +
      '<option value="Furniture inquiry">Furniture inquiry</option>' +
      '<option value="Not sure yet">Not sure yet</option>' +
      "</select>" +
      fieldError("room_type") +
      "</div>" +
      '<div class="grid gap-4 sm:grid-cols-2">' +
      '<div><label class="label" for="check_in">Check-in<span id="check_in-required">' +
      requiredMark() +
      '</span></label><input class="input" id="check_in" name="check_in" type="date" required aria-describedby="check_in-error">' +
      fieldError("check_in") +
      "</div>" +
      '<div><label class="label" for="check_out">Check-out<span id="check_out-required">' +
      requiredMark() +
      '</span></label><input class="input" id="check_out" name="check_out" type="date" required aria-describedby="check_out-error">' +
      fieldError("check_out") +
      "</div></div>" +
      '<div><label class="label" for="guests">Guests<span id="guests-required">' +
      requiredMark() +
      '</span></label><input class="input" id="guests" name="guests" type="number" min="1" max="20" value="2" required inputmode="numeric" aria-describedby="guests-error guests-help">' +
      '<p class="mt-1.5 text-sm text-muted" id="guests-help">Needed for villa stays. Optional for restobar or furniture questions.</p>' +
      fieldError("guests") +
      "</div>" +
      '<div><label class="label" for="message">Message</label><textarea class="input min-h-28" id="message" name="message" maxlength="1000" placeholder="Share arrival time, guest count, or questions about the villa, restobar, or furniture."></textarea></div>' +
      '<div class="hidden" aria-hidden="true"><label for="company">Company</label><input id="company" name="company" tabindex="-1" autocomplete="off"></div>' +
      '<p class="text-sm text-muted">This sends your inquiry to ' +
      email +
      ". It is not a confirmed booking. " +
      cfg.fromRate +
      ".</p>" +
      '<button class="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto" id="inquiry-submit" type="submit">Send inquiry</button>' +
      "</form>"
    );
  }

  function needsStayDetails(type) {
    return !!villaStayTypes[type];
  }

  function setMinDates() {
    const today = new Date().toISOString().slice(0, 10);
    const checkIn = document.getElementById("check_in");
    const checkOut = document.getElementById("check_out");
    if (checkIn) checkIn.min = today;
    if (checkOut) checkOut.min = today;
  }

  function syncStayRequirements(form) {
    const required = needsStayDetails(form.room_type.value);
    ["check_in", "check_out", "guests"].forEach(function (name) {
      const field = form[name];
      const mark = document.getElementById(name + "-required");
      if (!field) return;
      field.required = required;
      if (mark) mark.classList.toggle("hidden", !required);
    });
  }

  function collect(form) {
    return {
      full_name: form.full_name.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      check_in: form.check_in.value,
      check_out: form.check_out.value,
      guests: form.guests.value,
      room_type: form.room_type.value,
      message: form.message.value.trim(),
      company: form.company.value.trim(),
    };
  }

  function fieldMessage(name, data) {
    if (name === "full_name" && data.full_name.length < 2) return "Please enter your full name.";
    if (name === "phone" && !/^[0-9+\-\s()]{7,20}$/.test(data.phone)) return "Please enter a valid mobile number.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Please enter a valid email address.";
    if (name === "room_type" && !data.room_type) return "Please select an inquiry type.";
    if (needsStayDetails(data.room_type)) {
      if (name === "check_in" && !data.check_in) return "Please choose a check-in date.";
      if (name === "check_out" && !data.check_out) return "Please choose a check-out date.";
      if (name === "guests") {
        const guests = Number(data.guests);
        if (!guests || guests < 1 || guests > 20) return "Guests must be between 1 and 20.";
      }
    } else if (name === "guests" && data.guests) {
      const guests = Number(data.guests);
      if (!guests || guests < 1 || guests > 20) return "Guests must be between 1 and 20.";
    }
    if ((name === "check_out" || name === "check_in") && data.check_in && data.check_out && data.check_out <= data.check_in) {
      return "Check-out must be after check-in.";
    }
    return "";
  }

  function clientValidate(data) {
    return ["full_name", "phone", "email", "room_type", "check_in", "check_out", "guests"]
      .map(function (name) {
        const message = fieldMessage(name, data);
        return message ? { name: name, message: message } : null;
      })
      .filter(Boolean);
  }

  function setFieldError(form, name, message) {
    const field = form[name];
    const error = document.getElementById(name + "-error");
    if (!field || !error) return;
    if (message) {
      field.setAttribute("aria-invalid", "true");
      error.textContent = message;
      error.classList.remove("hidden");
    } else {
      field.removeAttribute("aria-invalid");
      error.textContent = "";
      error.classList.add("hidden");
    }
  }

  function clearErrors(form) {
    ["full_name", "phone", "email", "room_type", "check_in", "check_out", "guests"].forEach(function (name) {
      setFieldError(form, name, "");
    });
    const summary = document.getElementById("inquiry-errors");
    const list = document.getElementById("inquiry-error-list");
    if (summary) summary.classList.add("hidden");
    if (list) list.innerHTML = "";
  }

  function showErrors(form, errors) {
    const summary = document.getElementById("inquiry-errors");
    const list = document.getElementById("inquiry-error-list");
    clearErrors(form);
    errors.forEach(function (error) {
      setFieldError(form, error.name, error.message);
    });
    if (summary && list) {
      list.innerHTML = errors
        .map(function (error) {
          return '<li><a class="underline" href="#' + error.name + '">' + error.message + "</a></li>";
        })
        .join("");
      summary.classList.remove("hidden");
      summary.focus();
    }
    window.ZapVilla.toast(errors[0].message, "error");
  }

  function resortEmail() {
    const cfg = window.ZapVilla.config || {};
    return String(cfg.inquiryEmail || cfg.email || "").trim();
  }

  function inquiryPayload(data) {
    const cfg = window.ZapVilla.config;
    return {
      name: data.full_name,
      phone: data.phone,
      email: data.email,
      check_in: data.check_in || "Not provided",
      check_out: data.check_out || "Not provided",
      guests: data.guests || "Not provided",
      stay: data.room_type,
      message: data.message || "None",
      _subject: cfg.name + " inquiry from " + data.full_name,
      _replyto: data.email,
      _template: "table",
      _captcha: "false",
      _honey: data.company,
    };
  }

  function sendSucceeded(payload) {
    return payload && (payload.success === true || payload.success === "true");
  }

  function sendInquiry(data) {
    const email = resortEmail();
    return axios.post("https://formsubmit.co/ajax/" + email, inquiryPayload(data), {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
  }

  function openMailto(data) {
    const cfg = window.ZapVilla.config;
    const subject = cfg.name + " inquiry from " + data.full_name;
    const body = [
      "Name: " + data.full_name,
      "Phone: " + data.phone,
      "Email: " + data.email,
      "Check-in: " + (data.check_in || "Not provided"),
      "Check-out: " + (data.check_out || "Not provided"),
      "Guests: " + (data.guests || "Not provided"),
      "Stay: " + data.room_type,
      "Message: " + (data.message || "None"),
    ].join("\n");
    const link = document.createElement("a");
    link.href =
      "mailto:" +
      resortEmail() +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function setSending(form, sending) {
    const button = document.getElementById("inquiry-submit");
    if (!button) return;
    button.disabled = sending;
    button.textContent = sending ? "Sending…" : "Send inquiry";
    form.setAttribute("aria-busy", sending ? "true" : "false");
  }

  function bind(form) {
    syncStayRequirements(form);
    form.room_type.addEventListener("change", function () {
      syncStayRequirements(form);
    });

    ["full_name", "phone", "email", "room_type", "check_in", "check_out", "guests"].forEach(function (name) {
      form[name].addEventListener("blur", function () {
        setFieldError(form, name, fieldMessage(name, collect(form)));
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = collect(form);
      const errors = clientValidate(data);
      if (errors.length) {
        showErrors(form, errors);
        return;
      }
      if (data.company) {
        form.reset();
        setMinDates();
        syncStayRequirements(form);
        clearErrors(form);
        window.ZapVilla.toast("Your inquiry was sent to the villa email.", "success");
        return;
      }
      const email = resortEmail();
      if (!email) {
        const message = "The villa email is unavailable. Please call or message Facebook.";
        showErrors(form, [{ name: "email", message: message }]);
        return;
      }
      clearErrors(form);
      setSending(form, true);
      sendInquiry(data)
        .then(function (response) {
          if (!sendSucceeded(response.data)) {
            throw new Error("send-failed");
          }
          form.reset();
          setMinDates();
          syncStayRequirements(form);
          window.ZapVilla.toast("Your inquiry was sent to " + email + ".", "success");
        })
        .catch(function () {
          openMailto(data);
          window.ZapVilla.toast(
            "The inquiry could not be delivered automatically. Your email app should open a message to " + email + ".",
            "error"
          );
        })
        .finally(function () {
          setSending(form, false);
        });
    });
  }

  window.ZapVilla.mountInquiry = function mountInquiry() {
    const root = document.querySelector("[data-inquiry-form]");
    if (!root) return;
    root.innerHTML = formHtml();
    setMinDates();
    bind(document.getElementById("inquiry-form"));
  };
})();
