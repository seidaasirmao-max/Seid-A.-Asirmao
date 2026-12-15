/* ==========================================================================
   Personal Portfolio Interactive Behavior (Vanilla JavaScript)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initCurrentYear();
    initImageFallbacks();
    initNavbarBehavior();
    initScrollSpy();
    initScrollReveal();
    initProjectFilters();
    initProjectDetailsModal();
    initPlaceholderLinks();
    initCvDownload();
    initCopyEmail();
    initContactForm();
    initBackToTop();
  });

  /**
   * Automatically updates the footer copyright year.
   */
  function initCurrentYear() {
    var yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Displays styled CSS fallback blocks if any image fails to load.
   */
  function initImageFallbacks() {
    var images = document.querySelectorAll('img[data-fallback-target]');
    images.forEach(function (img) {
      var targetId = img.getAttribute('data-fallback-target');
      var fallbackEl = targetId ? document.getElementById(targetId) : null;
      if (!fallbackEl) {
        return;
      }

      var showFallback = function () {
        img.style.display = 'none';
        fallbackEl.classList.add('is-visible');
      };

      img.addEventListener('error', showFallback);

      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      }
    });
  }

  /**
   * Handles navbar scroll styling and closes the mobile menu after selecting a link.
   */
  function initNavbarBehavior() {
    var navbar = document.getElementById('mainNavbar');
    var navbarCollapse = document.getElementById('navbarNav');
    var navLinks = document.querySelectorAll('#navbarNav .nav-link');

    var updateNavbarScrollState = function () {
      if (!navbar) {
        return;
      }
      if (window.scrollY > 24) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    };

    updateNavbarScrollState();
    window.addEventListener('scroll', updateNavbarScrollState, { passive: true });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (
          navbarCollapse &&
          navbarCollapse.classList.contains('show') &&
          typeof window.bootstrap !== 'undefined'
        ) {
          var collapseInstance =
            window.bootstrap.Collapse.getInstance(navbarCollapse) ||
            new window.bootstrap.Collapse(navbarCollapse, { toggle: false });
          collapseInstance.hide();
        }
      });
    });
  }

  /**
   * Highlights the active navigation link based on the visible page section.
   */
  function initScrollSpy() {
    var sections = Array.from(document.querySelectorAll('main section[id]'));
    var navLinks = Array.from(document.querySelectorAll('#navbarNav .nav-link'));
    if (sections.length === 0 || navLinks.length === 0) {
      return;
    }

    var setActiveLink = function (sectionId) {
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === '#' + sectionId) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    };

    var updateActiveSection = function () {
      var scrollPosition = window.scrollY + 120;
      var currentId = sections[0].id;

      for (var i = 0; i < sections.length; i += 1) {
        var section = sections[i];
        if (scrollPosition >= section.offsetTop) {
          currentId = section.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        currentId = sections[sections.length - 1].id;
      }

      setActiveLink(currentId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
  }

  /**
   * Triggers subtle reveal transitions as sections enter the viewport.
   */
  function initScrollReveal() {
    var revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (revealElements.length === 0) {
      return;
    }

    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof window.IntersectionObserver === 'undefined') {
      revealElements.forEach(function (el) {
        el.classList.add('is-revealed');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Filters project cards by technology tag without reloading the page.
   */
  function initProjectFilters() {
    var filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    var projectItems = document.querySelectorAll('.project-item[data-tech]');
    var countText = document.getElementById('projectCountText');
    var emptyMessage = document.getElementById('noProjectsMessage');

    if (filterButtons.length === 0 || projectItems.length === 0) {
      return;
    }

    var totalCount = projectItems.length;

    var applyFilter = function (selectedFilter) {
      var visibleCount = 0;

      projectItems.forEach(function (item) {
        var techList = (item.getAttribute('data-tech') || '').split(/\s+/);
        var matches = selectedFilter === 'all' || techList.indexOf(selectedFilter) !== -1;

        if (matches) {
          item.classList.remove('is-hidden');
          item.classList.add('is-revealed');
          visibleCount += 1;
        } else {
          item.classList.add('is-hidden');
        }
      });

      if (countText) {
        countText.textContent =
          'Showing ' + visibleCount + ' of ' + totalCount + ' projects';
      }

      if (emptyMessage) {
        emptyMessage.classList.toggle('d-none', visibleCount > 0);
      }
    };

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selectedFilter = btn.getAttribute('data-filter') || 'all';

        filterButtons.forEach(function (otherBtn) {
          var isSelected = otherBtn === btn;
          otherBtn.classList.toggle('is-active', isSelected);
          otherBtn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });

        applyFilter(selectedFilter);
      });
    });
  }

  /**
   * Helper to open the reusable Bootstrap modal with safe DOM text nodes.
   */
  function openInfoModal(title, rows, footerActionLink) {
    var modalEl = document.getElementById('portfolioInfoModal');
    var titleEl = document.getElementById('portfolioInfoModalLabel');
    var bodyEl = document.getElementById('portfolioInfoModalBody');
    var footerEl = document.getElementById('portfolioInfoModalFooter');

    if (!modalEl || !titleEl || !bodyEl || !footerEl || typeof window.bootstrap === 'undefined') {
      return;
    }

    titleEl.textContent = title;
    bodyEl.replaceChildren();

    rows.forEach(function (row) {
      var wrapper = document.createElement('div');
      wrapper.className = 'mb-3';

      if (row.label) {
        var labelEl = document.createElement('p');
        labelEl.className = 'edu-label mb-1';
        labelEl.textContent = row.label;
        wrapper.appendChild(labelEl);
      }

      var textEl = document.createElement('p');
      textEl.className = 'text-secondary small mb-0';
      textEl.textContent = row.value;
      wrapper.appendChild(textEl);

      bodyEl.appendChild(wrapper);
    });

    footerEl.replaceChildren();

    if (footerActionLink && footerActionLink.href && footerActionLink.label) {
      var actionLink = document.createElement('a');
      actionLink.className = 'btn btn-portfolio-primary';
      actionLink.href = footerActionLink.href;
      if (footerActionLink.download) {
        actionLink.setAttribute('download', footerActionLink.download);
      } else if (footerActionLink.external) {
        actionLink.target = '_blank';
        actionLink.rel = 'noopener noreferrer';
      }
      actionLink.textContent = footerActionLink.label;
      footerEl.appendChild(actionLink);
    }

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-portfolio-secondary';
    closeBtn.setAttribute('data-bs-dismiss', 'modal');
    closeBtn.textContent = 'Close';
    footerEl.appendChild(closeBtn);

    var modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  }

  /**
   * Handles "View Project" button clicks: opens a live URL if configured,
   * or displays structured project details & placeholder setup instructions.
   */
  function initProjectDetailsModal() {
    var buttons = document.querySelectorAll('.view-project-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var title = btn.getAttribute('data-project-title') || 'Project Details';
        var status = btn.getAttribute('data-project-status') || '';
        var tech = btn.getAttribute('data-project-tech') || '';
        var summary = btn.getAttribute('data-project-summary') || '';
        var projectUrl = btn.getAttribute('data-project-url') || '';

        var hasRealUrl =
          projectUrl &&
          projectUrl.indexOf('#placeholder') !== 0 &&
          /^https?:\/\//i.test(projectUrl);

        if (hasRealUrl) {
          openInfoModal(
            title,
            [
              { label: 'Status', value: status },
              { label: 'Technologies', value: tech },
              { label: 'Overview', value: summary }
            ],
            { label: 'Open Live Project', href: projectUrl, external: true }
          );
          return;
        }

        openInfoModal(title, [
          { label: 'Current Status', value: status },
          { label: 'Technologies', value: tech },
          { label: 'Project Overview', value: summary },
          {
            label: 'How to Link Live URL',
            value:
              'Update the data-project-url attribute on this button in index.html with your live deployment URL once ready.'
          }
        ]);
      });
    });
  }

  /**
   * Prevents dead clicks on placeholder social/GitHub anchors by showing
   * customization guidance until real URLs are entered in index.html.
   */
  function initPlaceholderLinks() {
    var links = document.querySelectorAll('a[data-placeholder-link]');
    links.forEach(function (link) {
      link.addEventListener('click', function (event) {
        var href = link.getAttribute('href') || '';
        if (href.indexOf('#placeholder') === 0 || href === '#') {
          event.preventDefault();
          var label = link.getAttribute('data-placeholder-link') || 'External Link';
          var guide =
            link.getAttribute('data-placeholder-guide') ||
            'Update the href attribute in index.html with your real profile or repository URL.';
          openInfoModal(label + ' Placeholder', [
            {
              label: 'Not Yet Configured',
              value: 'No URL has been invented for this link to keep your portfolio accurate.'
            },
            { label: 'How to Activate', value: guide }
          ]);
        }
      });
    });
  }

  /**
   * Checks if a real CV PDF exists at assets/cv/cv.pdf; downloads it when present,
   * otherwise shows clear instructions from assets/cv/README.txt.
   */
  function initCvDownload() {
    var cvBtn = document.getElementById('downloadCvBtn');
    if (!cvBtn) {
      return;
    }

    cvBtn.addEventListener('click', function () {
      var cvPath = 'assets/cv/cv.pdf';

      fetch(cvPath, { method: 'HEAD' })
        .then(function (response) {
          var contentType = (response.headers.get('content-type') || '').toLowerCase();
          if (response.ok && contentType.indexOf('pdf') !== -1) {
            var tempLink = document.createElement('a');
            tempLink.href = cvPath;
            tempLink.setAttribute('download', 'cv.pdf');
            document.body.appendChild(tempLink);
            tempLink.click();
            document.body.removeChild(tempLink);
            return;
          }
          showCvPlaceholderModal();
        })
        .catch(function () {
          showCvPlaceholderModal();
        });
    });
  }

  function showCvPlaceholderModal() {
    openInfoModal(
      'CV File Not Yet Added',
      [
        {
          label: 'Status',
          value:
            'No PDF curriculum vitae was found at assets/cv/cv.pdf. A placeholder CV is intentionally omitted.'
        },
        {
          label: 'How to Enable Download',
          value:
            'Export your resume as a PDF named cv.pdf and place it inside the assets/cv/ folder. Once added, clicking "Download CV" will download your file automatically.'
        }
      ],
      {
        label: 'Download Setup Guide (README.txt)',
        href: 'assets/cv/README.txt',
        download: 'CV_README.txt'
      }
    );
  }

  /**
   * Copies the displayed email placeholder/address to clipboard.
   */
  function initCopyEmail() {
    var copyBtn = document.getElementById('copyEmailBtn');
    var emailDisplay = document.getElementById('contactEmailDisplay');
    if (!copyBtn || !emailDisplay) {
      return;
    }

    copyBtn.addEventListener('click', function () {
      var emailText = (emailDisplay.textContent || '').trim();
      if (!emailText) {
        return;
      }

      var labelSpan = copyBtn.querySelector('span');
      var showCopied = function () {
        if (labelSpan) {
          labelSpan.textContent = 'Copied';
          setTimeout(function () {
            labelSpan.textContent = 'Copy';
          }, 1800);
        }
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailText).then(showCopied).catch(function () {
          fallbackCopyText(emailText);
          showCopied();
        });
      } else {
        fallbackCopyText(emailText);
        showCopied();
      }
    });
  }

  function fallbackCopyText(text) {
    var tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'absolute';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      // Ignore if clipboard command is restricted
    }
    document.body.removeChild(tempInput);
  }

  /**
   * Validates the contact form on the frontend and provides explicit,
   * honest feedback without pretending an email has been delivered.
   */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) {
      return;
    }

    var nameInput = document.getElementById('contactName');
    var emailInput = document.getElementById('contactEmail');
    var subjectInput = document.getElementById('contactSubject');
    var messageInput = document.getElementById('contactMessage');
    var statusBanner = document.getElementById('formStatusBanner');
    var resetBtn = document.getElementById('resetContactBtn');

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var setFieldError = function (input, errorId, message) {
      var errorEl = document.getElementById(errorId);
      if (!input || !errorEl) {
        return;
      }
      if (message) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
      } else {
        input.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
      }
    };

    var clearStatusBanner = function () {
      if (!statusBanner) {
        return;
      }
      statusBanner.className = 'form-status-banner';
      statusBanner.replaceChildren();
    };

    var showStatusBanner = function (type, headingText, bodyText) {
      if (!statusBanner) {
        return;
      }
      statusBanner.className =
        'form-status-banner ' + (type === 'success' ? 'is-success' : 'is-error');
      statusBanner.replaceChildren();

      var icon = document.createElement('i');
      icon.className =
        type === 'success'
          ? 'bi bi-check-circle fs-5 text-info flex-shrink-0'
          : 'bi bi-exclamation-circle fs-5 flex-shrink-0';
      icon.setAttribute('aria-hidden', 'true');

      var contentWrap = document.createElement('div');
      var titleEl = document.createElement('p');
      titleEl.className = 'fw-semibold mb-1';
      titleEl.textContent = headingText;

      var msgEl = document.createElement('p');
      msgEl.className = 'mb-0 small text-secondary';
      msgEl.textContent = bodyText;

      contentWrap.appendChild(titleEl);
      contentWrap.appendChild(msgEl);
      statusBanner.appendChild(icon);
      statusBanner.appendChild(contentWrap);
    };

    var validateField = function (input) {
      if (!input) {
        return true;
      }
      var value = input.value.trim();

      if (input === nameInput) {
        if (!value) {
          setFieldError(input, 'contactNameError', 'Please enter your full name.');
          return false;
        }
        if (value.length < 2) {
          setFieldError(
            input,
            'contactNameError',
            'Full name must be at least 2 characters long.'
          );
          return false;
        }
        setFieldError(input, 'contactNameError', '');
        return true;
      }

      if (input === emailInput) {
        if (!value) {
          setFieldError(input, 'contactEmailError', 'Please enter your email address.');
          return false;
        }
        if (!emailRegex.test(value)) {
          setFieldError(
            input,
            'contactEmailError',
            'Please enter a valid email address (example: name@domain.com).'
          );
          return false;
        }
        setFieldError(input, 'contactEmailError', '');
        return true;
      }

      if (input === subjectInput) {
        if (!value) {
          setFieldError(input, 'contactSubjectError', 'Please enter a message subject.');
          return false;
        }
        if (value.length < 3) {
          setFieldError(
            input,
            'contactSubjectError',
            'Subject must be at least 3 characters long.'
          );
          return false;
        }
        setFieldError(input, 'contactSubjectError', '');
        return true;
      }

      if (input === messageInput) {
        if (!value) {
          setFieldError(input, 'contactMessageError', 'Please enter your message.');
          return false;
        }
        if (value.length < 10) {
          setFieldError(
            input,
            'contactMessageError',
            'Please provide at least 10 characters so your message is clear.'
          );
          return false;
        }
        setFieldError(input, 'contactMessageError', '');
        return true;
      }

      return true;
    };

    [nameInput, emailInput, subjectInput, messageInput].forEach(function (input) {
      if (!input) {
        return;
      }
      input.addEventListener('input', function () {
        if (input.classList.contains('is-invalid')) {
          validateField(input);
        }
      });
      input.addEventListener('blur', function () {
        if (input.value.trim().length > 0) {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearStatusBanner();

      var isNameValid = validateField(nameInput);
      var isEmailValid = validateField(emailInput);
      var isSubjectValid = validateField(subjectInput);
      var isMessageValid = validateField(messageInput);

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        showStatusBanner(
          'error',
          'Please fix the highlighted fields',
          'All required fields must be valid before submitting.'
        );
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      showStatusBanner(
        'success',
        'Validation successful (Frontend Preview Only)',
        'Your input passed all client-side checks. No email has been sent because this static site does not yet have a PHP or email backend connected. Connect contact.php or a mail endpoint to process submissions.'
      );
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        setFieldError(nameInput, 'contactNameError', '');
        setFieldError(emailInput, 'contactEmailError', '');
        setFieldError(subjectInput, 'contactSubjectError', '');
        setFieldError(messageInput, 'contactMessageError', '');
        clearStatusBanner();
      });
    }
  }

  /**
   * Controls the floating and footer back-to-top buttons.
   */
  function initBackToTop() {
    var floatingBtn = document.getElementById('backToTopBtn');
    var footerBtn = document.getElementById('footerBackToTopBtn');

    var scrollToTop = function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (floatingBtn) {
      var toggleFloatingButton = function () {
        if (window.scrollY > 380) {
          floatingBtn.classList.add('is-visible');
        } else {
          floatingBtn.classList.remove('is-visible');
        }
      };

      toggleFloatingButton();
      window.addEventListener('scroll', toggleFloatingButton, { passive: true });
      floatingBtn.addEventListener('click', scrollToTop);
    }

    if (footerBtn) {
      footerBtn.addEventListener('click', scrollToTop);
    }
  }
})();
