/**
 * Facturiva landing — JS mínimo: modales legales en el mismo documento
 */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  function openDialogs(dialogs) {
    document.querySelectorAll("[data-legal-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-legal-open");
        var dlg = document.getElementById("legal-dialog-" + key);
        if (dlg && typeof dlg.showModal === "function") {
          dlg.showModal();
          document.body.classList.add("legal-scroll-lock");
        }
      });
    });

    dialogs.forEach(function (dlg) {
      dlg.addEventListener("close", function () {
        document.body.classList.remove("legal-scroll-lock");
      });

      dlg.addEventListener("click", function (e) {
        if (e.target === dlg) {
          dlg.close();
        }
      });

      dlg.querySelectorAll("[data-legal-close]").forEach(function (closeBtn) {
        closeBtn.addEventListener("click", function () {
          dlg.close();
        });
      });
    });
  }

  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu-principal");
  if (toggle && menu) {
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !menu.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        setOpen(false);
      }
    });

    var mq = window.matchMedia("(min-width: 768px)");
    mq.addEventListener("change", function () {
      if (mq.matches) {
        setOpen(false);
      }
    });
  }

  var dialogs = Array.prototype.slice.call(document.querySelectorAll(".legal-dialog"));
  if (dialogs.length) {
    openDialogs(dialogs);
  }
})();
