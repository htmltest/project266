$(document).ready(function() {

    $('.landing-welcome-btn a').click(function(e) {
        var curBlock = $($(this).attr('href'));
        if (curBlock.length == 1) {
            var curOffset = 0;
            if ($('.top-bar-menu').length == 1) {
                curOffset = $('.top-bar-menu').outerHeight();
            }
            $('html, body').animate({'scrollTop': curBlock.offset().top - curOffset});
        }
        e.preventDefault();
    });

    if ($('.top-bar-menu').length == 1) {
        $('.landing-wrapper').addClass('landing-wrapper-full');
    }

    function updateWashesList() {
        var newHTML =   '<div class="swiper">' +
                            '<div class="swiper-wrapper">';
        for (var i = 0; i < washes.length; i++) {
            var curWash = washes[i];
            var isColor = false;
            if ($('.landing-catalogue-wash-filter-color input:checked').length == 0 || $('.landing-catalogue-wash-filter-color input[value="' + curWash.color + '"]:checked').length == 1) {
                isColor = true;
            }
            var isDepth = false;
            if ($('.landing-catalogue-wash-filter-depth input:checked').length == 0 || $('.landing-catalogue-wash-filter-depth input[value="' + curWash.depth + '"]:checked').length == 1) {
                isDepth = true;
            }
            var isLoad = false;
            if ($('.landing-catalogue-wash-filter-load input:checked').length == 0 || $('.landing-catalogue-wash-filter-load input[value="' + curWash.load + '"]:checked').length == 1) {
                isLoad = true;
            }
            if (isColor && isDepth && isLoad) {
                newHTML +=      '<div class="swiper-slide">' +
                                    '<div class="landing-catalogue-wash-item" data-id="' + curWash.id + '">' +
                                            '<div class="landing-catalogue-wash-item-photo"><img src="' + curWash.photo + '" alt=""></div>' +
                                            '<div class="landing-catalogue-wash-item-title">' + $('.landing-catalogue-wash-slider').attr('data-title') + '<br> ' + curWash.title + '</div>' +
                                            '<div class="landing-catalogue-wash-item-btn"><span>' + $('.landing-catalogue-wash-slider').attr('data-select') + '</span></div>' +
                                        '</div>' +
                                    '</div>';
            }
        }
        newHTML +=          '</div>' +
                        '</div>' +
                        '<div class="swiper-button-prev"><svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28.0028 35.3074L16.6953 23.9999L28.0028 12.6924L30.1103 14.7999L20.9103 23.9999L30.1103 33.1999L28.0028 35.3074Z" /></svg></div>' +
                        '<div class="swiper-button-next"><svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.9972 12.6926L31.3047 24.0001L19.9972 35.3076L17.8897 33.2001L27.0897 24.0001L17.8897 14.8001L19.9972 12.6926Z" /></svg></div>';
        $('.landing-catalogue-wash-slider').html(newHTML);
        if ($('.landing-catalogue-wash-slider .swiper-slide').length == 0) {
            $('.landing-catalogue-wash-slider').html($('.landing-catalogue-wash-slider-empty').html());
        } else {
            $('.landing-catalogue-wash-slider').each(function() {
                var curSlider = $(this);
                new Swiper(curSlider.find('.swiper')[0], {
                    slidesPerView: 1,
                    navigation: {
                        nextEl: curSlider.find('.swiper-button-next')[0],
                        prevEl: curSlider.find('.swiper-button-prev')[0],
                    },
                    breakpoints: {
                        1220: {
                            slidesPerView: 2,
                        },
                    }
                });
            });
        }
    }

    updateWashesList();

    $('.landing-catalogue-wash-filter-checkbox input').change(function() {
        if ($(window).width() > 1219) {
            updateWashesList();
        }
    });

    $('body').on('click', '.landing-catalogue-wash-slider-empty-btn a', function(e) {
        $('.landing-catalogue-wash-filter-checkbox input').prop('checked', false);
        $('.landing-catalogue-wash-filter-group-params').html('');
        $('.landing-catalogue-wash-filter-group-params').removeClass('visible');
        updateWashesList();
        e.preventDefault();
    });

    $('.landing-catalogue-wash-filter-link').click(function(e) {
        var curScroll = $(window).scrollTop();
        $('html').addClass('landing-catalogue-wash-filter-open');
        $('html').data('scrollTop', curScroll);
        e.preventDefault();
    });

    $('.landing-catalogue-wash-filter-close').click(function(e) {
        $('html').removeClass('landing-catalogue-wash-filter-open');
        $(window).scrollTop($('html').data('scrollTop'));
        e.preventDefault();
    });

    $('.landing-catalogue-wash-filter-group-title').click(function(e) {
        $(this).parent().toggleClass('open');
        $('html').toggleClass('landing-catalogue-wash-filter-open-group');
        e.preventDefault();
    });

    $('.landing-catalogue-wash-filter-group-close').click(function(e) {
        $(this).parent().removeClass('open');
        $('html').removeClass('landing-catalogue-wash-filter-open-group');
        e.preventDefault();
    });

    $('.landing-catalogue-wash-filter-cancel').click(function(e) {
        if ($('html').hasClass('landing-catalogue-wash-filter-open-group')) {
            $('.landing-catalogue-wash-filter-group.open').removeClass('open');
            $('html').removeClass('landing-catalogue-wash-filter-open-group');
        } else {
            $('html').removeClass('landing-catalogue-wash-filter-open');
            $(window).scrollTop($('html').data('scrollTop'));
        }
        e.preventDefault();
    });

    $('.landing-catalogue-wash-filter-apply').click(function(e) {
        if ($('html').hasClass('landing-catalogue-wash-filter-open-group')) {
            var curGroup = $('.landing-catalogue-wash-filter-group.open');
            var newHTML = '';
            curGroup.find('.landing-catalogue-wash-filter-checkboxes input:checked').each(function() {
                var curInput = $(this).parent();
                newHTML += '<div class="landing-catalogue-wash-filter-group-param" data-value="' + curInput.find('input').attr('value') + '"><span>' + curInput.find('span').text() + '</span><svg viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.26627 12.9355L3.56372 12.233L7.29705 8.49967L3.56372 4.76633L4.26627 4.06378L7.9996 7.79712L11.7329 4.06378L12.4355 4.76633L8.70215 8.49967L12.4355 12.233L11.7329 12.9355L7.9996 9.20222L4.26627 12.9355Z" /></svg></div>';
            });
            curGroup.find('.landing-catalogue-wash-filter-group-params').html(newHTML);
            if (newHTML != '') {
                curGroup.find('.landing-catalogue-wash-filter-group-params').addClass('visible');
            } else {
                curGroup.find('.landing-catalogue-wash-filter-group-params').removeClass('visible');
            }
            $('.landing-catalogue-wash-filter-group.open').removeClass('open');
            $('html').removeClass('landing-catalogue-wash-filter-open-group');
        } else {
            $('html').removeClass('landing-catalogue-wash-filter-open');
            $(window).scrollTop($('html').data('scrollTop'));
        }
        updateWashesList();
        e.preventDefault();
    });

    $('body').on('click', '.landing-catalogue-wash-filter-group-param svg', function() {
        var curParam = $(this).parent();
        var curGroup = curParam.parents().filter('.landing-catalogue-wash-filter-group');
        curGroup.find('.landing-catalogue-wash-filter-checkboxes input[value="' + curParam.attr('data-value') + '"]').prop('checked', false);
        curParam.remove();
        if (curGroup.find('.landing-catalogue-wash-filter-group-param').length == 0) {
            curGroup.find('.landing-catalogue-wash-filter-group-params').removeClass('visible');
        }
    });

    $('body').on('click', '.landing-catalogue-wash-item', function() {
        var curItem = $(this);
        var curID = curItem.attr('data-id');
        $('.landing-catalogue-menu-back').addClass('visible');
        $('.landing-catalogue-menu-item').eq(0).removeClass('active').addClass('success');
        $('.landing-catalogue-menu-item').eq(0).find('.landing-catalogue-menu-item-text').html(curItem.find('.landing-catalogue-wash-item-title').html());
        $('.landing-catalogue-menu-item').eq(1).addClass('active');
        $('.landing-catalogue-menu-list').animate({'scrollLeft': 226});
        $('.landing-catalogue-step.active').removeClass('active');
        $('.landing-catalogue-step').eq(1).addClass('active');
        updateDrysList(curID);
        var curWash;
        for (var i = 0; i < washes.length; i++) {
            if (washes[i].id == curID) {
                curWash = washes[i];
            }
        }
        $('.landing-result-item-wash > img').attr('src', curWash.mini);
        $('.landing-result-item-wash .landing-result-item-hint-photo img').attr('src', curWash.photo);
        $('.landing-result-item-wash .landing-result-item-hint-title').html(curItem.find('.landing-catalogue-wash-item-title').html());
        $('.landing-result-item-wash .landing-result-item-hint-btn a').attr('href', curWash.link);
    });

    function updateDrysList(washID) {
        var newHTML =   '<div class="swiper">' +
                            '<div class="swiper-wrapper">';
        var curWash;
        for (var i = 0; i < washes.length; i++) {
            if (washes[i].id == washID) {
                curWash = washes[i];
            }
        }
        for (var i = 0; i < drys.length; i++) {
            var curDry = drys[i];
            for (var j = 0; j < curWash.drys.length; j++) {
                if (curWash.drys[j] == curDry.id) {
                    newHTML +=      '<div class="swiper-slide">' +
                                        '<div class="landing-catalogue-dry-item" data-id="' + curDry.id + '">' +
                                                '<div class="landing-catalogue-dry-item-photo"><img src="' + curDry.photo + '" alt=""></div>' +
                                                '<div class="landing-catalogue-dry-item-title">' + $('.landing-catalogue-dry-slider').attr('data-title') + '<br> ' + curDry.title + '</div>' +
                                                '<div class="landing-catalogue-dry-item-btn"><span>' + $('.landing-catalogue-dry-slider').attr('data-select') + '</span></div>' +
                                            '</div>' +
                                        '</div>';
                }
            }
        }
        newHTML +=          '</div>' +
                        '</div>' +
                        '<div class="swiper-button-prev"><svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28.0028 35.3074L16.6953 23.9999L28.0028 12.6924L30.1103 14.7999L20.9103 23.9999L30.1103 33.1999L28.0028 35.3074Z" /></svg></div>' +
                        '<div class="swiper-button-next"><svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.9972 12.6926L31.3047 24.0001L19.9972 35.3076L17.8897 33.2001L27.0897 24.0001L17.8897 14.8001L19.9972 12.6926Z" /></svg></div>' +
                        '<div class="swiper-pagination"></div>';
        $('.landing-catalogue-dry-slider').html(newHTML);

        $('.landing-catalogue-dry-slider').each(function() {
            var curSlider = $(this);
            new Swiper(curSlider.find('.swiper')[0], {
                slidesPerView: 1,
                navigation: {
                    nextEl: curSlider.find('.swiper-button-next')[0],
                    prevEl: curSlider.find('.swiper-button-prev')[0],
                },
                pagination: {
                    el: curSlider.find('.swiper-pagination')[0],
                    clickable: true,
                },
            });
        });
    }

    $('body').on('click', '.landing-catalogue-dry-item', function() {
        var curItem = $(this);
        var curID = curItem.attr('data-id');
        $('.landing-catalogue-menu-item').eq(1).removeClass('active').addClass('success');
        $('.landing-catalogue-menu-item').eq(1).find('.landing-catalogue-menu-item-text').html(curItem.find('.landing-catalogue-dry-item-title').html());
        $('.landing-catalogue-menu-item').eq(2).addClass('active');
        $('.landing-catalogue-menu-list').animate({'scrollLeft': 552});
        $('.landing-catalogue-step.active').removeClass('active');
        $('.landing-catalogue-step').eq(2).addClass('active');
        updateConnector(curID);
        var curDry;
        for (var i = 0; i < drys.length; i++) {
            if (drys[i].id == curID) {
                curDry = drys[i];
            }
        }
        $('.landing-result-item-dry > img').attr('src', curDry.mini);
        $('.landing-result-item-dry .landing-result-item-hint-photo img').attr('src', curDry.photo);
        $('.landing-result-item-dry .landing-result-item-hint-title').html(curItem.find('.landing-catalogue-dry-item-title').html());
        $('.landing-result-item-dry .landing-result-item-hint-btn a').attr('href', curDry.link);
    });

    function updateConnector(dryID) {
        var newHTML = '';
        var curDry;
        for (var i = 0; i < drys.length; i++) {
            if (drys[i].id == dryID) {
                curDry = drys[i];
            }
        }
        for (var i = 0; i < connectors.length; i++) {
            var curConnector = connectors[i];
            if (curDry.connector == curConnector.title) {
                newHTML +=  '<div class="landing-catalogue-connector-item" data-preview="' + curConnector.mini + '" data-link="' + curConnector.link + '">' +
                                '<div class="landing-catalogue-connector-item-photo"><img src="' + curConnector.photo + '" alt=""></div>' +
                                '<div class="landing-catalogue-connector-item-title">' + $('.landing-catalogue-connector').attr('data-title') + ' ' + curConnector.title + ' ' + $('.landing-catalogue-connector').attr('data-subtitle') + '</div>' +
                                '<div class="landing-catalogue-connector-item-btn"><span>' + $('.landing-catalogue-connector').attr('data-select') + '</span></div>' +
                            '</div>';
            }
        }
        $('.landing-catalogue-connector').html(newHTML);
    }

    $('body').on('click', '.landing-catalogue-connector-item', function() {
        var curItem = $(this);
        $('.landing-catalogue-menu-item').eq(2).removeClass('active').addClass('success');
        $('.landing-catalogue-menu-item').eq(2).find('.landing-catalogue-menu-item-text').html(curItem.find('.landing-catalogue-connector-item-title').html());
        $('.landing-catalogue-step.active').removeClass('active');
        $('.landing-catalogue-step').eq(3).addClass('active');
        $('.landing-result-item-connect > img').attr('src', curItem.attr('data-preview'));
        $('.landing-result-item-connect .landing-result-item-hint-photo img').attr('src', curItem.find('.landing-catalogue-connector-item-photo img').attr('src'));
        $('.landing-result-item-connect .landing-result-item-hint-title').html(curItem.find('.landing-catalogue-connector-item-title').html());
        $('.landing-result-item-connect .landing-result-item-hint-btn a').attr('href', curItem.attr('data-link'));
    });

    $('.landing-catalogue-menu-back').click(function() {
        if ($('.landing-catalogue-menu-item').eq(1).hasClass('active')) {
            $('.landing-catalogue-menu-back').removeClass('visible');
            $('.landing-catalogue-menu-item').eq(0).removeClass('success').addClass('active');
            $('.landing-catalogue-menu-item').eq(0).find('.landing-catalogue-menu-item-text').html($('.landing-catalogue-menu-item').eq(0).find('.landing-catalogue-menu-item-text').attr('data-default'));
            $('.landing-catalogue-menu-item').eq(1).removeClass('active');
            $('.landing-catalogue-menu-list').animate({'scrollLeft': 0});
            $('.landing-catalogue-step.active').removeClass('active');
            $('.landing-catalogue-step').eq(0).addClass('active');
        } else if ($('.landing-catalogue-menu-item').eq(2).hasClass('active')) {
            $('.landing-catalogue-menu-item').eq(1).removeClass('success').addClass('active');
            $('.landing-catalogue-menu-item').eq(1).find('.landing-catalogue-menu-item-text').html($('.landing-catalogue-menu-item').eq(1).find('.landing-catalogue-menu-item-text').attr('data-default'));
            $('.landing-catalogue-menu-item').eq(2).removeClass('active');
        $('.landing-catalogue-menu-list').animate({'scrollLeft': 226});
            $('.landing-catalogue-step.active').removeClass('active');
            $('.landing-catalogue-step').eq(1).addClass('active');
        } else if ($('.landing-catalogue-menu-item').eq(2).hasClass('success')) {
            $('#landing-result').hide();
            $('.landing-catalogue-menu-item').eq(2).removeClass('success').addClass('active');
            $('.landing-catalogue-menu-item').eq(2).find('.landing-catalogue-menu-item-text').html($('.landing-catalogue-menu-item').eq(2).find('.landing-catalogue-menu-item-text').attr('data-default'));
            $('.landing-catalogue-step.active').removeClass('active');
            $('.landing-catalogue-step').eq(2).addClass('active');
        }
    });

    $('.landing-catalogue-success-reset').click(function(e) {
        $('#landing-result').hide();
        $('.landing-catalogue-menu-back').removeClass('visible');
        $('.landing-catalogue-menu-item').eq(0).removeClass('success');
        $('.landing-catalogue-menu-item').eq(0).addClass('active');
        $('.landing-catalogue-menu-item').eq(0).find('.landing-catalogue-menu-item-text').html($('.landing-catalogue-menu-item').eq(0).find('.landing-catalogue-menu-item-text').attr('data-default'));
        $('.landing-catalogue-menu-item').eq(1).removeClass('success active');
        $('.landing-catalogue-menu-item').eq(1).find('.landing-catalogue-menu-item-text').html($('.landing-catalogue-menu-item').eq(1).find('.landing-catalogue-menu-item-text').attr('data-default'));
        $('.landing-catalogue-menu-item').eq(2).removeClass('success active');
        $('.landing-catalogue-menu-item').eq(2).find('.landing-catalogue-menu-item-text').html($('.landing-catalogue-menu-item').eq(2).find('.landing-catalogue-menu-item-text').attr('data-default'));
        $('.landing-catalogue-menu-list').animate({'scrollLeft': 0});
        $('.landing-catalogue-step.active').removeClass('active');
        $('.landing-catalogue-step').eq(0).addClass('active');
        e.preventDefault();
    });

    $('.landing-catalogue-success-result').click(function(e) {
        var curBlock = $($(this).attr('href'));
        if (curBlock.length == 1) {
            curBlock.show();
            var curOffset = 0;
            if ($('.top-bar-menu').length == 1) {
                curOffset = $('.top-bar-menu').outerHeight();
            }
            $('html, body').animate({'scrollTop': curBlock.offset().top - curOffset});
        }
        e.preventDefault();
    });

    $('.landing-result-list').each(function() {
        var curSlider = $(this);
        new Swiper(curSlider.find('.swiper')[0], {
            slidesPerView: 1,
            loop: 1,
            effect: 'fade',
            navigation: {
                nextEl: curSlider.find('.swiper-button-next')[0],
                prevEl: curSlider.find('.swiper-button-prev')[0],
            },
            pagination: {
                el: curSlider.find('.swiper-pagination')[0],
                clickable: true,
            },
        });
    });

    $('.landing-result-item-hint-icon').click(function() {
        var curHint = $(this).parent();
        var curItem = curHint.parents().filter('.landing-result-item');
        var curIndex = curItem.find('.landing-result-item-hint').index(curHint);
        if (curHint.hasClass('open')) {
            $('.landing-result-item').each(function() {
                $(this).find('.landing-result-item-hint').eq(curIndex).removeClass('open');
            });
        } else {
            $('.landing-result-item').each(function() {
                $(this).find('.landing-result-item-hint').eq(curIndex).addClass('open');
            });
        }
    });

    $('.landing-result-item-hint-close').click(function() {
        var curHint = $(this).parents().filter('.landing-result-item-hint');
        var curItem = curHint.parents().filter('.landing-result-item');
        var curIndex = curItem.find('.landing-result-item-hint').index(curHint);
        $('.landing-result-item').each(function() {
            $(this).find('.landing-result-item-hint').eq(curIndex).removeClass('open');
        });
    });

});