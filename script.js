// Get references to the container and buttons
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
// New Button Reference
const signIn2Button = document.getElementById('signIn2'); // <--- Make sure ID matches exactly

// Toggle function definition (to keep code clean)
const switchToSignUp = () => {
    container.classList.add("right-panel-active");
};

const switchToSignIn = () => {
    container.classList.remove("right-panel-active");
};


// Event listeners
signUpButton.addEventListener('click', switchToSignUp); 
signInButton.addEventListener('click', switchToSignIn);

// --- Your New Button's Functionality ---
// Agar signIn2 ka maqsad Sign In panel par wapas aana hai, toh woh switchToSignIn function ko call karega.
signIn2Button.addEventListener('click', switchToSignIn);