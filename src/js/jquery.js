import $ from "jquery";

$(function () {
  console.log("jQuery is ready!");

  startCountdown();

  // Sticky Header after Hero
  const header = $("#sticky-header");
  const hero = $("#hero-nft");

  const headerPlaceholder = $("<div></div>");
  header.before(headerPlaceholder);

  const headerHeight = header.outerHeight();

  headerPlaceholder.height(headerHeight).hide();

  $(window).on("scroll", function () {
    const heroBottom = hero.offset().top + hero.outerHeight();
    const scrollTop = $(window).scrollTop();

    if (scrollTop >= heroBottom) {
      headerPlaceholder.show();

      header.css({
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        "z-index": "99999",
        "background-color": "#2B2B2B",
      });
    } else {
      header.css({
        position: "relative",
        top: "0",
        left: "0",
        width: "100%",
        "z-index": "9999",
        "background-color": "#2b2b2b",
      });

      headerPlaceholder.hide();
    }
  });

  // Back to NFT Hero Button
  const nftHero = $("#hero-nft");
  const backToHero = $("#back-to-hero");

  backToHero.hide();

  if (nftHero.length && backToHero.length) {
    function checkScroll() {
      const heroBottom = nftHero.offset().top + nftHero.outerHeight();
      const scrollTop = $(window).scrollTop();

      if (scrollTop >= heroBottom) {
        backToHero.stop(true, true).fadeIn(200);
      } else {
        backToHero.stop(true, true).fadeOut(200);
      }
    }

    $(window).on("scroll", checkScroll);

    // Check initial position
    checkScroll();

    backToHero.on("click", function () {
      $("html, body").animate(
        {
          scrollTop: nftHero.offset().top,
        },
        700,
      );
    });
  } else {
    console.error("NFT Hero or Back Button not found!");
  }
  // Validating Form Data with Immediate Feedback
  $("#form").submit(function (event) {
    const fullName = $("#full-name").val();
    const email = $("#email").val();
    const password = $("#password").val();

    const data = {
      fullName,
      email,
      password,
    };

    validateForm(event, data);
  });

  enableValidationFeedback($("#signup-form"));
  // Signup Form Validation
  $("#signup-form").submit(function (event) {
    event.preventDefault();

    const username = $("#username").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();
    const confirmPassword = $("#confirm-password").val();

    let isValid = true;

    // Username
    if (!isValidName(username)) {
      $("#name-feedback").text("Username must contain at least 3 characters.");
      updateValidationState($("#username"), false);
      isValid = false;
    } else {
      $("#name-feedback").text("");
      updateValidationState($("#username"), true);
    }

    // Email
    if (!isValidEmail(email)) {
      $("#email-feedback").text("Please enter a valid email address.");
      updateValidationState($("#email"), false);
      isValid = false;
    } else {
      $("#email-feedback").text("");
      updateValidationState($("#email"), true);
    }

    // Password
    if (!isValidPassword(password)) {
      $("#password-feedback").text(
        "Password must be at least 6 characters and include a number.",
      );
      updateValidationState($("#password"), false);
      isValid = false;
    } else {
      $("#password-feedback").text("");
      updateValidationState($("#password"), true);
    }

    // Confirm Password
    if (confirmPassword === "" || confirmPassword !== password) {
      $("#confirm-feedback").text("Passwords do not match.");
      updateValidationState($("#confirm-password"), false);
      isValid = false;
    } else {
      $("#confirm-feedback").text("");
      updateValidationState($("#confirm-password"), true);
    }

    // Final Result
    if (isValid) {
      $("#form-feedback")
        .text("Your account has been created successfully!")
        .removeClass("text-red-300")
        .addClass("text-green-400");

      console.log({
        username,
        email,
      });

      $("#signup-form")[0].reset();
    } else {
      $("#form-feedback")
        .text("Please check your information.")
        .removeClass("text-green-400")
        .addClass("text-red-300");
    }
  });
});

// Validating Form Fields
function isValidName(name) {
  return name.trim().length >= 3;
}

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email.trim());
}

function isValidPassword(password) {
  const hasEnoughLength = password.length >= 6;
  const hasNumber = /[0-9]/.test(password);
  return hasEnoughLength && hasNumber;
}

// Updating Validation Status
function updateValidationState(element, isValid) {
  if (isValid) {
    element.css({
      "border-color": "#080",
      "box-shadow": "0 0 0 3px rgba(0, 136, 0, 0.3)",
    });
  } else {
    element.css({
      "border-color": "#800",
      "box-shadow": "0 0 0 3px rgba(136, 0, 0, 0.3)",
    });
  }
}

// Validating Form Data
function validateForm(event, data) {
  event.preventDefault();
  console.log(data);

  let isValid = true;

  if (!isValidName(data.fullName)) {
    $("#name-feedback").text(
      "Please enter at least 3 characters for your full name.",
    );
    isValid = false;
  } else {
    $("#name-feedback").text("");
  }

  if (!isValidEmail(data.email)) {
    $("#email-feedback").text("Please enter a valid email address.");
    isValid = false;
  } else {
    $("#email-feedback").text("");
  }

  if (!isValidPassword(data.password)) {
    $("#password-feedback").text(
      "Password must be at least 6 characters long and include at least one number.",
    );
    isValid = false;
  } else {
    $("#password-feedback").text("");
  }

  if (!isValid) event.preventDefault();

  // TODO: add user to users.json file here
}

// Enabling Validation Feedback
function enableValidationFeedback(formElement) {
  const usernameInput = formElement.find("#username");
  const fullNameInput = formElement.find("#full-name");
  const emailInput = formElement.find("#email");
  const passwordInput = formElement.find("#password");
  const confirmPasswordInput = formElement.find("#confirm-password");

  usernameInput.blur(function () {
    updateValidationState($(this), isValidName($(this).val().trim()));
  });

  fullNameInput.blur(function () {
    updateValidationState($(this), isValidName($(this).val().trim()));
  });

  emailInput.blur(function () {
    updateValidationState($(this), isValidEmail($(this).val()));
  });

  passwordInput.blur(function () {
    updateValidationState($(this), isValidPassword($(this).val()));
  });

  confirmPasswordInput.blur(function () {
    const match = $(this).val() !== "" && $(this).val() === passwordInput.val();

    updateValidationState($(this), match);
  });
}
function startCountdown() {
  const now = new Date();

  // Tomorrow at 4:00 PM (user's local time)
  const end = new Date(now);
  end.setDate(end.getDate() + 1);
  end.setHours(16, 0, 0, 0);

  let timer;

  function updateCountdown() {
    const remaining = Math.max(
      0,
      Math.floor((end.getTime() - Date.now()) / 1000),
    );

    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;

    $("#hours").text(String(hours).padStart(2, "0"));
    $("#Minutes").text(String(minutes).padStart(2, "0"));
    $("#Seconds").text(String(seconds).padStart(2, "0"));

    if (remaining <= 0) {
      clearInterval(timer);
    }
  }

  updateCountdown();

  if (end.getTime() > Date.now()) {
    timer = setInterval(updateCountdown, 1000);
  }
}

function setMenu(open) {
  $("#menu").toggleClass("hidden", !open).toggleClass("flex", open);

  $("#menu-button").attr("aria-expanded", String(open));
}

// Open and close menu
$(document).on("click", "#menu-button", function () {
  const isOpen = $(this).attr("aria-expanded") === "true";
  setMenu(!isOpen);
});

// Close menu after clicking a link
$(document).on("click", "#menu a", function () {
  if (window.innerWidth < 1024) {
    setMenu(false);
  }
});

// Close menu when clicking outside
$(document).on("click", function (event) {
  if (
    window.innerWidth < 1024 &&
    !$(event.target).closest("#menu, #menu-button").length
  ) {
    setMenu(false);
  }
});

// Close menu when resizing to desktop
$(window).on("resize", function () {
  if (window.innerWidth >= 1024) {
    setMenu(false);
  }
});
