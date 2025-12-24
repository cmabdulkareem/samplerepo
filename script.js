document.addEventListener('DOMContentLoaded', () => {
    const togglePassword = document.querySelector('#togglePassword');
    const password = document.querySelector('#password');
    const eyeIcon = togglePassword.querySelector('svg');

    togglePassword.addEventListener('click', function () {
        // toggle the type attribute
        const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
        password.setAttribute('type', type);
        
        // toggle the icon (simple implementation, real world might switch SVG paths)
        if (type === 'text') {
            eyeIcon.style.opacity = '0.7'; // Visual cue for visible password
        } else {
            eyeIcon.style.opacity = '1';
        }
    });
});
