document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab-button');
  const forms = document.querySelectorAll('.login-form, .signup-form');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const formToShow = tab.dataset.form; // which form to show

      // Remove active from all tabs
      tabs.forEach(t => t.classList.remove('active'));

      // Hide all forms
      forms.forEach(f => {
        f.classList.remove('active-form');
        f.classList.add('hidden-form');
      });

      // Activate clicked tab
      tab.classList.add('active');

      // Show the correct form
      const targetForm = document.querySelector(`.${formToShow}`);
      targetForm.classList.remove('hidden-form');
      targetForm.classList.add('active-form');
    });
  });

  // Handle Login form submit
  const loginForm = document.querySelector('.login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      console.log('✅ Login form submitted!');
    });
  }

  // Handle Sign Up form submit
  const signupForm = document.querySelector('.signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      console.log('✅ Sign Up form submitted!');
    });
  }
});
