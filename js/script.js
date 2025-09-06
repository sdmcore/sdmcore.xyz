$(document).ready(function () {
    // Navbar scroll effect
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('navbar-scrolled');
        } else {
            $('.navbar').removeClass('navbar-scrolled');
        }
    });

    // Initialize animations
    function initAnimations() {
        // Hero text animation
        anime({
            targets: '.hero-content .animated-element',
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 1500,
            delay: anime.stagger(200),
            easing: 'easeOutQuart'
        });

        // Hero image animation
        anime({
            targets: '#hero-image',
            // translateY: [100, 0],
            scale:[1,2],
            rotate: [5, 0],
            opacity: [0, 1],
            duration: 2000,
            easing: 'easeOutQuart',
            delay: 500
        });

        // Service cards animation
        anime({
            targets: '.service-card',
            translateY: [100, 0],
            opacity: [0, 1],
            duration: 1500,
            delay: anime.stagger(100),
            easing: 'easeOutQuart',
            complete: function () {
                // Add hover effect after animation
                $('.service-card').css('opacity', '1');
            }
        });

        // Stats counting animation
        $('.stat-number').each(function () {
            $(this).prop('Counter', 0).animate({
                Counter: $(this).data('count')
            }, {
                duration: 2000,
                easing: 'swing',
                step: function (now) {
                    $(this).text(Math.ceil(now));
                }
            });
        });
    }

    // Initialize animations when page loads
    initAnimations();

    // Initialize animations when elements are in viewport
    $(window).scroll(function () {
        $('.animated-element').each(function () {
            var position = $(this).offset().top;
            var scroll = $(window).scrollTop();
            var windowHeight = $(window).height();

            if (scroll > position - windowHeight + 100) {
                anime({
                    targets: this,
                    translateY: [50, 0],
                    opacity: [0, 1],
                    duration: 1500,
                    easing: 'easeOutQuart'
                });
            }
        });
    });
});
