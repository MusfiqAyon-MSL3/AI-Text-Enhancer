// Custom SweetAlert2 configurations
const SwalTheme = Swal.mixin({
    customClass: {
        popup: 'custom-swal',
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-secondary',
        title: 'swal-title',
        htmlContainer: 'swal-text'
    },
    buttonsStyling: false
});

// Custom toast notifications
const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    background: 'var(--card-bg)',
    color: 'var(--text)',
    iconColor: 'var(--primary)',
    didOpen: (toast) => {
        toast.addEventListener('mouseenter', Swal.stopTimer);
        toast.addEventListener('mouseleave', Swal.resumeTimer);
    }
});

// Custom confirm dialog
function confirmDialog(title, text, confirmText, cancelText) {
    return SwalTheme.fire({
        title: title,
        text: text,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: confirmText,
        cancelButtonText: cancelText,
        customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-secondary'
        },
        buttonsStyling: false,
        background: 'var(--card-bg)',
        color: 'var(--text)'
    });
}

// Success alert
function successAlert(title, text) {
    return SwalTheme.fire({
        title: title,
        text: text,
        icon: 'success',
        confirmButtonText: 'OK',
        customClass: {
            confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false,
        background: 'var(--card-bg)',
        color: 'var(--text)'
    });
}

// Error alert
function errorAlert(title, text) {
    return SwalTheme.fire({
        title: title,
        text: text,
        icon: 'error',
        confirmButtonText: 'OK',
        customClass: {
            confirmButton: 'btn btn-primary'
        },
        buttonsStyling: false,
        background: 'var(--card-bg)',
        color: 'var(--text)'
    });
}

// Loading alert
function loadingAlert(title) {
    return SwalTheme.fire({
        title: title,
        allowEscapeKey: false,
        allowOutsideClick: false,
        background: 'var(--card-bg)',
        color: 'var(--text)',
        didOpen: () => {
            SwalTheme.showLoading();
        }
    });
}

// Contact form success alert
function contactSuccessAlert() {
    return SwalTheme.fire({
        title: 'Message Sent!',
        html: '<p>Thank you for contacting us. We will reply to your message within 24 hours.</p><p><strong>Email:</strong> code.bangla.ilp@gmail.com</p>',
        icon: 'success',
        confirmButtonText: 'OK',
        background: 'var(--card-bg)',
        color: 'var(--text)'
    });
}

// Pricing upgrade confirmation
function upgradeConfirmation(plan) {
    return SwalTheme.fire({
        title: `Upgrade to ${plan} Plan`,
        html: `<p>You are about to upgrade to our <strong>${plan}</strong> plan.</p><p>You will be redirected to our secure payment gateway.</p>`,
        icon: 'info',
        showCancelButton: true,
        confirmButtonText: 'Continue to Payment',
        cancelButtonText: 'Cancel',
        background: 'var(--card-bg)',
        color: 'var(--text)'
    });
}