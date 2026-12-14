(function () {
  "use strict";

  // Parsley form validation (Contact page)
  if ($("#form").length > 0 && $.fn.parsley) {
    $("#form")
      .parsley()
      .on("field:success", function () {
        $("ul.parsley-errors-list").not(":has(li)").remove();
      });
  }

  // Mobile menu toggle (instant, no animation)
  $(".sr-burger-btn").on("click", function () {
    $(".sr-mobile-menu").toggleClass("sr-open");
  });

  $(".sr-mobile-menu a").on("click", function () {
    $(".sr-mobile-menu").removeClass("sr-open");
  });

  // Works page category filter (instant, no animation)
  $(".sr-filter-bar a").on("click", function (e) {
    e.preventDefault();
    $(".sr-filter-bar a").removeClass("sr-current");
    $(this).addClass("sr-current");

    var filter = $(this).data("filter");
    if (filter === "*") {
      $(".sr-panoramic-card").removeClass("sr-hidden");
    } else {
      $(".sr-panoramic-card").each(function () {
        if ($(this).is(filter)) {
          $(this).removeClass("sr-hidden");
        } else {
          $(this).addClass("sr-hidden");
        }
      });
    }
  });

  // Recent Projects hover detail reveal
  var $recentDetail = $("#sr-recent-detail");
  if ($recentDetail.length) {
    var $recentTitle = $("#sr-recent-detail-title");
    var $recentDesc = $("#sr-recent-detail-desc");

    $(".sr-recent-slice").on("mouseenter focus", function () {
      var title = $(this).data("title") || "";
      var desc = $(this).data("desc") || "";
      $recentTitle.text(title);
      $recentDesc.text(desc);
      $recentDetail.addClass("sr-visible");
    });

    $(".sr-recent-strip").on("mouseleave", function () {
      $recentDetail.removeClass("sr-visible");
    });
  }

  // Fancybox gallery lightbox (instant, no zoom/transition animations)
  if ($.fn.fancybox) {
    $('[data-fancybox="works"]').fancybox({
      animationEffect: false,
      transitionEffect: false,
      animationDuration: 0,
      transitionDuration: 0,
      buttons: ["zoom", "slideShow", "thumbs", "close"],
    });
    $.fancybox.defaults.hash = false;
  }
})();
