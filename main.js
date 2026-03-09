document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Cấu hình date picker không được chọn ngày trong quá khứ
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    // Form submission logic
    const form = document.getElementById('bookingForm');
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Gather form data
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const notes = document.getElementById('notes').value;

            if (time < "08:00" || time > "17:00") {
                alert("Vui lòng chọn giờ hẹn trong khung giờ làm việc từ 08:00 đến 17:00.");
                return;
            }

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Đang gửi...';
            submitBtn.disabled = true;
            
            const bookingData = { 
                name, 
                phone, 
                date, 
                time, 
                notes,
                _subject: "Đăng ký đặt lịch mới - Landing Page",
                _captcha: "false" // Tắt captcha để UX mượt hơn
            };
            
            try {
                // Sử dụng FormSubmit API (miễn phí, không cần đăng ký)
                const response = await fetch("https://formsubmit.co/ajax/truyenthong.pshn@gmail.com", {
                    method: "POST",
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(bookingData)
                });

                if (response.ok) {
                    console.log('--- ĐÃ GỬI EMAIL THÀNH CÔNG ---', bookingData);
                    alert(`Đã đặt lịch thành công!\nCảm ơn ${name}, chúng tôi đã gửi thông tin và sẽ liên hệ sớm qua SĐT ${phone}.\n*(Lưu ý: Lần gửi đầu tiên, hệ thống sẽ gửi 1 email xác nhận vào hộp thư truyenthong.pshn@gmail.com để kích hoạt)*`);
                    form.reset();
                } else {
                    throw new Error('FormSubmit returned an error');
                }
            } catch (error) {
                console.error('Lỗi khi gửi email:', error);
                alert('Có lỗi xảy ra khi hệ thống gửi email. Vui lòng thử lại sau hoặc gọi trực tiếp Hotline.');
            } finally {
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // Header scroll background effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            navbar.style.background = 'rgba(255, 252, 249, 0.98)';
        } else {
            navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
            navbar.style.background = 'rgba(255, 252, 249, 0.95)';
        }
    });

});
