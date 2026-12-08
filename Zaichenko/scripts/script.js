$(function () {

    const $overlay     = $('#overlay');
    const $openButton  = $('#open-modal');        
    const $closeButton = $('#close-modal');
    const $form        = $('#modal-form');

    $openButton.on('click', function () {
        $overlay.addClass('active');
    });

    $closeButton.on('click', function () {
        closeForm();
    });

    $overlay.on('click', closeForm);

    $form.on('click', function (event) {
        event.stopPropagation();
    });

    $(document).on('keydown', function (event) {
        if (event.key === 'Escape') {
            closeForm();
        }
    });

    function closeForm() {
        $overlay.removeClass('active');
    }

    function ViewActiveMenu() {

        let currentPage = window.location.pathname.split('/').pop();

        $('nav a').each(function() {

            let href = $(this).attr('href');

            if (currentPage === href) {
                $(this).addClass('active');
            }

        })
    }

    function UpdateWorkStatus() {

        let timeNow = new Date().getHours();
        let isOpen = timeNow >= 9 && timeNow <= 20;

        let status = $('.work-status');

        if (isOpen) {
            status.text('Сейчас открыто');
            status.removeClass('close');
            status.addClass('open');
        }
        else {
            status.text('Сейчас закрыто');
            status.removeClass('open');
            status.addClass('close');
        }

    }

    ViewActiveMenu();


    currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'contacts.html') {
        UpdateWorkStatus();
        setInterval(UpdateWorkStatus(), 60000);
    }

    const slides = document.querySelector('.slides');

    const slideCount = document.querySelectorAll('.slide').length;

    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');

    const slider = document.querySelector('.slider');

    let currentIndex = 0;
    let autoPlayInterval

    function goToSlide(index) {
        if(index < 0) {
            index = slideCount - 1;
        } else if (index >= slideCount) {
            index = 0;
        }
    
    

        currentIndex = index;
        slides.style.transform = `translateX(${-index * 100}%)`;
    }

        prevButton.addEventListener('click', () => {
            goToSlide(currentIndex - 1);
        });

        nextButton.addEventListener('click', () => {
            goToSlide(currentIndex + 1);
        });

        function startAutoPlay() {
            autoPlayInterval = setInterval(() => {
                goToSlide(currentIndex + 1);
            }, 3000);
        }

        function stopAutoPlay() {
            clearInterval(autoPlayInterval)
        }

        startAutoPlay();

        slider.addEventListener('mouseenter', stopAutoPlay);

        slider.addEventListener('mouseleave', startAutoPlay);

        goToSlide(0);

    
});