// ----- GOOGLE MAP ----- //

function initialize() {

}

/* HTML document is loaded. DOM is ready. 
-------------------------------------------*/

// $(document).ready(function () {
//   /***** On scroll heder Sticky *****/
//   $(window).scroll(function () {
//     var scroll = $(window).scrollTop();
//     if (scroll >= 50) {
//       $("header").addClass("head-sticky");
//     } else {
//       $("header").removeClass("head-sticky");

//     }
//   });
// });
$(function () {
  $('.banner-slider').slick({
    arrows: false,
    dots: true,
    infinite: true,
    speed: 800,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerPadding: "0",
    cssEase: 'cubic-bezier(0.5,0,0,1)',
    centerMode: true,
    useTransform: false,
  });

  $('.img-slider').slick({
    arrows: false,
    infinite: true,
    speed: 1500,
    autoplaySpeed: 400,
    slidesToShow: 6,
    pauseOnFocus: false,
    pauseOnHover: true,
    autoplay: true,
    slidesToScroll: 1,
    waitForAnimate: true,
    useTransform: true,
    responsive: [
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 5
        }
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      }
    ]
  });

  // $(".img-slider").on('afterChange', function (event, slick, currentSlide, nextSlide) {
  //   $(".img-slider").slick('slickSetOption', 'autoplaySpeed', '600');
  // });

  // --------- HIDE MOBILE MENU AFTER CLIKING ON A LINK ------- //
  $('.navbar-collapse a').click(function () {
    $(".navbar-collapse").collapse('hide');
  });

  // --------- PORTFOLIO IMAGE ----- //
  $('#portfolio a').nivoLightbox({
    effect: 'fadeScale',
  });

  // ------- WOW ANIMATED ------ //
  wow = new WOW(
    {
      mobile: false
    });
  wow.init();

  // ------- GOOGLE MAP ----- //

  // ------- JQUERY PARALLAX ---- //
  function initParallax() {
    $('#home').parallax("100%", 0.3);
    $('#team').parallax("100%", 0.3);
    $('#contact').parallax("100%", 0.1);

  }
  initParallax();

});

